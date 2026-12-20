// Magic Prompts Workbench v1.0.0
// Production app: 67 curated bilingual prompts, emerald dark/light themes,
// Apple-grade state-change motion, URL deep-link (?id=), Canvas share card.
(function () {
  const APP_VERSION = "1.0.0";
  const REPO_URL = "https://github.com/holynova/magic-prompts";
  const DEMO_URL = "https://tools.xiaosang.cc/magic-prompts/";

  const PROMPTS = window.MAGIC_PROMPTS || [];
  const CATEGORIES = window.PROMPT_CATEGORIES || [];

  const SOURCES = [
    { id: "all", label: "全部" },
    { id: "bookmark", label: "收藏" },
    { id: "following", label: "关注" },
    { id: "last30days", label: "全网" }
  ];

  const CAT_LABELS = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label]));

  const SEARCH_SVG =
    '<svg class="wb-search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>';

  const GITHUB_SVG =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>';

  const SHARE_SVG =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>';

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

  function initTheme() {
    const param = new URLSearchParams(window.location.search).get("theme");
    if (param === "light" || param === "dark") return param;
    try {
      const saved = localStorage.getItem("magic-prompts-theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {}
    return "dark";
  }

  function initSelectedId() {
    const idParam = new URLSearchParams(window.location.search).get("id");
    if (idParam && PROMPTS.some((p) => p.id === idParam)) return idParam;
    return PROMPTS[0] ? PROMPTS[0].id : null;
  }

  const state = {
    theme: initTheme(),
    query: "",
    category: "all",
    source: "all",
    onlyOneLiner: false,
    selectedId: initSelectedId(),
    drawerOpen: false,
    shareOpen: false
  };

  let lastSelectedId = null;
  let lastCount = null;
  let selectionDir = 0;
  let toastTimer = null;
  let themeTimer = null;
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

  function hl(text, q) {
    const safe = esc(text);
    const trimmed = (q || "").trim();
    if (!trimmed) return safe;
    const pattern = trimmed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    try {
      return safe.replace(new RegExp(`(${pattern})`, "gi"), '<mark class="hl">$1</mark>');
    } catch (_) {
      return safe;
    }
  }

  function filterPrompts(opts = state) {
    const q = (opts.query || "").trim().toLowerCase();
    return PROMPTS.filter((p) => {
      if (opts.category && opts.category !== "all" && p.category !== opts.category) return false;
      if (opts.source && opts.source !== "all" && p.source !== opts.source) return false;
      if (opts.onlyOneLiner && !p.isOneLiner) return false;
      if (!q) return true;
      const hay = [
        p.title,
        p.scenario,
        p.promptZh,
        p.promptEn,
        p.author,
        p.why,
        CAT_LABELS[p.category] || "",
        (p.tags || []).join(" ")
      ]
        .join(" ")
        .toLowerCase();
      return q.split(/\s+/).every((t) => hay.includes(t));
    });
  }

  function applyTheme(next, animate) {
    state.theme = next === "light" ? "light" : "dark";
    if (animate) {
      document.documentElement.classList.add("theme-switching");
      clearTimeout(themeTimer);
      themeTimer = setTimeout(() => {
        document.documentElement.classList.remove("theme-switching");
      }, 220);
    }
    document.documentElement.setAttribute("data-theme", state.theme);
    try {
      localStorage.setItem("magic-prompts-theme", state.theme);
    } catch (_) {}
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
    const pad = 12;
    ind.style.height = `${Math.max(16, active.offsetHeight - pad * 2)}px`;
    ind.style.transform = `translateY(${active.offsetTop + pad}px)`;
    ind.classList.add("ready");
  }

  // =========================================================================
  // Canvas Share Card Generator (offline QR + crisp dark/light card PNG)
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

    // Pre-measure text to compute exact height cleanly
    const measureCanvas = document.createElement("canvas");
    const mctx = measureCanvas.getContext("2d");
    mctx.font = '600 32px -apple-system, "PingFang SC", sans-serif';
    const titleLines = wrapLines(mctx, prompt.title, innerW, 2);

    mctx.font = '400 26px -apple-system, "PingFang SC", sans-serif';
    const zhLines = wrapLines(mctx, prompt.promptZh, innerW - 52, 8);

    let enLines = [];
    if (prompt.promptEn) {
      mctx.font = '400 20px ui-monospace, SFMono-Regular, Menlo, monospace';
      enLines = wrapLines(mctx, prompt.promptEn, innerW - 52, 4);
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

    // Background
    ctx.fillStyle = isLight ? "#FAF9F6" : "#0B0C0E";
    ctx.fillRect(0, 0, W, H);

    // Subtle outer hairline frame
    ctx.strokeStyle = isLight ? "rgba(23,22,20,0.08)" : "rgba(255,255,255,0.08)";
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, W - 2, H - 2);

    let y = pad;

    // Header: emerald dot + brand + category pill
    ctx.fillStyle = isLight ? "#16804B" : "#34C77B";
    ctx.beginPath();
    ctx.arc(pad + 7, y + 12, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '600 22px -apple-system, "PingFang SC", sans-serif';
    ctx.fillStyle = isLight ? "#171614" : "#F2F2F4";
    ctx.fillText("神奇提示词", pad + 24, y + 20);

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

    // Title
    ctx.font = '700 32px -apple-system, "PingFang SC", sans-serif';
    ctx.fillStyle = isLight ? "#171614" : "#F2F2F4";
    for (const line of titleLines) {
      ctx.fillText(line, pad, y + 28);
      y += 44;
    }

    y += 16;

    // Chinese prompt box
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

    // Optional EN box
    if (enLines.length) {
      y += 16;
      ctx.fillStyle = isLight ? "#F5F2EC" : "#0E0F12";
      ctx.strokeStyle = isLight ? "rgba(23,22,20,0.08)" : "rgba(255,255,255,0.08)";
      ctx.beginPath();
      ctx.roundRect(pad, y, innerW, enBoxH, 14);
      ctx.fill();
      ctx.stroke();

      ctx.font = '400 20px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillStyle = isLight ? "#57534E" : "#A1A3AD";
      let ey = y + 36;
      for (const line of enLines) {
        ctx.fillText(line, pad + 26, ey);
        ey += 30;
      }
      y += enBoxH;
    }

    y += 32;

    // Divider
    ctx.strokeStyle = isLight ? "rgba(23,22,20,0.08)" : "rgba(255,255,255,0.08)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad, y);
    ctx.lineTo(W - pad, y);
    ctx.stroke();

    y += 24;

    // Footer left: author + URL
    ctx.font = '500 20px -apple-system, "PingFang SC", sans-serif';
    ctx.fillStyle = isLight ? "#57534E" : "#A1A3AD";
    ctx.fillText(`${prompt.author} · ${prompt.date}`, pad, y + 34);

    ctx.font = '400 18px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = isLight ? "#147243" : "#4CD98F";
    ctx.fillText("tools.xiaosang.cc/magic-prompts", pad, y + 68);

    // Footer right: QR code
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

  function mountShell() {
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
          <div class="wb-search-wrap">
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

          <div class="wb-search-wrap">
            ${SEARCH_SVG}
            <input id="search-desktop" class="wb-search" type="search" placeholder="搜索" aria-label="搜索提示词" autocomplete="off" />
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

          <button type="button" class="wb-nav-item" id="wb-one" data-action="toggle-one">
            <span>一句话</span>
            <span class="wb-count" id="wb-one-count"></span>
          </button>

          <footer class="wb-rail-foot">
            <a class="wb-gh-link" href="${REPO_URL}" target="_blank" rel="noopener noreferrer">${GITHUB_SVG}<span>GitHub</span></a>
            <span class="mono" data-app-version>v${APP_VERSION}</span>
          </footer>
        </aside>

        <section class="wb-list-pane" aria-label="提示词列表">
          <div class="wb-list quiet-scroll" id="wb-list">
            <span class="wb-list-indicator" id="wb-list-ind" aria-hidden="true"></span>
            <div id="wb-list-items"></div>
          </div>
          <footer class="wb-mobile-foot">
            <a class="wb-gh-link" href="${REPO_URL}" target="_blank" rel="noopener noreferrer">${GITHUB_SVG}<span>holynova/magic-prompts</span></a>
            <span class="mono">v${APP_VERSION}</span>
          </footer>
        </section>

        <main class="wb-detail quiet-scroll" id="wb-detail" aria-label="提示词详情"></main>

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
            <img id="wb-share-img" class="wb-share-preview" alt="提示词分享卡片预览" />
            <div class="wb-modal-actions">
              <button type="button" class="wb-btn-primary" data-action="download-share">保存图片</button>
              <button type="button" class="wb-btn-ghost" data-action="copy-share-link">复制链接</button>
            </div>
          </div>
        </div>
      </div>
    `;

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
      if (e.target.closest("button, a, input")) return;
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

  function renderDetail(p, animateClass) {
    if (!p) {
      return `<div class="wb-empty"><span>无匹配结果</span><button type="button" class="wb-btn-ghost" data-action="reset">重置筛选</button></div>`;
    }
    const hasEn = Boolean(p.promptEn);
    return `
      <article class="wb-detail-inner ${animateClass || ""}" data-prompt-id="${p.id}" data-category="${p.category}" data-source="${p.source}">
        <div class="wb-meta">
          <span class="wb-cat-chip">${esc(CAT_LABELS[p.category])}</span>
          <a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.author)} · ${esc(p.date)} ↗</a>
        </div>

        <h2 class="wb-detail-title">${hl(p.title, state.query)}</h2>

        <button type="button" class="wb-prompt-btn pre" data-copy-id="${p.id}" data-lang="zh" aria-label="点击复制中文提示词">${hl(p.promptZh, state.query)}</button>

        ${
          hasEn
            ? `<button type="button" class="wb-prompt-btn en mono pre" data-copy-id="${p.id}" data-lang="en" aria-label="点击复制英文原文">${hl(p.promptEn, state.query)}</button>`
            : ""
        }

        <div class="wb-actions">
          <button type="button" class="wb-btn-primary" data-copy-id="${p.id}" data-lang="zh">${hasEn ? "复制中文" : "复制"}</button>
          ${hasEn ? `<button type="button" class="wb-btn-ghost" data-copy-id="${p.id}" data-lang="en">复制 EN</button>` : ""}
          <button type="button" class="wb-btn-ghost" data-action="open-share" aria-label="生成分享卡片">${SHARE_SVG}<span>分享</span></button>
        </div>

        <p class="wb-why">${hl(p.why, state.query)}</p>
      </article>
    `;
  }

  function render() {
    const items = filterPrompts(state);
    let selected = items.find((p) => p.id === state.selectedId);
    if (!selected && items.length) {
      selected = items[0];
      state.selectedId = selected.id;
    }

    updateCountTick(document.getElementById("wb-total"), items.length);
    updateCountTick(document.getElementById("wb-m-total"), items.length);
    lastCount = items.length;

    const segIdx = Math.max(0, SOURCES.findIndex((s) => s.id === state.source));
    for (const id of ["wb-sources", "wb-m-sources"]) {
      const seg = document.getElementById(id);
      if (!seg) continue;
      seg.style.setProperty("--seg-idx", String(segIdx));
      seg.querySelectorAll(".wb-seg-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-value") === state.source);
      });
    }

    const oneCount = PROMPTS.filter(
      (p) => p.isOneLiner && (state.source === "all" || p.source === state.source)
    ).length;
    document.getElementById("wb-one-count").textContent = `${oneCount}`;
    document.getElementById("wb-one").classList.toggle("active", state.onlyOneLiner);

    document.getElementById("wb-cats-items").innerHTML = CATEGORIES.map((c) => {
      const cnt = PROMPTS.filter(
        (p) =>
          (c.id === "all" || p.category === c.id) &&
          (state.source === "all" || p.source === state.source) &&
          (!state.onlyOneLiner || p.isOneLiner)
      ).length;
      return `<button type="button" class="wb-nav-item ${state.category === c.id ? "active" : ""}" data-action="category" data-value="${c.id}"><span>${esc(c.label)}</span><span class="wb-count">${cnt}</span></button>`;
    }).join("");

    document.getElementById("wb-m-cats").innerHTML =
      `<button type="button" class="wb-mchip ${state.onlyOneLiner ? "active" : ""}" data-action="toggle-one">一句话</button>` +
      CATEGORIES.map(
        (c) =>
          `<button type="button" class="wb-mchip ${state.category === c.id ? "active" : ""}" data-action="category" data-value="${c.id}">${esc(c.short)}</button>`
      ).join("");

    document.getElementById("wb-list-items").innerHTML = items.length
      ? items
          .map(
            (p) => `
            <button type="button" class="wb-item ${selected && selected.id === p.id ? "active" : ""}" data-select-id="${p.id}">
              <span class="wb-item-title">${hl(p.title, state.query)}</span>
              <span class="wb-item-preview">${hl(p.promptZh, state.query)}</span>
              <span class="wb-item-foot">
                <span>${esc(p.author)}</span>
                ${p.promptEn ? '<span class="wb-en-tag">EN</span>' : ""}
              </span>
            </button>
          `
          )
          .join("")
      : `<div class="wb-empty"><span>无匹配结果</span><button type="button" class="wb-btn-ghost" data-action="reset">重置</button></div>`;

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
    lastSelectedId = selected ? selected.id : null;
    selectionDir = 0;

    syncDrawer();

    for (const id of ["search-desktop", "search-mobile"]) {
      const el = document.getElementById(id);
      if (el && el.value !== state.query) el.value = state.query;
    }
    document.querySelectorAll('[data-action="clear-search"]').forEach((btn) => {
      btn.classList.toggle("visible", Boolean(state.query));
    });

    requestAnimationFrame(() => {
      syncNavIndicator();
      syncListIndicator();
    });
  }

  mountShell();
  applyTheme(state.theme, false);
  render();

  window.addEventListener("resize", () => {
    syncNavIndicator();
    syncListIndicator();
  });

  document.getElementById("app").addEventListener("click", (e) => {
    const copyEl = e.target.closest("[data-copy-id]");
    if (copyEl) {
      const p = PROMPTS.find((item) => item.id === copyEl.getAttribute("data-copy-id"));
      if (!p) return;
      const lang = copyEl.getAttribute("data-lang") || "zh";
      const payload = lang === "en" && p.promptEn ? p.promptEn : p.promptZh;
      copyText(payload, lang === "en" ? "EN" : "");
      if (copyEl.classList.contains("wb-btn-primary") || copyEl.classList.contains("wb-btn-ghost")) {
        flashButton(copyEl);
      } else if (copyEl.classList.contains("wb-prompt-btn")) {
        flashPromptBlock(copyEl);
      }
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
      if (window.matchMedia("(max-width: 900px)").matches) state.drawerOpen = true;
      render();
      return;
    }

    const act = e.target.closest("[data-action]");
    if (!act) return;
    const action = act.getAttribute("data-action");
    const val = act.getAttribute("data-value");

    if (action === "category") {
      state.category = val;
      selectionDir = 0;
    } else if (action === "source") {
      state.source = val;
      selectionDir = 0;
    } else if (action === "toggle-one") {
      state.onlyOneLiner = !state.onlyOneLiner;
      selectionDir = 0;
    } else if (action === "toggle-theme") {
      applyTheme(state.theme === "dark" ? "light" : "dark", true);
      return;
    } else if (action === "clear-search") {
      state.query = "";
      (document.getElementById("search-desktop") || document.getElementById("search-mobile"))?.focus();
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
      state.query = "";
      state.category = "all";
      state.source = "all";
      state.onlyOneLiner = false;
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
    const tag = (e.target && e.target.tagName) || "";
    const editing = tag === "INPUT" || tag === "TEXTAREA" || (e.target && e.target.isContentEditable);

    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      (document.getElementById("search-desktop") || document.getElementById("search-mobile"))?.focus();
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
      (document.getElementById("search-desktop") || document.getElementById("search-mobile"))?.focus();
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      const items = filterPrompts(state);
      if (!items.length) return;
      e.preventDefault();
      const idx = items.findIndex((p) => p.id === state.selectedId);
      const next = e.key === "ArrowDown" ? Math.min(items.length - 1, idx + 1) : Math.max(0, idx - 1);
      if (next === idx) return;
      selectionDir = next > idx ? 1 : -1;
      state.selectedId = items[next].id;
      render();
      document.querySelector(".wb-item.active")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  });

  window.MagicPromptsAPI = {
    version: APP_VERSION,
    getState: () => ({ ...state, total: PROMPTS.length, visible: filterPrompts(state).length }),
    list: (opts) => filterPrompts(opts || state),
    getById: (id) => PROMPTS.find((p) => p.id === id) || null,
    setTheme: (theme) => applyTheme(theme, true),
    openShare: openShareModal,
    select: (id) => {
      state.selectedId = id;
      render();
    },
    setFilter: ({ query, category, source, onlyOneLiner } = {}) => {
      if (query !== undefined) state.query = query;
      if (category !== undefined) state.category = category;
      if (source !== undefined) state.source = source;
      if (onlyOneLiner !== undefined) state.onlyOneLiner = Boolean(onlyOneLiner);
      render();
      return filterPrompts(state).length;
    }
  };
})();
