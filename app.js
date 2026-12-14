// 《橘光關西・九日漫遊日誌》互動邏輯（純原生 Vanilla JS，零外部框架）
(function () {
  "use strict";

  const STORAGE_KEY = "kansai_journal_v1";

  // 可愛極簡手繪風 SVG 圖示庫（用於 Day 0 與睡前清單右側水彩小圖示）
  const ICONS = {
    climbing: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16c0 2 1.5 3 4 3h10c2 0 3-1 2.5-2.5-.5-1.5-2.5-2.5-5-3L11 9.5 8 11c-2 1-4 2.5-4 5z"/><path d="M10 12.5l2.5 1.2M12.5 14l2.2 1"/></svg>`,
    passport: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="11" r="3.2"/><path d="M9 17h6"/></svg>`,
    phone: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M11 18h2"/></svg>`,
    battery: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="16" height="10" rx="2"/><path d="M21 10v4"/><path d="M10.5 9.5L8.5 12h4l-2 2.5"/></svg>`,
    plug: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-10 0V8zM12 16v5"/></svg>`,
    adapter: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 10v4M15 10v4"/></svg>`,
    yen: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 5l5 7 5-7M12 12v8M8 13h8M8 16.5h8"/></svg>`,
    earphones: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="3.5" y="13" width="3.5" height="6" rx="1.5"/><rect x="17" y="13" width="3.5" height="6" rx="1.5"/></svg>`,
    ankle: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9z"/><path d="M12 8v8M8 12h8"/></svg>`,
    clothes: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4l4 2 4-2 4 3-2 4-2-1v10H8V10l-2 1-2-4 4-3z"/></svg>`,
    meds: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="8" width="14" height="8" rx="4" transform="rotate(-35 12 12)"/><path d="M10 10l4 4"/></svg>`,
    glasses: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="13" r="3.5"/><circle cx="16.5" cy="13" r="3.5"/><path d="M11 13h2"/></svg>`,
    sim: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6z"/><rect x="9" y="11" width="6" height="6" rx="1"/></svg>`,
    bike: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6.5" cy="16.5" r="3.2"/><circle cx="17.5" cy="16.5" r="3.2"/><path d="M6.5 16.5L11 9h4l2.5 7.5M11 9l-2 7.5M14 6h3"/></svg>`,
    card: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="2.2"/><path d="M3 10h18M7 14h4"/></svg>`,
    qr: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2h-2zM18 14h2v6h-6v-2"/></svg>`,
    shield: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z"/><path d="M9.5 12l1.8 1.8 3.4-3.6"/></svg>`,
    map: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 6.5L9 4.5l6 2 5.5-2v13l-5.5 2-6-2-5.5 2v-13zM9 4.5v13M15 6.5v13"/></svg>`,
    scarf: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12a2 2 0 0 1 0 4H6a2 2 0 0 1 0-4z"/><path d="M14 11v8l2-1.5 2 1.5v-8"/></svg>`,
    bag: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="8" width="14" height="12" rx="2.5"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>`,
    bottle: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3h4v3l2 3v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V9l2-3V3z"/></svg>`,
    hat: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 15a7 7 0 0 1 14 0"/><rect x="3.5" y="15" width="17" height="3.5" rx="1.5"/><circle cx="12" cy="6.5" r="1.5"/></svg>`,
    sparkle: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/></svg>`,
    towel: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="12" height="15" rx="2"/><path d="M6 15h12M8 19v2M12 19v2M16 19v2"/></svg>`,
    umbrella: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0 1 16 0H4z"/><path d="M12 12v6a2 2 0 0 1-4 0"/></svg>`,
    moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/></svg>`,
    book: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5v-12z"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20"/></svg>`
  };

  const POSTMARK_SVG = `
    <svg viewBox="0 0 180 180" class="torii-stamp-svg" aria-hidden="true">
      <circle cx="90" cy="90" r="80" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="6 3" />
      <circle cx="90" cy="90" r="70" fill="none" stroke="currentColor" stroke-width="1.4" />
      <path d="M46 66 Q90 76 134 66" fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" />
      <path d="M55 82 H125" fill="none" stroke="currentColor" stroke-width="4.2" stroke-linecap="round" />
      <path d="M68 72 V118 M112 72 V118 M90 72 V82" fill="none" stroke="currentColor" stroke-width="4.8" stroke-linecap="round" />
      <text x="90" y="143" text-anchor="middle" font-size="14" letter-spacing="4" fill="currentColor" font-family="serif">KANSAI</text>
      <text x="90" y="47" text-anchor="middle" font-size="11" letter-spacing="2.5" fill="currentColor" font-family="serif">2026 · 12</text>
    </svg>
  `;

  // 載入與保存本地狀態（正式模式與 Preview Mode 完全隔離，預覽蓋章絕不污染正式進度！）
  function emptyPersisted() {
    return {
      checkedItems: {},
      openedCards: {},
      stampedDays: {},
      selectedDay: null
    };
  }

  function sanitizeRealState(data) {
    const cleaned = {
      checkedItems: { ...(data.checkedItems || {}) },
      openedCards: { ...(data.openedCards || {}) },
      stampedDays: { ...(data.stampedDays || {}) },
      selectedDay: data.selectedDay || null
    };
    let mutated = false;
    // 自動清除過去曾在預覽模式誤存入的「尚未解鎖日」郵戳與開卡紀錄
    for (const d of window.DAYS_DATA) {
      const actuallyUnlocked = Date.now() >= new Date(d.unlockAt).getTime();
      if (!actuallyUnlocked) {
        if (cleaned.stampedDays[`day${d.day}`]) {
          delete cleaned.stampedDays[`day${d.day}`];
          mutated = true;
        }
        for (const c of d.cards) {
          if (cleaned.openedCards[c.id]) {
            delete cleaned.openedCards[c.id];
            mutated = true;
          }
        }
      }
    }
    if (mutated) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cleaned));
      } catch (_) {}
    }
    return cleaned;
  }

  function loadRealState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return sanitizeRealState(JSON.parse(raw));
    } catch (_) {}
    return emptyPersisted();
  }

  function saveState() {
    // Preview Mode 下絕不寫入正式 localStorage，只在記憶體沙盒中運作
    if (state.previewMode) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.realPersisted));
    } catch (_) {}
  }

  function isPreviewFromUrl() {
    return new URLSearchParams(window.location.search).get("preview") === "true";
  }

  function isTimeUnlocked(isoStr) {
    if (state.previewMode) return true;
    if (!isoStr) return true;
    return Date.now() >= new Date(isoStr).getTime();
  }

  function getInitialDay(savedDay) {
    if (savedDay && savedDay >= 1 && savedDay <= 9) return savedDay;
    let latestUnlocked = 1;
    for (const d of window.DAYS_DATA) {
      if (Date.now() >= new Date(d.unlockAt).getTime()) {
        latestUnlocked = d.day;
      }
    }
    return latestUnlocked;
  }

  function pickRandomBanter(excludeIndex) {
    const list = window.COUNTDOWN_BANTER || [];
    if (list.length <= 1) return 0;
    let idx = Math.floor(Math.random() * list.length);
    if (idx === excludeIndex) idx = (idx + 1) % list.length;
    return idx;
  }

  const realPersisted = loadRealState();
  const initialPreview = isPreviewFromUrl();
  const tripStarted = Date.now() >= new Date("2026-12-22T00:00:00+09:00").getTime();

  const state = {
    realPersisted,
    previewPersisted: emptyPersisted(),
    get persisted() {
      return this.previewMode ? this.previewPersisted : this.realPersisted;
    },
    activeTab: "base",
    baseView: tripStarted || initialPreview ? "overview" : "day0",
    selectedDay: getInitialDay(realPersisted.selectedDay),
    pendingConfirmCardId: null,
    justUnlockedCardId: null,
    justCheckedId: null,
    compulsoryJustCompleted: false,
    previewMode: initialPreview,
    titleTapCount: 0,
    titleTapTimer: null,
    // Countdown banter & ticker state
    banterIndex: pickRandomBanter(-1),
    countdownInterval: null,
    // Food Oracle state
    oracleDeck: window.FOOD_ORACLE_CARDS.map((c) => c.id),
    oracleDrawnId: null,
    oracleFlipped: false,
    diceValue: 4,
    diceRolled: false,
    timerSeconds: 20 * 60,
    timerRunning: false,
    timerInterval: null,
    // Travel Kit state
    kitSection: null, // null = menu, or 'dining' | 'rail' | 'jp' | 'weather' | 'info'
    restCity: "全部",
    restDistrict: "全部",
    restCuisine: "全部",
    restWalkInOnly: false,
    restBudgetSort: "default" // 'default' | 'asc' | 'desc'
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Toast 提示
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2600);
  }

  // 鳥居郵戳蓋章儀式
  function triggerStampCeremony(title, subtitle) {
    const overlay = document.getElementById("stamp-overlay");
    const seal = document.getElementById("stamp-seal-graphic");
    document.getElementById("stamp-title").textContent = title;
    document.getElementById("stamp-subtitle").textContent = subtitle;
    overlay.hidden = false;
    seal.style.animation = "none";
    void seal.offsetWidth;
    seal.style.animation = "";
  }

  // 大字日文展示 Modal
  function openJpModal(card) {
    document.getElementById("jp-modal-title").textContent = card.title || card.label || "日文隨身卡";
    document.getElementById("jp-modal-jp").textContent = card.jp;
    document.getElementById("jp-modal-romaji").textContent = card.romaji || "";
    document.getElementById("jp-modal-zh").textContent = card.zh || "";
    document.getElementById("jp-modal").hidden = false;
  }

  // Day 0 Compulsory 計算（只計算 Compulsory，不計 Optional）
  function getDay0CompulsoryStats() {
    const compSec = window.DAY0_DATA.sections.find((s) => s.countsTowardCompulsory);
    const items = compSec ? compSec.items : [];
    const done = items.filter((item) => state.persisted.checkedItems[item.id]).length;
    return { done, total: items.length, allDone: items.length > 0 && done === items.length };
  }

  // =========================================================================
  // 渲染通用水彩勾選項目（使用 <button role="checkbox">，全站零 <input>）
  // =========================================================================
  function renderChecklistItem(item) {
    const isChecked = !!state.persisted.checkedItems[item.id];
    const isJustChecked = state.justCheckedId === item.id;
    const classes = ["check-row"];
    if (isChecked) classes.push("is-checked");
    if (isJustChecked) classes.push("just-checked");
    const iconSvg = ICONS[item.icon] || ICONS.sparkle;

    return `
      <button type="button"
        class="${classes.join(" ")}"
        role="checkbox"
        aria-checked="${isChecked ? "true" : "false"}"
        data-check-id="${escapeHtml(item.id)}">
        <span class="check-box" aria-hidden="true">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </span>
        <span class="check-text-wrap"><span class="check-text">${escapeHtml(item.label)}</span></span>
        <span class="check-wc-icon" aria-hidden="true">${iconSvg}</span>
      </button>
    `;
  }

  // =========================================================================
  // TAB 1：大本營（Journey Base）
  // =========================================================================
  function renderBaseTab() {
    const container = document.getElementById("panel-base");
    const meta = window.JOURNEY_META;
    const compStats = getDay0CompulsoryStats();
    const stampedCount = Object.keys(state.persisted.stampedDays).filter((k) => k.startsWith("day") && k !== "day0").length;

    let subViewHtml = "";
    if (state.baseView === "overview") {
      subViewHtml = `
        <article class="paper-card paper-card-warm">
          <span class="section-kicker">Nine Days of Glow</span>
          <h2 class="section-heading">九日行程總覽</h2>
          <p class="body-copy">每日關卡會依日本時間自動解鎖；尚未到達的日子會先保留一點神秘感，讓驚喜留到當天才拆封。</p>
          <div class="overview-day-list">
            ${window.DAYS_DATA.map((d, idx) => {
              const unlocked = isTimeUnlocked(d.unlockAt);
              const stamped = !!state.persisted.stampedDays[`day${d.day}`];
              const rowClass = ["overview-day-row", "stagger-item"];
              if (!unlocked) rowClass.push("is-locked");
              if (stamped) rowClass.push("is-stamped");
              return `
                <button type="button" class="${rowClass.join(" ")}" style="--stagger-i:${idx};" data-jump-day="${d.day}">
                  <span class="overview-day-pill">D${d.day}</span>
                  <span class="overview-day-info">
                    <span class="overview-day-date">${escapeHtml(d.date)}${unlocked ? ` · ${escapeHtml(d.areaTag)}` : ""}</span>
                    <span class="overview-day-title">${escapeHtml(unlocked ? d.title : "尚未拆封 · 待當日解鎖")}</span>
                  </span>
                  <span class="overview-day-status">${stamped ? "已蓋章 🍊" : unlocked ? "前往 →" : "🔒"}</span>
                </button>
              `;
            }).join("")}
          </div>
        </article>
      `;
    } else if (state.baseView === "day0") {
      const d0 = window.DAY0_DATA;
      subViewHtml = `
        <article class="paper-card paper-card-warm">
          <span class="section-kicker">Pre-Flight Check</span>
          <h2 class="section-heading">${escapeHtml(d0.title)}</h2>
          <p class="body-copy">${escapeHtml(d0.intro)}</p>
          <div class="carryon-alert">✈️ ${escapeHtml(d0.carryOnReminder)}</div>
          ${
            compStats.allDone
              ? `<div class="compulsory-banner ${state.compulsoryJustCompleted ? "shimmer-once" : ""}">${escapeHtml(d0.completeBanner)}</div>`
              : `<div class="compulsory-progress-bar"><span>必需品確認進度（Optional 不計入）</span><strong>${compStats.done} / ${compStats.total}</strong></div>`
          }
        </article>
        ${d0.sections
          .map((sec) => {
            let body = "";
            if (sec.items) {
              body = `<div class="checklist-stack">${sec.items.map(renderChecklistItem).join("")}</div>`;
            } else if (sec.groups) {
              body = sec.groups
                .map(
                  (g) => `
                  <div class="optional-group-title">${escapeHtml(g.groupTitle)}</div>
                  <div class="checklist-stack">${g.items.map(renderChecklistItem).join("")}</div>
                `
                )
                .join("");
            }
            return `
              <article class="paper-card">
                <h3 class="section-heading">${escapeHtml(sec.title)}</h3>
                <p class="body-copy" style="font-size:13px;color:var(--ink-soft);margin-bottom:12px;">${escapeHtml(sec.note)}</p>
                ${body}
              </article>
            `;
          })
          .join("")}
      `;
    } else {
      subViewHtml = `
        <article class="paper-card paper-card-warm">
          <span class="section-kicker">Gentle Reminders</span>
          <h2 class="section-heading">${escapeHtml(meta.principleTitle)}</h2>
          <p class="body-copy">${escapeHtml(meta.principleBody)}</p>
        </article>
        <article class="paper-card">
          <h3 class="section-heading">📱 把手帳加入 iPhone 主畫面（機上離線必看）</h3>
          <ol class="mission-steps">
            ${meta.pwaGuideSteps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
          </ol>
        </article>
        <article class="paper-card">
          <h3 class="section-heading">📝 ${escapeHtml(meta.notesGuideTitle)}</h3>
          <p class="body-copy">${escapeHtml(meta.notesGuideBody)}</p>
        </article>
      `;
    }

    container.innerHTML = `
      <header class="base-header">
        <button type="button" id="secret-preview-trigger" class="base-title-btn" aria-label="橘光關西標題">
          <h1 class="hand-title">${escapeHtml(meta.englishTitle)}</h1>
          <p class="base-sub">${escapeHtml(meta.subtitle)} · ${escapeHtml(meta.dateRange)}</p>
          <p class="base-zh-title">《${escapeHtml(meta.title)}》</p>
        </button>
        <div class="postmark-badge">${POSTMARK_SVG}</div>
      </header>

      <div class="hero-journal-card">
        <img src="./assets/hero-kansai.jpg" alt="關西冬日水彩手帳風景" class="hero-journal-img" />
        <div class="hero-paper-ribbon">
          <div>
            <h2 class="hero-ribbon-title">旅途大本營</h2>
            <p class="hero-ribbon-sub">Journey Base · 已收集 ${stampedCount} / 9 枚郵戳</p>
          </div>
          <div class="compass-badge" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <circle cx="12" cy="12" r="9"/>
              <polygon points="15.5,8.5 13.4,13.4 8.5,15.5 10.6,10.6" fill="currentColor"/>
            </svg>
          </div>
        </div>
      </div>

      <div class="quick-grid" role="tablist" aria-label="大本營快捷切換">
        <button type="button" class="quick-tile ${state.baseView === "overview" ? "is-selected" : ""}" data-base-view="overview">
          <span class="quick-tile-icon" aria-hidden="true">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/></svg>
          </span>
          <span class="quick-tile-label">旅程總覽</span>
          <span class="quick-tile-meta">Day 1–9</span>
        </button>

        <button type="button" class="quick-tile ${state.baseView === "day0" ? "is-selected" : ""}" data-base-view="day0">
          <span class="quick-tile-icon" aria-hidden="true">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="7" width="14" height="13" rx="2.5"/><path d="M9 7V5a3 3 0 0 1 6 0v2M9.5 13.5l2 2 3.5-3.5"/></svg>
          </span>
          <span class="quick-tile-label">出發準備</span>
          <span class="quick-tile-meta">${compStats.allDone ? "必需品齊備 ✓" : `Day 0 (${compStats.done}/${compStats.total})`}</span>
        </button>

        <button type="button" class="quick-tile ${state.baseView === "tips" ? "is-selected" : ""}" data-base-view="tips">
          <span class="quick-tile-icon" aria-hidden="true">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5v-12z"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20"/></svg>
          </span>
          <span class="quick-tile-label">旅途小提醒</span>
          <span class="quick-tile-meta">離線 & 備忘錄</span>
        </button>
      </div>

      ${subViewHtml}
    `;
  }

  // =========================================================================
  // TAB 2：每日關卡（Daily Quests）
  // =========================================================================
  function renderQuestsTab() {
    const container = document.getElementById("panel-quests");
    const dayObj = window.DAYS_DATA.find((d) => d.day === state.selectedDay) || window.DAYS_DATA[0];
    const dayUnlocked = isTimeUnlocked(dayObj.unlockAt);
    const dayStamped = !!state.persisted.stampedDays[`day${dayObj.day}`];

    // 9 顆圓點旅程進度條
    const dotsHtml = window.DAYS_DATA.map((d) => {
      const unlocked = isTimeUnlocked(d.unlockAt);
      const stamped = !!state.persisted.stampedDays[`day${d.day}`];
      const cls = ["day-dot-btn"];
      if (unlocked) cls.push("is-unlocked");
      if (stamped) cls.push("is-stamped");
      if (d.day === dayObj.day) cls.push("is-selected");
      return `
        <button type="button" class="${cls.join(" ")}" data-select-day="${d.day}" aria-label="切換至 Day ${d.day}">
          <span class="day-dot-circle"></span>
        </button>
      `;
    }).join("");

    // 當日天氣捷徑按鈕（綁定 Card 01 JST 時間鎖，鎖定時隱藏城市名稱！）
    const weatherHtml = dayUnlocked
      ? dayObj.weather
          .map(
            (w) => `
          <a href="${escapeHtml(w.url)}" target="_blank" rel="noopener noreferrer" class="weather-chip">
            <span>☀️</span><span>${escapeHtml(w.label)}（tenki.jp）↗</span>
          </a>
        `
          )
          .join("")
      : `<span class="weather-chip is-locked">🔒 當日天氣預報將於 ${escapeHtml(dayObj.lockedHint)} 後顯示地區</span>`;

    // 計算距離解鎖剩餘時間（JST）
    function getCountdownParts(isoStr) {
      const diff = Math.max(0, new Date(isoStr).getTime() - Date.now());
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      return { diff, days, hours, mins, secs };
    }

    // 拍立得實景照片卡（鎖定時顯示等待出發的橘貓行李箱倒數插畫，絕不劇透目的地！）
    const polaroidImg = dayUnlocked ? dayObj.photo : "./assets/countdown-wait.jpg";
    const polaroidCaption = dayUnlocked
      ? dayObj.photoCaption
      : `行李箱準備中 · ${dayObj.lockedHint}`;
    const polaroidTag = dayUnlocked ? dayObj.areaTag : "倒數等待中";

    // 該日卡片流
    let cardsHtml = "";
    if (!dayUnlocked) {
      const cd = getCountdownParts(dayObj.unlockAt);
      const banterList = window.COUNTDOWN_BANTER || ["喂唔好咁心急住啦，番多幾日工先啦！💼😂"];
      const banterLine = banterList[state.banterIndex % banterList.length];
      const dayHeadline = cd.days > 0 ? `還有 ${cd.days} 天` : "不到 24 小時！";

      cardsHtml = `
        <article class="paper-card paper-card-warm countdown-card" data-countdown-target="${escapeHtml(dayObj.unlockAt)}">
          <div class="countdown-plane-track" aria-hidden="true">
            <span class="countdown-cloud countdown-cloud-1">☁️</span>
            <span class="countdown-plane" id="countdown-plane">✈️</span>
            <span class="countdown-cloud countdown-cloud-2">☁️</span>
          </div>

          <span class="section-kicker">Countdown to Day ${dayObj.day}</span>
          <h3 class="countdown-big-days" id="cd-big-days">${escapeHtml(dayHeadline)}</h3>
          <p class="countdown-unlock-meta">將於 ${escapeHtml(dayObj.lockedHint)} 自動拆封</p>

          <div class="countdown-grid" aria-label="倒數計時">
            <div class="cd-unit">
              <span class="cd-num" id="cd-days">${String(cd.days).padStart(2, "0")}</span>
              <span class="cd-lbl">DAYS 天</span>
            </div>
            <div class="cd-unit">
              <span class="cd-num" id="cd-hours">${String(cd.hours).padStart(2, "0")}</span>
              <span class="cd-lbl">HRS 時</span>
            </div>
            <div class="cd-unit">
              <span class="cd-num" id="cd-mins">${String(cd.mins).padStart(2, "0")}</span>
              <span class="cd-lbl">MIN 分</span>
            </div>
            <div class="cd-unit">
              <span class="cd-num cd-sec-tick" id="cd-secs">${String(cd.secs).padStart(2, "0")}</span>
              <span class="cd-lbl">SEC 秒</span>
            </div>
          </div>

          <div class="banter-bubble" id="banter-bubble" role="status">
            <span class="banter-speaker">🍊 策劃人偷偷傳話：</span>
            <p class="banter-text" id="banter-text">${escapeHtml(banterLine)}</p>
          </div>

          <div class="countdown-actions">
            <button type="button" class="btn-primary" data-next-banter="1">再催一次看看會講乜 🍊</button>
            <button type="button" class="btn-secondary" data-jump-day0="1">先去執 Day 0 行李 🧳</button>
          </div>
        </article>
      `;
      startCountdownTicker(dayObj.unlockAt);
    } else {
      stopCountdownTicker();
      let openedCount = 0;
      cardsHtml = dayObj.cards
        .map((card, idx) => {
          const cardTimeOk = isTimeUnlocked(card.unlockAt);
          const storedOpen = state.persisted.openedCards[card.id];
          const defaultFirstOpen = idx === 0 && !card.confirmPrompt;
          const isOpened =
            cardTimeOk &&
            (storedOpen === true || (storedOpen === undefined && defaultFirstOpen));
          if (isOpened) openedCount += 1;
          const isPendingConfirm = state.pendingConfirmCardId === card.id;
          const isJustUnlocked = state.justUnlockedCardId === card.id;

          const cardClasses = ["quest-card", "stagger-item"];
          if (!cardTimeOk) cardClasses.push("is-locked");
          if (card.isLetter) cardClasses.push("is-letter");
          if (isJustUnlocked) cardClasses.push("just-unlocked");

          const statusIcon = !cardTimeOk
            ? `<span class="lock-icon-target" data-lock-target="${card.id}">🔒</span>`
            : isOpened
            ? `<span style="color:var(--orange);font-size:13px;font-weight:700;">已展開 ▾</span>`
            : `<span style="color:var(--orange-deep);font-size:13px;font-weight:700;"><span class="unread-dot" aria-hidden="true"></span>拆開卡片 ▸</span>`;

          let drawerHtml = "";
          if (isPendingConfirm && cardTimeOk && !isOpened) {
            drawerHtml = `
              <div class="confirm-drawer">
                <p class="confirm-drawer-q">${escapeHtml(card.confirmPrompt || "準備好翻開這張卡片了嗎？")}</p>
                <div class="confirm-actions">
                  <button type="button" class="btn-primary" style="flex:1;padding:10px 14px;font-size:14px;" data-confirm-open="${card.id}" data-day-num="${dayObj.day}">
                    翻開這張卡 🍊
                  </button>
                  <button type="button" class="btn-secondary" data-cancel-confirm="1">等一下再開</button>
                </div>
              </div>
            `;
          }

          let bodyHtml = "";
          if (isOpened) {
            bodyHtml = `
              <div class="quest-card-body">
                ${
                  card.washiNote
                    ? `<div class="washi-sticker"><span class="washi-sticker-label">🌿 和紙小貼紙 · 為何特別</span>${escapeHtml(card.washiNote)}</div>`
                    : ""
                }
                ${card.quoteBox ? `<div class="quote-inset">${escapeHtml(card.quoteBox)}</div>` : ""}
                ${(card.paragraphs || []).map((p) => `<p class="card-p">${escapeHtml(p)}</p>`).join("")}
                ${
                  card.bullets
                    ? `<ul class="card-bullets">${card.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
                    : ""
                }
                ${
                  card.maps && card.maps.length
                    ? `<div class="maps-chip-row">${card.maps
                        .map(
                          (m) =>
                            `<a href="${escapeHtml(m.url)}" target="_blank" rel="noopener noreferrer" class="map-chip">📍 ${escapeHtml(m.label)} ↗</a>`
                        )
                        .join("")}</div>`
                    : ""
                }
                ${
                  card.missionSteps
                    ? `<div class="mission-box">
                        <h4 class="mission-box-title">${escapeHtml(card.missionTitle || "沉浸式小任務")}</h4>
                        <ol class="mission-steps">${card.missionSteps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ol>
                      </div>`
                    : ""
                }
                ${card.extraNote ? `<div class="extra-note">${escapeHtml(card.extraNote)}</div>` : ""}
                ${card.diaryNote ? `<div class="diary-note">📝 ${escapeHtml(card.diaryNote)}</div>` : ""}
                ${
                  card.jpCards && card.jpCards.length
                    ? `<div class="maps-chip-row">${card.jpCards
                        .map(
                          (jc, jIdx) =>
                            `<button type="button" class="btn-soft-orange" data-open-card-jp="${card.id}:${jIdx}">🗣️ ${escapeHtml(jc.buttonLabel)}</button>`
                        )
                        .join("")}</div>`
                    : ""
                }
                ${
                  card.actionButton
                    ? `<div style="margin-top:12px;"><button type="button" class="btn-soft-orange" data-go-tab="${escapeHtml(card.actionButton.targetTab)}">${escapeHtml(card.actionButton.label)}</button></div>`
                    : ""
                }
                ${
                  card.bedtimeChecklist
                    ? `<div style="margin-top:14px;">
                        <div class="optional-group-title">🌙 睡前 J 人限時體驗（預備聽日）</div>
                        <div class="checklist-stack">${card.bedtimeChecklist.map(renderChecklistItem).join("")}</div>
                      </div>`
                    : ""
                }
                ${
                  card.weatherLinks
                    ? `<div class="maps-chip-row" style="margin-top:14px;">${card.weatherLinks
                        .map(
                          (w) =>
                            `<a href="${escapeHtml(w.url)}" target="_blank" rel="noopener noreferrer" class="weather-chip">☀️ ${escapeHtml(w.label)} ↗</a>`
                        )
                        .join("")}</div>`
                    : ""
                }
                ${card.closingMessage ? `<div class="closing-message">${escapeHtml(card.closingMessage)}</div>` : ""}
                ${
                  card.isBedtime
                    ? `<div class="stamp-trigger-row">
                        <button type="button" class="btn-primary" data-stamp-day="${dayObj.day}">
                          ${dayStamped ? `✓ 已蓋上 Day ${dayObj.day} 鳥居郵戳（再看一次）` : `蓋上 Day ${dayObj.day} 鳥居郵戳 🍊`}
                        </button>
                      </div>`
                    : ""
                }
                ${
                  card.nextHint
                    ? `<div class="next-card-hint"><span>✦</span><span>${escapeHtml(card.nextHint)}</span></div>`
                    : ""
                }
              </div>
            `;
          }

          return `
            <article class="${cardClasses.join(" ")}" style="--stagger-i:${idx};" data-card-article="${card.id}">
              <div class="quest-card-tape" aria-hidden="true"></div>
              <button type="button" class="quest-card-header" data-toggle-card="${card.id}" data-day-num="${dayObj.day}">
                <span class="quest-card-num">${escapeHtml(card.num)}</span>
                <span class="quest-card-head-text">
                  <span class="quest-card-timing">
                    <span>${escapeHtml(card.timing)}</span>
                    ${card.isOptional ? `<span class="optional-badge">Optional · 可跳過</span>` : ""}
                  </span>
                  <span class="quest-card-title">${escapeHtml(cardTimeOk ? card.title : "尚未到解鎖時間 · 待揭曉")}</span>
                </span>
                <span class="quest-card-status-icon">${statusIcon}</span>
              </button>
              ${drawerHtml}
              ${bodyHtml}
            </article>
          `;
        })
        .join("");
      var dayProgressPill = `<span class="reading-progress-pill">📖 已展開 ${openedCount} / ${dayObj.cards.length} 張卡</span>`;
    }

    container.innerHTML = `
      <div class="journey-dots-bar" aria-label="九日旅程進度條">${dotsHtml}</div>

      <header class="day-hero-head">
        <div>
          <h1 class="day-hand-title">Day ${dayObj.day}</h1>
          <p class="day-date-label">${escapeHtml(dayObj.date)}${dayStamped ? " · 郵戳已點亮 🍊" : ""}</p>
          ${dayUnlocked && typeof dayProgressPill !== "undefined" ? dayProgressPill : ""}
        </div>
        <div class="day-nav-arrows">
          <button type="button" class="day-arrow-btn" data-select-day="${dayObj.day - 1}" ${dayObj.day <= 1 ? "disabled" : ""} aria-label="前一天">‹</button>
          <button type="button" class="day-arrow-btn" data-select-day="${dayObj.day + 1}" ${dayObj.day >= 9 ? "disabled" : ""} aria-label="後一天">›</button>
        </div>
      </header>

      <div class="weather-strip">${weatherHtml}</div>

      <div class="polaroid-wrap">
        <div class="washi-tape washi-tape-top-left" aria-hidden="true"></div>
        <div class="washi-tape washi-tape-top-right" aria-hidden="true"></div>
        ${
          dayUnlocked
            ? `<figure class="polaroid-frame" style="margin:0;">
                <img src="${escapeHtml(polaroidImg)}" alt="${escapeHtml(polaroidCaption)}" class="polaroid-photo" />
                <figcaption class="polaroid-caption-bar">
                  <span class="polaroid-caption">${escapeHtml(polaroidCaption)}</span>
                  <span class="polaroid-tag">${escapeHtml(polaroidTag)}</span>
                </figcaption>
              </figure>`
            : `<button type="button" class="polaroid-frame is-countdown-polaroid" id="countdown-polaroid" data-next-banter="1" style="width:100%;text-align:left;border:1px solid rgba(162,132,102,0.18);">
                <img src="${escapeHtml(polaroidImg)}" alt="${escapeHtml(polaroidCaption)}" class="polaroid-photo" />
                <span class="polaroid-caption-bar">
                  <span class="polaroid-caption">${escapeHtml(polaroidCaption)}</span>
                  <span class="polaroid-tag">${escapeHtml(polaroidTag)}</span>
                </span>
              </button>`
        }
      </div>

      ${
        dayUnlocked
          ? `<div class="day-story-box">
              <p class="day-quote">${escapeHtml(dayObj.quote)}</p>
              <h2 class="day-story-title">${escapeHtml(dayObj.title)}</h2>
              <p class="day-story-text">${escapeHtml(dayObj.story)}</p>
            </div>`
          : ""
      }

      <div class="quest-cards-stream">${cardsHtml}</div>
    `;
  }

  // =========================================================================
  // TAB 3：命運美食卡（Food Oracle — 木製卡盒＋3D 翻牌）
  // =========================================================================
  function renderDicePips(val) {
    const map = {
      1: [4],
      2: [0, 8],
      3: [0, 4, 8],
      4: [0, 2, 6, 8],
      5: [0, 2, 4, 6, 8],
      6: [0, 2, 3, 5, 6, 8]
    };
    const active = map[val] || map[4];
    let html = "";
    for (let i = 0; i < 9; i++) {
      html += `<span class="dice-pip ${active.includes(i) ? "is-on" : ""}"></span>`;
    }
    return html;
  }

  function formatTimer(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderOracleWidget(card) {
    if (card.widget === "ai-prompt") {
      return `
        <div class="oracle-widget-box">
          <p class="body-copy" style="font-size:13px;color:var(--ink-soft);margin-bottom:10px;">
            已內建「0 糖／走炸物／走湯飯／一人友善」飲食條件，複製後直接貼到 ChatGPT 或 Gemini 即可：
          </p>
          <button type="button" class="btn-primary" id="copy-ai-prompt-btn">📋 一鍵複製 AI 找餐廳指令</button>
        </div>
      `;
    }
    if (card.widget === "dice") {
      const text = state.diceRolled
        ? `擲出了 ${state.diceValue} 點！散步經過前 ${Math.max(0, state.diceValue - 1)} 間，走進第 ${state.diceValue} 間合適的店吧！`
        : "按下按鈕擲一顆 1–6 點虛擬骰子";
      return `
        <div class="oracle-widget-box">
          <div class="dice-stage">
            <div class="dice-cube" id="oracle-dice-cube">${renderDicePips(state.diceValue)}</div>
            <div class="dice-result-text" id="oracle-dice-text">${escapeHtml(text)}</div>
            <button type="button" class="btn-primary" id="roll-dice-btn">🎲 擲一次命運骰子</button>
          </div>
        </div>
      `;
    }
    if (card.widget === "jp-card" && card.jpCard) {
      return `
        <div class="oracle-widget-box">
          <button type="button" class="btn-primary" id="oracle-open-jp-btn">🗣️ ${escapeHtml(card.jpCard.buttonLabel)}</button>
        </div>
      `;
    }
    if (card.widget === "timer") {
      const total = 20 * 60;
      const pct = state.timerSeconds / total;
      const radius = 56;
      const circumference = 2 * Math.PI * radius;
      const offset = circumference * (1 - pct);
      return `
        <div class="oracle-widget-box">
          <div class="timer-ring-wrap ${state.timerRunning ? "is-running" : ""}" id="timer-ring-wrap">
            <svg width="136" height="136" viewBox="0 0 136 136">
              <circle cx="68" cy="68" r="${radius}" fill="none" stroke="rgba(162,132,102,0.22)" stroke-width="7" />
              <circle id="timer-progress-circle" cx="68" cy="68" r="${radius}" fill="none" stroke="var(--matcha)" stroke-width="7" stroke-linecap="round"
                stroke-dasharray="${circumference.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"
                transform="rotate(-90 68 68)" />
            </svg>
            <div class="timer-digits">
              <span id="timer-digits-text">${formatTimer(state.timerSeconds)}</span>
              <span class="timer-sub">${state.timerRunning ? "散步尋覓中" : "20 分鐘散步"}</span>
            </div>
          </div>
          <div class="timer-controls">
            <button type="button" class="btn-primary" id="timer-toggle-btn">${state.timerRunning ? "⏸ 暫停" : "▶ 開始散步計時"}</button>
            <button type="button" class="btn-secondary" id="timer-reset-btn">重設</button>
          </div>
        </div>
      `;
    }
    return "";
  }

  function renderOracleTab() {
    const container = document.getElementById("panel-oracle");
    const cards = window.FOOD_ORACLE_CARDS;
    const activeCard = cards.find((c) => c.id === state.oracleDrawnId) || cards[0];

    container.innerHTML = `
      <header class="oracle-head">
        <h1 class="oracle-hand">What Should I Eat?</h1>
        <p class="oracle-sub">不想煩惱下一餐吃甚麼時，從木製卡盒抽一張命運美食卡吧（共 8 張，可放回重洗）。</p>
      </header>

      <div class="woodbox-stage" id="woodbox-stage">
        <img src="./assets/wood-cardbox.jpg" alt="水彩木製命運美食卡盒" class="woodbox-img" />
        <div class="woodbox-actions">
          <button type="button" class="btn-primary" id="draw-oracle-btn">✦ 抽一張命運美食卡</button>
          <button type="button" class="btn-secondary" id="reshuffle-oracle-btn">放回重洗 (${state.oracleDeck.length}/8)</button>
        </div>
      </div>

      ${
        state.oracleDrawnId
          ? `<div class="oracle-flip-scene">
              <div class="oracle-flip-card ${state.oracleFlipped ? "is-flipped" : ""}" id="oracle-flip-card">
                <div class="oracle-face oracle-face-back">
                  <div style="width:74px;height:74px;color:var(--orange);margin-bottom:8px;">${POSTMARK_SVG}</div>
                  <div style="font-family:var(--font-hand);font-size:26px;color:var(--ink);">Food Oracle</div>
                  <div style="font-size:13px;color:var(--ink-soft);">正在翻開命運卡⋯</div>
                </div>
                <div class="oracle-face oracle-face-front">
                  <span class="oracle-front-kicker">命運美食卡 · No.${escapeHtml(activeCard.num)}</span>
                  <h2 class="oracle-front-title">${escapeHtml(activeCard.title)}</h2>
                  <p class="oracle-front-sub">${escapeHtml(activeCard.subtitle)}</p>
                  <p class="body-copy">${escapeHtml(activeCard.body)}</p>
                  ${renderOracleWidget(activeCard)}
                </div>
              </div>
            </div>`
          : ""
      }

      <article class="paper-card">
        <h3 class="section-heading">卡盒裡的全部 8 張美食卡</h3>
        <p class="body-copy" style="font-size:13px;color:var(--ink-soft);">也可以直接點選任何一張打開使用內建小工具。</p>
        <div class="oracle-deck-grid">
          ${cards
            .map(
              (c) => `
            <button type="button" class="oracle-mini-card ${state.oracleDrawnId === c.id ? "is-active" : ""}" data-pick-oracle="${c.id}">
              <div class="oracle-mini-num">#${escapeHtml(c.num)}</div>
              <div class="oracle-mini-title">${escapeHtml(c.title)}</div>
              <div class="oracle-mini-sub">${escapeHtml(c.subtitle)}</div>
            </button>
          `
            )
            .join("")}
        </div>
      </article>
    `;
  }

  // =========================================================================
  // TAB 4：旅途小幫手（Travel Kit — 簡化 5 項＋60 間獨遊餐廳清單）
  // =========================================================================
  function getFilteredRestaurants() {
    let list = window.RESTAURANTS.slice();
    if (state.restCity !== "全部") {
      list = list.filter((r) => r.city === state.restCity);
    }
    if (state.restDistrict !== "全部") {
      list = list.filter((r) => r.district === state.restDistrict);
    }
    if (state.restCuisine !== "全部") {
      list = list.filter((r) => r.cuisine === state.restCuisine);
    }
    if (state.restWalkInOnly) {
      list = list.filter((r) => r.walkIn);
    }
    if (state.restBudgetSort === "asc") {
      list.sort((a, b) => a.budgetMin - b.budgetMin);
    } else if (state.restBudgetSort === "desc") {
      list.sort((a, b) => b.budgetMax - a.budgetMax);
    }
    return list;
  }

  function renderDiningSection() {
    const all = window.RESTAURANTS;
    const poolForDistricts = state.restCity === "全部" ? all : all.filter((r) => r.city === state.restCity);
    const districts = ["全部", ...Array.from(new Set(poolForDistricts.map((r) => r.district)))];
    const cuisines = ["全部", ...Array.from(new Set(all.map((r) => r.cuisine)))];
    const filtered = getFilteredRestaurants();
    const showKyotoNotice = state.restCity !== "大阪" && filtered.some((r) => r.city === "京都");

    return `
      <div class="kit-back-row">
        <button type="button" class="btn-secondary" data-kit-section="">← 返回旅途小幫手</button>
      </div>

      <article class="paper-card paper-card-warm">
        <span class="section-kicker">Solo Dining Guide</span>
        <h2 class="section-heading">🍜 獨遊餐廳清單（共 60 間）</h2>
        <p class="body-copy" style="font-size:13px;color:var(--ink-soft);">${escapeHtml(window.RESTAURANT_META.dietaryRules)}</p>

        <div class="filter-block">
          <div class="filter-label">城市</div>
          <div class="chip-scroll">
            ${["全部", "大阪", "京都"]
              .map(
                (city) =>
                  `<button type="button" class="filter-chip ${state.restCity === city ? "is-active" : ""}" data-rest-city="${city}">${city}</button>`
              )
              .join("")}
          </div>
        </div>

        <div class="filter-block">
          <div class="filter-label">區域篩選（District）</div>
          <div class="chip-scroll">
            ${districts
              .map(
                (d) =>
                  `<button type="button" class="filter-chip ${state.restDistrict === d ? "is-active" : ""}" data-rest-district="${escapeHtml(d)}">${escapeHtml(d === "全部" ? "全部區域" : d.replace(/^(大阪|京都)・/, ""))}</button>`
              )
              .join("")}
          </div>
        </div>

        <div class="filter-block">
          <div class="filter-label">料理類型（Food Type）</div>
          <div class="chip-scroll">
            ${cuisines
              .map(
                (c) =>
                  `<button type="button" class="filter-chip chip-matcha ${state.restCuisine === c ? "is-active" : ""}" data-rest-cuisine="${escapeHtml(c)}">${escapeHtml(c)}</button>`
              )
              .join("")}
          </div>
        </div>

        <div class="filter-block" style="margin-bottom:0;">
          <div class="filter-label">候位與預算排序</div>
          <div class="chip-scroll">
            <button type="button" class="filter-chip ${state.restWalkInOnly ? "is-active" : ""}" data-rest-walkin="1">
              免預約／現場排隊
            </button>
            <button type="button" class="filter-chip ${state.restBudgetSort === "asc" ? "is-active" : ""}" data-rest-sort="asc">
              預算由低至高 ↑
            </button>
            <button type="button" class="filter-chip ${state.restBudgetSort === "desc" ? "is-active" : ""}" data-rest-sort="desc">
              預算由高至低 ↓
            </button>
            ${
              state.restCity !== "全部" ||
              state.restDistrict !== "全部" ||
              state.restCuisine !== "全部" ||
              state.restWalkInOnly ||
              state.restBudgetSort !== "default"
                ? `<button type="button" class="filter-chip" data-rest-reset="1" style="border-style:dashed;color:var(--orange-deep);">✕ 重設篩選</button>`
                : ""
            }
          </div>
        </div>
      </article>

      ${showKyotoNotice ? `<div class="kyoto-yearend-notice">🍁 ${escapeHtml(window.RESTAURANT_META.kyotoNotice)}</div>` : ""}

      <div class="restaurant-count">符合條件：共 <strong>${filtered.length}</strong> 間餐廳</div>

      <div class="restaurant-list">
        ${
          filtered.length === 0
            ? `<article class="paper-card" style="text-align:center;">
                <p class="body-copy">這個組合暫時沒有符合的餐廳，試試切換回「全部」標籤吧！</p>
                <button type="button" class="btn-secondary" data-rest-reset="1">重設篩選條件</button>
              </article>`
            : filtered
                .map((r) => {
                  const fallbackMaps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    `${r.jpName} ${r.city} ${r.subDistrict}`
                  )}`;
                  const mapHref = r.mapsUrl || fallbackMaps;
                  return `
                    <article class="rest-card">
                      <div class="rest-top-tags">
                        <span class="rest-tag rest-tag-district">${escapeHtml(r.district)}</span>
                        <span class="rest-tag rest-tag-cuisine">${escapeHtml(r.cuisine)}</span>
                        <span class="rest-tag rest-tag-booking">${escapeHtml(r.booking)}</span>
                      </div>
                      <h3 class="rest-name">${escapeHtml(r.jpName)}</h3>
                      <div class="rest-zh">${escapeHtml(r.zhName)}</div>
                      <div class="rest-meta-grid">
                        <span>🪑 ${escapeHtml(r.soloFriendly)}</span>
                        <span>💴 ${escapeHtml(r.budget)}</span>
                        ${r.closed ? `<span>📅 公休：${escapeHtml(r.closed)}</span>` : ""}
                      </div>
                      ${r.mustOrder ? `<div class="rest-dish"><strong>推薦必點：</strong>${escapeHtml(r.mustOrder)}</div>` : ""}
                      ${r.review ? `<p class="rest-note">${escapeHtml(r.review)}</p>` : ""}
                      ${r.hours ? `<p class="rest-note" style="font-size:12px;color:var(--ink-muted);margin-top:-4px;">⏰ ${escapeHtml(r.hours)}${r.note ? ` · ${escapeHtml(r.note)}` : ""}</p>` : ""}
                      <div class="rest-actions">
                        <span class="rest-source">${escapeHtml(r.sourceTag)}</span>
                        <a href="${escapeHtml(mapHref)}" target="_blank" rel="noopener noreferrer" class="btn-soft-orange">📍 Google Maps 開啟 ↗</a>
                      </div>
                    </article>
                  `;
                })
                .join("")
        }
      </div>
    `;
  }

  function renderKitTab() {
    const container = document.getElementById("panel-kit");
    const kit = window.TRAVEL_KIT_DATA;
    const day1Unlocked = isTimeUnlocked(window.DAYS_DATA[0].unlockAt);

    // Day 1 解鎖前完全隱藏日文隨身卡（避免劇透）
    if (state.kitSection === "jp" && !day1Unlocked) {
      state.kitSection = null;
    }

    let bodyHtml = "";
    if (!state.kitSection) {
      let itemIdx = 0;
      bodyHtml = `
        <div class="kit-menu-list">
          <button type="button" class="kit-menu-card stagger-item" style="--stagger-i:${itemIdx++};" data-kit-section="dining">
            <span class="kit-icon-pill kit-icon-dining" aria-hidden="true">🍜</span>
            <span class="kit-menu-text">
              <span class="kit-menu-title">獨遊餐廳清單（60 間）</span>
              <span class="kit-menu-desc">大阪 31 間＋京都 29 間・清爽鹹食精選・一鍵導航</span>
            </span>
            <span style="color:var(--ink-muted);">›</span>
          </button>

          <button type="button" class="kit-menu-card stagger-item" style="--stagger-i:${itemIdx++};" data-kit-section="rail">
            <span class="kit-icon-pill kit-icon-rail" aria-hidden="true">🚇</span>
            <span class="kit-menu-text">
              <span class="kit-menu-title">鐵路圖</span>
              <span class="kit-menu-desc">大阪 Metro・京都地鐵・JR West 官方路線圖</span>
            </span>
            <span style="color:var(--ink-muted);">›</span>
          </button>

          ${
            day1Unlocked
              ? `<button type="button" class="kit-menu-card stagger-item" style="--stagger-i:${itemIdx++};" data-kit-section="jp">
                  <span class="kit-icon-pill kit-icon-jp" aria-hidden="true">🗣️</span>
                  <span class="kit-menu-text">
                    <span class="kit-menu-title">日文隨身卡</span>
                    <span class="kit-menu-desc">無糖可樂・走沙律醬・點餐與問路大字卡</span>
                  </span>
                  <span style="color:var(--ink-muted);">›</span>
                </button>`
              : ""
          }

          <button type="button" class="kit-menu-card stagger-item" style="--stagger-i:${itemIdx++};" data-kit-section="weather">
            <span class="kit-icon-pill kit-icon-weather" aria-hidden="true">☀️</span>
            <span class="kit-menu-text">
              <span class="kit-menu-title">天氣預報（tenki.jp）</span>
              <span class="kit-menu-desc">日本氣象協會 tenki.jp 區町村預報</span>
            </span>
            <span style="color:var(--ink-muted);">›</span>
          </button>

          <button type="button" class="kit-menu-card stagger-item" style="--stagger-i:${itemIdx++};" data-kit-section="info">
            <span class="kit-icon-pill kit-icon-info" aria-hidden="true">📍</span>
            <span class="kit-menu-text">
              <span class="kit-menu-title">重要資訊</span>
              <span class="kit-menu-desc">住宿區域・UO 航班・日本緊急聯絡電話</span>
            </span>
            <span style="color:var(--ink-muted);">›</span>
          </button>
        </div>
      `;
    } else if (state.kitSection === "dining") {
      bodyHtml = renderDiningSection();
    } else if (state.kitSection === "rail") {
      bodyHtml = `
        <div class="kit-back-row">
          <button type="button" class="btn-secondary" data-kit-section="">← 返回旅途小幫手</button>
        </div>
        <article class="paper-card paper-card-warm">
          <span class="section-kicker">Official Transit Maps</span>
          <h2 class="section-heading">🚇 關西官方鐵路與地鐵路線圖</h2>
          <p class="body-copy" style="font-size:13.5px;color:var(--ink-soft);">全部連結皆指向交通機構官方原圖，建議出發前在有 Wi-Fi 時開啟一次存進手機檔案夾方便離線放大。</p>
        </article>
        ${kit.railwayMaps
          .map(
            (m, idx) => `
          <article class="paper-card stagger-item" style="--stagger-i:${idx};">
            <span class="rest-tag rest-tag-district" style="margin-bottom:6px;display:inline-block;">${escapeHtml(m.tag)}</span>
            <h3 class="section-heading" style="font-size:15.5px;">${escapeHtml(m.title)}</h3>
            <p class="body-copy" style="font-size:13.5px;color:var(--ink-soft);">${escapeHtml(m.desc)}</p>
            <a href="${escapeHtml(m.url)}" target="_blank" rel="noopener noreferrer" class="btn-soft-orange">開啟官方路線圖 ↗</a>
          </article>
        `
          )
          .join("")}
      `;
    } else if (state.kitSection === "jp") {
      const visibleCategories = kit.phraseCategories
        .map((cat) => ({
          category: cat.category,
          cards: cat.cards.filter((jc) => isTimeUnlocked(jc.unlockAt))
        }))
        .filter((cat) => cat.cards.length > 0);

      bodyHtml = `
        <div class="kit-back-row">
          <button type="button" class="btn-secondary" data-kit-section="">← 返回旅途小幫手</button>
        </div>
        <article class="paper-card paper-card-warm">
          <span class="section-kicker">Show-to-Staff Cards</span>
          <h2 class="section-heading">🗣️ 日文隨身大字卡</h2>
          <p class="body-copy" style="font-size:13.5px;color:var(--ink-soft);">點選任何一張即可放大全畫面日文，直接轉給店員、司機或新朋友看。</p>
        </article>
        ${visibleCategories
          .map(
            (cat) => `
          <article class="paper-card">
            <h3 class="section-heading" style="font-size:15px;">${escapeHtml(cat.category)}</h3>
            ${cat.cards
              .map(
                (jc) => `
              <button type="button" class="jp-card-item" data-open-kit-jp-id="${escapeHtml(jc.id)}">
                <div>
                  <div class="jp-card-item-label">${escapeHtml(jc.label)}</div>
                  <div class="jp-card-item-preview">${escapeHtml(jc.jp.split("\n")[0])}</div>
                </div>
                <span style="color:var(--orange-deep);font-size:13px;font-weight:700;flex-shrink:0;">放大 ↗</span>
              </button>
            `
              )
              .join("")}
          </article>
        `
          )
          .join("")}
      `;
    } else if (state.kitSection === "weather") {
      bodyHtml = `
        <div class="kit-back-row">
          <button type="button" class="btn-secondary" data-kit-section="">← 返回旅途小幫手</button>
        </div>
        <article class="paper-card paper-card-warm">
          <span class="section-kicker">tenki.jp Forecast</span>
          <h2 class="section-heading">☀️ 每日天氣預報入口</h2>
          <p class="body-copy" style="font-size:13.5px;color:var(--ink-soft);">出發後點擊即可開啟日本氣象協會 tenki.jp 查看當日區町村天氣預報。</p>
        </article>
        <div class="checklist-stack">
          ${window.DAYS_DATA.map((d, idx) => {
            const unlocked = isTimeUnlocked(d.unlockAt);
            return `
              <article class="paper-card stagger-item" style="margin-bottom:0;padding:14px 16px;--stagger-i:${idx};">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
                  <strong>Day ${d.day} · ${escapeHtml(d.date)}</strong>
                  <span style="font-size:12px;color:var(--ink-muted);">${unlocked ? "已解鎖" : `🔒 ${escapeHtml(d.lockedHint)}`}</span>
                </div>
                <div class="weather-strip" style="margin-bottom:0;">
                  ${
                    unlocked
                      ? d.weather
                          .map(
                            (w) =>
                              `<a href="${escapeHtml(w.url)}" target="_blank" rel="noopener noreferrer" class="weather-chip">☀️ ${escapeHtml(w.label)} ↗</a>`
                          )
                          .join("")
                      : `<span class="weather-chip is-locked">🔒 抵達當日解鎖後顯示預測城市</span>`
                  }
                </div>
              </article>
            `;
          }).join("")}
        </div>
      `;
    } else if (state.kitSection === "info") {
      bodyHtml = `
        <div class="kit-back-row">
          <button type="button" class="btn-secondary" data-kit-section="">← 返回旅途小幫手</button>
        </div>
        ${kit.importantInfo
          .map(
            (block, idx) => `
          <article class="paper-card stagger-item" style="--stagger-i:${idx};">
            <h3 class="section-heading" style="font-size:15.5px;">${escapeHtml(block.title)}</h3>
            <ul class="card-bullets">
              ${block.items.map((it) => `<li>${escapeHtml(it)}</li>`).join("")}
            </ul>
          </article>
        `
          )
          .join("")}
      `;
    }

    container.innerHTML = `
      <div class="kit-banner-wrap">
        <img src="./assets/travel-kit-banner.jpg" alt="關西水彩富士山與鳥居" class="kit-banner-img" />
        <div class="wood-signboard">
          <h1 class="wood-signboard-title">旅途小幫手</h1>
          <p class="wood-signboard-sub">Travel Kit</p>
        </div>
      </div>
      ${bodyHtml}
    `;
  }

  // =========================================================================
  // 分頁切換與整體渲染
  // =========================================================================
  function switchTab(tabName) {
    state.activeTab = tabName;
    if (tabName !== "quests") stopCountdownTicker();
    else state.banterIndex = pickRandomBanter(state.banterIndex);
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      const match = panel.dataset.tab === tabName;
      panel.hidden = !match;
      panel.classList.toggle("is-active", match);
    });
    document.querySelectorAll(".nav-item").forEach((btn) => {
      const match = btn.dataset.nav === tabName;
      btn.classList.toggle("is-active", match);
      if (match) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });
    renderActiveTab();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderActiveTab() {
    updatePreviewBar();
    if (state.activeTab === "base") renderBaseTab();
    else if (state.activeTab === "quests") renderQuestsTab();
    else if (state.activeTab === "oracle") renderOracleTab();
    else if (state.activeTab === "kit") renderKitTab();
  }

  function updatePreviewBar() {
    const bar = document.getElementById("preview-bar");
    if (bar) bar.hidden = !state.previewMode;
  }

  // =========================================================================
  // 事件委派與微動畫控制
  // =========================================================================
  document.addEventListener("click", (e) => {
    const target = e.target.closest("button");
    if (!target) return;

    // 底部導覽列切換
    if (target.dataset.nav) {
      switchTab(target.dataset.nav);
      return;
    }

    // 跨分頁按鈕（例如 Day 6 跳命運美食卡）
    if (target.dataset.goTab) {
      switchTab(target.dataset.goTab);
      return;
    }

    // 秘密 Preview Mode（連點主標題 5 次；預覽進度獨立於沙盒，不影響正式進度）
    if (target.id === "secret-preview-trigger") {
      state.titleTapCount += 1;
      clearTimeout(state.titleTapTimer);
      state.titleTapTimer = setTimeout(() => {
        state.titleTapCount = 0;
      }, 1500);
      if (state.titleTapCount >= 5) {
        state.titleTapCount = 0;
        state.previewMode = !state.previewMode;
        state.previewPersisted = emptyPersisted();
        if (state.previewMode) {
          showToast("✦ 已開啟 Preview Mode（測試進度不影響正式紀錄）");
        } else {
          state.selectedDay = getInitialDay(state.realPersisted.selectedDay);
          if (state.kitSection === "jp" && !isTimeUnlocked(window.DAYS_DATA[0].unlockAt)) {
            state.kitSection = null;
          }
          showToast("已關閉 Preview Mode，回到正式紀錄");
        }
        renderActiveTab();
      }
      return;
    }

    if (target.id === "exit-preview-btn") {
      state.previewMode = false;
      state.previewPersisted = emptyPersisted();
      state.selectedDay = getInitialDay(state.realPersisted.selectedDay);
      if (state.kitSection === "jp" && !isTimeUnlocked(window.DAYS_DATA[0].unlockAt)) {
        state.kitSection = null;
      }
      const url = new URL(window.location.href);
      url.searchParams.delete("preview");
      window.history.replaceState({}, "", url.toString());
      showToast("已回到正式旅程時間鎖模式（預覽測試紀錄不保留）");
      renderActiveTab();
      return;
    }

    if (target.id === "dismiss-inapp-btn") {
      document.getElementById("inapp-banner").hidden = true;
      return;
    }

    // 關閉彈窗
    if (target.id === "stamp-close-btn") {
      document.getElementById("stamp-overlay").hidden = true;
      return;
    }
    if (target.id === "jp-modal-close" || target.id === "jp-modal-done") {
      document.getElementById("jp-modal").hidden = true;
      return;
    }

    // Tab 1 快捷卡切換
    if (target.dataset.baseView) {
      state.baseView = target.dataset.baseView;
      state.justCheckedId = null;
      state.compulsoryJustCompleted = false;
      renderBaseTab();
      return;
    }

    // 從總覽跳轉至指定 Day
    if (target.dataset.jumpDay) {
      state.selectedDay = Number(target.dataset.jumpDay);
      state.persisted.selectedDay = state.selectedDay;
      state.pendingConfirmCardId = null;
      saveState();
      switchTab("quests");
      return;
    }

    // 清單勾選（Day 0 與每晚睡前清單）
    if (target.dataset.checkId) {
      const id = target.dataset.checkId;
      const wasCompAllDone = getDay0CompulsoryStats().allDone;
      const nowChecked = !state.persisted.checkedItems[id];
      if (nowChecked) {
        state.persisted.checkedItems[id] = true;
        state.justCheckedId = id;
      } else {
        delete state.persisted.checkedItems[id];
        state.justCheckedId = null;
      }
      saveState();

      const nowCompAllDone = getDay0CompulsoryStats().allDone;
      if (!wasCompAllDone && nowCompAllDone) {
        state.compulsoryJustCompleted = true;
        state.persisted.stampedDays.day0 = true;
        saveState();
        renderActiveTab();
        setTimeout(() => {
          triggerStampCeremony("必要物品已確認 ✦", "護照、行動電源、攀石鞋與護踝都收妥了，祝你關西一路順風！");
        }, 380);
      } else {
        state.compulsoryJustCompleted = false;
        renderActiveTab();
      }
      return;
    }

    // Tab 2 切換 Day
    if (target.dataset.selectDay) {
      const nextDay = Number(target.dataset.selectDay);
      if (nextDay >= 1 && nextDay <= 9) {
        state.selectedDay = nextDay;
        state.persisted.selectedDay = nextDay;
        state.pendingConfirmCardId = null;
        state.justUnlockedCardId = null;
        state.banterIndex = pickRandomBanter(state.banterIndex);
        saveState();
        renderQuestsTab();
      }
      return;
    }

    // 倒數卡：換一句隨機搞笑對話（並輕彈對話泡泡與橘貓插畫）
    if (target.dataset.nextBanter) {
      state.banterIndex = pickRandomBanter(state.banterIndex);
      const list = window.COUNTDOWN_BANTER || [];
      const textEl = document.getElementById("banter-text");
      const bubbleEl = document.getElementById("banter-bubble");
      const polaroidEl = document.getElementById("countdown-polaroid");
      if (textEl && list.length) {
        textEl.textContent = list[state.banterIndex];
      }
      if (bubbleEl) {
        bubbleEl.classList.remove("is-popping");
        void bubbleEl.offsetWidth;
        bubbleEl.classList.add("is-popping");
      }
      if (polaroidEl) {
        polaroidEl.classList.remove("is-bouncing");
        void polaroidEl.offsetWidth;
        polaroidEl.classList.add("is-bouncing");
      }
      return;
    }

    // 倒數卡：先跳去 Day 0 出發準備清單
    if (target.dataset.jumpDay0) {
      state.baseView = "day0";
      switchTab("base");
      return;
    }

    // 展開／確認卡片
    if (target.dataset.toggleCard) {
      const cardId = target.dataset.toggleCard;
      const dayNum = Number(target.dataset.dayNum);
      const dayObj = window.DAYS_DATA.find((d) => d.day === dayNum);
      const cardIdx = dayObj ? dayObj.cards.findIndex((c) => c.id === cardId) : -1;
      const card = cardIdx >= 0 ? dayObj.cards[cardIdx] : null;
      if (!card) return;

      if (!isTimeUnlocked(card.unlockAt)) {
        const lockEl = document.querySelector(`[data-lock-target="${cardId}"]`);
        if (lockEl) {
          lockEl.classList.remove("lock-wobble");
          void lockEl.offsetWidth;
          lockEl.classList.add("lock-wobble");
        }
        const t = new Date(card.unlockAt);
        showToast(`這張驚喜卡將於 ${t.getMonth() + 1}/${t.getDate()} ${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")} JST 解鎖`);
        return;
      }

      const storedOpen = state.persisted.openedCards[cardId];
      const defaultFirstOpen = cardIdx === 0 && !card.confirmPrompt;
      const currentlyOpen = storedOpen === true || (storedOpen === undefined && defaultFirstOpen);

      if (currentlyOpen) {
        // 已開啟的卡片允許平滑收合（包含預設開啟的 Day 1 Card 01）
        state.persisted.openedCards[cardId] = false;
        state.justUnlockedCardId = null;
        saveState();
        renderQuestsTab();
        return;
      }

      if (card.confirmPrompt) {
        state.pendingConfirmCardId = state.pendingConfirmCardId === cardId ? null : cardId;
        renderQuestsTab();
      } else {
        state.persisted.openedCards[cardId] = true;
        state.justUnlockedCardId = cardId;
        saveState();
        renderQuestsTab();
      }
      return;
    }

    if (target.dataset.cancelConfirm) {
      state.pendingConfirmCardId = null;
      renderQuestsTab();
      return;
    }

    if (target.dataset.confirmOpen) {
      const cardId = target.dataset.confirmOpen;
      const dayNum = Number(target.dataset.dayNum);
      state.persisted.openedCards[cardId] = true;
      state.pendingConfirmCardId = null;
      state.justUnlockedCardId = cardId;
      saveState();
      renderQuestsTab();

      const dayObj = window.DAYS_DATA.find((d) => d.day === dayNum);
      const card = dayObj && dayObj.cards.find((c) => c.id === cardId);
      if (card && card.isBedtime && !state.persisted.stampedDays[`day${dayNum}`]) {
        state.persisted.stampedDays[`day${dayNum}`] = true;
        saveState();
        setTimeout(() => {
          renderQuestsTab();
          triggerStampCeremony(`Day ${dayNum} 鳥居郵戳已點亮`, `辛苦今天好好享受旅程的自己！晚安，little traveller 🍊`);
        }, 420);
      }
      return;
    }

    if (target.dataset.stampDay) {
      const dayNum = Number(target.dataset.stampDay);
      state.persisted.stampedDays[`day${dayNum}`] = true;
      saveState();
      renderQuestsTab();
      triggerStampCeremony(`Day ${dayNum} · KANSAI 郵戳`, `這一天所有的風景與微風，都已經收進你的橘光手帳裡。`);
      return;
    }

    // 卡片內大字日文按鈕
    if (target.dataset.openCardJp) {
      const [cardId, idxStr] = target.dataset.openCardJp.split(":");
      for (const d of window.DAYS_DATA) {
        const c = d.cards.find((x) => x.id === cardId);
        if (c && c.jpCards && c.jpCards[Number(idxStr)]) {
          openJpModal(c.jpCards[Number(idxStr)]);
          return;
        }
      }
      return;
    }

    // Tab 3 命運美食卡抽牌與互動
    if (target.id === "draw-oracle-btn") {
      if (state.oracleDeck.length === 0) {
        state.oracleDeck = window.FOOD_ORACLE_CARDS.map((c) => c.id);
        showToast("已自動將 8 張卡放回木盒重洗！");
      }
      const box = document.getElementById("woodbox-stage");
      if (box) {
        box.classList.remove("is-shuffling");
        void box.offsetWidth;
        box.classList.add("is-shuffling");
      }
      const pickIndex = Math.floor(Math.random() * state.oracleDeck.length);
      const pickedId = state.oracleDeck.splice(pickIndex, 1)[0];
      state.oracleDrawnId = pickedId;
      state.oracleFlipped = false;
      stopTimer();
      renderOracleTab();
      setTimeout(() => {
        state.oracleFlipped = true;
        const flipEl = document.getElementById("oracle-flip-card");
        if (flipEl) flipEl.classList.add("is-flipped");
      }, 280);
      return;
    }

    if (target.id === "reshuffle-oracle-btn") {
      state.oracleDeck = window.FOOD_ORACLE_CARDS.map((c) => c.id);
      state.oracleDrawnId = null;
      state.oracleFlipped = false;
      stopTimer();
      showToast("已將全部 8 張美食卡放回木盒重新洗牌 ✦");
      renderOracleTab();
      return;
    }

    if (target.dataset.pickOracle) {
      state.oracleDrawnId = target.dataset.pickOracle;
      state.oracleFlipped = true;
      stopTimer();
      renderOracleTab();
      const scene = document.querySelector(".oracle-flip-scene");
      if (scene) scene.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    if (target.id === "copy-ai-prompt-btn") {
      const card01 = window.FOOD_ORACLE_CARDS.find((c) => c.id === "fo-01");
      if (card01 && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(card01.promptText)
          .then(() => showToast("已複製 AI 找餐廳指令！打開 ChatGPT／Gemini 貼上即可"))
          .catch(() => showToast("請長按或手動複製指令"));
      } else {
        showToast("已準備好 AI 找餐廳條件，可直接詢問 ChatGPT／Gemini");
      }
      return;
    }

    if (target.id === "roll-dice-btn") {
      const cube = document.getElementById("oracle-dice-cube");
      if (cube) {
        cube.classList.remove("is-rolling");
        void cube.offsetWidth;
        cube.classList.add("is-rolling");
      }
      const val = Math.floor(Math.random() * 6) + 1;
      state.diceValue = val;
      state.diceRolled = true;
      setTimeout(() => {
        const c = document.getElementById("oracle-dice-cube");
        const t = document.getElementById("oracle-dice-text");
        if (c) c.innerHTML = renderDicePips(val);
        if (t) {
          t.textContent = `擲出了 ${val} 點！散步經過前 ${Math.max(0, val - 1)} 間，走進第 ${val} 間合適的店吧！`;
        }
      }, 320);
      return;
    }

    if (target.id === "oracle-open-jp-btn") {
      const card04 = window.FOOD_ORACLE_CARDS.find((c) => c.id === "fo-04");
      if (card04 && card04.jpCard) openJpModal(card04.jpCard);
      return;
    }

    if (target.id === "timer-toggle-btn") {
      if (state.timerRunning) stopTimer();
      else startTimer();
      renderOracleTab();
      return;
    }

    if (target.id === "timer-reset-btn") {
      stopTimer();
      state.timerSeconds = 20 * 60;
      renderOracleTab();
      return;
    }

    // Tab 4 旅途小幫手子頁面與餐廳篩選 Chips
    if (target.dataset.kitSection !== undefined) {
      state.kitSection = target.dataset.kitSection || null;
      renderKitTab();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (target.dataset.openKitJpId) {
      const targetId = target.dataset.openKitJpId;
      for (const cat of window.TRAVEL_KIT_DATA.phraseCategories) {
        const found = cat.cards.find((c) => c.id === targetId);
        if (found) {
          openJpModal(found);
          return;
        }
      }
      return;
    }

    if (target.dataset.restCity) {
      state.restCity = target.dataset.restCity;
      state.restDistrict = "全部";
      renderKitTab();
      return;
    }

    if (target.dataset.restDistrict) {
      state.restDistrict = target.dataset.restDistrict;
      renderKitTab();
      return;
    }

    if (target.dataset.restCuisine) {
      state.restCuisine = target.dataset.restCuisine;
      renderKitTab();
      return;
    }

    if (target.dataset.restWalkin) {
      state.restWalkInOnly = !state.restWalkInOnly;
      renderKitTab();
      return;
    }

    if (target.dataset.restSort) {
      state.restBudgetSort = state.restBudgetSort === target.dataset.restSort ? "default" : target.dataset.restSort;
      renderKitTab();
      return;
    }

    if (target.dataset.restReset) {
      state.restCity = "全部";
      state.restDistrict = "全部";
      state.restCuisine = "全部";
      state.restWalkInOnly = false;
      state.restBudgetSort = "default";
      renderKitTab();
      return;
    }
  });

  // 點擊遮罩空白處關閉彈窗
  document.getElementById("jp-modal").addEventListener("click", (e) => {
    if (e.target.id === "jp-modal") e.currentTarget.hidden = true;
  });
  document.getElementById("stamp-overlay").addEventListener("click", (e) => {
    if (e.target.id === "stamp-overlay") e.currentTarget.hidden = true;
  });

  // 鎖定日即時倒數計時器（每秒更新，歸零即自動解鎖）
  function startCountdownTicker(targetIso) {
    stopCountdownTicker();
    const targetMs = new Date(targetIso).getTime();
    state.countdownInterval = setInterval(() => {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        stopCountdownTicker();
        if (state.activeTab === "quests") renderQuestsTab();
        return;
      }
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);

      const dEl = document.getElementById("cd-days");
      const hEl = document.getElementById("cd-hours");
      const mEl = document.getElementById("cd-mins");
      const sEl = document.getElementById("cd-secs");
      const bigEl = document.getElementById("cd-big-days");
      if (dEl) dEl.textContent = String(days).padStart(2, "0");
      if (hEl) hEl.textContent = String(hours).padStart(2, "0");
      if (mEl) mEl.textContent = String(mins).padStart(2, "0");
      if (sEl) sEl.textContent = String(secs).padStart(2, "0");
      if (bigEl) bigEl.textContent = days > 0 ? `還有 ${days} 天` : "不到 24 小時！";
    }, 1000);
  }

  function stopCountdownTicker() {
    if (state.countdownInterval) {
      clearInterval(state.countdownInterval);
      state.countdownInterval = null;
    }
  }

  // 20 分鐘散步計時器
  function startTimer() {
    if (state.timerSeconds <= 0) state.timerSeconds = 20 * 60;
    state.timerRunning = true;
    clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
      state.timerSeconds -= 1;
      if (state.timerSeconds <= 0) {
        state.timerSeconds = 0;
        stopTimer();
        showToast("20 分鐘散步時間到啦！推門走進剛剛最吸引你的那間店吧 🍊");
        if (state.activeTab === "oracle") renderOracleTab();
        return;
      }
      const digits = document.getElementById("timer-digits-text");
      const circle = document.getElementById("timer-progress-circle");
      if (digits) digits.textContent = formatTimer(state.timerSeconds);
      if (circle) {
        const circumference = 2 * Math.PI * 56;
        const offset = circumference * (1 - state.timerSeconds / (20 * 60));
        circle.setAttribute("stroke-dashoffset", offset.toFixed(1));
      }
    }, 1000);
  }

  function stopTimer() {
    state.timerRunning = false;
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }

  // 偵測 WhatsApp / LINE / IG / FB 內建瀏覽器
  function detectInAppBrowser() {
    const ua = navigator.userAgent || "";
    const isInApp = /Line\/|Instagram|FBAN|FBAV|WhatsApp|MicroMessenger/i.test(ua);
    if (isInApp) {
      const banner = document.getElementById("inapp-banner");
      if (banner) banner.hidden = false;
    }
  }

  // 註冊相對路徑 Service Worker（GitHub Pages 子路徑防雷）
  function registerServiceWorker() {
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(() => {});
      });
    }
  }

  // 初始化
  detectInAppBrowser();
  registerServiceWorker();
  renderActiveTab();
})();
