import { test, expect, type Page } from "@playwright/test";

async function desktopSettings(page: Page, url = "/") {
  await page.route("**/src/main.tsx*", async (route) => {
    const response = await route.fetch();
    await route.fulfill({
      response,
      body: 'import "/tests/mock-desktop.ts";\n' + (await response.text()),
    });
  });
  await page.goto(url);
  await page
    .locator(".sidebar")
    .getByRole("button", { name: "Настройки" })
    .click();
}

test("a slow model start can be cancelled before capture", async ({ page }) => {
  await desktopSettings(page, "/?slow-start");
  await page
    .locator(".sidebar")
    .getByRole("button", { name: "Живой перевод" })
    .click();
  const start = page.getByRole("button", { name: "Начать перевод" });
  await start.click();
  await page.getByRole("button", { name: "Отменить запуск" }).click();
  await expect(page.getByRole("status")).toContainText("Запуск отменён");
  await expect(start).toBeEnabled();
});

test("editing a route applies to the next session and leaves the active route visible", async ({
  page,
}) => {
  await desktopSettings(page);
  const nav = page.locator(".sidebar");
  await nav.getByRole("button", { name: "Живой перевод" }).click();
  await page.getByRole("button", { name: "Начать перевод" }).click();
  await expect(page.locator(".session-route")).toContainText("Сервер A");
  await nav.getByRole("button", { name: "Настройки" }).click();
  await expect(page.getByText(/применятся к следующей сессии/)).toBeVisible();
  await page
    .getByLabel("Добавить профиль · Распознавание речи")
    .selectOption({ label: "Vosk" });
  await page.getByRole("button", { name: "Сохранить настройки" }).click();
  await expect(page.getByRole("status")).toContainText("Настройки сохранены");
  await nav.getByRole("button", { name: "Живой перевод" }).click();
  await expect(page.locator(".session-route")).toContainText("Сервер A");
  await expect(page.locator(".session-route")).not.toContainText("Vosk");
});

test("a draft API key never follows a changed server, and removal is explicit", async ({
  page,
}) => {
  await desktopSettings(page);
  const speech = page.getByRole("group", { name: "Распознавание речи" });
  const key = speech.getByLabel("API-ключ", { exact: true });
  await key.fill("test-placeholder");
  await speech.getByRole("button", { name: "Параметры" }).click();
  await speech.getByLabel("Полный адрес API").fill("wss://example.org/listen");
  await expect(key).toHaveValue("");
  const check = speech.getByRole("button", { name: "Проверить" });
  await expect(check).toBeDisabled();
  await key.fill("another-placeholder");
  await check.click();
  await expect(speech.getByText(/Ответ за 42 мс/)).toBeVisible();
  await page
    .getByRole("group", { name: "Перевод текста" })
    .getByRole("button", { name: "Удалить ключ" })
    .click();
  await page.getByRole("button", { name: "Сохранить настройки" }).click();
  await expect(key).toHaveValue("");
  const saved = await page.evaluate(() => (window as any).savedArgs);
  expect(saved.credentialChanges).toEqual([
    { id: "deepgram", key: "another-placeholder" },
    { id: "openai", key: null },
  ]);
  expect(JSON.stringify(saved.config)).not.toContain("placeholder");
});

