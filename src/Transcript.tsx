import { useT } from "./i18n";
import { memo, useEffect, useRef, useState, type CSSProperties } from "react";
import { duration } from "./hooks";
import { Icon } from "./Icon";
import type { Config, Entry } from "./types";

// Streaming words and audio levels change much more often than the transcript.
export default memo(function Transcript({
  entries,
  config,
  autoScroll,
}: {
  entries: Entry[];
  config: Config | null;
  autoScroll: boolean;
}) {
  const t = useT();
  const [query, setQuery] = useState("");
  const feed = useRef<HTMLDivElement>(null);
  const search = query.trim().toLocaleLowerCase();
  const matches = search
    ? entries.filter((entry) =>
        (entry.source + " " + entry.translation)
          .toLocaleLowerCase()
          .includes(search),
      )
    : entries;

  useEffect(() => {
    const node = feed.current;
    if (node && autoScroll && !search) {
      node.scrollTo({ top: node.scrollHeight, behavior: "smooth" });
    }
  }, [entries, autoScroll, search]);

  return (
    <>
      <div className="search transcript-search">
        <Icon name="search" size={16} />
        <input
          aria-label={t("Поиск по разговору")}
          placeholder={t("Поиск по оригиналу и переводу…")}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div
        ref={feed}
        className="transcript-scroll"
        style={
          {
            "--history-font-size": (config?.history_font_size ?? 13) + "px",
            "--history-line-height": config?.history_line_height ?? 1.25,
            "--history-entry-spacing":
              (config?.history_entry_spacing ?? 8) + "px",
          } as CSSProperties
        }
      >
        {matches.length === 0 && (
          <div className="no-results">
            {t("Ничего не найдено. Попробуйте другое слово.")}
          </div>
        )}
        {matches.map((e) => (
          <article className="transcript-entry" key={e.id}>
            <time>{duration(e.timestamp_ms)}</time>
            <div>
              <p className="entry-source">{e.source}</p>
              <p
                className={
                  "entry-translation " + (e.error ? "entry-error" : "")
                }
              >
                {e.translation || t.message(e.error) || t("Перевожу…")}
              </p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
});
