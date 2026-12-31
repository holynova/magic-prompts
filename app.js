// Magic Prompts + @poteto Field Manual Workbench (v1.3.2)
// Unified static workbench: curated prompts, engineering notes and podcast practices, 3-pane desktop /
// bottom-sheet mobile layout, dark/light themes, local favorites, deep links (?id= & #item-),
// multi-block copy, diagram lightbox, and Canvas QR share cards.
(function () {
  const APP_VERSION = "1.3.2";
  const REPO_URL = "https://github.com/holynova/magic-prompts";
  const DEMO_URL = "https://tools.xiaosang.cc/magic-prompts/";
  const FAV_KEY = "magic_prompts_favs_v1";
  const LEGACY_POTETO_FAV_KEY = "poteto_handbook_favs_v1";

  const PROMPTS = window.MAGIC_PROMPTS || [];
  const CATEGORIES = window.PROMPT_CATEGORIES || [];
  const PRACTICES = window.BEST_PRACTICES || [];
  const PRACTICE_CATEGORIES = window.PRACTICE_CATEGORIES || [];
  const ENTRIES = [...PROMPTS, ...PRACTICES];
  const entriesFor = (section) => section === "practices" ? PRACTICES : PROMPTS;
  const sectionFor = (item) => item?.kind === "practice" ? "practices" : "prompts";
  const SOURCES = window.PROMPT_SOURCES || [
    { id: "all", label: "全部" },
    { id: "bookmark", label: "收藏" },
    { id: "following", label: "关注" },
    { id: "last30days", label: "全网" },
    { id: "poteto", label: "@poteto" },
  ];

  const CAT_LABELS = Object.fromEntries([...CATEGORIES, ...PRACTICE_CATEGORIES].map((c) => [c.id, c.label]));

  const SEARCH_SVG =
    '<svg class="wb-search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>';

  const GITHUB_SVG =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>';

  const SHARE_SVG =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>';

  const STAR_SVG =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';

  const THEME_ICONS_HTML = `
    <span class="wb-theme-icon sun" aria-hidden="true">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
    </span>
    <span class="wb-theme-icon moon" aria-hidden="true">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
    </span>
  `;

  const CHECK_SVG =
    '<svg class="wb-check-svg" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path class="wb-check-path" d="M3.2 8.4L6.4 11.6L12.8 4.8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function findPromptByIdOrAlias(rawId) {
    if (!rawId) return null;
    return ENTRIES.find((p) => p.id === rawId || (p.aliases || []).includes(rawId)) || null;
  }

  function loadFavs() {
    const out = new Set();
    try {
      const saved = JSON.parse(localStorage.getItem(FAV_KEY) || "[]");
      if (Array.isArray(saved)) saved.forEach((id) => out.add(id));
      const legacy = JSON.parse(localStorage.getItem(LEGACY_POTETO_FAV_KEY) || "[]");
      if (Array.isArray(legacy)) {
        legacy.forEach((id) => {
          const match = findPromptByIdOrAlias(id);
          if (match) out.add(match.id);
        });
      }
    } catch (_) {}
    return out;
  }

  function saveFavs(set) {
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify([...set]));
    } catch (_) {}
  }

  function initTheme() {
    const param = new URLSearchParams(window.location.search).get("theme");
    if (param === "light" || param === "dark") return param;
    try {
      const saved = localStorage.getItem("magic-prompts-theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {}
    return "light";
  }

  function resolveInitialId() {
    const idParam = new URLSearchParams(window.location.search).get("id");
    const byQuery = findPromptByIdOrAlias(idParam);
    if (byQuery) return { id: byQuery.id, deepLinked: true };

    const hash = window.location.hash || "";
    if (hash.startsWith("#item-")) {
      const byHash = findPromptByIdOrAlias(hash.slice("#item-".length));
      if (byHash) return { id: byHash.id, deepLinked: true };
    }
    const section = new URLSearchParams(location.search).get("section");
    return { id: entriesFor(section)[0]?.id, deepLinked: false };
  }

  const episodeQuery = () => new URLSearchParams(location.search).get("episode") === "016" ? "#016" : "";
  const initialSelection = resolveInitialId();

  const state = {
    theme: initTheme(),
    section: sectionFor(findPromptByIdOrAlias(initialSelection.id)),
    query: initialSelection.deepLinked ? "" : episodeQuery(),
    category: "all",
    source: "all",
    onlyOneLiner: false,
    onlyFavs: false,
    favs: loadFavs(),
    blockLang: {},
    selectedId: initialSelection.id,
    drawerOpen: initialSelection.deepLinked && window.matchMedia("(max-width: 900px)").matches,
    shareOpen: false,
  };

  let lastSelectedId = null;
  let lastCount = null;
  let selectionDir = 0;
  let toastTimer = null;
  let shareDataUrl = "";
  let qrImageCache = null;
  const scrollTimers = new WeakMap();

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripInlineMarkdown(str) {
    return String(str || "")
      .replace(/`([^`\n]+)`/g, "$1")
      .replace(/\*\*([^*\n]+)\*\*/g, "$1");
  }

  function formatProse(str, q) {
    let out = hl(str, q);
    out = out.replace(/`([^`\n]+)`/g, "<code>$1</code>");
    out = out.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>");
    return out;
  }

  function hl(text, q) {
    const safe = esc(text);
    const trimmed = (q || "").trim();
    if (!trimmed) return safe;
    const tokens = trimmed
      .split(/\s+/)
      .filter(Boolean)
      .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    if (!tokens.length) return safe;
    try {
      return safe.replace(new RegExp(`(${tokens.join("|")})`, "gi"), '<mark class="hl">$1</mark>');
    } catch (_) {
      return safe;
    }
  }

  function matchesSource(p, source) {
    if (!source || source === "all") return true;
    if (source === "poteto") return p.source === "poteto" || Boolean(p.inPotetoHandbook);
    return p.source === source;
  }

  function filterPrompts(opts = state) {
    const q = (opts.query || "").trim().toLowerCase();
    const favSet = opts.favs instanceof Set ? opts.favs : state.favs;
    return entriesFor(opts.section ?? state.section).filter((p) => {
      if (opts.category && opts.category !== "all" && p.category !== opts.category) return false;
      if (!matchesSource(p, opts.source)) return false;
      if (opts.onlyOneLiner && !p.isOneLiner) return false;
      if (opts.onlyFavs && !favSet.has(p.id)) return false;
      if (!q) return true;
      const hay = [
        p.title,
        p.titleEn || "",
        p.scenario,
        p.summaryZh || "",
        p.summaryEn || "",
        p.promptZh,
        p.promptEn,
        p.author,
        p.sourceDetail || "",
        p.kind === "practice" ? "最佳实践 实践整理" : p.adapted ? "整理改写" : "",
        p.example, p.check, ...(p.steps || []),
        p.why || "",
        p.originalTextEn || "",
        p.translatedTextZh || "",
        CAT_LABELS[p.category] || "",
        (p.tags || []).join(" "),
        (p.blocks || []).map((b) => `${b.labelZh || ""} ${b.labelEn || ""} ${b.contentEn || ""} ${b.contentZh || ""}`).join(" "),
      ]
        .join("\n")
        .toLowerCase();
      return q.split(/\s+/).every((t) => hay.includes(t));
    });
  }

  function applyTheme(next, instant = true) {
    state.theme = next === "dark" ? "dark" : "light";
    const root = document.documentElement;
    if (instant) {
      root.classList.add("theme-switching");
      root.setAttribute("data-theme", state.theme);
      void root.offsetHeight;
      root.classList.remove("theme-switching");
      try {
        localStorage.setItem("magic-prompts-theme", state.theme);
      } catch (_) {}
    } else {
      root.setAttribute("data-theme", state.theme);
    }
    document
      .getElementById("theme-color-meta")
      ?.setAttribute("content", state.theme === "dark" ? "#0B0C0E" : "#FAF9F6");
    const label = state.theme === "light" ? "切换暗色模式" : "切换亮色模式";
    document.querySelectorAll('[data-action="toggle-theme"]').forEach((btn) => {
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    });
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 1500);
  }

  async function copyText(text, label) {
    if (!text) return false;
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch (_) {}
    if (!ok) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch (_) {}
      document.body.removeChild(ta);
    }
    toast(ok ? `已复制${label ? " " + label : ""}` : "复制失败");
    return ok;
  }

  function flashButton(btn) {
    if (!btn) return;
    clearTimeout(btn._resetTimer);
    if (!btn.dataset.origHtml) btn.dataset.origHtml = btn.innerHTML;
    btn.classList.add("copied");
    btn.innerHTML = `${CHECK_SVG}<span>已复制</span>`;
    btn._resetTimer = setTimeout(() => {
      btn.classList.remove("copied");
      btn.innerHTML = btn.dataset.origHtml;
    }, 1150);
  }

  function flashPromptBlock(el) {
    if (!el) return;
    el.classList.remove("flash-copied");
    void el.offsetWidth;
    el.classList.add("flash-copied");
    clearTimeout(el._flashTimer);
    el._flashTimer = setTimeout(() => el.classList.remove("flash-copied"), 480);
  }

  function updateCountTick(el, nextValue) {
    if (!el) return;
    const str = String(nextValue);
    if (el.textContent !== str) {
      el.textContent = str;
      if (lastCount !== null) {
        el.classList.remove("tick");
        void el.offsetWidth;
        el.classList.add("tick");
      }
    }
  }

  function syncSegIndicator(id) {
    const seg = document.getElementById(id);
    if (!seg) return;
    const thumb = seg.querySelector(".wb-seg-thumb");
    const active = seg.querySelector(".wb-seg-btn.active");
    if (!thumb || !active) return;
    thumb.style.width = `${active.offsetWidth}px`;
    thumb.style.transform = `translateX(${active.offsetLeft}px)`;
    thumb.classList.add("ready");
  }

  function syncNavIndicator() {
    const nav = document.getElementById("wb-cats");
    const ind = document.getElementById("wb-nav-ind");
    if (!nav || !ind) return;
    const active = nav.querySelector(".wb-nav-item.active");
    if (!active) {
      ind.classList.remove("ready");
      return;
    }
    ind.style.height = `${active.offsetHeight}px`;
    ind.style.transform = `translateY(${active.offsetTop}px)`;
    ind.classList.add("ready");
  }

  function syncListIndicator() {
    const list = document.getElementById("wb-list");
    const ind = document.getElementById("wb-list-ind");
    if (!list || !ind) return;
    const active = list.querySelector(".wb-item.active");
    if (!active) {
      ind.classList.remove("ready");
      return;
    }
    const pad = 10;
    ind.style.height = `${Math.max(16, active.offsetHeight - pad * 2)}px`;
    ind.style.transform = `translateY(${active.offsetTop + pad}px)`;
    ind.classList.add("ready");
  }

  function focusSearch() {
    const isMobile = window.matchMedia("(max-width: 900px)").matches;
    const el = document.getElementById(isMobile ? "search-mobile" : "search-desktop");
    el?.focus();
  }

  function resetFilters() {
    Object.assign(state, { query: "", source: "all", category: "all", onlyOneLiner: false, onlyFavs: false });
  }

  function switchSection(section) {
    resetFilters();
    state.section = section;
    state.selectedId = entriesFor(section)[0]?.id;
    state.drawerOpen = false;
    document.getElementById("wb-list").scrollTop = 0;
    document.getElementById("wb-m-cats").scrollLeft = 0;
    window.scrollTo(0, 0);
  }

  function syncUrlId(id, push = false) {
    try {
      const url = new URL(window.location.href);
      if (id) url.searchParams.set("id", id);
      else url.searchParams.delete("id");
      if (state.section === "practices") url.searchParams.set("section", "practices");
      else url.searchParams.delete("section");
      url.searchParams.delete("episode");
      url.hash = "";
      if (push) history.pushState(null, "", url);
      else history.replaceState(null, "", url);
    } catch (_) {}
  }

  // =========================================================================
  // Canvas Share Card Generator (offline QR + dark/light card PNG)
  // =========================================================================
  function loadQrImage() {
    if (qrImageCache) return Promise.resolve(qrImageCache);
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        qrImageCache = img;
        resolve(img);
      };
      img.onerror = () => resolve(null);
      img.src = "./assets/qr.png";
    });
  }

  function wrapLines(ctx, text, maxWidth, maxLines) {
    const paragraphs = String(text || "").split("\n");
    const lines = [];
    for (const para of paragraphs) {
      let line = "";
      for (const ch of para) {
        const test = line + ch;
        if (ctx.measureText(test).width > maxWidth && line) {
          lines.push(line);
          line = ch;
          if (lines.length >= maxLines) break;
        } else {
          line = test;
        }
      }
      if (lines.length >= maxLines) break;
      if (line) lines.push(line);
    }
    if (lines.length === maxLines && paragraphs.join("").length > lines.join("").length) {
      lines[maxLines - 1] = lines[maxLines - 1].slice(0, -1) + "…";
    }
    return lines;
  }

  async function renderShareCard(prompt) {
    if (!prompt) return;
    const isLight = state.theme === "light";
    const qrImg = await loadQrImage();

    const W = 900;
    const pad = 56;
    const innerW = W - pad * 2;

    const mainZh = stripInlineMarkdown(
      prompt.summaryZh ? prompt.summaryZh : prompt.promptZh || prompt.blocks?.[0]?.contentZh || ""
    );
    const mainEn = prompt.blocks?.[0]?.contentEn || prompt.promptEn || "";

    const measureCanvas = document.createElement("canvas");
    const mctx = measureCanvas.getContext("2d");
    mctx.font = '600 32px -apple-system, "PingFang SC", sans-serif';
    const titleLines = wrapLines(mctx, prompt.title, innerW, 2);

    mctx.font = '400 26px -apple-system, "PingFang SC", sans-serif';
    const zhLines = prompt.steps
      ? prompt.steps.flatMap((step, i) => wrapLines(mctx, `${i + 1}. ${step}`, innerW - 52, 5))
      : wrapLines(mctx, mainZh, innerW - 52, 8);

    let enLines = [];
    if (mainEn) {
      mctx.font = '400 20px ui-monospace, SFMono-Regular, Menlo, monospace';
      enLines = wrapLines(mctx, mainEn, innerW - 52, 4);
    }

    const titleH = titleLines.length * 44;
    const zhBoxH = zhLines.length * 40 + 48;
    const enBoxH = enLines.length ? enLines.length * 30 + 36 : 0;
    const footerH = 112;
    const H = pad + 44 + titleH + 22 + zhBoxH + (enBoxH ? 16 + enBoxH : 0) + 34 + footerH + pad;

    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = isLight ? "#FAF9F6" : "#0B0C0E";
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = isLight ? "rgba(23,22,20,0.08)" : "rgba(255,255,255,0.08)";
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, W - 2, H - 2);

    let y = pad;

    ctx.fillStyle = isLight ? "#16804B" : "#34C77B";
    ctx.beginPath();
    ctx.arc(pad + 7, y + 12, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '600 22px -apple-system, "PingFang SC", sans-serif';
    ctx.fillStyle = isLight ? "#171614" : "#F2F2F4";
    ctx.fillText(prompt.steps ? "神奇提示词 · 最佳实践" : "神奇提示词", pad + 24, y + 20);

    const catText = CAT_LABELS[prompt.category] || "";
    ctx.font = '500 18px -apple-system, "PingFang SC", sans-serif';
    const catW = ctx.measureText(catText).width + 24;
    ctx.fillStyle = isLight ? "rgba(22,128,75,0.10)" : "rgba(52,199,123,0.14)";
    ctx.beginPath();
    ctx.roundRect(W - pad - catW, y - 4, catW, 32, 16);
    ctx.fill();
    ctx.fillStyle = isLight ? "#147243" : "#4CD98F";
    ctx.fillText(catText, W - pad - catW + 12, y + 18);

    y += 56;

    ctx.font = '700 32px -apple-system, "PingFang SC", sans-serif';
    ctx.fillStyle = isLight ? "#171614" : "#F2F2F4";
    for (const line of titleLines) {
      ctx.fillText(line, pad, y + 28);
      y += 44;
    }

    y += 16;

    ctx.fillStyle = isLight ? "#FFFFFF" : "#121316";
    ctx.strokeStyle = isLight ? "rgba(23,22,20,0.12)" : "rgba(255,255,255,0.12)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(pad, y, innerW, zhBoxH, 16);
    ctx.fill();
    ctx.stroke();

    ctx.font = '400 26px -apple-system, "PingFang SC", sans-serif';
    ctx.fillStyle = isLight ? "#171614" : "#F2F2F4";
    let ty = y + 48;
    for (const line of zhLines) {
      ctx.fillText(line, pad + 26, ty);
      ty += 40;
    }
    y += zhBoxH;

    if (enLines.length) {
      y += 16;
      ctx.fillStyle = isLight ? "#F5F2EC" : "#0E0F12";
      ctx.strokeStyle = isLight ? "rgba(23,22,20,0.08)" : "rgba(255,255,255,0.08)";
      ctx.beginPath();
      ctx.roundRect(pad, y, innerW, enBoxH, 14);
      ctx.fill();
      ctx.stroke();

      ctx.font = '400 20px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillStyle = isLight ? "#4D4944" : "#AEB2BC";
      let ey = y + 36;
      for (const line of enLines) {
        ctx.fillText(line, pad + 26, ey);
        ey += 30;
      }
      y += enBoxH;
    }

    y += 32;

    ctx.strokeStyle = isLight ? "rgba(23,22,20,0.08)" : "rgba(255,255,255,0.08)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad, y);
    ctx.lineTo(W - pad, y);
    ctx.stroke();

    y += 24;

    ctx.font = '500 20px -apple-system, "PingFang SC", sans-serif';
    ctx.fillStyle = isLight ? "#4D4944" : "#AEB2BC";
    ctx.fillText(`${prompt.author} · ${prompt.date}`, pad, y + 34);

    ctx.font = '400 18px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = isLight ? "#147243" : "#4CD98F";
    ctx.fillText("tools.xiaosang.cc/magic-prompts", pad, y + 68);

    const qrSize = 86;
    if (qrImg) {
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.roundRect(W - pad - qrSize - 6, y - 2, qrSize + 12, qrSize + 12, 10);
      ctx.fill();
      ctx.drawImage(qrImg, W - pad - qrSize, y + 4, qrSize, qrSize);
    }

    shareDataUrl = canvas.toDataURL("image/png");
    const preview = document.getElementById("wb-share-img");
    if (preview) preview.src = shareDataUrl;
  }

  function openShareModal() {
    const items = filterPrompts(state);
    const p = items.find((item) => item.id === state.selectedId) || items[0];
    if (!p) return;
    state.shareOpen = true;
    const modal = document.getElementById("wb-share-modal");
    if (modal) {
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    }
    renderShareCard(p);
  }

  function closeShareModal() {
    state.shareOpen = false;
    const modal = document.getElementById("wb-share-modal");
    if (modal) {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }
  }

  function openLightbox(src) {
    const dlg = document.getElementById("img-dialog");
    const slot = document.getElementById("img-dialog-slot");
    if (!dlg || !slot) return;
    slot.innerHTML = "";
    const img = document.createElement("img");
    img.src = src;
    img.alt = "原帖配图";
    slot.append(img);
    if (!dlg.open) dlg.showModal();
  }

  function mountShell() {
    const sectionsHtml = `
      <nav class="wb-sections" aria-label="内容板块">
        <button type="button" data-action="section" data-value="prompts">提示词 <span>${PROMPTS.length}</span></button>
        <button type="button" data-action="section" data-value="practices">最佳实践 <span>${PRACTICES.length}</span></button>
      </nav>`;
    const segButtonsHtml = SOURCES.map(
      (s) => `<button type="button" class="wb-seg-btn" data-action="source" data-value="${s.id}">${esc(s.label)}</button>`
    ).join("");

    document.getElementById("app").innerHTML = `
      <div class="wb-shell">
        <header class="wb-mobile-bar">
          <div class="wb-brand">
            <div class="wb-brand-left">
              <img class="wb-logo" src="./favicon.svg" alt="" width="18" height="18" />
              <h1 class="wb-title">神奇提示词</h1>
            </div>
            <div class="wb-brand-right">
              <span class="wb-total" id="wb-m-total"></span>
              <a class="wb-icon-btn" href="${REPO_URL}" target="_blank" rel="noopener noreferrer" aria-label="GitHub 仓库" title="GitHub">${GITHUB_SVG}</a>
              <button type="button" class="wb-icon-btn" data-action="toggle-theme">${THEME_ICONS_HTML}</button>
            </div>
          </div>
          ${sectionsHtml}
          <div class="wb-search-wrap" id="wb-m-search-wrap">
            ${SEARCH_SVG}
            <input id="search-mobile" class="wb-search" type="search" placeholder="搜索" aria-label="搜索提示词" autocomplete="off" />
            <button type="button" class="wb-clear" data-action="clear-search" aria-label="清除">×</button>
          </div>
          <div class="wb-seg" id="wb-m-sources" role="tablist" aria-label="来源">
            <span class="wb-seg-thumb" aria-hidden="true"></span>
            ${segButtonsHtml}
          </div>
          <div class="wb-mchips no-scrollbar" id="wb-m-cats" role="tablist" aria-label="分类"></div>
        </header>

        <aside class="wb-rail quiet-scroll" aria-label="导航与筛选">
          <div class="wb-brand">
            <div class="wb-brand-left">
              <img class="wb-logo" src="./favicon.svg" alt="" width="18" height="18" />
              <h1 class="wb-title">神奇提示词</h1>
            </div>
            <div class="wb-brand-right">
              <span class="wb-total" id="wb-total"></span>
              <button type="button" class="wb-icon-btn" data-action="toggle-theme">${THEME_ICONS_HTML}</button>
            </div>
          </div>

          ${sectionsHtml}
          <div class="wb-search-wrap" id="wb-d-search-wrap">
            ${SEARCH_SVG}
            <input id="search-desktop" class="wb-search" type="search" placeholder="搜索" aria-label="搜索提示词" autocomplete="off" />
            <kbd class="wb-kbd" aria-hidden="true">⌘K</kbd>
            <button type="button" class="wb-clear" data-action="clear-search" aria-label="清除">×</button>
          </div>

          <div class="wb-seg" id="wb-sources" role="tablist" aria-label="来源">
            <span class="wb-seg-thumb" aria-hidden="true"></span>
            ${segButtonsHtml}
          </div>

          <div class="wb-divider"></div>

          <nav class="wb-nav" id="wb-cats" aria-label="分类">
            <span class="wb-nav-indicator" id="wb-nav-ind" aria-hidden="true"></span>
            <div id="wb-cats-items"></div>
          </nav>

          <div class="wb-divider"></div>

          <div class="wb-toggle-group">
            <button type="button" class="wb-nav-item" id="wb-one" data-action="toggle-one">
              <span>一句话</span>
              <span class="wb-count" id="wb-one-count"></span>
            </button>
            <button type="button" class="wb-nav-item" id="wb-fav" data-action="toggle-fav-filter">
              <span>收藏</span>
              <span class="wb-count" id="wb-fav-count"></span>
            </button>
          </div>

          <footer class="wb-rail-foot">
            <div class="wb-foot-links">
              <a class="wb-gh-link" href="${REPO_URL}" target="_blank" rel="noopener noreferrer">${GITHUB_SVG}<span>GitHub</span></a>
              <a class="wb-gh-link" href="./llms.txt">llms.txt</a>
            </div>
            <span class="mono" data-app-version>v${APP_VERSION}</span>
          </footer>
        </aside>

        <section class="wb-list-pane" aria-label="内容列表">
          <div class="wb-list quiet-scroll" id="wb-list">
            <span class="wb-list-indicator" id="wb-list-ind" aria-hidden="true"></span>
            <div id="wb-list-items"></div>
          </div>
          <footer class="wb-mobile-foot">
            <div class="wb-foot-links">
              <a class="wb-gh-link" href="${REPO_URL}" target="_blank" rel="noopener noreferrer">${GITHUB_SVG}<span>GitHub</span></a>
              <a class="wb-gh-link" href="./llms.txt">llms.txt</a>
            </div>
            <span class="mono">v${APP_VERSION}</span>
          </footer>
        </section>

        <main class="wb-detail quiet-scroll" id="wb-detail" aria-label="内容详情"></main>

        <div class="wb-drawer" id="wb-drawer" aria-hidden="true">
          <div class="wb-drawer-backdrop" id="wb-backdrop" data-action="close-drawer"></div>
          <div class="wb-sheet quiet-scroll" id="wb-sheet">
            <div class="wb-sheet-grabber" id="wb-grabber" aria-hidden="true">
              <div class="wb-sheet-handle"></div>
            </div>
            <div class="wb-sheet-head">
              <button type="button" class="wb-close-icon" data-action="close-drawer" aria-label="关闭">×</button>
            </div>
            <div id="wb-drawer-body"></div>
          </div>
        </div>

        <div class="wb-modal" id="wb-share-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-label="分享卡片">
          <div class="wb-modal-backdrop" data-action="close-share"></div>
          <div class="wb-modal-card">
            <div class="wb-modal-top">
              <span class="wb-modal-title">分享卡片</span>
              <button type="button" class="wb-close-icon" data-action="close-share" aria-label="关闭">×</button>
            </div>
            <img id="wb-share-img" class="wb-share-preview" alt="分享卡片预览" />
            <div class="wb-modal-actions">
              <button type="button" class="wb-btn-primary" data-action="download-share">保存图片</button>
              <button type="button" class="wb-btn-ghost" data-action="copy-share-link">复制链接</button>
            </div>
          </div>
        </div>

        <dialog id="img-dialog" closedby="any" aria-label="原帖配图预览">
          <div class="wb-lightbox">
            <button type="button" class="wb-close-icon" id="img-close-btn" aria-label="关闭预览">×</button>
            <div id="img-dialog-slot"></div>
          </div>
        </dialog>
      </div>
    `;

    const imgDialog = document.getElementById("img-dialog");
    const imgSlot = document.getElementById("img-dialog-slot");
    document.getElementById("img-close-btn").addEventListener("click", () => imgDialog.close());
    imgDialog.addEventListener("close", () => {
      imgDialog.returnValue = "";
      imgSlot.innerHTML = "";
    });
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let downOut = false;
      const outside = (e) => {
        const r = imgDialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      imgDialog.addEventListener("pointerdown", (e) => {
        downOut = outside(e);
      });
      imgDialog.addEventListener("pointerup", (e) => {
        if (downOut && outside(e)) imgDialog.close();
      });
    }

    document.querySelectorAll(".quiet-scroll").forEach((el) => {
      el.addEventListener(
        "scroll",
        () => {
          el.classList.add("is-scrolling");
          clearTimeout(scrollTimers.get(el));
          scrollTimers.set(el, setTimeout(() => el.classList.remove("is-scrolling"), 700));
        },
        { passive: true }
      );
    });

    wireSheetGesture();
  }

  function rubberband(offset, dim, c = 0.55) {
    return (offset * dim * c) / (dim + c * Math.abs(offset));
  }

  function wireSheetGesture() {
    const drawer = document.getElementById("wb-drawer");
    const sheet = document.getElementById("wb-sheet");
    const backdrop = document.getElementById("wb-backdrop");
    if (!drawer || !sheet || !backdrop) return;

    let dragging = false;
    let startY = 0;
    let currentY = 0;
    let history = [];

    function onStart(clientY, target) {
      if (!state.drawerOpen) return false;
      const onGrabber = Boolean(target.closest("#wb-grabber"));
      if (!onGrabber && sheet.scrollTop > 0) return false;
      dragging = true;
      startY = clientY;
      currentY = 0;
      history = [{ y: clientY, t: performance.now() }];
      drawer.classList.add("dragging");
      return true;
    }

    function onMove(clientY) {
      if (!dragging) return;
      const dy = clientY - startY;
      const h = sheet.offsetHeight || 500;
      const applied = dy < 0 ? -rubberband(-dy, h, 0.25) : dy;
      currentY = applied;
      sheet.style.transform = `translateY(${applied}px)`;
      const progress = Math.max(0, Math.min(1, applied / h));
      backdrop.style.opacity = String(1 - progress * 0.85);

      const now = performance.now();
      history.push({ y: clientY, t: now });
      if (history.length > 5) history.shift();
    }

    function onEnd() {
      if (!dragging) return;
      dragging = false;
      drawer.classList.remove("dragging");

      let velocity = 0;
      if (history.length >= 2) {
        const first = history[0];
        const last = history[history.length - 1];
        const dt = last.t - first.t;
        if (dt > 0) velocity = (last.y - first.y) / dt;
      }

      const h = sheet.offsetHeight || 500;
      const projected = currentY + velocity * 140;
      const shouldClose = projected > Math.min(140, h * 0.28) || velocity > 0.65;

      sheet.style.transform = "";
      backdrop.style.opacity = "";

      if (shouldClose) {
        state.drawerOpen = false;
        syncDrawer();
      }
    }

    sheet.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      if (e.target.closest("button, a, input, .wb-prompt-text, .wb-block-pre")) return;
      if (onStart(e.clientY, e.target)) {
        try {
          sheet.setPointerCapture(e.pointerId);
        } catch (_) {}
      }
    });

    sheet.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      onMove(e.clientY);
    });

    sheet.addEventListener("pointerup", onEnd);
    sheet.addEventListener("pointercancel", onEnd);
  }

  function syncDrawer() {
    const drawer = document.getElementById("wb-drawer");
    if (!drawer) return;
    drawer.classList.toggle("open", state.drawerOpen);
    drawer.setAttribute("aria-hidden", state.drawerOpen ? "false" : "true");
    document.body.style.overflow = state.drawerOpen && window.matchMedia("(max-width: 900px)").matches ? "hidden" : "";
  }

  function resolveBlockLang(p, b, idx) {
    const key = `${p.id}_${idx}`;
    const hasBoth = Boolean(b.contentZh && b.contentEn);
    const defaultLang = p.inPotetoHandbook ? "en" : "zh";
    if (!hasBoth) return b.contentZh ? "zh" : "en";
    return state.blockLang[key] || defaultLang;
  }

  function renderBlocksHtml(p) {
    const blocks = p.blocks || [];
    if (!blocks.length) return "";
    const isPromptGroup = !p.inPotetoHandbook;
    return `
      <div class="wb-blocks${isPromptGroup ? " is-prompt-group" : ""}">
        ${blocks
          .map((b, idx) => {
            const key = `${p.id}_${idx}`;
            const hasBoth = Boolean(b.contentZh && b.contentEn);
            const curLang = resolveBlockLang(p, b, idx);
            const txt = curLang === "zh" ? b.contentZh || b.contentEn : b.contentEn || b.contentZh;
            return `
              <div class="wb-block${isPromptGroup ? " is-prompt" : ""}${curLang === "en" ? " is-en" : " is-zh"}" data-block-key="${esc(key)}">
                <div class="wb-block-head">
                  <span class="wb-block-title">${esc(b.labelZh || b.labelEn)}</span>
                  <div class="wb-block-acts">
                    ${
                      hasBoth
                        ? `<button type="button" class="wb-mini-btn" data-toggle-blang="${esc(key)}" data-prompt-id="${esc(p.id)}" data-idx="${idx}">${curLang === "en" ? "中文" : "EN"}</button>`
                        : ""
                    }
                    <button type="button" class="wb-mini-btn" data-copy-block="${esc(p.id)}" data-idx="${idx}">复制</button>
                  </div>
                </div>
                <div class="wb-block-pre pre${isPromptGroup && curLang === "en" ? " mono" : ""}" lang="${curLang}">${hl(txt, state.query)}</div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function renderDetail(p, animateClass) {
    if (!p) {
      return `<div class="wb-empty"><span>${state.onlyFavs && state.favs.size === 0 ? "暂无收藏" : "无匹配结果"}</span><button type="button" class="wb-btn-ghost" data-action="reset">重置筛选</button></div>`;
    }
    const isFav = state.favs.has(p.id);
    const hasEn = Boolean(p.promptEn);
    const hasBlocks = Boolean(p.blocks?.length);
    const practice = p.kind === "practice";
    const isHandbookNote = Boolean(p.summaryZh);
    const starSvg = isFav
      ? STAR_SVG.replace('fill="none"', 'fill="currentColor"')
      : STAR_SVG;

    const metaRow = `
      <div class="wb-meta-bar">
        <div class="wb-meta">
          <span>${esc(CAT_LABELS[p.category] || p.category)}</span>
          <span>·</span>
          <a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.author)} · ${esc(p.date)} ↗</a>
          ${p.adapted ? `<span>${esc(p.sourceDetail)} · ${practice ? "实践整理" : "整理改写"}</span>` : ""}
        </div>
        <div class="wb-meta-tools">
          <button type="button" class="wb-icon-btn" data-action="toggle-fav" data-id="${esc(p.id)}" aria-pressed="${isFav}" aria-label="${isFav ? "取消收藏" : "收藏"}">${starSvg}</button>
          <button type="button" class="wb-icon-btn" data-action="open-share" aria-label="生成分享卡片">${SHARE_SVG}</button>
        </div>
      </div>
    `;

    // Classic Magic Prompts card (or merged bm-poteto-delusional)
    const showClassic =
      !practice &&
      (!isHandbookNote || p.id === "bm-poteto-delusional") &&
      (!hasBlocks || p.id === "bm-poteto-delusional");
    const classicHtml = showClassic
      ? `
          <div class="wb-prompt-stack">
            <div class="wb-prompt-text pre" lang="zh">${hl(p.promptZh, state.query)}</div>
            ${
              hasEn
                ? `<div class="wb-prompt-text en mono pre" lang="en">${hl(p.promptEn, state.query)}</div>`
                : ""
            }
          </div>
          <div class="wb-actions">
            <button type="button" class="wb-btn-primary" data-copy-id="${esc(p.id)}" data-lang="zh">${hasEn ? "复制中文" : "复制"}</button>
            ${hasEn ? `<button type="button" class="wb-btn-ghost" data-copy-id="${esc(p.id)}" data-lang="en">复制 EN</button>` : ""}
            <button type="button" class="wb-btn-ghost" data-action="open-share">${SHARE_SVG}<span>分享</span></button>
          </div>
          ${p.why ? `<p class="wb-why">${hl(p.why, state.query)}</p>` : ""}
        `
      : "";

    const handbookProseHtml = isHandbookNote
      ? `
        ${p.titleEn ? `<p class="wb-detail-subtitle">${esc(p.titleEn)}</p>` : ""}
        ${p.id !== "bm-poteto-delusional" ? `<p class="wb-prose">${formatProse(p.summaryZh, state.query)}</p>` : ""}
      `
      : "";

    const blocksHtml = renderBlocksHtml(p);
    const blockWhyHtml =
      !practice && !showClassic && p.why ? `<p class="wb-why wb-blocks-why">${hl(p.why, state.query)}</p>` : "";

    const mediaHtml = p.images?.length
      ? `<div class="wb-media-grid">
          ${p.images
            .map(
              (src, idx) => `
              <button type="button" class="wb-media-thumb" data-zoom="${esc(src)}" aria-label="放大查看配图 ${idx + 1}">
                <img src="${esc(src)}" alt="${esc(p.title)} 配图 ${idx + 1}" loading="lazy" decoding="async" />
              </button>
            `
            )
            .join("")}
        </div>`
      : "";

    const practiceHtml = practice ? `
      <section class="wb-practice">
        <p class="wb-prose">${hl(p.scenario, state.query)}</p>
        <h3>节目里的例子</h3>
        <p>${hl(p.example, state.query)}</p>
        <h3>怎么做</h3>
        <ol>${p.steps.map(step => `<li>${hl(step, state.query)}</li>`).join("")}</ol>
        <h3>如何判断有效</h3>
        <p>${hl(p.check, state.query)}</p>
      </section>` : "";

    const links = p.id.startsWith("nt-016-") ? [
      { label: practice ? "本期提示词" : "本期最佳实践", url: practice ? "?episode=016" : "?section=practices&episode=016" },
      { label: "定位到原文", url: p.url },
      { label: "Markdown 全文", url: "https://nexttoken.tv/weekly/016/transcript.md" },
    ] : p.externalLinks;
    const refsHtml = links?.length
      ? `<div class="wb-refs">
          ${links
            .map(
              (l) =>
                `<a class="wb-ref-link" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`
            )
            .join("")}
        </div>`
      : "";

    const originalHtml =
      p.originalTextEn || p.translatedTextZh
        ? `<details class="wb-original">
            <summary>原帖全文</summary>
            <div class="wb-original-body">
              ${p.translatedTextZh ? `<div class="wb-original-block">${esc(p.translatedTextZh)}</div>` : ""}
              ${p.originalTextEn ? `<div class="wb-original-block">${esc(p.originalTextEn)}</div>` : ""}
            </div>
          </details>`
        : "";

    return `
      <article class="wb-detail-inner ${animateClass || ""}" data-prompt-id="${esc(p.id)}" data-category="${esc(p.category)}" data-source="${esc(p.source)}">
        ${metaRow}
        <h2 class="wb-detail-title">${hl(p.title, state.query)}</h2>
        ${practiceHtml}
        ${handbookProseHtml}
        ${classicHtml}
        ${blocksHtml}
        ${blockWhyHtml}
        ${mediaHtml}
        ${refsHtml}
        ${originalHtml}
      </article>
    `;
  }

  function render() {
    const practice = state.section === "practices";
    const entries = entriesFor(state.section);
    const categories = practice ? PRACTICE_CATEGORIES : CATEGORIES;
    document.querySelectorAll('[data-action="section"]').forEach(btn => {
      btn.setAttribute("aria-pressed", String(btn.dataset.value === state.section));
    });
    document.getElementById("wb-one").hidden = practice;
    if (state.query !== "#016" && episodeQuery()) syncUrlId(null);
    const items = filterPrompts(state);
    let selected = items.find((p) => p.id === state.selectedId);
    if (!selected && items.length) {
      selected = items[0];
      state.selectedId = selected.id;
    }

    updateCountTick(document.getElementById("wb-total"), items.length);
    updateCountTick(document.getElementById("wb-m-total"), items.length);
    lastCount = items.length;

    for (const id of ["wb-sources", "wb-m-sources"]) {
      const seg = document.getElementById(id);
      if (!seg) continue;
      seg.hidden = practice;
      seg.querySelectorAll(".wb-seg-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-value") === state.source);
      });
    }

    const oneCount = PROMPTS.filter(
      (p) => p.isOneLiner && matchesSource(p, state.source)
    ).length;
    document.getElementById("wb-one-count").textContent = `${oneCount}`;
    document.getElementById("wb-one").classList.toggle("active", state.onlyOneLiner);

    const favCount = entriesFor(state.section).filter((p) => state.favs.has(p.id)).length;
    document.getElementById("wb-fav-count").textContent = `${favCount}`;
    document.getElementById("wb-fav").classList.toggle("active", state.onlyFavs);

    document.getElementById("wb-cats-items").innerHTML = categories.map((c) => {
      const cnt = entries.filter(
        (p) =>
          (c.id === "all" || p.category === c.id) &&
          matchesSource(p, state.source) &&
          (!state.onlyOneLiner || p.isOneLiner) &&
          (!state.onlyFavs || state.favs.has(p.id))
      ).length;
      return `<button type="button" class="wb-nav-item ${state.category === c.id ? "active" : ""}" data-action="category" data-value="${c.id}"><span>${esc(c.label)}</span><span class="wb-count">${cnt}</span></button>`;
    }).join("");

    document.getElementById("wb-m-cats").innerHTML =
      (practice ? "" : `<button type="button" class="wb-mchip ${state.onlyOneLiner ? "active" : ""}" data-action="toggle-one">一句话</button>`) +
      `<button type="button" class="wb-mchip ${state.onlyFavs ? "active" : ""}" data-action="toggle-fav-filter">${favCount > 0 ? `★ ${favCount}` : "★"}</button>` +
      categories.map(
        (c) =>
          `<button type="button" class="wb-mchip ${state.category === c.id ? "active" : ""}" data-action="category" data-value="${c.id}">${esc(c.short)}</button>`
      ).join("");

    document.getElementById("wb-list-items").innerHTML = items.length
      ? items
          .map((p) => {
            const isFav = state.favs.has(p.id);
            return `
            <button type="button" class="wb-item ${selected && selected.id === p.id ? "active" : ""}" data-select-id="${esc(p.id)}">
              <div class="wb-item-head">
                <span class="wb-item-title">${hl(p.title, state.query)}</span>
                <span class="wb-item-star" ${isFav ? "" : "hidden"} aria-hidden="true">★</span>
              </div>
              <span class="wb-item-foot">
                <span class="wb-item-author">${hl(p.author, state.query)}</span>
                <span class="wb-item-date">${esc(p.date)}</span>
              </span>
            </button>
          `;
          })
          .join("")
      : `<div class="wb-empty"><span>${state.onlyFavs && state.favs.size === 0 ? "暂无收藏" : "无匹配结果"}</span><button type="button" class="wb-btn-ghost" data-action="reset">重置</button></div>`;

    const selChanged = selected && selected.id !== lastSelectedId;
    const animClass =
      lastSelectedId === null
        ? ""
        : selChanged
          ? selectionDir > 0
            ? "enter-down"
            : selectionDir < 0
              ? "enter-up"
              : "enter-fade"
          : "";

    document.getElementById("wb-detail").innerHTML = renderDetail(selected, animClass);
    document.getElementById("wb-drawer-body").innerHTML = renderDetail(selected, "");
    if (selChanged) {
      document.getElementById("wb-detail").scrollTop = 0;
      document.getElementById("wb-sheet").scrollTop = 0;
    }
    lastSelectedId = selected ? selected.id : null;
    selectionDir = 0;

    syncDrawer();

    for (const id of ["search-desktop", "search-mobile"]) {
      const el = document.getElementById(id);
      el.placeholder = practice ? "搜索最佳实践" : "搜索提示词与手册";
      el.setAttribute("aria-label", el.placeholder);
      if (el && el.value !== state.query) el.value = state.query;
    }
    for (const wrapId of ["wb-d-search-wrap", "wb-m-search-wrap"]) {
      document.getElementById(wrapId)?.classList.toggle("has-value", Boolean(state.query));
    }
    document.querySelectorAll('[data-action="clear-search"]').forEach((btn) => {
      btn.classList.toggle("visible", Boolean(state.query));
    });

    requestAnimationFrame(() => {
      syncSegIndicator("wb-sources");
      syncSegIndicator("wb-m-sources");
      syncNavIndicator();
      syncListIndicator();
    });
  }

  function updateFavoriteDomInPlace(id, added) {
    saveFavs(state.favs);
    toast(added ? "已收藏" : "已取消收藏");
    if (state.onlyFavs) {
      render();
      return;
    }
    const favCount = entriesFor(state.section).filter((p) => state.favs.has(p.id)).length;
    const favCountEl = document.getElementById("wb-fav-count");
    if (favCountEl) favCountEl.textContent = String(favCount);
    const mobileFavChip = document.querySelector('.wb-mchip[data-action="toggle-fav-filter"]');
    if (mobileFavChip) mobileFavChip.textContent = favCount > 0 ? `★ ${favCount}` : "★";

    const rowStar = document.querySelector(`.wb-item[data-select-id="${CSS.escape(id)}"] .wb-item-star`);
    if (rowStar) rowStar.hidden = !added;

    document.querySelectorAll(`[data-action="toggle-fav"][data-id="${CSS.escape(id)}"]`).forEach((btn) => {
      btn.setAttribute("aria-pressed", String(added));
      btn.setAttribute("aria-label", added ? "取消收藏" : "收藏");
      const poly = btn.querySelector("polygon");
      if (poly) poly.setAttribute("fill", added ? "currentColor" : "none");
    });
  }

  mountShell();
  applyTheme(state.theme, false);
  render();

  window.addEventListener("resize", () => {
    syncSegIndicator("wb-sources");
    syncSegIndicator("wb-m-sources");
    syncNavIndicator();
    syncListIndicator();
  });

  window.addEventListener("popstate", () => {
    const selection = resolveInitialId();
    switchSection(sectionFor(findPromptByIdOrAlias(selection.id)));
    state.selectedId = selection.id;
    if (!selection.deepLinked) state.query = episodeQuery();
    state.drawerOpen = selection.deepLinked && window.matchMedia("(max-width: 900px)").matches;
    render();
  });

  document.getElementById("app").addEventListener("click", (e) => {
    const zoomBtn = e.target.closest("[data-zoom]");
    if (zoomBtn) {
      openLightbox(zoomBtn.dataset.zoom);
      return;
    }

    const toggleBlockBtn = e.target.closest("[data-toggle-blang]");
    if (toggleBlockBtn) {
      const key = toggleBlockBtn.dataset.toggleBlang;
      const p = PROMPTS.find((item) => item.id === toggleBlockBtn.dataset.promptId);
      const idx = Number(toggleBlockBtn.dataset.idx);
      const block = p?.blocks?.[idx];
      if (!block) return;
      const cur = resolveBlockLang(p, block, idx);
      const next = cur === "en" ? "zh" : "en";
      state.blockLang[key] = next;
      const blockEl = toggleBlockBtn.closest(".wb-block");
      const preEl = blockEl?.querySelector(".wb-block-pre");
      if (blockEl) {
        blockEl.classList.toggle("is-en", next === "en");
        blockEl.classList.toggle("is-zh", next === "zh");
      }
      if (preEl) {
        const txt = next === "zh" ? block.contentZh || block.contentEn : block.contentEn || block.contentZh;
        preEl.setAttribute("lang", next);
        if (!p.inPotetoHandbook) preEl.classList.toggle("mono", next === "en");
        preEl.innerHTML = hl(txt, state.query);
      }
      toggleBlockBtn.textContent = next === "en" ? "中文" : "EN";
      return;
    }

    const copyBlockBtn = e.target.closest("button[data-copy-block]");
    if (copyBlockBtn) {
      const p = PROMPTS.find((item) => item.id === copyBlockBtn.dataset.copyBlock);
      const idx = Number(copyBlockBtn.dataset.idx);
      const block = p?.blocks?.[idx];
      if (!block) return;
      const curLang = resolveBlockLang(p, block, idx);
      const payload = curLang === "zh" ? block.contentZh || block.contentEn : block.contentEn || block.contentZh;
      copyText(payload, curLang === "en" ? "EN" : "");
      flashPromptBlock(copyBlockBtn.closest(".wb-block"));
      flashButton(copyBlockBtn);
      return;
    }

    const copyEl = e.target.closest("button[data-copy-id]");
    if (copyEl) {
      const p = PROMPTS.find((item) => item.id === copyEl.getAttribute("data-copy-id"));
      if (!p) return;
      const lang = copyEl.getAttribute("data-lang") || "zh";
      const payload = lang === "en" && p.promptEn ? p.promptEn : p.promptZh;
      copyText(payload, lang === "en" ? "EN" : "");
      flashButton(copyEl);
      return;
    }

    const sel = e.target.closest("[data-select-id]");
    if (sel) {
      const nextId = sel.getAttribute("data-select-id");
      const items = filterPrompts(state);
      const prevIdx = items.findIndex((p) => p.id === state.selectedId);
      const nextIdx = items.findIndex((p) => p.id === nextId);
      selectionDir = nextIdx > prevIdx ? 1 : nextIdx < prevIdx ? -1 : 0;
      state.selectedId = nextId;
      syncUrlId(nextId);
      if (window.matchMedia("(max-width: 900px)").matches) state.drawerOpen = true;
      render();
      return;
    }

    const act = e.target.closest("[data-action]");
    if (!act) return;
    const action = act.getAttribute("data-action");
    const val = act.getAttribute("data-value");

    if (action === "section") {
      if (val === state.section) return;
      switchSection(val);
      syncUrlId(null, true);
    } else if (action === "category") {
      state.category = val;
      selectionDir = 0;
    } else if (action === "source") {
      state.source = val;
      selectionDir = 0;
    } else if (action === "toggle-one") {
      state.onlyOneLiner = !state.onlyOneLiner;
      selectionDir = 0;
    } else if (action === "toggle-fav-filter") {
      state.onlyFavs = !state.onlyFavs;
      selectionDir = 0;
    } else if (action === "toggle-fav") {
      const id = act.getAttribute("data-id");
      if (!id) return;
      const added = !state.favs.has(id);
      if (added) state.favs.add(id);
      else state.favs.delete(id);
      updateFavoriteDomInPlace(id, added);
      return;
    } else if (action === "toggle-theme") {
      applyTheme(state.theme === "dark" ? "light" : "dark", true);
      return;
    } else if (action === "clear-search") {
      state.query = "";
      focusSearch();
    } else if (action === "close-drawer") {
      state.drawerOpen = false;
      syncDrawer();
      return;
    } else if (action === "open-share") {
      openShareModal();
      return;
    } else if (action === "close-share") {
      closeShareModal();
      return;
    } else if (action === "download-share") {
      if (!shareDataUrl) return;
      const a = document.createElement("a");
      a.href = shareDataUrl;
      a.download = `magic-prompt-${state.selectedId || "card"}.png`;
      a.click();
      toast("已保存卡片");
      return;
    } else if (action === "copy-share-link") {
      const shareUrl = state.selectedId ? `${DEMO_URL}?id=${encodeURIComponent(state.selectedId)}` : DEMO_URL;
      copyText(shareUrl, "链接");
      return;
    } else if (action === "reset") {
      resetFilters();
    }
    render();
  });

  document.getElementById("app").addEventListener("input", (e) => {
    if (e.target.id === "search-desktop" || e.target.id === "search-mobile") {
      state.query = e.target.value;
      selectionDir = 0;
      render();
    }
  });

  document.addEventListener("keydown", (e) => {
    const imgDlg = document.getElementById("img-dialog");
    if (imgDlg?.open) return;

    const tag = (e.target && e.target.tagName) || "";
    const editing = tag === "INPUT" || tag === "TEXTAREA" || (e.target && e.target.isContentEditable);

    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      focusSearch();
      return;
    }

    if (e.key === "Escape") {
      if (state.shareOpen) {
        closeShareModal();
      } else if (state.drawerOpen) {
        state.drawerOpen = false;
        syncDrawer();
      } else if (editing && state.query) {
        state.query = "";
        render();
      }
      return;
    }

    if (editing || state.shareOpen) return;

    if (e.key === "/") {
      e.preventDefault();
      focusSearch();
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      const items = filterPrompts(state);
      if (!items.length) return;
      e.preventDefault();
      const idx = items.findIndex((p) => p.id === state.selectedId);
      const next = e.key === "ArrowDown" ? Math.min(items.length - 1, idx + 1) : Math.max(0, idx - 1);
      if (next === idx) return;
      selectionDir = next > idx ? 1 : -1;
      state.selectedId = items[next].id;
      syncUrlId(state.selectedId);
      render();
      document.querySelector(".wb-item.active")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  });

  window.MagicPromptsAPI = {
    version: APP_VERSION,
    getState: () => ({ ...state, favs: [...state.favs], total: ENTRIES.length, sectionTotal: entriesFor(state.section).length, visible: filterPrompts(state).length }),
    list: (opts) => filterPrompts(opts || state),
    getById: (id) => findPromptByIdOrAlias(id),
    setTheme: (theme) => applyTheme(theme, true),
    openShare: openShareModal,
    select: (id) => {
      const match = findPromptByIdOrAlias(id);
      if (!match) return;
      if (sectionFor(match) !== state.section) switchSection(sectionFor(match));
      if (!filterPrompts(state).includes(match)) resetFilters();
      state.selectedId = match.id;
      syncUrlId(match.id);
      render();
    },
    setFilter: ({ section, query, category, source, onlyOneLiner, onlyFavs } = {}) => {
      if (["prompts", "practices"].includes(section) && section !== state.section) {
        switchSection(section);
        syncUrlId(null);
      }
      if (query !== undefined) state.query = query;
      if (category !== undefined) state.category = category;
      if (source !== undefined) state.source = source;
      if (onlyOneLiner !== undefined) state.onlyOneLiner = Boolean(onlyOneLiner);
      if (onlyFavs !== undefined) state.onlyFavs = Boolean(onlyFavs);
      render();
      return filterPrompts(state).length;
    },
  };
})();
