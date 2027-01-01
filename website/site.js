const locale = document.querySelector(".locale");
const languageLinks = [...locale.querySelectorAll("a")];
const preference = "babelhack-language";
// A direct link always takes precedence over a previous selection.
if (location.pathname.endsWith("/")) {
  let languages = navigator.languages;
  try {
    const saved = localStorage.getItem(preference);
    if (saved) languages = [saved, ...languages];
  } catch {
    // The browser may block storage. Language links still work.
  }
  for (const language of languages) {
    const code = language.split("-")[0].toLowerCase();
    const link = languageLinks.find((a) => a.hreflang === code);
    if (!link) continue;
    if (code !== document.documentElement.lang)
      location.replace(link.href + location.search + location.hash);
    break;
  }
}
languageLinks.forEach((link) =>
  link.addEventListener("click", () => {
    try {
      localStorage.setItem(preference, link.hreflang);
    } catch {
      // No persistent storage is required for navigation.
    }
    locale.open = false;
  }),
);
document.addEventListener("click", (event) => {
  if (!locale.contains(event.target)) locale.open = false;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && locale.open) {
    locale.open = false;
    locale.querySelector("summary").focus();
  }
});

// All translations are timed to the same local recording.
const audio = document.querySelector("audio");
const play = document.querySelector(".play");
const volume = document.querySelector(".volume");
const slider = document.querySelector(".seek input");
const source = document.querySelector(".source");
const translation = document.querySelector(".translated");
const elapsed = document.getElementById("elapsed");
const audioError = document.getElementById("audio-error");
const target = document.getElementById("target");
const starts = [0, 4, 8.1, 11.4];
const original = JSON.parse(source.dataset.lines);
let captions;

function showTime(seconds) {
  slider.value = seconds;
  slider.parentElement.style.setProperty(
    "--progress",
    (seconds / slider.max) * 100 + "%",
  );
  elapsed.textContent = "0:" + String(Math.floor(seconds)).padStart(2, "0");
  const index = starts.findLastIndex((start) => start <= seconds);
  if (source.textContent !== original[index])
    source.textContent = original[index];
  if (translation.textContent !== captions[index])
    translation.textContent = captions[index];
}

function selectTarget() {
  captions = JSON.parse(target.selectedOptions[0].dataset.lines);
  translation.lang = target.value;
  document.getElementById("target-code").textContent = target.value;
  showTime(audio.currentTime);
}
target.addEventListener("change", selectTarget);
selectTarget();

function syncPlayback() {
  const state = !audio.paused
    ? "pause"
    : audio.ended
      ? "replay"
      : audio.currentTime > 0
        ? "resume"
        : "play";
  play.title = play.dataset[state];
  play.setAttribute("aria-label", play.title);
  play.classList.toggle("playing", !audio.paused);
  document
    .querySelector(".demo")
    .classList.toggle("playing", !audio.paused && !document.hidden);
}
document.addEventListener("visibilitychange", syncPlayback);
const demo = document.querySelector(".demo");
new IntersectionObserver(([entry]) =>
  demo.classList.toggle("visible", entry.isIntersecting),
).observe(demo);
play.addEventListener("click", async () => {
  if (!audio.paused) {
    audio.pause();
    return;
  }
  audioError.textContent = "";
  try {
    await audio.play();
  } catch (error) {
    if (error.name !== "AbortError")
      audioError.textContent = audioError.dataset.error;
  }
});
audio.addEventListener("timeupdate", () => showTime(audio.currentTime));
for (const event of ["play", "pause", "ended", "seeked"])
  audio.addEventListener(event, syncPlayback);
slider.addEventListener("input", () => {
  const position = slider.valueAsNumber;
  showTime(position);
  audio.currentTime = position;
});
volume.addEventListener("click", () => {
  audio.muted = !audio.muted;
  volume.classList.toggle("muted", audio.muted);
  volume.title = audio.muted ? volume.dataset.unmute : volume.dataset.mute;
  volume.setAttribute("aria-label", volume.title);
});
document.querySelector(".original").addEventListener("click", (event) => {
  source.hidden = !source.hidden;
  event.currentTarget.setAttribute("aria-pressed", String(!source.hidden));
});
document.querySelector(".font-size").addEventListener("click", (event) => {
  const large = document.querySelector(".captions").classList.toggle("large");
  event.currentTarget.setAttribute("aria-pressed", String(large));
});

