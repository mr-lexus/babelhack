import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { LANGUAGES } from "../src/types";

test.use({ locale: "ru-RU" });

test("real screenshots load, gallery and modal work with keyboard", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("./");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Субтитры для видео и звонков",
  );
  await expect(page).toHaveTitle(/^Babel Hack/);
  await page
    .getByRole("button", { name: "Окно субтитров", exact: true })
    .click();
  await expect(page.locator("#workspace-image")).toHaveAttribute(
    "src",
    "assets/app-overlay.png",
  );
  await page.getByRole("button", { name: "Настройки", exact: true }).click();
  await expect(page.locator("#workspace-image")).toHaveAttribute(
    "src",
    "assets/app-settings.png",
  );
  const trigger = page.getByRole("link", {
    name: "Увеличить скриншот приложения",
    exact: true,
  });
  await trigger.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.locator("#screenshot-full")).toHaveAttribute(
    "src",
    "assets/app-settings.png",
  );
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await page
    .getByRole("button", { name: "Живой перевод", exact: true })
    .click();
  await expect(page.locator("#workspace-image")).toHaveAttribute(
    "src",
    "assets/app-session.png",
  );
  await page.locator("#workspace-image").scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      page
        .locator("img[src]")
        .evaluateAll((images) =>
          images.every(
            (image) =>
              (image as HTMLImageElement).complete &&
              (image as HTMLImageElement).naturalWidth > 0,
          ),
        ),
    )
    .toBe(true);
  expect(errors).toEqual([]);
});

test("the narrated demo only starts on request and keeps both captions in sync", async ({
  page,
}) => {
  await page.goto("./");
  const clip = page.locator("audio");
  const play = page.locator(".play");
  const slider = page.getByRole("slider");
  await expect(clip).toHaveJSProperty("paused", true);
  await expect(page.locator(".source")).toContainText("I heard the ocean");
  await page.getByRole("button", { name: "Выключить звук" }).click();
  await expect(clip).toHaveJSProperty("muted", true);
  await play.click();
  await expect(play).toHaveAccessibleName("Пауза");
  await expect
    .poll(() => clip.evaluate((el) => (el as HTMLAudioElement).currentTime))
    .toBeGreaterThan(0);
  await play.click();
  await expect(clip).toHaveJSProperty("paused", true);
  await slider.press("End");
  await slider.press("ArrowLeft");
  await expect(page.locator(".translated")).toContainText("выключила радио");
  await expect(page.locator(".source")).toContainText("turned off the radio");
  await page.getByRole("button", { name: "Показывать оригинал" }).click();
  await expect(page.locator(".source")).toBeHidden();
  const size = page.getByRole("button", { name: "Увеличить субтитры" });
  const fontSize = () =>
    page
      .locator(".translated")
      .evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
  const before = await fontSize();
  await size.click();
  expect(await fontSize()).toBeGreaterThan(before);
  await slider.press("Home");
  await expect(page.locator(".translated")).toContainText("услышала океан");
  await expect(page.locator("#audio-error")).toBeEmpty();
});

test("download selectors map 12 app packages and 5 engine archives with keyboard tabs", async ({
  page,
}) => {
  await page.goto("./");
  const base =
    "https://github.com/mr-lexus/babelhack/releases/download/v0.9.0/BabelHack-0.9.0-";
  await page.getByRole("tab", { name: "Windows", exact: true }).click();
  await expect(
    page.locator('[data-asset="windows-x64-setup.exe"]'),
  ).toHaveAttribute("href", base + "windows-x64-setup.exe");
  await expect(page.locator('[data-asset="windows-x64.exe"]')).toHaveAttribute(
    "href",
    base + "windows-x64.exe",
  );
  await expect(page.locator("#panel-windows .engines a")).toHaveAttribute(
    "href",
    base + "windows-x64-engines.zip",
  );
  await page
    .getByRole("tab", { name: "Windows", exact: true })
    .press("ArrowRight");
  await expect(
    page.getByRole("tab", { name: "macOS", exact: true }),
  ).toBeFocused();
  await expect(page.locator("#panel-macos")).toBeVisible();
  for (const arch of ["arm64", "x64"]) {
    await page.locator("#mac-arch").selectOption(arch);
    await expect(page.locator("#mac-download")).toHaveAttribute(
      "href",
      base + `macos-${arch}.dmg`,
    );
    await expect(page.locator("#mac-zip")).toHaveAttribute(
      "href",
      base + `macos-${arch}.app.zip`,
    );
    await expect(page.locator("#mac-engines")).toHaveAttribute(
      "href",
      base + `macos-${arch}-engines.zip`,
    );
    await expect(page.locator("#mac-engines")).toContainText(
      arch === "x64" ? "Intel" : "Apple Silicon",
    );
  }
  await page.getByRole("tab", { name: "Linux", exact: true }).click();
  for (const arch of ["x64", "arm64"])
    for (const format of ["deb", "rpm", "AppImage"]) {
      await page.locator("#linux-arch").selectOption(arch);
      await page.locator("#linux-format").selectOption(format);
      await expect(page.locator("#linux-download")).toHaveAttribute(
        "href",
        base + `linux-${arch}.${format}`,
      );
      await expect(page.locator("#linux-engines")).toHaveAttribute(
        "href",
        base + `linux-${arch}-engines.zip`,
      );
      await expect(page.locator("#linux-engines")).toContainText(
        arch === "x64" ? "x64" : "ARM64",
      );
    }
});

