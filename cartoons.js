// =============================================================================
// BACA CEPAT — PUSTAKA ILUSTRASI KARTUN SVG BERANIMASI (100% OFFLINE & MANDIRI)
// Menggantikan seluruh emoji dengan gambar kartun lucu & beranimasi ramah anak
// =============================================================================
(function (global) {
  const S = 'stroke="#1e293b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';
  const EYES = (y = 54, dx = 10, r = 3.2) => `
    <g class="c-blink">
      <circle cx="${50 - dx}" cy="${y}" r="${r}" fill="#1e293b"/>
      <circle cx="${50 + dx}" cy="${y}" r="${r}" fill="#1e293b"/>
      <circle cx="${50 - dx + 1.1}" cy="${y - 1.1}" r="1.2" fill="#fff"/>
      <circle cx="${50 + dx + 1.1}" cy="${y - 1.1}" r="1.2" fill="#fff"/>
    </g>
    <ellipse cx="${50 - dx - 4}" cy="${y + 5}" rx="4" ry="2.2" fill="#fb7185" opacity="0.55"/>
    <ellipse cx="${50 + dx + 4}" cy="${y + 5}" rx="4" ry="2.2" fill="#fb7185" opacity="0.55"/>
    <path d="M${50 - 5} ${y + 6} Q50 ${y + 12} ${50 + 5} ${y + 6}" fill="none" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>
  `;

  function wrap(bg, body, anim = 'c-float') {
    return `<svg viewBox="0 0 100 100" class="cartoon-svg ${anim}" aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="${bg}"/>
      <ellipse cx="36" cy="24" rx="18" ry="8" fill="#ffffff" opacity="0.35" transform="rotate(-18 36 24)"/>
      ${body}
    </svg>`;
  }

  function uiSvg(body, anim = '') {
    return `<svg viewBox="0 0 64 64" class="ui-cartoon ${anim}" aria-hidden="true">${body}</svg>`;
  }

  // Reusable cute fruit/veggie/animal/object builders
  const fruitRound = (bg, col, hi, leafCol = '#22c55e', stem = true) => wrap(bg, `
    ${stem ? `<path d="M50 28 Q52 17 58 15" fill="none" ${S}/>` : ''}
    <path d="M52 24 Q65 15 69 25 Q59 31 52 24 Z" fill="${leafCol}" ${S}/>
    <circle cx="50" cy="56" r="27" fill="${col}" ${S}/>
    <ellipse cx="40" cy="44" rx="7" ry="4" fill="${hi}" opacity="0.45" transform="rotate(-25 40 44)"/>
    ${EYES(55, 9, 3)}
  `, 'c-bounce');

  const animalFace = (bg, col, earPath, extra = '', faceY = 55) => wrap(bg, `
    ${earPath}
    <circle cx="50" cy="54" r="26" fill="${col}" ${S}/>
    ${extra}
    ${EYES(faceY, 10, 3.2)}
  `, 'c-bounce');

  // ===========================================================================
  // A. IKON PERINTAH & UI KARTUN BERANIMASI
  // ===========================================================================
  const UI_ICONS = {
    book: uiSvg(`
      <g class="c-wiggle">
        <path d="M10 18 Q21 13 32 20 L32 50 Q21 44 10 49 Z" fill="#fb7185" ${S}/>
        <path d="M54 18 Q43 13 32 20 L32 50 Q43 44 54 49 Z" fill="#38bdf8" ${S}/>
        <path d="M14 23 Q22 19 30 24 L30 45 Q22 41 14 45 Z" fill="#fff"/>
        <path d="M50 23 Q42 19 34 24 L34 45 Q42 41 50 45 Z" fill="#fff"/>
        <circle cx="22" cy="33" r="2" fill="#1e293b"/><circle cx="42" cy="33" r="2" fill="#1e293b"/>
        <path d="M29 37 Q32 40 35 37" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
      </g>`),
    story: uiSvg(`
      <g class="c-float">
        <ellipse cx="32" cy="37" rx="20" ry="18" fill="#8b5cf6" ${S}/>
        <polygon points="15,24 20,12 27,21" fill="#7c3aed" ${S}/>
        <polygon points="49,24 44,12 37,21" fill="#7c3aed" ${S}/>
        <ellipse cx="32" cy="43" rx="12" ry="10" fill="#ede9fe"/>
        <circle cx="24" cy="31" r="7" fill="#fff" ${S}/>
        <circle cx="40" cy="31" r="7" fill="#fff" ${S}/>
        <g class="c-blink"><circle cx="24" cy="31" r="3" fill="#1e293b"/><circle cx="40" cy="31" r="3" fill="#1e293b"/></g>
        <polygon points="29,36 35,36 32,42" fill="#f59e0b" ${S}/>
      </g>`),
    sentences: uiSvg(`
      <g class="c-wiggle">
        <rect x="12" y="10" width="32" height="42" rx="6" fill="#fef9c3" ${S}/>
        <line x1="18" y1="22" x2="36" y2="22" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>
        <line x1="18" y1="31" x2="34" y2="31" stroke="#e11d48" stroke-width="3" stroke-linecap="round"/>
        <line x1="18" y1="40" x2="30" y2="40" stroke="#059669" stroke-width="3" stroke-linecap="round"/>
        <g transform="translate(36,24) rotate(28)">
          <rect x="0" y="0" width="10" height="24" rx="2" fill="#f59e0b" ${S}/>
          <polygon points="0,24 10,24 5,32" fill="#fde68a" ${S}/>
        </g>
      </g>`),
    piano: uiSvg(`
      <g class="c-bounce">
        <rect x="8" y="16" width="48" height="34" rx="8" fill="#0f172a" ${S}/>
        <rect x="12" y="20" width="9" height="26" rx="2" fill="#fb7185"/>
        <rect x="22" y="20" width="9" height="26" rx="2" fill="#fbbf24"/>
        <rect x="32" y="20" width="9" height="26" rx="2" fill="#34d399"/>
        <rect x="42" y="20" width="10" height="26" rx="2" fill="#38bdf8"/>
        <rect x="18" y="20" width="6" height="14" rx="1.5" fill="#1e293b"/>
        <rect x="38" y="20" width="6" height="14" rx="1.5" fill="#1e293b"/>
      </g>`),
    dashboard: uiSvg(`
      <g class="c-bounce">
        <path d="M20 14 H44 V28 C44 37 38 42 32 42 C26 42 20 37 20 28 Z" fill="#facc15" ${S}/>
        <path d="M20 18 H12 C12 28 16 32 21 32" fill="none" stroke="#eab308" stroke-width="4" stroke-linecap="round"/>
        <path d="M44 18 H52 C52 28 48 32 43 32" fill="none" stroke="#eab308" stroke-width="4" stroke-linecap="round"/>
        <rect x="28" y="42" width="8" height="8" fill="#eab308" ${S}/>
        <rect x="19" y="50" width="26" height="6" rx="3" fill="#b45309" ${S}/>
        <polygon points="32,19 34,25 40,25 35,29 37,35 32,31 27,35 29,29 24,25 30,25" fill="#fff"/>
      </g>`),
    speaker: uiSvg(`
      <g class="c-pulse">
        <polygon points="10,25 22,25 36,14 36,50 22,39 10,39" fill="#38bdf8" ${S}/>
        <path d="M43 24 Q50 32 43 40" fill="none" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>
        <path d="M49 18 Q59 32 49 46" fill="none" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
      </g>`),
    speaker_off: uiSvg(`
      <polygon points="10,25 22,25 36,14 36,50 22,39 10,39" fill="#94a3b8" ${S}/>
      <line x1="43" y1="24" x2="55" y2="40" stroke="#e11d48" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="55" y1="24" x2="43" y2="40" stroke="#e11d48" stroke-width="4.5" stroke-linecap="round"/>`),
    tap: uiSvg(`
      <g class="c-bounce">
        <circle cx="32" cy="18" r="10" fill="#fde047" opacity="0.65"/>
        <path d="M26 30 V16 C26 12 32 12 32 16 V28 C35 25 39 26 39 30 C42 28 46 30 46 34 C49 33 52 36 51 42 L48 52 H24 L17 41 C15 37 19 33 23 36 Z" fill="#fed7aa" ${S}/>
      </g>`),
    check: uiSvg(`
      <g class="c-bounce">
        <circle cx="32" cy="32" r="24" fill="#10b981" ${S}/>
        <path d="M20 33 L28 41 L45 23" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      </g>`),
    puzzle: uiSvg(`
      <g class="c-wiggle">
        <path d="M14 16 H29 C29 11 37 11 37 16 H48 V29 C53 29 53 37 48 37 V48 H14 V37 C19 37 19 29 14 29 Z" fill="#34d399" ${S}/>
        <circle cx="27" cy="31" r="2.3" fill="#1e293b"/><circle cx="38" cy="31" r="2.3" fill="#1e293b"/>
        <path d="M29 37 Q32.5 41 36 37" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round"/>
      </g>`),
    quiz: uiSvg(`
      <g class="c-pulse">
        <circle cx="32" cy="32" r="24" fill="#fb7185" ${S}/>
        <circle cx="32" cy="32" r="16" fill="#fff"/>
        <circle cx="32" cy="32" r="9" fill="#facc15"/>
        <circle cx="32" cy="32" r="4" fill="#e11d48"/>
      </g>`),
    gift: uiSvg(`
      <g class="c-wiggle">
        <rect x="13" y="26" width="38" height="28" rx="6" fill="#fb7185" ${S}/>
        <rect x="10" y="19" width="44" height="10" rx="4" fill="#f43f5e" ${S}/>
        <rect x="28" y="19" width="8" height="35" fill="#fde047"/>
        <path d="M32 19 C22 7 14 15 26 19 Z" fill="#fde047" ${S}/>
        <path d="M32 19 C42 7 50 15 38 19 Z" fill="#fde047" ${S}/>
        <circle cx="52" cy="11" r="3" fill="#facc15" class="c-pulse"/>
      </g>`),
    turtle: uiSvg(`
      <g class="c-float">
        <ellipse cx="30" cy="39" rx="18" ry="13" fill="#10b981" ${S}/>
        <path d="M18 39 Q30 28 42 39" fill="none" stroke="#065f46" stroke-width="2.5"/>
        <circle cx="50" cy="35" r="8" fill="#86efac" ${S}/>
        <circle cx="52" cy="33" r="2" fill="#1e293b"/>
        <rect x="18" y="48" width="7" height="7" rx="3" fill="#86efac" ${S}/>
        <rect x="36" y="48" width="7" height="7" rx="3" fill="#86efac" ${S}/>
      </g>`),
    rabbit: uiSvg(`
      <g class="c-bounce">
        <ellipse cx="24" cy="18" rx="5" ry="13" fill="#f8fafc" ${S}/>
        <ellipse cx="40" cy="18" rx="5" ry="13" fill="#f8fafc" ${S}/>
        <ellipse cx="24" cy="19" rx="2.5" ry="8" fill="#fda4af"/>
        <ellipse cx="40" cy="19" rx="2.5" ry="8" fill="#fda4af"/>
        <circle cx="32" cy="39" r="16" fill="#f8fafc" ${S}/>
        <circle cx="26" cy="37" r="2.4" fill="#1e293b"/><circle cx="38" cy="37" r="2.4" fill="#1e293b"/>
        <polygon points="30,42 34,42 32,45" fill="#fb7185"/>
      </g>`),
    palette: uiSvg(`
      <g class="c-wiggle">
        <path d="M32 10 C18 10 8 20 8 33 C8 46 19 54 31 54 C37 54 40 50 38 46 C36 42 40 39 45 39 C52 39 56 35 56 29 C56 18 46 10 32 10 Z" fill="#fde68a" ${S}/>
        <circle cx="22" cy="24" r="4.5" fill="#e11d48"/>
        <circle cx="34" cy="20" r="4.5" fill="#0284c7"/>
        <circle cx="44" cy="26" r="4.5" fill="#10b981"/>
        <circle cx="20" cy="38" r="4.5" fill="#8b5cf6"/>
      </g>`),
    gear: uiSvg(`
      <g class="c-spin-slow">
        <circle cx="32" cy="32" r="18" fill="#38bdf8" stroke="#0284c7" stroke-width="6" stroke-dasharray="9 6"/>
        <circle cx="32" cy="32" r="8" fill="#fff" ${S}/>
      </g>`),
    star_on: uiSvg(`
      <polygon points="32,6 39,22 57,24 43,36 47,54 32,45 17,54 21,36 7,24 25,22" fill="#facc15" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="32,12 36,23 47,25 38,32 41,43 32,37" fill="#fef08a" opacity="0.65"/>`),
    star_off: uiSvg(`
      <polygon points="32,6 39,22 57,24 43,36 47,54 32,45 17,54 21,36 7,24 25,22" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3" stroke-linejoin="round"/>`),
    print: uiSvg(`
      <rect x="18" y="10" width="28" height="14" rx="3" fill="#e0f2fe" ${S}/>
      <rect x="10" y="22" width="44" height="22" rx="6" fill="#38bdf8" ${S}/>
      <rect x="18" y="34" width="28" height="20" rx="3" fill="#fff" ${S}/>
      <line x1="23" y1="41" x2="41" y2="41" stroke="#64748b" stroke-width="2.5"/>
      <line x1="23" y1="47" x2="36" y2="47" stroke="#64748b" stroke-width="2.5"/>`),
    seedling: uiSvg(`
      <g class="c-sway">
        <path d="M32 54 V28" stroke="#15803d" stroke-width="5" stroke-linecap="round"/>
        <path d="M32 34 C14 34 12 18 24 16 C31 15 33 24 32 34 Z" fill="#4ade80" ${S}/>
        <path d="M32 28 C50 28 52 12 40 10 C33 9 31 18 32 28 Z" fill="#22c55e" ${S}/>
      </g>`),
    leaf: uiSvg(`
      <g class="c-sway">
        <path d="M16 48 C14 22 32 10 52 12 C54 34 42 52 16 48 Z" fill="#10b981" ${S}/>
        <path d="M14 50 L44 20" stroke="#065f46" stroke-width="3" stroke-linecap="round"/>
      </g>`),
    sunflower: uiSvg(`
      <g class="c-spin-slow">
        <circle cx="32" cy="32" r="22" fill="#facc15" stroke="#eab308" stroke-width="8" stroke-dasharray="7 5"/>
        <circle cx="32" cy="32" r="12" fill="#92400e" ${S}/>
      </g>`),
    tree: uiSvg(`
      <g class="c-sway">
        <rect x="27" y="38" width="10" height="18" rx="3" fill="#a16207" ${S}/>
        <circle cx="32" cy="24" r="14" fill="#22c55e" ${S}/>
        <circle cx="21" cy="31" r="11" fill="#16a34a" ${S}/>
        <circle cx="43" cy="31" r="11" fill="#16a34a" ${S}/>
      </g>`),
    spark_star: uiSvg(`
      <g class="c-bounce">
        <polygon points="32,6 39,22 56,24 43,36 47,54 32,45 17,54 21,36 8,24 25,22" fill="#a855f7" ${S}/>
        <circle cx="27" cy="30" r="2.2" fill="#fff"/><circle cx="37" cy="30" r="2.2" fill="#fff"/>
        <path d="M28 36 Q32 40 36 36" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
      </g>`),
    chick: uiSvg(`
      <g class="c-bounce">
        <circle cx="32" cy="35" r="19" fill="#fde047" ${S}/>
        <circle cx="25" cy="31" r="2.6" fill="#1e293b"/><circle cx="39" cy="31" r="2.6" fill="#1e293b"/>
        <polygon points="28,36 36,36 32,42" fill="#f97316" ${S}/>
      </g>`),
    bike: uiSvg(`
      <g class="c-wiggle">
        <circle cx="18" cy="43" r="10" fill="none" stroke="#0284c7" stroke-width="4"/>
        <circle cx="46" cy="43" r="10" fill="none" stroke="#0284c7" stroke-width="4"/>
        <path d="M18 43 L30 26 H42 L46 43 M30 26 L35 43" fill="none" stroke="#e11d48" stroke-width="3.5" stroke-linecap="round"/>
      </g>`),
    balloon_sm: uiSvg(`
      <g class="c-float">
        <ellipse cx="32" cy="25" rx="15" ry="18" fill="#fb7185" ${S}/>
        <path d="M32 43 Q27 51 34 58" fill="none" stroke="#64748b" stroke-width="2.5"/>
      </g>`),
    rainbow_sm: uiSvg(`
      <g class="c-float">
        <path d="M10 46 A22 22 0 0 1 54 46" fill="none" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>
        <path d="M15 46 A17 17 0 0 1 49 46" fill="none" stroke="#facc15" stroke-width="5" stroke-linecap="round"/>
        <path d="M20 46 A12 12 0 0 1 44 46" fill="none" stroke="#22c55e" stroke-width="5" stroke-linecap="round"/>
        <path d="M25 46 A7 7 0 0 1 39 46" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
      </g>`),
    lightbulb: uiSvg(`
      <g class="c-pulse">
        <circle cx="32" cy="26" r="15" fill="#fde047" ${S}/>
        <rect x="25" y="41" width="14" height="9" rx="3" fill="#94a3b8" ${S}/>
      </g>`)
  };

  // ===========================================================================
  // B. 150+ ILUSTRASI KARTUN BERANIMASI KHUSUS SETIAP KATA & ADEGAN CERITA
  // ===========================================================================
  const W = {
    // ---- TAHAP 1: 2 SUKU KATA (30 KATA) ----
    bola: wrap('#dbeafe', `
      <circle cx="50" cy="50" r="30" fill="#ffffff" ${S}/>
      <polygon points="50,35 61,43 57,56 43,56 39,43" fill="#1e293b"/>
      <path d="M50 35 V21 M61 43 L76 38 M57 56 L67 71 M43 56 L33 71 M39 43 L24 38" stroke="#1e293b" stroke-width="2.5"/>
      <circle cx="42" cy="32" r="4" fill="#38bdf8" opacity="0.5"/>
    `, 'c-bounce'),

    buku: wrap('#fce7f3', `
      <path d="M17 30 Q33 22 50 31 L50 74 Q33 65 17 73 Z" fill="#fb7185" ${S}/>
      <path d="M83 30 Q67 22 50 31 L50 74 Q67 65 83 73 Z" fill="#38bdf8" ${S}/>
      <path d="M22 35 Q35 29 47 36 L47 68 Q35 62 22 68 Z" fill="#fff"/>
      <path d="M78 35 Q65 29 53 36 L53 68 Q65 62 78 68 Z" fill="#fff"/>
      ${EYES(51, 14, 2.8)}
    `, 'c-wiggle'),

    mata: wrap('#e0f2fe', `
      <path d="M16 50 Q50 22 84 50 Q50 78 16 50 Z" fill="#fff" ${S}/>
      <g class="c-blink">
        <circle cx="50" cy="50" r="15" fill="#0284c7" ${S}/>
        <circle cx="50" cy="50" r="7" fill="#1e293b"/>
        <circle cx="55" cy="45" r="3.5" fill="#fff"/>
      </g>
    `, 'c-pulse'),

    roti: wrap('#fef3c7', `
      <path d="M24 44 C18 32 28 22 50 22 C72 22 82 32 76 44 L74 74 C74 78 70 80 65 80 H35 C30 80 26 78 26 74 Z" fill="#d97706" ${S}/>
      <path d="M29 45 C25 35 33 28 50 28 C67 28 75 35 71 45 L69 73 H31 Z" fill="#fde68a"/>
      ${EYES(52, 9, 3)}
    `, 'c-bounce'),

    sapi: animalFace('#dcfce7', '#ffffff', `
      <path d="M26 32 Q18 22 28 22" fill="none" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
      <path d="M74 32 Q82 22 72 22" fill="none" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="22" cy="44" rx="10" ry="6" fill="#1e293b" ${S}/>
      <ellipse cx="78" cy="44" rx="10" ry="6" fill="#1e293b" ${S}/>
    `, `
      <circle cx="34" cy="40" r="8" fill="#1e293b"/>
      <ellipse cx="50" cy="67" rx="18" ry="11" fill="#fbcfe8" ${S}/>
      <circle cx="44" cy="66" r="2.2" fill="#9d174d"/><circle cx="56" cy="66" r="2.2" fill="#9d174d"/>
    `, 50),

    kuda: animalFace('#fef3c7', '#b45309', `
      <polygon points="28,34 32,16 42,30" fill="#92400e" ${S}/>
      <polygon points="72,34 68,16 58,30" fill="#92400e" ${S}/>
      <path d="M44 26 Q50 14 58 28" fill="#451a03" ${S}/>
    `, `<ellipse cx="50" cy="67" rx="16" ry="11" fill="#fde68a" ${S}/>`, 49),

    topi: wrap('#e0f2fe', `
      <path d="M24 58 C24 34 76 34 76 58 Z" fill="#0284c7" ${S}/>
      <path d="M16 58 Q50 50 86 62 Q68 72 20 64 Z" fill="#e11d48" ${S}/>
      <circle cx="50" cy="34" r="5" fill="#facc15" ${S}/>
      ${EYES(50, 9, 2.8)}
    `, 'c-wiggle'),

    baju: wrap('#fce7f3', `
      <path d="M32 24 L16 36 L24 49 L32 44 V78 H68 V44 L76 49 L84 36 L68 24 Q50 34 32 24 Z" fill="#38bdf8" ${S}/>
      <polygon points="50,42 53,50 61,50 55,55 57,63 50,58 43,63 45,55 39,50 47,50" fill="#fde047"/>
    `, 'c-wiggle'),

    meja: wrap('#fef3c7', `
      <rect x="16" y="34" width="68" height="14" rx="5" fill="#d97706" ${S}/>
      <rect x="23" y="48" width="9" height="32" rx="3" fill="#b45309" ${S}/>
      <rect x="68" y="48" width="9" height="32" rx="3" fill="#b45309" ${S}/>
      <rect x="38" y="24" width="24" height="10" rx="3" fill="#38bdf8" ${S}/>
    `, 'c-float'),

    nasi: wrap('#e0f2fe', `
      <path d="M24 52 C24 30 76 30 76 52 Z" fill="#ffffff" ${S}/>
      <path d="M18 52 H82 C80 72 68 80 50 80 C32 80 20 72 18 52 Z" fill="#e11d48" ${S}/>
      <path d="M36 24 Q33 17 37 13 M50 22 Q47 15 51 11 M64 24 Q61 17 65 13" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>
      ${EYES(64, 9, 2.8)}
    `, 'c-float'),

    dadu: wrap('#ede9fe', `
      <rect x="22" y="22" width="56" height="56" rx="13" fill="#ffffff" ${S}/>
      <circle cx="36" cy="36" r="5" fill="#e11d48"/>
      <circle cx="64" cy="36" r="5" fill="#e11d48"/>
      <circle cx="50" cy="50" r="5" fill="#e11d48"/>
      <circle cx="36" cy="64" r="5" fill="#e11d48"/>
      <circle cx="64" cy="64" r="5" fill="#e11d48"/>
    `, 'c-wiggle'),

    gula: wrap('#fce7f3', `
      <polygon points="15,40 31,50 15,60" fill="#f472b6" ${S}/>
      <polygon points="85,40 69,50 85,60" fill="#f472b6" ${S}/>
      <circle cx="50" cy="50" r="22" fill="#fb7185" ${S}/>
      <path d="M35 35 L65 65" stroke="#fef08a" stroke-width="6" opacity="0.7"/>
      ${EYES(50, 8, 2.8)}
    `, 'c-wiggle'),

    gigi: wrap('#e0f2fe', `
      <path d="M27 36 C25 22 42 20 50 28 C58 20 75 22 73 36 C72 52 70 76 61 78 C54 79 54 63 50 63 C46 63 46 79 39 78 C30 76 28 52 27 36 Z" fill="#fff" ${S}/>
      <circle cx="68" cy="24" r="4" fill="#38bdf8" class="c-pulse"/>
      ${EYES(46, 9, 2.8)}
    `, 'c-bounce'),

    kaki: wrap('#fef3c7', `
      <path d="M38 22 H58 V54 C68 56 78 62 76 72 C74 80 56 80 38 78 C30 77 28 68 32 58 Z" fill="#fdba74" ${S}/>
      <circle cx="72" cy="67" r="4" fill="#fb923c"/>
      <circle cx="66" cy="60" r="3" fill="#fb923c"/>
    `, 'c-wiggle'),

    palu: wrap('#e2e8f0', `
      <g transform="rotate(-25 50 50)">
        <rect x="45" y="34" width="11" height="46" rx="4" fill="#d97706" ${S}/>
        <rect x="24" y="18" width="52" height="20" rx="6" fill="#64748b" ${S}/>
        <rect x="24" y="18" width="12" height="20" rx="3" fill="#94a3b8" ${S}/>
      </g>
    `, 'c-wiggle'),

    batu: wrap('#e2e8f0', `
      <path d="M18 68 C16 44 30 28 52 30 C72 32 84 48 82 68 C80 76 20 76 18 68 Z" fill="#94a3b8" ${S}/>
      <path d="M30 42 L44 37 L54 44" fill="none" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
      ${EYES(56, 10, 2.8)}
    `, 'c-float'),

    kopi: wrap('#fef3c7', `
      <path d="M24 38 H66 V64 C66 74 58 80 45 80 C32 80 24 74 24 64 Z" fill="#fff" ${S}/>
      <path d="M66 44 H75 C81 44 81 62 75 62 H66" fill="none" stroke="#1e293b" stroke-width="4"/>
      <ellipse cx="45" cy="38" rx="21" ry="6" fill="#78350f" ${S}/>
      <path d="M38 26 Q35 19 39 14 M52 26 Q49 19 53 14" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
      ${EYES(59, 8, 2.6)}
    `, 'c-float'),

    susu: wrap('#dbeafe', `
      <polygon points="32,32 50,18 68,32" fill="#38bdf8" ${S}/>
      <rect x="32" y="32" width="36" height="46" rx="5" fill="#fff" ${S}/>
      <rect x="32" y="45" width="36" height="16" fill="#bae6fd"/>
      ${EYES(54, 7, 2.6)}
    `, 'c-bounce'),

    paku: wrap('#e2e8f0', `
      <g transform="rotate(28 50 50)">
        <rect x="34" y="18" width="32" height="9" rx="4" fill="#94a3b8" ${S}/>
        <polygon points="45,27 55,27 53,74 50,84 47,74" fill="#cbd5e1" ${S}/>
      </g>
    `, 'c-wiggle'),

    madu: wrap('#fef3c7', `
      <rect x="27" y="34" width="46" height="44" rx="14" fill="#f59e0b" ${S}/>
      <rect x="31" y="24" width="38" height="11" rx="4" fill="#b45309" ${S}/>
      <path d="M31 35 Q40 46 50 38 Q60 46 69 35" fill="#fde047"/>
      ${EYES(56, 9, 2.8)}
    `, 'c-bounce'),

    pipa: wrap('#dbeafe', `
      <path d="M22 30 H58 C66 30 70 34 70 42 V72 H54 V46 H22 Z" fill="#38bdf8" ${S}/>
      <rect x="18" y="26" width="8" height="24" rx="3" fill="#0284c7" ${S}/>
      <rect x="50" y="68" width="24" height="8" rx="3" fill="#0284c7" ${S}/>
      <path d="M62 82 Q66 90 62 94 Q58 90 62 82 Z" fill="#0ea5e9" class="c-bounce"/>
    `, 'c-float'),

    kado: wrap('#fce7f3', `
      <rect x="22" y="38" width="56" height="42" rx="7" fill="#fb7185" ${S}/>
      <rect x="18" y="28" width="64" height="14" rx="5" fill="#e11d48" ${S}/>
      <rect x="44" y="28" width="12" height="52" fill="#fde047"/>
      <path d="M50 28 C34 10 24 22 42 28 Z" fill="#fde047" ${S}/>
      <path d="M50 28 C66 10 76 22 58 28 Z" fill="#fde047" ${S}/>
    `, 'c-wiggle'),

    rusa: animalFace('#dcfce7', '#d97706', `
      <path d="M34 30 L24 14 M28 21 L20 22 M66 30 L76 14 M72 21 L80 22" fill="none" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="24" cy="40" rx="8" ry="5" fill="#b45309" ${S}/>
      <ellipse cx="76" cy="40" rx="8" ry="5" fill="#b45309" ${S}/>
    `, `<circle cx="50" cy="60" r="5" fill="#e11d48"/>`, 51),

    labu: wrap('#ffedd5', `
      <path d="M50 28 Q54 18 60 17" fill="none" stroke="#15803d" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="36" cy="56" rx="18" ry="24" fill="#ea580c" ${S}/>
      <ellipse cx="64" cy="56" rx="18" ry="24" fill="#ea580c" ${S}/>
      <ellipse cx="50" cy="56" rx="17" ry="26" fill="#f97316" ${S}/>
      ${EYES(55, 8, 2.8)}
    `, 'c-bounce'),

    keju: wrap('#fef9c3', `
      <polygon points="18,68 82,68 74,30 22,46" fill="#facc15" ${S}/>
      <circle cx="38" cy="56" r="5" fill="#d97706"/>
      <circle cx="62" cy="52" r="6" fill="#d97706"/>
      <circle cx="52" cy="40" r="3.5" fill="#d97706"/>
      ${EYES(55, 9, 2.5)}
    `, 'c-wiggle'),

    sofa: wrap('#ede9fe', `
      <rect x="20" y="34" width="60" height="32" rx="10" fill="#8b5cf6" ${S}/>
      <rect x="14" y="48" width="14" height="24" rx="6" fill="#7c3aed" ${S}/>
      <rect x="72" y="48" width="14" height="24" rx="6" fill="#7c3aed" ${S}/>
      <rect x="26" y="54" width="48" height="16" rx="5" fill="#a78bfa" ${S}/>
    `, 'c-float'),

    tali: wrap('#fef3c7', `
      <path d="M22 66 C18 32 48 22 50 48 C52 74 82 64 78 32" fill="none" stroke="#b45309" stroke-width="9" stroke-linecap="round"/>
      <path d="M22 66 C18 32 48 22 50 48 C52 74 82 64 78 32" fill="none" stroke="#fcd34d" stroke-width="3" stroke-dasharray="6 6" stroke-linecap="round"/>
    `, 'c-wiggle'),

    tisu: wrap('#e0f2fe', `
      <path d="M36 42 Q44 18 58 26 Q66 32 62 42 Z" fill="#fff" ${S}/>
      <rect x="20" y="42" width="60" height="34" rx="8" fill="#38bdf8" ${S}/>
      ${EYES(58, 9, 2.6)}
    `, 'c-float'),

    dasi: wrap('#dbeafe', `
      <polygon points="40,20 60,20 55,34 45,34" fill="#e11d48" ${S}/>
      <polygon points="45,34 55,34 62,68 50,82 38,68" fill="#fb7185" ${S}/>
      <line x1="42" y1="50" x2="58" y2="50" stroke="#fef08a" stroke-width="4"/>
      <line x1="41" y1="62" x2="59" y2="62" stroke="#fef08a" stroke-width="4"/>
    `, 'c-sway'),

    pita: wrap('#fce7f3', `
      <path d="M50 50 L20 30 C14 44 14 56 20 70 Z" fill="#f43f5e" ${S}/>
      <path d="M50 50 L80 30 C86 44 86 56 80 70 Z" fill="#f43f5e" ${S}/>
      <circle cx="50" cy="50" r="10" fill="#fde047" ${S}/>
    `, 'c-wiggle'),

    // ---- TAHAP 2: 3 SUKU KATA (30 KATA) ----
    sepatu: wrap('#dbeafe', `
      <path d="M22 36 H46 L52 50 C64 52 80 56 80 68 H22 Z" fill="#e11d48" ${S}/>
      <rect x="20" y="66" width="62" height="9" rx="4" fill="#ffffff" ${S}/>
      <line x1="46" y1="45" x2="55" y2="42" stroke="#fff" stroke-width="3"/>
      <line x1="49" y1="51" x2="58" y2="48" stroke="#fff" stroke-width="3"/>
    `, 'c-bounce'),

    sepeda: wrap('#e0f2fe', `
      <circle cx="28" cy="64" r="14" fill="none" stroke="#0284c7" stroke-width="5"/>
      <circle cx="72" cy="64" r="14" fill="none" stroke="#0284c7" stroke-width="5"/>
      <path d="M28 64 L46 40 H64 L72 64 M46 40 L52 64 M60 32 H70" fill="none" stroke="#e11d48" stroke-width="4.5" stroke-linecap="round"/>
      <rect x="38" y="34" width="14" height="5" rx="2" fill="#1e293b"/>
    `, 'c-wiggle'),

    kelapa: wrap('#dcfce7', `
      <circle cx="50" cy="54" r="28" fill="#16a34a" ${S}/>
      <ellipse cx="50" cy="40" rx="18" ry="8" fill="#fff" ${S}/>
      <line x1="56" y1="38" x2="68" y2="18" stroke="#e11d48" stroke-width="4.5" stroke-linecap="round"/>
      ${EYES(58, 9, 2.8)}
    `, 'c-bounce'),

    perahu: wrap('#e0f2fe', `
      <polygon points="50,18 50,56 76,56" fill="#fb7185" ${S}/>
      <polygon points="46,24 46,56 26,56" fill="#fde047" ${S}/>
      <path d="M18 58 H82 L72 74 H28 Z" fill="#d97706" ${S}/>
      <path d="M12 76 Q30 70 50 76 T88 76" fill="none" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
    `, 'c-sway'),

    gurita: wrap('#ede9fe', `
      <path d="M24 62 Q18 76 28 78 M36 64 Q36 80 44 78 M64 64 Q64 80 56 78 M76 62 Q82 76 72 78" fill="none" stroke="#a855f7" stroke-width="7" stroke-linecap="round"/>
      <circle cx="50" cy="44" r="24" fill="#c084fc" ${S}/>
      ${EYES(45, 9, 3)}
    `, 'c-float'),

    kereta: wrap('#fef3c7', `
      <rect x="20" y="36" width="58" height="30" rx="8" fill="#e11d48" ${S}/>
      <rect x="24" y="24" width="22" height="16" rx="4" fill="#0284c7" ${S}/>
      <rect x="58" y="22" width="10" height="16" rx="2" fill="#1e293b"/>
      <circle cx="66" cy="14" r="6" fill="#fff" opacity="0.8" class="c-float"/>
      <circle cx="34" cy="70" r="8" fill="#facc15" ${S}/>
      <circle cx="64" cy="70" r="8" fill="#facc15" ${S}/>
    `, 'c-wiggle'),

    kamera: wrap('#e0f2fe', `
      <rect x="34" y="26" width="24" height="10" rx="4" fill="#334155" ${S}/>
      <rect x="18" y="34" width="64" height="42" rx="10" fill="#475569" ${S}/>
      <circle cx="50" cy="55" r="14" fill="#38bdf8" ${S}/>
      <circle cx="50" cy="55" r="7" fill="#0f172a"/>
      <circle cx="54" cy="51" r="2.5" fill="#fff"/>
      <circle cx="70" cy="43" r="4" fill="#fde047" class="c-pulse"/>
    `, 'c-bounce'),

    pepaya: wrap('#ffedd5', `
      <ellipse cx="50" cy="52" rx="22" ry="30" fill="#f97316" ${S}/>
      <ellipse cx="50" cy="54" rx="11" ry="18" fill="#fde047"/>
      <circle cx="48" cy="46" r="2.5" fill="#1e293b"/><circle cx="53" cy="52" r="2.5" fill="#1e293b"/>
      <circle cx="47" cy="58" r="2.5" fill="#1e293b"/><circle cx="52" cy="63" r="2.5" fill="#1e293b"/>
    `, 'c-bounce'),

    celana: wrap('#dbeafe', `
      <path d="M28 24 H72 L76 78 H56 L50 48 L44 78 H24 Z" fill="#0284c7" ${S}/>
      <rect x="28" y="24" width="44" height="9" fill="#0369a1" ${S}/>
      <circle cx="50" cy="28" r="2.5" fill="#fde047"/>
    `, 'c-wiggle'),

    lemari: wrap('#fef3c7', `
      <rect x="24" y="20" width="52" height="62" rx="6" fill="#d97706" ${S}/>
      <line x1="50" y1="20" x2="50" y2="82" stroke="#1e293b" stroke-width="2.6"/>
      <circle cx="43" cy="52" r="3.5" fill="#fde047"/>
      <circle cx="57" cy="52" r="3.5" fill="#fde047"/>
    `, 'c-float'),

    kepala: wrap('#ffedd5', `
      <circle cx="50" cy="54" r="26" fill="#fed7aa" ${S}/>
      <path d="M24 50 C24 24 76 24 76 50 C68 38 32 38 24 50 Z" fill="#1e293b"/>
      ${EYES(54, 9, 3)}
    `, 'c-bounce'),

    kemeja: wrap('#e0f2fe', `
      <path d="M32 24 L16 38 L24 50 L32 45 V78 H68 V45 L76 50 L84 38 L68 24 Z" fill="#fff" ${S}/>
      <polygon points="32,24 50,36 42,22" fill="#38bdf8" ${S}/>
      <polygon points="68,24 50,36 58,22" fill="#38bdf8" ${S}/>
      <circle cx="50" cy="46" r="2.5" fill="#0284c7"/><circle cx="50" cy="58" r="2.5" fill="#0284c7"/><circle cx="50" cy="70" r="2.5" fill="#0284c7"/>
    `, 'c-wiggle'),

    menara: wrap('#e0f2fe', `
      <polygon points="50,14 66,80 34,80" fill="#f97316" ${S}/>
      <rect x="34" y="54" width="32" height="8" rx="2" fill="#fde047" ${S}/>
      <rect x="39" y="36" width="22" height="7" rx="2" fill="#fde047" ${S}/>
      <circle cx="50" cy="14" r="4" fill="#ef4444" class="c-pulse"/>
    `, 'c-float'),

    petani: wrap('#dcfce7', `
      <circle cx="50" cy="58" r="20" fill="#fed7aa" ${S}/>
      <polygon points="16,44 50,20 84,44" fill="#eab308" ${S}/>
      ${EYES(58, 8, 2.8)}
    `, 'c-bounce'),

    delima: fruitRound('#ffe4e6', '#e11d48', '#fda4af', '#16a34a', true),

    kebaya: wrap('#fce7f3', `
      <path d="M32 24 L18 42 L28 50 L34 42 L30 78 H70 L66 42 L72 50 L82 42 L68 24 Z" fill="#ec4899" ${S}/>
      <path d="M50 26 V78" stroke="#fde047" stroke-width="3"/>
      <circle cx="50" cy="42" r="4" fill="#fde047"/>
    `, 'c-wiggle'),

    pelita: wrap('#fef3c7', `
      <path d="M50 16 Q60 28 50 38 Q40 28 50 16 Z" fill="#f97316" class="c-pulse"/>
      <path d="M50 22 Q55 29 50 35 Q45 29 50 22 Z" fill="#fde047"/>
      <rect x="30" y="38" width="40" height="36" rx="10" fill="#e11d48" ${S}/>
      <rect x="36" y="46" width="28" height="20" rx="5" fill="#fef08a"/>
    `, 'c-float'),

    tenaga: wrap('#fef3c7', `
      <path d="M24 68 C22 48 38 36 52 44 C56 32 72 30 74 44 C76 62 56 76 34 74 Z" fill="#fb923c" ${S}/>
      <polygon points="56,16 44,32 52,32 46,44 62,27 54,27" fill="#facc15" ${S}/>
    `, 'c-pulse'),

    cerita: wrap('#ede9fe', `
      <rect x="22" y="20" width="56" height="60" rx="9" fill="#8b5cf6" ${S}/>
      <rect x="30" y="28" width="40" height="22" rx="4" fill="#fef9c3"/>
      <polygon points="50,31 53,38 60,38 54,42 56,48 50,44 44,48 46,42 40,38 47,38" fill="#f59e0b"/>
      <line x1="32" y1="60" x2="68" y2="60" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
      <line x1="32" y1="69" x2="58" y2="69" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    `, 'c-wiggle'),

    juara: wrap('#fef9c3', `
      <path d="M30 22 H70 V44 C70 58 60 66 50 66 C40 66 30 58 30 44 Z" fill="#facc15" ${S}/>
      <path d="M30 28 H18 C18 42 24 48 31 48 M70 28 H82 C82 42 76 48 69 48" fill="none" stroke="#eab308" stroke-width="5" stroke-linecap="round"/>
      <rect x="44" y="66" width="12" height="10" fill="#eab308" ${S}/>
      <rect x="32" y="76" width="36" height="8" rx="4" fill="#b45309" ${S}/>
      <polygon points="50,30 53,39 62,39 55,44 58,53 50,48 42,53 45,44 38,39 47,39" fill="#fff"/>
    `, 'c-bounce'),

    piano: wrap('#e0f2fe', `
      <rect x="16" y="26" width="68" height="48" rx="9" fill="#1e293b" ${S}/>
      <rect x="21" y="32" width="13" height="36" rx="2" fill="#fff"/>
      <rect x="36" y="32" width="13" height="36" rx="2" fill="#fff"/>
      <rect x="51" y="32" width="13" height="36" rx="2" fill="#fff"/>
      <rect x="66" y="32" width="13" height="36" rx="2" fill="#fff"/>
      <rect x="30" y="32" width="9" height="20" rx="2" fill="#0f172a"/>
      <rect x="60" y="32" width="9" height="20" rx="2" fill="#0f172a"/>
    `, 'c-bounce'),

    biola: wrap('#fef3c7', `
      <g transform="rotate(24 50 50)">
        <rect x="46" y="14" width="8" height="26" rx="3" fill="#78350f" ${S}/>
        <ellipse cx="50" cy="48" rx="14" ry="12" fill="#d97706" ${S}/>
        <ellipse cx="50" cy="66" rx="18" ry="15" fill="#d97706" ${S}/>
        <line x1="48" y1="22" x2="48" y2="74" stroke="#fef08a" stroke-width="1.8"/>
        <line x1="52" y1="22" x2="52" y2="74" stroke="#fef08a" stroke-width="1.8"/>
      </g>
    `, 'c-wiggle'),

    radio: wrap('#dbeafe', `
      <line x1="30" y1="34" x2="62" y2="16" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
      <rect x="18" y="34" width="64" height="42" rx="10" fill="#ef4444" ${S}/>
      <circle cx="36" cy="55" r="11" fill="#1e293b"/>
      <rect x="53" y="45" width="22" height="10" rx="3" fill="#fef08a"/>
      <circle cx="58" cy="64" r="4" fill="#fff"/><circle cx="70" cy="64" r="4" fill="#fff"/>
    `, 'c-bounce'),

    ketela: wrap('#fce7f3', `
      <ellipse cx="50" cy="54" rx="30" ry="17" fill="#a21caf" ${S} transform="rotate(-18 50 54)"/>
      ${EYES(54, 9, 2.6)}
    `, 'c-bounce'),

    kemudi: wrap('#e0f2fe', `
      <circle cx="50" cy="50" r="22" fill="none" stroke="#b45309" stroke-width="7"/>
      <line x1="50" y1="18" x2="50" y2="82" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>
      <line x1="18" y1="50" x2="82" y2="50" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>
      <line x1="27" y1="27" x2="73" y2="73" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>
      <line x1="73" y1="27" x2="27" y2="73" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>
      <circle cx="50" cy="50" r="8" fill="#facc15" ${S}/>
    `, 'c-spin-slow'),

    penari: wrap('#fce7f3', `
      <circle cx="50" cy="28" r="11" fill="#fed7aa" ${S}/>
      <polygon points="50,40 28,74 72,74" fill="#ec4899" ${S}/>
      <path d="M40 48 L22 36 M60 48 L78 36" stroke="#fed7aa" stroke-width="5" stroke-linecap="round"/>
    `, 'c-wiggle'),

    bahasa: wrap('#dbeafe', `
      <rect x="18" y="24" width="46" height="34" rx="12" fill="#38bdf8" ${S}/>
      <polygon points="28,58 24,70 40,58" fill="#38bdf8" ${S}/>
      <rect x="44" y="42" width="40" height="30" rx="11" fill="#fbbf24" ${S}/>
      <circle cx="32" cy="41" r="3" fill="#fff"/><circle cx="41" cy="41" r="3" fill="#fff"/><circle cx="50" cy="41" r="3" fill="#fff"/>
    `, 'c-float'),

    melati: wrap('#dcfce7', `
      <circle cx="50" cy="30" r="12" fill="#fff" ${S}/>
      <circle cx="68" cy="44" r="12" fill="#fff" ${S}/>
      <circle cx="61" cy="65" r="12" fill="#fff" ${S}/>
      <circle cx="39" cy="65" r="12" fill="#fff" ${S}/>
      <circle cx="32" cy="44" r="12" fill="#fff" ${S}/>
      <circle cx="50" cy="50" r="12" fill="#facc15" ${S}/>
      ${EYES(50, 5, 2)}
    `, 'c-sway'),

    kenari: wrap('#fef9c3', `
      <ellipse cx="50" cy="56" rx="22" ry="18" fill="#facc15" ${S}/>
      <circle cx="60" cy="38" r="14" fill="#fde047" ${S}/>
      <polygon points="73,37 83,41 73,45" fill="#f97316" ${S}/>
      <circle cx="63" cy="36" r="2.8" fill="#1e293b"/>
      <ellipse cx="44" cy="55" rx="11" ry="7" fill="#eab308" ${S}/>
    `, 'c-bounce'),

    boneka: animalFace('#ffedd5', '#d97706', `
      <circle cx="28" cy="30" r="10" fill="#b45309" ${S}/>
      <circle cx="72" cy="30" r="10" fill="#b45309" ${S}/>
      <circle cx="28" cy="30" r="5" fill="#fde68a"/><circle cx="72" cy="30" r="5" fill="#fde68a"/>
    `, `<ellipse cx="50" cy="63" rx="13" ry="9" fill="#fde68a"/><circle cx="50" cy="59" r="3.5" fill="#451a03"/>`, 50),

    // ---- TAHAP 3: HURUF MATI AKHIR (30 KATA) ----
    balon: wrap('#e0f2fe', `
      <ellipse cx="50" cy="40" rx="23" ry="28" fill="#ef4444" ${S}/>
      <ellipse cx="41" cy="30" rx="6" ry="10" fill="#fff" opacity="0.35" transform="rotate(-18 41 30)"/>
      <polygon points="46,68 54,68 50,74" fill="#ef4444" ${S}/>
      <path d="M50 74 Q42 82 52 90" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>
      ${EYES(43, 8, 2.8)}
    `, 'c-float'),

    bulan: wrap('#1e1b4b', `
      <path d="M58 20 A30 30 0 1 0 76 68 A23 23 0 1 1 58 20 Z" fill="#fde047" ${S}/>
      <circle cx="72" cy="32" r="3.5" fill="#fff" class="c-pulse"/>
      <circle cx="80" cy="48" r="2.5" fill="#fde68a" class="c-pulse"/>
    `, 'c-float'),

    mobil: wrap('#e0f2fe', `
      <path d="M18 58 L26 36 H66 L78 54 H84 V68 H16 V58 Z" fill="#ef4444" ${S}/>
      <path d="M31 40 H48 V52 H25 Z" fill="#bae6fd" ${S}/>
      <path d="M52 40 H64 L71 52 H52 Z" fill="#bae6fd" ${S}/>
      <circle cx="32" cy="69" r="10" fill="#1e293b"/><circle cx="32" cy="69" r="4" fill="#cbd5e1"/>
      <circle cx="68" cy="69" r="10" fill="#1e293b"/><circle cx="68" cy="69" r="4" fill="#cbd5e1"/>
    `, 'c-bounce'),

    apel: fruitRound('#fee2e2', '#ef4444', '#fca5a5', '#22c55e', true),

    kasur: wrap('#ede9fe', `
      <rect x="14" y="48" width="72" height="24" rx="6" fill="#38bdf8" ${S}/>
      <rect x="14" y="34" width="12" height="44" rx="4" fill="#92400e" ${S}/>
      <rect x="28" y="40" width="20" height="12" rx="5" fill="#fff" ${S}/>
      <rect x="44" y="48" width="42" height="16" rx="5" fill="#fb7185" ${S}/>
    `, 'c-float'),

    telur: wrap('#fef3c7', `
      <path d="M50 20 C68 20 76 48 74 64 C72 78 62 82 50 82 C38 82 28 78 26 64 C24 48 32 20 50 20 Z" fill="#fef9c3" ${S}/>
      ${EYES(54, 8, 2.8)}
    `, 'c-wiggle'),

    roket: wrap('#1e1b4b', `
      <path d="M44 74 Q50 92 56 74 Z" fill="#f97316" class="c-pulse"/>
      <polygon points="34,58 20,72 34,70" fill="#e11d48" ${S}/>
      <polygon points="66,58 80,72 66,70" fill="#e11d48" ${S}/>
      <path d="M50 14 C64 26 68 48 64 72 H36 C32 48 36 26 50 14 Z" fill="#f8fafc" ${S}/>
      <path d="M39 28 Q50 16 61 28 Z" fill="#ef4444"/>
      <circle cx="50" cy="46" r="9" fill="#38bdf8" ${S}/>
    `, 'c-float'),

    donat: wrap('#fce7f3', `
      <circle cx="50" cy="50" r="30" fill="#d97706" ${S}/>
      <circle cx="50" cy="48" r="27" fill="#f472b6"/>
      <circle cx="50" cy="50" r="10" fill="#fce7f3" ${S}/>
      <rect x="34" y="30" width="6" height="3" rx="1.5" fill="#fde047" transform="rotate(20 34 30)"/>
      <rect x="60" y="34" width="6" height="3" rx="1.5" fill="#38bdf8" transform="rotate(-25 60 34)"/>
      <rect x="58" y="62" width="6" height="3" rx="1.5" fill="#4ade80" transform="rotate(15 58 62)"/>
    `, 'c-wiggle'),

    gajah: animalFace('#e0f2fe', '#94a3b8', `
      <ellipse cx="20" cy="52" rx="15" ry="22" fill="#cbd5e1" ${S}/>
      <ellipse cx="80" cy="52" rx="15" ry="22" fill="#cbd5e1" ${S}/>
    `, `<path d="M50 58 C50 72 62 78 62 70" fill="none" stroke="#64748b" stroke-width="9" stroke-linecap="round"/>`, 48),

    rumah: wrap('#dcfce7', `
      <polygon points="16,48 50,18 84,48" fill="#ef4444" ${S}/>
      <rect x="24" y="48" width="52" height="32" rx="4" fill="#fef3c7" ${S}/>
      <rect x="43" y="58" width="14" height="22" rx="3" fill="#b45309" ${S}/>
      <rect x="29" y="55" width="10" height="10" rx="2" fill="#38bdf8" ${S}/>
      <rect x="61" y="55" width="10" height="10" rx="2" fill="#38bdf8" ${S}/>
    `, 'c-float'),

    bebek: wrap('#e0f2fe', `
      <ellipse cx="48" cy="64" rx="24" ry="15" fill="#facc15" ${S}/>
      <circle cx="62" cy="40" r="15" fill="#fde047" ${S}/>
      <ellipse cx="78" cy="43" rx="9" ry="5" fill="#f97316" ${S}/>
      <circle cx="65" cy="37" r="3" fill="#1e293b"/>
    `, 'c-bounce'),

    gelas: wrap('#e0f2fe', `
      <polygon points="30,24 70,24 64,78 36,78" fill="#bae6fd" ${S}/>
      <polygon points="33,40 67,40 63,75 37,75" fill="#38bdf8"/>
      ${EYES(56, 7, 2.5)}
    `, 'c-float'),

    jarum: wrap('#fce7f3', `
      <path d="M22 72 Q34 86 58 70" fill="none" stroke="#e11d48" stroke-width="4" stroke-linecap="round"/>
      <line x1="26" y1="74" x2="76" y2="24" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>
      <circle cx="71" cy="29" r="3" fill="#fff"/>
    `, 'c-wiggle'),

    ikan: wrap('#dbeafe', `
      <polygon points="24,50 12,34 12,66" fill="#fb923c" ${S}/>
      <ellipse cx="54" cy="50" rx="28" ry="19" fill="#38bdf8" ${S}/>
      <path d="M46 32 Q52 22 60 32" fill="#fb923c" ${S}/>
      <circle cx="67" cy="46" r="3.5" fill="#1e293b"/><circle cx="68" cy="45" r="1.2" fill="#fff"/>
      <circle cx="84" cy="34" r="3.5" fill="#fff" class="c-float"/>
    `, 'c-float'),

    ayam: wrap('#fef3c7', `
      <path d="M42 22 C44 14 52 14 54 22 C58 16 64 20 60 27" fill="#ef4444" ${S}/>
      <circle cx="50" cy="54" r="25" fill="#fff" ${S}/>
      <polygon points="46,56 54,56 50,64" fill="#f97316" ${S}/>
      ${EYES(48, 9, 3)}
    `, 'c-bounce'),

    kapal: wrap('#dbeafe', `
      <rect x="34" y="26" width="32" height="24" rx="4" fill="#fff" ${S}/>
      <rect x="44" y="16" width="12" height="12" fill="#ef4444" ${S}/>
      <path d="M16 50 H84 L74 72 H26 Z" fill="#0284c7" ${S}/>
      <circle cx="42" cy="38" r="3.5" fill="#38bdf8"/><circle cx="58" cy="38" r="3.5" fill="#38bdf8"/>
    `, 'c-sway'),

    hujan: wrap('#dbeafe', `
      <path d="M26 52 A14 14 0 0 1 34 26 A18 18 0 0 1 68 28 A13 13 0 0 1 74 52 Z" fill="#cbd5e1" ${S}/>
      <g class="c-bounce">
        <path d="M34 62 Q38 72 34 76 Q30 72 34 62 Z" fill="#0284c7"/>
        <path d="M50 66 Q54 76 50 80 Q46 76 50 66 Z" fill="#0284c7"/>
        <path d="M66 62 Q70 72 66 76 Q62 72 66 62 Z" fill="#0284c7"/>
      </g>
    `, 'c-float'),

    awan: wrap('#dbeafe', `
      <path d="M22 64 A15 15 0 0 1 32 36 A20 20 0 0 1 70 38 A14 14 0 0 1 78 64 Z" fill="#ffffff" ${S}/>
      ${EYES(51, 9, 2.8)}
    `, 'c-float'),

    tikus: animalFace('#e2e8f0', '#cbd5e1', `
      <circle cx="26" cy="32" r="14" fill="#94a3b8" ${S}/>
      <circle cx="74" cy="32" r="14" fill="#94a3b8" ${S}/>
      <circle cx="26" cy="32" r="8" fill="#fbcfe8"/><circle cx="74" cy="32" r="8" fill="#fbcfe8"/>
    `, `<circle cx="50" cy="60" r="4" fill="#fb7185"/>`, 52),

    beras: wrap('#fef3c7', `
      <path d="M24 72 Q36 44 68 24" fill="none" stroke="#ca8a04" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="44" cy="48" rx="8" ry="4" fill="#facc15" ${S} transform="rotate(-35 44 48)"/>
      <ellipse cx="56" cy="38" rx="8" ry="4" fill="#facc15" ${S} transform="rotate(-35 56 38)"/>
      <ellipse cx="52" cy="56" rx="8" ry="4" fill="#eab308" ${S} transform="rotate(20 52 56)"/>
      <ellipse cx="64" cy="46" rx="8" ry="4" fill="#eab308" ${S} transform="rotate(20 64 46)"/>
    `, 'c-sway'),

    nanas: wrap('#fef9c3', `
      <polygon points="50,14 40,34 60,34" fill="#16a34a" ${S}/>
      <polygon points="34,20 42,36 52,32" fill="#22c55e" ${S}/>
      <polygon points="66,20 58,36 48,32" fill="#22c55e" ${S}/>
      <ellipse cx="50" cy="58" rx="22" ry="26" fill="#facc15" ${S}/>
      ${EYES(57, 8, 2.8)}
    `, 'c-bounce'),

    jeruk: fruitRound('#ffedd5', '#f97316', '#fed7aa', '#22c55e', true),
    tomat: fruitRound('#fee2e2', '#ef4444', '#fca5a5', '#15803d', true),

    semut: wrap('#fef3c7', `
      <circle cx="28" cy="56" r="12" fill="#991b1b" ${S}/>
      <circle cx="48" cy="56" r="10" fill="#b91c1c" ${S}/>
      <circle cx="68" cy="52" r="13" fill="#dc2626" ${S}/>
      <path d="M72 39 L80 28 M64 39 L60 28" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="72" cy="50" r="2.8" fill="#fff"/><circle cx="73" cy="50" r="1.4" fill="#1e293b"/>
    `, 'c-wiggle'),

    kipas: wrap('#e0f2fe', `
      <g class="c-spin-slow">
        <ellipse cx="50" cy="30" rx="9" ry="18" fill="#38bdf8" ${S}/>
        <ellipse cx="50" cy="70" rx="9" ry="18" fill="#fb7185" ${S}/>
        <ellipse cx="30" cy="50" rx="18" ry="9" fill="#fde047" ${S}/>
        <ellipse cx="70" cy="50" rx="18" ry="9" fill="#34d399" ${S}/>
      </g>
      <circle cx="50" cy="50" r="9" fill="#fff" ${S}/>
    `, ''),

    sabun: wrap('#fce7f3', `
      <rect x="20" y="38" width="60" height="36" rx="16" fill="#f472b6" ${S}/>
      <circle cx="24" cy="26" r="7" fill="#bae6fd" opacity="0.85" class="c-float"/>
      <circle cx="74" cy="24" r="9" fill="#bae6fd" opacity="0.85" class="c-float"/>
      <circle cx="62" cy="18" r="5" fill="#fff" opacity="0.9"/>
      ${EYES(56, 9, 2.8)}
    `, 'c-bounce'),

    badak: animalFace('#e2e8f0', '#64748b', `
      <ellipse cx="28" cy="32" rx="7" ry="10" fill="#475569" ${S}/>
      <ellipse cx="72" cy="32" rx="7" ry="10" fill="#475569" ${S}/>
    `, `<polygon points="44,62 56,62 50,40" fill="#fef3c7" ${S}/>`, 48),

    pohon: wrap('#dcfce7', `
      <rect x="43" y="54" width="14" height="28" rx="4" fill="#92400e" ${S}/>
      <circle cx="50" cy="34" r="20" fill="#22c55e" ${S}/>
      <circle cx="33" cy="46" r="15" fill="#16a34a" ${S}/>
      <circle cx="67" cy="46" r="15" fill="#16a34a" ${S}/>
      <circle cx="44" cy="34" r="4" fill="#ef4444"/><circle cx="60" cy="42" r="4" fill="#ef4444"/>
    `, 'c-sway'),

    dapur: wrap('#ffedd5', `
      <circle cx="48" cy="54" r="24" fill="#334155" ${S}/>
      <rect x="70" y="50" width="18" height="8" rx="4" fill="#ef4444" ${S}/>
      <circle cx="46" cy="54" r="14" fill="#fff"/>
      <circle cx="48" cy="54" r="7" fill="#facc15"/>
    `, 'c-wiggle'),

    pagar: wrap('#dcfce7', `
      <rect x="14" y="46" width="72" height="10" fill="#b45309" ${S}/>
      <rect x="14" y="64" width="72" height="10" fill="#b45309" ${S}/>
      <polygon points="22,78 22,34 29,24 36,34 36,78" fill="#f59e0b" ${S}/>
      <polygon points="43,78 43,34 50,24 57,34 57,78" fill="#f59e0b" ${S}/>
      <polygon points="64,78 64,34 71,24 78,34 78,78" fill="#f59e0b" ${S}/>
    `, 'c-float'),

    // ---- TAHAP 4: HURUF MATI TENGAH & GANDA (30 KATA) ----
    lampu: wrap('#fef9c3', `
      <circle cx="50" cy="42" r="24" fill="#fde047" ${S}/>
      <rect x="39" y="64" width="22" height="14" rx="4" fill="#94a3b8" ${S}/>
      <line x1="50" y1="8" x2="50" y2="14" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
      <line x1="18" y1="24" x2="24" y2="28" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
      <line x1="82" y1="24" x2="76" y2="28" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
      ${EYES(42, 8, 2.8)}
    `, 'c-pulse'),

    kursi: wrap('#fef3c7', `
      <rect x="30" y="20" width="40" height="32" rx="6" fill="#d97706" ${S}/>
      <rect x="24" y="50" width="52" height="10" rx="4" fill="#f59e0b" ${S}/>
      <rect x="28" y="60" width="8" height="22" rx="2" fill="#92400e" ${S}/>
      <rect x="64" y="60" width="8" height="22" rx="2" fill="#92400e" ${S}/>
    `, 'c-float'),

    pintu: wrap('#ffedd5', `
      <rect x="28" y="18" width="44" height="66" rx="6" fill="#b45309" ${S}/>
      <rect x="35" y="25" width="30" height="22" rx="3" fill="#d97706" ${S}/>
      <rect x="35" y="54" width="30" height="22" rx="3" fill="#d97706" ${S}/>
      <circle cx="64" cy="52" r="4" fill="#fde047" ${S}/>
    `, 'c-wiggle'),

    panda: animalFace('#dcfce7', '#ffffff', `
      <circle cx="28" cy="30" r="11" fill="#1e293b"/>
      <circle cx="72" cy="30" r="11" fill="#1e293b"/>
    `, `
      <ellipse cx="39" cy="52" rx="9" ry="7" fill="#1e293b" transform="rotate(-15 39 52)"/>
      <ellipse cx="61" cy="52" rx="9" ry="7" fill="#1e293b" transform="rotate(15 61 52)"/>
      <circle cx="40" cy="51" r="2.6" fill="#fff"/><circle cx="60" cy="51" r="2.6" fill="#fff"/>
      <ellipse cx="50" cy="61" rx="5" ry="3.5" fill="#1e293b"/>
    `, 999), // custom eyes inside extra

    bambu: wrap('#dcfce7', `
      <rect x="36" y="18" width="12" height="64" rx="4" fill="#22c55e" ${S}/>
      <rect x="54" y="26" width="12" height="56" rx="4" fill="#16a34a" ${S}/>
      <line x1="35" y1="40" x2="49" y2="40" stroke="#14532d" stroke-width="3"/>
      <line x1="35" y1="60" x2="49" y2="60" stroke="#14532d" stroke-width="3"/>
      <path d="M66 36 Q82 26 80 42 Q70 46 66 36 Z" fill="#4ade80" ${S}/>
    `, 'c-sway'),

    domba: wrap('#e0f2fe', `
      <circle cx="34" cy="38" r="14" fill="#fff" ${S}/><circle cx="66" cy="38" r="14" fill="#fff" ${S}/>
      <circle cx="50" cy="30" r="15" fill="#fff" ${S}/><circle cx="30" cy="58" r="14" fill="#fff" ${S}/>
      <circle cx="70" cy="58" r="14" fill="#fff" ${S}/><circle cx="50" cy="56" r="20" fill="#fed7aa" ${S}/>
      ${EYES(55, 8, 2.8)}
    `, 'c-bounce'),

    kunci: wrap('#fef9c3', `
      <g transform="rotate(-25 50 50)">
        <circle cx="32" cy="50" r="15" fill="#facc15" ${S}/>
        <circle cx="32" cy="50" r="6" fill="#fef9c3" ${S}/>
        <rect x="46" y="45" width="36" height="10" rx="4" fill="#facc15" ${S}/>
        <rect x="64" y="55" width="7" height="10" rx="2" fill="#eab308" ${S}/>
        <rect x="74" y="55" width="7" height="8" rx="2" fill="#eab308" ${S}/>
      </g>
    `, 'c-wiggle'),

    pensil: wrap('#fef3c7', `
      <g transform="rotate(35 50 50)">
        <rect x="42" y="18" width="16" height="10" rx="3" fill="#fb7185" ${S}/>
        <rect x="42" y="28" width="16" height="40" fill="#facc15" ${S}/>
        <polygon points="42,68 58,68 50,84" fill="#fed7aa" ${S}/>
        <polygon points="47,78 53,78 50,84" fill="#1e293b"/>
      </g>
    `, 'c-wiggle'),

    sendok: wrap('#e0f2fe', `
      <ellipse cx="50" cy="32" rx="15" ry="20" fill="#cbd5e1" ${S}/>
      <rect x="45" y="50" width="10" height="34" rx="5" fill="#94a3b8" ${S}/>
    `, 'c-wiggle'),

    bantal: wrap('#ede9fe', `
      <rect x="18" y="30" width="64" height="42" rx="16" fill="#a78bfa" ${S}/>
      <path d="M24 38 Q50 32 76 38" fill="none" stroke="#ede9fe" stroke-width="4" stroke-linecap="round"/>
      ${EYES(51, 10, 2.8)}
    `, 'c-float'),

    kertas: wrap('#e0f2fe', `
      <path d="M26 18 H60 L74 32 V82 H26 Z" fill="#fff" ${S}/>
      <polygon points="60,18 60,32 74,32" fill="#bae6fd" ${S}/>
      <line x1="36" y1="46" x2="64" y2="46" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
      <line x1="36" y1="58" x2="64" y2="58" stroke="#e11d48" stroke-width="4" stroke-linecap="round"/>
      <line x1="36" y1="70" x2="54" y2="70" stroke="#059669" stroke-width="4" stroke-linecap="round"/>
    `, 'c-float'),

    kompor: wrap('#fee2e2', `
      <path d="M50 18 Q64 34 50 48 Q36 34 50 18 Z" fill="#f97316" class="c-pulse"/>
      <path d="M50 28 Q57 38 50 46 Q43 38 50 28 Z" fill="#fde047"/>
      <rect x="20" y="52" width="60" height="24" rx="6" fill="#475569" ${S}/>
      <circle cx="36" cy="64" r="5" fill="#ef4444"/><circle cx="64" cy="64" r="5" fill="#ef4444"/>
    `, 'c-float'),

    bendera: wrap('#e0f2fe', `
      <line x1="24" y1="18" x2="24" y2="84" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>
      <g class="c-sway">
        <rect x="26" y="22" width="52" height="18" fill="#ef4444" ${S}/>
        <rect x="26" y="40" width="52" height="18" fill="#ffffff" ${S}/>
      </g>
    `, ''),

    wortel: wrap('#dcfce7', `
      <path d="M50 28 L40 14 M50 28 L50 12 M50 28 L60 14" stroke="#16a34a" stroke-width="5" stroke-linecap="round"/>
      <path d="M34 30 H66 L54 80 C52 84 48 84 46 80 Z" fill="#f97316" ${S}/>
      ${EYES(48, 7, 2.5)}
    `, 'c-bounce'),

    garpu: wrap('#e0f2fe', `
      <path d="M38 18 V44 C38 52 62 52 62 44 V18 M46 18 V42 M54 18 V42" fill="none" stroke="#64748b" stroke-width="4.5" stroke-linecap="round"/>
      <rect x="46" y="48" width="8" height="36" rx="4" fill="#94a3b8" ${S}/>
    `, 'c-wiggle'),

    jambu: fruitRound('#dcfce7', '#4ade80', '#bbf7d0', '#15803d', true),

    mandi: wrap('#e0f2fe', `
      <path d="M18 52 H82 C80 72 68 78 50 78 C32 78 20 72 18 52 Z" fill="#fff" ${S}/>
      <circle cx="34" cy="40" r="10" fill="#bae6fd" class="c-float"/>
      <circle cx="50" cy="36" r="12" fill="#e0f2fe" class="c-float"/>
      <circle cx="66" cy="42" r="9" fill="#bae6fd" class="c-float"/>
    `, 'c-float'),

    tenda: wrap('#dcfce7', `
      <polygon points="50,20 16,78 84,78" fill="#f97316" ${S}/>
      <polygon points="50,42 36,78 64,78" fill="#451a03"/>
      <polygon points="50,20 50,12 62,16 50,20" fill="#ef4444"/>
    `, 'c-float'),

    panci: wrap('#e2e8f0', `
      <rect x="24" y="40" width="52" height="34" rx="8" fill="#64748b" ${S}/>
      <path d="M22 40 Q50 24 78 40 Z" fill="#94a3b8" ${S}/>
      <circle cx="50" cy="28" r="5" fill="#ef4444" ${S}/>
      <rect x="14" y="48" width="10" height="7" rx="3" fill="#1e293b"/>
      <rect x="76" y="48" width="10" height="7" rx="3" fill="#1e293b"/>
    `, 'c-wiggle'),

    cincin: wrap('#fce7f3', `
      <circle cx="50" cy="58" r="22" fill="none" stroke="#facc15" stroke-width="9"/>
      <polygon points="50,16 64,30 50,42 36,30" fill="#38bdf8" ${S}/>
    `, 'c-pulse'),

    dokter: wrap('#e0f2fe', `
      <rect x="20" y="30" width="60" height="46" rx="10" fill="#ffffff" ${S}/>
      <rect x="38" y="20" width="24" height="10" rx="4" fill="#cbd5e1" ${S}/>
      <rect x="44" y="40" width="12" height="26" rx="2" fill="#ef4444"/>
      <rect x="37" y="47" width="26" height="12" rx="2" fill="#ef4444"/>
    `, 'c-pulse'),

    kantor: wrap('#dbeafe', `
      <rect x="24" y="18" width="52" height="64" rx="5" fill="#64748b" ${S}/>
      <rect x="32" y="28" width="12" height="10" fill="#bae6fd"/><rect x="56" y="28" width="12" height="10" fill="#bae6fd"/>
      <rect x="32" y="44" width="12" height="10" fill="#bae6fd"/><rect x="56" y="44" width="12" height="10" fill="#bae6fd"/>
      <rect x="43" y="64" width="14" height="18" fill="#facc15" ${S}/>
    `, 'c-float'),

    masjid: wrap('#dcfce7', `
      <path d="M28 50 C28 24 72 24 72 50 Z" fill="#10b981" ${S}/>
      <rect x="22" y="50" width="56" height="30" rx="4" fill="#ffffff" ${S}/>
      <path d="M42 80 V62 A8 8 0 0 1 58 62 V80 Z" fill="#059669" ${S}/>
      <circle cx="50" cy="18" r="5" fill="#facc15"/>
    `, 'c-float'),

    dompet: wrap('#fef3c7', `
      <rect x="18" y="30" width="64" height="44" rx="10" fill="#b45309" ${S}/>
      <rect x="56" y="44" width="28" height="16" rx="6" fill="#d97706" ${S}/>
      <circle cx="66" cy="52" r="4" fill="#fde047"/>
    `, 'c-wiggle'),

    rompi: wrap('#fef9c3', `
      <path d="M30 22 H44 L50 38 L56 22 H70 L76 78 H24 Z" fill="#f97316" ${S}/>
      <rect x="26" y="52" width="48" height="8" fill="#fde047"/>
      <rect x="25" y="64" width="50" height="6" fill="#fde047"/>
    `, 'c-wiggle'),

    permen: wrap('#fce7f3', `
      <line x1="50" y1="58" x2="50" y2="86" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
      <circle cx="50" cy="40" r="22" fill="#ec4899" ${S}/>
      <path d="M50 40 m-14 0 a14 14 0 1 0 28 0 a10 10 0 1 0 -20 0" fill="none" stroke="#fef08a" stroke-width="4" stroke-linecap="round"/>
    `, 'c-wiggle'),

    sandal: wrap('#e0f2fe', `
      <ellipse cx="50" cy="52" rx="19" ry="30" fill="#38bdf8" ${S}/>
      <path d="M34 52 Q50 30 66 52" fill="none" stroke="#e11d48" stroke-width="6" stroke-linecap="round"/>
    `, 'c-wiggle'),

    handuk: wrap('#fce7f3', `
      <rect x="24" y="24" width="52" height="54" rx="8" fill="#fb7185" ${S}/>
      <rect x="24" y="58" width="52" height="10" fill="#fde047"/>
      <line x1="20" y1="24" x2="80" y2="24" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>
    `, 'c-sway'),

    kelinci: animalFace('#fce7f3', '#ffffff', `
      <ellipse cx="38" cy="24" rx="8" ry="20" fill="#fff" ${S}/>
      <ellipse cx="62" cy="24" rx="8" ry="20" fill="#fff" ${S}/>
      <ellipse cx="38" cy="25" rx="4" ry="13" fill="#fda4af"/>
      <ellipse cx="62" cy="25" rx="4" ry="13" fill="#fda4af"/>
    `, `<polygon points="46,60 54,60 50,65" fill="#fb7185"/>`, 54),

    jendela: wrap('#dbeafe', `
      <rect x="20" y="20" width="60" height="60" rx="6" fill="#38bdf8" ${S}/>
      <line x1="50" y1="20" x2="50" y2="80" stroke="#b45309" stroke-width="6"/>
      <line x1="20" y1="50" x2="80" y2="50" stroke="#b45309" stroke-width="6"/>
      <rect x="20" y="20" width="60" height="60" rx="6" fill="none" stroke="#b45309" stroke-width="6"/>
    `, 'c-float'),

    // ---- TAHAP 5: BUNYI NG & NY (30 KATA) ----
    burung: wrap('#e0f2fe', `
      <ellipse cx="50" cy="54" rx="24" ry="19" fill="#38bdf8" ${S}/>
      <path d="M36 48 Q20 34 32 58" fill="#0284c7" ${S} class="c-wiggle"/>
      <polygon points="73,48 85,53 73,58" fill="#f97316" ${S}/>
      <circle cx="62" cy="48" r="3.2" fill="#1e293b"/><circle cx="63" cy="47" r="1.2" fill="#fff"/>
    `, 'c-float'),

    kucing: animalFace('#fef3c7', '#fb923c', `
      <polygon points="24,42 26,18 44,32" fill="#fb923c" ${S}/>
      <polygon points="76,42 74,18 56,32" fill="#fb923c" ${S}/>
      <polygon points="28,37 30,24 40,32" fill="#fda4af"/>
      <polygon points="72,37 70,24 60,32" fill="#fda4af"/>
    `, `<line x1="20" y1="58" x2="34" y2="58" stroke="#1e293b" stroke-width="2"/><line x1="66" y1="58" x2="80" y2="58" stroke="#1e293b" stroke-width="2"/>`, 54),

    pisang: wrap('#fef9c3', `
      <path d="M24 66 C44 82 78 62 76 24 C66 44 46 58 24 66 Z" fill="#facc15" ${S}/>
      <rect x="72" y="20" width="6" height="8" rx="2" fill="#78350f"/>
      ${EYES(58, 7, 2.5)}
    `, 'c-wiggle'),

    jagung: wrap('#dcfce7', `
      <ellipse cx="50" cy="48" rx="17" ry="28" fill="#facc15" ${S}/>
      <path d="M32 52 Q24 72 48 80 Q38 64 38 52 Z" fill="#22c55e" ${S}/>
      <path d="M68 52 Q76 72 52 80 Q62 64 62 52 Z" fill="#22c55e" ${S}/>
      ${EYES(46, 7, 2.5)}
    `, 'c-bounce'),

    payung: wrap('#e0f2fe', `
      <path d="M18 52 C18 24 82 24 82 52 Z" fill="#8b5cf6" ${S}/>
      <path d="M50 52 V76 C50 82 40 82 40 76" fill="none" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="50" cy="23" r="4" fill="#facc15"/>
    `, 'c-sway'),

    kacang: wrap('#fef3c7', `
      <path d="M38 26 C54 20 66 34 58 48 C68 62 54 82 40 74 C26 68 32 52 38 48 C28 38 30 30 38 26 Z" fill="#d97706" ${S}/>
      ${EYES(50, 7, 2.4)}
    `, 'c-wiggle'),

    bintang: wrap('#1e1b4b', `
      <polygon points="50,14 60,36 84,39 66,55 71,79 50,67 29,79 34,55 16,39 40,36" fill="#facc15" ${S}/>
      ${EYES(50, 8, 2.8)}
    `, 'c-bounce'),

    semangka: wrap('#dcfce7', `
      <path d="M16 44 A34 34 0 0 0 84 44 Z" fill="#16a34a" ${S}/>
      <path d="M22 44 A28 28 0 0 0 78 44 Z" fill="#ef4444"/>
      <circle cx="38" cy="54" r="2.5" fill="#1e293b"/><circle cx="50" cy="60" r="2.5" fill="#1e293b"/><circle cx="62" cy="54" r="2.5" fill="#1e293b"/>
    `, 'c-wiggle'),

    bunga: wrap('#fce7f3', `
      <circle cx="50" cy="28" r="13" fill="#f472b6" ${S}/>
      <circle cx="70" cy="43" r="13" fill="#f472b6" ${S}/>
      <circle cx="62" cy="66" r="13" fill="#f472b6" ${S}/>
      <circle cx="38" cy="66" r="13" fill="#f472b6" ${S}/>
      <circle cx="30" cy="43" r="13" fill="#f472b6" ${S}/>
      <circle cx="50" cy="50" r="14" fill="#fde047" ${S}/>
      ${EYES(50, 5, 2.2)}
    `, 'c-sway'),

    pelangi: wrap('#e0f2fe', `
      <path d="M16 68 A34 34 0 0 1 84 68" fill="none" stroke="#ef4444" stroke-width="7" stroke-linecap="round"/>
      <path d="M23 68 A27 27 0 0 1 77 68" fill="none" stroke="#facc15" stroke-width="7" stroke-linecap="round"/>
      <path d="M30 68 A20 20 0 0 1 70 68" fill="none" stroke="#22c55e" stroke-width="7" stroke-linecap="round"/>
      <path d="M37 68 A13 13 0 0 1 63 68" fill="none" stroke="#38bdf8" stroke-width="7" stroke-linecap="round"/>
      <circle cx="20" cy="68" r="9" fill="#fff"/><circle cx="80" cy="68" r="9" fill="#fff"/>
    `, 'c-float'),

    penyu: wrap('#e0f2fe', `
      <ellipse cx="46" cy="54" rx="24" ry="18" fill="#10b981" ${S}/>
      <circle cx="74" cy="48" r="11" fill="#86efac" ${S}/>
      <circle cx="77" cy="45" r="2.6" fill="#1e293b"/>
      <ellipse cx="34" cy="72" rx="8" ry="5" fill="#4ade80" ${S}/>
      <ellipse cx="58" cy="72" rx="8" ry="5" fill="#4ade80" ${S}/>
    `, 'c-float'),

    nyamuk: wrap('#ede9fe', `
      <ellipse cx="42" cy="34" rx="14" ry="8" fill="#bae6fd" opacity="0.8" ${S} class="c-wiggle"/>
      <ellipse cx="58" cy="34" rx="14" ry="8" fill="#bae6fd" opacity="0.8" ${S} class="c-wiggle"/>
      <ellipse cx="48" cy="54" rx="18" ry="9" fill="#475569" ${S}/>
      <circle cx="68" cy="52" r="8" fill="#334155" ${S}/>
      <line x1="76" y1="54" x2="88" y2="58" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
    `, 'c-float'),

    terung: wrap('#ede9fe', `
      <path d="M44 26 Q50 18 58 26 L52 34 Z" fill="#16a34a" ${S}/>
      <path d="M44 30 C32 42 28 68 44 78 C62 86 74 68 62 46 C58 38 56 32 44 30 Z" fill="#7c3aed" ${S}/>
      ${EYES(56, 7, 2.5)}
    `, 'c-bounce'),

    gunung: wrap('#dbeafe', `
      <polygon points="12,78 44,24 76,78" fill="#16a34a" ${S}/>
      <polygon points="44,78 68,36 90,78" fill="#22c55e" ${S}/>
      <polygon points="44,24 35,40 44,36 53,40" fill="#fff"/>
    `, 'c-float'),

    piring: wrap('#e0f2fe', `
      <circle cx="50" cy="50" r="32" fill="#fff" ${S}/>
      <circle cx="50" cy="50" r="21" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6 4"/>
      ${EYES(50, 8, 2.6)}
    `, 'c-wiggle'),

    kalung: wrap('#fce7f3', `
      <circle cx="50" cy="48" r="24" fill="none" stroke="#f59e0b" stroke-width="5" stroke-dasharray="1 10" stroke-linecap="round"/>
      <polygon points="50,64 60,76 50,86 40,76" fill="#ec4899" ${S}/>
    `, 'c-sway'),

    patung: wrap('#e2e8f0', `
      <rect x="30" y="22" width="40" height="58" rx="14" fill="#94a3b8" ${S}/>
      <rect x="36" y="34" width="28" height="7" rx="3" fill="#475569"/>
      <rect x="46" y="42" width="8" height="16" rx="3" fill="#64748b"/>
      <line x1="40" y1="66" x2="60" y2="66" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
    `, 'c-float'),

    gedung: wrap('#dbeafe', `
      <rect x="20" y="28" width="28" height="54" rx="4" fill="#0284c7" ${S}/>
      <rect x="48" y="16" width="32" height="66" rx="4" fill="#38bdf8" ${S}/>
      <rect x="26" y="36" width="7" height="7" fill="#fef08a"/><rect x="36" y="36" width="7" height="7" fill="#fef08a"/>
      <rect x="55" y="26" width="8" height="8" fill="#fef08a"/><rect x="67" y="26" width="8" height="8" fill="#fef08a"/>
      <rect x="55" y="42" width="8" height="8" fill="#fef08a"/><rect x="67" y="42" width="8" height="8" fill="#fef08a"/>
    `, 'c-float'),

    udang: wrap('#ffedd5', `
      <path d="M68 38 C64 24 38 24 30 42 C24 58 38 76 56 72" fill="none" stroke="#fb7185" stroke-width="14" stroke-linecap="round"/>
      <circle cx="66" cy="36" r="3" fill="#1e293b"/>
    `, 'c-wiggle'),

    kerang: wrap('#fce7f3', `
      <path d="M20 62 C18 32 82 32 80 62 L64 76 H36 Z" fill="#fbcfe8" ${S}/>
      <line x1="50" y1="36" x2="50" y2="74" stroke="#ec4899" stroke-width="2.5"/>
      <line x1="35" y1="40" x2="43" y2="74" stroke="#ec4899" stroke-width="2.5"/>
      <line x1="65" y1="40" x2="57" y2="74" stroke="#ec4899" stroke-width="2.5"/>
    `, 'c-wiggle'),

    warung: wrap('#fef3c7', `
      <rect x="20" y="42" width="60" height="38" rx="4" fill="#fff" ${S}/>
      <path d="M16 42 L22 24 H78 L84 42 Z" fill="#ef4444" ${S}/>
      <rect x="30" y="50" width="40" height="14" rx="3" fill="#bae6fd" ${S}/>
    `, 'c-float'),

    sarung: wrap('#dcfce7', `
      <rect x="26" y="22" width="48" height="58" rx="6" fill="#059669" ${S}/>
      <line x1="26" y1="40" x2="74" y2="40" stroke="#fde047" stroke-width="5"/>
      <line x1="26" y1="60" x2="74" y2="60" stroke="#fde047" stroke-width="5"/>
      <line x1="42" y1="22" x2="42" y2="80" stroke="#34d399" stroke-width="4"/>
      <line x1="58" y1="22" x2="58" y2="80" stroke="#34d399" stroke-width="4"/>
    `, 'c-sway'),

    singa: animalFace('#fef3c7', '#facc15', `
      <circle cx="50" cy="52" r="34" fill="#d97706" stroke="#92400e" stroke-width="6" stroke-dasharray="10 5"/>
    `, `<polygon points="46,59 54,59 50,64" fill="#78350f"/>`, 51),

    tangan: wrap('#ffedd5', `
      <path d="M32 54 V30 C32 25 38 25 38 30 V44 V24 C38 19 44 19 44 24 V44 V22 C44 17 50 17 50 22 V44 V26 C50 21 56 21 56 26 V48 L64 42 C68 39 73 43 70 48 L60 66 C56 76 34 78 30 66 Z" fill="#fed7aa" ${S}/>
    `, 'c-wiggle'),

    langit: wrap('#dbeafe', `
      <circle cx="68" cy="30" r="14" fill="#fde047" ${S}/>
      <path d="M20 66 A14 14 0 0 1 28 42 A18 18 0 0 1 62 44 A12 12 0 0 1 68 66 Z" fill="#ffffff" ${S}/>
    `, 'c-float'),

    mangga: fruitRound('#fef3c7', '#f59e0b', '#fde68a', '#16a34a', true),

    tangga: wrap('#fef3c7', `
      <line x1="34" y1="16" x2="34" y2="84" stroke="#b45309" stroke-width="6" stroke-linecap="round"/>
      <line x1="66" y1="16" x2="66" y2="84" stroke="#b45309" stroke-width="6" stroke-linecap="round"/>
      <line x1="34" y1="28" x2="66" y2="28" stroke="#f59e0b" stroke-width="5"/>
      <line x1="34" y1="44" x2="66" y2="44" stroke="#f59e0b" stroke-width="5"/>
      <line x1="34" y1="60" x2="66" y2="60" stroke="#f59e0b" stroke-width="5"/>
      <line x1="34" y1="74" x2="66" y2="74" stroke="#f59e0b" stroke-width="5"/>
    `, 'c-float'),

    kambing: animalFace('#dcfce7', '#f8fafc', `
      <path d="M36 30 Q30 16 24 20 M64 30 Q70 16 76 20" fill="none" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="22" cy="46" rx="10" ry="5" fill="#e2e8f0" ${S}/>
      <ellipse cx="78" cy="46" rx="10" ry="5" fill="#e2e8f0" ${S}/>
    `, `<polygon points="45,76 55,76 50,86" fill="#cbd5e1" ${S}/>`, 52),

    kentang: wrap('#fef3c7', `
      <ellipse cx="50" cy="54" rx="28" ry="22" fill="#d97706" ${S} transform="rotate(-12 50 54)"/>
      <circle cx="34" cy="44" r="2.2" fill="#92400e"/><circle cx="66" cy="60" r="2.2" fill="#92400e"/>
      ${EYES(54, 9, 2.8)}
    `, 'c-bounce'),

    menyanyi: wrap('#fce7f3', `
      <circle cx="44" cy="36" r="15" fill="#94a3b8" ${S}/>
      <rect x="40" y="50" width="8" height="30" rx="4" fill="#1e293b"/>
      <path d="M68 24 V44 C64 42 58 45 60 50 C62 54 70 52 72 47 V30 L82 26 V20 Z" fill="#ec4899" class="c-bounce"/>
    `, 'c-wiggle'),

    // Ekstra adegan cerita & kalimat
    monyet: animalFace('#fef3c7', '#92400e', `
      <circle cx="22" cy="50" r="11" fill="#92400e" ${S}/><circle cx="78" cy="50" r="11" fill="#92400e" ${S}/>
      <circle cx="22" cy="50" r="6" fill="#fed7aa"/><circle cx="78" cy="50" r="6" fill="#fed7aa"/>
    `, `<ellipse cx="50" cy="60" rx="19" ry="15" fill="#fed7aa"/>`, 52),

    matahari: wrap('#fef9c3', `
      <circle cx="50" cy="50" r="28" fill="#facc15" stroke="#f97316" stroke-width="7" stroke-dasharray="8 6" class="c-spin-slow"/>
      <circle cx="50" cy="50" r="22" fill="#fde047"/>
      ${EYES(50, 8, 2.8)}
    `, '')
  };

  function getWordCartoon(id, size = 100) {
    const svg = W[id] || W.bintang;
    return `<span class="cartoon-wrap" style="width:${size}px;height:${size}px;">${svg}</span>`;
  }

  function getUiCartoon(id, size = 22) {
    const svg = UI_ICONS[id] || UI_ICONS.star_on;
    return `<span class="ui-icon-wrap" style="width:${size}px;height:${size}px;">${svg}</span>`;
  }

  function renderStars(count, size = 22, animated = false) {
    let out = '<span class="stars-row">';
    for (let i = 1; i <= 5; i++) {
      const on = i <= count;
      const delay = animated ? `style="animation-delay:${i * 110}ms"` : '';
      out += `<span class="star-item ${on && animated ? 'star-pop' : ''}" ${delay}>${getUiCartoon(on ? 'star_on' : 'star_off', size)}</span>`;
    }
    return out + '</span>';
  }

  global.CARTOONS = { getWordCartoon, getUiCartoon, renderStars, W, UI_ICONS };
})(window);
