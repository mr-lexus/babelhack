import { useT } from "./i18n";
import { useState } from "react";
import { command, desktop, errorText } from "./api";
import { Icon } from "./Icon";
import ModelPicker from "./ModelPicker";
import {
  address,
  managed,
  newProfile,
  profileError,
  sameDestination,
  serverModel,
  translates,
  SPEECH_TEMPLATES,
  TRANSLATION_TEMPLATES,
} from "./profiles";
import type { ConfigStatus, CredentialChanges, Profile } from "./types";

type Props = {
  role: "speech_profile_id" | "translation_profile_id";
  active: boolean;
  config: ConfigStatus;
  draft: ConfigStatus;
  keys: CredentialChanges;
  onChange: (profiles: Profile[], id: string) => void;
  onEdit: (id: string, changes: Partial<Profile>) => void;
  onKey: (id: string, value: string | null | undefined) => void;
};

type TestResult = { elapsed_ms: number; warning: string | null };

export default function Connection({
  role,
  active,
  config,
  draft,
  keys,
  onChange,
  onEdit,
  onKey,
}: Props) {
  const t = useT();
  const speech = role === "speech_profile_id";
  const title = speech ? t("Распознавание речи") : t("Перевод текста");
  const profiles = draft.profiles.filter((p) => translates(p) !== speech);
  const templates = speech ? SPEECH_TEMPLATES : TRANSLATION_TEMPLATES;
  const profile = profiles.find((p) => p.id === draft[role]);
  const saved = config.profiles.find((p) => p.id === profile?.id);
  const builtin = profile && managed(profile);
  const [editing, setEditing] = useState(!saved || !!builtin);
  const [modelBusy, setModelBusy] = useState(false);
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState<TestResult | null>(null);
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState(false);
  const key =
    profile && Object.hasOwn(keys, profile.id) ? keys[profile.id] : undefined;
  const stored =
    profile && sameDestination(profile, saved)
      ? config.credential_status[profile.id]
      : undefined;
  const hasKey = stored === "saved" || stored === "unchecked";
  const removing = key === null;
  const issue = profile && profileError(profile, t);
  const server = profile && address(profile);

  function clearTest() {
    setError("");
    setResult(null);
  }
  function edit(changes: Partial<Profile>) {
    if (!profile) return;
    const updated = { ...profile, ...changes };
    // A newly entered secret must never follow an edit to the destination.
    if (!sameDestination(updated, profile)) onKey(profile.id, undefined);
    onEdit(profile.id, changes);
    clearTest();
  }
  function remove() {
    if (!profile) return;
    onKey(profile.id, undefined);
    onChange(
      draft.profiles.filter((p) => p.id !== profile.id),
      "",
    );
  }
  async function check() {
    if (!profile) return;
    setChecking(true);
    clearTest();
    try {
      setResult(
        await command<TestResult>("test_connection", {
          args: { profile, key: key?.trim() || null },
        }),
      );
    } catch (e) {
      setError(errorText(e));
    } finally {
      setChecking(false);
    }
  }
  return (
    <fieldset className="connection" disabled={checking} aria-label={title}>
      <div className="connection-heading">
        <h3>
          <Icon name={speech ? "wave" : "globe"} size={16} />
          {title}
        </h3>
        <select
          aria-label={t("Добавить профиль · {0}", title)}
          className="add-profile"
          disabled={modelBusy}
          value=""
          onChange={(e) => {
            const template = templates[Number(e.target.value)];
            const p = newProfile(
              { ...template, name: t.message(template.name) },
              draft.profiles,
            );
            onChange([...draft.profiles, p], p.id);
          }}
        >
          <option value="" disabled>
            {t("+ Добавить")}
          </option>
          <optgroup label={t("Создать из шаблона")}>
            {templates.map((p, index) => (
              <option key={p.name} value={index}>
                {t.message(p.name)}
              </option>
            ))}
          </optgroup>
        </select>
      </div>
      <div className="connection-row">
        <select
          aria-label={t("Профиль · {0}", title)}
          value={profile?.id ?? ""}
          disabled={modelBusy}
          onChange={(e) => onChange(draft.profiles, e.target.value)}
        >
          <option value="">{t("Выберите профиль")}</option>
          {profiles.map((p) => (
            <option value={p.id} key={p.id}>
              {p.name.trim() || t("Без названия")}
            </option>
          ))}
        </select>
        {profile && (
          <button
            type="button"
            className="button secondary"
            disabled={modelBusy}
            aria-expanded={editing}
            onClick={() => {
              setEditing(!editing);
              setConfirm(false);
            }}
          >
            <Icon name="settings" size={15} />
            {t("Параметры")}
          </button>
        )}
      </div>
      {profile && (
        <>
          {!editing && server && (
            <p className="connection-summary">
              {t.message(server.host)}
              {!builtin && profile.model && " · " + profile.model} ·{" "}
              {profile.response_mode === "stream"
                ? t("Поток")
                : speech
                  ? t("По фрагментам")
                  : t("Целая фраза")}
            </p>
          )}
          {editing && (
            <div className="profile-fields">
              <div className="field-grid">
                <label className="field">
                  <span>{t("Название профиля")}</span>
                  <input
                    value={profile.name}
                    maxLength={64}
                    onChange={(e) => edit({ name: e.target.value })}
                  />
                </label>
                {speech ? (
                  <label className="field">
                    <span>{t("Протокол")}</span>
                    <select
                      value={profile.protocol}
                      disabled={modelBusy}
                      onChange={(e) => {
                        const template = templates.find(
                          (t) => t.protocol === e.target.value,
                        );
                        if (template)
                          edit({
                            ...template,
                            id: profile.id,
                            name: profile.name,
                          });
                      }}
                    >
                      {templates.map((p) => (
                        <option value={p.protocol} key={p.protocol}>
                          {t.message(p.name)}
                        </option>
                      ))}
                    </select>
                  </label>
                ) : (
                  <label className="field">
                    <span>
                      {builtin
                        ? t("Режим перевода")
                        : t("Ответ Chat Completions")}
                    </span>
                    <select
                      value={profile.response_mode}
                      onChange={(e) =>
                        edit({
                          response_mode: e.target
                            .value as Profile["response_mode"],
                        })
                      }
                    >
                      <option value="stream">
                        {t("Потоковый")}
                        {!builtin && " (SSE)"}
                      </option>
                      <option value="full">
                        {t("Целая фраза")}
                        {!builtin && " (JSON)"}
                      </option>
                    </select>
                  </label>
                )}
              </div>
              {builtin ? (
                <ModelPicker
                  enginesDir={config.platform.engines_dir}
                  profile={profile}
                  active={active}
                  busy={modelBusy}
                  setBusy={setModelBusy}
                  edit={edit}
                />
              ) : (
                <>
                  <label className="field">
                    <span>{t("Полный адрес API")}</span>
                    <input
                      value={profile.endpoint}
                      inputMode="url"
                      spellCheck={false}
                      autoComplete="off"
                      placeholder={
                        speech
                          ? "https://server.example/v1/audio/transcriptions"
                          : "https://server.example/v1/chat/completions"
                      }
                      onChange={(e) =>
                        edit({ endpoint: e.target.value.trim() })
                      }
                    />
                  </label>
                  <div className="field-grid">
                    {!serverModel(profile) && (
                      <label className="field">
                        <span>
                          {speech
                            ? t("Модель распознавания")
                            : t("Модель перевода")}
                        </span>
                        <input
                          value={profile.model}
                          spellCheck={false}
                          placeholder={t("Название модели")}
                          onChange={(e) => edit({ model: e.target.value })}
                        />
                      </label>
                    )}
                    <label className="field">
                      <span>{t("Авторизация")}</span>
                      <select
                        value={profile.auth}
                        onChange={(e) =>
                          edit({ auth: e.target.value as Profile["auth"] })
                        }
                      >
                        <option value="none">{t("Без ключа")}</option>
                        <option value="bearer">Bearer</option>
                        <option value="token">Token</option>
                        <option value="api_key">X-API-Key</option>
                      </select>
                    </label>
                  </div>
                  {serverModel(profile) && (
                    <p className="connection-summary">
                      {t("Модель выбирается на сервере.")}
                    </p>
                  )}
                </>
              )}
              {confirm ? (
                <div className="profile-confirm">
                  <p>
                    {t(
                      "После сохранения настроек профиль и связанный ключ будут удалены. Файлы моделей останутся на месте.",
                    )}
                  </p>
                  <button
                    type="button"
                    className="button stop"
                    disabled={modelBusy}
                    onClick={remove}
                  >
                    {t("Подтвердить удаление")}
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
                <button
                  type="button"
                  className="text-button profile-remove"
                  disabled={modelBusy}
                  onClick={() => setConfirm(true)}
                >
                  <Icon name="trash" size={14} />
                  {t("Удалить профиль")}
                </button>
              )}
            </div>
          )}
          {saved &&
            !sameDestination(profile, saved) &&
            ["saved", "unchecked"].includes(
              config.credential_status[saved.id],
            ) && (
              <p className="connection-warning">
                {t(
                  "Адрес или способ подключения изменился. После сохранения прежний ключ будет удалён.",
                )}
              </p>
            )}
          {profile.auth !== "none" && (
            <div className="credential-title">
              <label htmlFor={role + "-key"}>{t("API-ключ")}</label>
              <span
                className={
                  stored === "saved" && !removing ? "key-ok" : "key-missing"
                }
              >
                {removing
                  ? t("Будет удалён")
                  : key
                    ? t("Новый ключ")
                    : stored === "unchecked"
                      ? t("Не проверен")
                      : hasKey
                        ? t("Сохранён")
                        : stored === "unavailable"
                          ? t("Недоступен")
                          : t("Не задан")}
              </span>
              {hasKey && (
                <button
                  type="button"
                  className="text-button"
                  onClick={() => {
                    onKey(profile.id, removing ? undefined : null);
                    clearTest();
                  }}
                >
                  {removing ? t("Отменить удаление") : t("Удалить ключ")}
                </button>
              )}
            </div>
          )}
          <div className="connection-row">
            {profile.auth === "none" ? (
              <span className="connection-summary">{t("Без API-ключа")}</span>
            ) : (
              <input
                id={role + "-key"}
                type="password"
                autoComplete="off"
                spellCheck={false}
                disabled={!desktop || removing}
                value={key ?? ""}
                placeholder={
                  hasKey ? t("Новый ключ для замены") : t("Введите свой ключ")
                }
                onChange={(e) => {
                  onKey(profile.id, e.target.value || undefined);
                  clearTest();
                }}
              />
            )}
            <button
              type="button"
              className="button secondary"
              disabled={
                !desktop ||
                modelBusy ||
                !!issue ||
                (profile.auth !== "none" &&
                  (removing || !(hasKey || key?.trim())))
              }
              onClick={() => void check()}
            >
              {checking ? t("Проверка…") : t("Проверить")}
            </button>
          </div>
          {issue && <p className="connection-warning">{issue}</p>}
          {error && (
            <p className="connection-warning" role="alert">
              {t.message(error)}
            </p>
          )}
          {result && (
            <p aria-live="polite" className="key-ok">
              {t("Ответ за {0} мс.", result.elapsed_ms)}{" "}
              {t.message(result.warning)}
            </p>
          )}
          {!builtin && (
            <p className="connection-summary">
              {t("Проверка отправит тестовые данные на сервер.")}{" "}
              {server &&
                !server.local &&
                t("Облачный сервис может списать плату за запрос.")}
            </p>
          )}
          {speech && profile.response_mode === "full" && (
            <p className="connection-summary">
              {builtin
                ? t(
                    "Модель обрабатывает фрагменты аудио. Субтитры появятся после распознавания фрагмента.",
                  )
                : t(
                    "Сервер получает фрагменты WAV. Субтитры появятся после распознавания фрагмента.",
                  )}
            </p>
          )}
          {!speech && profile.response_mode === "full" && (
            <p className="connection-summary">
              {t("Перевод появляется целиком после завершения фразы.")}
            </p>
          )}
          {server?.local && !builtin && (
            <p className="connection-summary">
              {t(
                "Сначала запустите сервер модели на этом компьютере. Скорость зависит от модели, процессора и видеокарты.",
              )}
            </p>
          )}
        </>
      )}
    </fieldset>
  );
}
