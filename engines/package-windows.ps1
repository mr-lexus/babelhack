#requires -Version 7.0
<#
Build from an x64 MSVC developer shell with CMake and Ninja on PATH:
    pwsh -File engines/package-windows.ps1
To package without a compiler or network, supply all four local input paths:
    -WhisperExe <exe> -WhisperLicense <LICENSE> -LlamaZip <zip> -LlamaLicense <LICENSE>
#>
[CmdletBinding()]
param(
    [string]$WhisperExe,
    [string]$WhisperLicense,
    [string]$LlamaZip,
    [string]$LlamaLicense,
    [string]$OutputPath = (Join-Path $PSScriptRoot '../artifacts/BabelHack-Engines-windows-x64.zip')
)

$ErrorActionPreference = 'Stop'
$work = Join-Path $PSScriptRoot '../artifacts/engines-package-windows-x64'
$build = Join-Path $work 'whisper'
$release = 'b13762'

if ([bool]$WhisperExe -ne [bool]$WhisperLicense) {
    throw 'Supply both -WhisperExe and -WhisperLicense, or omit both to build Whisper.'
}
if (!$WhisperExe) {
    cmake -S $PSScriptRoot -B $build -G Ninja -DCMAKE_BUILD_TYPE=Release -DGGML_OPENMP=OFF
    if ($LASTEXITCODE) { throw 'CMake configuration failed.' }
    cmake --build $build --target babelhack-whisper
    if ($LASTEXITCODE) { throw 'Whisper build failed.' }
    $WhisperExe = Join-Path $build 'babelhack-whisper.exe'
    $WhisperLicense = Join-Path $build '_deps/whisper_src-src/LICENSE'
}

$binary = [IO.BinaryReader]::new([IO.File]::OpenRead((Get-Item -LiteralPath $WhisperExe).FullName))
try {
    $binary.BaseStream.Position = 0x3c
    $binary.BaseStream.Position = $binary.ReadUInt32()
    if ($binary.ReadUInt32() -ne 0x4550 -or $binary.ReadUInt16() -ne 0x8664) {
        throw 'Expected a Windows x64 babelhack-whisper.exe.'
    }
} finally {
    $binary.Dispose()
}

function Get-PinnedInput([string]$File, [string]$Url, [string]$Sha256) {
    if (!$File) {
        New-Item -Path $work -ItemType Directory -Force | Out-Null
        $File = Join-Path $work ([IO.Path]::GetFileName($Url))
        Invoke-WebRequest -Uri $Url -OutFile $File
    }
    $hash = Get-FileHash -LiteralPath $File -Algorithm SHA256
    if ($hash.Hash -ne $Sha256) { throw "SHA-256 mismatch for $File" }
    return $hash.Path
}

$LlamaZip = Get-PinnedInput $LlamaZip "https://github.com/ggml-org/llama.cpp/releases/download/$release/llama-$release-bin-win-cpu-x64.zip" 'cfce628e9e7cd1b917cbfe371a20664ae53ac45dda018f9acca37d7a74f00dfe'
$LlamaLicense = Get-PinnedInput $LlamaLicense "https://raw.githubusercontent.com/ggml-org/llama.cpp/$release/LICENSE" '94f29bbed6a22c35b992c5c6ebf0e7c92f13b836b90f36f461c9cf2f0f1d010d'

# Fixed entry order, timestamps and archive paths make repackaging the same inputs deterministic.
function Add-EngineFile([IO.Compression.ZipArchive]$Archive, [string]$Name, [IO.Stream]$Source) {
    try {
        $entry = $Archive.CreateEntry("engines/$Name")
        $entry.LastWriteTime = [DateTimeOffset]::new(2000, 1, 1, 0, 0, 0, [TimeSpan]::Zero)
        $target = $entry.Open()
        try { $Source.CopyTo($target) } finally { $target.Dispose() }
    } finally {
        $Source.Dispose()
    }
}

$OutputPath = $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($OutputPath)
New-Item -Path (Split-Path -Parent $OutputPath) -ItemType Directory -Force | Out-Null
$temp = "$OutputPath.$([guid]::NewGuid()).tmp"
$bundle = [IO.Compression.ZipFile]::OpenRead($LlamaZip)
try {
    $package = [IO.Compression.ZipFile]::Open($temp, [IO.Compression.ZipArchiveMode]::Create)
    try {
        Add-EngineFile $package 'babelhack-whisper.exe' ([IO.File]::OpenRead((Get-Item -LiteralPath $WhisperExe).FullName))
        Add-EngineFile $package 'LICENSE-whisper.cpp' ([IO.File]::OpenRead((Get-Item -LiteralPath $WhisperLicense).FullName))
        Add-EngineFile $package 'LICENSE-llama.cpp' ([IO.File]::OpenRead($LlamaLicense))
        # llama-server-impl imports mtmd even for text-only inference. ggml loads CPU variants at runtime.
        $files = @('llama-server.exe', 'llama-server-impl.dll', 'llama-common.dll', 'llama.dll',
                   'mtmd.dll', 'ggml.dll', 'ggml-base.dll', 'libomp.dll', 'LICENSE-LLVM-OpenMP')
        $files += $bundle.Entries.FullName -match '^ggml-cpu-[a-z0-9]+\.dll$'
        foreach ($name in $files) {
            $item = $bundle.GetEntry($name)
            if (!$item) { throw "Missing $name in llama.cpp $release." }
            Add-EngineFile $package $name ($item.Open())
        }
    } finally {
        $package.Dispose()
    }
    [IO.File]::Move($temp, $OutputPath, $true)
} finally {
    $bundle.Dispose()
    [IO.File]::Delete($temp)
}
Get-FileHash -LiteralPath $OutputPath -Algorithm SHA256
