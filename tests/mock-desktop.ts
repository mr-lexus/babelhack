// Browser-only IPC fixture. It never opens devices, sockets, or a credential store.
import { mockIPC, mockWindows } from "@tauri-apps/api/mocks";
import { emit } from "@tauri-apps/api/event";
import {
  DEFAULT_CONFIG,
  EMPTY_STATE,
  type ConfigStatus,
  type ModelFile,
} from "../src/types";

Object.assign(window, { isTauri: true });
mockWindows("main");
let state = EMPTY_STATE;
let cancelStart: (() => void) | undefined;
let config: ConfigStatus = {
  ...DEFAULT_CONFIG,
  credential_status: { deepgram: "saved", openai: "saved" },
  ready: true,
};
const files: ModelFile[] = [
  {
    kind: "whisper",
    name: "Test Whisper",
    id: "whisper",
    bytes: 10_000_000,
    installed: false,
    managed: true,
    source: "https://example.org",
    license: "MIT",
  },
];
let cancel: (() => void) | undefined;
let firstDownload = true;
mockIPC(
  async (name, payload) => {
    switch (name) {
      case "get_config":
        return structuredClone(config);
      case "get_session_state":
        return state;
      case "start_session":
        if (location.search === "?slow-start") {
          return new Promise((_, reject) => {
            cancelStart = () => reject(new Error("Запуск отменён"));
          });
        }
        state = {
          ...EMPTY_STATE,
          version: 1,
          active: true,
          status: "listening",
          route: "Звук → Сервер A · Текст → Сервер B",
        };
        await emit("session-state", state);
        return;
      case "stop_session":
        return cancelStart?.();
      case "list_sessions":
      case "list_output_devices":
        return [];
      case "list_models":
        return structuredClone(files);
      case "download_model":
        if (firstDownload) {
          firstDownload = false;
          await emit("model-progress", {
            id: "whisper",
            downloaded: 5_000_000,
            total: files[0].bytes,
          });
          await new Promise((_, reject) => {
            cancel = () => reject(new Error("Загрузка отменена"));
          });
        }
        files[0].installed = true;
        return;
      case "cancel_download":
        return cancel?.();
      case "import_model": {
        const file: ModelFile = {
          ...files[0],
          kind: "llama",
          id: "local",
          name: "test.gguf",
          managed: false,
          installed: true,
        };
        files.push(file);
        return file;
      }
      case "remove_model": {
        const { id } = payload as { id: string };
        if (id === "whisper") files[0].installed = false;
        else
          files.splice(
            files.findIndex((f) => f.id === id),
            1,
          );
        return;
      }
      case "test_connection":
        return { elapsed_ms: 42, warning: "Проверка завершена." };
      case "set_config": {
        const { args } = payload as {
          args: {
            config: ConfigStatus;
            credentialChanges: { id: string; key: string | null }[];
          };
        };
        config = structuredClone(args.config);
        for (const { id, key } of args.credentialChanges)
          config.credential_status[id] = key ? "saved" : "missing";
        Object.assign(window, { savedArgs: args });
        await emit("config-changed", null);
        return;
      }
      default:
        return false;
    }
  },
  { shouldMockEvents: true },
);
