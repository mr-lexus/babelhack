import { chromium, expect } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
const profile =
  process.env.BABELHACK_DATA_DIR || process.env.INTERVIEW_TRANSLATOR_DATA_DIR;
if (
  process.env.NATIVE_TEST_PROFILE !== "1" ||
  !profile ||
  !path.isAbsolute(profile)
)
  throw new Error(
    "Set NATIVE_TEST_PROFILE=1 and an absolute BABELHACK_DATA_DIR matching the isolated app",
  );
const browser = await chromium.connectOverCDP(
  process.env.NATIVE_CDP_URL || "http://127.0.0.1:9224",
);
const pages = browser.contexts().flatMap((c) => c.pages());
let main, overlay;
for (const p of pages) {
  await p.waitForFunction(() => document.readyState !== "loading");
  await p.waitForFunction(
    () => !!window.__TAURI_INTERNALS__?.metadata?.currentWindow?.label,
  );
  const label = await p.evaluate(
    () => window.__TAURI_INTERNALS__?.metadata?.currentWindow?.label,
  );
  if (label === "main") main = p;
  if (label === "overlay") overlay = p;
}
if (!main || !overlay) throw new Error("Both native windows must exist");
const errors = [];
main.on("pageerror", (e) => errors.push(e.message));
overlay.on("pageerror", (e) => errors.push(e.message));
await main
  .getByRole("button", { name: "Живой перевод", exact: true })
  .first()
  .click();
await expect(
  main.getByRole("heading", { name: "Живой перевод", exact: true }),
).toBeVisible();
const status = await main.evaluate(async () => {
  const c = await window.__TAURI_INTERNALS__.invoke("get_config");
  const devices = await window.__TAURI_INTERNALS__.invoke(
    "list_output_devices",
  );
  return {
    os: c.platform?.os,
    stable_device_ids: devices.every(
      (d) => typeof d.id === "string" && typeof d.name === "string",
    ),
    ready: c.ready,
    has_profiles:
      Array.isArray(c.profiles) &&
      c.profiles.every((p) => !("key" in p) && !("api_key" in p)),
    device_count: devices.length,
  };
});
console.log("Native preflight", JSON.stringify(status));
expect(status.os).toBe(
  process.platform === "win32"
    ? "windows"
    : process.platform === "darwin"
      ? "macos"
      : "linux",
);
expect(status.stable_device_ids).toBe(true);
expect(status.has_profiles).toBe(true);
expect(typeof status.ready).toBe("boolean");
const windowState = (command) =>
  main.evaluate(
    (command) =>
      window.__TAURI_INTERNALS__.invoke("plugin:window|" + command, {
        label: "main",
      }),
    command,
  );
expect(await windowState("is_decorated")).toBe(false);
await expect(main.locator(".window-titlebar .brand-icon")).toHaveAttribute(
  "src",
  "/brand/app-icon.svg",
);
await main
  .getByRole("button", { name: "Развернуть окно", exact: true })
  .click();
await expect.poll(() => windowState("is_maximized")).toBe(true);
await main
  .getByRole("button", { name: "Восстановить размер окна", exact: true })
  .click();
await expect.poll(() => windowState("is_maximized")).toBe(false);
await main
  .locator(".window-drag-area")
  .dispatchEvent("mousedown", { button: 0, detail: 2 });
await expect.poll(() => windowState("is_maximized")).toBe(true);
await main
  .getByRole("button", { name: "Восстановить размер окна", exact: true })
  .click();
