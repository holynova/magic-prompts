import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function buildLlmsTxt(data) {
  const { categories, prompts, practiceCategories, practices } = data;
  const lines = [
    "# 神奇提示词 · Magic Prompts + @poteto Field Manual",
    "",
    `> Curated bilingual workbench of ${prompts.length} high-leverage AI prompts and @poteto engineering field notes, plus ${practices.length} standalone best practices.`,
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
        const heading = b.labelZh && b.labelEn ? `${b.labelZh} (${b.labelEn})` : b.labelZh || b.labelEn;
        if (b.contentEn) {
          lines.push("", `#### ${heading}`, "```text", b.contentEn, "```");
          if (b.contentZh) lines.push("", `> 中文对照：${b.contentZh}`);
        } else if (b.contentZh) {
          lines.push("", `#### ${heading}`, "```text", b.contentZh, "```");
        }
      }
    } else {
      if (p.promptZh) lines.push("", "```text", p.promptZh, "```");
      if (p.promptEn) lines.push("", "```text", p.promptEn, "```");
    }

    if (p.why) lines.push("", `- Note: ${p.why}`);
    lines.push("");
  }

  lines.push("## 最佳实践 · Best practices", "", "https://tools.xiaosang.cc/magic-prompts/?section=practices", "");
  const labels = new Map(practiceCategories.map(c => [c.id, c.label]));
  for (const p of practices) {
    lines.push(
      `### ${p.title}`,
      `- ID: \`${p.id}\` | Category: ${labels.get(p.category)} | Source: ${p.author} | Date: ${p.date}`,
      `- URL: https://tools.xiaosang.cc/magic-prompts/?id=${p.id}`,
      `- Reference: ${p.url} · ${p.sourceDetail}`,
      `- 适用场景　${p.scenario}`,
      `- 节目实例　${p.example}`,
      "", "#### 操作步骤（整理）", "",
      ...p.steps.map((step, i) => `${i + 1}. ${step}`),
      "", `**如何判断有效**　${p.check}`, ""
    );
  }

  return lines.join("\n");
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "prompts-data.js"), "utf8"), ctx);
  const content = buildLlmsTxt({
    categories: ctx.window.PROMPT_CATEGORIES,
    prompts: ctx.window.MAGIC_PROMPTS,
    practiceCategories: ctx.window.PRACTICE_CATEGORIES,
    practices: ctx.window.BEST_PRACTICES,
  });
  fs.writeFileSync(path.join(root, "llms.txt"), content, "utf8");
  console.log(`Generated llms.txt for ${ctx.window.MAGIC_PROMPTS.length + ctx.window.BEST_PRACTICES.length} items.`);
}
