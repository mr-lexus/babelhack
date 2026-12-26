import { cp, mkdir, readFile, readdir, writeFile } from "node:fs/promises";

const source = new URL("./", import.meta.url);
const output = new URL("../artifacts/pages/", source);
const base = "https://mr-lexus.github.io/babelhack/";
const template = await readFile(new URL("index.html", source), "utf8");
// Only point to a published release. The desktop version can be ahead of it.
const version = "0.8.0";
const locales = {};
for (const file of await readdir(new URL("locales/", source))) {
  if (!/^[a-z]{2}\.json$/.test(file)) continue;
  const lang = file.slice(0, 2);
  const data = JSON.parse(
    await readFile(new URL("locales/" + file, source), "utf8"),
  );
  if (
    !Array.isArray(data.phrases) ||
    data.phrases.length !== 4 ||
    data.phrases.some((p) => !p.trim())
  )
    throw new Error("Missing demo captions in " + file);
  locales[lang] = data;
}

const escape = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const fileName = (lang) => (lang === "ru" ? "index.html" : lang + ".html");
const url = (lang) => (lang === "ru" ? base : base + fileName(lang));
const codes = Object.keys(locales);
const alternates = codes
  .map(
    (lang) => `<link rel="alternate" hreflang="${lang}" href="${url(lang)}">`,
  )
  .join("\n");
const names = codes
  .map((lang) => `<span lang="${lang}">${escape(locales[lang].name)}</span>`)
  .join(" · ");

await mkdir(output, { recursive: true });
for (const path of ["assets", "site.js", "styles.css", ".nojekyll"]) {
  await cp(new URL(path, source), new URL(path, output), { recursive: true });
}

for (const lang of codes) {
  const target = lang === "en" ? "ru" : lang;
  const links = codes
    .map(
      (code) =>
        `<a hreflang="${code}" lang="${code}" href="${fileName(code)}"${code === lang ? ' aria-current="page"' : ""}>${escape(locales[code].name)}</a>`,
    )
    .join("");
  const options = codes
    .filter((code) => code !== "en")
    .map(
      (code) =>
        `<option value="${code}" lang="${code}" data-lines="${escape(JSON.stringify(locales[code].phrases))}"${code === target ? " selected" : ""}>${escape(locales[code].name)}</option>`,
    )
    .join("");
  const values = {
    ...locales[lang],
    lang,
    version,
    canonical: url(lang),
    targetCode: target,
    firstLine: locales[target].phrases[0],
    originalLine: locales.en.phrases[0],
    sourceLines: JSON.stringify(locales.en.phrases),
  };
  const markup = { links, alternates, options, names };
  const html = template.replace(/{{(\w+)}}/g, (_, key) => {
    if (Object.hasOwn(markup, key)) return markup[key];
    if (typeof values[key] !== "string" || !values[key].trim())
      throw new Error(`Missing ${lang} translation: ${key}`);
    return escape(values[key]);
  });
  await writeFile(new URL(fileName(lang), output), html);
}
console.log(
  `Babel Hack ${version} · ${codes.length} languages · artifacts/pages`,
);
