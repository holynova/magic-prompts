import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { buildLlmsTxt } from "./generate-llms.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

for (const reqFile of [
  "index.html",
  "styles.css",
  "app.js",
  "prompts-data.js",
  "favicon.svg",
  "llms.txt",
  "assets/qr.png",
  "assets/screenshot.png",
]) {
  assert.ok(fs.existsSync(path.join(root, reqFile)), `Missing required file: ${reqFile}`);
}

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
assert.ok(html.includes("https://cloud.umami.is/script.js"), "index.html missing Umami analytics script");
assert.ok(html.includes("./llms.txt"), "index.html missing llms.txt alternate link");

const { version } = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
assert.ok(html.includes(`href="./styles.css?v=${version}"`), "Update the CSS cache version");
for (const script of ["prompts-data.js", "app.js"]) {
  assert.ok(html.includes(`src="./${script}?v=${version}"`), `Update the cache version for ${script}`);
}

const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "prompts-data.js"), "utf8"), ctx);

const categories = ctx.window.PROMPT_CATEGORIES;
const sources = ctx.window.PROMPT_SOURCES;
const prompts = ctx.window.MAGIC_PROMPTS;

assert.ok(Array.isArray(categories) && categories.length >= 8);
assert.ok(categories.some((c) => c.id === "next-token"), "Missing next-token category");
assert.ok(Array.isArray(sources) && sources.some((s) => s.id === "poteto") && sources.some((s) => s.id === "next-token"));
const expectedBySource = { bookmark: 26, following: 68, last30days: 16, poteto: 26, "next-token": 44 };
assert.equal(prompts.length, Object.values(expectedBySource).reduce((sum, count) => sum + count, 0));
for (const [source, count] of Object.entries(expectedBySource)) {
  assert.equal(prompts.filter((p) => p.source === source).length, count, `Unexpected count for ${source}`);
}

const nextTokenItems = prompts.filter((p) => p.category === "next-token");
assert.equal(nextTokenItems.length, expectedBySource["next-token"]);
const episode16 = nextTokenItems.filter((p) => p.id.startsWith("nt-016-"));
assert.equal(episode16.length, 24, "Expected 24 prompts from Next Token #016");
const practices = ctx.window.BEST_PRACTICES;
const practiceCategories = ctx.window.PRACTICE_CATEGORIES;
assert.equal(practices.length, 16);
assert.ok(practices.every(p => p.id.startsWith("nt-016-")));
const episodeEntries = [...episode16, ...practices];
assert.equal(new Set(episodeEntries.map((p) => p.url)).size, episodeEntries.length);
for (const p of episodeEntries) {
  assert.match(p.url, /^https:\/\/nexttoken\.tv\/weekly\/016\/transcript#quote-[a-f0-9]+$/);
  assert.ok(p.adapted && p.author.includes("#016"), `Missing episode credit on ${p.id}`);
  assert.match(p.sourceDetail, /第 \d+ 章 · \d+:[0-5]\d:[0-5]\d/);
}

const potetoItems = prompts.filter((p) => p.source === "poteto" || p.inPotetoHandbook);
assert.equal(potetoItems.length, 27, "Expected all 27 @poteto handbook notes accessible under @poteto filter");

const potetoBlocks = potetoItems.reduce((sum, p) => sum + (p.blocks?.length || 0), 0);
assert.equal(potetoBlocks, 38, "Expected all 38 @poteto copyable blocks preserved");

const catIds = new Set(categories.map((c) => c.id));
const sourceIds = new Set(sources.map((s) => s.id));
const seenIds = new Set();

for (const p of prompts) {
  assert.ok(p.id && !seenIds.has(p.id), `Duplicate or empty id: ${p.id}`);
  seenIds.add(p.id);
  assert.ok(catIds.has(p.category) && p.category !== "all", `Invalid category on ${p.id}: ${p.category}`);
  assert.ok(sourceIds.has(p.source) && p.source !== "all", `Invalid source on ${p.id}: ${p.source}`);
  assert.ok(p.title && p.author && p.date && p.url, `Missing metadata on ${p.id}`);
  if (p.adapted) {
    assert.ok(p.sourceDetail && p.scenario, `Missing context on ${p.id}`);
    if (p.blocks?.length && p.summaryZh) {
      assert.ok(p.summaryZh && p.summaryEn && p.blocks.every((b) => b.contentZh && b.contentEn), `Incomplete bilingual note: ${p.id}`);
    } else if (p.blocks?.length) {
      assert.ok(p.why && p.blocks.every((b) => b.labelZh && b.contentZh), `Incomplete multi-block prompt: ${p.id}`);
      if (p.originalLang === "en") assert.ok(p.blocks.every((b) => b.contentEn), `Missing English block on ${p.id}`);
    } else {
      assert.ok(p.promptZh && p.why, `Missing template or explanation on ${p.id}`);
      if (p.originalLang === "en") assert.ok(p.promptEn, `Missing English template on ${p.id}`);
    }
  }
  for (const relImg of p.images || []) {
    assert.ok(fs.existsSync(path.join(root, relImg)), `Missing image asset: ${relImg}`);
  }
}

const practiceIds = new Set(practiceCategories.map(c => c.id));
for (const p of practices) {
  assert.ok(p.id && !seenIds.has(p.id), `Duplicate or empty id: ${p.id}`);
  seenIds.add(p.id);
  assert.ok(p.kind === "practice" && practiceIds.has(p.category) && p.category !== "all");
  assert.ok(p.title && p.date && p.source === "next-token" && p.scenario && p.example && p.check);
  assert.ok(Array.isArray(p.steps) && p.steps.length >= 2 && p.steps.every(step => step.trim()));
  assert.ok(!p.promptZh && !p.promptEn && !p.blocks, `Unexpected prompt in practice: ${p.id}`);
}
const expectedLlms = buildLlmsTxt({ categories, prompts, practiceCategories, practices });
const actualLlms = fs.readFileSync(path.join(root, "llms.txt"), "utf8");
assert.equal(actualLlms, expectedLlms, "llms.txt is out of sync with prompts-data.js (run: pnpm run llms)");

console.log(`CHECK PASSED: ${prompts.length} prompts and notes + ${practices.length} practices (${potetoItems.length} @poteto, ${potetoBlocks} blocks, ${nextTokenItems.length} Next Token), assets & llms.txt verified.`);