// Derive new URLs from the versioned link in the page.
const macDownload = document.getElementById("mac-download");
const releaseBase = macDownload.href.slice(
  0,
  -macDownload.dataset.asset.length,
);
const platformTabs = [...document.querySelectorAll("[data-platform]")];
function selectPlatform(platform, focus = false) {
  platformTabs.forEach((tab) => {
    const selected = tab.dataset.platform === platform;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    const panel = document.getElementById(tab.getAttribute("aria-controls"));
    panel.hidden = !selected;
    if (selected && focus) tab.focus();
  });
}
platformTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectPlatform(tab.dataset.platform));
  tab.addEventListener("keydown", (event) => {
    let target;
    if (event.key === "ArrowRight") target = (index + 1) % platformTabs.length;
    if (event.key === "ArrowLeft")
      target = (index + platformTabs.length - 1) % platformTabs.length;
    if (event.key === "Home") target = 0;
    if (event.key === "End") target = platformTabs.length - 1;
    if (target !== undefined) {
      event.preventDefault();
      selectPlatform(platformTabs[target].dataset.platform, true);
    }
  });
});
// Detect only the OS family, never guess CPU architecture from the browser.
const userAgent = navigator.userAgent;
const mobile =
  /Android|iPhone|iPad|iPod/.test(userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
selectPlatform(
  !mobile && /Macintosh|Mac OS X/.test(userAgent)
    ? "macos"
    : !mobile && /Linux/.test(userAgent)
      ? "linux"
      : "windows",
);
function setDownload(id, asset, label) {
  const link = document.getElementById(id);
  link.href = releaseBase + asset;
  link.dataset.asset = asset;
  if (label) link.querySelector("span").textContent = label;
}
function updateMac() {
  const arch = document.getElementById("mac-arch").value;
  const chip = arch === "arm64" ? "Apple Silicon" : "Intel";
  setDownload("mac-download", `macos-${arch}.dmg`, `.dmg · ${chip}`);
  setDownload("mac-zip", `macos-${arch}.app.zip`);
  setDownload("mac-engines", `macos-${arch}-engines.zip`, chip);
}
document.getElementById("mac-arch").addEventListener("change", updateMac);
function updateLinux() {
  const arch = document.getElementById("linux-arch").value;
  const format = document.getElementById("linux-format").value;
  const chip = arch === "arm64" ? "ARM64" : "x64";
  setDownload(
    "linux-download",
    `linux-${arch}.${format}`,
    `.${format} · ${chip}`,
  );
  setDownload("linux-engines", `linux-${arch}-engines.zip`, chip);
}
document.getElementById("linux-arch").addEventListener("change", updateLinux);
document.getElementById("linux-format").addEventListener("change", updateLinux);
updateMac();
updateLinux();

const gallery = document.querySelectorAll("[data-gallery]");
const image = document.getElementById("workspace-image");
const shot = document.querySelector(".workspace-shot");
gallery.forEach((button) =>
  button.addEventListener("click", () => {
    image.src = "assets/app-" + button.dataset.gallery + ".png";
    image.alt = button.textContent.trim();
    shot.href = image.src;
    document.getElementById("gallery-description").textContent = image.alt;
    gallery.forEach((other) =>
      other.setAttribute("aria-pressed", String(button === other)),
    );
  }),
);
const dialog = document.getElementById("screenshot-dialog");
shot.addEventListener("click", (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  const full = document.getElementById("screenshot-full");
  full.src = image.getAttribute("src");
  full.alt = image.alt;
  document.getElementById("screenshot-caption").textContent = image.alt;
  dialog.showModal();
});
document
  .querySelector(".dialog-close")
  .addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
      dialog.close();
  }
});
dialog.addEventListener("close", () => shot.focus({ preventScroll: true }));
document.documentElement.classList.add("js");