test("responsive layouts have no horizontal overflow or WCAG A/AA violations", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  for (const width of [320, 390, 720, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect
      .poll(() =>
        page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      )
      .toBe(true);
    for (const platform of ["Windows", "macOS", "Linux"]) {
      await page.getByRole("tab", { name: platform, exact: true }).click();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    }
  }
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const scan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(scan.violations).toEqual([]);
  }
});

test("sharing metadata, downloads and FAQ work without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:1431/babelhack/");
  const publicURL = "https://mr-lexus.github.io/babelhack/";
  const imageURL = `${publicURL}assets/social-card-v3.png`;
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    publicURL,
  );
  for (const [property, value] of Object.entries({
    "og:type": "website",
    "og:url": publicURL,
    "og:image": imageURL,
    "og:image:type": "image/png",
    "og:image:width": "1200",
    "og:image:height": "630",
  })) {
    await expect(page.locator(`meta[property="${property}"]`)).toHaveAttribute(
      "content",
      value,
    );
  }
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    "content",
    "summary_large_image",
  );
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
    "content",
    imageURL,
  );
  for (const field of ["title", "description", "image:alt"]) {
    const value = await page
      .locator(`meta[property="og:${field}"]`)
      .getAttribute("content");
    expect(value?.length).toBeGreaterThan(10);
    await expect(page.locator(`meta[name="twitter:${field}"]`)).toHaveAttribute(
      "content",
      value!,
    );
  }
  // Follow the published absolute path on the local server, like a crawler.
  const imageResponse = await context.request.get(new URL(imageURL).pathname);
  expect(imageResponse.status()).toBe(200);
  expect(imageResponse.headers()["content-type"]).toBe("image/png");
  const png = await imageResponse.body();
  expect(png.subarray(0, 8)).toEqual(
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  );
  expect(png.readUInt32BE(16)).toBe(1200);
  expect(png.readUInt32BE(20)).toBe(630);
  expect(png.length).toBeLessThan(1_000_000);
  await expect(page.locator("#panel-windows")).toBeVisible();
  await expect(page.locator("#panel-macos")).toBeVisible();
  await expect(page.locator("#panel-linux")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "все сборки на GitHub" }),
  ).toBeVisible();
  await page
    .getByText("Можно пользоваться без интернета?", { exact: true })
    .click();
  await expect(
    page.getByText("Для автономного перевода облачные ключи не нужны.", {
      exact: false,
    }),
  ).toBeVisible();
  await expect(
    page.getByText("Задержка зависит от компьютера и модели.", {
      exact: false,
    }),
  ).toBeVisible();
  await context.close();
});

test("the scene only moves during playback in view and respects reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("./");
  const scene = page.locator(".landscape");
  await expect(scene).toHaveCSS("animation-play-state", "paused");
  await page.locator(".volume").click();
  await page.locator(".play").click();
  await expect(scene).toHaveCSS("animation-play-state", "running");
  const first = await scene.evaluate((el) => getComputedStyle(el).transform);
  await expect
    .poll(() => scene.evaluate((el) => getComputedStyle(el).transform))
    .not.toBe(first);
  await page.locator("#download").scrollIntoViewIfNeeded();
  await expect(scene).toHaveCSS("animation-play-state", "paused");
  await scene.scrollIntoViewIfNeeded();
  await expect(scene).toHaveCSS("animation-play-state", "running");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(scene).toHaveCSS("animation-name", "none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(scene).toHaveCSS("animation-name", "landscape-drift");
  await page.locator(".play").click();
  await expect(scene).toHaveCSS("animation-play-state", "paused");
});

