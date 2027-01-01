import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { LANGUAGES } from "../src/types";
const en = JSON.parse(readFileSync("src/locales/en.json", "utf8")) as Record<
  string,
  string
>;

const languages = Object.keys(LANGUAGES);
const catalog = (language: string) =>
  language === "ru"
    ? Object.fromEntries(Object.keys(en).map((key) => [key, key]))
    : (JSON.parse(
        readFileSync("src/locales/" + language + ".json", "utf8"),
      ) as Record<string, string>);

test("all interface catalogs contain the same messages and substitutions", () => {
  expect(languages).toHaveLength(14);
  const fields = (value: string) =>
    (value.match(/\{\d+\}/g) ?? []).sort().join();
  for (const code of languages) {
    const labels = catalog(code);
    expect(Object.keys(labels).sort()).toEqual(Object.keys(en).sort());
    const invalid = Object.entries(labels).filter(
      ([key, text]) =>
        !text.trim() ||
        fields(key) !== fields(text) ||
        (!["uk", "ru"].includes(code) && /[А-Яа-яЁё]/.test(text)),
    );
    expect(invalid, code).toEqual([]);
  }
});

test("saving the interface language preserves the speech and translation languages", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator(".sidebar .nav-item").last().click();
  const ui = page.locator("#ui-language");
  await expect(ui).toHaveValue("ru");
  await expect(ui.locator("option")).toHaveCount(14);
  await page.getByLabel("Язык собеседника", { exact: true }).selectOption("de");
  await page.getByLabel("Переводить на", { exact: true }).selectOption("ja");
  await ui.selectOption("en");
  await expect(page.locator("html")).toHaveAttribute("lang", "ru");
  await page.locator(".save-bar button").click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(
    page.getByRole("status").filter({ hasText: "Settings saved" }),
  ).toBeVisible();
  await expect(page.getByLabel("Speech language", { exact: true })).toHaveValue(
    "de",
  );
  await expect(page.getByLabel("Translate to", { exact: true })).toHaveValue(
    "ja",
  );
  await page.locator(".sidebar .nav-item").first().click();
  await expect(page.locator(".language-pair")).toContainText("Deutsch");
  await expect(page.locator(".language-pair")).toContainText("日本語");
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Live translation", exact: true }),
  ).toBeVisible();
  await page.locator(".sidebar .nav-item").last().click();
  await expect(ui).toHaveValue("en");
  await page.goto("/?overlay");
  await expect(page.getByLabel("Hide captions")).toBeAttached();
  await expect(page.locator(".overlay-placeholder")).toHaveText(
    "Captions will appear here",
  );
});

test("every supported language renders all three screens and the caption controls", async ({
  page,
}) => {
  test.setTimeout(150000);
  await page.goto("/");
  const nav = page.locator(".mobile-nav button");
  await page.setViewportSize({ width: 390, height: 844 });
  const noOverflow = async (code: string) => {
    const overflow = await page.evaluate(() =>
      [
        document.documentElement,
        ...document.querySelectorAll(
          ".workspace, .settings-layout, .settings-main",
        ),
      ]
        .filter(
          (el) => el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 2,
        )
        .map((el) => [
          el.className || el.tagName,
          el.scrollWidth - el.clientWidth,
        ]),
    );
    expect(overflow, code).toEqual([]);
  };
  await nav.last().click();
  for (const code of languages) {
    const labels = catalog(code);
    await page.locator("#ui-language").selectOption(code);
    await page.locator(".save-bar button").click();
    await expect(page.locator("html")).toHaveAttribute("lang", code);
    await expect(page.locator("#interface-label")).toHaveText(
      labels["Язык интерфейса"],
    );
    await expect(page.locator(".save-bar button")).toHaveText(
      labels["Сохранить настройки"],
    );
    await expect(
      page.locator(".settings-main .connection h3").first(),
    ).toHaveText(labels["Распознавание речи"]);
    await noOverflow(code + " settings");
    await nav.nth(1).click();
    await expect(page.locator("h1")).toHaveText(labels["История сессий"]);
    await noOverflow(code + " history");
    await nav.first().click();
    await expect(page.locator("h1")).toHaveText(labels["Живой перевод"]);
    await expect(page.locator(".diagnostics-toggle")).toHaveText(
      labels["Диагностика подключения"],
    );
    await noOverflow(code + " live");
    await nav.last().click();
  }
  for (const code of languages) {
    const labels = catalog(code);
    await page.evaluate(
      (code) => localStorage.setItem("babelhack.ui_language", code),
      code,
    );
    await page.goto("/?overlay=" + code);
    await expect(page.locator("html")).toHaveAttribute("lang", code);
    await expect(page.locator(".overlay-placeholder")).toHaveText(
      labels["Субтитры появятся здесь"],
    );
    await expect(page.locator(".resize-grip")).toHaveAccessibleName(
      labels["Изменить размер субтитров"],
    );
  }
});
