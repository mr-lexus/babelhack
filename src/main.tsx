import React from "react";
import ReactDOM from "react-dom/client";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { desktop } from "./api";
import App from "./App";
import { useConfig } from "./hooks";
import { LanguageContext, translator } from "./i18n";
import DesktopFrame from "./DesktopFrame";
import Overlay from "./Overlay";
import "./styles.css";

const overlay = desktop
  ? getCurrentWindow().label === "overlay"
  : import.meta.env.DEV && new URLSearchParams(location.search).has("overlay");
document.documentElement.dataset.window = overlay ? "overlay" : "main";

class ErrorBoundary extends React.Component<
  React.PropsWithChildren,
  { error: string }
> {
  static contextType = LanguageContext;
  declare context: React.ContextType<typeof LanguageContext>;
  state = { error: "" };
  static getDerivedStateFromError(error: Error) {
    return { error: error.message };
  }
  render() {
    const t = this.context;
    if (this.state.error)
      return (
        <div className="fatal-error">
          <h1>{t("Не удалось открыть интерфейс")}</h1>
          <p>{t.message(this.state.error)}</p>
          <button onClick={() => window.location.reload()}>
            {t("Перезагрузить окно")}
          </button>
        </div>
      );
    return this.props.children;
  }
}
function Window() {
  const { config, error } = useConfig();
  const t = React.useMemo(
    () => translator(config?.ui_language),
    [config?.ui_language],
  );
  React.useLayoutEffect(() => {
    document.documentElement.lang = t.locale;
  }, [t]);
  if (!config && !error) return null;
  return (
    <LanguageContext.Provider value={t}>
      <ErrorBoundary>
        {overlay ? (
          <Overlay config={config} />
        ) : (
          <DesktopFrame config={config}>
            <App config={config} configError={error} />
          </DesktopFrame>
        )}
      </ErrorBoundary>
    </LanguageContext.Provider>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Window />
  </React.StrictMode>,
);
