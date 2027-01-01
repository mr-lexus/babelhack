import { createContext, useContext } from "react";
import type English from "./locales/en.json";

export type Message = keyof typeof English;
type Dictionary = Record<Message, string>;
const catalogs = import.meta.glob<Dictionary>("./locales/*.json", {
  import: "default",
});
const loaded = new Map<string, Dictionary>();

// Each language is a local asset in the desktop bundle. Only load the selected
// language in each window and retain it across configuration notifications.
export async function loadLanguage(language: string) {
  const load = catalogs["./locales/" + language + ".json"];
  if (load && !loaded.has(language)) loaded.set(language, await load());
}

// Rust reports application errors in the source language. Only format these
// at display time, so an open session can change languages without rewriting
// its transcript, user-supplied names, device labels or server responses.
function messageTemplates(dictionary?: Dictionary) {
  return (Object.keys(dictionary ?? {}) as Message[])
    .filter(
      (key) =>
        key.includes("{0}") &&
        (!key.startsWith("{0}") ||
          key.includes("Не удалось убрать файл модели")),
    )
    .map((key) => {
      const parts = key
        .split(/\{\d\}/)
        .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
      return {
        key,
        pattern: new RegExp("^" + parts.join("([\\s\\S]*?)") + "$"),
      };
    });
}

export function translator(language = "ru") {
  const dictionary = loaded.get(language);
  const templates = messageTemplates(dictionary);
  const locale = dictionary ? language : "ru";
  function t(key: Message, ...args: (string | number)[]) {
    const text = dictionary?.[key] ?? key;
    return text.replace(/\{(\d)\}/g, (token, n: string) =>
      String(args[Number(n)] ?? token),
    );
  }
  function message(value: string | null | undefined): string {
    if (!value || !dictionary || !/[А-Яа-яЁё]/.test(value)) return value ?? "";
    if (Object.hasOwn(dictionary, value)) return dictionary[value as Message];
    // Managed probes can return both startup timing and a warning.
    const startup = /^(Подготовка модели заняла \d+ мс\.) (.+)$/.exec(value);
    if (startup) return message(startup[1]) + " " + message(startup[2]);
    for (const { key, pattern } of templates) {
      const match = pattern.exec(value);
      if (!match) continue;
      const args = match.slice(1);
      if (
        key === "Распознавание: {0}" ||
        key.startsWith("Аудиоустройство отключено:") ||
        key.startsWith("{0} Не удалось убрать файл модели.")
      )
        args[0] = message(args[0]);
      return t(key, ...args);
    }
    // A named profile can prefix a startup error. The name is user content.
    const divider = value.lastIndexOf(" — ");
    if (divider >= 0) {
      const reason = value.slice(divider + 3);
      if (Object.hasOwn(dictionary, reason))
        return value.slice(0, divider + 3) + t(reason as Message);
    }
    return value;
  }
  return Object.assign(t, { locale, message });
}
export type Translator = ReturnType<typeof translator>;
export const LanguageContext = createContext(translator());
export function useT() {
  return useContext(LanguageContext);
}
