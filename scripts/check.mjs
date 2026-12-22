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

const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "prompts-data.js"), "utf8"), ctx);

const categories = ctx.window.PROMPT_CATEGORIES;
const sources = ctx.window.PROMPT_SOURCES;
const prompts = ctx.window.MAGIC_PROMPTS;

assert.ok(Array.isArray(categories) && categories.length >= 8);
assert.ok(categories.some((c) => c.id === "next-token"), "Missing next-token category");
assert.ok(Array.isArray(sources) && sources.some((s) => s.id === "poteto") && sources.some((s) => s.id === "next-token"));
assert.equal(prompts.length, 140, "Expected 140 merged prompts (67 + 25 @poteto + 20 Next Token + 28 X Following deep-mine)");

const nextTokenItems = prompts.filter((p) => p.category === "next-token");
assert.equal(nextTokenItems.length, 20, "Expected all 20 Next Token podcast items under next-token category");

const potetoItems = prompts.filter((p) => p.source === "poteto" || p.inPotetoHandbook);
assert.equal(potetoItems.length, 26, "Expected all 26 @poteto handbook notes accessible under @poteto filter");

const potetoBlocks = potetoItems.reduce((sum, p) => sum + (p.blocks?.length || 0), 0);
assert.equal(potetoBlocks, 33, "Expected all 33 @poteto copyable blocks preserved");

const catIds = new Set(categories.map((c) => c.id));
const sourceIds = new Set(sources.map((s) => s.id));
const seenIds = new Set();

for (const p of prompts) {
  assert.ok(p.id && !seenIds.has(p.id), `Duplicate or empty id: ${p.id}`);
  seenIds.add(p.id);
  assert.ok(catIds.has(p.category) && p.category !== "all", `Invalid category on ${p.id}: ${p.category}`);
  assert.ok(sourceIds.has(p.source) && p.source !== "all", `Invalid source on ${p.id}: ${p.source}`);
  assert.ok(p.title && p.author && p.date && p.url, `Missing metadata on ${p.id}`);
  for (const relImg of p.images || []) {
    assert.ok(fs.existsSync(path.join(root, relImg)), `Missing image asset: ${relImg}`);
  }
}

const expectedLlms = buildLlmsTxt({ categories, prompts });
const actualLlms = fs.readFileSync(path.join(root, "llms.txt"), "utf8");
assert.equal(actualLlms, expectedLlms, "llms.txt is out of sync with prompts-data.js (run: pnpm run llms)");

console.log(`CHECK PASSED: ${prompts.length} prompts (${potetoItems.length} @poteto, ${potetoBlocks} blocks, ${nextTokenItems.length} Next Token), assets & llms.txt verified.`);
