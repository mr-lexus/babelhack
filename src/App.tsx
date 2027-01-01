import { useT, type Message } from "./i18n";
import { useCallback, useEffect, useRef, useState } from "react";
import { command, desktop, errorText, on } from "./api";
import { duration, useSession } from "./hooks";
import Transcript from "./Transcript";
import { BrandMark } from "./BrandMark";
import { version } from "../package.json";
import { Icon } from "./Icon";
import Settings from "./Settings";
import { routePreview } from "./profiles";
import { DEFAULT_PLATFORM, LANGUAGES } from "./types";
import type {
  ConfigStatus,
  MetricsPayload,
  SessionRecord,
  SessionSummary,
} from "./types";
import { exportRecord } from "./export";

type Page = "live" | "history" | "settings";
const statusLabels: Record<string, Message> = {
  idle: "Готов к работе",
  connecting: "Подключение",
  listening: "Слушаю",
  reconnecting: "Переподключение",
  error: "Нужна проверка",
  stopping: "Завершение",
  demo_complete: "Демо завершено",
};

function SessionTimer({ startedAt }: { startedAt: number }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  return <span className="timer">{duration(now - startedAt)}</span>;
}

export default function App({
  config,
  configError,
}: {
  config: ConfigStatus | null;
  configError: string;
}) {
  const t = useT();
  const { state, error: sessionError } = useSession();
  const [page, setPage] = useState<Page>("live");
  const [busy, setBusy] = useState(false);
  const [startingRoute, setStartingRoute] = useState<string | null>(null);
  const [cancelling, setCancelling] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [title, setTitle] = useState("");
  const demo = state.demo;
  const demoComplete = state.status === "demo_complete";
  const [loadedRecord, setRecord] = useState<SessionRecord | null>(null);
  const [sessions, setSessions] = useState<SessionSummary[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [historyQuery, setHistoryQuery] = useState("");
  const [autoScroll, setAutoScroll] = useState(true);
  const [metrics, setMetrics] = useState<MetricsPayload | null>(null);
  const [diagnostics, setDiagnostics] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const deleteDialog = useRef<HTMLDialogElement>(null);
  const settingsSaved = useCallback(() => setNotice("Настройки сохранены"), []);
  const platform = config?.platform ?? DEFAULT_PLATFORM;
  const ready = !!config?.ready;
  const recordId =
    page === "history" ? selected : page === "live" ? state.session_id : null;
  const record = loadedRecord?.id === recordId ? loadedRecord : null;

  useEffect(() => {
    const subs = [
      on<string>("navigate", (value) => {
        if (value === "settings") setPage("settings");
      }),
      on<string>("tray-error", setError),
    ];
    return () => {
      subs.forEach((p) => void p.then((fn) => fn()).catch(() => {}));
    };
  }, []);
  useEffect(() => {
    if (page !== "history") return;
    let disposed = false;
    // A long directory scan may return after an update to the live session.
    const pending = new Map<string, SessionSummary>();
    let loading = true;
    const sub = on<SessionSummary | null>("history-changed", (summary) => {
      if (!summary || disposed) return;
      if (loading) pending.set(summary.id, summary);
      else
        setSessions((list) => [
          summary,
          ...list.filter((s) => s.id !== summary.id),
        ]);
    });
    void sub
      .then(() => command<SessionSummary[]>("list_sessions"))
      .then((list) => {
        if (disposed) return;
        loading = false;
        setSessions([
          ...Array.from(pending.values()).reverse(),
          ...list.filter((s) => !pending.has(s.id)),
        ]);
      })
      .catch((e) => {
        if (!disposed) setError(errorText(e));
      });
    return () => {
      disposed = true;
      void sub.then((fn) => fn()).catch(() => {});
    };
  }, [page]);
  useEffect(() => {
    if (!recordId) return;
    let disposed = false;
    let revision = 0;
    const refresh = async () => {
      if (disposed) return;
      const request = ++revision;
      try {
        const current = await command<SessionRecord>("get_session", {
          id: recordId,
        });
        if (!disposed && request === revision) setRecord(current);
      } catch (e) {
        if (!disposed && request === revision) setError(errorText(e));
      }
    };
    if (recordId !== state.session_id) {
      void refresh();
      return () => {
        disposed = true;
      };
    }
    const sub = on("history-changed", refresh);
    void sub.then(refresh).catch((e) => setError(errorText(e)));
    return () => {
      disposed = true;
      void sub.then((fn) => fn()).catch(() => {});
    };
  }, [recordId, state.session_id]);
  useEffect(() => {
    if (!diagnostics || page !== "live") return;
    const refresh = () =>
      command<MetricsPayload>("get_metrics")
        .then(setMetrics)
        .catch((e) => setError(errorText(e)));
    void refresh();
    const t = setInterval(refresh, 2000);
    return () => clearInterval(t);
  }, [diagnostics, page, state.session_id]);
  useEffect(() => {
    if (notice) {
      const t = setTimeout(() => setNotice(""), 4500);
      return () => clearTimeout(t);
    }
  }, [notice]);

  async function act(name: string, args?: Record<string, unknown>) {
    setBusy(true);
    setError("");
    try {
      await command(name, args);
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  }
  async function start(isDemo: boolean) {
    setPage("live");
    if (isDemo) return act("start_session", { title, demo: true });
    if (!config) return;
    setStartingRoute(routePreview(config, t));
    setError("");
    try {
      await command("start_session", { title, demo: false });
    } catch (e) {
      if (errorText(e) === "Запуск отменён") setNotice(errorText(e));
      else setError(errorText(e));
    } finally {
      setStartingRoute(null);
    }
  }
  async function cancelStart() {
    setCancelling(true);
    try {
      await command("stop_session");
    } catch (e) {
      setError(errorText(e));
    } finally {
      setCancelling(false);
    }
  }
  async function copy() {
    if (!record) return;
    try {
      await navigator.clipboard.writeText(
        record.entries
          .map(
            (e) =>
              e.source +
              "\n" +
              (e.translation || t.message(e.error) || t("Перевод ожидается")),
          )
          .join("\n\n"),
      );
      setNotice("Текст скопирован");
    } catch (e) {
      setError(t("Не удалось скопировать: {0}", errorText(e)));
    }
  }
  async function download(format: string) {
    if (!record) return;
    setBusy(true);
    try {
      const saved = await exportRecord(record, format, t);
      if (saved) setNotice("Экспорт сохранён");
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  }
  const displayedError = error || sessionError || configError;
  const active = state.active;
  const sourceLanguage = active
    ? state.source_language
    : (config?.source_language ?? "en");
  const targetLanguage = active
    ? state.target_language
    : (config?.target_language ?? "ru");
  const lastCue = state.cues.at(-1);
  const untranslated = !state.current && lastCue?.untranslated;
  const historySearch = historyQuery.trim().toLocaleLowerCase();
  const matches =
    page === "history" && historySearch
      ? sessions.filter((s) =>
          s.title.toLocaleLowerCase().includes(historySearch),
        )
      : sessions;
  const titleLabel =
    page === "live"
      ? t("Живой перевод")
      : page === "history"
        ? t("История сессий")
        : t("Настройки");

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a
          className="brand"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setPage("live");
          }}
        >
          <span className="brand-mark">
            <BrandMark size={40} />
          </span>
          <span>Babel Hack</span>
        </a>
        <div className="nav-caption">{t("РАБОЧЕЕ ПРОСТРАНСТВО")}</div>
        <nav aria-label={t("Основная навигация")}>
          {(
            [
              ["live", "live", t("Живой перевод")],
              ["history", "history", t("История сессий")],
              ["settings", "settings", t("Настройки")],
            ] as const
          ).map(([id, icon, label]) => (
            <button
              className={"nav-item " + (page === id ? "selected" : "")}
              key={id}
              aria-label={label}
              title={label}
              onClick={() => {
                setPage(id);
              }}
            >
              <Icon name={icon} />
              <span>{label}</span>
              {id === "live" && active && <i className="live-dot" />}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="local-note">
            <Icon name="shield" size={19} />
            <div>
              {t("Ваша история — у вас")}
              <span>{t("Хранится на этом компьютере")}</span>
            </div>
          </div>
          <div className="sidebar-version">
            <span>{t.message(platform.label).toLocaleUpperCase(t.locale)}</span>
            <span>v{version}</span>
          </div>
        </div>
      </aside>
      <div className="workspace">
        <nav className="mobile-nav" aria-label={t("Навигация на узком экране")}>
          {(["live", "history", "settings"] as const).map((p) => (
            <button key={p} onClick={() => setPage(p)}>
              {p === "live"
                ? t("Перевод")
                : p === "history"
                  ? t("История")
                  : t("Настройки")}
            </button>
          ))}
        </nav>
        <header className="topbar">
          <div className="breadcrumb">
            {t("Рабочее пространство")} <Icon name="chevron" size={13} />{" "}
            <strong>{titleLabel}</strong>
          </div>
          <div
            className={
              "status-badge " +
              (active && !state.paused && !demoComplete ? "active" : "") +
              (state.status === "error" ? " danger" : "")
            }
          >
            <i />
            {state.paused
              ? t("На паузе")
              : statusLabels[state.status]
                ? t(statusLabels[state.status])
                : state.status}
          </div>
        </header>
        <main>
          <div className="page-heading">
            <div>
              <div className="eyebrow">
                {page === "live"
                  ? t("ПОНИМАТЬ КАЖДОЕ СЛОВО")
                  : page === "history"
                    ? t("НИЧЕГО НЕ ТЕРЯЕТСЯ")
                    : t("ВАШ РАБОЧИЙ РИТМ")}
              </div>
              <h1>{titleLabel}</h1>
              <p>
                {page === "live"
                  ? t("Слушайте собеседника. Перевод всегда перед глазами.")
                  : page === "history"
                    ? t("Возвращайтесь к важным фразам и сохраняйте разговоры.")
                    : t("Подключения, языки и субтитры — всё в одном месте.")}
              </p>
            </div>
            {page === "live" && (
              <button
                className="button secondary overlay-button"
                disabled={!desktop}
                onClick={() => void act("toggle_overlay")}
              >
                <Icon name="live" size={17} />
                {t("Окно субтитров")}
                {!platform.wayland && <kbd>{platform.overlay_shortcut}</kbd>}
              </button>
            )}
          </div>
          {!desktop && (
            <div className="banner subtle">
              <Icon name="info" size={18} />
              <span>
                {t(
                  "Предпросмотр в браузере. Демо работает без ключей. В настольном приложении доступен системный звук и сохраняются все настройки.",
                )}
              </span>
            </div>
          )}
          {displayedError && (
            <div className="banner error" role="alert">
              <Icon name="info" size={18} />
              <span>{t.message(displayedError)}</span>
              {error && (
                <button
                  aria-label={t("Скрыть ошибку")}
                  onClick={() => setError("")}
                >
                  <Icon name="close" size={16} />
                </button>
              )}
            </div>
          )}
          {state.message && page === "live" && (
            <div
              className={
                "banner " + (state.status === "error" ? "error" : "subtle")
              }
              role="status"
            >
              <Icon name="info" size={18} />
              <span>{t.message(state.message)}</span>
            </div>
          )}
          <div hidden={page !== "settings"}>
            {config && (
              <Settings
                config={config}
                active={active || startingRoute !== null || cancelling}
                onSaved={settingsSaved}
              />
            )}
          </div>
          {page === "live" && (
            <>
              {!ready && !active && (
                <section className="setup-banner">
                  <div className="setup-icon">
                    <Icon name="globe" size={24} />
                  </div>
                  <div>
                    <strong>{t("Начнём с подключения")}</strong>
                    <p>
                      {t.message(config?.credential_error) ||
                        t(
                          "Укажите свои API-ключи или выберите локальные модели для распознавания и перевода.",
                        )}
                    </p>
                  </div>
                  <button
                    className="button secondary"
                    onClick={() => setPage("settings")}
                  >
                    {t("Настроить")}
                    <Icon name="arrow" size={16} />
                  </button>
                </section>
              )}
              <section className="session-panel">
                <div className="session-options">
                  <label className="session-name">
                    {t("НАЗВАНИЕ СЕССИИ")}
                    <input
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      maxLength={120}
                      placeholder={t("Например, интервью с командой")}
                      disabled={active || startingRoute !== null}
                    />
                  </label>
                  <div className="language-pair">
                    <span className="lang-symbol">
                      <Icon name="globe" size={20} />
                    </span>
                    <div>
                      <small>{t("ЯЗЫК РЕЧИ")}</small>
                      <strong>{LANGUAGES[sourceLanguage]}</strong>
                    </div>
                    <Icon name="arrow" size={18} />
                    <div>
                      <small>{t("ПЕРЕВОД")}</small>
                      <strong>{LANGUAGES[targetLanguage]}</strong>
                    </div>
                    <button
                      className="icon-button"
                      title={t("Изменить языки")}
                      aria-label={t("Изменить языки")}
                      disabled={active}
                      onClick={() => setPage("settings")}
                    >
                      <Icon name="settings" size={17} />
                    </button>
                  </div>
                </div>
                {config && !(active && demo) && (
                  <div className="session-route">
                    <Icon name="shield" size={15} />
                    <span className="route-text">
                      {active
                        ? t.message(state.route)
                        : (startingRoute ?? routePreview(config, t))}
                    </span>
                  </div>
                )}
                <div className="session-control">
                  <div className="audio-info">
                    <Icon name="volume" size={19} />
                    <div>
                      <strong>
                        {demo && active
                          ? t("Демонстрационная сессия")
                          : t("Системный звук")}
                      </strong>
                      <span
                        title={
                          config?.audio_device_name ??
                          config?.audio_device ??
                          ""
                        }
                      >
                        {demo && active
                          ? t("Пример EN → RU · без API-запросов")
                          : config?.audio_device_name ||
                            config?.audio_device ||
                            t("Устройство воспроизведения по умолчанию")}
                      </span>
                    </div>
                  </div>
                  <div
                    className="audio-meter"
                    aria-label={t("Уровень звука")}
                    role="meter"
                    aria-valuenow={Math.round(state.audio_level * 100)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    {Array.from({ length: 16 }, (_, i) => (
                      <i
                        key={i}
                        className={
                          !state.paused &&
                          active &&
                          i < Math.sqrt(state.audio_level) * 30
                            ? "lit"
                            : ""
                        }
                      />
                    ))}
                  </div>
                  <div className="control-buttons">
                    {startingRoute !== null || cancelling ? (
                      <>
                        <span className="connection-summary" role="status">
                          {t("Подключение…")}
                        </span>
                        <button
                          className="button stop"
                          disabled={cancelling}
                          onClick={() => void cancelStart()}
                        >
                          <Icon name="stop" size={16} />
                          {cancelling ? t("Отмена…") : t("Отменить запуск")}
                        </button>
                      </>
                    ) : active ? (
                      <>
                        {!demoComplete && state.started_at !== null && (
                          <SessionTimer startedAt={state.started_at} />
                        )}
                        <button
                          className="button secondary"
                          disabled={
                            busy || demoComplete || state.status === "stopping"
                          }
                          onClick={() =>
                            void act(
                              state.paused ? "resume_session" : "pause_session",
                            )
                          }
                        >
                          <Icon
                            name={state.paused ? "play" : "pause"}
                            size={16}
                          />
                          {state.paused ? t("Продолжить") : t("Пауза")}
                        </button>
                        <button
                          className="button stop"
                          disabled={busy}
                          onClick={() => void act("stop_session")}
                        >
                          <Icon name="stop" size={16} />
                          {busy ? t("Подождите…") : t("Завершить")}
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="button ghost"
                          disabled={busy || !config}
                          onClick={() => void start(true)}
                        >
                          <Icon name="play" size={16} />
                          {t("Демо")}
                        </button>
                        <button
                          className="button primary"
                          disabled={busy || !ready || !desktop}
                          onClick={() => void start(false)}
                        >
                          <Icon name="play" size={17} />
                          {t("Начать перевод")}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </section>
              <section className="live-cards">
                <div className="live-card source-card">
                  <div className="card-label">
                    <span>
                      <span className="language-code">
                        {(state.session_id
                          ? state.source_language
                          : sourceLanguage
                        ).toUpperCase()}
                      </span>
                      {t("Речь собеседника")}
                    </span>
                    {active && !state.paused && !demoComplete && (
                      <span className="tiny-live">{t("Слушаю")}</span>
                    )}
                  </div>
                  <p className={state.source ? "" : "placeholder"}>
                    {state.source ||
                      (demoComplete
                        ? t("Все фразы демо показаны")
                        : state.paused
                          ? t("Захват звука на паузе")
                          : active
                            ? t("Ожидаю речь собеседника…")
                            : t("Здесь появится распознанная речь"))}
                  </p>
                  <div className="card-foot">
                    <Icon name="wave" size={15} />
                    {demo && state.session_id
                      ? t("Демонстрация без захвата звука")
                      : active
                        ? t("Распознавание системного звука")
                        : t(
                            "Аудио из Zoom, Teams, браузера и других приложений",
                          )}
                  </div>
                </div>
                <div className="live-card translated-card">
                  <div className="card-label">
                    <span>
                      <span className="language-code">
                        {(state.session_id
                          ? untranslated
                            ? state.source_language
                            : state.target_language
                          : targetLanguage
                        ).toUpperCase()}
                      </span>
                      {untranslated
                        ? t("Оригинал · перевод недоступен")
                        : t("Перевод")}
                    </span>
                    {!untranslated && (
                      <span className="translated-label">
                        <Icon name="globe" size={13} /> AI
                      </span>
                    )}
                  </div>
                  <p className={state.current || lastCue ? "" : "placeholder"}>
                    {state.current ||
                      lastCue?.text ||
                      (active
                        ? t("Перевод появится после первой фразы…")
                        : t("Смысл разговора — на вашем языке"))}
                    {state.current && <span className="typing-cursor" />}
                  </p>
                  <div className="card-foot">
                    <Icon name="check" size={15} />
                    {state.pending > 0
                      ? t("Фраз в обработке: {0}", state.pending)
                      : t("Законченные фразы сохраняются в ленте ниже")}
                  </div>
                </div>
              </section>
            </>
          )}
          {page === "history" && (
            <section className="history-list">
              <div className="search">
                <Icon name="search" size={17} />
                <input
                  aria-label={t("Найти сессию")}
                  placeholder={t("Найти сессию по названию…")}
                  value={historyQuery}
                  onChange={(e) => setHistoryQuery(e.target.value)}
                />
              </div>
              {sessions.length === 0 ? (
                <div className="empty-state">
                  <span className="empty-icon">
                    <Icon name="history" size={30} />
                  </span>
                  <h3>{t("Здесь будут ваши разговоры")}</h3>
                  <p>
                    {t(
                      "Завершённые сессии сохраняются автоматически, если история включена в настройках.",
                    )}
                  </p>
                  <button
                    className="button secondary"
                    onClick={() => setPage("live")}
                  >
                    {t("Перейти к переводу")}
                    <Icon name="arrow" size={16} />
                  </button>
                </div>
              ) : matches.length === 0 ? (
                <div className="no-results">
                  {t("Сессий с таким названием нет.")}
                </div>
              ) : (
                <div className="session-list">
                  {matches.map((s) => (
                    <div
                      className={
                        "session-row " + (selected === s.id ? "selected" : "")
                      }
                      key={s.id}
                    >
                      <button onClick={() => setSelected(s.id)}>
                        <span className="session-row-icon">
                          <Icon name="history" size={20} />
                        </span>
                        <span>
                          <strong>{s.title}</strong>
                          <small>
                            {new Date(s.started_at).toLocaleString(t.locale, {
                              day: "numeric",
                              month: "long",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}{" "}
                            {t("· Фраз: {0}", s.entry_count)}
                          </small>
                        </span>
                        <span className="row-languages">
                          {s.source_language.toUpperCase()} →{" "}
                          {s.target_language.toUpperCase()}
                        </span>
                        <Icon name="chevron" size={16} />
                      </button>
                      <button
                        className="icon-button"
                        aria-label={t("Удалить сессию {0}", s.title)}
                        disabled={active && state.session_id === s.id}
                        onClick={() => {
                          setDeleteId(s.id);
                          deleteDialog.current?.showModal();
                        }}
                      >
                        <Icon name="trash" size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
          {(page === "live" || (page === "history" && record)) && (
            <section className="transcript-panel">
              <div className="transcript-header">
                <div className="section-title">
                  <Icon name="history" size={18} />
                  <h2>
                    {page === "history" ? record?.title : t("Лента разговора")}
                  </h2>
                  <span className="count">{record?.entries.length ?? 0}</span>
                </div>
                <div className="transcript-actions">
                  {page === "live" && (
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={autoScroll}
                        onChange={(e) => setAutoScroll(e.target.checked)}
                      />
                      {t("Автопрокрутка")}
                    </label>
                  )}
                  <button
                    className="icon-button"
                    aria-label={t("Копировать разговор")}
                    disabled={!record?.entries.length}
                    onClick={() => void copy()}
                  >
                    <Icon name="copy" size={17} />
                  </button>
                  <details className="export-menu">
                    <summary
                      aria-disabled={!record?.entries.length}
                      onClick={(e) => {
                        if (!record?.entries.length) e.preventDefault();
                      }}
                    >
                      <Icon name="download" size={17} />
                      <span>{t("Экспорт")}</span>
                    </summary>
                    <div>
                      {["txt", "md", "json"].map((f) => (
                        <button
                          key={f}
                          disabled={!record?.entries.length || busy}
                          onClick={(e) => {
                            e.currentTarget
                              .closest("details")
                              ?.removeAttribute("open");
                            void download(f);
                          }}
                        >
                          {f.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </details>
                </div>
              </div>
              {!record?.entries.length ? (
                <div className="empty-state transcript-empty">
                  <div className="empty-wave">
                    {[10, 20, 31, 45, 28, 50, 35, 22, 12].map((h, i) => (
                      <i style={{ height: h }} key={i} />
                    ))}
                  </div>
                  <h3>
                    {active
                      ? t("Разговор начинается")
                      : t("Место для важных слов")}
                  </h3>
                  <p>
                    {active
                      ? t(
                          "Включите звук на выбранном устройстве. Готовые фразы появятся здесь.",
                        )
                      : t(
                          "Начните перевод или запустите демо,\nчтобы увидеть, как всё работает.",
                        )}
                  </p>
                  {!active && (
                    <button
                      className="text-button"
                      disabled={busy || !config}
                      onClick={() => void start(true)}
                    >
                      {t("Попробовать демо")}
                      <Icon name="arrow" size={16} />
                    </button>
                  )}
                </div>
              ) : (
                <Transcript
                  key={record.id}
                  entries={record.entries}
                  config={config}
                  autoScroll={page === "live" && autoScroll}
                />
              )}
              <div className="transcript-footer">
                <span>
                  <Icon name="shield" size={14} />
                  {page === "history"
                    ? t("История сохранена на этом компьютере")
                    : demo
                      ? t("Демо не сохраняется на диск")
                      : (
                            state.session_id
                              ? state.save_history
                              : config?.save_history
                          )
                        ? t("История сохраняется локально")
                        : t("Сохранение истории выключено")}
                </span>
                <span>{t("Аудиозапись на диск не ведётся")}</span>
              </div>
            </section>
          )}
          {page === "live" && (
            <>
              <button
                className="diagnostics-toggle"
                onClick={() => setDiagnostics((v) => !v)}
              >
                <Icon name="info" size={15} />
                {diagnostics
                  ? t("Скрыть диагностику")
                  : t("Диагностика подключения")}
                <Icon name="chevron" size={13} />
              </button>
              {diagnostics && (
                <section className="diagnostics">
                  <div>
                    <small>{t("ПЕРВЫЙ ТОКЕН")}</small>
                    <strong>
                      {metrics?.last_ttft == null
                        ? "—"
                        : t("{0} мс", Math.round(metrics.last_ttft))}
                    </strong>
                  </div>
                  <div>
                    <small>{t("ПЕРЕВОД · P95")}</small>
                    <strong>
                      {metrics?.total.count
                        ? t("{0} мс", Math.round(metrics.total.p95))
                        : "—"}
                    </strong>
                  </div>
                  <div>
                    <small>{t("ОЧЕРЕДЬ ФРАЗ")}</small>
                    <strong>{state.pending}</strong>
                  </div>
                  <div>
                    <small>{t("ПОТЕРЯНО АУДИОПАКЕТОВ")}</small>
                    <strong>{state.dropped_chunks}</strong>
                  </div>
                  {metrics?.preparation_ms != null && (
                    <div>
                      <small>{t("ЗАПУСК МОДЕЛЕЙ")}</small>
                      <strong>
                        {t("{0} мс", Math.round(metrics.preparation_ms))}
                      </strong>
                    </div>
                  )}
                  {!!metrics?.recognition.count && (
                    <>
                      <div>
                        <small>{t("РАСПОЗНАВАНИЕ · P95")}</small>
                        <strong>
                          {t("{0} мс", Math.round(metrics.recognition.p95))}
                        </strong>
                      </div>
                      <div>
                        <small>{t("ОЖИДАНИЕ АУДИО · P95")}</small>
                        <strong>
                          {metrics.backlog.count
                            ? t("{0} мс", Math.round(metrics.backlog.p95))
                            : "—"}
                        </strong>
                      </div>
                    </>
                  )}
                  {!!metrics?.speech_to_final.count && (
                    <>
                      <div>
                        <small>{t("ОТ КОНЦА РЕЧИ ДО ПЕРВЫХ СЛОВ · P95")}</small>
                        <strong>
                          {t("{0} мс", Math.round(metrics.speech_to_first.p95))}
                        </strong>
                      </div>
                      <div>
                        <small>{t("ОТ КОНЦА РЕЧИ ДО ПЕРЕВОДА · P95")}</small>
                        <strong>
                          {t("{0} мс", Math.round(metrics.speech_to_final.p95))}
                        </strong>
                      </div>
                    </>
                  )}
                  <p>
                    {t(
                      "При отсутствии речи проверьте выбранное устройство воспроизведения и громкость приложения. Пауза останавливает захват; уже распознанные фразы могут завершить перевод.",
                    )}
                  </p>
                </section>
              )}
            </>
          )}
          <footer className="page-footer">
            <span>Babel Hack</span>
            <span>{t("Меньше языковых барьеров. Больше понимания.")}</span>
          </footer>
        </main>
      </div>
      {notice && (
        <div className="toast" role="status">
          <Icon name="check" size={18} />
          {t.message(notice)}
        </div>
      )}
      <dialog
        ref={deleteDialog}
        aria-labelledby="delete-title"
        className="confirm-dialog"
        onClose={() => setDeleteId(null)}
        onCancel={(event) => {
          if (busy) event.preventDefault();
        }}
      >
        <h2 id="delete-title">{t("Удалить эту сессию?")}</h2>
        <p>
          {t(
            "Локальная история этого разговора будет удалена. Экспортированные файлы сохранятся.",
          )}
        </p>
        <div>
          <button
            className="button secondary"
            disabled={busy}
            onClick={() => deleteDialog.current?.close()}
          >
            {t("Отмена")}
          </button>
          <button
            className="button stop"
            disabled={busy}
            onClick={async () => {
              if (!deleteId) return;
              setBusy(true);
              try {
                await command("delete_session", { id: deleteId });
                setSessions((s) => s.filter((v) => v.id !== deleteId));
                if (selected === deleteId) {
                  setSelected(null);
                  setRecord(null);
                }
                if (state.session_id === deleteId) setTitle("");
              } catch (e) {
                setError(errorText(e));
              } finally {
                deleteDialog.current?.close();
                setBusy(false);
              }
            }}
          >
            {t("Удалить")}
          </button>
        </div>
      </dialog>
    </div>
  );
}