test("every app language has a complete static page and an accessible language menu", async ({
  browser,
  baseURL,
}) => {
  // This scenario loads and resizes each language with scripts disabled.
  test.setTimeout(8000 * Object.keys(LANGUAGES).length);
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL,
  });
  const page = await context.newPage();
  const titles = new Set();
  for (const [lang, name] of Object.entries(LANGUAGES)) {
    const file = lang === "ru" ? "index.html" : lang + ".html";
    const canonical =
      "https://mr-lexus.github.io/babelhack/" + (lang === "ru" ? "" : file);
    await page.goto(file);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      canonical,
    );
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      canonical,
    );
    await expect(page.locator('link[rel="alternate"]')).toHaveCount(
      Object.keys(LANGUAGES).length + 1,
    );
    const heading = await page.locator("h1").innerText();
    expect(await page.title()).toContain(heading);
    titles.add(heading);
    const html = await page.content();
    expect(html).not.toContain("{{");
    expect(html).not.toContain("0.8.0");
    expect(html).toContain("BYOK");
    expect(html).toContain("releases/download/v0.9.0/SHA256SUMS.txt");
    await expect(page.locator(".engines a")).toHaveCount(3);
    const docs = `https://github.com/mr-lexus/babelhack/blob/main/docs/${lang}/`;
    for (const topic of ["README", "ARCHITECTURE", "PLATFORMS", "SECURITY"]) {
      await expect(page.locator(`a[href="${docs}${topic}.md"]`)).toHaveCount(
        topic === "README" ? 3 : 1,
      );
    }
    await expect(page.locator(".translated")).toHaveAttribute(
      "lang",
      lang === "en" ? "ru" : lang,
    );
    await expect(page.locator(".pipeline li")).toHaveCount(4);
    await expect(page.locator(".steps li")).toHaveCount(3);
    await expect(page.locator(".faq summary")).toHaveCount(5);
    await page.locator(".locale summary").click();
    await expect(page.locator(".locale [aria-current=page]")).toHaveText(name);
    await expect(page.locator(".locale a")).toHaveCount(
      Object.keys(LANGUAGES).length,
    );
    for (const width of [320, 390, 960, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      expect(overflow, lang + " at " + width).toBe(0);
    }
    await page.locator('.locale a[lang="en"]').click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  }
  expect(titles.size).toBe(Object.keys(LANGUAGES).length);
  await context.close();
});

test("explicit links take priority over remembered and browser languages", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ locale: "de-DE", baseURL });
  const page = await context.newPage();
  await page.goto("./#product");
  await expect(page).toHaveURL(/de\.html#product$/);
  await page.locator(".locale summary").click();
  await page.keyboard.press("Escape");
  await expect(page.locator(".locale summary")).toBeFocused();
  await expect(page.locator(".locale nav")).toBeHidden();
  await page.locator(".locale summary").click();
  await page.getByRole("link", { name: "Français", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await page.goto("ja.html");
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  await page.goto("./");
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.locator(".play")).toHaveAccessibleName("Écouter la démo");
  await context.close();
});

test("switch subtitle translations at any point in the English recording", async ({
  page,
}) => {
  await page.goto("en.html");
  const target = page.locator("#target");
  const line = page.locator(".translated");
  const captions = new Set();
  await page.getByRole("slider").press("End");
  await page.getByRole("slider").press("ArrowLeft");
  for (const code of Object.keys(LANGUAGES).filter((code) => code !== "en")) {
    await target.selectOption(code);
    await expect(line).toHaveAttribute("lang", code);
    await expect(page.locator(".source")).toContainText("turned off the radio");
    captions.add(await line.innerText());
  }
  expect(captions.size).toBe(Object.keys(LANGUAGES).length - 1);
  await target.selectOption("es");
  await expect(line).toContainText("apagué la radio");
  await page.getByRole("slider").press("Home");
  await expect(line).toContainText("Oí el océano");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});
