import { useT } from "./i18n";
import { useEffect, useState } from "react";
import { command, desktop, errorText, on } from "./api";
import type { ModelFile, Profile } from "./types";

type Progress = { id: string; downloaded: number; total: number };
type Props = {
  enginesDir?: string | null;
  profile: Profile;
  active: boolean;
  busy: boolean;
  setBusy: (busy: boolean) => void;
  edit: (changes: Partial<Profile>) => void;
};

export default function ModelPicker({
  enginesDir,
  profile,
  active,
  busy,
  setBusy,
  edit,
}: Props) {
  const t = useT();
  function size(bytes: number) {
    return bytes >= 1e9
      ? t(
          "{0} ГБ",
          (bytes / 1e9).toLocaleString(t.locale, { maximumFractionDigits: 2 }),
        )
      : t("{0} МБ", Math.ceil(bytes / 1e6));
  }
  const kind = profile.protocol === "managed_whisper" ? "whisper" : "llama";
  const [files, setFiles] = useState<ModelFile[]>([]);
  const [selection, setSelection] = useState(profile.model);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState<Progress | null>(null);
  const [confirm, setConfirm] = useState(false);
  const models = files.filter((f) => f.kind === kind);
  const model = models.find((f) => f.id === selection);
  const extension = kind === "whisper" ? "GGML (.bin)" : "GGUF (.gguf)";

  useEffect(() => {
    if (!desktop) return;
    let disposed = false;
    void command<ModelFile[]>("list_models")
      .then((items) => {
        if (!disposed) setFiles(items);
      })
      .catch((e) => {
        if (!disposed) setError(errorText(e));
      });
    return () => {
      disposed = true;
    };
  }, []);

  function choose(file?: ModelFile) {
    setSelection(file?.id ?? "");
    setConfirm(false);
    setError("");
    edit({ model: file?.installed ? file.id : "" });
  }

  async function change(action: "import" | "download" | "remove") {
    setBusy(true);
    setError("");
    setConfirm(false);
    let unlisten: (() => void) | undefined;
    try {
      if (action === "import") {
        const file = await command<ModelFile | null>("import_model", { kind });
        if (!file) return;
        choose(file);
      } else if (model) {
        const id = model.id;
        if (action === "download") {
          setProgress({ id, downloaded: 0, total: model.bytes });
          unlisten = await on<Progress>("model-progress", (p) => {
            if (p.id === id) setProgress(p);
          });
          await command("download_model", { id });
          choose({ ...model, installed: true });
        } else {
          await command("remove_model", { id });
          choose();
        }
      }
      setFiles(await command<ModelFile[]>("list_models"));
    } catch (e) {
      setError(errorText(e));
    } finally {
      unlisten?.();
      setProgress(null);
      setBusy(false);
    }
  }
  return (
    <div className="model-picker">
      <div className="field-grid">
        <label className="field">
          <span>{t("Локальная модель")}</span>
          <select
            disabled={!desktop || busy}
            value={selection}
            onChange={(e) =>
              choose(models.find((f) => f.id === e.target.value))
            }
          >
            <option value="">{t("Выберите модель")}</option>
            {models.map((f) => (
              <option key={f.id} value={f.id}>
                {f.managed ? t.message(f.name) : f.name} ·{" "}
                {f.installed
                  ? t("установлена")
                  : f.managed
                    ? size(f.bytes)
                    : t("файл недоступен")}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>{t("Вычисления")}</span>
          <select
            value={profile.acceleration ?? "cpu"}
            disabled={busy}
            onChange={(e) =>
              edit({ acceleration: e.target.value as Profile["acceleration"] })
            }
          >
            <option value="cpu">{t("Процессор (CPU)")}</option>
            <option value="gpu">{t("Видеокарта (GPU)")}</option>
          </select>
        </label>
      </div>
      {model && (
        <p className="connection-summary">
          {model.managed ? t.message(model.name) : model.name} ·{" "}
          {size(model.bytes)} · {t.message(model.license)}
          {model.managed && model.source && (
            <span className="model-source">{model.source}</span>
          )}
        </p>
      )}
      {progress ? (
        <div className="download-progress">
          <progress
            aria-label={t("Загрузка модели")}
            max={progress.total || 1}
            value={progress.downloaded}
          />
          <span>
            {t("{0} из {1}", size(progress.downloaded), size(progress.total))}
          </span>
          <button
            type="button"
            className="text-button"
            onClick={() =>
              void command("cancel_download", { id: progress.id }).catch((e) =>
                setError(errorText(e)),
              )
            }
          >
            {t("Отменить загрузку")}
          </button>
        </div>
      ) : confirm && model ? (
        <div className="profile-confirm">
          <p>
            {model.managed
              ? t("Удалить файл модели с компьютера?")
              : t("Забыть путь к модели? Сам файл останется на месте.")}
          </p>
          <button
            type="button"
            disabled={active || busy}
            className="button stop"
            onClick={() => void change("remove")}
          >
            {t("Подтвердить")}
          </button>
          <button
            type="button"
            className="button ghost"
            onClick={() => setConfirm(false)}
          >
            {t("Отмена")}
          </button>
        </div>
      ) : (
        <div className="model-actions">
          {model?.managed && !model.installed && (
            <button
              type="button"
              disabled={busy}
              className="button primary"
              onClick={() => void change("download")}
            >
              {t("Скачать · {0}", size(model.bytes))}
            </button>
          )}
          <button
            type="button"
            className="button secondary"
            disabled={!desktop || busy}
            onClick={() => void change("import")}
          >
            {t("Свой файл {0}", extension)}
          </button>
          {model && (model.installed || !model.managed) && (
            <button
              type="button"
              disabled={active || busy}
              className="text-button profile-remove"
              onClick={() => setConfirm(true)}
            >
              {model.managed ? t("Удалить файл") : t("Забыть путь")}
            </button>
          )}
        </div>
      )}
      {model && !model.managed && !model.installed && (
        <p className="connection-warning">
          {t("Файл изменён или отсутствует. Выберите его заново.")}
        </p>
      )}
      <p className="connection-summary">
        {t(
          "Для запуска нужен пакет Babel Hack Engines. Потребуется больше памяти, чем занимает файл. На CPU перевод может отставать от речи. Для GPU нужен движок с поддержкой видеокарты.",
        )}
        {enginesDir && <span className="model-source">{enginesDir}</span>}
      </p>
      {error && (
        <p className="connection-warning" role="alert">
          {t.message(error)}
        </p>
      )}
    </div>
  );
}
