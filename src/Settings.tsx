import { useT } from "./i18n";
import { memo, useEffect, useState, type CSSProperties } from "react";
import { command, desktop, errorText } from "./api";
import { Icon } from "./Icon";
import Connection from "./Connection";
import { profileError, routePreview, translates } from "./profiles";
import { LANGUAGES } from "./types";
import type { ConfigStatus, CredentialChanges, OutputDevice } from "./types";

export default memo(function Settings({
  config,
  active,
  onSaved,
}: {
  config: ConfigStatus;
  active: boolean;
  onSaved: () => void;
}) {
  const t = useT();
  const spacing = (value: number) =>
    value.toLocaleString(t.locale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  const [draft, setDraft] = useState(config);
  const [keys, setKeys] = useState<CredentialChanges>({});
  const [devices, setDevices] = useState<OutputDevice[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [dirty, setDirty] = useState(false);
  const { platform } = config;
  const selectedDevice = devices.find(
    (d) => d.id === draft.audio_device || d.name === draft.audio_device,
  );
  const [autostart, setAutostart] = useState(false);
  useEffect(() => {
    if (!dirty) setDraft(config);
  }, [config, dirty]);
  useEffect(() => {
    void command<OutputDevice[]>("list_output_devices")
      .then(setDevices)
      .catch((e) => setError(errorText(e)));
    if (desktop)
      void import("@tauri-apps/plugin-autostart")
        .then((p) => p.isEnabled())
        .then(setAutostart)
        .catch((e) => setError(errorText(e)));
  }, []);
  function field<K extends keyof ConfigStatus>(key: K, value: ConfigStatus[K]) {
    setDraft((d) => ({ ...d, [key]: value }));
    setDirty(true);
  }
  function changeKey(id: string, value: string | null | undefined) {
    setKeys((previous) => {
      if (value !== undefined) return { ...previous, [id]: value };
      const next = { ...previous };
      delete next[id];
      return next;
    });
    setDirty(true);
  }
  async function save(e: React.FormEvent) {
    e.preventDefault();
    const form = e.currentTarget;
    const invalid = draft.profiles.find((p) => profileError(p, t));
    if (invalid) {
      field(
        translates(invalid) ? "translation_profile_id" : "speech_profile_id",
        invalid.id,
      );
      setError(
        (invalid.name || t("Профиль")) + " · " + profileError(invalid, t),
      );
      form.scrollIntoView();
      return;
    }
    setBusy(true);
    setError("");
    try {
      await command("set_config", {
        args: {
          config: draft,
          credentialChanges: Object.entries(keys)
            .filter(([, key]) => key === null || key.trim())
            .map(([id, key]) => ({ id, key: key?.trim() ?? null })),
        },
      });
      setKeys({});
      setDirty(false);
      onSaved();
    } catch (e) {
      setError(errorText(e));
      form.scrollIntoView();
    } finally {
      setBusy(false);
    }
  }
  return (
    <form className="settings-layout" onSubmit={save}>
      <fieldset className="settings-main" disabled={busy}>
        {active && (
          <div className="banner subtle">
            <Icon name="info" size={18} />
            <span>
              {t(
                "Подключения, языки, устройство и сохранение истории применятся к следующей сессии. Оформление субтитров и истории изменится после сохранения.",
              )}
            </span>
          </div>
        )}
        {config.credential_error && (
          <div className="banner error" role="alert">
            {t.message(config.credential_error)}
          </div>
        )}
        {error && (
          <div className="banner error" role="alert">
            {t.message(error)}
          </div>
        )}
        <section className="settings-section interface-language">
          <div className="settings-section-heading">
            <span className="setting-icon">
              <Icon name="globe" />
            </span>
            <div>
              <h2 id="interface-label">{t("Язык интерфейса")}</h2>
              <p id="interface-hint">
                {t(
                  "Меняет язык меню и кнопок. Языки речи и перевода остаются прежними.",
                )}
              </p>
            </div>
          </div>
          <select
            id="ui-language"
            aria-labelledby="interface-label"
            aria-describedby="interface-hint"
            value={draft.ui_language ?? "ru"}
            onChange={(e) => field("ui_language", e.target.value)}
          >
            {Object.entries(LANGUAGES).map(([code, name]) => (
              <option key={code} value={code} lang={code}>
                {name}
              </option>
            ))}
          </select>
        </section>
        <section className="settings-section">
          <div className="settings-section-heading">
            <span className="setting-icon">
              <Icon name="shield" />
            </span>
            <div>
              <h2>{t("Подключения")}</h2>
              <p>{t("Для звука и текста можно выбрать разные серверы.")}</p>
            </div>
          </div>
          {(["speech_profile_id", "translation_profile_id"] as const).map(
            (role) => (
              <Connection
                key={role + ":" + draft[role]}
                role={role}
                active={active}
                config={config}
                draft={draft}
                keys={keys}
                onChange={(profiles, id) => {
                  setDraft((current) => ({ ...current, profiles, [role]: id }));
                  setDirty(true);
                  setError("");
                }}
                onEdit={(id, changes) => {
                  // A download can finish after the other connection has changed.
                  setDraft((current) => ({
                    ...current,
                    profiles: current.profiles.map((p) =>
                      p.id === id ? { ...p, ...changes } : p,
                    ),
                  }));
                  setDirty(true);
                  setError("");
                }}
                onKey={changeKey}
              />
            ),
          )}
          <div className="inline-note">
            <Icon name="shield" size={15} />
            {t(
              "Ключи хранятся в {0} и не возвращаются в интерфейс.",
              t.message(platform.credential_store),
            )}
          </div>
        </section>
        <section className="settings-section">
          <div className="settings-section-heading">
            <span className="setting-icon">
              <Icon name="globe" />
            </span>
            <div>
              <h2>{t("Языки и перевод")}</h2>
              <p>{t("Настройте перевод под свой разговор.")}</p>
            </div>
          </div>
          <div className="field-grid">
            <label className="field">
              <span>{t("Язык собеседника")}</span>
              <select
                aria-label={t("Язык собеседника")}
                value={draft.source_language}
                onChange={(e) => field("source_language", e.target.value)}
              >
                {Object.entries(LANGUAGES).map(([code, name]) => (
                  <option key={code} value={code}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>{t("Переводить на")}</span>
              <select
                aria-label={t("Переводить на")}
                value={draft.target_language}
                onChange={(e) => field("target_language", e.target.value)}
              >
                {Object.entries(LANGUAGES).map(([code, name]) => (
                  <option key={code} value={code}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="field glossary">
            <span>
              {t("Словарь перевода")}{" "}
              <small>{draft.glossary.length} / 4000</small>
            </span>
            <textarea
              aria-label={t("Словарь перевода")}
              rows={4}
              maxLength={4000}
              placeholder={t(
                "pull request = пул-реквест\non-call = дежурство\nAcme = Acme",
              )}
              value={draft.glossary}
              onChange={(e) => field("glossary", e.target.value)}
            />
            <small>
              {t(
                "Термин = предпочтительный перевод, по одному на строку. Передаётся переводчику как справочная информация.",
              )}
            </small>
          </label>
        </section>
        <section className="settings-section">
          <div className="settings-section-heading">
            <span className="setting-icon">
              <Icon name="volume" />
            </span>
            <div>
              <h2>{t("Звук и хранение")}</h2>
              <p>
                {t("Захватывается звук выбранного устройства воспроизведения.")}
              </p>
            </div>
          </div>
          <label className="field">
            <span>
              {t("Аудиоустройство")}{" "}
              <button
                type="button"
                className="text-button"
                aria-label={t("Обновить список устройств")}
                onClick={() =>
                  void command<OutputDevice[]>("list_output_devices")
                    .then(setDevices)
                    .catch((e) => setError(errorText(e)))
                }
              >
                {t("Обновить список")}
              </button>
            </span>
            <select
              aria-label={t("Аудиоустройство")}
              value={selectedDevice?.id ?? draft.audio_device ?? ""}
              onChange={(e) => {
                field("audio_device", e.target.value || null);
                field(
                  "audio_device_name",
                  devices.find((d) => d.id === e.target.value)?.name ?? null,
                );
              }}
            >
              <option value="">{t("Системное устройство по умолчанию")}</option>
              {draft.audio_device && !selectedDevice && (
                <option value={draft.audio_device}>
                  {t(
                    "{0} — недоступно",
                    draft.audio_device_name ?? draft.audio_device ?? "",
                  )}
                </option>
              )}
              {devices.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
            <small>
              {t.message(platform.audio_backend)}.{" "}
              {t.message(platform.audio_help)}
            </small>
          </label>
          <label className="toggle-row">
            <div>
              <strong>{t("Сохранять историю на компьютере")}</strong>
              <small>
                {t(
                  "Оригинал и перевод сохраняются после каждой законченной фразы.",
                )}
              </small>
            </div>
            <input
              type="checkbox"
              checked={draft.save_history}
              onChange={(e) => field("save_history", e.target.checked)}
            />
          </label>
          <label className="toggle-row">
            <div>
              <strong>{t("Запускать при входе в систему")}</strong>
              <small>
                {t(
                  "Приложение откроется при входе. Захват звука запускается вручную.",
                )}
              </small>
            </div>
            <input
              type="checkbox"
              checked={autostart}
              disabled={!desktop || busy}
              onChange={async (e) => {
                const checked = e.target.checked;
                setBusy(true);
                try {
                  const p = await import("@tauri-apps/plugin-autostart");
                  await (checked ? p.enable() : p.disable());
                  setAutostart(checked);
                } catch (e) {
                  setError(errorText(e));
                } finally {
                  setBusy(false);
                }
              }}
            />
          </label>
          <div className="inline-note">
            <Icon name="info" size={15} />
            <span className="route-text">
              {routePreview(draft, t)}.{" "}
              {t("Приложение не сохраняет аудиофайлы.")}
            </span>
          </div>
        </section>
        <section className="settings-section">
          <div className="settings-section-heading">
            <div>
              <h2>{t("Окно и системный трей")}</h2>
              <p>
                {t("Перевод продолжает работать, когда главное окно скрыто.")}
              </p>
            </div>
          </div>
          {desktop && !config.tray_available && (
            <div className="inline-note">
              {t(
                "Системный трей недоступен. Окно сворачивается и закрывается обычным способом.",
              )}
            </div>
          )}
          <label className="toggle-row">
            <div>
              <strong>{t("Закрывать крестиком в трей")}</strong>
              <small>
                {t(
                  "Крестик и Alt+F4 скрывают окно. Для полного выхода выберите «Выйти из приложения» в меню трея.",
                )}
              </small>
            </div>
            <input
              type="checkbox"
              checked={draft.close_to_tray ?? true}
              disabled={desktop && !config.tray_available}
              onChange={(e) => field("close_to_tray", e.target.checked)}
            />
          </label>
          <label className="toggle-row">
            <div>
              <strong>{t("Сворачивать в трей вместо панели задач")}</strong>
              <small>
                {t(
                  "Кнопка «Свернуть» скрывает главное окно и убирает его из панели задач. Субтитры остаются видимыми.",
                )}
              </small>
            </div>
            <input
              type="checkbox"
              checked={draft.minimize_to_tray ?? false}
              disabled={desktop && !config.tray_available}
              onChange={(e) => field("minimize_to_tray", e.target.checked)}
            />
          </label>
          <div className="inline-note">
            {platform.os === "linux"
              ? t(
                  "Для трея Linux нужна поддержка AppIndicator в рабочем окружении (например, расширение GNOME). Вернуть окно можно пунктом «Показать окно» в меню значка.",
                )
              : t(
                  "Меню значка: показать окно, субтитры, начать / приостановить / продолжить перевод, завершить сессию, настройки и выход.",
                )}
          </div>
        </section>
        <section className="settings-section">
          <div className="settings-section-heading">
            <span className="setting-icon">
              <Icon name="history" />
            </span>
            <div>
              <h2>{t("Лента и сохранённая история")}</h2>
              <p>{t("Оформление записей в основном окне")}</p>
            </div>
          </div>
          <div
            className="history-style-preview"
            style={
              {
                "--history-font-size": (draft.history_font_size ?? 13) + "px",
                "--history-line-height": draft.history_line_height ?? 1.25,
                "--history-entry-spacing":
                  (draft.history_entry_spacing ?? 8) + "px",
              } as CSSProperties
            }
          >
            <article className="history-preview-entry">
              <time>00:12</time>
              <div>
                <p className="entry-source">Tell me about your experience.</p>
                <p className="entry-translation">
                  {t("Расскажите о своём опыте.")}
                </p>
              </div>
            </article>
            <article className="history-preview-entry">
              <time>00:18</time>
              <div>
                <p className="entry-source">
                  I enjoy building reliable products.
                </p>
                <p className="entry-translation">
                  {t("Мне нравится создавать надёжные продукты.")}
                </p>
              </div>
            </article>
          </div>
          {(
            [
              [
                "history_font_size",
                t("Шрифт ленты и сохранённой истории"),
                11,
                24,
                1,
                13,
              ],
              [
                "history_line_height",
                t("Интервал строк ленты и сохранённой истории"),
                1,
                2,
                0.05,
                1.25,
              ],
              [
                "history_entry_spacing",
                t("Отступы записей в ленте и истории"),
                2,
                24,
                1,
                8,
              ],
            ] as const
          ).map(([key, label, min, max, step, fallback]) => (
            <label className="range-field" key={key}>
              <span>
                {label}{" "}
                <b>
                  {step < 1
                    ? spacing(draft[key] ?? fallback)
                    : (draft[key] ?? fallback) + "px"}
                </b>
              </span>
              <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={draft[key] ?? fallback}
                onChange={(e) => field(key, Number(e.target.value))}
              />
            </label>
          ))}
          <button
            type="button"
            className="button secondary"
            onClick={() => {
              setDraft((d) => ({
                ...d,
                history_font_size: 13,
                history_line_height: 1.25,
                history_entry_spacing: 8,
              }));
              setDirty(true);
            }}
          >
            {t("Компактный вид истории")}
          </button>
        </section>
      </fieldset>
      <fieldset className="settings-preview" disabled={busy}>
        <section className="settings-section">
          <div className="settings-section-heading">
            <span className="setting-icon">
              <Icon name="live" />
            </span>
            <div>
              <h2>{t("Субтитры")}</h2>
              <p>{t("Поверх остальных окон")}</p>
            </div>
          </div>
          {!platform.overlay_transparency && (
            <p className="inline-note">
              {t("На macOS фон непрозрачный; цвет и размеры настраиваются.")}
            </p>
          )}
          <div
            className="overlay-preview"
            style={{
              background: draft.overlay_bg_color,
              boxShadow: "inset 0 0 0 1px #ffffff10",
            }}
          >
            <div className="preview-dots">
              <i />
              <i />
              <i />
              <span>{t("ПРЕДПРОСМОТР")}</span>
            </div>
            <div
              className="overlay-history-preview"
              style={{
                fontSize: draft.overlay_font_size,
                lineHeight: draft.overlay_history_line_height ?? 1.2,
                color: draft.overlay_history_color,
              }}
            >
              <div style={{ marginBottom: draft.overlay_history_spacing ?? 6 }}>
                {t("Спасибо, что присоединились к разговору.")}
              </div>
              <div style={{ marginBottom: draft.overlay_history_spacing ?? 6 }}>
                {t("Обсудим ваш опыт и последние проекты.")}
              </div>
            </div>
            {draft.overlay_show_source && (
              <p
                className="preview-source"
                style={{ color: draft.overlay_history_color }}
              >
                Let's build something great together.
              </p>
            )}
            <p
              style={{
                color: draft.overlay_text_color,
                fontSize: draft.overlay_realtime_font_size,
                lineHeight: draft.overlay_line_height ?? 1.25,
              }}
            >
              {t("Давайте вместе создадим что-то отличное.")}
            </p>
          </div>
          <label className="range-field">
            <span>
              {t("Размер перевода")} <b>{draft.overlay_realtime_font_size}px</b>
            </span>
            <input
              type="range"
              min="14"
              max="64"
              step="1"
              value={draft.overlay_realtime_font_size}
              onChange={(e) =>
                field("overlay_realtime_font_size", Number(e.target.value))
              }
            />
          </label>
          <label className="range-field">
            <span>
              {t("Межстрочный интервал перевода")}{" "}
              <b>{spacing(draft.overlay_line_height ?? 1.25)}</b>
            </span>
            <input
              type="range"
              min="1"
              max="2"
              step="0.05"
              value={draft.overlay_line_height ?? 1.25}
              onChange={(e) =>
                field("overlay_line_height", Number(e.target.value))
              }
            />
          </label>
          <h3 className="settings-subheading">{t("История в оверлее")}</h3>
          <label className="range-field">
            <span>
              {t("Шрифт истории в оверлее")} <b>{draft.overlay_font_size}px</b>
            </span>
            <input
              type="range"
              min="12"
              max="48"
              step="1"
              value={draft.overlay_font_size}
              onChange={(e) =>
                field("overlay_font_size", Number(e.target.value))
              }
            />
          </label>
          {(
            [
              [
                "overlay_history_line_height",
                t("Интервал строк истории в оверлее"),
                1,
                2,
                0.05,
                1.2,
              ],
              [
                "overlay_history_spacing",
                t("Отступ между фразами в оверлее"),
                0,
                24,
                1,
                6,
              ],
            ] as const
          ).map(([key, label, min, max, step, fallback]) => (
            <label className="range-field" key={key}>
              <span>
                {label}{" "}
                <b>
                  {step < 1
                    ? spacing(draft[key] ?? fallback)
                    : (draft[key] ?? fallback) + "px"}
                </b>
              </span>
              <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={draft[key] ?? fallback}
                onChange={(e) => field(key, Number(e.target.value))}
              />
            </label>
          ))}
          <button
            type="button"
            className="button secondary full-width"
            onClick={() => {
              setDraft((d) => ({
                ...d,
                overlay_font_size: 16,
                overlay_history_line_height: 1.2,
                overlay_history_spacing: 6,
              }));
              setDirty(true);
            }}
          >
            {t("Компактная история в оверлее")}
          </button>
          <h3 className="settings-subheading">{t("Оформление окна")}</h3>
          <label className="range-field">
            <span>
              {t("Непрозрачность фона")}{" "}
              <b>
                {Math.round(
                  (platform.overlay_transparency ? draft.overlay_opacity : 1) *
                    100,
                )}
                %
              </b>
            </span>
            <input
              type="range"
              min=".15"
              disabled={!platform.overlay_transparency}
              max="1"
              step=".01"
              value={draft.overlay_opacity}
              onChange={(e) => field("overlay_opacity", Number(e.target.value))}
            />
          </label>
          <label className="range-field">
            <span>
              {t("Последних фраз")} <b>{draft.overlay_lines}</b>
            </span>
            <input
              type="range"
              min="1"
              max="8"
              step="1"
              value={draft.overlay_lines}
              onChange={(e) => field("overlay_lines", Number(e.target.value))}
            />
          </label>
          <div className="color-fields">
            <label>
              {t("Фон")}
              <input
                type="color"
                value={draft.overlay_bg_color}
                onChange={(e) => field("overlay_bg_color", e.target.value)}
              />
            </label>
            <label>
              {t("Перевод")}
              <input
                type="color"
                value={draft.overlay_text_color}
                onChange={(e) => field("overlay_text_color", e.target.value)}
              />
            </label>
            <label>
              {t("История")}
              <input
                type="color"
                value={draft.overlay_history_color}
                onChange={(e) => field("overlay_history_color", e.target.value)}
              />
            </label>
          </div>
          <label className="toggle-row">
            <strong>{t("Показывать оригинал")}</strong>
            <input
              type="checkbox"
              checked={draft.overlay_show_source}
              onChange={(e) => field("overlay_show_source", e.target.checked)}
            />
          </label>
          <button
            type="button"
            className="button secondary full-width"
            disabled={!desktop}
            onClick={() =>
              void command("reset_overlay").catch((e) => setError(errorText(e)))
            }
          >
            {t("Вернуть окно в центр")}
          </button>
          <p className="hint">
            {t(
              "Перетащите окно за верхнюю панель. Размер меняется за правый нижний угол.",
            )}{" "}
            {!platform.wayland && (
              <>
                {t("Показывать или скрывать субтитры")}{" "}
                <kbd>{platform.overlay_shortcut}</kbd>
              </>
            )}
            {platform.wayland &&
              " " +
                t(
                  "В Wayland положение, режим поверх окон и глобальные сочетания определяет оконный менеджер. Используйте кнопку в главном окне.",
                )}
          </p>
        </section>
      </fieldset>
      <div className="save-bar">
        <span>
          {dirty ? t("Есть несохранённые изменения") : t("Настройки актуальны")}
        </span>
        <button
          type="submit"
          className="button primary"
          disabled={busy || !dirty}
        >
          <Icon name="check" size={17} />
          {busy ? t("Сохранение…") : t("Сохранить настройки")}
        </button>
      </div>
    </form>
  );
});