test("managed models support download cancellation, installation and file import", async ({
  page,
}) => {
  await desktopSettings(page);
  const speech = page.getByRole("group", { name: "Распознавание речи" });
  const translation = page.getByRole("group", { name: "Перевод текста" });
  await speech
    .getByLabel(/Добавить профиль/)
    .selectOption({ label: "Whisper на компьютере" });
  await speech.getByLabel("Локальная модель").selectOption("whisper");
  await expect(speech.getByText(/10 МБ · MIT/)).toBeVisible();
  const download = speech.getByRole("button", { name: /Скачать/ });
  await download.click();
  await expect(speech.getByText("5 МБ из 10 МБ")).toBeVisible();
  await translation
    .getByLabel(/Добавить профиль/)
    .selectOption({ label: "Перевод на компьютере" });
  await speech.getByRole("button", { name: "Отменить загрузку" }).click();
  await expect(speech.getByRole("alert")).toContainText("отменена");
  await download.click();
  await expect(
    speech.getByRole("button", { name: "Удалить файл" }),
  ).toBeVisible();
  await translation.getByRole("button", { name: /Свой файл GGUF/ }).click();
  await expect(translation.getByLabel("Локальная модель")).toHaveValue("local");
  await translation.getByLabel("Вычисления").selectOption("gpu");
  await page.getByRole("button", { name: "Сохранить настройки" }).click();
  await expect(page.getByRole("status")).toContainText("Настройки сохранены");
  const saved = await page.evaluate(() => (window as any).savedArgs);
  expect(saved.config.profiles).toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        protocol: "managed_whisper",
        model: "whisper",
        endpoint: "",
        auth: "none",
      }),
      expect.objectContaining({
        protocol: "managed_llama",
        model: "local",
        acceleration: "gpu",
        endpoint: "",
        auth: "none",
      }),
    ]),
  );
  await translation.getByRole("button", { name: "Забыть путь" }).click();
  await expect(translation.getByText(/Сам файл останется/)).toBeVisible();
  await translation.getByRole("button", { name: "Подтвердить" }).click();
  await expect(translation.getByLabel("Локальная модель")).toHaveValue("");
});

test("saved profiles stay independent and reveal both destinations", async ({
  page,
}) => {
  await page.goto("/");
  const nav = page.locator(".sidebar");
  await nav.getByRole("button", { name: "Настройки" }).click();
  const speech = page.getByRole("group", { name: "Распознавание речи" });
  const translation = page.getByRole("group", { name: "Перевод текста" });
  await speech
    .getByLabel(/Добавить профиль/)
    .selectOption({ label: "whisper.cpp" });
  await expect(speech.getByText(/фрагменты WAV/)).toBeVisible();
  await expect(speech.getByLabel("API-ключ", { exact: true })).toHaveCount(0);
  const url = speech.getByLabel("Полный адрес API");
  await url.fill("http://server.example/inference");
  await expect(speech.getByText(/Укажите полный адрес/)).toBeVisible();
  await url.fill("http://127.0.0.1:8081/inference");
  await translation
    .getByLabel(/Добавить профиль/)
    .selectOption({ label: "Ollama" });
  await translation.getByLabel("Название профиля").fill("Домашний перевод");
  await translation.getByLabel("Модель перевода").fill("model-a");
  await translation.getByLabel("Ответ Chat Completions").selectOption("full");
  await expect(
    translation.getByText(/Перевод появляется целиком/),
  ).toBeVisible();
  const speechId = await speech.getByLabel(/^Профиль ·/).inputValue();
  const translationId = await translation.getByLabel(/^Профиль ·/).inputValue();
  expect(speechId).not.toBe(translationId);
  await page.getByRole("button", { name: "Сохранить настройки" }).click();
  await expect(page.getByRole("status")).toContainText("Настройки сохранены");
  await nav.getByRole("button", { name: "Живой перевод" }).click();
  await expect(page.locator(".session-route")).toContainText(
    "whisper.cpp (127.0.0.1:8081)",
  );
  await expect(page.locator(".session-route")).toContainText(
    "Домашний перевод (127.0.0.1:11434)",
  );
  await nav.getByRole("button", { name: "Настройки" }).click();
  await speech.getByLabel(/^Профиль ·/).selectOption("deepgram");
  await expect(translation.getByLabel(/^Профиль ·/)).toHaveValue(translationId);
  await speech.getByLabel(/^Профиль ·/).selectOption(speechId);
  await speech.getByRole("button", { name: "Параметры" }).click();
  await expect(url).toHaveValue("http://127.0.0.1:8081/inference");
  await speech.getByRole("button", { name: "Удалить профиль" }).click();
  await speech.getByRole("button", { name: "Подтвердить удаление" }).click();
  await expect(speech.getByLabel(/^Профиль ·/)).toHaveValue("");
  await expect(translation.getByLabel(/^Профиль ·/)).toHaveValue(translationId);
});
