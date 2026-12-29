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

  // 10 枚專屬旅程主題手繪風 SVG 郵戳（Day 0 行前準備 + Day 1–9 各日專屬圖騰）
  function getStampSvg(stampKey) {
    const meta = (window.DAILY_STAMPS && window.DAILY_STAMPS[stampKey]) || null;
    if (!meta) return POSTMARK_SVG;

    const topDate = escapeHtml(meta.date);
    const botLabel = escapeHtml(meta.enLabel);
    const key = meta.key;

    if (key === "day0") {
      // Day 0：行前行李箱＋小飛機圓角票券章
      return `
        <svg viewBox="0 0 180 180" class="torii-stamp-svg" aria-hidden="true">
          <rect x="14" y="20" width="152" height="140" rx="26" fill="none" stroke="currentColor" stroke-width="3.2" stroke-dasharray="7 3.5" />
          <rect x="24" y="30" width="132" height="120" rx="18" fill="none" stroke="currentColor" stroke-width="1.4" />
          <text x="90" y="51" text-anchor="middle" font-size="10.5" letter-spacing="2.4" fill="currentColor" font-family="serif">${topDate}</text>
          <rect x="64" y="72" width="52" height="40" rx="7" fill="none" stroke="currentColor" stroke-width="3.4" />
          <path d="M78 72 V64 Q78 59 83 59 H97 Q102 59 102 64 V72" fill="none" stroke="currentColor" stroke-width="3" />
          <path d="M76 72 V112 M104 72 V112" fill="none" stroke="currentColor" stroke-width="2" />
          <path d="M126 62 L140 56 L133 70 L130 65 Z" fill="currentColor" />
          <path d="M40 116 Q60 122 80 116 T120 116 T142 116" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 3" />
          <text x="90" y="138" text-anchor="middle" font-size="12" letter-spacing="2.4" fill="currentColor" font-family="serif" font-weight="700">${botLabel}</text>
        </svg>
      `;
    }

    if (key === "day1") {
      // Day 1：啟程大阪 · 客機＋羅盤星芒雙圓郵戳
      return `
        <svg viewBox="0 0 180 180" class="torii-stamp-svg" aria-hidden="true">
          <circle cx="90" cy="90" r="80" fill="none" stroke="currentColor" stroke-width="3.2" stroke-dasharray="6 3" />
          <circle cx="90" cy="90" r="69" fill="none" stroke="currentColor" stroke-width="1.4" />
          <text x="90" y="45" text-anchor="middle" font-size="10.5" letter-spacing="2.2" fill="currentColor" font-family="serif">${topDate}</text>
          <path d="M48 96 L96 82 L128 65 Q134 62 132 69 L106 90 L118 110 L108 113 L92 96 L68 103 L64 114 L56 113 L60 100 L48 96 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" />
          <path d="M54 64 L57 71 L64 74 L57 77 L54 84 L51 77 L44 74 L51 71 Z" fill="currentColor" opacity="0.75" />
          <path d="M46 122 Q90 129 134 122" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3" />
          <text x="90" y="145" text-anchor="middle" font-size="12.5" letter-spacing="2.8" fill="currentColor" font-family="serif" font-weight="700">${botLabel}</text>
        </svg>
      `;
    }

    if (key === "day2") {
      // Day 2：海之京都 · 伊根舟屋＋海鷗與海浪郵戳
      return `
        <svg viewBox="0 0 180 180" class="torii-stamp-svg" aria-hidden="true">
          <circle cx="90" cy="90" r="80" fill="none" stroke="currentColor" stroke-width="3.2" />
          <circle cx="90" cy="90" r="71" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5 3" />
          <text x="90" y="44" text-anchor="middle" font-size="10.5" letter-spacing="2.2" fill="currentColor" font-family="serif">${topDate}</text>
          <path d="M56 84 L90 61 L124 84" fill="none" stroke="currentColor" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M64 81 V105 H116 V81" fill="none" stroke="currentColor" stroke-width="3" />
          <path d="M80 105 V91 H100 V105" fill="none" stroke="currentColor" stroke-width="2.4" />
          <path d="M114 60 Q120 54 126 60 Q131 54 136 60" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          <path d="M44 114 Q58 108 72 114 T100 114 T128 114 T138 112" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" />
          <path d="M52 123 Q66 118 80 123 T108 123 T128 123" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" opacity="0.8" />
          <text x="90" y="146" text-anchor="middle" font-size="11.5" letter-spacing="2.2" fill="currentColor" font-family="serif" font-weight="700">${botLabel}</text>
        </svg>
      `;
    }

    if (key === "day3") {
      // Day 3：平安夜驚喜 · 聖誕樹星芒＋暖湯蒸氣八角印章
      return `
        <svg viewBox="0 0 180 180" class="torii-stamp-svg" aria-hidden="true">
          <polygon points="90,10 146,34 170,90 146,146 90,170 34,146 10,90 34,34" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" />
          <polygon points="90,20 139,41 160,90 139,139 90,160 41,139 20,90 41,41" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 3" />
          <text x="90" y="45" text-anchor="middle" font-size="10.5" letter-spacing="2.2" fill="currentColor" font-family="serif">${topDate}</text>
          <path d="M90 54 L93 61 L100 61 L94 65 L96 72 L90 68 L84 72 L86 65 L80 61 L87 61 Z" fill="currentColor" />
          <path d="M90 71 L70 95 H81 L64 114 H116 L99 95 H110 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" />
          <path d="M90 114 V123 M82 123 H98" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
          <path d="M52 88 Q48 80 53 73 M128 88 Q124 80 129 73" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.7" />
          <text x="90" y="144" text-anchor="middle" font-size="12" letter-spacing="2.8" fill="currentColor" font-family="serif" font-weight="700">${botLabel}</text>
        </svg>
      `;
    }

    if (key === "day4") {
      // Day 4：神戶聖誕夜 · 神戶港塔＋夜空煙花綻放
      return `
        <svg viewBox="0 0 180 180" class="torii-stamp-svg" aria-hidden="true">
          <circle cx="90" cy="90" r="80" fill="none" stroke="currentColor" stroke-width="3.2" stroke-dasharray="8 3" />
          <circle cx="90" cy="90" r="70" fill="none" stroke="currentColor" stroke-width="1.5" />
          <text x="90" y="44" text-anchor="middle" font-size="10.5" letter-spacing="2.2" fill="currentColor" font-family="serif">${topDate}</text>
          <path d="M77 62 H103 L96 89 L105 117 H75 L84 89 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" />
          <path d="M80 73 H100 M82 89 H98 M78 104 H102 M90 54 V62" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          <path d="M54 68 L62 76 M62 68 L54 76 M58 64 V80 M50 72 H66" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          <path d="M122 66 L130 74 M130 66 L122 74 M126 62 V78 M118 70 H134" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          <path d="M46 121 H134" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          <text x="90" y="145" text-anchor="middle" font-size="11.2" letter-spacing="2" fill="currentColor" font-family="serif" font-weight="700">${botLabel}</text>
        </svg>
      `;
    }

    if (key === "day5") {
      // Day 5：岩壁與漫步 · 抱石岩點＋粉筆星芒方圓印
      return `
        <svg viewBox="0 0 180 180" class="torii-stamp-svg" aria-hidden="true">
          <rect x="15" y="15" width="150" height="150" rx="34" fill="none" stroke="currentColor" stroke-width="3.2" />
          <rect x="24" y="24" width="132" height="132" rx="26" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5 3" />
          <text x="90" y="46" text-anchor="middle" font-size="10.5" letter-spacing="2.2" fill="currentColor" font-family="serif">${topDate}</text>
          <path d="M52 115 L76 66 L96 92 L110 74 L130 115 Z" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round" />
          <circle cx="76" cy="88" r="4.5" fill="none" stroke="currentColor" stroke-width="2.4" />
          <circle cx="107" cy="96" r="4.5" fill="none" stroke="currentColor" stroke-width="2.4" />
          <circle cx="91" cy="105" r="3.5" fill="currentColor" />
          <path d="M54 64 L59 69 M124 62 L119 67 M90 54 V60" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          <text x="90" y="142" text-anchor="middle" font-size="11" letter-spacing="1.8" fill="currentColor" font-family="serif" font-weight="700">${botLabel}</text>
        </svg>
      `;
    }

    if (key === "day6") {
      // Day 6：朱紅古都 · 伏見稻荷千本鳥居郵戳
      return `
        <svg viewBox="0 0 180 180" class="torii-stamp-svg" aria-hidden="true">
          <circle cx="90" cy="90" r="80" fill="none" stroke="currentColor" stroke-width="3.2" stroke-dasharray="6 3" />
          <circle cx="90" cy="90" r="70" fill="none" stroke="currentColor" stroke-width="1.5" />
          <text x="90" y="45" text-anchor="middle" font-size="10.5" letter-spacing="2.2" fill="currentColor" font-family="serif">${topDate}</text>
          <path d="M46 66 Q90 75 134 66" fill="none" stroke="currentColor" stroke-width="5.2" stroke-linecap="round" />
          <path d="M55 81 H125" fill="none" stroke="currentColor" stroke-width="3.8" stroke-linecap="round" />
          <path d="M66 71 V119 M114 71 V119 M90 71 V81" fill="none" stroke="currentColor" stroke-width="4.4" stroke-linecap="round" />
          <path d="M74 91 H106 M79 91 V119 M101 91 V119" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" opacity="0.72" />
          <text x="90" y="145" text-anchor="middle" font-size="11.2" letter-spacing="2" fill="currentColor" font-family="serif" font-weight="700">${botLabel}</text>
        </svg>
      `;
    }

    if (key === "day7") {
      // Day 7：嵐山竹風 · 竹林枝葉＋彎月雅印
      return `
        <svg viewBox="0 0 180 180" class="torii-stamp-svg" aria-hidden="true">
          <circle cx="90" cy="90" r="80" fill="none" stroke="currentColor" stroke-width="3" />
          <circle cx="90" cy="90" r="70" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 3" />
          <text x="90" y="45" text-anchor="middle" font-size="10.5" letter-spacing="2.2" fill="currentColor" font-family="serif">${topDate}</text>
          <path d="M72 58 V120 M94 55 V120 M114 64 V120" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" />
          <path d="M67 78 H77 M67 99 H77 M89 74 H99 M89 96 H99 M109 84 H119 M109 104 H119" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
          <path d="M72 78 Q58 72 54 63 Q64 66 72 78 Z M94 74 Q108 67 112 58 Q102 62 94 74 Z M114 84 Q128 79 133 73 Q123 76 114 84 Z" fill="currentColor" opacity="0.78" />
          <path d="M52 104 A10 10 0 1 1 61 90 A7.5 7.5 0 1 0 52 104 Z" fill="currentColor" opacity="0.6" />
          <text x="90" y="145" text-anchor="middle" font-size="11.5" letter-spacing="2.2" fill="currentColor" font-family="serif" font-weight="700">${botLabel}</text>
        </svg>
      `;
    }

    if (key === "day8") {
      // Day 8：宇治茶韻 · 現刷抹茶碗＋翻開書頁雅印
      return `
        <svg viewBox="0 0 180 180" class="torii-stamp-svg" aria-hidden="true">
          <circle cx="90" cy="90" r="80" fill="none" stroke="currentColor" stroke-width="3.2" stroke-dasharray="7 3" />
          <circle cx="90" cy="90" r="70" fill="none" stroke="currentColor" stroke-width="1.4" />
          <text x="90" y="45" text-anchor="middle" font-size="10.5" letter-spacing="2.2" fill="currentColor" font-family="serif">${topDate}</text>
          <path d="M78 65 Q75 58 80 54 M90 64 Q87 56 92 52 M102 65 Q99 58 104 54" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          <path d="M58 74 H122 C122 98 108 112 90 112 C72 112 58 98 58 74 Z" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round" />
          <path d="M75 112 V119 H105 V112" fill="none" stroke="currentColor" stroke-width="2.8" />
          <path d="M62 84 Q76 88 90 84 T118 84" fill="none" stroke="currentColor" stroke-width="1.8" opacity="0.7" />
          <text x="90" y="145" text-anchor="middle" font-size="10.8" letter-spacing="1.8" fill="currentColor" font-family="serif" font-weight="700">${botLabel}</text>
        </svg>
      `;
    }

    // Day 9：滿載橘光 · 清水古塔剪影＋橘光日落圓印
    return `
      <svg viewBox="0 0 180 180" class="torii-stamp-svg" aria-hidden="true">
        <circle cx="90" cy="90" r="80" fill="none" stroke="currentColor" stroke-width="3.4" />
        <circle cx="90" cy="90" r="70" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 3" />
        <text x="90" y="44" text-anchor="middle" font-size="10.5" letter-spacing="2.2" fill="currentColor" font-family="serif">${topDate}</text>
        <circle cx="116" cy="70" r="10" fill="none" stroke="currentColor" stroke-width="2.4" />
        <path d="M90 53 V62 M74 68 L90 61 L106 68 M78 68 V79 H102 V68 M67 85 L90 77 L113 85 M73 85 V98 H107 V85 M60 104 L90 95 L120 104 M68 104 V117 H112 V104" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M46 118 Q90 124 134 118" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        <text x="90" y="145" text-anchor="middle" font-size="11.2" letter-spacing="2.2" fill="currentColor" font-family="serif" font-weight="700">${botLabel}</text>
      </svg>
    `;
  }

  // =========================================================================
  // Local-First ＋ Firebase Firestore REST API 雙文件同步（零外部 SDK）
  // =========================================================================
  const FIREBASE_PROJECT_ID = "kansai-trip-19402";
  const FIREBASE_API_KEY = "AIzaSyA2FJBM5yy1q60Z2cyHjf61cBwg-Zpy2ug";
  const PROGRESS_DOC = "kansai_2026_x7k9_progress";
  const PLANNER_DOC = "kansai_2026_x7k9_planner";
  const PLANNER_CACHE_KEY = "kansai_planner_cache_v1";
  const PENDING_SYNC_KEY = "kansai_pending_sync_v1";
  const FIRESTORE_BASE = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents/trips`;

  function getMockTimeMs() {
    const raw = new URLSearchParams(window.location.search).get("mockTime");
    if (!raw) return null;
    const ms = new Date(raw).getTime();
    return isNaN(ms) ? null : ms;
  }

  const MOCK_TIME_MS = getMockTimeMs();
  function getNowMs() {
    return MOCK_TIME_MS !== null ? MOCK_TIME_MS : Date.now();
  }

  function emptyPlannerData() {
    return {
      plannerNote: "",
      forceUnlock: "",
      reviewTitle: "",
      reviewKeywords: "",
      reviewSummary: "",
      reviewClosing: ""
    };
  }

  function loadPlannerCache() {
    try {
      const raw = localStorage.getItem(PLANNER_CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return { ...emptyPlannerData(), ...(parsed || {}) };
      }
    } catch (_) {}
    return emptyPlannerData();
  }

  function savePlannerCache(data) {
    try {
      localStorage.setItem(PLANNER_CACHE_KEY, JSON.stringify(data));
    } catch (_) {}
  }

  let plannerData = loadPlannerCache();

  function getForceUnlockedSet() {
    const raw = (plannerData && plannerData.forceUnlock) || "";
    return new Set(
      String(raw)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    );
  }

  function isCardForceUnlocked(cardId) {
    if (!cardId) return false;
    return getForceUnlockedSet().has(cardId);
  }

  function isDayForceUnlocked(dayObj) {
    if (!dayObj || !dayObj.cards) return false;
    const set = getForceUnlockedSet();
    if (!set.size) return false;
    return dayObj.cards.some((c) => set.has(c.id));
  }

  function isDayUnlocked(dayObj) {
    if (!dayObj) return false;
    return isTimeUnlocked(dayObj.unlockAt) || isDayForceUnlocked(dayObj);
  }

  // 載入與保存本地狀態（正式模式與 Preview/mockTime 模式完全隔離，測試絕不污染正式進度！）
  function emptyPersisted() {
    return {
      checkedItems: {},
      openedCards: {},
      stampedDays: {},
      dropoffResults: {},
      dropoffSpoilerOpen: {},
      restWishlist: {},
      restVisited: {},
      kobeChallenge: { item: "", rating: 0, review: "" },
      gratitudeNotes: {},
      selectedDay: null,
      updatedAt: ""
    };
  }

  function normalizePersistedShape(data) {
    const base = emptyPersisted();
    const src = data && typeof data === "object" ? data : {};
    const kobe = src.kobeChallenge && typeof src.kobeChallenge === "object" ? src.kobeChallenge : {};
    const grat = {};
    if (src.gratitudeNotes && typeof src.gratitudeNotes === "object") {
      Object.keys(src.gratitudeNotes).forEach((k) => {
        const arr = Array.isArray(src.gratitudeNotes[k]) ? src.gratitudeNotes[k] : ["", "", ""];
        grat[k] = [String(arr[0] || ""), String(arr[1] || ""), String(arr[2] || "")];
      });
    }
    return {
      checkedItems: { ...(src.checkedItems || {}) },
      openedCards: { ...(src.openedCards || {}) },
      stampedDays: { ...(src.stampedDays || {}) },
      dropoffResults: { ...(src.dropoffResults || {}) },
      dropoffSpoilerOpen: { ...(src.dropoffSpoilerOpen || {}) },
      restWishlist: { ...(src.restWishlist || {}) },
      restVisited: { ...(src.restVisited || {}) },
      kobeChallenge: {
        item: String(kobe.item || ""),
        rating: Math.max(0, Math.min(5, Number(kobe.rating) || 0)),
        review: String(kobe.review || "")
      },
      gratitudeNotes: grat,
      selectedDay: src.selectedDay || base.selectedDay,
      updatedAt: typeof src.updatedAt === "string" ? src.updatedAt : ""
    };
  }

  function sanitizeRealState(data) {
    const cleaned = normalizePersistedShape(data);
    let mutated = false;
    const forceSet = getForceUnlockedSet();
    // 自動清除過去曾在預覽模式誤存入的「尚未解鎖日」郵戳與開卡紀錄（保留遠端 forceUnlock 卡片）
    for (const d of window.DAYS_DATA) {
      const actuallyUnlocked = getNowMs() >= new Date(d.unlockAt).getTime();
      const dayForced = d.cards.some((c) => forceSet.has(c.id));
      if (!actuallyUnlocked && !dayForced) {
        if (cleaned.stampedDays[`day${d.day}`]) {
          delete cleaned.stampedDays[`day${d.day}`];
          mutated = true;
        }
        for (const c of d.cards) {
          if (cleaned.openedCards[c.id]) {
            delete cleaned.openedCards[c.id];
            mutated = true;
          }
          if (cleaned.dropoffResults[c.id]) {
            delete cleaned.dropoffResults[c.id];
            mutated = true;
          }
          if (cleaned.dropoffSpoilerOpen[c.id]) {
            delete cleaned.dropoffSpoilerOpen[c.id];
            mutated = true;
          }
        }
      }
    }
    if (mutated && MOCK_TIME_MS === null) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cleaned));
      } catch (_) {}
    }
    return cleaned;
  }

  function getMaineCoonStrike() {
    const cfg = window.TEMP_MAINE_COON_STRIKE;
    return cfg && cfg.enabled ? cfg : null;
  }

  function isStrikeLockdown() {
    return !state.previewMode && MOCK_TIME_MS === null && !!getMaineCoonStrike();
  }

  function isWriteProtectedMode() {
    return state.previewMode || MOCK_TIME_MS !== null;
  }

  function loadRealState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return sanitizeRealState(JSON.parse(raw));
    } catch (_) {}
    return emptyPersisted();
  }

  function setPendingSync(flag) {
    try {
      if (flag) localStorage.setItem(PENDING_SYNC_KEY, "1");
      else localStorage.removeItem(PENDING_SYNC_KEY);
    } catch (_) {}
  }

  function hasPendingSync() {
    try {
      return localStorage.getItem(PENDING_SYNC_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  let syncDebounceTimer = null;
  function scheduleCloudSync() {
    if (isWriteProtectedMode()) return;
    setPendingSync(true);
    clearTimeout(syncDebounceTimer);
    syncDebounceTimer = setTimeout(() => {
      pushProgressToFirestore();
    }, 500);
  }

  async function pushProgressToFirestore() {
    if (isWriteProtectedMode()) return;
    if (typeof fetch === "undefined") return;
    const payload = state.realPersisted;
    const updatedAt = payload.updatedAt || new Date().toISOString();
    payload.updatedAt = updatedAt;
    const url = `${FIRESTORE_BASE}/${PROGRESS_DOC}?key=${encodeURIComponent(FIREBASE_API_KEY)}&updateMask.fieldPaths=stateJson&updateMask.fieldPaths=updatedAt`;
    try {
      const res = await fetch(url, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields: {
            stateJson: { stringValue: JSON.stringify(payload) },
            updatedAt: { stringValue: updatedAt }
          }
        })
      });
      if (res && res.ok) {
        setPendingSync(false);
      } else {
        setPendingSync(true);
      }
    } catch (_) {
      setPendingSync(true);
    }
  }

  function isTypingInFormField() {
    const el = document.activeElement;
    if (!el) return false;
    const tag = (el.tagName || "").toUpperCase();
    return tag === "INPUT" || tag === "TEXTAREA";
  }

  function hasMeaningfulProgress(p) {
    if (!p || typeof p !== "object") return false;
    const countKeys = (obj) => (obj && typeof obj === "object" ? Object.keys(obj).length : 0);
    if (
      countKeys(p.checkedItems) > 0 ||
      countKeys(p.openedCards) > 0 ||
      countKeys(p.stampedDays) > 0 ||
      countKeys(p.dropoffResults) > 0 ||
      countKeys(p.restWishlist) > 0 ||
      countKeys(p.restVisited) > 0
    ) {
      return true;
    }
    const kobe = p.kobeChallenge || {};
    if (String(kobe.item || "").trim() || String(kobe.review || "").trim() || Number(kobe.rating) > 0) {
      return true;
    }
    const grat = p.gratitudeNotes || {};
    for (const k of Object.keys(grat)) {
      const arr = Array.isArray(grat[k]) ? grat[k] : [];
      if (arr.some((s) => String(s || "").trim())) return true;
    }
    return false;
  }

  function mergePersistedStates(newer, older) {
    const a = normalizePersistedShape(newer);
    const b = normalizePersistedShape(older);
    const mergeChecklist = (aMap, bMap) => {
      // 若較新的一方是空白而另一方有紀錄，保留有紀錄的那方，防止空白裝置誤洗清單
      if (Object.keys(aMap).length === 0 && Object.keys(bMap).length > 0) {
        return { ...bMap };
      }
      return { ...aMap };
    };
    const gratKeys = new Set([...Object.keys(b.gratitudeNotes), ...Object.keys(a.gratitudeNotes)]);
    const mergedGrat = {};
    gratKeys.forEach((k) => {
      const aArr = a.gratitudeNotes[k] || ["", "", ""];
      const bArr = b.gratitudeNotes[k] || ["", "", ""];
      mergedGrat[k] = [0, 1, 2].map((i) => {
        const av = String(aArr[i] || "");
        const bv = String(bArr[i] || "");
        return av.trim() ? av : bv;
      });
    });
    return {
      checkedItems: mergeChecklist(a.checkedItems, b.checkedItems),
      openedCards: { ...b.openedCards, ...a.openedCards },
      stampedDays: { ...b.stampedDays, ...a.stampedDays },
      dropoffResults: { ...b.dropoffResults, ...a.dropoffResults },
      dropoffSpoilerOpen: { ...b.dropoffSpoilerOpen, ...a.dropoffSpoilerOpen },
      restWishlist: mergeChecklist(a.restWishlist, b.restWishlist),
      restVisited: mergeChecklist(a.restVisited, b.restVisited),
      kobeChallenge: {
        item: a.kobeChallenge.item.trim() ? a.kobeChallenge.item : b.kobeChallenge.item,
        rating: a.kobeChallenge.rating || b.kobeChallenge.rating,
        review: a.kobeChallenge.review.trim() ? a.kobeChallenge.review : b.kobeChallenge.review
      },
      gratitudeNotes: mergedGrat,
      selectedDay: a.selectedDay || b.selectedDay,
      updatedAt: a.updatedAt || b.updatedAt
    };
  }

  async function fetchProgressFromFirestore() {
    if (isWriteProtectedMode()) return;
    if (typeof fetch === "undefined") return;
    const url = `${FIRESTORE_BASE}/${PROGRESS_DOC}?key=${encodeURIComponent(FIREBASE_API_KEY)}`;
    try {
      const res = await fetch(url, { method: "GET", cache: "no-store" });
      if (!res || !res.ok) {
        if (hasPendingSync() || (res && res.status === 404 && hasMeaningfulProgress(state.realPersisted))) {
          pushProgressToFirestore();
        }
        return;
      }
      const doc = await res.json();
      const fields = (doc && doc.fields) || {};
      const cloudJson = fields.stateJson && fields.stateJson.stringValue;
      const cloudUpdatedAt = (fields.updatedAt && fields.updatedAt.stringValue) || "";
      const localUpdatedAt = state.realPersisted.updatedAt || "";

      const cloudMs = cloudUpdatedAt ? new Date(cloudUpdatedAt).getTime() : 0;
      const localMs = localUpdatedAt ? new Date(localUpdatedAt).getTime() : 0;

      if (cloudJson) {
        try {
          const parsed = JSON.parse(cloudJson);
          parsed.updatedAt = cloudUpdatedAt;
          const cleanCloud = sanitizeRealState(parsed);
          const cleanLocal = sanitizeRealState(state.realPersisted);
          const cloudIsNewer = cloudMs > localMs;
          const merged = sanitizeRealState(
            cloudIsNewer
              ? mergePersistedStates(cleanCloud, cleanLocal)
              : mergePersistedStates(cleanLocal, cleanCloud)
          );
          const localChanged = JSON.stringify(merged) !== JSON.stringify(cleanLocal);
          const cloudNeedsRestore = JSON.stringify(merged) !== JSON.stringify(cleanCloud);
          if (localChanged) {
            state.realPersisted = merged;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
            if (!isTypingInFormField()) {
              renderActiveTab();
              if (state.wrappedOpen) renderWrappedModal();
            }
          }
          if (cloudNeedsRestore && hasMeaningfulProgress(merged)) {
            state.realPersisted.updatedAt = new Date().toISOString();
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state.realPersisted));
            pushProgressToFirestore();
          } else if (hasPendingSync() && localMs >= cloudMs) {
            pushProgressToFirestore();
          } else {
            setPendingSync(false);
          }
        } catch (_) {}
      } else if (hasPendingSync() || hasMeaningfulProgress(state.realPersisted)) {
        pushProgressToFirestore();
      }
    } catch (_) {
      // 離線或網路失敗時靜默保持 Local-First，絕不跳錯誤視窗
    }
  }

  async function fetchPlannerFromFirestore() {
    if (typeof fetch === "undefined") return;
    const url = `${FIRESTORE_BASE}/${PLANNER_DOC}?key=${encodeURIComponent(FIREBASE_API_KEY)}`;
    try {
      const res = await fetch(url, { method: "GET", cache: "no-store" });
      if (!res || !res.ok) return;
      const doc = await res.json();
      const fields = (doc && doc.fields) || {};
      const readStr = (k) => (fields[k] && typeof fields[k].stringValue === "string" ? fields[k].stringValue : "");
      const next = {
        plannerNote: readStr("plannerNote"),
        forceUnlock: readStr("forceUnlock"),
        reviewTitle: readStr("reviewTitle"),
        reviewKeywords: readStr("reviewKeywords"),
        reviewSummary: readStr("reviewSummary"),
        reviewClosing: readStr("reviewClosing")
      };
      const prevNote = (plannerData && plannerData.plannerNote ? String(plannerData.plannerNote) : "").trim();
      const nextNote = (next.plannerNote || "").trim();
      const noteChanged = nextNote !== prevNote;
      const changed = JSON.stringify(next) !== JSON.stringify(plannerData);
      plannerData = next;
      savePlannerCache(next);
      if (noteChanged && nextNote && !isStrikeLockdown()) {
        syncCatBuddy(isChristmasEditionActive());
        const speech = document.getElementById("cat-buddy-speech");
        const fab = document.getElementById("cat-buddy-fab");
        if (speech) {
          speech.classList.remove("is-popping");
          void speech.offsetWidth;
          speech.classList.add("is-popping");
        }
        if (fab) {
          fab.classList.remove("is-hop", "is-wiggle");
          void fab.offsetWidth;
          fab.classList.add("is-hop");
        }
      }
      if (changed && !isTypingInFormField()) {
        renderActiveTab();
        if (state.wrappedOpen) renderWrappedModal();
      }
    } catch (_) {
      // 離線時沿用 localStorage 快取的 plannerData
    }
  }

  function saveLocalOnly() {
    if (isWriteProtectedMode()) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.realPersisted));
    } catch (_) {}
  }

  function saveState() {
    // Preview Mode 或 mockTime 下絕不寫入正式 localStorage 或 Firestore PROGRESS_DOC
    if (isWriteProtectedMode()) return;
    state.realPersisted.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.realPersisted));
    } catch (_) {}
    scheduleCloudSync();
  }

  function isPreviewFromUrl() {
    return new URLSearchParams(window.location.search).get("preview") === "true";
  }

  function isTimeUnlocked(isoStr) {
    if (state.previewMode) return true;
    if (!isoStr) return true;
    return getNowMs() >= new Date(isoStr).getTime();
  }

  function getInitialDay(savedDay) {
    if (savedDay && savedDay >= 1 && savedDay <= 9) return savedDay;
    let latestUnlocked = 1;
    for (const d of window.DAYS_DATA) {
      if (getNowMs() >= new Date(d.unlockAt).getTime()) {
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

  // 以日本標準時間（JST = UTC+9）判斷節日飄雪、深夜提醒與回程日（不受手機時區影響）
  function getJstNow() {
    const nowMs = getNowMs();
    const jst = new Date(nowMs + 9 * 3600 * 1000);
    const year = jst.getUTCFullYear();
    const month = jst.getUTCMonth() + 1;
    const day = jst.getUTCDate();
    const hour = jst.getUTCHours();
    const minute = jst.getUTCMinutes();
    const totalMins = hour * 60 + minute;
    const inTripWindow =
      nowMs >= new Date("2026-12-22T00:00:00+09:00").getTime() &&
      nowMs <= new Date("2026-12-30T23:59:59+09:00").getTime();
    return {
      year,
      month,
      day,
      hour,
      minute,
      isLateNight: inTripWindow && totalMins >= 0 && totalMins <= 270, // 旅程期間 00:00–04:30 JST
      isXmasSnowDay: month === 12 && (day === 24 || day === 25),
      isChristmasDay: month === 12 && day === 25,
      isFinalDay: month === 12 && day === 30
    };
  }

  const realPersisted = loadRealState();
  const initialPreview = isPreviewFromUrl();
  const tripStarted = getNowMs() >= new Date("2026-12-22T00:00:00+09:00").getTime();

  const RATE_STORAGE_KEY = "kansai_calc_rate_v2";
  function loadSavedRate() {
    try {
      const v = parseFloat(localStorage.getItem(RATE_STORAGE_KEY));
      if (!isNaN(v) && v >= 3.5 && v <= 8.0) return Math.round(v * 100) / 100;
    } catch (_) {}
    return 4.84; // 最新即時參考匯率：100 JPY ≈ HK$ 4.84（可隨時 ±0.01 離線微調）
  }

  function saveCalcRate(rate) {
    try {
      localStorage.setItem(RATE_STORAGE_KEY, String(rate.toFixed(2)));
    } catch (_) {}
  }

  // 安全加減運算（零 eval、支援連加連減，回傳非負整數）
  function evalCalcExpr(expr) {
    const clean = String(expr || "0").replace(/[^0-9+-]/g, "");
    if (!clean) return 0;
    const parts = clean.match(/[+-]?\d+/g);
    if (!parts) return 0;
    let total = 0;
    for (const p of parts) {
      total += parseInt(p, 10) || 0;
    }
    return Math.max(0, Math.min(99999999, total));
  }

  function formatYen(num) {
    return Math.round(num || 0).toLocaleString("en-US");
  }

  function formatCalcExprDisplay(expr) {
    return String(expr || "0")
      .replace(/\+/g, " + ")
      .replace(/-/g, " − ");
  }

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
    peelingCardId: null,
    polaroidFlipped: false,
    justUnlockedCardId: null,
    justCheckedId: null,
    compulsoryJustCompleted: false,
    previewMode: initialPreview,
    titleTapCount: 0,
    titleTapTimer: null,
    // Easter eggs state
    postmarkTapCount: 0,
    postmarkTapTimer: null,
    whisperIndex: -1,
    whisperMessage: null,
    lockedTapCounts: {},
    lockedTeaseIndex: 0,
    oracleActionTimes: [],
    nightOwlDismissed: false,
    // Stamp book inline memory viewer state
    selectedStampKey: null,
    // Countdown banter & cat poke roast state
    banterIndex: pickRandomBanter(-1),
    catPokeCount: 0,
    catRoastIndex: -1,
    catRoastVisible: false,
    dayTurnDir: null,
    maineCoonSpoken: false,
    dropoffSpinning: false,
    dropoffSpoilerOpen: {},
    countdownInterval: null,
    // Food Oracle & Restaurant Roulette state
    oracleDeck: window.FOOD_ORACLE_CARDS.map((c) => c.id),
    oracleDrawnId: null,
    oracleFlipped: false,
    diceValue: 4,
    diceRolled: false,
    timerSeconds: 20 * 60,
    timerRunning: false,
    timerInterval: null,
    randomRestId: null,
    randomRestCity: "全部",
    randomDiningId: null,
    rouletteSpinning: false,
    // Travel Kit state
    kitSection: null, // null = menu, or 'dining' | 'rail' | 'jp' | 'weather' | 'calc' | 'info'
    restCity: "全部",
    restDistrict: "全部",
    restCuisine: "全部",
    restWalkInOnly: false,
    restBudgetSort: "default", // 'default' | 'asc' | 'desc'
    // Custom JPY/HKD Calculator state (zero <input>, never triggers native keyboard)
    calcExpr: "0",
    calcDir: "jpy2hkd", // 'jpy2hkd' | 'hkd2jpy'
    calcRatePer100: loadSavedRate(),
    calcTaxNote: "",
    // 12/25 Christmas Edition preview & persistent Orange Cat travel companion state
    previewXmas: false,
    catBuddyOpen: false,
    catBuddyMode: "chat", // "chat" | "planner-note"
    catBuddyLine: "",
    catBuddyChatCount: 0,
    catBuddyLastLine: ""
  };

  const PLANNER_NOTE_SEEN_KEY = "kansai_planner_note_seen_v1";

  function getPlannerNoteText() {
    return (plannerData && plannerData.plannerNote ? String(plannerData.plannerNote) : "").trim();
  }

  function getSeenPlannerNote() {
    try {
      return localStorage.getItem(PLANNER_NOTE_SEEN_KEY) || "";
    } catch (_) {
      return "";
    }
  }

  function markPlannerNoteSeen(noteText) {
    if (!noteText) return;
    try {
      localStorage.setItem(PLANNER_NOTE_SEEN_KEY, noteText);
    } catch (_) {}
  }

  function hasUnreadPlannerNote() {
    const note = getPlannerNoteText();
    return Boolean(note) && note !== getSeenPlannerNote();
  }

  const DAY1_PREFACE_SEEN_KEY = "kansai_day1_preface_seen_v1";
  let previewPrefaceSeen = false;

  function hasSeenDay1Preface() {
    if (isWriteProtectedMode()) return previewPrefaceSeen;
    try {
      return localStorage.getItem(DAY1_PREFACE_SEEN_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function markDay1PrefaceSeen() {
    if (isWriteProtectedMode()) {
      previewPrefaceSeen = true;
      return;
    }
    try {
      localStorage.setItem(DAY1_PREFACE_SEEN_KEY, "1");
    } catch (_) {}
  }

  function openPrefaceModal() {
    const data = window.DAY1_PREFACE;
    const modal = document.getElementById("preface-modal");
    if (!data || !modal) return;
    const kickerEl = document.getElementById("preface-modal-kicker");
    const titleEl = document.getElementById("preface-modal-title");
    const introEl = document.getElementById("preface-cat-intro");
    const bodyEl = document.getElementById("preface-modal-body");
    const doneBtn = document.getElementById("preface-modal-done");
    if (kickerEl && data.kicker) kickerEl.textContent = data.kicker;
    if (titleEl && data.title) titleEl.textContent = data.title;
    if (introEl && data.catIntro) introEl.textContent = data.catIntro;
    if (bodyEl) {
      bodyEl.innerHTML = (data.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    }
    if (doneBtn && data.ctaText) doneBtn.textContent = data.ctaText;
    markDay1PrefaceSeen();
    modal.hidden = false;
  }

  function closePrefaceModal() {
    const modal = document.getElementById("preface-modal");
    if (modal) modal.hidden = true;
    markDay1PrefaceSeen();
  }

  function isChristmasEditionActive() {
    const jst = getJstNow();
    if (jst.isChristmasDay) return true;
    if (state.previewMode && (state.previewXmas || (state.activeTab === "quests" && state.selectedDay === 4))) {
      return true;
    }
    return false;
  }

  function pickCatBuddyLine(isXmas, forceRoast) {
    const bank = window.CAT_COMPANION_LINES || {};
    const roasts = window.CAT_POKE_ROASTS || [];
    if (forceRoast && roasts.length) {
      const idx = Math.floor(Math.random() * roasts.length);
      return { text: roasts[idx], isRoast: true };
    }
    const day1Unlocked = isTimeUnlocked(window.DAYS_DATA[0].unlockAt);
    let pool = [];
    if (isXmas) {
      pool = pool.concat(bank.christmas || []);
      if (state.activeTab === "quests" && state.selectedDay === 4 && bank.day4) {
        pool = pool.concat(bank.day4);
      }
    } else if (!day1Unlocked) {
      pool = bank.preTrip || [];
    } else if (state.activeTab === "quests") {
      const dayObj = window.DAYS_DATA.find((d) => d.day === state.selectedDay);
      const dayUnlocked = dayObj && isTimeUnlocked(dayObj.unlockAt);
      const dayKey = `day${state.selectedDay}`;
      pool = dayUnlocked && bank[dayKey] ? bank[dayKey] : bank.preTrip || [];
    } else if (state.activeTab === "oracle") {
      pool = bank.oracle || [];
    } else if (state.activeTab === "kit") {
      pool = bank.kit || [];
    } else {
      pool = bank.base || [];
    }
    if (!pool.length) pool = ["本橘貓一路陪住你漫遊關西 🍊🐾"];
    const candidates = pool.length > 1 ? pool.filter((l) => l !== state.catBuddyLastLine) : pool;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)] || pool[0];
    state.catBuddyLastLine = chosen;
    return { text: chosen, isRoast: false };
  }

  function syncCatBuddy(isXmas) {
    const root = document.getElementById("cat-buddy-root");
    const img = document.getElementById("cat-buddy-img");
    const badge = document.getElementById("cat-buddy-badge");
    const speech = document.getElementById("cat-buddy-speech");
    const speaker = document.getElementById("cat-buddy-speaker");
    const textEl = document.getElementById("cat-buddy-text");
    const footEl = document.getElementById("cat-buddy-speech-foot");
    if (!root || !img) return;

    const noteText = getPlannerNoteText();
    const unreadNote = hasUnreadPlannerNote();
    if (unreadNote && !isStrikeLockdown()) {
      state.catBuddyOpen = true;
      state.catBuddyMode = "planner-note";
    } else if (state.catBuddyMode === "planner-note" && !noteText) {
      state.catBuddyMode = "chat";
      state.catBuddyOpen = false;
    }

    const targetSrc = isXmas ? "./assets/cat-christmas.jpg" : "./assets/cat-companion.jpg";
    if (img.getAttribute("src") !== targetSrc) {
      img.setAttribute("src", targetSrc);
    }
    img.setAttribute("alt", isXmas ? "穿上聖誕裝的隨行橘貓旅伴" : "隨行橘貓旅伴");
    root.classList.toggle("is-xmas-cat", isXmas);
    if (badge) {
      badge.classList.toggle("is-unread-mail", unreadNote);
      badge.textContent = unreadNote ? "💌" : noteText ? "💌" : isXmas ? "🎄" : "🐾";
    }

    const isNoteMode = state.catBuddyOpen && state.catBuddyMode === "planner-note" && Boolean(noteText);
    if (speech) {
      speech.hidden = !state.catBuddyOpen;
      speech.classList.toggle("is-planner-note", isNoteMode);
      if (isNoteMode) speech.classList.remove("is-roast");
    }

    if (isNoteMode) {
      if (speaker) speaker.textContent = "💌 橘貓從香港叼來一張紙條：";
      if (textEl) textEl.innerHTML = escapeHtml(noteText).replace(/\n/g, "<br>");
      if (footEl) {
        footEl.innerHTML = `
          <span class="cat-buddy-sign">── 來自香港的策劃人</span>
          <button type="button" class="cat-buddy-note-btn" data-next-cat-chat="1">傾下偈 🐾</button>
          <button type="button" class="cat-buddy-next-btn" data-close-cat-buddy="1">收到喵 🐾</button>
        `;
      }
    } else {
      if (speaker && speech && !speech.classList.contains("is-roast")) {
        speaker.textContent = isXmas ? "🎅 聖誕橘貓旅伴：" : "🍊 隨行橘貓旅伴：";
      }
      if (textEl && state.catBuddyLine) {
        textEl.textContent = state.catBuddyLine;
      }
      if (footEl) {
        footEl.innerHTML = `
          ${noteText ? `<button type="button" class="cat-buddy-note-btn" data-open-cat-planner-note="1">💌 重看香港紙條</button>` : ""}
          <button type="button" class="cat-buddy-next-btn" data-next-cat-chat="1">再傾多句 🐾</button>
        `;
      }
    }
  }

  function syncSeasonalAmbience() {
    const jst = getJstNow();
    const strikeLocked = isStrikeLockdown();
    const christmasActive = !strikeLocked && isChristmasEditionActive();
    const previewSnow = state.previewMode && state.activeTab === "quests" && (state.selectedDay === 3 || state.selectedDay === 4);
    const snowActive = jst.isXmasSnowDay || christmasActive || previewSnow;
    if (document.body && document.body.classList) {
      document.body.classList.toggle("is-xmas-snow", snowActive);
      document.body.classList.toggle("is-christmas-day", christmasActive);
    }
    const xmasBanner = document.getElementById("xmas-day-banner");
    if (xmasBanner) {
      xmasBanner.hidden = !christmasActive;
    }
    const xmasBtn = document.getElementById("toggle-xmas-preview-btn");
    if (xmasBtn) {
      xmasBtn.textContent = christmasActive ? "🎄 聖誕版預覽中 ✓" : "🎄 試看 12/25 聖誕版";
      xmasBtn.classList.toggle("is-on", christmasActive);
    }
    syncCatBuddy(christmasActive);
    const nightBanner = document.getElementById("nightowl-banner");
    const nightText = document.getElementById("nightowl-banner-text");
    if (nightBanner && nightText && window.EASTER_EGGS) {
      nightText.textContent = window.EASTER_EGGS.nightOwlMessage;
      nightBanner.hidden = !(jst.isLateNight && !state.nightOwlDismissed);
    }
  }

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

  // 輕量魔法星塵粒子（純 CSS GPU 加速，不佔資源，自動清理，支援 prefers-reduced-motion）
  function spawnMagicSparkles(e, targetEl, count = 7) {
    if (!document.createElement || !document.body || !document.body.appendChild) return;
    if (typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    let x = typeof e.clientX === "number" && e.clientX > 0 ? e.clientX : null;
    let y = typeof e.clientY === "number" && e.clientY > 0 ? e.clientY : null;
    if ((x === null || y === null) && targetEl && typeof targetEl.getBoundingClientRect === "function") {
      const rect = targetEl.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    }
    if (x === null || y === null) return;

    const layer = document.createElement("div");
    layer.className = "tap-sparkle-layer";
    layer.setAttribute("aria-hidden", "true");
    layer.style.left = `${x}px`;
    layer.style.top = `${y}px`;
    const glyphs = ["✦", "✧", "•", "✦", "•", "✧", "•"];
    for (let i = 0; i < count; i++) {
      const sp = document.createElement("span");
      sp.className = "tap-sparkle";
      sp.textContent = glyphs[i % glyphs.length];
      const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.5 - 0.25);
      const dist = 24 + Math.random() * 34;
      sp.style.setProperty("--sx", `${Math.cos(angle) * dist}px`);
      sp.style.setProperty("--sy", `${Math.sin(angle) * dist - 12}px`);
      sp.style.setProperty("--sd", `${(i * 0.03).toFixed(2)}s`);
      layer.appendChild(sp);
    }
    document.body.appendChild(layer);
    setTimeout(() => {
      if (layer.parentNode) layer.parentNode.removeChild(layer);
    }, 850);
  }

  // 專屬每日郵戳蓋章儀式（依 Day 0–9 動態替換不同手繪圖騰與印泥色彩）
  function triggerStampCeremony(title, subtitle, stampKey) {
    const overlay = document.getElementById("stamp-overlay");
    const seal = document.getElementById("stamp-seal-graphic");
    const meta = (window.DAILY_STAMPS && window.DAILY_STAMPS[stampKey]) || null;
    if (seal) {
      seal.innerHTML = getStampSvg(stampKey);
      seal.style.color = meta ? meta.color : "var(--orange)";
    }
    document.getElementById("stamp-title").textContent = title || (meta ? `${meta.code} · ${meta.title}` : "KANSAI 郵戳已蓋上");
    document.getElementById("stamp-subtitle").textContent = subtitle || (meta ? meta.ceremonySubtitle : "又好好度過了屬於自己的一頁。");
    overlay.hidden = false;
    if (seal) {
      seal.style.animation = "none";
      void seal.offsetWidth;
      seal.style.animation = "";
    }
    const burstNodes = overlay.querySelectorAll ? overlay.querySelectorAll(".stamp-burst > span") : [];
    burstNodes.forEach((node) => {
      node.style.animation = "none";
      void node.offsetWidth;
      node.style.animation = "";
    });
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
    const hasDay0Stamp = !!state.persisted.stampedDays.day0;

    let subViewHtml = "";
    if (state.baseView === "overview") {
      subViewHtml = `
        <article class="paper-card paper-card-warm">
          <span class="section-kicker">Nine Days of Glow</span>
          <h2 class="section-heading">九日行程總覽</h2>
          <p class="body-copy">每日關卡會依日本時間自動解鎖；尚未到達的日子會先保留一點神秘感，讓驚喜留到當天才拆封。</p>
          <div class="overview-day-list">
            ${window.DAYS_DATA.map((d, idx) => {
              const unlocked = isDayUnlocked(d);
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
          <div class="wc-sketch-wrap">
            <img src="./assets/sketch-luggage.jpg" alt="出發前手繪行李小物插畫" class="wc-sketch-art" />
          </div>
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
    } else if (state.baseView === "stamps") {
      const stampMap = window.DAILY_STAMPS || {};
      const d0Stamp = stampMap.day0;
      const activeStampKey =
        state.selectedStampKey &&
        ((state.selectedStampKey === "day0" && hasDay0Stamp) ||
          !!state.persisted.stampedDays[state.selectedStampKey])
          ? state.selectedStampKey
          : null;

      function buildStampMemoryHtml(stampKey) {
        const info = stampMap[stampKey];
        if (!info) return "";
        const isDay0 = stampKey === "day0";
        const dayNum = isDay0 ? 0 : Number(stampKey.replace("day", ""));
        const dayObj = isDay0 ? null : window.DAYS_DATA.find((x) => x.day === dayNum);
        const artSrc = isDay0 ? "./assets/sketch-luggage.jpg" : dayObj ? dayObj.photo : "./assets/hero-kansai.jpg";
        const artCaption = isDay0
          ? "手繪出發前行李箱 flatlay"
          : dayObj
            ? dayObj.photoCaption
            : info.title;
        const dateText = isDay0 ? "行前準備 · PRE-FLIGHT" : dayObj ? dayObj.dateLabel : info.date;
        const highlights = String(info.memoryNote || "")
          .replace(/[。.]$/, "")
          .split("·")
          .map((s) => s.trim())
          .filter(Boolean);

        return `
          <div class="stamp-memory-panel" id="stamp-memory-panel" style="--stamp-ink:${info.color};" role="region" aria-label="${escapeHtml(info.code)} 當日手繪與旅程小記">
            <div class="stamp-memory-head">
              <div class="stamp-memory-title-group">
                <span class="stamp-memory-mini-seal" aria-hidden="true">${getStampSvg(stampKey)}</span>
                <div>
                  <span class="stamp-memory-kicker">${escapeHtml(info.code)} · ${escapeHtml(dateText)}</span>
                  <h3 class="stamp-memory-title">${escapeHtml(info.title)}</h3>
                </div>
              </div>
              <button type="button" class="stamp-memory-close" data-close-stamp-memory="1" aria-label="收合當日回憶">收合 ✕</button>
            </div>

            <figure class="stamp-memory-art-frame">
              <span class="stamp-memory-tape" aria-hidden="true"></span>
              <img src="${escapeHtml(artSrc)}" alt="${escapeHtml(artCaption)}" class="stamp-memory-art-img" />
              <figcaption class="stamp-memory-art-caption">${escapeHtml(artCaption)}</figcaption>
            </figure>

            <div class="stamp-memory-body">
              <div class="stamp-memory-tags" aria-label="當日足跡重點">
                ${highlights
                  .map((h) => `<span class="stamp-memory-tag">✦ ${escapeHtml(h)}</span>`)
                  .join("")}
              </div>
              <p class="stamp-memory-summary">${escapeHtml(info.ceremonySubtitle || info.memoryNote)}</p>
              ${
                !isDay0 && dayObj
                  ? `<button type="button" class="stamp-memory-jump" data-jump-day="${dayObj.day}">重溫 Day ${dayObj.day} 全部關卡卡片 →</button>`
                  : ""
              }
            </div>
          </div>
        `;
      }

      const daySlotsHtml = window.DAYS_DATA.map((d, idx) => {
        const key = `day${d.day}`;
        const collected = !!state.persisted.stampedDays[key];
        const info = stampMap[key];
        const tilt = idx % 2 === 0 ? "-3deg" : "3deg";
        const isSelected = activeStampKey === key;
        if (collected && info) {
          return `
            <button type="button" class="stamp-slot is-collected stagger-item${isSelected ? " is-active" : ""}" style="--stagger-i:${idx};--stamp-tilt:${tilt};--stamp-ink:${info.color};" data-inspect-stamp="${key}" aria-pressed="${isSelected ? "true" : "false"}">
              <span class="stamp-slot-svg">${getStampSvg(key)}</span>
              <span class="stamp-slot-day">Day ${d.day}</span>
              <span class="stamp-slot-title">${escapeHtml(info.title)}</span>
            </button>
          `;
        }
        return `
          <div class="stamp-slot is-empty stagger-item" style="--stagger-i:${idx};">
            <span class="stamp-slot-ghost">
              <span class="stamp-slot-ghost-num">D${d.day}</span>
            </span>
            <span class="stamp-slot-day">Day ${d.day}</span>
            <span class="stamp-slot-title is-muted">待蓋章</span>
          </div>
        `;
      }).join("");

      const diploma = window.EASTER_EGGS && window.EASTER_EGGS.allStampsDiploma;
      const diplomaHtml =
        stampedCount === 9 && diploma
          ? `<div class="diploma-card" role="region" aria-label="關西獨遊畢業小徽章">
              <span class="diploma-badge">${escapeHtml(diploma.badge)}</span>
              <h3 class="diploma-title">${escapeHtml(diploma.title)}</h3>
              <p class="diploma-body">${escapeHtml(diploma.body)}</p>
            </div>`
          : "";

      const selectedDayMemoryHtml =
        activeStampKey && activeStampKey !== "day0" ? buildStampMemoryHtml(activeStampKey) : "";
      const selectedDay0MemoryHtml =
        activeStampKey === "day0" ? buildStampMemoryHtml("day0") : "";

      subViewHtml = `
        <article class="paper-card paper-card-warm">
          <div class="wc-sketch-wrap">
            <img src="./assets/sketch-stamps.jpg" alt="手繪關西紀念郵戳手帳插畫" class="wc-sketch-art" />
          </div>
          <span class="section-kicker">Kansai Stamp Passport</span>
          <h2 class="section-heading">📮 關西專屬郵戳收藏簿</h2>
          <p class="body-copy">每一天都有一枚依當日風景繪製的專屬郵戳。讀完當晚最後一張睡前卡就會蓋進這本護照裡，點選已蓋好的郵戳即可在下方展開當日手繪插畫與旅程小記 🍊</p>

          ${diplomaHtml}

          <div class="stamp-progress-strip">
            <span>九日旅程印記</span>
            <strong>${stampedCount} / 9 枚${hasDay0Stamp ? " · +1 行前紀念章" : ""}</strong>
          </div>

          <div class="stamp-passport-grid" role="list" aria-label="Day 1 至 Day 9 專屬郵戳">
            ${daySlotsHtml}
          </div>

          ${selectedDayMemoryHtml}
        </article>

        <article class="paper-card">
          <span class="section-kicker">Bonus Pre-Flight Seal</span>
          <h3 class="section-heading" style="font-size:15.5px;">✈️ 行前起飛紀念章（Day 0）</h3>
          ${
            hasDay0Stamp && d0Stamp
              ? `<button type="button" class="stamp-day0-row is-collected${activeStampKey === "day0" ? " is-active" : ""}" style="--stamp-ink:${d0Stamp.color};" data-inspect-stamp="day0" aria-pressed="${activeStampKey === "day0" ? "true" : "false"}">
                  <span class="stamp-day0-seal">${getStampSvg("day0")}</span>
                  <span class="stamp-day0-info">
                    <strong>${escapeHtml(d0Stamp.title)}</strong>
                    <span>${escapeHtml(d0Stamp.memoryNote)}</span>
                  </span>
                  <span class="stamp-day0-tap">${activeStampKey === "day0" ? "收合 ▴" : "展開 ▾"}</span>
                </button>
                ${selectedDay0MemoryHtml}`
              : `<div class="stamp-day0-row is-empty">
                  <span class="stamp-day0-ghost">D0</span>
                  <span class="stamp-day0-info">
                    <strong>尚未蓋章</strong>
                    <span>勾選完成 Day 0「Compulsory 行李必需品」後自動蓋上！</span>
                  </span>
                </div>`
          }
        </article>
      `;
    } else {
      subViewHtml = `
        <article class="paper-card paper-card-warm">
          <div class="wc-sketch-wrap">
            <img src="./assets/sketch-lantern.jpg" alt="手繪京都夜燈與櫻花月色插畫" class="wc-sketch-art" />
          </div>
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

    const jstNow = getJstNow();
    const showFinalNote = (jstNow.isFinalDay || (state.previewMode && state.selectedDay === 9)) && window.EASTER_EGGS;

    container.innerHTML = `
      <header class="base-header">
        <button type="button" id="secret-preview-trigger" class="base-title-btn" aria-label="橘光關西標題">
          <h1 class="hand-title">${escapeHtml(meta.englishTitle)}</h1>
          <p class="base-sub">${escapeHtml(meta.subtitle)} · ${escapeHtml(meta.dateRange)}</p>
          <p class="base-zh-title">《${escapeHtml(meta.title)}》</p>
          ${showFinalNote ? `<p class="final-page-note">${escapeHtml(window.EASTER_EGGS.finalPageNote)}</p>` : ""}
        </button>
        <button type="button" id="postmark-whisper-btn" class="postmark-badge postmark-btn" aria-label="KANSAI 鳥居郵戳">${POSTMARK_SVG}</button>
      </header>

      ${
        state.whisperMessage
          ? `<div class="whisper-note-card" role="status">
              <div class="whisper-note-content">
                <span class="whisper-note-kicker">🍊 悄悄話紙條</span>
                <p class="whisper-note-text">${escapeHtml(state.whisperMessage)}</p>
              </div>
              <button type="button" id="dismiss-whisper-btn" class="inapp-close" aria-label="收起悄悄話">✕</button>
            </div>`
          : ""
      }

      <div class="hero-journal-card">
        <img src="./assets/hero-kansai.jpg" alt="關西冬日水彩手帳風景" class="hero-journal-img" />
        <button type="button" class="hero-paper-ribbon hero-ribbon-btn" data-base-view="stamps" aria-label="開啟郵戳收藏簿">
          <div style="text-align:left;">
            <h2 class="hero-ribbon-title">旅途大本營</h2>
            <p class="hero-ribbon-sub">Journey Base · 已收集 ${stampedCount} / 9 枚郵戳 ▸</p>
          </div>
          <div class="compass-badge" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <circle cx="12" cy="12" r="9"/>
              <polygon points="15.5,8.5 13.4,13.4 8.5,15.5 10.6,10.6" fill="currentColor"/>
            </svg>
          </div>
        </button>
      </div>

      ${(() => {
        const xmasOn = isChristmasEditionActive();
        const catSrc = xmasOn ? "./assets/cat-christmas.jpg" : "./assets/cat-companion.jpg";
        const catTitle = xmasOn ? "🎅 聖誕橘貓旅伴 · 12/25 聖誕限定裝" : "🍊 隨行橘貓旅伴 · 九日全程陪你出發";
        const catDesc = xmasOn
          ? "Merry Christmas！本貓咪今日換咗聖誕冷衫同聖誕帽，由朝到晚陪你逛神戶睇煙花 🎄"
          : "無論去大阪、神戶定京都，右下角點一下本橘貓隨時陪你傾偈打氣 🐾";
        return `
          <button type="button" class="cat-home-strip${xmasOn ? " is-xmas" : ""}" data-toggle-cat-buddy="1">
            <img src="${catSrc}" alt="隨行橘貓旅伴" class="cat-home-avatar" />
            <span class="cat-home-copy">
              <strong class="cat-home-title">${catTitle}</strong>
              <span class="cat-home-desc">${catDesc}</span>
            </span>
            <span class="cat-home-pill">${xmasOn ? "🎄 傾偈" : "🐾 傾偈"}</span>
          </button>
        `;
      })()}

      <div class="quick-grid" role="tablist" aria-label="大本營快捷切換">
        <button type="button" class="quick-tile ${state.baseView === "day0" ? "is-selected" : ""}" data-base-view="day0">
          <span class="quick-tile-icon" aria-hidden="true">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="7" width="14" height="13" rx="2.5"/><path d="M9 7V5a3 3 0 0 1 6 0v2M9.5 13.5l2 2 3.5-3.5"/></svg>
          </span>
          <span class="quick-tile-label">出發準備</span>
          <span class="quick-tile-meta">${compStats.allDone ? "必需品齊備 ✓" : `Day 0 (${compStats.done}/${compStats.total})`}</span>
        </button>

        <button type="button" class="quick-tile ${state.baseView === "overview" ? "is-selected" : ""}" data-base-view="overview">
          <span class="quick-tile-icon" aria-hidden="true">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/></svg>
          </span>
          <span class="quick-tile-label">旅程總覽</span>
          <span class="quick-tile-meta">Day 1–9</span>
        </button>

        <button type="button" class="quick-tile ${state.baseView === "stamps" ? "is-selected" : ""}" data-base-view="stamps">
          <span class="quick-tile-icon" aria-hidden="true">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8"/><path d="M9 10h6M10 10v5M14 10v5M8.5 8.5Q12 9.5 15.5 8.5"/></svg>
          </span>
          <span class="quick-tile-label">郵戳收藏</span>
          <span class="quick-tile-meta">${stampedCount} / 9 枚</span>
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
    const dayUnlocked = isStrikeLockdown() ? false : isDayUnlocked(dayObj);
    const dayStamped = !!state.persisted.stampedDays[`day${dayObj.day}`];

    // 9 顆圓點旅程進度條
    const dotsHtml = window.DAYS_DATA.map((d) => {
      const unlocked = isDayUnlocked(d);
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

    // 倒數顯示與解鎖判斷統一採用日本時間（JST +09:00）
    function formatJstCountdownLabel(isoStr, fallbackHint) {
      const m = String(isoStr || "").match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
      if (!m) return fallbackHint || "";
      const month = Number(m[2]);
      const day = Number(m[3]);
      return `${month}/${day} ${m[4]}:${m[5]} JST（日本時間）`;
    }

    // 計算距離倒數目標剩餘時間（日本時區 JST）
    function getCountdownParts(isoStr) {
      const diff = Math.max(0, new Date(isoStr).getTime() - getNowMs());
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      return { diff, days, hours, mins, secs };
    }

    const mcStrike = !dayUnlocked ? getMaineCoonStrike() : null;

    // 拍立得實景照片卡（鎖定時顯示橘貓或臨時罷工緬因貓，絕不劇透目的地！）
    const polaroidImg = dayUnlocked
      ? dayObj.photo
      : mcStrike
      ? mcStrike.image
      : "./assets/countdown-wait.jpg";
    const polaroidCaption = dayUnlocked
      ? dayObj.photoCaption
      : mcStrike
      ? mcStrike.caption
      : `行李箱準備中 · ${dayObj.lockedHint}`;
    const polaroidTag = dayUnlocked
      ? dayObj.areaTag
      : mcStrike
      ? mcStrike.tag
      : "倒數等待中";

    // 水彩燃燒火漆信封：漂浮餘燼火花與灰燼粒子生成器
    function buildBurningEnvelopeEmbersHtml() {
      const embers = [
        { x: 26, y: 58, dx: 24, dy: -66, sz: 5, kind: "glow", d: "0.06s", dur: "1.25s" },
        { x: 32, y: 44, dx: 34, dy: -78, sz: 4, kind: "gold", d: "0.14s", dur: "1.35s" },
        { x: 38, y: 66, dx: 28, dy: -72, sz: 6, kind: "glow", d: "0.22s", dur: "1.28s" },
        { x: 44, y: 50, dx: 42, dy: -84, sz: 3.5, kind: "ash", d: "0.28s", dur: "1.42s" },
        { x: 49, y: 62, dx: 36, dy: -74, sz: 5, kind: "gold", d: "0.36s", dur: "1.26s" },
        { x: 54, y: 46, dx: 48, dy: -88, sz: 4.5, kind: "glow", d: "0.44s", dur: "1.34s" },
        { x: 58, y: 68, dx: 32, dy: -68, sz: 4, kind: "ash", d: "0.52s", dur: "1.38s" },
        { x: 63, y: 52, dx: 44, dy: -82, sz: 5.5, kind: "gold", d: "0.60s", dur: "1.24s" },
        { x: 68, y: 60, dx: 38, dy: -76, sz: 4, kind: "glow", d: "0.68s", dur: "1.32s" },
        { x: 72, y: 48, dx: 50, dy: -84, sz: 3.5, kind: "ash", d: "0.76s", dur: "1.36s" },
        { x: 40, y: 38, dx: 22, dy: -64, sz: 3, kind: "gold", d: "0.18s", dur: "1.18s" },
        { x: 56, y: 40, dx: 30, dy: -70, sz: 3.5, kind: "glow", d: "0.48s", dur: "1.22s" }
      ];
      return embers
        .map(
          (e) =>
            `<span class="burn-ember is-${e.kind}" style="left:${e.x}%;top:${e.y}%;width:${e.sz}px;height:${e.sz}px;--dx:${e.dx}px;--dy:${e.dy}px;--d:${e.d};--dur:${e.dur};"></span>`
        )
        .join("");
    }

    // 水彩羊皮紙燃燒火漆信封（非卡通、對角線水彩火焰＋焦灰邊＋深紅火漆印）
    function buildBurningEnvelopeDrawerHtml(card, dayObj, sealInfo, isPeeling) {
      const uid = String(card.id || "seal").replace(/[^a-zA-Z0-9_-]/g, "");
      const peelingLabel = sealInfo.peelingText || "🔥 火焰正沿著羊皮紙緩緩燃開⋯";
      return `
        <div class="confirm-drawer is-seal-drawer is-watercolor-fire-drawer">
          ${sealInfo.kicker ? `<div class="burn-seal-kicker">${escapeHtml(sealInfo.kicker)}</div>` : ""}
          <p class="confirm-drawer-q" style="white-space:pre-line;">${escapeHtml(card.confirmPrompt || "準備好揭曉驚喜了嗎？")}</p>
          <button type="button" class="burn-letter-btn ${isPeeling ? "is-burning" : ""}" data-peel-open="${card.id}" data-day-num="${dayObj.day}">
            <span class="burn-fire-aura" aria-hidden="true"></span>
            <span class="burn-stage" aria-hidden="true">
              <svg class="burn-svg" viewBox="0 0 320 198" role="presentation">
                <defs>
                  <linearGradient id="envPaper-${uid}" x1="10%" y1="5%" x2="92%" y2="96%">
                    <stop offset="0%" stop-color="#FCF6EA" />
                    <stop offset="52%" stop-color="#F2E4CC" />
                    <stop offset="100%" stop-color="#E4CEAD" />
                  </linearGradient>
                  <linearGradient id="envFlap-${uid}" x1="20%" y1="0%" x2="80%" y2="100%">
                    <stop offset="0%" stop-color="#FFFBF2" />
                    <stop offset="100%" stop-color="#EEDDC1" />
                  </linearGradient>
                  <radialGradient id="waxGrad-${uid}" cx="36%" cy="32%" r="68%">
                    <stop offset="0%" stop-color="#E15442" />
                    <stop offset="54%" stop-color="#B82C22" />
                    <stop offset="100%" stop-color="#7B1813" />
                  </radialGradient>
                  <linearGradient id="flameOuter-${uid}" x1="18%" y1="100%" x2="62%" y2="0%">
                    <stop offset="0%" stop-color="#B82B18" stop-opacity="0.92" />
                    <stop offset="42%" stop-color="#E65D26" stop-opacity="0.88" />
                    <stop offset="78%" stop-color="#F59B38" stop-opacity="0.72" />
                    <stop offset="100%" stop-color="#FFD479" stop-opacity="0" />
                  </linearGradient>
                  <linearGradient id="flameMid-${uid}" x1="25%" y1="100%" x2="65%" y2="5%">
                    <stop offset="0%" stop-color="#E04E22" stop-opacity="0.9" />
                    <stop offset="48%" stop-color="#F99D33" stop-opacity="0.86" />
                    <stop offset="86%" stop-color="#FFE082" stop-opacity="0.58" />
                    <stop offset="100%" stop-color="#FFF5CC" stop-opacity="0" />
                  </linearGradient>
                  <radialGradient id="flameCore-${uid}" cx="50%" cy="68%" r="54%">
                    <stop offset="0%" stop-color="#FFF9DC" stop-opacity="0.95" />
                    <stop offset="52%" stop-color="#FFD46B" stop-opacity="0.78" />
                    <stop offset="100%" stop-color="#F58529" stop-opacity="0" />
                  </radialGradient>
                  <linearGradient id="charEdge-${uid}" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#3A2F2A" stop-opacity="0.92" />
                    <stop offset="55%" stop-color="#5B483D" stop-opacity="0.86" />
                    <stop offset="100%" stop-color="#7B5D47" stop-opacity="0.74" />
                  </linearGradient>
                  <linearGradient id="emberLine-${uid}" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#FF6B24" />
                    <stop offset="50%" stop-color="#FFC857" />
                    <stop offset="100%" stop-color="#FF7F32" />
                  </linearGradient>
                  <filter id="flameSoft-${uid}" x="-25%" y="-25%" width="150%" height="150%">
                    <feGaussianBlur stdDeviation="2.6" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter id="emberGlow-${uid}" x="-35%" y="-35%" width="170%" height="170%">
                    <feGaussianBlur stdDeviation="3.2" result="g" />
                    <feMerge>
                      <feMergeNode in="g" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter id="paperShadow-${uid}" x="-15%" y="-15%" width="135%" height="140%">
                    <feDropShadow dx="0" dy="7" stdDeviation="6" flood-color="#5E3C24" flood-opacity="0.18" />
                  </filter>
                </defs>

                <!-- 羊皮紙火漆信封本體（微斜構圖，點燃時沿對角線由左上往右下燃盡） -->
                <g class="burn-envelope-body" transform="rotate(-7.5 178 112)">
                  <g class="burn-env-clip" filter="url(#paperShadow-${uid})">
                    <!-- 信封底紙 -->
                    <rect x="92" y="54" width="176" height="114" rx="5" fill="url(#envPaper-${uid})" stroke="#C8AE8C" stroke-width="1.2" stroke-opacity="0.7" />
                    <!-- 細膩水彩紙暈 -->
                    <ellipse cx="222" cy="138" rx="44" ry="22" fill="#DFC39D" opacity="0.22" />
                    <ellipse cx="132" cy="84" rx="34" ry="18" fill="#FFFDF8" opacity="0.34" />
                    <!-- 信封下折線 -->
                    <path d="M94 166 L158 113 M266 166 L202 113" stroke="#B69470" stroke-width="2.1" stroke-linecap="round" opacity="0.52" fill="none" />
                    <path d="M158 113 Q180 124 202 113" stroke="#B69470" stroke-width="1.5" opacity="0.38" fill="none" />
                    <!-- 上三角封口折翼（帶柔和折影） -->
                    <path d="M94 58 L180 121 L266 58 Z" fill="#9E7B56" opacity="0.14" />
                    <path d="M93 55 L180 117 L267 55 Z" fill="url(#envFlap-${uid})" stroke="#C5A985" stroke-width="1.2" stroke-linejoin="round" stroke-opacity="0.72" />
                    <path d="M104 59 L180 110 L256 59" stroke="#D1B590" stroke-width="1" stroke-dasharray="4 4" fill="none" opacity="0.48" />
                    <!-- 中央深紅火漆印章 -->
                    <g class="burn-wax-group">
                      <ellipse cx="181" cy="119" rx="22" ry="19" fill="#5D2218" opacity="0.2" />
                      <path d="M180 94 C187 93, 193 96, 197 101 C202 104, 205 110, 203 116 C205 122, 201 128, 196 131 C192 136, 185 138, 179 136 C173 138, 166 135, 163 130 C158 126, 155 120, 158 114 C156 108, 160 102, 165 99 C169 95, 174 93, 180 94 Z" fill="url(#waxGrad-${uid})" />
                      <circle cx="180" cy="115" r="14.2" fill="none" stroke="#8C1E17" stroke-width="1.8" opacity="0.65" />
                      <circle cx="180" cy="115" r="12.2" fill="none" stroke="#F0A188" stroke-width="0.9" opacity="0.48" />
                      <!-- 火漆立體高光與星芒壓紋 -->
                      <path d="M168 106 Q174 100 183 102" fill="none" stroke="#FFD6BE" stroke-width="2" stroke-linecap="round" opacity="0.52" />
                      <path d="M180 107 L182.2 112.8 L188 115 L182.2 117.2 L180 123 L177.8 117.2 L172 115 L177.8 112.8 Z" fill="#F8C8A4" opacity="0.72" />
                    </g>
                  </g>
                </g>

                <!-- 對角線水彩燃燒火線與焦灰邊緣（貼合左上角斜切，點燃後沿對角掃過整封信） -->
                <g class="burn-front-group">
                  <!-- 外層水彩紅橘火舌 -->
                  <g class="burn-flame-outer" filter="url(#flameSoft-${uid})">
                    <path d="M84 156 C62 138, 52 114, 58 88 C62 74, 72 64, 70 46 C82 58, 86 40, 96 24 C104 42, 114 48, 118 32 C128 46, 134 52, 144 38 C152 52, 164 56, 174 48 C178 60, 174 72, 162 82 C142 98, 120 126, 98 158 Z" fill="url(#flameOuter-${uid})" />
                  </g>
                  <!-- 中層暖琥珀水彩火舌 -->
                  <g class="burn-flame-mid" filter="url(#flameSoft-${uid})">
                    <path d="M88 152 C72 134, 68 112, 76 92 C82 78, 92 66, 96 44 C106 60, 118 58, 126 42 C134 58, 148 62, 162 56 C158 72, 144 90, 126 112 C112 128, 102 142, 94 156 Z" fill="url(#flameMid-${uid})" />
                  </g>
                  <!-- 內層柔亮金白火芯 -->
                  <g class="burn-flame-core">
                    <path d="M94 146 C84 130, 86 112, 98 96 C108 82, 122 72, 138 66 C134 82, 122 100, 110 118 C103 128, 99 138, 96 148 Z" fill="url(#flameCore-${uid})" />
                  </g>
                  <!-- 焦褐炭灰紙緣（不規則手繪焦邊） -->
                  <path class="burn-char-ash" d="M84 156 C90 144, 96 134, 102 124 C108 114, 106 105, 114 96 C122 87, 132 84, 140 76 C149 67, 160 64, 173 57 C163 68, 152 74, 144 83 C136 92, 128 96, 120 106 C112 116, 113 124, 106 135 C100 144, 94 152, 89 161 Z" fill="url(#charEdge-${uid})" />
                  <!-- 熾熱金橘熔火細線 -->
                  <path class="burn-ember-seam" d="M86 156 C92 145, 98 135, 104 125 C110 115, 108 106, 116 97 C124 88, 134 85, 142 77 C150 68, 161 65, 172 58" fill="none" stroke="url(#emberLine-${uid})" stroke-width="2.4" stroke-linecap="round" filter="url(#emberGlow-${uid})" />
                </g>
              </svg>
              <span class="burn-embers-layer">${buildBurningEnvelopeEmbersHtml()}</span>
              ${sealInfo.tapeText ? `<span class="burn-tape-label">${escapeHtml(sealInfo.tapeText)}</span>` : ""}
            </span>
            <span class="burn-letter-footer">
              <span class="burn-letter-cta" data-seal-cta="${card.id}">${escapeHtml(isPeeling ? peelingLabel : sealInfo.buttonText)}</span>
            </span>
          </button>
          <div style="margin-top:10px;text-align:center;">
            <button type="button" class="btn-secondary" style="font-size:12.5px;padding:6px 14px;" data-cancel-confirm="1">${escapeHtml(sealInfo.declineText || "等一下再拆")}</button>
          </div>
        </div>
      `;
    }

    // 該日卡片流
    let cardsHtml = "";
    if (!dayUnlocked) {
      if (mcStrike) {
        stopCountdownTicker();
        cardsHtml = `
          <article class="paper-card paper-card-warm countdown-card is-strike-locked" data-strike-lock-poke="1" role="button" tabindex="0" aria-label="倒數系統罷工鎖定中">
            <div class="strike-lock-badge">
              <span class="strike-lock-icon" id="strike-lock-icon" aria-hidden="true">🔒</span>
              <span>${escapeHtml(mcStrike.lockBadge)}</span>
            </div>

            <span class="section-kicker">${escapeHtml(mcStrike.lockKicker)}</span>
            <h3 class="strike-lock-headline">${escapeHtml(mcStrike.lockHeadline)}</h3>
            <p class="strike-lock-quote">「${escapeHtml(mcStrike.reply)}」</p>

            <div class="countdown-grid" aria-label="倒數計時已鎖定">
              <div class="cd-unit is-frozen">
                <span class="cd-flap-line" aria-hidden="true"></span>
                <span class="cd-num">--</span>
                <span class="cd-lbl">DAYS 天</span>
              </div>
              <div class="cd-unit is-frozen">
                <span class="cd-flap-line" aria-hidden="true"></span>
                <span class="cd-num">--</span>
                <span class="cd-lbl">HRS 時</span>
              </div>
              <div class="cd-unit is-frozen">
                <span class="cd-flap-line" aria-hidden="true"></span>
                <span class="cd-num">--</span>
                <span class="cd-lbl">MIN 分</span>
              </div>
              <div class="cd-unit is-frozen">
                <span class="cd-flap-line" aria-hidden="true"></span>
                <span class="cd-num">--</span>
                <span class="cd-lbl">SEC 秒</span>
              </div>
            </div>

            <div class="strike-lock-footer">${escapeHtml(mcStrike.lockFooter)}</div>
          </article>
        `;
      } else {
        const cd = getCountdownParts(dayObj.unlockAt);
        const dayHeadline = cd.days > 0 ? `還有 ${cd.days} 天` : "不到 24 小時！";
        // 30 天出發準備進度視覺化（純氣氛展示，絕不劇透地點）
        const windowMs = 30 * 86400000;
        const pctRaw = Math.round((1 - Math.min(cd.diff, windowMs) / windowMs) * 100);
        const pct = Math.max(10, Math.min(96, pctRaw));

        cardsHtml = `
          <article class="paper-card paper-card-warm countdown-card" data-countdown-target="${escapeHtml(dayObj.unlockAt)}">
            <div class="cd-magic-stars" aria-hidden="true">
              <span class="cd-star cd-star-1">✦</span>
              <span class="cd-star cd-star-2">✧</span>
              <span class="cd-star cd-star-3">✦</span>
              <span class="cd-star cd-star-4">✧</span>
            </div>

            <div class="countdown-sky-stage" aria-hidden="true">
              <svg class="countdown-arc-svg" viewBox="0 0 280 54" fill="none">
                <path class="cd-arc-base" d="M 24 42 Q 140 2 256 38" stroke="rgba(217,117,91,0.22)" stroke-width="1.6" stroke-dasharray="4 5" stroke-linecap="round"/>
                <path class="cd-arc-flow" d="M 24 42 Q 140 2 256 38" stroke="#E59852" stroke-width="1.8" stroke-dasharray="5 9" stroke-linecap="round"/>
                <circle cx="24" cy="42" r="3.5" fill="#D9755B" opacity="0.7"/>
                <circle cx="256" cy="38" r="4" fill="#F2B857" class="cd-dest-beacon"/>
              </svg>
              <span class="cd-sky-label cd-sky-from">HKG</span>
              <span class="cd-sky-label cd-sky-to">Day ${dayObj.day} ✦</span>
              <span class="countdown-cloud countdown-cloud-1">
                <svg width="26" height="14" viewBox="0 0 26 14" fill="none"><path d="M5 12h16a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 11 2.2 4.5 4.5 0 0 0 3.2 5.4 3.5 3.5 0 0 0 5 12Z" fill="#FFFDF9" stroke="rgba(104,143,181,0.38)" stroke-width="1"/></svg>
              </span>
              <span class="countdown-cloud countdown-cloud-2">
                <svg width="22" height="12" viewBox="0 0 26 14" fill="none"><path d="M5 12h16a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 11 2.2 4.5 4.5 0 0 0 3.2 5.4 3.5 3.5 0 0 0 5 12Z" fill="#FFFDF9" stroke="rgba(233,167,165,0.45)" stroke-width="1"/></svg>
              </span>
              <span class="countdown-plane" id="countdown-plane">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M21 4L3 11.2L9.8 13.6L18.4 6.8L12.1 14.8L14.5 20.5L21 4Z" fill="#FFFDF9" stroke="#C9654B" stroke-width="1.5" stroke-linejoin="round"/>
                  <path d="M9.8 13.6L11.2 18.6L13.1 15.6" fill="#F6D1B8" stroke="#C9654B" stroke-width="1.3" stroke-linejoin="round"/>
                </svg>
              </span>
            </div>

            <span class="section-kicker">Countdown to Day ${dayObj.day} · JST</span>
            <h3 class="countdown-big-days" id="cd-big-days">${escapeHtml(dayHeadline)}</h3>
            <p class="countdown-unlock-meta">✦ 倒數目標：${escapeHtml(formatJstCountdownLabel(dayObj.unlockAt, dayObj.lockedHint))} ✦</p>

            <div class="countdown-grid" aria-label="倒數計時">
              <div class="cd-unit" id="cd-unit-days">
                <span class="cd-flap-line" aria-hidden="true"></span>
                <span class="cd-num" id="cd-days">${String(cd.days).padStart(2, "0")}</span>
                <span class="cd-lbl">DAYS 天</span>
              </div>
              <div class="cd-unit" id="cd-unit-hours">
                <span class="cd-flap-line" aria-hidden="true"></span>
                <span class="cd-num" id="cd-hours">${String(cd.hours).padStart(2, "0")}</span>
                <span class="cd-lbl">HRS 時</span>
              </div>
              <div class="cd-unit" id="cd-unit-mins">
                <span class="cd-flap-line" aria-hidden="true"></span>
                <span class="cd-num" id="cd-mins">${String(cd.mins).padStart(2, "0")}</span>
                <span class="cd-lbl">MIN 分</span>
              </div>
              <div class="cd-unit cd-unit-sec" id="cd-unit-secs">
                <span class="cd-flap-line" aria-hidden="true"></span>
                <span class="cd-num cd-sec-tick" id="cd-secs">${String(cd.secs).padStart(2, "0")}</span>
                <span class="cd-lbl">SEC 秒</span>
              </div>
            </div>

            <div class="cd-progress-wrap" aria-hidden="true">
              <div class="cd-progress-track">
                <div class="cd-progress-fill" id="cd-progress-fill" style="width:${pct}%;">
                  <span class="cd-progress-star">✦</span>
                </div>
              </div>
              <div class="cd-progress-caption">
                <span>✨ 日本時間倒數中</span>
                <span>距離下一頁愈來愈近</span>
              </div>
            </div>

            <div class="countdown-actions">
              <button type="button" class="btn-secondary" data-jump-day0="1">先去執 Day 0 行李 🧳</button>
            </div>
          </article>
        `;
        startCountdownTicker(dayObj.unlockAt, dayObj.unlockAt);
      }
    } else {
      stopCountdownTicker();
      const isCardEverOpened = (c, cIdx) => {
        const st = state.persisted.openedCards[c.id];
        const defFirst = cIdx === 0 && !c.confirmPrompt;
        return st !== undefined || defFirst;
      };

      const isCardSeqUnlocked = (cIdx) => {
        if (cIdx === 0) return true;
        const cur = dayObj.cards[cIdx];
        if (cur && isCardForceUnlocked(cur.id)) return true;
        for (let i = cIdx - 1; i >= 0; i -= 1) {
          const prev = dayObj.cards[i];
          if (isCardEverOpened(prev, i)) return true;
          if (!prev.isOptional) return false;
        }
        return true;
      };

      let openedCount = 0;
      cardsHtml = dayObj.cards
        .map((card, idx) => {
          const cardSeqOk = isCardSeqUnlocked(idx);
          const cardTimeOk = isTimeUnlocked(card.unlockAt) || isCardForceUnlocked(card.id);
          const cardUnlocked = cardSeqOk && cardTimeOk;
          const storedOpen = state.persisted.openedCards[card.id];
          const defaultFirstOpen = idx === 0 && !card.confirmPrompt;
          const hasEverUnsealed = isCardEverOpened(card, idx);
          const isOpened =
            cardUnlocked &&
            (storedOpen === true || (storedOpen === undefined && defaultFirstOpen));
          if (isOpened) openedCount += 1;
          const isPendingConfirm = state.pendingConfirmCardId === card.id;
          const isJustUnlocked = state.justUnlockedCardId === card.id;
          const sealInfo = window.SURPRISE_SEAL_CARDS && window.SURPRISE_SEAL_CARDS[card.id];
          const isFireChallengeCard = !!(sealInfo && sealInfo.style === "watercolor-fire");

          const cardClasses = ["quest-card", "stagger-item"];
          if (!cardUnlocked) cardClasses.push("is-locked");
          if (card.isLetter) cardClasses.push("is-letter");
          if (isFireChallengeCard && !hasEverUnsealed) cardClasses.push("is-mystery-challenge");
          if (card.isPunishment) cardClasses.push("is-punishment");
          if (isJustUnlocked) {
            cardClasses.push("just-unlocked");
            if (sealInfo) {
              cardClasses.push("is-magic-revealed");
            }
            if (card.isPunishment) {
              cardClasses.push("is-punish-revealed");
            }
          }

          const displayTiming = !cardSeqOk
            ? "完成上一關後解鎖"
            : !hasEverUnsealed && card.sealedTiming
            ? card.sealedTiming
            : !hasEverUnsealed
            ? `第 ${card.num} 張卡片 · 待翻開`
            : card.timing;
          const displayTitle = !cardSeqOk
            ? card.isPunishment
              ? "😿 本喵自罰道歉卡 · 完成上一關後解鎖"
              : "先翻開上一張卡片 · 待解鎖"
            : !cardTimeOk
            ? "尚未到解鎖時間 · 待揭曉"
            : !hasEverUnsealed
            ? card.sealedTitle || "神秘卡片 · 點擊翻開揭曉"
            : card.title;

          const statusIcon = !cardUnlocked
            ? `<span class="lock-icon-target" data-lock-target="${card.id}">🔒</span>`
            : isOpened
            ? `<span style="color:${card.isPunishment ? "#B83B28" : "var(--orange)"};font-size:13px;font-weight:700;">已展開 ▾</span>`
            : `<span style="color:${card.isPunishment ? "#B83B28" : "var(--orange-deep)"};font-size:13px;font-weight:700;"><span class="unread-dot" aria-hidden="true"></span>${card.isPunishment ? "睇本喵受罰 ▸" : !hasEverUnsealed && card.sealedTitle ? "拆開看看 ▸" : "拆開卡片 ▸"}</span>`;

          let drawerHtml = "";
          if (isPendingConfirm && cardUnlocked && !isOpened) {
            if (sealInfo) {
              const isPeeling = state.peelingCardId === card.id;
              drawerHtml = buildBurningEnvelopeDrawerHtml(card, dayObj, sealInfo, isPeeling);
            } else {
              drawerHtml = `
                <div class="confirm-drawer ${card.isPunishment ? "is-punishment-drawer" : ""}">
                  <p class="confirm-drawer-q">${escapeHtml(card.confirmPrompt || "準備好翻開這張卡片了嗎？")}</p>
                  <div class="confirm-actions">
                    <button type="button" class="${card.isPunishment ? "btn-punish-confirm" : "btn-primary"}" style="flex:1;padding:10px 14px;font-size:14px;" data-confirm-open="${card.id}" data-day-num="${dayObj.day}">
                      ${card.isPunishment ? "睇本喵社死道歉 🤣" : "翻開這張卡 🍊"}
                    </button>
                    <button type="button" class="btn-secondary" data-cancel-confirm="1">${card.isPunishment ? "一陣先笑佢" : "等一下再開"}</button>
                  </div>
                </div>
              `;
            }
          }

          let bodyHtml = "";
          if (isOpened) {
            const dropoff = card.blindDropoff || null;
            const drawnStops = dropoff && state.persisted.dropoffResults ? state.persisted.dropoffResults[card.id] : null;
            const drawnLot = dropoff && drawnStops ? dropoff.lots.find((l) => l.stops === drawnStops) : null;
            const spoilerOpen = !!(
              dropoff &&
              ((state.persisted.dropoffSpoilerOpen && state.persisted.dropoffSpoilerOpen[card.id]) ||
                state.dropoffSpoilerOpen[card.id])
            );

            const kobeData = (state.persisted && state.persisted.kobeChallenge) || { item: "", rating: 0, review: "" };
            const kobeReviewHtml = card.kobeChallenge
              ? `<div class="journal-input-box kobe-review-box">
                  <div class="journal-input-head">
                    <span class="journal-input-kicker">🍽️ 神戶盲測食評紀錄（選填・自動雲端同步）</span>
                    <span class="journal-save-hint" id="kobe-save-hint">自動儲存 ✦</span>
                  </div>
                  <label class="journal-field-label" for="kobe-item-input">你挑戰了什麼？</label>
                  <input
                    type="text"
                    id="kobe-item-input"
                    class="journal-text-input"
                    data-kobe-field="item"
                    value="${escapeHtml(kobeData.item)}"
                    placeholder="例如：神戶牛可樂餅、南京町老祥記豬肉包…"
                    autocomplete="off"
                  />
                  <div class="journal-field-label" style="margin-top:10px;">這一口給幾顆星？（可選）</div>
                  <div class="kobe-star-row" role="radiogroup" aria-label="神戶盲測星級評分">
                    ${[1, 2, 3, 4, 5]
                      .map(
                        (star) => `
                      <button
                        type="button"
                        class="kobe-star-btn ${Number(kobeData.rating) >= star ? "is-lit" : ""}"
                        data-kobe-star="${star}"
                        aria-label="${star} 顆星"
                        aria-pressed="${Number(kobeData.rating) === star ? "true" : "false"}"
                      >★</button>
                    `
                      )
                      .join("")}
                    ${
                      Number(kobeData.rating) > 0
                        ? `<span class="kobe-star-label">${Number(kobeData.rating)} / 5 顆星</span>`
                        : `<span class="kobe-star-label is-muted">點一下評分</span>`
                    }
                  </div>
                  <label class="journal-field-label" for="kobe-review-input" style="margin-top:10px;">真實評價／心得</label>
                  <textarea
                    id="kobe-review-input"
                    class="journal-textarea"
                    data-kobe-field="review"
                    rows="3"
                    placeholder="好吃嗎？有沒有挖到寶或小踩雷？記下當下的味道…"
                  >${escapeHtml(kobeData.review)}</textarea>
                </div>`
              : "";

            const gratitudeHtml = card.gratitudeDay
              ? (() => {
                  const gKey = `day${card.gratitudeDay}`;
                  const useLargeBox = Number(card.gratitudeDay) >= 3;
                  const arr =
                    (state.persisted.gratitudeNotes && state.persisted.gratitudeNotes[gKey]) || ["", "", ""];
                  const placeholders = [
                    "1. 今天一件讓你嘴角上揚的小事…",
                    "2. 一個想謝謝的人、風景或味道…",
                    "3. 給今天的自己一個小肯定…"
                  ];
                  return `
                    <div class="journal-input-box gratitude-box ${useLargeBox ? "is-large-gratitude" : ""}">
                      <div class="journal-input-head">
                        <span class="journal-input-kicker">✨ 今晚的三個感恩瞬間｜Three Gratitude Moments</span>
                        <span class="journal-save-hint" id="gratitude-save-hint-${gKey}">選填・自動儲存</span>
                      </div>
                      ${
                        card.gratitudeForeshadow
                          ? `<p class="gratitude-foreshadow">🍊 ${escapeHtml(card.gratitudeForeshadow)}</p>`
                          : ""
                      }
                      <div class="gratitude-inputs-stack">
                        ${[0, 1, 2]
                          .map((i) =>
                            useLargeBox
                              ? `
                          <div class="gratitude-input-row is-multiline">
                            <span class="gratitude-num-pill">${i + 1}</span>
                            <textarea
                              rows="3"
                              class="journal-textarea gratitude-line-textarea"
                              data-gratitude-day="${gKey}"
                              data-gratitude-idx="${i}"
                              placeholder="${placeholders[i]}"
                            >${escapeHtml(arr[i] || "")}</textarea>
                          </div>
                        `
                              : `
                          <div class="gratitude-input-row">
                            <span class="gratitude-num-pill">${i + 1}</span>
                            <input
                              type="text"
                              class="journal-text-input gratitude-line-input"
                              data-gratitude-day="${gKey}"
                              data-gratitude-idx="${i}"
                              value="${escapeHtml(arr[i] || "")}"
                              placeholder="${placeholders[i]}"
                              autocomplete="off"
                            />
                          </div>
                        `
                          )
                          .join("")}
                      </div>
                      <p class="gratitude-notes-hint">📝 如果想寫更長的私密日記，隨時可以打開 iPhone 備忘錄自由記錄。</p>
                    </div>
                  `;
                })()
              : "";

            const wrappedTriggerHtml = card.showWrappedTrigger
              ? (() => {
                  const unlocked = isWrappedReviewUnlocked();
                  const realUnlocked = isWrappedReviewActuallyUnlocked();
                  const hasTimeLock = !!(reviewBookData && reviewBookData.unlocked === true && reviewBookData.unlockAt);
                  if (!unlocked) {
                    return `<div class="wrapped-trigger-card is-secret-locked">
                      <span class="wrapped-trigger-kicker">🔒 神秘登機前驚喜・${hasTimeLock ? "12/30 19:15 JST 解封" : "待解封"}</span>
                      <h4 class="wrapped-trigger-title">一份正在秘密封印中的壓軸禮物</h4>
                      <p class="wrapped-trigger-desc">${
                        hasTimeLock
                          ? "這份只屬於這九天的壓軸禮物將於日本時間 12/30 19:15 準時解封。登機前坐在閘口旁，時間到了再點進來拆封吧 🍊"
                          : "策劃人還在為你趕工籌備一個只屬於這九天的神秘驚喜。等收到通知或時間到了，回來點一下這裡就會解封 🍊"
                      }</p>
                      <button type="button" class="btn-secondary full-width wrapped-locked-btn" data-locked-wrapped="1">
                        🔒 ${hasTimeLock ? "12/30 19:15（日本時間）準時解封" : "驚喜尚未解封（先保密！）"}
                      </button>
                    </div>`;
                  }
                  return `<div class="wrapped-trigger-card">
                    <span class="wrapped-trigger-kicker">🎁 關西機場登機前神秘驚喜・已解封</span>
                    ${
                      state.previewMode && !realUnlocked
                        ? `<div class="wrapped-preview-lock-note">🔒 正式模式將於日本時間 12/30 19:15 自動解封（預覽模式可搶先翻閱全冊）</div>`
                        : ""
                    }
                    <h4 class="wrapped-trigger-title">這九天的秘密禮物，已經為你準備好了</h4>
                    <p class="wrapped-trigger-desc">乘搭 UO689 登機前，點一下拆封這份只屬於你的壓軸驚喜吧（可隨時重播與截圖保存）。</p>
                    <button type="button" class="btn-primary full-width wrapped-open-btn" data-open-wrapped="1">
                      ✨ 拆封這份神秘驚喜
                    </button>
                  </div>`;
                })()
              : "";

            const dropoffLotHtml = dropoff
              ? `<div class="dropoff-lot-stage">
                  <div class="dropoff-lot-kicker">${escapeHtml(dropoff.kicker)}</div>
                  <div class="dropoff-lot-heading">${escapeHtml(dropoff.heading)}</div>
                  <div class="dropoff-lot-sub">${escapeHtml(dropoff.sub)}</div>
                  <div class="dropoff-lot-actions">
                    <button type="button" class="btn-primary" data-draw-dropoff="${card.id}" id="dropoff-btn-${card.id}">
                      ${escapeHtml(drawnLot ? dropoff.redrawLabel : dropoff.buttonLabel)}
                    </button>
                  </div>
                  <div class="dropoff-ticket" id="dropoff-ticket-${card.id}"${drawnLot ? "" : " hidden"}>
                    <div class="dropoff-ticket-label">你的神秘下車指令</div>
                    <div class="dropoff-ticket-main" id="dropoff-main-${card.id}">${drawnLot ? escapeHtml(drawnLot.command) : ""}</div>
                    <div class="dropoff-ticket-hint" id="dropoff-hint-${card.id}">${drawnLot ? escapeHtml(drawnLot.hint) : ""}</div>
                  </div>
                </div>`
              : "";

            const dropoffSpoilerHtml = dropoff
              ? `<div class="dropoff-spoiler-card">
                  <button type="button" class="dropoff-spoiler-toggle" data-toggle-dropoff-spoiler="${card.id}" aria-expanded="${spoilerOpen ? "true" : "false"}">
                    <span>${escapeHtml(dropoff.spoilerTitle)}</span>
                    <span class="dropoff-spoiler-arrow">${spoilerOpen ? "收合 ▴" : "展開彩蛋 ▾"}</span>
                  </button>
                  ${
                    spoilerOpen
                      ? `<div class="dropoff-spoiler-body">
                          <p class="dropoff-spoiler-note">
                            ${
                              drawnLot
                                ? `🎉 你剛才抽到「再過 <strong>${drawnLot.stops} 站</strong>」→ 落點是 <strong>${escapeHtml(drawnLot.station)}</strong>（${escapeHtml(drawnLot.distance)}）！`
                                : "（抽完籤後回到酒店再展開這裡，會自動幫你高亮剛才被丟包的車站與距離！）"
                            }
                          </p>
                          <div class="dropoff-station-list">
                            ${dropoff.lots
                              .map(
                                (l) => `
                              <div class="dropoff-station-row ${drawnStops === l.stops ? "is-drawn" : ""}">
                                <div class="dropoff-station-head">
                                  <strong>再過 ${l.stops} 站 → ${escapeHtml(l.station)}</strong>
                                  <span>${escapeHtml(l.distance)}</span>
                                </div>
                                <div class="dropoff-station-desc">${escapeHtml(l.note)}</div>
                              </div>
                            `
                              )
                              .join("")}
                          </div>
                        </div>`
                      : ""
                  }
                </div>`
              : "";

            bodyHtml = `
              <div class="quest-card-body">
                ${
                  card.isPunishment && card.punishmentVerdict
                    ? `<div class="punishment-verdict-banner" role="note">
                        <div class="punishment-verdict-text">
                          <span class="punishment-verdict-kicker">ORANGE CAT COURT · SPECIAL VERDICT</span>
                          <span class="punishment-verdict-sub">${escapeHtml(card.punishmentVerdict.sub)}</span>
                        </div>
                        <span class="punishment-hanko-stamp" aria-hidden="true">${escapeHtml(card.punishmentVerdict.stamp)}</span>
                      </div>`
                    : ""
                }
                ${
                  card.illustration && card.illustration.src
                    ? `<figure class="card-illustration-card">
                        <img
                          src="${escapeHtml(card.illustration.src)}"
                          alt="${escapeHtml(card.illustration.alt || card.title)}"
                          class="card-illustration-img"
                          loading="lazy"
                        />
                        ${
                          card.illustration.caption
                            ? `<figcaption class="card-illustration-caption">${escapeHtml(card.illustration.caption)}</figcaption>`
                            : ""
                        }
                      </figure>`
                    : ""
                }
                ${
                  card.acceptedBanner
                    ? `<div class="challenge-accepted-banner"><span>${escapeHtml(card.acceptedBanner)}</span><span>No turning back 😉</span></div>`
                    : ""
                }
                ${
                  card.washiNote
                    ? `<div class="washi-sticker"><span class="washi-sticker-label">🌿 和紙小貼紙 · 為何特別</span>${escapeHtml(card.washiNote)}</div>`
                    : ""
                }
                ${card.quoteBox ? `<div class="quote-inset">${escapeHtml(card.quoteBox)}</div>` : ""}
                ${gratitudeHtml}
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
                ${kobeReviewHtml}
                ${wrappedTriggerHtml}
                ${dropoffLotHtml}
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
                ${dropoffSpoilerHtml}
                ${card.extraNote ? `<div class="extra-note">${escapeHtml(card.extraNote)}</div>` : ""}
                ${!card.gratitudeDay && card.diaryNote ? `<div class="diary-note">📝 ${escapeHtml(card.diaryNote)}</div>` : ""}
                ${
                  card.urgentAlert
                    ? `<div class="urgent-humor-box" role="note">
                        <span class="urgent-humor-badge">${escapeHtml(card.urgentAlert.badge)}</span>
                        <div class="urgent-humor-title">${escapeHtml(card.urgentAlert.title)}</div>
                        <p class="urgent-humor-body">${escapeHtml(card.urgentAlert.body)}</p>
                      </div>`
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
                    ? (() => {
                        const sMeta = window.DAILY_STAMPS && window.DAILY_STAMPS[`day${dayObj.day}`];
                        const sName = sMeta ? `「${sMeta.title}」` : ` Day ${dayObj.day} `;
                        return `<div class="stamp-trigger-row">
                          <button type="button" class="btn-primary" data-stamp-day="${dayObj.day}">
                            ${dayStamped ? `✓ 已蓋上${escapeHtml(sName)}專屬郵戳（再看一次）` : `蓋上${escapeHtml(sName)}專屬郵戳 🍊`}
                          </button>
                        </div>`;
                      })()
                    : ""
                }
                ${
                  card.nextHint
                    ? `<div class="next-card-callout ${card.isBedtime ? "is-bedtime-next" : ""}" role="note">
                        <div class="next-card-callout-head">
                          <span class="next-card-callout-icon" aria-hidden="true">${card.isBedtime ? "🌙" : "⏰"}</span>
                          <span class="next-card-callout-label">${card.isBedtime ? "今日完成 · 下一日開啟提示" : "幾時打開下一張卡？"}</span>
                        </div>
                        <p class="next-card-callout-text">${escapeHtml(card.nextHint)}</p>
                      </div>`
                    : ""
                }
              </div>
            `;
          }

          return `
            <article class="${cardClasses.join(" ")}" style="--stagger-i:${idx};" data-card-article="${card.id}">
              <div class="quest-card-tape ${card.isPunishment ? "is-punishment-tape" : isFireChallengeCard ? "is-fire-tape" : ""}" aria-hidden="true"></div>
              <button type="button" class="quest-card-header" data-toggle-card="${card.id}" data-day-num="${dayObj.day}">
                <span class="quest-card-num">${escapeHtml(card.num)}</span>
                <span class="quest-card-head-text">
                  <span class="quest-card-timing">
                    <span>${escapeHtml(displayTiming)}</span>
                    ${
                      card.isPunishment
                        ? `<span class="punishment-badge">😿 本喵自罰道歉令</span>`
                        : card.isOptional
                        ? `<span class="optional-badge">Optional · 可跳過</span>`
                        : ""
                    }
                  </span>
                  <span class="quest-card-title">${escapeHtml(displayTitle)}</span>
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

    const meta = window.JOURNEY_META || {};
    const topChromeHtml = mcStrike
      ? `
      <header class="strike-solo-header">
        <button type="button" id="secret-preview-trigger" class="base-title-btn strike-solo-title-btn" aria-label="橘光關西標題">
          <h1 class="hand-title">${escapeHtml(meta.englishTitle || "Kansai Trip")}</h1>
          <p class="base-zh-title">《${escapeHtml(meta.title || "橘光關西・九日漫遊日誌")}》</p>
        </button>
      </header>
      `
      : `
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
      `;

    container.innerHTML = `
      ${topChromeHtml}

      <div class="polaroid-wrap">
        <div class="washi-tape washi-tape-top-left" aria-hidden="true"></div>
        <div class="washi-tape washi-tape-top-right" aria-hidden="true"></div>
        ${
          dayUnlocked
            ? (() => {
                const backNote =
                  (window.POLAROID_BACKS && window.POLAROID_BACKS[dayObj.day]) ||
                  "願今天的風景與微風，都溫柔留在你的關西記憶裡 🍊";
                const sMeta = window.DAILY_STAMPS && window.DAILY_STAMPS[`day${dayObj.day}`];
                const stampInk = sMeta ? sMeta.color : "var(--orange)";
                return `<div class="polaroid-flip-scene">
                  <button type="button" class="polaroid-flip-card ${state.polaroidFlipped ? "is-flipped" : ""}" id="polaroid-flip-card" data-flip-polaroid="1" aria-label="翻轉拍立得查看背面悄悄話">
                    <span class="polaroid-face polaroid-face-front polaroid-frame">
                      <img src="${escapeHtml(polaroidImg)}" alt="${escapeHtml(polaroidCaption)}" class="polaroid-photo" />
                      <span class="polaroid-caption-bar">
                        <span class="polaroid-caption">${escapeHtml(polaroidCaption)}</span>
                        <span class="polaroid-tag">${escapeHtml(polaroidTag)} · ↺</span>
                      </span>
                    </span>
                    <span class="polaroid-face polaroid-face-back polaroid-frame">
                      <span class="polaroid-back-inner">
                        <span class="polaroid-back-top">
                          <span class="polaroid-back-kicker">Day ${dayObj.day} · 拍立得背面悄悄話</span>
                          <span class="polaroid-back-stamp" style="color:${stampInk};" aria-hidden="true">${getStampSvg(`day${dayObj.day}`)}</span>
                        </span>
                        <span class="polaroid-back-note">${escapeHtml(backNote)}</span>
                        <span class="polaroid-back-hint">再點一下翻回正面照片 ↺</span>
                      </span>
                    </span>
                  </button>
                </div>`;
              })()
            : (() => {
                if (mcStrike) {
                  const showBubble = !!state.maineCoonSpoken;
                  return `<button type="button" class="polaroid-frame is-countdown-polaroid is-mainecoon-strike" id="countdown-polaroid" data-cat-poke="1" style="width:100%;text-align:left;border:1px solid rgba(162,132,102,0.18);">
                    <span class="cd-polaroid-hint is-strike-hint" id="cd-cat-hint" aria-hidden="true">${escapeHtml(showBubble ? mcStrike.cornerHintTouched : mcStrike.cornerHint)}</span>
                    <span class="mc-sleep-zzz-layer" aria-hidden="true">
                      <span class="mc-sleep-zzz z1">z</span>
                      <span class="mc-sleep-zzz z2">Z</span>
                      <span class="mc-sleep-zzz z3">Z</span>
                    </span>
                    <img src="${escapeHtml(polaroidImg)}" alt="${escapeHtml(polaroidCaption)}" class="polaroid-photo" />
                    <span class="polaroid-caption-bar">
                      <span class="polaroid-caption">${escapeHtml(polaroidCaption)}</span>
                      <span class="polaroid-tag is-strike-tag">${escapeHtml(polaroidTag)}</span>
                    </span>
                  </button>
                  <div class="cat-roast-bubble" id="cat-roast-bubble" role="status"${showBubble ? "" : " hidden"}>
                    <div class="cat-roast-head">
                      <span class="banter-speaker" id="cat-roast-speaker">${escapeHtml(mcStrike.speaker)}</span>
                      <button type="button" class="cat-roast-close" data-dismiss-cat-roast="1" aria-label="關閉緬因貓對話">✕</button>
                    </div>
                    <p class="banter-text" id="cat-roast-text">${escapeHtml(mcStrike.reply)}</p>
                  </div>`;
                }
                const roasts = window.CAT_POKE_ROASTS || [];
                const activeRoast =
                  state.catRoastVisible && state.catRoastIndex >= 0 && roasts[state.catRoastIndex]
                    ? roasts[state.catRoastIndex]
                    : "";
                return `<button type="button" class="polaroid-frame is-countdown-polaroid" id="countdown-polaroid" data-cat-poke="1" style="width:100%;text-align:left;border:1px solid rgba(162,132,102,0.18);">
                  <span class="cd-polaroid-hint" id="cd-cat-hint" aria-hidden="true">點一下橘貓 🐾</span>
                  <img src="${escapeHtml(polaroidImg)}" alt="${escapeHtml(polaroidCaption)}" class="polaroid-photo" />
                  <span class="polaroid-caption-bar">
                    <span class="polaroid-caption">${escapeHtml(polaroidCaption)}</span>
                    <span class="polaroid-tag">${escapeHtml(polaroidTag)}</span>
                  </span>
                </button>
                <div class="cat-roast-bubble" id="cat-roast-bubble" role="status"${activeRoast ? "" : " hidden"}>
                  <div class="cat-roast-head">
                    <span class="banter-speaker" id="cat-roast-speaker">🐱 橘貓主子抗議：</span>
                    <button type="button" class="cat-roast-close" data-dismiss-cat-roast="1" aria-label="關閉橘貓吐槽">✕</button>
                  </div>
                  <p class="banter-text" id="cat-roast-text">${escapeHtml(activeRoast)}</p>
                </div>`;
              })()
        }
      </div>

      ${
        dayUnlocked
          ? `<div class="day-story-box">
              <p class="day-quote">${escapeHtml(dayObj.quote)}</p>
              <h2 class="day-story-title">${escapeHtml(dayObj.title)}</h2>
              <p class="day-story-text">${escapeHtml(dayObj.story)}</p>
              ${
                dayObj.day === 1 && window.DAY1_PREFACE
                  ? `<button type="button" class="preface-reread-btn" data-open-preface="1">🐱 橘貓代讀・重看策劃人的《序》</button>`
                  : ""
              }
            </div>`
          : ""
      }

      <div class="quest-cards-stream">${cardsHtml}</div>

      <nav class="day-bottom-nav" aria-label="切換上／下一日行程">
        ${
          dayObj.day > 1
            ? `<button type="button" class="day-bottom-btn" data-select-day="${dayObj.day - 1}" data-scroll-top="1">← Day ${dayObj.day - 1}</button>`
            : `<span class="day-bottom-spacer" aria-hidden="true"></span>`
        }
        <span class="day-bottom-indicator">Day ${dayObj.day} / 9</span>
        ${
          dayObj.day < 9
            ? `<button type="button" class="day-bottom-btn is-next" data-select-day="${dayObj.day + 1}" data-scroll-top="1">前往 Day ${dayObj.day + 1} →</button>`
            : `<button type="button" class="day-bottom-btn is-next" data-go-tab="base">回到大本營 🍊</button>`
        }
      </nav>
    `;

    if (
      state.activeTab === "quests" &&
      dayObj.day === 1 &&
      dayUnlocked &&
      !isStrikeLockdown() &&
      window.DAY1_PREFACE &&
      !hasSeenDay1Preface()
    ) {
      openPrefaceModal();
    }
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

  function renderRandomRestCard(r, day1Unlocked, containerId) {
    if (!r) return "";
    const fallbackMaps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${r.jpName} ${r.city} ${r.subDistrict}`
    )}`;
    const mapHref = r.mapsUrl || fallbackMaps;
    return `
      <div class="roulette-result-card" id="${escapeHtml(containerId)}">
        <div class="rest-top-tags">
          ${day1Unlocked ? `<span class="rest-tag rest-tag-district">${escapeHtml(r.district)}</span>` : ""}
          <span class="rest-tag rest-tag-cuisine">${escapeHtml(r.cuisine)}</span>
          <span class="rest-tag rest-tag-booking">${escapeHtml(r.booking)}</span>
        </div>
        <h3 class="rest-name" style="margin-top:4px;">${escapeHtml(r.jpName)}</h3>
        <div class="rest-zh">${escapeHtml(r.zhName)}</div>
        <div class="rest-meta-grid">
          <span>🪑 ${escapeHtml(r.soloFriendly)}</span>
          <span>💴 ${escapeHtml(r.budget)}</span>
        </div>
        ${r.mustOrder ? `<div class="rest-dish"><strong>推薦必點：</strong>${escapeHtml(r.mustOrder)}</div>` : ""}
        <div class="rest-actions" style="margin-top:10px;">
          <span class="rest-source">${escapeHtml(r.sourceTag)}</span>
          <a href="${escapeHtml(mapHref)}" target="_blank" rel="noopener noreferrer" class="btn-soft-orange">📍 Google Maps 開啟 ↗</a>
        </div>
      </div>
    `;
  }

  function renderOracleTab() {
    const container = document.getElementById("panel-oracle");
    const cards = window.FOOD_ORACLE_CARDS;
    const activeCard = cards.find((c) => c.id === state.oracleDrawnId) || cards[0];
    const day1Unlocked = isTimeUnlocked(window.DAYS_DATA[0].unlockAt);
    const drawnRest = window.RESTAURANTS.find((r) => r.id === state.randomRestId) || null;
    const poolCount =
      day1Unlocked && state.randomRestCity !== "全部"
        ? window.RESTAURANTS.filter((r) => r.city === state.randomRestCity).length
        : window.RESTAURANTS.length;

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

      <article class="paper-card paper-card-warm roulette-card">
        <span class="section-kicker">Restaurant Roulette</span>
        <h3 class="section-heading">🎰 唔知食咩？隨機抽一間餐廳</h3>
        <p class="body-copy" style="font-size:13px;color:var(--ink-soft);">直接從精選獨遊餐廳清單（共 ${poolCount} 間）幫你隨機轉出一間，一秒終結選擇困難！</p>
        ${
          day1Unlocked
            ? `<div class="chip-scroll" style="margin-bottom:12px;">
                ${["全部", "大阪", "京都"]
                  .map(
                    (c) =>
                      `<button type="button" class="filter-chip ${state.randomRestCity === c ? "is-active" : ""}" data-roulette-city="${c}">${c === "全部" ? "全關西" : c}</button>`
                  )
                  .join("")}
              </div>`
            : ""
        }
        <div class="roulette-slot-window" id="oracle-roulette-ticker" hidden></div>
        <button type="button" class="btn-primary full-width" data-spin-restaurant="oracle">
          ${drawnRest ? "🎲 換一間試試手氣" : "🎰 隨機幫我抽一間餐廳"}
        </button>
        ${renderRandomRestCard(drawnRest, day1Unlocked, "oracle-roulette-result")}
      </article>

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
  function getRestKey(r) {
    return (r && (r.id || r.jpName)) || "";
  }

  function getFilteredRestaurants() {
    const day1Unlocked = isTimeUnlocked(window.DAYS_DATA[0].unlockAt);
    const wishMap = (state.persisted && state.persisted.restWishlist) || {};
    const visitMap = (state.persisted && state.persisted.restVisited) || {};
    let list = window.RESTAURANTS.slice();
    if (state.restWishlistOnly) {
      list = list.filter((r) => !!wishMap[getRestKey(r)]);
    }
    if (state.restVisitedOnly) {
      list = list.filter((r) => !!visitMap[getRestKey(r)]);
    }
    // Day 1 解鎖前不提供區域／篩選／排序，僅呈現清單與個人收藏／已插旗過濾
    if (!day1Unlocked) return list;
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
    const day1Unlocked = isTimeUnlocked(window.DAYS_DATA[0].unlockAt);
    const wishMap = (state.persisted && state.persisted.restWishlist) || {};
    const visitMap = (state.persisted && state.persisted.restVisited) || {};
    const wishCount = all.filter((r) => !!wishMap[getRestKey(r)]).length;
    const visitCount = all.filter((r) => !!visitMap[getRestKey(r)]).length;

    const poolForDistricts = state.restCity === "全部" ? all : all.filter((r) => r.city === state.restCity);
    const districts = ["全部", ...Array.from(new Set(poolForDistricts.map((r) => r.district)))];
    const cuisines = ["全部", ...Array.from(new Set(all.map((r) => r.cuisine)))];
    const filtered = getFilteredRestaurants();
    const showKyotoNotice = day1Unlocked && state.restCity !== "大阪" && filtered.some((r) => r.city === "京都");

    const personalChipsHtml = `
      <div class="filter-block">
        <div class="filter-label">我的美食足跡</div>
        <div class="chip-scroll">
          <button type="button" class="filter-chip chip-wish ${state.restWishlistOnly ? "is-active" : ""}" data-rest-wishonly="1">
            ❤️ 已收藏${wishCount > 0 ? ` (${wishCount})` : ""}
          </button>
          <button type="button" class="filter-chip chip-visit ${state.restVisitedOnly ? "is-active" : ""}" data-rest-visitonly="1">
            🥢 已插旗${visitCount > 0 ? ` (${visitCount})` : ""}
          </button>
          ${
            !day1Unlocked && (state.restWishlistOnly || state.restVisitedOnly)
              ? `<button type="button" class="filter-chip" data-rest-reset="1" style="border-style:dashed;color:var(--orange-deep);">✕ 顯示全部</button>`
              : ""
          }
        </div>
      </div>
    `;

    const filterPanelHtml = day1Unlocked
      ? `
        ${personalChipsHtml}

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
              state.restWishlistOnly ||
              state.restVisitedOnly ||
              state.restBudgetSort !== "default"
                ? `<button type="button" class="filter-chip" data-rest-reset="1" style="border-style:dashed;color:var(--orange-deep);">✕ 重設篩選</button>`
                : ""
            }
          </div>
        </div>
      `
      : `
        ${personalChipsHtml}
        <div class="extra-note" style="margin-top:6px;">🔒 區域篩選與排序功能將於 12/22（Day 1）自動開放；出發前可以先收藏「❤️ 想去」的愛店！</div>
      `;

    return `
      <div class="kit-back-row">
        <button type="button" class="btn-secondary" data-kit-section="">← 返回旅途小幫手</button>
      </div>

      <article class="paper-card paper-card-warm">
        <div class="wc-sketch-wrap wc-sketch-compact">
          <img src="./assets/sketch-food.jpg" alt="手繪壽司與抹茶水彩插畫" class="wc-sketch-art" />
        </div>
        <span class="section-kicker">Solo Dining Guide</span>
        <h2 class="section-heading">🍜 獨遊餐廳清單（共 ${all.length} 間）</h2>
        <p class="body-copy" style="font-size:13px;color:var(--ink-soft);">${escapeHtml(window.RESTAURANT_META.dietaryRules)}</p>

        ${filterPanelHtml}
      </article>

      ${showKyotoNotice ? `<div class="kyoto-yearend-notice">🍁 ${escapeHtml(window.RESTAURANT_META.kyotoNotice)}</div>` : ""}

      <div class="dining-roulette-bar">
        <div class="restaurant-count" style="margin:0;">${day1Unlocked || state.restWishlistOnly || state.restVisitedOnly ? `符合條件：共 <strong>${filtered.length}</strong> 間餐廳` : `全清單預覽：共 <strong>${filtered.length}</strong> 間餐廳`}</div>
        ${
          filtered.length > 0
            ? `<button type="button" class="btn-soft-orange" data-spin-restaurant="dining">🎰 隨機抽一間</button>`
            : ""
        }
      </div>
      <div class="roulette-slot-window" id="dining-roulette-ticker" hidden></div>
      ${renderRandomRestCard(
        filtered.find((r) => r.id === state.randomDiningId) || null,
        day1Unlocked,
        "dining-roulette-result"
      )}

      <div class="restaurant-list">
        ${
          filtered.length === 0
            ? `<article class="paper-card" style="text-align:center;">
                <p class="body-copy">這個組合暫時沒有符合的餐廳，試試切換回「全部」標籤吧！</p>
                <button type="button" class="btn-secondary" data-rest-reset="1">重設篩選條件</button>
              </article>`
            : filtered
                .map((r) => {
                  const rKey = getRestKey(r);
                  const isWished = !!wishMap[rKey];
                  const isVisited = !!visitMap[rKey];
                  const fallbackMaps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    `${r.jpName} ${r.city} ${r.subDistrict}`
                  )}`;
                  const mapHref = r.mapsUrl || fallbackMaps;
                  return `
                    <article class="rest-card${isVisited ? " is-visited" : ""}">
                      <div class="rest-top-tags">
                        ${day1Unlocked ? `<span class="rest-tag rest-tag-district">${escapeHtml(r.district)}</span>` : ""}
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
                      <div class="rest-personal-row">
                        <button type="button" class="rest-mark-btn is-wish-btn${isWished ? " is-on" : ""}" data-toggle-rest-wish="${escapeHtml(rKey)}" aria-pressed="${isWished ? "true" : "false"}">
                          ${isWished ? "❤️ 已收藏" : "🤍 想去"}
                        </button>
                        <button type="button" class="rest-mark-btn is-visit-btn${isVisited ? " is-on" : ""}" data-toggle-rest-visit="${escapeHtml(rKey)}" aria-pressed="${isVisited ? "true" : "false"}">
                          ${isVisited ? "🥢 已插旗 ✓" : "🥢 標記插旗"}
                        </button>
                      </div>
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

  function renderCalculatorSection() {
    const inputVal = evalCalcExpr(state.calcExpr);
    const isHkdToJpy = state.calcDir === "hkd2jpy";
    const hkdPerJpy = state.calcRatePer100 / 100;
    const convertedVal = isHkdToJpy ? Math.round(inputVal / hkdPerJpy) : inputVal * hkdPerJpy;
    const hasOp = /[+-]/.test(state.calcExpr);
    const exprHint = state.calcTaxNote
      ? state.calcTaxNote
      : hasOp
      ? formatCalcExprDisplay(state.calcExpr)
      : isHkdToJpy
      ? "點按下方水彩數字鍵輸入港幣金額"
      : "點按下方水彩數字鍵輸入日圓金額";

    const topCurrency = isHkdToJpy ? "HKD" : "JPY";
    const botCurrency = isHkdToJpy ? "JPY" : "HKD";
    const topFormatted = isHkdToJpy ? `HK$ ${formatYen(inputVal)}` : `¥ ${formatYen(inputVal)}`;
    const botFormatted = isHkdToJpy
      ? `≈ ¥ ${formatYen(convertedVal)}`
      : `≈ HK$ ${convertedVal.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}`;

    return `
      <div class="kit-back-row">
        <button type="button" class="btn-secondary" data-kit-section="">← 返回旅途小幫手</button>
      </div>

      <article class="paper-card paper-card-warm calc-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <div>
            <span class="section-kicker">JPY ⇄ HKD Calculator</span>
            <h2 class="section-heading" style="margin-bottom:4px;">💴 日圓 ⇄ 港幣換算小計算機</h2>
          </div>
          <button type="button" class="calc-swap-btn" data-calc-swap="1">
            ${isHkdToJpy ? "⇅ 切回 JPY → HKD" : "⇅ 切換 HKD → JPY"}
          </button>
        </div>

        <div class="calc-rate-bar" aria-label="參考匯率調整">
          <span class="calc-rate-label">參考匯率：100 JPY ≈ <strong id="calc-rate-val">HK$ ${state.calcRatePer100.toFixed(2)}</strong></span>
          <span class="calc-rate-btns">
            <button type="button" class="calc-rate-step" data-rate-delta="-0.01" aria-label="調低匯率">−</button>
            <button type="button" class="calc-rate-step" data-rate-delta="0.01" aria-label="調高匯率">+</button>
          </span>
        </div>

        <div class="calc-screen" role="status" aria-live="polite">
          <div class="calc-expr-line" id="calc-expr-line">${escapeHtml(exprHint)}</div>
          <div class="calc-jpy-line">
            <span class="calc-currency-tag">${topCurrency}</span>
            <span class="calc-jpy-num" id="calc-jpy-num">${topFormatted}</span>
          </div>
          <div class="calc-hkd-line">
            <span class="calc-currency-tag is-hkd">${botCurrency}</span>
            <span class="calc-hkd-num" id="calc-hkd-num">${botFormatted}</span>
          </div>
        </div>

        <div class="calc-tax-row">
          <button type="button" class="calc-tax-chip" data-calc-tax="add">+10% 含稅價</button>
          <button type="button" class="calc-tax-chip" data-calc-tax="free">÷1.1 免稅價</button>
        </div>

        <div class="calc-keypad" role="group" aria-label="自訂匯率數字鍵盤">
          <button type="button" class="calc-key" data-calc-key="7">7</button>
          <button type="button" class="calc-key" data-calc-key="8">8</button>
          <button type="button" class="calc-key" data-calc-key="9">9</button>
          <button type="button" class="calc-key is-fn" data-calc-key="back" aria-label="退格">⌫</button>

          <button type="button" class="calc-key" data-calc-key="4">4</button>
          <button type="button" class="calc-key" data-calc-key="5">5</button>
          <button type="button" class="calc-key" data-calc-key="6">6</button>
          <button type="button" class="calc-key is-clear" data-calc-key="clear">C</button>

          <button type="button" class="calc-key" data-calc-key="1">1</button>
          <button type="button" class="calc-key" data-calc-key="2">2</button>
          <button type="button" class="calc-key" data-calc-key="3">3</button>
          <button type="button" class="calc-key is-op" data-calc-key="+">+</button>

          <button type="button" class="calc-key" data-calc-key="0">0</button>
          <button type="button" class="calc-key" data-calc-key="00">00</button>
          <button type="button" class="calc-key is-eq" data-calc-key="=">=</button>
          <button type="button" class="calc-key is-op" data-calc-key="-">−</button>
        </div>

        <p class="body-copy" style="font-size:12px;color:var(--ink-muted);margin-top:12px;text-align:center;">
          完全離線可用・支援日圓⇄港幣雙向換算與連加購物金額；匯率可按 − / + 微調並自動記住。
        </p>
      </article>
    `;
  }

  function renderKitTab() {
    const container = document.getElementById("panel-kit");
    const kit = window.TRAVEL_KIT_DATA;
    const day1Unlocked = isTimeUnlocked(window.DAYS_DATA[0].unlockAt);

    let bodyHtml = "";
    if (!state.kitSection) {
      let itemIdx = 0;
      const osakaCount = window.RESTAURANTS.filter((r) => r.city === "大阪").length;
      const kyotoCount = window.RESTAURANTS.filter((r) => r.city === "京都").length;
      bodyHtml = `
        <div class="kit-menu-list">
          <button type="button" class="kit-menu-card stagger-item" style="--stagger-i:${itemIdx++};" data-kit-section="dining">
            <span class="kit-icon-pill kit-icon-dining" aria-hidden="true">🍜</span>
            <span class="kit-menu-text">
              <span class="kit-menu-title">獨遊餐廳清單（${window.RESTAURANTS.length} 間）</span>
              <span class="kit-menu-desc">${day1Unlocked ? `大阪 ${osakaCount} 間＋京都 ${kyotoCount} 間・清爽鹹食精選・一鍵導航` : "清爽鹹食與在地小食精選・區域篩選於 Day 1 開放"}</span>
            </span>
            <span style="color:var(--ink-muted);">›</span>
          </button>

          <button type="button" class="kit-menu-card stagger-item" style="--stagger-i:${itemIdx++};" data-kit-section="calc">
            <span class="kit-icon-pill kit-icon-calc" aria-hidden="true">💴</span>
            <span class="kit-menu-text">
              <span class="kit-menu-title">日圓換算小計算機</span>
              <span class="kit-menu-desc">自訂數字鍵盤・一鍵含稅／免稅換算港幣（離線可用）</span>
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

          <button type="button" class="kit-menu-card stagger-item${day1Unlocked ? "" : " is-locked-preview"}" style="--stagger-i:${itemIdx++};" data-kit-section="jp">
            <span class="kit-icon-pill kit-icon-jp" aria-hidden="true">${day1Unlocked ? "🗣️" : "🔒"}</span>
            <span class="kit-menu-text">
              <span class="kit-menu-title">日文隨身卡${day1Unlocked ? "" : `<span class="kit-lock-badge">Day 1 解鎖</span>`}</span>
              <span class="kit-menu-desc">${day1Unlocked ? "無糖可樂・走沙律醬・招牌推薦點餐大字卡" : "將於 Day 1（12/22 06:00 日本時間）自動解鎖"}</span>
            </span>
            <span style="color:var(--ink-muted);">${day1Unlocked ? "›" : "🔒"}</span>
          </button>

          <button type="button" class="kit-menu-card stagger-item" style="--stagger-i:${itemIdx++};" data-kit-section="weather">
            <span class="kit-icon-pill kit-icon-weather" aria-hidden="true">☀️</span>
            <span class="kit-menu-text">
              <span class="kit-menu-title">天氣預報（tenki.jp）</span>
              <span class="kit-menu-desc">日本氣象協會 tenki.jp 區町村預報</span>
            </span>
            <span style="color:var(--ink-muted);">›</span>
          </button>

          <button type="button" class="kit-menu-card stagger-item" style="--stagger-i:${itemIdx++};" data-kit-section="bike">
            <span class="kit-icon-pill kit-icon-bike" aria-hidden="true">🚲</span>
            <span class="kit-menu-text">
              <span class="kit-menu-title">NOLL 單車 App 註冊教學</span>
              <span class="kit-menu-desc">大阪＋京都（含 CLEW）香港行前註冊與收費指南</span>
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
    } else if (state.kitSection === "calc") {
      bodyHtml = renderCalculatorSection();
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
      bodyHtml = day1Unlocked
        ? `
        <div class="kit-back-row">
          <button type="button" class="btn-secondary" data-kit-section="">← 返回旅途小幫手</button>
        </div>
        <article class="paper-card paper-card-warm">
          <span class="section-kicker">Show-to-Staff Cards</span>
          <h2 class="section-heading">🗣️ 日文隨身大字卡</h2>
          <p class="body-copy" style="font-size:13.5px;color:var(--ink-soft);">點選任何一張即可放大全畫面日文，直接轉給店員看，隨時可用。</p>
        </article>
        ${kit.phraseCategories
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
      `
        : `
        <div class="kit-back-row">
          <button type="button" class="btn-secondary" data-kit-section="">← 返回旅途小幫手</button>
        </div>
        <article class="paper-card paper-card-warm" style="text-align:center;padding:26px 20px;">
          <div style="font-size:32px;margin-bottom:8px;" aria-hidden="true">🔒</div>
          <span class="section-kicker">Unlocks on Day 1</span>
          <h2 class="section-heading">🗣️ 日文隨身大字卡</h2>
          <p class="body-copy" style="font-size:14px;color:var(--ink-soft);margin-bottom:14px;">
            這裡準備了點餐與飲食需求的日文放大字卡，將於 <strong>Day 1（12/22 06:00 日本時間）</strong> 自動解鎖，出發後隨時一鍵轉給店員看 🍊
          </p>
          <button type="button" class="btn-soft-orange" data-kit-section="">返回旅途小幫手</button>
        </article>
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
    } else if (state.kitSection === "bike" && kit.nollBikeGuide) {
      const g = kit.nollBikeGuide;
      bodyHtml = `
        <div class="kit-back-row">
          <button type="button" class="btn-secondary" data-kit-section="">← 返回旅途小幫手</button>
        </div>
        <article class="paper-card paper-card-warm stagger-item" style="--stagger-i:0;">
          <span class="section-kicker">Pre-Flight Bike Guide · Osaka &amp; Kyoto</span>
          <h2 class="section-heading">${escapeHtml(g.title)}</h2>
          ${g.intro.map((p) => `<p class="card-p">${escapeHtml(p)}</p>`).join("")}
          <div class="maps-chip-row" style="margin-top:10px;">
            <a href="${escapeHtml(g.officialUrl)}" target="_blank" rel="noopener noreferrer" class="map-chip">🌐 ${escapeHtml(g.officialLabel)}</a>
          </div>
        </article>
        ${g.steps
          .map(
            (s, idx) => `
          <article class="paper-card stagger-item" style="--stagger-i:${idx + 1};">
            <h3 class="section-heading" style="font-size:15.5px;">${escapeHtml(s.step)}</h3>
            ${s.highlight ? `<div class="quote-inset" style="margin:8px 0 10px;">${escapeHtml(s.highlight)}</div>` : ""}
            <ul class="card-bullets">
              ${s.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>
          </article>
        `
          )
          .join("")}
        <article class="paper-card stagger-item" style="--stagger-i:${g.steps.length + 1};">
          <h3 class="section-heading" style="font-size:15.5px;">💰 大阪收費參考</h3>
          <ul class="card-bullets">
            ${g.osakaPricing.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
          </ul>
        </article>
        <article class="paper-card paper-card-warm stagger-item" style="--stagger-i:${g.steps.length + 2};">
          <h3 class="section-heading" style="font-size:15.5px;">⚠️ 注意事項</h3>
          <ul class="card-bullets">
            ${g.notes.map((n) => `<li>${escapeHtml(n)}</li>`).join("")}
          </ul>
          <p class="card-p" style="margin-top:10px;font-weight:700;color:var(--orange-deep);">${escapeHtml(g.closing)}</p>
        </article>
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
  // 底部導覽列滑動水彩膠囊（Spring Gliding Active Pill）
  function syncNavPill() {
    const pill = document.getElementById("nav-active-pill");
    const activeBtn = document.querySelector(".bottom-nav .nav-item.is-active");
    if (!pill || !activeBtn) return;
    const x = activeBtn.offsetLeft + 4;
    const w = Math.max(48, activeBtn.offsetWidth - 8);
    pill.style.width = `${w}px`;
    pill.style.transform = `translate3d(${x}px, 0, 0)`;
    pill.classList.toggle("is-kit", state.activeTab === "kit");
    pill.classList.add("is-ready");
  }

  // 頂部水彩閱讀進度條＋捲動視差深度（純 GPU transform，零版面抖動）
  function updateScrollProgress() {
    const bar = document.getElementById("scroll-progress-bar");
    const doc = document.documentElement;
    const scrollY = window.scrollY || 0;
    const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
    const ratio = maxScroll > 20 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
    if (bar) {
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      bar.style.opacity = ratio > 0.01 ? "1" : "0";
    }
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const shift = Math.max(-8, Math.min(16, scrollY * 0.065));
    const activePanel = document.querySelector(".tab-panel.is-active");
    if (activePanel) {
      const media = activePanel.querySelector(".hero-journal-img, .polaroid-photo");
      if (media) media.style.setProperty("--parallax-y", `${shift.toFixed(1)}px`);
      const compass = activePanel.querySelector(".compass-badge svg");
      if (compass) compass.style.setProperty("--compass-rot", `${(ratio * 45).toFixed(1)}deg`);
    }
  }

  // 水彩點擊墨暈漣漪（Touch / Click Ink Wash Ripple）
  function spawnInkRipple(e) {
    if (!e || typeof e.clientX !== "number") return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const dot = document.createElement("span");
    dot.className = "ink-ripple-dot";
    dot.style.left = `${e.clientX}px`;
    dot.style.top = `${e.clientY}px`;
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 600);
  }

  // Papercraft 捲動折頁浮現（僅對視窗下方尚未進入的卡片套用，首屏立即可見絕不閃爍）
  let paperObserver = null;
  function observePapercraftReveals() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;
    const activePanel = document.querySelector(".tab-panel.is-active");
    if (!activePanel) return;
    if (paperObserver) paperObserver.disconnect();

    const targets = activePanel.querySelectorAll(".paper-card, .quest-card, .restaurant-card");
    const foldY = window.innerHeight * 0.96;
    const belowFold = [];
    targets.forEach((el) => {
      el.classList.remove("paper-reveal-pending", "is-paper-revealed");
      const rect = el.getBoundingClientRect();
      if (rect.top > foldY) {
        el.classList.add("paper-reveal-pending");
        belowFold.push(el);
      }
    });
    if (!belowFold.length) return;

    paperObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-paper-revealed");
            entry.target.classList.remove("paper-reveal-pending");
            paperObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -24px 0px", threshold: 0.05 }
    );
    belowFold.forEach((el) => paperObserver.observe(el));
  }

  function syncStrikeLockdownChrome() {
    const locked = isStrikeLockdown();
    if (document.body && document.body.classList) {
      document.body.classList.toggle("is-strike-lockdown", locked);
    }
    const nav = document.querySelector(".bottom-nav");
    if (nav) nav.hidden = locked;
    const catBuddyRoot = document.getElementById("cat-buddy-root");
    if (catBuddyRoot) catBuddyRoot.hidden = locked;
    if (locked) {
      state.activeTab = "quests";
      state.catBuddyOpen = false;
      const nightBanner = document.getElementById("nightowl-banner");
      if (nightBanner) nightBanner.hidden = true;
      const xmasBanner = document.getElementById("xmas-day-banner");
      if (xmasBanner) xmasBanner.hidden = true;
    }
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      const match = panel.dataset.tab === state.activeTab;
      panel.hidden = !match;
      panel.classList.toggle("is-active", match);
    });
    document.querySelectorAll(".nav-item").forEach((btn) => {
      const match = btn.dataset.nav === state.activeTab;
      btn.classList.toggle("is-active", match);
      if (match) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });
    if (!locked) syncNavPill();
  }

  function switchTab(tabName) {
    const nextTab = isStrikeLockdown() ? "quests" : tabName;
    state.activeTab = nextTab;
    // 點擊旅途小幫手時，一律先回到旅途小幫手主選單頁
    if (nextTab === "kit") {
      state.kitSection = null;
    }
    if (nextTab !== "quests") stopCountdownTicker();
    else state.banterIndex = pickRandomBanter(state.banterIndex);
    renderActiveTab();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderActiveTab() {
    updatePreviewBar();
    syncSeasonalAmbience();
    syncStrikeLockdownChrome();
    if (state.activeTab === "base") renderBaseTab();
    else if (state.activeTab === "quests") renderQuestsTab();
    else if (state.activeTab === "oracle") renderOracleTab();
    else if (state.activeTab === "kit") renderKitTab();
    requestAnimationFrame(() => {
      syncNavPill();
      observePapercraftReveals();
      updateScrollProgress();
    });
  }

  function updatePreviewBar() {
    const bar = document.getElementById("preview-bar");
    if (bar) bar.hidden = !state.previewMode;
  }

  // =========================================================================
  // 事件委派與微動畫控制
  // =========================================================================
  document.addEventListener("click", (e) => {
    const target = e.target.closest("button, [data-strike-lock-poke]");
    if (!target) return;

    const isMagicTap =
      target.id === "postmark-whisper-btn" ||
      target.id === "draw-oracle-btn" ||
      target.id === "roll-dice-btn" ||
      Boolean(
        target.dataset.flipPolaroid ||
        target.dataset.peelOpen ||
        target.dataset.confirmOpen ||
        target.dataset.stampDay ||
        target.dataset.inspectStamp ||
        target.dataset.spinRestaurant ||
        target.dataset.drawDropoff
      );
    if (isMagicTap) {
      spawnMagicSparkles(e, target, target.dataset.peelOpen ? 12 : 7);
    } else if (target.dataset.checkId && !state.persisted.checkedItems[target.dataset.checkId]) {
      spawnMagicSparkles(e, target, 4);
    }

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
          showToast("已關閉 Preview Mode，回到正式紀錄");
        }
        renderActiveTab();
      }
      return;
    }

    // 彩蛋 #1：連點大本營 KANSAI 圓形郵戳 3 次，彈出策劃人悄悄話紙條
    if (target.id === "postmark-whisper-btn") {
      target.classList.remove("lock-wobble");
      void target.offsetWidth;
      target.classList.add("lock-wobble");
      state.postmarkTapCount += 1;
      clearTimeout(state.postmarkTapTimer);
      state.postmarkTapTimer = setTimeout(() => {
        state.postmarkTapCount = 0;
      }, 2400);
      if (state.postmarkTapCount >= 3) {
        state.postmarkTapCount = 0;
        const whispers = (window.EASTER_EGGS && window.EASTER_EGGS.postmarkWhispers) || [];
        if (whispers.length) {
          state.whisperIndex = (state.whisperIndex + 1) % whispers.length;
          state.whisperMessage = whispers[state.whisperIndex];
          renderBaseTab();
        }
      }
      return;
    }

    if (target.id === "dismiss-whisper-btn") {
      state.whisperMessage = null;
      renderBaseTab();
      return;
    }

    if (target.id === "toggle-xmas-preview-btn") {
      state.previewXmas = !state.previewXmas;
      syncSeasonalAmbience();
      if (state.activeTab === "base") renderBaseTab();
      showToast(state.previewXmas ? "🎄 已開啟 12/25 聖誕限定全站主題預覽！" : "已切回平時暖橘水彩主題");
      return;
    }

    if (target.id === "exit-preview-btn") {
      state.previewMode = false;
      state.previewXmas = false;
      state.previewPersisted = emptyPersisted();
      state.selectedDay = getInitialDay(state.realPersisted.selectedDay);
      const url = new URL(window.location.href);
      url.searchParams.delete("preview");
      window.history.replaceState({}, "", url.toString());
      showToast("已回到正式旅程時間鎖模式（預覽測試紀錄不保留）");
      renderActiveTab();
      return;
    }

    // 隨行橘貓旅伴浮動小夥伴（點開／換一句／收起，連聊 5 次也會傲嬌吐槽！）
    if (target.dataset.toggleCatBuddy || target.dataset.nextCatChat) {
      const isXmas = isChristmasEditionActive();
      const isNextOnly = Boolean(target.dataset.nextCatChat);
      const fab = document.getElementById("cat-buddy-fab");
      const speech = document.getElementById("cat-buddy-speech");
      const speaker = document.getElementById("cat-buddy-speaker");
      const textEl = document.getElementById("cat-buddy-text");
      const noteText = getPlannerNoteText();

      if (!isNextOnly && state.catBuddyOpen && target.id === "cat-buddy-fab") {
        if (state.catBuddyMode === "planner-note" && noteText) {
          markPlannerNoteSeen(noteText);
        }
        state.catBuddyOpen = false;
        syncCatBuddy(isXmas);
        return;
      }

      // 若有未讀的香港即時紙條，點一下橘貓優先打開紙條氣泡
      if (!isNextOnly && hasUnreadPlannerNote()) {
        state.catBuddyOpen = true;
        state.catBuddyMode = "planner-note";
        syncCatBuddy(isXmas);
        if (speech) {
          speech.classList.remove("is-popping");
          void speech.offsetWidth;
          speech.classList.add("is-popping");
        }
        if (fab) {
          fab.classList.remove("is-hop", "is-wiggle");
          void fab.offsetWidth;
          fab.classList.add("is-hop");
        }
        spawnMagicSparkles(e, fab || target, 9);
        return;
      }

      if (state.catBuddyMode === "planner-note" && noteText) {
        markPlannerNoteSeen(noteText);
      }

      state.catBuddyMode = "chat";
      state.catBuddyOpen = true;
      state.catBuddyChatCount += 1;
      const triggerRoast = state.catBuddyChatCount % 5 === 0;
      const picked = pickCatBuddyLine(isXmas, triggerRoast);
      state.catBuddyLine = picked.text;

      if (speaker) {
        speaker.textContent = picked.isRoast
          ? "🐱 橘貓主子傲嬌吐槽："
          : isXmas
            ? "🎅 聖誕橘貓旅伴："
            : "🍊 隨行橘貓旅伴：";
      }
      if (textEl) textEl.textContent = picked.text;
      if (speech) {
        speech.classList.remove("is-planner-note");
        speech.classList.toggle("is-roast", picked.isRoast);
        speech.hidden = false;
        speech.classList.remove("is-popping");
        void speech.offsetWidth;
        speech.classList.add("is-popping");
      }
      syncCatBuddy(isXmas);
      if (fab) {
        fab.classList.remove("is-hop", "is-wiggle");
        void fab.offsetWidth;
        fab.classList.add(picked.isRoast ? "is-wiggle" : "is-hop");
      }
      spawnMagicSparkles(e, fab || target, isXmas ? 9 : 6);
      return;
    }

    if (target.dataset.openCatPlannerNote) {
      const isXmas = isChristmasEditionActive();
      const speech = document.getElementById("cat-buddy-speech");
      const fab = document.getElementById("cat-buddy-fab");
      if (getPlannerNoteText()) {
        state.catBuddyOpen = true;
        state.catBuddyMode = "planner-note";
        syncCatBuddy(isXmas);
        if (speech) {
          speech.classList.remove("is-popping");
          void speech.offsetWidth;
          speech.classList.add("is-popping");
        }
        if (fab) {
          fab.classList.remove("is-hop", "is-wiggle");
          void fab.offsetWidth;
          fab.classList.add("is-hop");
        }
        spawnMagicSparkles(e, fab || target, 8);
      }
      return;
    }

    if (target.dataset.closeCatBuddy) {
      const noteText = getPlannerNoteText();
      if (state.catBuddyMode === "planner-note" && noteText) {
        markPlannerNoteSeen(noteText);
      }
      state.catBuddyOpen = false;
      state.catBuddyMode = "chat";
      syncCatBuddy(isChristmasEditionActive());
      return;
    }

    if (target.id === "dismiss-inapp-btn") {
      document.getElementById("inapp-banner").hidden = true;
      return;
    }

    if (target.id === "dismiss-nightowl-btn") {
      state.nightOwlDismissed = true;
      const nb = document.getElementById("nightowl-banner");
      if (nb) nb.hidden = true;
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
    if (target.dataset.openPreface) {
      openPrefaceModal();
      return;
    }
    if (
      target.id === "preface-modal-close" ||
      target.id === "preface-modal-done" ||
      target.id === "preface-modal"
    ) {
      closePrefaceModal();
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

    // Tab 1 郵戳收藏簿：點選已蓋上的專屬郵戳，在頁面內展開當日手繪插畫與旅程小記（不跳出全螢幕彈窗）
    if (target.dataset.inspectStamp) {
      const key = target.dataset.inspectStamp;
      const isClosing = state.selectedStampKey === key;
      state.selectedStampKey = isClosing ? null : key;
      renderBaseTab();
      if (!isClosing) {
        spawnMagicSparkles(e, target, 6);
        requestAnimationFrame(() => {
          const panel = document.getElementById("stamp-memory-panel");
          if (panel) {
            panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        });
      }
      return;
    }

    if (target.dataset.closeStampMemory) {
      state.selectedStampKey = null;
      renderBaseTab();
      return;
    }

    // 從總覽跳轉至指定 Day
    if (target.dataset.jumpDay) {
      state.selectedDay = Number(target.dataset.jumpDay);
      state.persisted.selectedDay = state.selectedDay;
      state.pendingConfirmCardId = null;
      state.peelingCardId = null;
      state.polaroidFlipped = false;
      saveLocalOnly();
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
        const s0 = window.DAILY_STAMPS && window.DAILY_STAMPS.day0;
        setTimeout(() => {
          triggerStampCeremony(
            s0 ? `${s0.code} · ${s0.title} ✦` : "必要物品已確認 ✦",
            s0 ? s0.ceremonySubtitle : "護照、行動電源、攀石鞋與護踝都收妥了，祝你關西一路順風！",
            "day0"
          );
        }, 380);
      } else {
        state.compulsoryJustCompleted = false;
        renderActiveTab();
      }
      return;
    }

    // Tab 2 切換 Day（依方向播放翻頁微動畫）
    if (target.dataset.selectDay) {
      const nextDay = Number(target.dataset.selectDay);
      if (nextDay >= 1 && nextDay <= 9 && nextDay !== state.selectedDay) {
        const turnDir = nextDay > state.selectedDay ? "next" : "prev";
        state.selectedDay = nextDay;
        state.persisted.selectedDay = nextDay;
        state.pendingConfirmCardId = null;
        state.peelingCardId = null;
        state.polaroidFlipped = false;
        state.justUnlockedCardId = null;
        state.banterIndex = pickRandomBanter(state.banterIndex);
        saveLocalOnly();
        syncSeasonalAmbience();
        renderQuestsTab();
        if (target.dataset.scrollTop) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        const qPanel = document.getElementById("panel-quests");
        if (qPanel) {
          qPanel.classList.remove("is-turn-next", "is-turn-prev");
          void qPanel.offsetWidth;
          qPanel.classList.add(turnDir === "next" ? "is-turn-next" : "is-turn-prev");
        }
        requestAnimationFrame(() => {
          observePapercraftReveals();
          updateScrollProgress();
        });
      }
      return;
    }

    // Tab 2 拍立得 3D 翻面查看背面悄悄話
    if (target.dataset.flipPolaroid) {
      state.polaroidFlipped = !state.polaroidFlipped;
      const cardEl = document.getElementById("polaroid-flip-card");
      if (cardEl) {
        cardEl.classList.toggle("is-flipped", state.polaroidFlipped);
      }
      return;
    }

    // 倒數頁貓咪彩蛋（臨時緬因貓罷工模式：一碰即回；平時橘貓：每點 5 下吐槽）
    function triggerMaineCoonStrikeReply(ev, tapEl) {
      const mc = getMaineCoonStrike();
      if (!mc) return false;
      state.maineCoonSpoken = true;
      const polaroidEl = document.getElementById("countdown-polaroid");
      const hintEl = document.getElementById("cd-cat-hint");
      const bubbleEl = document.getElementById("cat-roast-bubble");
      const speakerEl = document.getElementById("cat-roast-speaker");
      const textEl = document.getElementById("cat-roast-text");

      if (speakerEl) speakerEl.textContent = mc.speaker;
      if (textEl) textEl.textContent = mc.reply;
      if (hintEl) hintEl.textContent = mc.cornerHintTouched;
      if (bubbleEl) {
        bubbleEl.hidden = false;
        bubbleEl.classList.remove("is-popping");
        void bubbleEl.offsetWidth;
        bubbleEl.classList.add("is-popping");
      }
      if (polaroidEl) {
        polaroidEl.classList.remove("is-bouncing", "is-cat-wiggle", "is-sleepy-wiggle");
        void polaroidEl.offsetWidth;
        polaroidEl.classList.add("is-sleepy-wiggle");
      }
      spawnMagicSparkles(ev, tapEl, 6);
      return true;
    }

    if (target.dataset.strikeLockPoke) {
      const lockIcon = document.getElementById("strike-lock-icon");
      if (lockIcon) {
        lockIcon.classList.remove("lock-wobble");
        void lockIcon.offsetWidth;
        lockIcon.classList.add("lock-wobble");
      }
      triggerMaineCoonStrikeReply(e, target);
      return;
    }

    if (target.dataset.catPoke) {
      if (triggerMaineCoonStrikeReply(e, target)) return;

      state.catPokeCount += 1;
      const mod = state.catPokeCount % 5;
      const roasts = window.CAT_POKE_ROASTS || [];
      const isCatProtest = mod === 0 && roasts.length > 0;
      const polaroidEl = document.getElementById("countdown-polaroid");
      const hintEl = document.getElementById("cd-cat-hint");
      const bubbleEl = document.getElementById("cat-roast-bubble");
      const textEl = document.getElementById("cat-roast-text");
      const planeEl = document.getElementById("countdown-plane");

      if (isCatProtest) {
        let nextIdx = Math.floor(Math.random() * roasts.length);
        if (roasts.length > 1 && nextIdx === state.catRoastIndex) {
          nextIdx = (nextIdx + 1) % roasts.length;
        }
        state.catRoastIndex = nextIdx;
        state.catRoastVisible = true;
        if (textEl) textEl.textContent = roasts[nextIdx];
        if (bubbleEl) {
          bubbleEl.hidden = false;
          bubbleEl.classList.remove("is-popping");
          void bubbleEl.offsetWidth;
          bubbleEl.classList.add("is-popping");
        }
        if (hintEl) hintEl.textContent = "主子發脾氣啦 😾";
      } else {
        if (hintEl) hintEl.textContent = `戳橘貓中 🐾 ${mod}/5`;
      }

      if (polaroidEl) {
        polaroidEl.classList.remove("is-bouncing", "is-cat-wiggle");
        void polaroidEl.offsetWidth;
        polaroidEl.classList.add(isCatProtest ? "is-cat-wiggle" : "is-bouncing");
      }
      if (planeEl && isCatProtest) {
        planeEl.classList.remove("is-zooming");
        void planeEl.offsetWidth;
        planeEl.classList.add("is-zooming");
        setTimeout(() => planeEl.classList.remove("is-zooming"), 950);
      }
      spawnMagicSparkles(e, target, isCatProtest ? 10 : 5);
      return;
    }

    if (target.dataset.dismissCatRoast) {
      state.catRoastVisible = false;
      state.maineCoonSpoken = false;
      const bubbleEl = document.getElementById("cat-roast-bubble");
      if (bubbleEl) bubbleEl.hidden = true;
      const hintEl = document.getElementById("cd-cat-hint");
      const mc = getMaineCoonStrike();
      if (hintEl) hintEl.textContent = mc ? mc.cornerHint : "點一下橘貓 🐾";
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

      const isCardEverOpened = (c, cIdx) => {
        const st = state.persisted.openedCards[c.id];
        const defFirst = cIdx === 0 && !c.confirmPrompt;
        return st !== undefined || defFirst;
      };

      const isCardSeqUnlocked = (cIdx) => {
        if (cIdx === 0) return true;
        const cur = dayObj.cards[cIdx];
        if (cur && isCardForceUnlocked(cur.id)) return true;
        for (let i = cIdx - 1; i >= 0; i -= 1) {
          const prev = dayObj.cards[i];
          if (isCardEverOpened(prev, i)) return true;
          if (!prev.isOptional) return false;
        }
        return true;
      };

      if (!isCardSeqUnlocked(cardIdx)) {
        const lockEl = document.querySelector(`[data-lock-target="${cardId}"]`);
        if (lockEl) {
          lockEl.classList.remove("lock-wobble");
          void lockEl.offsetWidth;
          lockEl.classList.add("lock-wobble");
        }
        showToast("請先翻開上一張卡片，一步步展開今天的旅程喔 🍊");
        return;
      }

      if (!isTimeUnlocked(card.unlockAt) && !isCardForceUnlocked(card.id)) {
        const lockEl = document.querySelector(`[data-lock-target="${cardId}"]`);
        if (lockEl) {
          lockEl.classList.remove("lock-wobble");
          void lockEl.offsetWidth;
          lockEl.classList.add("lock-wobble");
        }
        state.lockedTapCounts[cardId] = (state.lockedTapCounts[cardId] || 0) + 1;
        const teases = (window.EASTER_EGGS && window.EASTER_EGGS.lockedTapTeases) || [];
        if (state.lockedTapCounts[cardId] >= 3 && teases.length) {
          const msg = teases[state.lockedTeaseIndex % teases.length];
          state.lockedTeaseIndex += 1;
          showToast(msg);
        } else {
          const t = new Date(card.unlockAt);
          showToast(`這張驚喜卡將於 ${t.getMonth() + 1}/${t.getDate()} ${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")} JST 解鎖`);
        }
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

      // 首次拆開前需按「翻開這張卡」才揭曉標題與內容；已開過一次後再次點擊直接平滑展開
      if (card.confirmPrompt && storedOpen === undefined) {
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
      state.peelingCardId = null;
      renderQuestsTab();
      return;
    }

    // 神祕驚喜卡：水彩羊皮紙對角燃燒火漆信封動畫 → 優雅展開揭曉卡片
    if (target.dataset.peelOpen) {
      const cardId = target.dataset.peelOpen;
      if (state.peelingCardId === cardId) return;
      state.peelingCardId = cardId;
      const sealInfo = window.SURPRISE_SEAL_CARDS && window.SURPRISE_SEAL_CARDS[cardId];
      target.classList.add("is-burning");
      const ctaEl = document.querySelector(`[data-seal-cta="${cardId}"]`);
      if (ctaEl) {
        ctaEl.textContent =
          (sealInfo && sealInfo.peelingText) || "🔥 火焰正沿著羊皮紙緩緩燃開⋯";
      }
      const prefersReduced =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setTimeout(() => {
        state.persisted.openedCards[cardId] = true;
        state.pendingConfirmCardId = null;
        state.peelingCardId = null;
        state.justUnlockedCardId = cardId;
        saveState();
        renderQuestsTab();
      }, prefersReduced ? 120 : 1620);
      return;
    }

    // Day 8 盲盒丟包小挑戰：盲抽下車倒數（不顯示站名，結果持久化於 localStorage／Preview 沙盒）
    if (target.dataset.drawDropoff) {
      if (state.dropoffSpinning) return;
      const cardId = target.dataset.drawDropoff;
      let targetCard = null;
      for (const d of window.DAYS_DATA) {
        const found = d.cards.find((c) => c.id === cardId);
        if (found && found.blindDropoff) {
          targetCard = found;
          break;
        }
      }
      if (!targetCard) return;
      const lots = targetCard.blindDropoff.lots || [];
      if (!lots.length) return;

      const prevStops = state.persisted.dropoffResults ? state.persisted.dropoffResults[cardId] : null;
      const candidates = lots.length > 1 ? lots.filter((l) => l.stops !== prevStops) : lots;
      const picked = candidates[Math.floor(Math.random() * candidates.length)];

      const ticketEl = document.getElementById(`dropoff-ticket-${cardId}`);
      const mainEl = document.getElementById(`dropoff-main-${cardId}`);
      const hintEl = document.getElementById(`dropoff-hint-${cardId}`);
      const btnEl = document.getElementById(`dropoff-btn-${cardId}`);
      const prefersReduced =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      state.dropoffSpinning = true;
      if (ticketEl) {
        ticketEl.hidden = false;
        ticketEl.classList.add("is-spinning");
      }
      if (btnEl) btnEl.textContent = "🎲 盲抽倒數中⋯";

      let step = 0;
      const totalSteps = prefersReduced ? 1 : 8;
      const spinTick = () => {
        if (step < totalSteps) {
          const sample = lots[step % lots.length];
          if (mainEl) mainEl.textContent = `伏見稻荷後，再過 ${sample.stops} 個站⋯`;
          if (hintEl) hintEl.textContent = "命運轉輪轉動中 ✦";
          step += 1;
          setTimeout(spinTick, 88);
        } else {
          state.dropoffSpinning = false;
          if (!state.persisted.dropoffResults) state.persisted.dropoffResults = {};
          state.persisted.dropoffResults[cardId] = picked.stops;
          saveState();
          renderQuestsTab();
          showToast(`🎲 已抽出：伏見稻荷後再過 ${picked.stops} 個站下車！`);
        }
      };
      spinTick();
      return;
    }

    // Day 8 盲盒丟包小挑戰：回到酒店揭曉剛才被丟包在哪一站（折疊彩蛋，持久化＋雲端同步）
    if (target.dataset.toggleDropoffSpoiler) {
      const cardId = target.dataset.toggleDropoffSpoiler;
      if (!state.persisted.dropoffSpoilerOpen) state.persisted.dropoffSpoilerOpen = {};
      const nextOpen = !state.persisted.dropoffSpoilerOpen[cardId];
      state.persisted.dropoffSpoilerOpen[cardId] = nextOpen;
      state.dropoffSpoilerOpen[cardId] = nextOpen;
      saveState();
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
      const stampKey = `day${dayNum}`;
      if (card && card.isBedtime && !state.persisted.stampedDays[stampKey]) {
        state.persisted.stampedDays[stampKey] = true;
        saveState();
        const sMeta = window.DAILY_STAMPS && window.DAILY_STAMPS[stampKey];
        setTimeout(() => {
          renderQuestsTab();
          triggerStampCeremony(
            sMeta ? `${sMeta.code} · ${sMeta.title}` : `Day ${dayNum} 專屬郵戳已點亮`,
            sMeta ? sMeta.ceremonySubtitle : `辛苦今天好好享受旅程的自己！晚安，little traveller 🍊`,
            stampKey
          );
        }, 420);
      }
      return;
    }

    if (target.dataset.stampDay) {
      const dayNum = Number(target.dataset.stampDay);
      const stampKey = `day${dayNum}`;
      state.persisted.stampedDays[stampKey] = true;
      saveState();
      renderQuestsTab();
      const sMeta = window.DAILY_STAMPS && window.DAILY_STAMPS[stampKey];
      triggerStampCeremony(
        sMeta ? `${sMeta.code} · ${sMeta.title}` : `Day ${dayNum} · KANSAI 郵戳`,
        sMeta ? sMeta.ceremonySubtitle : `這一天所有的風景與微風，都已經收進你的橘光手帳裡。`,
        stampKey
      );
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
      const nowMs = Date.now();
      state.oracleActionTimes = state.oracleActionTimes.filter((ts) => nowMs - ts <= 60000);
      state.oracleActionTimes.push(nowMs);
      const isIndecisive = state.oracleActionTimes.length >= 3;
      if (isIndecisive) state.oracleActionTimes = [];

      if (state.oracleDeck.length === 0) {
        state.oracleDeck = window.FOOD_ORACLE_CARDS.map((c) => c.id);
        if (!isIndecisive) showToast("已自動將 8 張卡放回木盒重洗！");
      }
      if (isIndecisive && window.EASTER_EGGS) {
        showToast(window.EASTER_EGGS.oracleIndecisiveToast);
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
      const nowMs = Date.now();
      state.oracleActionTimes = state.oracleActionTimes.filter((ts) => nowMs - ts <= 60000);
      state.oracleActionTimes.push(nowMs);
      const isIndecisive = state.oracleActionTimes.length >= 3;
      if (isIndecisive) state.oracleActionTimes = [];

      state.oracleDeck = window.FOOD_ORACLE_CARDS.map((c) => c.id);
      state.oracleDrawnId = null;
      state.oracleFlipped = false;
      stopTimer();
      showToast(
        isIndecisive && window.EASTER_EGGS
          ? window.EASTER_EGGS.oracleIndecisiveToast
          : "已將全部 8 張美食卡放回木盒重新洗牌 ✦"
      );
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
      if (state.timerRunning) {
        stopTimer();
      } else {
        startTimer();
        if (window.EASTER_EGGS) showToast(window.EASTER_EGGS.timerStartToast);
      }
      renderOracleTab();
      return;
    }

    if (target.id === "timer-reset-btn") {
      stopTimer();
      state.timerSeconds = 20 * 60;
      renderOracleTab();
      return;
    }

    // 隨機抽餐廳：切換城市範圍（僅 Day 1 後於命運美食卡頁顯示）
    if (target.dataset.rouletteCity) {
      state.randomRestCity = target.dataset.rouletteCity;
      state.randomRestId = null;
      renderOracleTab();
      return;
    }

    // 隨機抽餐廳轉輪（同時支援 Tab 3 命運美食卡 與 Tab 4 獨遊餐廳清單）
    if (target.dataset.spinRestaurant) {
      if (state.rouletteSpinning) return;
      const mode = target.dataset.spinRestaurant; // 'oracle' | 'dining'
      const day1Unlocked = isTimeUnlocked(window.DAYS_DATA[0].unlockAt);
      let pool = [];
      if (mode === "dining") {
        pool = getFilteredRestaurants();
      } else {
        pool =
          day1Unlocked && state.randomRestCity !== "全部"
            ? window.RESTAURANTS.filter((r) => r.city === state.randomRestCity)
            : window.RESTAURANTS.slice();
      }
      if (!pool.length) {
        showToast("目前條件下沒有餐廳可抽，請先重設篩選條件");
        return;
      }

      const prevId = mode === "dining" ? state.randomDiningId : state.randomRestId;
      let candidates = pool.length > 1 ? pool.filter((r) => r.id !== prevId) : pool;
      if (!candidates.length) candidates = pool;
      const chosen = candidates[Math.floor(Math.random() * candidates.length)];

      const tickerEl = document.getElementById(mode === "dining" ? "dining-roulette-ticker" : "oracle-roulette-ticker");
      state.rouletteSpinning = true;
      let step = 0;
      const totalSteps = 6;
      if (tickerEl) {
        tickerEl.hidden = false;
        tickerEl.classList.add("is-spinning");
      }

      const tick = () => {
        if (step < totalSteps) {
          const sample = pool[Math.floor(Math.random() * pool.length)];
          if (tickerEl) tickerEl.textContent = `🎰 轉動中⋯ ${sample.zhName}`;
          step += 1;
          setTimeout(tick, 85);
        } else {
          state.rouletteSpinning = false;
          if (mode === "dining") {
            state.randomDiningId = chosen.id;
            renderKitTab();
          } else {
            state.randomRestId = chosen.id;
            renderOracleTab();
          }
          showToast(`🎲 就決定是「${chosen.zhName}」啦！`);
        }
      };
      tick();
      return;
    }

    // 自訂水彩日圓⇄港幣計算機鍵盤（零 <input>，絕不彈出 iPhone 原生鍵盤）
    function refreshCalcDisplay() {
      const inputVal = evalCalcExpr(state.calcExpr);
      const isHkdToJpy = state.calcDir === "hkd2jpy";
      const hkdPerJpy = state.calcRatePer100 / 100;
      const convertedVal = isHkdToJpy ? Math.round(inputVal / hkdPerJpy) : inputVal * hkdPerJpy;
      const hasOp = /[+-]/.test(state.calcExpr);
      const exprEl = document.getElementById("calc-expr-line");
      const topEl = document.getElementById("calc-jpy-num");
      const botEl = document.getElementById("calc-hkd-num");
      const rateEl = document.getElementById("calc-rate-val");
      if (exprEl) {
        exprEl.textContent = state.calcTaxNote
          ? state.calcTaxNote
          : hasOp
          ? formatCalcExprDisplay(state.calcExpr)
          : isHkdToJpy
          ? "點按下方水彩數字鍵輸入港幣金額"
          : "點按下方水彩數字鍵輸入日圓金額";
      }
      if (topEl) {
        topEl.textContent = isHkdToJpy ? `HK$ ${formatYen(inputVal)}` : `¥ ${formatYen(inputVal)}`;
      }
      if (botEl) {
        botEl.textContent = isHkdToJpy
          ? `≈ ¥ ${formatYen(convertedVal)}`
          : `≈ HK$ ${convertedVal.toLocaleString("en-US", {
              minimumFractionDigits: 1,
              maximumFractionDigits: 1
            })}`;
      }
      if (rateEl) rateEl.textContent = `HK$ ${state.calcRatePer100.toFixed(2)}`;
    }

    if (target.dataset.calcSwap) {
      state.calcDir = state.calcDir === "jpy2hkd" ? "hkd2jpy" : "jpy2hkd";
      state.calcTaxNote = "";
      renderKitTab();
      return;
    }

    if (target.dataset.calcKey) {
      const key = target.dataset.calcKey;
      state.calcTaxNote = "";
      if (key === "clear") {
        state.calcExpr = "0";
      } else if (key === "back") {
        state.calcExpr = state.calcExpr.length > 1 ? state.calcExpr.slice(0, -1) : "0";
      } else if (key === "=") {
        state.calcExpr = String(evalCalcExpr(state.calcExpr));
      } else if (key === "+" || key === "-") {
        const last = state.calcExpr.slice(-1);
        if (last === "+" || last === "-") {
          state.calcExpr = state.calcExpr.slice(0, -1) + key;
        } else {
          state.calcExpr += key;
        }
      } else {
        // 數字鍵 0–9 與 00
        const segments = state.calcExpr.split(/[+-]/);
        const curSeg = segments[segments.length - 1] || "";
        if (curSeg.length + key.length <= 7) {
          if (state.calcExpr === "0") {
            state.calcExpr = key === "00" || key === "0" ? "0" : key;
          } else if (curSeg === "" && key === "00") {
            state.calcExpr += "0";
          } else if (curSeg === "0") {
            state.calcExpr = state.calcExpr.slice(0, -1) + (key === "00" ? "0" : key);
          } else {
            state.calcExpr += key;
          }
        }
      }
      refreshCalcDisplay();
      return;
    }

    if (target.dataset.calcTax) {
      const currentVal = evalCalcExpr(state.calcExpr);
      if (currentVal <= 0) return;
      const unit = state.calcDir === "hkd2jpy" ? "HK$" : "¥";
      if (target.dataset.calcTax === "add") {
        const taxed = Math.round(currentVal * 1.1);
        state.calcExpr = String(taxed);
        state.calcTaxNote = `已套用 +10% 含稅（原價 ${unit}${formatYen(currentVal)}）`;
      } else if (target.dataset.calcTax === "free") {
        const taxFree = Math.round(currentVal / 1.1);
        state.calcExpr = String(taxFree);
        state.calcTaxNote = `已套用 ÷1.1 免稅（含稅原價 ${unit}${formatYen(currentVal)}）`;
      }
      refreshCalcDisplay();
      return;
    }

    if (target.dataset.rateDelta) {
      const delta = parseFloat(target.dataset.rateDelta);
      if (!isNaN(delta)) {
        const next = Math.round((state.calcRatePer100 + delta) * 100) / 100;
        state.calcRatePer100 = Math.max(3.5, Math.min(8.0, next));
        saveCalcRate(state.calcRatePer100);
        refreshCalcDisplay();
      }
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

    if (target.dataset.restWishonly) {
      state.restWishlistOnly = !state.restWishlistOnly;
      renderKitTab();
      return;
    }

    if (target.dataset.restVisitonly) {
      state.restVisitedOnly = !state.restVisitedOnly;
      renderKitTab();
      return;
    }

    if (target.dataset.toggleRestWish) {
      const rKey = target.dataset.toggleRestWish;
      if (!state.persisted.restWishlist) state.persisted.restWishlist = {};
      const next = !state.persisted.restWishlist[rKey];
      if (next) state.persisted.restWishlist[rKey] = true;
      else delete state.persisted.restWishlist[rKey];
      spawnInkRipple(e);
      if (next) spawnMagicSparkles(e, target, 6);
      saveState();
      renderKitTab();
      showToast(next ? "❤️ 已加入想去清單" : "已取消收藏");
      return;
    }

    if (target.dataset.toggleRestVisit) {
      const rKey = target.dataset.toggleRestVisit;
      if (!state.persisted.restVisited) state.persisted.restVisited = {};
      const next = !state.persisted.restVisited[rKey];
      if (next) state.persisted.restVisited[rKey] = true;
      else delete state.persisted.restVisited[rKey];
      spawnInkRipple(e);
      if (next) spawnMagicSparkles(e, target, 8);
      saveState();
      renderKitTab();
      showToast(next ? "🥢 已插旗！味蕾足跡 +1" : "已取消插旗");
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
      state.restWishlistOnly = false;
      state.restVisitedOnly = false;
      state.restBudgetSort = "default";
      renderKitTab();
      return;
    }

    // 策劃人空投紙條展開／收合
    if (target.dataset.togglePlannerNote) {
      spawnInkRipple(e);
      state.plannerNoteCollapsed = !state.plannerNoteCollapsed;
      renderBaseTab();
      return;
    }

    // Day 4 神戶盲測星級評分（點擊同顆星可取消）
    if (target.dataset.kobeStar) {
      const starVal = Number(target.dataset.kobeStar) || 0;
      if (!state.persisted.kobeChallenge) {
        state.persisted.kobeChallenge = { item: "", rating: 0, review: "" };
      }
      const prev = Number(state.persisted.kobeChallenge.rating) || 0;
      const nextRating = prev === starVal ? 0 : starVal;
      state.persisted.kobeChallenge.rating = nextRating;
      spawnInkRipple(e);
      if (nextRating > 0) spawnMagicSparkles(e, target, 5 + nextRating);
      saveState();
      renderQuestsTab();
      return;
    }

    if (target.dataset.lockedWrapped) {
      target.classList.remove("lock-wobble");
      void target.offsetWidth;
      target.classList.add("lock-wobble");
      showToast("🔒 策劃人還在秘密趕工這份壓軸驚喜！收到通知後再回來拆封 🍊");
      return;
    }

    // Day 9 機場壓軸彩蛋：動態 N 頁水彩插畫繪本總回顧
    if (target.dataset.openWrapped) {
      if (!isWrappedReviewUnlocked()) {
        showToast("🔒 這份神秘驚喜尚未解封，先保密喔！");
        return;
      }
      openWrappedModal(0);
      return;
    }

    if (target.dataset.closeWrapped) {
      closeWrappedModal();
      return;
    }

    if (target.dataset.wrappedNav) {
      const delta = Number(target.dataset.wrappedNav) || 0;
      stepWrappedPage(delta);
      return;
    }

    if (target.dataset.wrappedGoto !== undefined) {
      const idx = Number(target.dataset.wrappedGoto);
      const total = getReviewPages().length;
      if (!isNaN(idx) && total > 0) {
        state.wrappedPage = Math.max(0, Math.min(total - 1, idx));
        renderWrappedModal();
      }
      return;
    }
  });

  // 即時防抖輸入儲存（Day 4 神戶盲測食評 ＋ Day 1–9 每晚三個感恩瞬間）
  document.addEventListener("input", (e) => {
    const el = e.target;
    if (!el || !el.dataset) return;

    if (el.dataset.kobeField) {
      const field = el.dataset.kobeField;
      if (!state.persisted.kobeChallenge) {
        state.persisted.kobeChallenge = { item: "", rating: 0, review: "" };
      }
      state.persisted.kobeChallenge[field] = String(el.value || "");
      saveState();
      const hint = document.getElementById("kobe-save-hint");
      if (hint) hint.textContent = isWriteProtectedMode() ? "預覽暫存 ✦" : "已自動儲存 ✦";
      return;
    }

    if (el.dataset.gratitudeDay && el.dataset.gratitudeIdx !== undefined) {
      const dayKey = el.dataset.gratitudeDay;
      const idx = Number(el.dataset.gratitudeIdx);
      if (isNaN(idx) || idx < 0 || idx > 2) return;
      if (!state.persisted.gratitudeNotes) state.persisted.gratitudeNotes = {};
      if (!Array.isArray(state.persisted.gratitudeNotes[dayKey])) {
        state.persisted.gratitudeNotes[dayKey] = ["", "", ""];
      }
      state.persisted.gratitudeNotes[dayKey][idx] = String(el.value || "");
      if (el.tagName === "TEXTAREA") {
        el.style.height = "auto";
        el.style.height = `${Math.max(82, el.scrollHeight)}px`;
      }
      saveState();
      const hint = document.getElementById(`gratitude-save-hint-${dayKey}`);
      if (hint) hint.textContent = isWriteProtectedMode() ? "預覽暫存 ✦" : "已自動儲存 ✦";
    }
  });

  // =========================================================================
  // Day 9 機場壓軸彩蛋：動態 N 頁水彩插畫繪本引擎（讀取 ./assets/review/review-data.json）
  // =========================================================================
  const REVIEW_BOOK_CACHE_KEY = "kansai_review_book_v1";
  const FALLBACK_REVIEW_BOOK = {
    unlocked: false,
    title: "《橘光關西・九日漫遊畫冊》",
    subtitle: "2026.12.22 – 2026.12.30",
    pages: [
      {
        layout: "center",
        image: "",
        kicker: "KIX BOARDING GATE · TIME CAPSULE",
        title: "《橘光關西・九日漫遊回顧》",
        quote: "登機前最後一點安靜時光，我們把你這九天的碎片悄悄裝訂成冊。",
        body: "點右下角「下一頁」或往左滑動開始翻閱 ✦",
        tags: ["2026.12.22 – 12.30", "9 Days Solo"]
      },
      {
        layout: "bottom",
        image: "",
        kicker: "CHAPTER 01 · FOOTPRINTS",
        title: "九日關西足跡",
        showAutoData: "footprints",
        tags: ["大阪・北濱", "海之京都", "神戶港灣", "嵐山竹林", "宇治茶香", "清水寺晨光"]
      },
      {
        layout: "bottom",
        image: "",
        kicker: "CHAPTER 02 · TASTE MEMORIES",
        title: "關西味蕾記憶",
        showAutoData: "taste"
      },
      {
        layout: "bottom",
        image: "",
        kicker: "CHAPTER 03 · GRATITUDE STARLIGHT",
        title: "九晚感恩星光碎片",
        showAutoData: "gratitude"
      },
      {
        layout: "bottom",
        image: "",
        kicker: "CHAPTER 04 · YOUR TRAVELLER PORTRAIT",
        title: "你的關西專屬旅人畫像",
        showAutoData: "persona"
      },
      {
        layout: "keepsake",
        image: "",
        kicker: "2026.12 關西獨旅紀念",
        title: "珍藏旅人紀念卡",
        showAutoData: "keepsake"
      }
    ]
  };

  function loadReviewBookCache() {
    try {
      const raw = localStorage.getItem(REVIEW_BOOK_CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.pages) && parsed.pages.length) return parsed;
      }
    } catch (_) {}
    return FALLBACK_REVIEW_BOOK;
  }

  let reviewBookData = loadReviewBookCache();

  async function fetchReviewBookJson() {
    if (typeof fetch === "undefined") return;
    try {
      const res = await fetch("./assets/review/review-data.json", { cache: "no-store" });
      if (!res || !res.ok) return;
      const parsed = await res.json();
      if (parsed && Array.isArray(parsed.pages) && parsed.pages.length) {
        const changed = JSON.stringify(parsed) !== JSON.stringify(reviewBookData);
        reviewBookData = parsed;
        try {
          localStorage.setItem(REVIEW_BOOK_CACHE_KEY, JSON.stringify(parsed));
        } catch (_) {}
        if (changed && !isTypingInFormField()) {
          if (state.activeTab === "quests" && state.selectedDay === 9) renderQuestsTab();
          if (state.wrappedOpen) renderWrappedModal();
        }
      }
    } catch (_) {
      // 離線時沿用 localStorage / Service Worker 快取的 reviewBookData
    }
  }

  function isWrappedReviewActuallyUnlocked() {
    const remoteUnlocked = isCardForceUnlocked("d9-review") || isCardForceUnlocked("d9-wrapped");
    if (remoteUnlocked) return true;
    const jsonUnlocked = !!(reviewBookData && reviewBookData.unlocked === true);
    if (!jsonUnlocked) return false;
    if (reviewBookData.unlockAt) {
      return isTimeUnlocked(reviewBookData.unlockAt);
    }
    return true;
  }

  function isWrappedReviewUnlocked() {
    if (state.previewMode) return true;
    return isWrappedReviewActuallyUnlocked();
  }

  function getReviewPages() {
    if (reviewBookData && Array.isArray(reviewBookData.pages) && reviewBookData.pages.length) {
      return reviewBookData.pages;
    }
    return FALLBACK_REVIEW_BOOK.pages;
  }

  function getWrappedSvgArt(pageIdx) {
    const idx = pageIdx % 5;
    if (idx === 0) {
      return `
        <svg viewBox="0 0 260 124" class="wrapped-art-svg" aria-hidden="true">
          <defs>
            <radialGradient id="wrGlow0" cx="50%" cy="62%" r="52%">
              <stop offset="0%" stop-color="#F6B882" stop-opacity="0.72"/>
              <stop offset="65%" stop-color="#E9A7A5" stop-opacity="0.34"/>
              <stop offset="100%" stop-color="#FBF3E8" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <ellipse cx="130" cy="70" rx="112" ry="48" fill="url(#wrGlow0)"/>
          <path d="M26 94 Q85 80 130 88 T234 84" fill="none" stroke="#688FB5" stroke-width="2" stroke-dasharray="4 5" opacity="0.55"/>
          <circle cx="130" cy="60" r="24" fill="#D9755B" opacity="0.22"/>
          <circle cx="130" cy="60" r="15" fill="#D9755B" opacity="0.55"/>
          <path d="M44 78 Q122 26 202 32" fill="none" stroke="#D9755B" stroke-width="2" stroke-dasharray="5 4" stroke-linecap="round"/>
          <path d="M196 26 L216 31 L201 40 L203 32 Z" fill="#D9755B"/>
        </svg>
      `;
    }
    if (idx === 1) {
      return `
        <svg viewBox="0 0 260 112" class="wrapped-art-svg" aria-hidden="true">
          <ellipse cx="70" cy="64" rx="54" ry="32" fill="#688FB5" opacity="0.14"/>
          <ellipse cx="192" cy="58" rx="56" ry="32" fill="#8DAA8E" opacity="0.16"/>
          <path d="M32 80 C74 32, 118 92, 158 50 S212 32, 232 64" fill="none" stroke="#D9755B" stroke-width="2.4" stroke-dasharray="5 5" stroke-linecap="round"/>
          <circle cx="32" cy="80" r="5" fill="#D9755B"/>
          <circle cx="96" cy="62" r="5" fill="#688FB5"/>
          <circle cx="158" cy="50" r="5" fill="#E9A7A5"/>
          <circle cx="232" cy="64" r="5.5" fill="#8DAA8E"/>
          <path d="M144 26 Q158 30 172 26 M148 32 H168 M152 28 V42 M164 28 V42" fill="none" stroke="#BE5D44" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
      `;
    }
    if (idx === 2) {
      return `
        <svg viewBox="0 0 260 110" class="wrapped-art-svg" aria-hidden="true">
          <ellipse cx="130" cy="66" rx="88" ry="34" fill="#E9A7A5" opacity="0.18"/>
          <path d="M88 60 H172 Q170 92 130 92 Q90 92 88 60 Z" fill="#FFFDF8" stroke="#D9755B" stroke-width="2.4"/>
          <path d="M108 92 H152" stroke="#BE5D44" stroke-width="3" stroke-linecap="round"/>
          <path d="M110 44 Q106 34 112 26 M130 41 Q126 30 132 20 M150 44 Q146 34 152 26" fill="none" stroke="#D9755B" stroke-width="2" stroke-linecap="round" opacity="0.72"/>
          <path d="M74 54 L184 40" stroke="#6C5D52" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
      `;
    }
    if (idx === 3) {
      return `
        <svg viewBox="0 0 260 104" class="wrapped-art-svg" aria-hidden="true">
          <ellipse cx="130" cy="52" rx="96" ry="36" fill="#688FB5" opacity="0.14"/>
          <path d="M138 20 A24 24 0 1 0 156 64 A19 19 0 1 1 138 20 Z" fill="#E8A94F" opacity="0.82"/>
          <text x="72" y="42" font-size="14" fill="#D9755B">✦</text>
          <text x="184" y="38" font-size="16" fill="#D9755B">✧</text>
          <text x="92" y="78" font-size="12" fill="#688FB5">✦</text>
          <text x="172" y="76" font-size="13" fill="#8DAA8E">✦</text>
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 260 110" class="wrapped-art-svg" aria-hidden="true">
        <circle cx="130" cy="55" r="42" fill="#D9755B" opacity="0.13"/>
        <circle cx="130" cy="55" r="30" fill="none" stroke="#D9755B" stroke-width="1.8" stroke-dasharray="4 4"/>
        <circle cx="130" cy="55" r="20" fill="#FFFDF8" stroke="#688FB5" stroke-width="1.8"/>
        <polygon points="130,36 136,55 130,74 124,55" fill="#D9755B" opacity="0.82"/>
        <circle cx="130" cy="55" r="3.5" fill="#FFFDF8"/>
      </svg>
    `;
  }

  function parseWrappedKeywords(rawStr) {
    const list = String(rawStr || "")
      .split(/[、,，·\/|\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (list.length >= 3) return list.slice(0, 3);
    const defaults = ["追著橘光", "自在步調", "溫柔勇敢"];
    while (list.length < 3) list.push(defaults[list.length]);
    return list;
  }

  function buildWrappedReviewProfile() {
    const title = (plannerData.reviewTitle || "").trim() || "追著冬日橘光的獨行漫遊者";
    const keywords = parseWrappedKeywords(plannerData.reviewKeywords);
    const summary =
      (plannerData.reviewSummary || "").trim() ||
      "這九天裡，你沒有急著把地圖上的每個景點都打勾，而是學會把時間留給海風、咖啡香、古都清晨與真實的自己。一個人出發需要一點勇氣，而你走得既溫柔又篤定——願這段關西冬日的暖橘色微光，成為往後日子裡隨時能替你充電的底氣。";
    const closing =
      (plannerData.reviewClosing || "").trim() ||
      "九天的故事先收進手帳，下一次想念海風與抹茶時，再隨時打開翻一翻。🍊";
    return { title, keywords, summary, closing };
  }

  function renderWrappedAutoBlock(kind, persisted, profile) {
    if (kind === "footprints") {
      const openedCardsCount = Object.values(persisted.openedCards || {}).filter(Boolean).length;
      const totalCardsCount = window.DAYS_DATA.reduce((sum, d) => sum + d.cards.length, 0);
      const stampedDaysCount = Object.keys(persisted.stampedDays || {}).filter(
        (k) => k.startsWith("day") && k !== "day0" && persisted.stampedDays[k]
      ).length;
      const dropoffCard = (window.DAYS_DATA.find((d) => d.day === 8) || { cards: [] }).cards.find(
        (c) => c.id === "day8_bonus_dropoff"
      );
      const dropoffStops = persisted.dropoffResults && persisted.dropoffResults.day8_bonus_dropoff;
      const dropoffLot =
        dropoffCard && dropoffCard.blindDropoff && dropoffStops
          ? dropoffCard.blindDropoff.lots.find((l) => l.stops === dropoffStops)
          : null;
      return `
        <div class="wrapped-stat-grid">
          <div class="wrapped-stat-card">
            <strong>${openedCardsCount}</strong>
            <span>已展開關卡卡（共 ${totalCardsCount} 張）</span>
          </div>
          <div class="wrapped-stat-card">
            <strong>${stampedDaysCount} / 9</strong>
            <span>專屬旅程郵戳</span>
          </div>
        </div>
        ${
          dropoffLot
            ? `<div class="wrapped-dropoff-badge">
                <span class="wrapped-mini-kicker">🎲 Day 8 盲盒丟包戰績</span>
                <p>你勇敢抽中了「伏見稻荷後再過 <strong>${dropoffLot.stops} 站</strong>」→ 落點 <strong>${escapeHtml(dropoffLot.station)}</strong>（${escapeHtml(dropoffLot.distance)}）！</p>
              </div>`
            : ""
        }
      `;
    }

    if (kind === "taste") {
      const visitedRests = window.RESTAURANTS.filter(
        (r) => !!(persisted.restVisited && persisted.restVisited[getRestKey(r)])
      );
      const wishedCount = window.RESTAURANTS.filter(
        (r) => !!(persisted.restWishlist && persisted.restWishlist[getRestKey(r)])
      ).length;
      const kobe = persisted.kobeChallenge || { item: "", rating: 0, review: "" };
      const hasKobeEntry = Boolean(
        (kobe.item && kobe.item.trim()) || Number(kobe.rating) > 0 || (kobe.review && kobe.review.trim())
      );
      return `
        ${
          visitedRests.length > 0
            ? `<div class="wrapped-food-badges">
                ${visitedRests
                  .map((r) => `<span class="wrapped-food-pill">🥢 ${escapeHtml(r.zhName || r.jpName)}</span>`)
                  .join("")}
              </div>`
            : wishedCount > 0
            ? `<p class="wrapped-copy" style="margin-top:8px;">你在清單裡悄悄收藏了 <strong>❤️ ${wishedCount} 間</strong>想吃的店，留給下次再來關西！</p>`
            : ""
        }
        ${
          hasKobeEntry
            ? `<div class="wrapped-kobe-card">
                <span class="wrapped-kobe-tape" aria-hidden="true"></span>
                <span class="wrapped-mini-kicker">🎄 Day 4 神戶盲測食評小卡</span>
                <div class="wrapped-kobe-item">${escapeHtml(kobe.item.trim() || "神戶街頭未知味道挑戰")}</div>
                ${
                  Number(kobe.rating) > 0
                    ? `<div class="wrapped-kobe-stars">${"★".repeat(Number(kobe.rating))}${"☆".repeat(5 - Number(kobe.rating))} <span>${Number(kobe.rating)}/5</span></div>`
                    : ""
                }
                ${
                  kobe.review && kobe.review.trim()
                    ? `<p class="wrapped-kobe-review">「${escapeHtml(kobe.review.trim())}」</p>`
                    : ""
                }
              </div>`
            : ""
        }
      `;
    }

    if (kind === "gratitude") {
      const gratitudeItems = [];
      for (let d = 1; d <= 9; d++) {
        const arr = (persisted.gratitudeNotes && persisted.gratitudeNotes[`day${d}`]) || [];
        arr.forEach((line) => {
          const clean = String(line || "").trim();
          if (clean) gratitudeItems.push({ day: d, text: clean });
        });
      }
      if (!gratitudeItems.length) {
        return `<div class="wrapped-gratitude-empty"><p>即使沒有把每晚的心事都打成文字，那些在海風、煙花、岩館與茶香裡讓你微笑的片刻，早就悄悄收進心裡最柔軟的角落了。</p></div>`;
      }
      return `
        <div class="wrapped-gratitude-scroll">
          ${gratitudeItems
            .map(
              (item) => `
            <div class="wrapped-gratitude-strip">
              <span class="wrapped-gratitude-day">Day ${item.day}</span>
              <p class="wrapped-gratitude-text">${escapeHtml(item.text)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    }

    if (kind === "persona") {
      return `
        <div class="wrapped-persona-label">你的 2026 關西專屬旅人稱號</div>
        <h3 class="wrapped-persona-title">「${escapeHtml(profile.title)}」</h3>
        <div class="wrapped-keyword-row">
          ${profile.keywords.map((kw, i) => `<span class="wrapped-kw-chip kw-${i}">✦ ${escapeHtml(kw)}</span>`).join("")}
        </div>
        <div class="wrapped-summary-paper">
          <p>${escapeHtml(profile.summary).replace(/\n/g, "<br>")}</p>
        </div>
        <p class="wrapped-closing-line">${escapeHtml(profile.closing)}</p>
      `;
    }

    return "";
  }

  function renderWrappedModal() {
    const overlay = document.getElementById("wrapped-overlay");
    const shell = document.getElementById("wrapped-shell");
    if (!overlay || !shell) return;
    if (!state.wrappedOpen) {
      overlay.hidden = true;
      return;
    }
    overlay.hidden = false;

    const pages = getReviewPages();
    const totalPages = pages.length;
    const p = Math.max(0, Math.min(totalPages - 1, state.wrappedPage));
    state.wrappedPage = p;
    const page = pages[p] || {};
    const persisted = state.persisted || emptyPersisted();
    const profile = buildWrappedReviewProfile();

    // 預載下一頁客製插圖，翻頁零延遲
    const nextPage = pages[p + 1];
    if (nextPage && nextPage.image) {
      const preload = new Image();
      preload.src = nextPage.image;
    }

    const hasImage = Boolean(page.image && String(page.image).trim());
    const layout = page.layout || "bottom";
    const autoBlockHtml = page.showAutoData ? renderWrappedAutoBlock(page.showAutoData, persisted, profile) : "";

    const dirClass = state.wrappedDir === "prev" ? " is-book-prev" : state.wrappedDir === "next" ? " is-book-next" : "";
    let slideHtml = "";
    if (layout === "keepsake" || page.showAutoData === "keepsake") {
      const keepsakeTitle = (page.keepsakeTitle || "").trim() || profile.title;
      const keepsakeKeywords =
        Array.isArray(page.tags) && page.tags.length ? page.tags.slice(0, 4) : profile.keywords;
      slideHtml = `
        <div class="wrapped-slide is-keepsake-slide${dirClass}">
          <div class="wrapped-keepsake-card">
            <span class="wrapped-keepsake-tape" aria-hidden="true"></span>
            <div class="wrapped-keepsake-top">
              <span class="wrapped-keepsake-year">${escapeHtml(page.kicker || "2026.12 關西獨旅紀念")}</span>
              <span class="wrapped-keepsake-seal" aria-hidden="true">${POSTMARK_SVG}</span>
            </div>
            ${
              hasImage
                ? `<div class="wrapped-keepsake-art-wrap"><img src="${escapeHtml(page.image)}" alt="${escapeHtml(page.title || "關西紀念插畫")}" class="wrapped-keepsake-art" onerror="this.parentElement.style.display='none'" /></div>`
                : ""
            }
            <div class="wrapped-keepsake-script">Kansai Glow · 9 Days</div>
            <h3 class="wrapped-keepsake-title">${escapeHtml(keepsakeTitle)}</h3>
            <div class="wrapped-keyword-row" style="margin:10px 0 14px;">
              ${keepsakeKeywords.map((kw, i) => `<span class="wrapped-kw-chip kw-${i % 3}">✦ ${escapeHtml(kw)}</span>`).join("")}
            </div>
            <div class="wrapped-keepsake-dots" aria-label="九日旅程圓點">
              ${window.DAYS_DATA.map((d) => {
                const lit = !!persisted.stampedDays[`day${d.day}`];
                return `<span class="wrapped-k-dot ${lit ? "is-lit" : ""}">${d.day}</span>`;
              }).join("")}
            </div>
            ${page.body ? `<p class="wrapped-copy" style="font-size:13.5px;margin-bottom:10px;">${escapeHtml(page.body).replace(/\n/g, "<br>")}</p>` : ""}
            <p class="wrapped-keepsake-footer">Osaka · Ine & Amanohashidate · Kobe · Kyoto<br>2026.12.22 – 2026.12.30</p>
          </div>
          <p class="wrapped-screenshot-tip">可以截圖把這張旅人卡收進相簿 📸</p>
        </div>
      `;
    } else if (hasImage) {
      // 真插畫繪本模式：純畫面插圖鋪底＋奶油色水彩漸層疊加清晰 HTML/CSS 文字與標籤
      slideHtml = `
        <div class="wrapped-slide is-storybook-slide is-layout-${escapeHtml(layout)}${dirClass}">
          <div class="storybook-frame">
            <img src="${escapeHtml(page.image)}" alt="${escapeHtml(page.title || `第 ${p + 1} 頁插畫`)}" class="storybook-art-img" onerror="this.style.display='none'" />
            <div class="storybook-text-scrim is-layout-${escapeHtml(layout)}">
              ${page.kicker ? `<span class="wrapped-kicker">${escapeHtml(page.kicker)}</span>` : ""}
              ${page.title ? `<h3 class="storybook-title">${escapeHtml(page.title)}</h3>` : ""}
              ${page.quote ? `<blockquote class="storybook-quote">「${escapeHtml(page.quote)}」</blockquote>` : ""}
              ${page.body ? `<p class="storybook-body">${escapeHtml(page.body).replace(/\n/g, "<br>")}</p>` : ""}
              ${
                Array.isArray(page.tags) && page.tags.length
                  ? `<div class="wrapped-coord-cloud">${page.tags
                      .map((t) => `<span class="wrapped-coord-chip">${escapeHtml(t)}</span>`)
                      .join("")}</div>`
                  : ""
              }
              ${autoBlockHtml}
            </div>
          </div>
        </div>
      `;
    } else {
      // 無客製圖檔時的離線水彩 SVG 保底繪本頁
      slideHtml = `
        <div class="wrapped-slide is-svg-slide${dirClass}">
          ${getWrappedSvgArt(p)}
          ${page.kicker ? `<span class="wrapped-kicker">${escapeHtml(page.kicker)}</span>` : ""}
          ${p === 0 ? `<h2 class="wrapped-cover-script">Kansai Glow</h2>` : ""}
          ${page.title ? `<h3 class="wrapped-title">${escapeHtml(page.title)}</h3>` : ""}
          ${page.quote ? `<blockquote class="storybook-quote">「${escapeHtml(page.quote)}」</blockquote>` : ""}
          ${page.body ? `<p class="wrapped-copy">${escapeHtml(page.body).replace(/\n/g, "<br>")}</p>` : ""}
          ${
            Array.isArray(page.tags) && page.tags.length
              ? `<div class="wrapped-coord-cloud">${page.tags
                  .map((t) => `<span class="wrapped-coord-chip">${escapeHtml(t)}</span>`)
                  .join("")}</div>`
              : ""
          }
          ${autoBlockHtml}
        </div>
      `;
    }

    shell.innerHTML = `
      <div class="wrapped-top-bar">
        <div class="wrapped-progress-bars" style="grid-template-columns:repeat(${totalPages}, 1fr);" role="tablist" aria-label="繪本進度">
          ${Array.from({ length: totalPages })
            .map(
              (_, idx) => `
            <button type="button" class="wrapped-seg ${idx < p ? "is-done" : idx === p ? "is-current" : ""}" data-wrapped-goto="${idx}" aria-label="第 ${idx + 1} 頁"></button>
          `
            )
            .join("")}
        </div>
        <button type="button" class="wrapped-close-btn" data-close-wrapped="1" aria-label="關閉關西九日回顧">✕</button>
      </div>

      <div class="wrapped-stage">
        <button type="button" class="wrapped-tap-zone is-left" data-wrapped-nav="-1" aria-label="上一頁"></button>
        <button type="button" class="wrapped-tap-zone is-right" data-wrapped-nav="1" aria-label="下一頁"></button>
        <div class="wrapped-stage-content">${slideHtml}</div>
      </div>

      <div class="wrapped-bottom-controls">
        <button type="button" class="btn-secondary wrapped-nav-btn" data-wrapped-nav="-1" ${p === 0 ? "disabled" : ""}>← 上一頁</button>
        <span class="wrapped-page-counter">${p + 1} / ${totalPages}</span>
        ${
          p < totalPages - 1
            ? `<button type="button" class="btn-primary wrapped-nav-btn" data-wrapped-nav="1">下一頁 →</button>`
            : `<button type="button" class="btn-primary wrapped-nav-btn" data-close-wrapped="1">收進心裡 🍊</button>`
        }
      </div>
    `;
  }

  function openWrappedModal(startPage) {
    const total = getReviewPages().length;
    state.wrappedOpen = true;
    state.wrappedDir = "";
    state.wrappedPage = typeof startPage === "number" ? Math.max(0, Math.min(total - 1, startPage)) : 0;
    document.body.style.overflow = "hidden";
    renderWrappedModal();
  }

  function closeWrappedModal() {
    state.wrappedOpen = false;
    state.wrappedDir = "";
    document.body.style.overflow = "";
    const overlay = document.getElementById("wrapped-overlay");
    if (overlay) overlay.hidden = true;
  }

  function stepWrappedPage(delta) {
    const total = getReviewPages().length;
    const next = state.wrappedPage + delta;
    if (next < 0) return;
    if (next >= total) {
      closeWrappedModal();
      return;
    }
    state.wrappedDir = delta < 0 ? "prev" : "next";
    state.wrappedPage = next;
    renderWrappedModal();
  }

  // 繪本全螢幕左右滑動翻頁手勢（支援 iPhone Safari 單手翻頁）
  let wrappedTouchStartX = 0;
  let wrappedTouchStartY = 0;
  const wrappedOverlayEl = document.getElementById("wrapped-overlay");
  if (wrappedOverlayEl) {
    wrappedOverlayEl.addEventListener(
      "touchstart",
      (e) => {
        if (!state.wrappedOpen || !e.touches || !e.touches[0]) return;
        wrappedTouchStartX = e.touches[0].clientX;
        wrappedTouchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );
    wrappedOverlayEl.addEventListener(
      "touchend",
      (e) => {
        if (!state.wrappedOpen || !e.changedTouches || !e.changedTouches[0]) return;
        const dx = e.changedTouches[0].clientX - wrappedTouchStartX;
        const dy = e.changedTouches[0].clientY - wrappedTouchStartY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          stepWrappedPage(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  // 點擊遮罩空白處關閉彈窗
  document.getElementById("jp-modal").addEventListener("click", (e) => {
    if (e.target.id === "jp-modal") e.currentTarget.hidden = true;
  });
  document.getElementById("stamp-overlay").addEventListener("click", (e) => {
    if (e.target.id === "stamp-overlay") e.currentTarget.hidden = true;
  });

  // 鎖定日即時倒數計時器（每秒更新＋翻頁鐘微動畫，歸零即自動解鎖）
  function startCountdownTicker(targetIso, unlockIso) {
    stopCountdownTicker();
    const targetMs = new Date(targetIso).getTime();
    const unlockMs = new Date(unlockIso || targetIso).getTime();
    const updateDigit = (numId, unitId, valStr) => {
      const el = document.getElementById(numId);
      if (!el || el.textContent === valStr) return;
      el.textContent = valStr;
      const unitEl = document.getElementById(unitId);
      if (unitEl) {
        unitEl.classList.remove("is-flipping");
        void unitEl.offsetWidth;
        unitEl.classList.add("is-flipping");
      }
    };
    state.countdownInterval = setInterval(() => {
      const nowMs = getNowMs();
      if (nowMs >= unlockMs) {
        stopCountdownTicker();
        if (state.activeTab === "quests") renderQuestsTab();
        return;
      }
      const diff = Math.max(0, targetMs - nowMs);
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);

      updateDigit("cd-days", "cd-unit-days", String(days).padStart(2, "0"));
      updateDigit("cd-hours", "cd-unit-hours", String(hours).padStart(2, "0"));
      updateDigit("cd-mins", "cd-unit-mins", String(mins).padStart(2, "0"));
      updateDigit("cd-secs", "cd-unit-secs", String(secs).padStart(2, "0"));

      const bigEl = document.getElementById("cd-big-days");
      if (bigEl) bigEl.textContent = days > 0 ? `還有 ${days} 天` : "不到 24 小時！";

      const fillEl = document.getElementById("cd-progress-fill");
      if (fillEl) {
        const windowMs = 30 * 86400000;
        const pct = Math.max(10, Math.min(96, Math.round((1 - Math.min(diff, windowMs) / windowMs) * 100)));
        fillEl.style.width = `${pct}%`;
      }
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

  // 恢復連線時自動補傳尚未同步的進度並重新拉取策劃人空投檔與繪本清單
  window.addEventListener("online", () => {
    fetchPlannerFromFirestore();
    fetchReviewBookJson();
    if (!isWriteProtectedMode() && hasPendingSync()) {
      pushProgressToFirestore();
    } else {
      fetchProgressFromFirestore();
    }
  });

  // 初始化：先秒速渲染 localStorage，再背景同步 Firestore 雙文件與繪本清單
  detectInAppBrowser();
  registerServiceWorker();
  document.addEventListener("click", (ev) => {
    if (ev.target && ev.target.closest && ev.target.closest(".btn-primary, .quick-tile, .kit-menu-card")) {
      spawnInkRipple(ev);
    }
  });
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  window.addEventListener("resize", syncNavPill, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      fetchPlannerFromFirestore();
    }
  });
  window.addEventListener("focus", () => {
    fetchPlannerFromFirestore();
  });
  setInterval(() => {
    if (document.visibilityState === "visible" && navigator.onLine !== false) {
      fetchPlannerFromFirestore();
    }
  }, 20000);

  renderActiveTab();
  fetchPlannerFromFirestore();
  fetchProgressFromFirestore();
  fetchReviewBookJson();
})();
