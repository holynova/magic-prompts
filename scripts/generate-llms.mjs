import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function buildLlmsTxt(data) {
  const { categories, prompts } = data;
  const lines = [
    "# 神奇提示词 · Magic Prompts + @poteto Field Manual",
    "",
    `> Curated bilingual workbench of ${prompts.length} high-leverage AI prompts and @poteto engineering field notes.`,
    "> Includes verbatim English prompts, natural Chinese translations, multi-block pstack/verification workflows, and original diagrams.",
    "",
    "## Categories",
    "",
  ];

  for (const c of categories) {
    if (c.id === "all") continue;
    lines.push(`- \`${c.id}\`: ${c.label}`);
  }

  lines.push("", "## Entries", "");

  for (const p of prompts) {
    lines.push(`### ${p.title}${p.titleEn ? ` (${p.titleEn})` : ""}`);
    lines.push(`- ID: \`${p.id}\` | Category: \`${p.category}\` | Source: \`${p.source}\` | Author: ${p.author} | Date: ${p.date}`);
    lines.push(`- URL: https://tools.xiaosang.cc/magic-prompts/?id=${encodeURIComponent(p.id)}`);
    if (p.url) lines.push(`- Reference: ${p.url}`);
    if (p.adapted) lines.push(`- Adapted template · ${p.sourceDetail}`);
    if (p.scenario) lines.push(`- Scenario: ${p.scenario}`);
    if (p.summaryZh) lines.push(`- Summary (ZH): ${p.summaryZh}`);
    if (p.summaryEn) lines.push(`- Summary (EN): ${p.summaryEn}`);

    if (p.blocks?.length) {
      for (const b of p.blocks) {
        lines.push("", `#### ${b.labelZh}${b.labelEn ? ` (${b.labelEn})` : ""}`, "```text", b.contentEn, "```");
        if (b.contentZh) lines.push("", `> 中文对照：${b.contentZh}`);
      }
    } else {
      if (p.promptZh) lines.push("", "```text", p.promptZh, "```");
      if (p.promptEn) lines.push("", "```text", p.promptEn, "```");
    }

    if (p.why) lines.push("", `- Note: ${p.why}`);
    lines.push("");
  }

  return lines.join("\n");
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "prompts-data.js"), "utf8"), ctx);
  const content = buildLlmsTxt({
    categories: ctx.window.PROMPT_CATEGORIES,
    prompts: ctx.window.MAGIC_PROMPTS,
  });
  fs.writeFileSync(path.join(root, "llms.txt"), content, "utf8");
  console.log(`Generated llms.txt for ${ctx.window.MAGIC_PROMPTS.length} items.`);
}