await expect.poll(() => windowState("is_maximized")).toBe(false);
await main.getByRole("button", { name: "Свернуть окно", exact: true }).click();
await expect.poll(() => windowState("is_minimized")).toBe(true);
await windowState("unminimize");
await expect.poll(() => windowState("is_minimized")).toBe(false);
await expect(main.locator(".window-resize-edge")).toHaveCount(8);
await main.screenshot({
  path: "artifacts/native-custom-frame.png",
  fullPage: true,
});
console.log(
  "Native frameless window, custom minimize/maximize/restore and double-click: PASS",
);
await main.getByRole("button", { name: "Демо", exact: true }).click();
await expect(
  overlay.locator('.caption-live[data-provisional="true"] p'),
).not.toBeEmpty();
await overlay.screenshot({ path: "artifacts/native-streaming-draft.png" });
await expect(main.locator(".transcript-entry").first()).toContainText(
  "Расскажите немного о себе.",
  { timeout: 15000 },
);
await main.getByRole("button", { name: "Пауза", exact: true }).click();
await expect(main.locator(".status-badge")).toHaveText("На паузе");
await expect(overlay.locator(".overlay-content")).toContainText("Спасибо", {
  timeout: 5000,
});
await overlay.reload();
await expect(overlay.locator(".overlay-content")).toContainText("Спасибо", {
  timeout: 5000,
});
await main.screenshot({ path: "artifacts/native-live.png", fullPage: true });
await overlay.screenshot({ path: "artifacts/native-overlay.png" });
await main.reload();
await expect(main.locator(".status-badge")).toHaveText("На паузе");
await main.getByRole("button", { name: "Продолжить", exact: true }).click();
await main.getByRole("button", { name: "Завершить", exact: true }).click();
await expect(main.locator(".status-badge")).toHaveText("Готов к работе", {
  timeout: 15000,
});
await expect(main.locator(".transcript-entry").first()).toContainText(
  "Спасибо",
);
await main
  .getByRole("button", { name: "Настройки", exact: true })
  .first()
  .click();
await expect(
  main.getByRole("heading", { name: "Подключения", exact: true }),
).toBeVisible();
await main.screenshot({
  path: "artifacts/native-settings.png",
  fullPage: true,
});
await main.getByLabel("Переводить на", { exact: true }).selectOption("de");
await main.getByRole("button", { name: "Сохранить настройки" }).click();
await expect(main.getByRole("status")).toContainText("Настройки сохранены");
await main.reload();
await main
  .getByRole("button", { name: "Настройки", exact: true })
  .first()
  .click();
await expect(main.getByLabel("Переводить на", { exact: true })).toHaveValue(
  "de",
);
// Locale changes must reach both WebViews without changing the saved pair.
const uiLanguage = main.locator("#ui-language");
const languagePair = () =>
  main.evaluate(async () => {
    const config = await window.__TAURI_INTERNALS__.invoke("get_config");
    return [config.source_language, config.target_language];
  });
const pair = await languagePair();
await uiLanguage.selectOption("en");
await main.locator(".save-bar button").click();
await expect(main.locator("html")).toHaveAttribute("lang", "en");
await expect(overlay.locator("html")).toHaveAttribute("lang", "en");
await expect(overlay.getByLabel("Hide captions")).toBeAttached();
await main.reload();
await main.locator(".sidebar .nav-item").last().click();
await expect(uiLanguage).toHaveValue("en");
await expect(main.getByLabel("Translate to", { exact: true })).toHaveValue(
  "de",
);
expect(await languagePair()).toEqual(pair);
await uiLanguage.selectOption("ru");
await main.locator(".save-bar button").click();
await expect(main.locator("html")).toHaveAttribute("lang", "ru");
await expect(overlay.locator("html")).toHaveAttribute("lang", "ru");
console.log(
  "Native interface language, overlay and independent language pair: PASS",
);
// Only synthetic history is written, in the explicitly selected isolated profile.
const fixtureId = `123456789-${process.pid}`;
const fixture = {
  id: fixtureId,
  title: "Native smoke fixture",
  started_at: 123456789,
  ended_at: 123460000,
  source_language: "en",
  target_language: "ru",
  entries: [
    {
      id: 1,
      timestamp_ms: 100,
      source: "Hello",
      translation: "Привет",
      error: null,
    },
    {
      id: 2,
      timestamp_ms: 200,
      source: "Unfinished phrase",
      translation: "",
      error: null,
    },
  ],
};
await mkdir(path.join(profile, "sessions"), { recursive: true });
await writeFile(
  path.join(profile, "sessions", fixtureId + ".json"),
  JSON.stringify(fixture),
  { flag: "wx" },
);
await main
  .getByRole("button", { name: "История сессий", exact: true })
  .first()
  .click();
