/* =========================================================================
   GreenHarvestFresh — SVG illustration library (self-contained, no network)
   Stylised, brand-consistent produce art + scenes. Swap for real photos
   anytime by replacing the <svg> nodes with <img> tags.
   ========================================================================= */
(function (w) {
  const NS = {};

  /* soft tile backdrop shared by produce icons */
  let uid = 0;
  function tile(id, inner, a = '#F3F7EC', b = '#E2EBD2') {
    const g = 'gd' + (uid++);
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${id}">
      <defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
      <rect width="200" height="200" rx="20" fill="url(#${g})"/>
      ${inner}</svg>`;
  }
  const leaf = (x, y, r = 0) =>
    `<path transform="translate(${x},${y}) rotate(${r})" d="M0,0 C12,-14 34,-12 40,2 C30,10 10,12 0,0 Z" fill="#3C7A1E"/>
     <path transform="translate(${x},${y}) rotate(${r})" d="M2,1 C14,-4 28,-3 38,2" stroke="#2C5C15" stroke-width="1.5" fill="none"/>`;

  /* ---- individual produce ---- */
  const P = {
    apples: i => tile(i, `<ellipse cx="100" cy="116" rx="46" ry="44" fill="#D7322B"/>
      <path d="M100,74 C92,74 86,70 86,80 C86,92 96,96 100,96 C104,96 114,92 114,80 C114,70 108,74 100,74Z" fill="#C12821"/>
      <rect x="97" y="58" width="6" height="22" rx="3" fill="#6E4A1E"/>${leaf(104,62,20)}
      <ellipse cx="84" cy="104" rx="10" ry="16" fill="#E86A5E" opacity=".6"/>`,'#FCEDE9','#F6D7CF'),
    oranges: i => tile(i, `<circle cx="100" cy="108" r="48" fill="#F4900C"/>
      <circle cx="100" cy="108" r="48" fill="none" stroke="#D97706" stroke-width="2" opacity=".4"/>
      <circle cx="84" cy="92" r="9" fill="#FBB454" opacity=".7"/>
      <rect x="97" y="56" width="6" height="14" rx="3" fill="#6E4A1E"/>${leaf(103,58,15)}`,'#FFF1DD','#FDE0B8'),
    mangoes: i => tile(i, `<path d="M70,150 C46,128 56,86 92,72 C128,58 150,82 142,112 C136,138 100,164 70,150 Z" fill="#F4A406"/>
      <path d="M92,72 C110,66 130,72 138,90" stroke="#E0571C" stroke-width="6" fill="none" opacity=".5"/>
      <ellipse cx="86" cy="96" rx="10" ry="18" fill="#FBC55A" opacity=".6" transform="rotate(-30 86 96)"/>${leaf(120,62,30)}`,'#FFF3DC','#FBDFAE'),
    bananas: i => tile(i, `<path d="M60,60 C70,120 110,150 156,140 C150,150 120,162 92,150 C58,135 48,92 60,60 Z" fill="#F6C931"/>
      <path d="M60,60 C70,120 110,150 156,140" stroke="#D9A40C" stroke-width="3" fill="none"/>
      <path d="M58,58 l8,-10 6,8" fill="#6E5A22"/>`,'#FFFAE6','#FBEFC0'),
    grapes: i => { let c=''; const pts=[[100,80],[84,98],[116,98],[70,116],[100,116],[130,116],[84,134],[116,134],[100,152]];
      pts.forEach(p=>c+=`<circle cx="${p[0]}" cy="${p[1]}" r="13" fill="#6B3FA0"/><circle cx="${p[0]-4}" cy="${p[1]-4}" r="4" fill="#9B6FD0" opacity=".7"/>`);
      return tile(i,`<rect x="97" y="56" width="5" height="20" fill="#6E4A1E"/>${leaf(104,58,10)}${c}`,'#F3ECFA','#E2D2F0'); },
    avocados: i => tile(i, `<path d="M100,56 C124,56 138,84 138,114 C138,146 122,162 100,162 C78,162 62,146 62,114 C62,84 76,56 100,56 Z" fill="#3C7A1E"/>
      <path d="M100,72 C116,72 126,94 126,116 C126,142 114,150 100,150 C86,150 74,142 74,116 C74,94 84,72 100,72 Z" fill="#C7D98A"/>
      <circle cx="100" cy="120" r="20" fill="#7A4A1E"/>`,'#EFF4E2','#DCE8C4'),
    lemons: i => tile(i, `<ellipse cx="100" cy="110" rx="40" ry="48" fill="#F6D814"/>
      <ellipse cx="62" cy="110" rx="8" ry="6" fill="#E6C500"/><ellipse cx="138" cy="110" rx="8" ry="6" fill="#E6C500"/>
      <ellipse cx="84" cy="92" rx="8" ry="12" fill="#FBEF7A" opacity=".7"/>${leaf(112,66,25)}`,'#FFFDE2','#FBF3AE'),
    watermelons: i => tile(i, `<path d="M40,108 A60,60 0 0,1 160,108 Z" fill="#2C7D2E"/>
      <path d="M52,108 A48,48 0 0,1 148,108 Z" fill="#E9F4D0"/>
      <path d="M62,108 A38,38 0 0,1 138,108 Z" fill="#E04848"/>
      <circle cx="90" cy="92" r="3" fill="#2A2113"/><circle cx="110" cy="96" r="3" fill="#2A2113"/><circle cx="100" cy="82" r="3" fill="#2A2113"/><circle cx="120" cy="84" r="3" fill="#2A2113"/>`,'#E8F3D6','#D2E6B4'),
    potatoes: i => tile(i, `<ellipse cx="100" cy="112" rx="50" ry="38" fill="#C99A5B" transform="rotate(-12 100 112)"/>
      <circle cx="84" cy="100" r="4" fill="#A87C3E"/><circle cx="116" cy="120" r="3" fill="#A87C3E"/><circle cx="104" cy="96" r="3" fill="#A87C3E"/>
      <ellipse cx="78" cy="104" rx="14" ry="8" fill="#D9B27C" opacity=".6"/>`,'#F3ECDE','#E6D6BC'),
    tomatoes: i => tile(i, `<circle cx="100" cy="116" r="46" fill="#E03127"/>
      <path d="M100,70 l0,8 M100,74 l-14,-8 M100,74 l14,-8 M100,74 l-20,2 M100,74 l20,2" stroke="#3C7A1E" stroke-width="6" stroke-linecap="round"/>
      <circle cx="100" cy="74" r="6" fill="#3C7A1E"/>
      <ellipse cx="82" cy="104" rx="10" ry="16" fill="#F26A5E" opacity=".6"/>`,'#FCE9E6','#F6CFC9'),
    carrots: i => tile(i, `<path d="M100,150 L78,86 C90,80 110,80 122,86 Z" fill="#E8721C"/>
      <path d="M86,98 h28 M88,112 h24 M92,126 h16" stroke="#C95A0F" stroke-width="2"/>
      ${leaf(86,72,-30)}${leaf(100,66,0)}${leaf(112,72,30)}`,'#FBEBD6','#F6D5AE'),
    cabbage: i => tile(i, `<circle cx="100" cy="112" r="48" fill="#5C9A3A"/>
      <path d="M100,64 C70,72 60,110 80,150 M100,64 C130,72 140,110 120,150 M100,66 C92,100 92,130 100,156 M70,86 C90,110 90,140 84,150 M130,86 C110,110 110,140 116,150" stroke="#7FB85A" stroke-width="3" fill="none"/>
      <circle cx="100" cy="112" r="48" fill="none" stroke="#3C7A1E" stroke-width="3"/>`,'#EEF5DE','#D9EAC0'),
    spinach: i => tile(i, `${leaf(70,150,-60)}${leaf(100,150,-90)}${leaf(132,150,-120)}
      <path d="M70,150 C60,110 78,80 96,66 M104,150 C100,108 100,80 100,64 M132,150 C140,108 124,82 106,66" stroke="#2C5C15" stroke-width="3" fill="none"/>
      <path transform="translate(96,66) rotate(-90)" d="M0,0 C16,-20 44,-16 52,4 C40,14 14,16 0,0Z" fill="#357018"/>`,'#E9F2DC','#D2E5BA'),
    onions: i => tile(i, `<path d="M100,68 C140,68 146,120 124,150 C112,164 88,164 76,150 C54,120 60,68 100,68 Z" fill="#C8806B"/>
      <path d="M100,70 C100,120 100,150 100,156 M82,76 C78,118 84,144 90,154 M118,76 C122,118 116,144 110,154" stroke="#A85A48" stroke-width="2" fill="none"/>
      <path d="M100,68 l-8,-16 M100,68 l0,-18 M100,68 l8,-16" stroke="#8FB36A" stroke-width="4" stroke-linecap="round"/>`,'#F6EAE4','#EAD2C8'),
    lettuce: i => tile(i, `<path d="M64,150 C50,120 60,86 100,80 C140,86 150,120 136,150 Z" fill="#6FA84B"/>
      <path d="M76,150 C66,118 80,92 100,88 C120,92 134,118 124,150" fill="#8DC267"/>
      <path d="M100,88 C100,120 100,140 100,150 M88,96 C84,124 90,142 92,150 M112,96 C116,124 110,142 108,150" stroke="#4D8B31" stroke-width="2" fill="none"/>`,'#EDF5E0','#D7EABE'),
    peppers: i => tile(i, `<path d="M82,84 C70,120 78,156 100,156 C122,156 130,120 118,84 C112,76 88,76 82,84 Z" fill="#E03127"/>
      <path d="M88,86 C84,118 90,148 100,150 M112,86 C116,118 110,148 100,150" stroke="#B5241B" stroke-width="2" fill="none"/>
      <path d="M100,84 l0,-14" stroke="#3C7A1E" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="70" r="7" fill="#3C7A1E"/>`,'#FCE9E6','#F6CFC9'),
  };

  NS.produce = (slug, fallback) => (P[slug] || P[fallback] || P.apples)(slug);

  /* ---- hero crate composition ---- */
  NS.crate = () => `
  <svg viewBox="0 0 520 460" xmlns="http://www.w3.org/2000/svg" class="crate" role="img" aria-label="Harvest crate of fresh produce">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EAF4D9"/><stop offset="1" stop-color="#FBF7EC"/></linearGradient>
      <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C99A5B"/><stop offset="1" stop-color="#A8773C"/></linearGradient>
    </defs>
    <circle cx="350" cy="150" r="150" fill="#DCEEC2"/>
    <!-- produce pile -->
    <g transform="translate(120,70)">
      <circle cx="120" cy="120" r="58" fill="#E03127"/><path d="M120,66 l0,-12" stroke="#3C7A1E" stroke-width="7" stroke-linecap="round"/><circle cx="120" cy="54" r="7" fill="#3C7A1E"/>
      <ellipse cx="62" cy="150" rx="50" ry="48" fill="#F4900C"/><ellipse cx="48" cy="132" rx="9" ry="7" fill="#FBB454" opacity=".7"/>
      <path d="M214,158 C188,134 200,92 236,80 C268,70 286,96 278,124 C272,148 240,172 214,158Z" fill="#F4A406"/>
      <path d="M170,72 C200,64 216,90 206,118 C198,142 168,150 152,128 C140,110 148,82 170,72Z" fill="#3C7A1E"/>
      <path d="M178,86 C196,82 206,100 200,118 C194,134 176,138 166,124 C158,112 164,92 178,86Z" fill="#C7D98A"/>
      <circle cx="84" cy="92" r="13" fill="#6B3FA0"/><circle cx="104" cy="96" r="13" fill="#6B3FA0"/><circle cx="94" cy="110" r="13" fill="#7A4FB0"/>
    </g>
    <!-- crate -->
    <g transform="translate(70,250)">
      <rect x="0" y="20" width="380" height="150" rx="10" fill="url(#wood)"/>
      <rect x="0" y="20" width="380" height="150" rx="10" fill="none" stroke="#8A5E2C" stroke-width="3"/>
      <line x1="0" y1="70" x2="380" y2="70" stroke="#8A5E2C" stroke-width="3"/>
      <line x1="0" y1="120" x2="380" y2="120" stroke="#8A5E2C" stroke-width="3"/>
      <rect x="120" y="60" width="140" height="70" rx="6" fill="#FBF7EC" opacity=".9"/>
      <text x="190" y="88" text-anchor="middle" font-family="Space Mono, monospace" font-size="13" letter-spacing="2" fill="#15401F">FARM FRESH</text>
      <text x="190" y="108" text-anchor="middle" font-family="Space Mono, monospace" font-size="9" letter-spacing="2" fill="#5C6B4F">EST. 2010 · GRADE A</text>
      <text x="190" y="122" text-anchor="middle" font-family="Space Mono, monospace" font-size="8" letter-spacing="3" fill="#D98300">PLU 4131</text>
    </g>
  </svg>`;

  /* ---- generic scene (for split sections / page art) ---- */
  NS.scene = (kind = 'field') => {
    const u = 's' + (uid++);
    const base = `<svg viewBox="0 0 600 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${kind}">
      <defs>
        <linearGradient id="sk${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFE8AC"/><stop offset="1" stop-color="#EAF4D9"/></linearGradient>
        <linearGradient id="so${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CA64A"/><stop offset="1" stop-color="#4D7A2A"/></linearGradient>
      </defs>
      <rect width="600" height="420" fill="url(#sk${u})"/>
      <circle cx="500" cy="86" r="46" fill="#F6D814" opacity=".85"/>`;
    const rows = `<path d="M0,300 Q300,250 600,300 L600,420 L0,420Z" fill="url(#so${u})"/>
      <path d="M0,300 Q300,250 600,300" stroke="#3C7A1E" stroke-width="3" fill="none" opacity=".5"/>
      ${Array.from({length:7}).map((_,k)=>`<line x1="${40+k*86}" y1="320" x2="${10+k*92}" y2="420" stroke="#3C6A22" stroke-width="3" opacity=".4"/>`).join('')}`;
    let extra = '';
    if (kind === 'field') extra = Array.from({length:6}).map((_,k)=>`<g transform="translate(${50+k*90},268)"><rect x="-3" y="0" width="6" height="34" fill="#3C7A1E"/><circle cx="0" cy="-6" r="14" fill="#E03127"/></g>`).join('');
    if (kind === 'water') extra = `<path d="M120,150 q40,-50 80,0 q40,50 80,0 q40,-50 80,0" stroke="#2E7BB5" stroke-width="6" fill="none"/><circle cx="300" cy="200" r="26" fill="#2E7BB5" opacity=".25"/><path d="M300,176 a26,26 0 0 1 0,48 a18,18 0 0 0 0,-48" fill="#2E7BB5"/>`;
    if (kind === 'truck') extra = `<g transform="translate(150,210)"><rect x="0" y="0" width="180" height="80" rx="8" fill="#15401F"/><rect x="180" y="24" width="70" height="56" rx="6" fill="#1E5A2B"/><rect x="196" y="34" width="40" height="26" rx="3" fill="#CFE8AC"/><circle cx="60" cy="92" r="18" fill="#26301B"/><circle cx="216" cy="92" r="18" fill="#26301B"/><circle cx="60" cy="92" r="7" fill="#7CA64A"/><circle cx="216" cy="92" r="7" fill="#7CA64A"/><text x="90" y="48" text-anchor="middle" font-family="Space Mono" font-size="13" fill="#F4A406" letter-spacing="1">GHF</text></g>`;
    if (kind === 'pack') extra = `<g transform="translate(180,170)"><rect x="0" y="0" width="120" height="90" rx="8" fill="#C99A5B"/><rect x="0" y="0" width="120" height="90" rx="8" fill="none" stroke="#8A5E2C" stroke-width="3"/><rect x="30" y="20" width="60" height="34" rx="4" fill="#FBF7EC"/><text x="60" y="42" text-anchor="middle" font-family="Space Mono" font-size="9" fill="#15401F">GRADE A</text></g><circle cx="160" cy="160" r="22" fill="#E03127"/><circle cx="330" cy="160" r="22" fill="#F4900C"/>`;
    if (kind === 'hands') extra = `<circle cx="300" cy="180" r="40" fill="#E03127"/><path d="M250,250 q50,40 100,0" stroke="#C8806B" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M250,250 q50,40 100,0" stroke="#B06A56" stroke-width="2" fill="none"/>`;
    return base + rows + extra + `</svg>`;
  };

  /* ---- team avatar ---- */
  NS.avatar = (seed = 0) => {
    const skin = ['#E8B98C','#C8906A','#A9744C','#F0C9A6'][seed % 4];
    const top = ['#15401F','#5C6B4F','#7A4A1E','#3C3C3C'][seed % 4];
    const bgc = ['#EEF2E6','#FBF7EC','#E2EBD2','#F3ECDE'][seed % 4];
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="team member">
      <rect width="200" height="200" fill="${bgc}"/>
      <circle cx="100" cy="180" r="70" fill="${top}" opacity=".9"/>
      <circle cx="100" cy="92" r="44" fill="${skin}"/>
      <path d="M56,80 a44,40 0 0 1 88,0 q-44,-30 -88,0Z" fill="${top}"/>
      <rect x="56" y="150" width="88" height="50" fill="#FBF7EC"/>
      <path d="M56,150 q44,40 88,0 v50 h-88Z" fill="${top}" opacity=".15"/>
    </svg>`;
  };

  /* progress ring (sustainability infographics) */
  NS.ring = (pct, label) => {
    const r = 50, c = 2 * Math.PI * r, off = c * (1 - pct / 100);
    return `<svg viewBox="0 0 120 120" class="ring-svg" role="img" aria-label="${label} ${pct}%">
      <circle cx="60" cy="60" r="${r}" fill="none" stroke="#E2EBD2" stroke-width="12"/>
      <circle cx="60" cy="60" r="${r}" fill="none" stroke="#3C7A1E" stroke-width="12" stroke-linecap="round"
        stroke-dasharray="${c}" stroke-dashoffset="${off}" transform="rotate(-90 60 60)"/>
      <text x="60" y="66" text-anchor="middle" font-family="Fraunces, serif" font-size="26" fill="#15401F">${pct}%</text>
    </svg>`;
  };

  w.GHF_ART = NS;
})(window);
