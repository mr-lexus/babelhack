import { useCallback, useEffect, useRef, useState } from "react";
import { command, desktop, errorText, on } from "./api";
import { duration, useSession } from "./hooks";
import Transcript from "./Transcript";
import { BrandMark } from "./BrandMark";
import { version } from "../package.json";
import { Icon } from "./Icon";
import Settings from "./Settings";
import { DEFAULT_PLATFORM, LANGUAGES } from "./types";
import type {
  ConfigStatus,
  MetricsPayload,
  SessionRecord,
  SessionSummary,
} from "./types";
import { exportRecord } from "./export";

type Page = "live" | "history" | "settings";
const statusLabels: Record<string, string> = {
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
  const { state, error: sessionError } = useSession();
  const [page, setPage] = useState<Page>("live");
  const [busy, setBusy] = useState(false);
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
  const ready = !!config?.has_deepgram && !!config?.has_openai;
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
    await act("start_session", { title, demo: isDemo });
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
              (e.translation || e.error || "Перевод ожидается"),
          )
          .join("\n\n"),
      );
      setNotice("Текст скопирован");
    } catch (e) {
      setError("Не удалось скопировать: " + errorText(e));
    }
  }
  async function download(format: string) {
    if (!record) return;
    setBusy(true);
    try {
      const saved = await exportRecord(record, format);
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
      ? "Живой перевод"
      : page === "history"
        ? "История сессий"
        : "Настройки";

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
        <div className="nav-caption">РАБОЧЕЕ ПРОСТРАНСТВО</div>
        <nav aria-label="Основная навигация">
          {(
            [
              ["live", "live", "Живой перевод"],
              ["history", "history", "История сессий"],
              ["settings", "settings", "Настройки"],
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
              Ваша история — у вас<span>Хранится на этом компьютере</span>
            </div>
          </div>
          <div className="sidebar-version">
            <span>DESKTOP · {platform.label.toUpperCase()}</span>
            <span>v{version}</span>
          </div>
        </div>
      </aside>
      <div className="workspace">
        <nav className="mobile-nav" aria-label="Навигация на узком экране">
          {(["live", "history", "settings"] as const).map((p) => (
            <button key={p} onClick={() => setPage(p)}>
              {p === "live"
                ? "Перевод"
                : p === "history"
                  ? "История"
                  : "Настройки"}
            </button>
          ))}
        </nav>
        <header className="topbar">
          <div className="breadcrumb">
            Рабочее пространство <Icon name="chevron" size={13} />{" "}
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
              ? "На паузе"
              : (statusLabels[state.status] ?? state.status)}
          </div>
        </header>
        <main>
          <div className="page-heading">
            <div>
              <div className="eyebrow">
                {page === "live"
                  ? "ПОНИМАТЬ КАЖДОЕ СЛОВО"
                  : page === "history"
                    ? "НИЧЕГО НЕ ТЕРЯЕТСЯ"
                    : "ВАШ РАБОЧИЙ РИТМ"}
              </div>
              <h1>{titleLabel}</h1>
              <p>
                {page === "live"
                  ? "Слушайте собеседника. Перевод всегда перед глазами."
                  : page === "history"
                    ? "Возвращайтесь к важным фразам и сохраняйте разговоры."
                    : "Подключения, языки и субтитры — всё в одном месте."}
              </p>
            </div>
            {page === "live" && (
              <button
                className="button secondary overlay-button"
                disabled={!desktop}
                onClick={() => void act("toggle_overlay")}
              >
                <Icon name="live" size={17} />
                Окно субтитров
                {!platform.wayland && <kbd>{platform.overlay_shortcut}</kbd>}
              </button>
            )}
          </div>
          {!desktop && (
            <div className="banner subtle">
              <Icon name="info" size={18} />
              <span>
                Предпросмотр в браузере. Демо работает без ключей; системный
                звук и сохранение настроек доступны в настольном приложении.
              </span>
            </div>
          )}
          {displayedError && (
            <div className="banner error" role="alert">
              <Icon name="info" size={18} />
              <span>{displayedError}</span>
              {error && (
                <button aria-label="Скрыть ошибку" onClick={() => setError("")}>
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
              <span>{state.message}</span>
            </div>
          )}
          <div hidden={page !== "settings"}>
            {config && (
              <Settings
                config={config}
                active={active}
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
                    <strong>Начнём с подключения</strong>
                    <p>
                      Добавьте ключи Deepgram и OpenAI — или сначала попробуйте
                      демо.
                    </p>
                  </div>
                  <button
                    className="button secondary"
                    onClick={() => setPage("settings")}
                  >
                    Настроить
                    <Icon name="arrow" size={16} />
                  </button>
                </section>
              )}
              <section className="session-panel">
                <div className="session-options">
                  <label className="session-name">
                    НАЗВАНИЕ СЕССИИ
                    <input
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      maxLength={120}
                      placeholder="Например, интервью с командой"
                      disabled={active}
                    />
                  </label>
                  <div className="language-pair">
                    <span className="lang-symbol">
                      <Icon name="globe" size={20} />
                    </span>
                    <div>
                      <small>ЯЗЫК РЕЧИ</small>
                      <strong>{LANGUAGES[sourceLanguage]}</strong>
                    </div>
                    <Icon name="arrow" size={18} />
                    <div>
                      <small>ПЕРЕВОД</small>
                      <strong>{LANGUAGES[targetLanguage]}</strong>
                    </div>
                    <button
                      className="icon-button"
                      title="Изменить языки"
                      aria-label="Изменить языки"
                      disabled={active}
                      onClick={() => setPage("settings")}
                    >
                      <Icon name="settings" size={17} />
                    </button>
                  </div>
                </div>
                <div className="session-control">
                  <div className="audio-info">
                    <Icon name="volume" size={19} />
                    <div>
                      <strong>
                        {demo && active
                          ? "Демонстрационная сессия"
                          : "Системный звук"}
                      </strong>
                      <span
                        title={
                          config?.audio_device_name ??
                          config?.audio_device ??
                          ""
                        }
                      >
                        {demo && active
                          ? "Пример EN → RU · без API-запросов"
                          : config?.audio_device_name ||
                            config?.audio_device ||
                            "Устройство воспроизведения по умолчанию"}
                      </span>
                    </div>
                  </div>
                  <div
                    className="audio-meter"
                    aria-label="Уровень звука"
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
                    {active ? (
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
                          {state.paused ? "Продолжить" : "Пауза"}
                        </button>
                        <button
                          className="button stop"
                          disabled={busy}
                          onClick={() => void act("stop_session")}
                        >
                          <Icon name="stop" size={16} />
                          {busy ? "Подождите…" : "Завершить"}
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
                          Демо
                        </button>
                        <button
                          className="button primary"
                          disabled={busy || !ready || !desktop}
                          onClick={() => void start(false)}
                        >
                          <Icon name="play" size={17} />
                          {busy ? "Подключение…" : "Начать перевод"}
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
                      Речь собеседника
                    </span>
                    {active && !state.paused && !demoComplete && (
                      <span className="tiny-live">LIVE</span>
                    )}
                  </div>
                  <p className={state.source ? "" : "placeholder"}>
                    {state.source ||
                      (demoComplete
                        ? "Все фразы демо показаны"
                        : state.paused
                          ? "Захват звука на паузе"
                          : active
                            ? "Ожидаю речь собеседника…"
                            : "Здесь появится распознанная речь")}
                  </p>
                  <div className="card-foot">
                    <Icon name="wave" size={15} />
                    {demo && state.session_id
                      ? "Демонстрация без захвата звука"
                      : active
                        ? "Распознавание в реальном времени"
                        : "Аудио из Zoom, Teams, браузера и других приложений"}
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
                        ? "Оригинал · перевод недоступен"
                        : "Перевод"}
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
                        ? "Перевод появится после первой фразы…"
                        : "Смысл разговора — на вашем языке")}
                    {state.current && <span className="typing-cursor" />}
                  </p>
                  <div className="card-foot">
                    <Icon name="check" size={15} />
                    {state.pending > 0
                      ? "Фраз в обработке: " + state.pending
                      : "Законченные фразы сохраняются в ленте ниже"}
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
                  aria-label="Найти сессию"
                  placeholder="Найти сессию по названию…"
                  value={historyQuery}
                  onChange={(e) => setHistoryQuery(e.target.value)}
                />
              </div>
              {sessions.length === 0 ? (
                <div className="empty-state">
                  <span className="empty-icon">
                    <Icon name="history" size={30} />
                  </span>
                  <h3>Здесь будут ваши разговоры</h3>
                  <p>
                    Завершённые сессии сохраняются автоматически,
                    <br />
                    если история включена в настройках.
                  </p>
                  <button
                    className="button secondary"
                    onClick={() => setPage("live")}
                  >
                    Перейти к переводу
                    <Icon name="arrow" size={16} />
                  </button>
                </div>
              ) : matches.length === 0 ? (
                <div className="no-results">Сессий с таким названием нет.</div>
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
                            {new Date(s.started_at).toLocaleString("ru-RU", {
                              day: "numeric",
                              month: "long",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}{" "}
                            · Фраз: {s.entry_count}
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
                        aria-label={"Удалить сессию " + s.title}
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
                    {page === "history" ? record?.title : "Лента разговора"}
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
                      Автопрокрутка
                    </label>
                  )}
                  <button
                    className="icon-button"
                    aria-label="Копировать разговор"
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
                      <span>Экспорт</span>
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
                    {active ? "Разговор начинается" : "Место для важных слов"}
                  </h3>
                  <p>
                    {active
                      ? "Включите звук на выбранном устройстве. Готовые фразы появятся здесь."
                      : "Начните перевод или запустите демо,\nчтобы увидеть, как всё работает."}
                  </p>
                  {!active && (
                    <button
                      className="text-button"
                      disabled={busy || !config}
                      onClick={() => void start(true)}
                    >
                      Попробовать демо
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
                    ? "История сохранена на этом компьютере"
                    : demo
                      ? "Демо не сохраняется на диск"
                      : (
                            state.session_id
                              ? state.save_history
                              : config?.save_history
                          )
                        ? "История сохраняется локально"
                        : "Сохранение истории выключено"}
                </span>
                <span>
                  {page === "live" && active && !demo
                    ? "Аудио → Deepgram · Текст → OpenAI"
                    : "Аудиозапись на диск не ведётся"}
                </span>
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
                {diagnostics ? "Скрыть диагностику" : "Диагностика подключения"}
                <Icon name="chevron" size={13} />
              </button>
              {diagnostics && (
                <section className="diagnostics">
                  <div>
                    <small>ПЕРВЫЙ ТОКЕН</small>
                    <strong>
                      {metrics?.last_ttft == null
                        ? "—"
                        : Math.round(metrics.last_ttft) + " мс"}
                    </strong>
                  </div>
                  <div>
                    <small>ПЕРЕВОД · P95</small>
                    <strong>
                      {metrics?.total.count
                        ? Math.round(metrics.total.p95) + " мс"
                        : "—"}
                    </strong>
                  </div>
                  <div>
                    <small>ОЧЕРЕДЬ ФРАЗ</small>
                    <strong>{state.pending}</strong>
                  </div>
                  <div>
                    <small>ПОТЕРЯНО АУДИОПАКЕТОВ</small>
                    <strong>{state.dropped_chunks}</strong>
                  </div>
                  <p>
                    При отсутствии речи проверьте выбранное устройство
                    воспроизведения и громкость приложения. Пауза останавливает
                    захват; уже распознанные фразы могут завершить перевод.
                  </p>
                </section>
              )}
            </>
          )}
          <footer className="page-footer">
            <span>Babel Hack</span>
            <span>Меньше языковых барьеров. Больше понимания.</span>
          </footer>
        </main>
      </div>
      {notice && (
        <div className="toast" role="status">
          <Icon name="check" size={18} />
          {notice}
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
        <h2 id="delete-title">Удалить эту сессию?</h2>
        <p>
          Локальная история этого разговора будет удалена. Экспортированные
          файлы сохранятся.
        </p>
        <div>
          <button
            className="button secondary"
            disabled={busy}
            onClick={() => deleteDialog.current?.close()}
          >
            Отмена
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
            Удалить
          </button>
        </div>
      </dialog>
    </div>
  );
}