await main.getByLabel("Найти сессию", { exact: true }).fill("missing-fixture");
await expect(main.getByText("Сессий с таким названием нет.")).toBeVisible();
await main.getByLabel("Найти сессию", { exact: true }).fill("Native smoke");
await main
  .locator(".session-row > button:first-child")
  .filter({ hasText: fixture.title })
  .click();
await expect(main.locator(".transcript-entry").first()).toContainText("Привет");
await expect(main.locator(".transcript-entry").nth(1)).toContainText(
  "Перевод был прерван",
);
const search = main.getByLabel("Поиск по разговору");
await search.fill("ПРИВЕТ");
await expect(main.locator(".transcript-entry")).toHaveCount(1);
await search.fill("unfinished");
await expect(main.locator(".transcript-entry")).toHaveCount(1);
await expect(main.locator(".transcript-entry")).toContainText(
  "Unfinished phrase",
);
const remove = main.getByRole("button", {
  name: "Удалить сессию " + fixture.title,
  exact: true,
});
await remove.click();
await main.keyboard.press("Escape");
await expect(main.getByRole("dialog")).toHaveCount(0);
await expect(remove).toBeFocused();
await remove.click();
await main
  .getByRole("dialog")
  .getByRole("button", { name: "Удалить", exact: true })
  .click();
await expect(
  main.locator(".session-row").filter({ hasText: fixture.title }),
).toHaveCount(0);
await expect
  .poll(async () =>
    main.evaluate(async (id) => {
      const list = await window.__TAURI_INTERNALS__.invoke("list_sessions");
      return list.some((r) => r.id === id);
    }, fixtureId),
  )
  .toBe(false);
// Simulate a saved last session without recording audio or using cloud APIs.
// The demo itself must never have written this file.
const last = await main.evaluate(() =>
  window.__TAURI_INTERNALS__.invoke("get_session_state"),
);
expect(last.demo).toBe(true);
expect(last.active).toBe(false);
expect(last.session_id).toMatch(/^\d+-\d+$/);
await writeFile(
  path.join(profile, "sessions", last.session_id + ".json"),
  JSON.stringify({ ...fixture, id: last.session_id }),
  { flag: "wx" },
);
await main.evaluate(
  (id) => window.__TAURI_INTERNALS__.invoke("delete_session", { id }),
  last.session_id,
);
await expect(overlay.locator(".caption-final")).toHaveCount(0);
await main
  .getByRole("button", { name: "Живой перевод", exact: true })
  .first()
  .click();
await expect(main.locator(".transcript-entry")).toHaveCount(0);
await expect(main.locator(".translated-card")).not.toContainText("Спасибо");
await expect(
  main.evaluate(
    (id) => window.__TAURI_INTERNALS__.invoke("get_session", { id }),
    last.session_id,
  ),
).rejects.toThrow();
console.log(
  "Native demo/pause/resume/stop, both reloads, settings persistence, history/search/delete and device enumeration: PASS",
);
console.log("Page errors", JSON.stringify(errors));
expect(errors).toEqual([]);
if (process.env.NATIVE_CLOSE_ON_SUCCESS) {
  const closed = main.waitForEvent("close");
  await main
    .evaluate(() =>
      window.__TAURI_INTERNALS__.invoke("tray_action", { action: "quit" }),
    )
    .catch(() => {});
  await closed;
  console.log("Native graceful main-window shutdown: PASS");
}
await browser.close();
