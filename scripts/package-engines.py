"""Build a native, optional CPU package on the same hosts as the desktop app."""
import hashlib
import json
import os
from pathlib import Path
import platform
import shutil
import subprocess
import sys
import tarfile
import tempfile
from urllib.request import urlopen
import zipfile

root = Path(__file__).resolve().parents[1]
version = json.loads((root / "package.json").read_text())["version"]
target = sys.argv[1]
os_name = {"win32": "windows", "darwin": "macos", "linux": "linux"}[sys.platform]
arch = {"x86_64": "x64", "amd64": "x64", "arm64": "arm64", "aarch64": "arm64"}[
    platform.machine().lower()
]
if target != f"{os_name}-{arch}":
    raise ValueError(f"{target} must be built natively, got {os_name}-{arch}")

output = root / "artifacts/packages" / f"BabelHack-{version}-{target}-engines.zip"
output.parent.mkdir(parents=True, exist_ok=True)
flags = ["-DCMAKE_BUILD_TYPE=Release", "-DBUILD_SHARED_LIBS=OFF", "-DGGML_NATIVE=OFF",
         "-DGGML_OPENMP=OFF", "-DGGML_METAL=OFF"]
if os_name == "windows" and "CMAKE_GENERATOR" not in os.environ:
    flags.extend(["-G", "Visual Studio 17 2022", "-A", "x64"])


def build(source, dest, name, *options):
    subprocess.run(["cmake", "-S", source, "-B", dest, *flags, *options], check=True)
    subprocess.run(["cmake", "--build", dest, "--config", "Release", "--target", name,
                    "--parallel", str(min(4, os.cpu_count() or 2))], check=True)


def llama_source(work):
    tag = "b13762"
    url = f"https://codeload.github.com/ggml-org/llama.cpp/tar.gz/refs/tags/{tag}"
    archive = work / "llama.tar.gz"
    with urlopen(url, timeout=90) as response, archive.open("wb") as file:
        shutil.copyfileobj(response, file)
    with archive.open("rb") as file:
        digest = hashlib.file_digest(file, "sha256").hexdigest()
    if digest != "a96584f1ad585531ec862d1ce7314e3a1153a0a6e6e16652f261214c28cf22dc":
        raise RuntimeError("Unexpected llama.cpp archive digest")
    with tarfile.open(archive) as source:
        source.extractall(work, filter="data")
    return work / f"llama.cpp-{tag}"


def package(work):
    whisper = work / "whisper"
    build(root / "engines", whisper, "babelhack-whisper")
    license_file = whisper / "_deps/whisper_src-src/LICENSE"
    if os_name == "windows":
        binary = whisper / "Release/babelhack-whisper.exe"
        if not binary.exists():  # Single-configuration generators, e.g. Ninja.
            binary = whisper / "babelhack-whisper.exe"
        subprocess.run(["pwsh", "-File", root / "engines/package-windows.ps1",
                        "-WhisperExe", binary,
                        "-WhisperLicense", license_file, "-OutputPath", output], check=True)
        return

    # Static builds keep AppImage and .app users independent of loader paths.
    src = llama_source(work)
    llama = work / "llama"
    build(src, llama, "llama-server", "-DLLAMA_BUILD_UI=OFF", "-DLLAMA_USE_PREBUILT_UI=OFF",
          "-DLLAMA_BUILD_TESTS=OFF", "-DLLAMA_BUILD_EXAMPLES=OFF", "-DLLAMA_BUILD_APP=OFF",
          "-DLLAMA_OPENSSL=OFF", "-DLLAMA_BUILD_NUMBER=13762")
    binaries = [whisper / "babelhack-whisper", llama / "bin/llama-server"]
    with zipfile.ZipFile(output, "w", compression=zipfile.ZIP_DEFLATED) as bundle:
        for binary in binaries:
            if os_name == "macos":
                subprocess.run(["codesign", "--force", "--sign", "-", binary], check=True)
                subprocess.run(["codesign", "--verify", "--strict", binary], check=True)
            bundle.write(binary, f"engines/{binary.name}")
        bundle.write(license_file, "engines/LICENSE-whisper.cpp")
        bundle.write(src / "LICENSE", "engines/LICENSE-llama.cpp")
        bundle.write(src / "licenses/LICENSE-jsonhpp", "engines/LICENSE-jsonhpp")
        for license_path in sorted((src / "vendor").rglob("LICENSE*")):
            bundle.write(license_path, f"engines/LICENSE-{license_path.parent.name}")


def smoke(work):
    suffix = ".exe" if os_name == "windows" else ""
    with zipfile.ZipFile(output) as bundle:
        bundle.extractall(work)
        for name in ("llama-server", "babelhack-whisper"):
            path = work / "engines" / (name + suffix)
            if not suffix:
                mode = bundle.getinfo("engines/" + name).external_attr >> 16
                path.chmod(mode & 0o777)
            if name == "llama-server":
                subprocess.run([path, "--version"], check=True, timeout=30)
            else:
                # The helper rejects a missing model before accepting any audio.
                result = subprocess.run([path, work / "absent.bin", "cpu"], timeout=30)
                if result.returncode != 1:
                    raise RuntimeError(f"Unexpected Whisper startup result: {result.returncode}")


with tempfile.TemporaryDirectory() as directory:
    work = Path(directory)
    package(work)
    smoke(work)
print(f"Verified {output.name}")
