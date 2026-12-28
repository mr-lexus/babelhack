import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { posix, sep } from "node:path";
import { LANGUAGES } from "../src/types.ts";

const read = (file) => readFileSync(file, "utf8");
const languages = Object.keys(LANGUAGES).sort();
const { version } = JSON.parse(read("package.json"));
const github = "https://github.com/mr-lexus/babelhack/blob/main/";
const markdown = (dir) =>
  readdirSync(dir, { recursive: true })
    .filter((name) => name.endsWith(".md"))
    .map((name) => name.split(sep).join("/"))
    .sort();

// Release notes also appear outside the repository on GitHub Releases.
function checkLinks(file, text, release = false) {
  const targets = new Set();
  for (const [, link, src] of text.matchAll(
    /\]\(([^)]+)\)|<img [^>]*?src="([^"]+)"/g,
  )) {
    const href = link ?? src;
    if (release) assert(href.startsWith("https://"), `${file}: ${href}`);
    const path = href.split("#")[0];
    if (!path) continue;
    if (/^https?:/.test(path) && !path.startsWith(github)) continue;
    const target = path.startsWith(github)
      ? path.slice(github.length)
      : posix.join(posix.dirname(file), path);
    assert(existsSync(target), `${file}: broken link to ${href}`);
    targets.add(target);
  }
  return targets;
}

for (const file of [
  ...readdirSync(".").filter((f) => f.endsWith(".md")),
  "docs/README.md",
  "docs/PLATFORMS.md",
]) {
  checkLinks(file, read(file));
}

const folders = readdirSync("docs", { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && /^[a-z]{2}$/.test(entry.name))
  .map((entry) => entry.name)
  .sort();
assert.deepEqual(
  folders,
  languages,
  "Documentation languages differ from LANGUAGES",
);
const topics = markdown("docs/ru");
const home = read("README.md");
assert(
  topics.includes(`releases/${version}.md`),
  "Missing release notes for " + version,
);
for (const code of languages) {
  assert(
    home.includes(`](docs/${code}/README.md)`),
    "Missing language in README.md: " + code,
  );
  const dir = `docs/${code}`;
  assert.deepEqual(markdown(dir), topics, "Different pages in " + dir);
  const index = read(`${dir}/README.md`);
  for (const topic of topics) {
    const file = `${dir}/${topic}`;
    const text = read(file);
    assert(text.startsWith("# "), "Missing title in " + file);
    const targets = checkLinks(file, text, topic.startsWith("releases/"));
    if (topic !== "README.md") {
      assert(index.includes(`](${topic})`), "Missing index link to " + file);
      assert(targets.has(`${dir}/README.md`), "Missing backlink in " + file);
    }
    for (const other of languages) {
      if (other !== code) {
        assert(
          targets.has(`docs/${other}/${topic}`),
          `${file}: missing translation link for ${other}`,
        );
      }
    }
  }
}
console.log(
  `Verified ${topics.length} pages in each of ${languages.length} languages.`,
);
