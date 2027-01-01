import { DEFAULT_CONFIG, type Config, type Profile } from "./types";
import type { Translator } from "./i18n";

type Template = Omit<Profile, "id">;
export const SPEECH_TEMPLATES: Template[] = [
  DEFAULT_CONFIG.profiles[0],
  {
    name: "Whisper на компьютере",
    protocol: "managed_whisper",
    endpoint: "",
    model: "",
    auth: "none",
    response_mode: "full",
    acceleration: "cpu",
  },
  {
    name: "Vosk",
    protocol: "vosk",
    endpoint: "ws://127.0.0.1:2700",
    model: "",
    auth: "none",
    response_mode: "stream",
  },
  {
    name: "whisper.cpp",
    protocol: "whisper_cpp",
    endpoint: "http://127.0.0.1:8080/inference",
    model: "",
    auth: "none",
    response_mode: "full",
  },
  {
    name: "Audio Transcriptions",
    protocol: "audio_transcriptions",
    endpoint: "",
    model: "whisper-1",
    auth: "bearer",
    response_mode: "full",
  },
];

export const TRANSLATION_TEMPLATES: Template[] = [
  DEFAULT_CONFIG.profiles[1],
  {
    name: "Перевод на компьютере",
    protocol: "managed_llama",
    endpoint: "",
    model: "",
    auth: "none",
    response_mode: "stream",
    acceleration: "cpu",
  },
  {
    name: "OpenRouter",
    protocol: "chat_completions",
    endpoint: "https://openrouter.ai/api/v1/chat/completions",
    model: "",
    auth: "bearer",
    response_mode: "stream",
  },
  {
    name: "Ollama",
    protocol: "chat_completions",
    endpoint: "http://127.0.0.1:11434/v1/chat/completions",
    model: "",
    auth: "none",
    response_mode: "stream",
  },
  {
    name: "Chat Completions",
    protocol: "chat_completions",
    endpoint: "",
    model: "",
    auth: "bearer",
    response_mode: "stream",
  },
];

export function newProfile(template: Template, profiles: Profile[]): Profile {
  const id = Array.from(crypto.getRandomValues(new Uint8Array(16)), (n) =>
    n.toString(16).padStart(2, "0"),
  ).join("");
  let name = template.name;
  for (let i = 2; profiles.some((p) => p.name === name); i++) {
    name = template.name + " " + i;
  }
  return { ...template, id, name };
}

export function sameDestination(a: Profile, b?: Profile) {
  return (
    a.endpoint === b?.endpoint && a.protocol === b.protocol && a.auth === b.auth
  );
}
export function translates(p: Profile) {
  return p.protocol === "chat_completions" || p.protocol === "managed_llama";
}

export function managed(p: Profile) {
  return p.protocol === "managed_whisper" || p.protocol === "managed_llama";
}

export function serverModel(p: Profile) {
  return p.protocol === "vosk" || p.protocol === "whisper_cpp";
}

export function address(p: Profile) {
  if (managed(p)) return { local: true, host: "этот компьютер" };
  try {
    const url = new URL(p.endpoint);
    const local =
      url.hostname === "localhost" ||
      url.hostname === "[::1]" ||
      /^127\.\d+\.\d+\.\d+$/.test(url.hostname);
    const ws = p.protocol === "vosk" || p.protocol === "deepgram";
    if (
      !url.host ||
      url.username ||
      url.password ||
      /[?#\s]/.test(p.endpoint) ||
      !(
        url.protocol === (ws ? "wss:" : "https:") ||
        (local && url.protocol === (ws ? "ws:" : "http:"))
      )
    )
      return null;
    return { local, host: url.host };
  } catch {
    return null;
  }
}

export function profileError(p: Profile, t: Translator) {
  if (!p.name.trim()) return t("Укажите название профиля.");
  if (managed(p))
    return p.model
      ? null
      : t("Выберите установленную модель или добавьте свой файл.");
  if (!address(p)) {
    const ws = p.protocol === "vosk" || p.protocol === "deepgram";
    return t(
      "Укажите полный адрес {0} без ключа и параметров. На этом компьютере допустим {1}.",
      ws ? "wss://" : "https://",
      ws ? "ws://" : "http://",
    );
  }
  if (!serverModel(p) && !p.model.trim())
    return t("Укажите название модели на сервере.");
  return null;
}

export function routePreview(config: Config, t: Translator) {
  function target(id: string) {
    const p = config.profiles.find((item) => item.id === id);
    if (!p) return t("профиль не выбран");
    const server = address(p);
    return p.name + (server ? " (" + t.message(server.host) + ")" : "");
  }
  return t(
    "Звук → {0} · Текст, контекст и словарь → {1}",
    target(config.speech_profile_id),
    target(config.translation_profile_id),
  );
}
