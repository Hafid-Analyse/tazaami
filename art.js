// قصر تغردايت: بيوت متراكبة على ربوة، وكل نافذة مضاءة طفل مسجَّل
const Art = (() => {
  let uid = 0;
  const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const minaret = (x, y, h, w, c) => { // مئذنة هرمية بقرنين كما في شعار المكتب
    const t = w * .42, top = y - h, p = (a, b) => `${a.toFixed(1)} ${b.toFixed(1)}`;
    return `<g class="${c}"><path class="f0" d="M${p(x - w / 2, y)}Q${p(x - t / 2 - 2, y - h * .5)} ${p(x - t / 2 - 1, top)}l-1.500-9q2.500-3 4 0l1.800 5.500h${(t - 6.6).toFixed(1)}l1.800-5.500q2.500-3 4 0l-1.500 9Q${p(x + t / 2 + 2, y - h * .5)} ${p(x + w / 2, y)}Z"/>
    <path class="sh" d="M${p(x - w / 2, y)}Q${p(x - t / 2 - 2, y - h * .5)} ${p(x - t / 2 - 1, top)}h${(t * .34).toFixed(1)}Q${p(x - t * .1, y - h * .5)} ${p(x - w * .18, y)}Z"/></g>`;
  };
  // n: عدد النوافذ، lit: المضاء منها
  function ksar(n, lit, o = {}) {
    n = Math.max(6, Math.min(n || 40, 110)); lit = Math.round(lit);
    const R = rnd(o.seed || 77), rows = n > 80 ? 8 : n > 45 ? 7 : n > 20 ? 6 : 5, H = [], wins = [];
    const W = 400, base = 226, dy = 19;
    for (let i = 0; i < rows; i++) {
      const half = 34 + i * (150 / rows) + (i === rows - 1 ? 20 : 0), y = base - (rows - 1 - i) * dy;
      let x = 200 - half + R() * 8;
      while (x < 200 + half - 10) {
        const w = 21 + R() * 13, h = 25 + R() * 15 + (i === 0 ? 5 : 0), f = [0, 0, 1, 2, 0, 3, 1, 0, 4][Math.floor(R() * 9)];
        H.push([i, x, y, w, h, f]); x += w - 1.5;
      }
    }
    const slot = H.map((h, k) => k).sort(() => R() - .5); // توزيع النوافذ على البيوت بالتساوي
    const per = H.map(() => 0); for (let k = 0; k < n; k++) per[slot[k % slot.length]]++;
    let out = minaret(200, base - (rows - 1) * dy - 14, 62, 30, 'mn') + minaret(243, base - (rows - 2) * dy - 12, 30, 16, 'mn');
    out += `<path class="mw" d="M198 ${base - (rows - 1) * dy - 52}h4v9h-4z"/>`;
    H.forEach(([i, x, y, w, h, f], k) => {
      const X = x.toFixed(1), Y = (y - h).toFixed(1), c = per[k];
      out += `<g><rect class="f${f}" x="${X}" y="${Y}" width="${w.toFixed(1)}" height="${(h + 24).toFixed(1)}"/><rect class="sh" x="${X}" y="${Y}" width="${(w * .24).toFixed(1)}" height="${(h + 24).toFixed(1)}"/><rect class="rm" x="${X}" y="${Y}" width="${w.toFixed(1)}" height="1.800"/>`;
      const q = Math.min(c, 4), cols = q > 1 ? 2 : 1;
      for (let j = 0; j < c; j++) {
        const cx = x + w * .24 + (w * .76) * ((j % cols) + .5) / cols, cy = y - h + 8.5 + Math.floor(j / cols) * 10;
        out += `<path class="w" data-w="${wins.length}" d="M${(cx - 2.3).toFixed(1)} ${(cy + 5).toFixed(1)}v-4.700a2.300 2.300 0 0 1 4.600 0v4.700z"/>`; wins.push([cx, cy]);
      }
      if (i === rows - 1 && k % 3 === 0) out += `<path class="dr" d="M${(x + w * .5).toFixed(1)} 228v-7a4.500 4.500 0 0 1 9 0v7z"/>`;
      out += '</g>';
    });
    // ترتيب الإضاءة: عشوائي ثابت، فلا تتغير نافذة طفل عند إضافة آخر
    const ord = wins.map((_, i) => i), R2 = rnd(4242); for (let i = ord.length - 1; i > 0; i--) { const j = Math.floor(R2() * (i + 1)); [ord[i], ord[j]] = [ord[j], ord[i]]; }
    const rank = []; ord.forEach((w, r) => rank[w] = r);
    out = out.replace(/class="w" data-w="(\d+)"/g, (_, w) => `class="w${rank[w] < lit ? ' on' : ''}" data-r="${rank[w]}" style="--d:${rank[w]}"`);
    return out;
  }
  const palm = (x, y, s, c = 'pl') => `<g class="${c}" transform="translate(${x} ${y}) scale(${s})"><path class="tk" d="M-2 0q3-20 0-42h4q3 22 1 42z"/><path d="M0-42q-16-12-27 3 14-7 27-3zM0-42q-18-3-23 14 10-11 23-14zM0-42q16-12 27 3-14-7-27-3zM0-42q18-3 23 14-10-11-23-14zM0-42q-6-17-19-15 12 4 19 15zM0-42q6-17 19-15-12 4-19 15z"/></g>`;
  const cloud = (x, y, s, k) => `<path class="cl ${k}" transform="translate(${x} ${y}) scale(${s})" d="M0 14a10 10 0 0 1 4-19 15 15 0 0 1 28-3 11 11 0 0 1 17 9 7 7 0 0 1 1 13z"/>`;
  // المشهد الكامل. p من 0 إلى 1: ارتفاع الشمس
  function scene(o = {}) {
    const p = o.p ?? .6, sy = 150 - p * 92, sx = o.sx ?? 292;
    return `<svg class="scene ${o.cls || ''}" viewBox="0 0 400 ${o.h || 250}" preserveAspectRatio="xMidYMax ${o.fit || 'slice'}" aria-hidden="true">
    <g class="stars">${[[30, 40], [70, 90], [110, 28], [150, 70], [350, 30], [320, 100], [380, 80], [230, 24], [20, 120], [185, 16]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${1 + i % 3 * .4}" style="--d:${i}"/>`).join('')}</g>
    <g class="sun" style="--sy:${sy}px;--sx:${sx}px"><circle class="s1" r="31"/><circle class="s2" r="26"/><clipPath id="sc${++uid}"><circle r="26"/></clipPath><g clip-path="url(#sc${uid})"><circle class="s3" cx="7" cy="-6" r="23"/></g></g>
    ${cloud(40, 62, .9, 'a')}${cloud(330, 42, .7, 'b')}
    <path class="hl" d="M0 196q60-34 130-14t120-8 150 10v80H0z"/>
    ${palm(28, 214, .8)}${palm(52, 220, .6)}${palm(372, 216, .85)}${palm(350, 222, .55)}
    <g class="ks">${ksar(o.n, o.lit, o)}</g>
    <path class="gd" d="M0 226q90-10 200-3t200-2v60H0z"/>${palm(12, 240, 1)}${palm(388, 238, .95)}</svg>`;
  }
  // إعلانات تجريبية مرسومة
  const props = {
    fire: `<g transform="translate(200 330)"><path class="lg" d="M-46 22 40 6l4 9-86 16zM46 22-40 6l-4 9 86 16z"/><path fill="#F25C22" d="M0-62q34 32 28 56-4 20-28 20t-28-20q-3-18 12-30 2 12 8 12 8-12 8-38z"/><path fill="#FFCF3F" d="M2-30q18 18 14 32-3 11-16 11t-16-11q-1-10 8-17 1 7 5 7 5-8 5-22z"/><path fill="#2A2142" d="M-52-92h104q0 48-52 48t-52-48z"/><path fill="#463A66" d="M-58-98H58v9H-58z"/><path stroke="#2A2142" stroke-width="5" fill="none" d="M-70 24 0-150 70 24M0-150v52"/></g>`,
    kite: `<g transform="translate(250 130) rotate(14)"><path fill="#fff" d="M0-62 44 0 0 62-44 0z"/><path fill="#7E1219" d="M0-62 44 0H0z"/><path fill="#FFCF3F" d="M0 62-44 0H0z"/><path fill="none" stroke="#1E1957" stroke-width="2.500" d="M0 62q-40 40-20 80t-60 100"/><path fill="#7E1219" d="M-27 118l-12-8v16zM-27 118l12-8v16z"/></g><g fill="#1E1957"><circle cx="118" cy="306" r="15"/><path d="M100 384q-4-58 18-60t20 60z"/><path d="M130 336q24-4 34 6l-3 7q-12-8-31-3z"/><circle cx="76" cy="334" r="11"/><path d="M62 384q-2-38 14-38t14 38z"/></g>`,
    moon: `<g transform="translate(200 120)"><path fill="#FFCF3F" d="M18-58a60 60 0 1 0 40 84 50 50 0 1 1-40-84z"/><path fill="#FFF4DA" d="m62-40 5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1z"/></g><g><path stroke="#FFF4DA" stroke-width="2" d="M70 0v90M330 0v64"/>${[[70, 90], [330, 64]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path fill="#7E1219" d="M-16 10h32l-5 46h-22z"/><path fill="#FFCF3F" d="M-9 17H9l-3 32H-6z"/><path fill="#FFCF3F" d="M-18 4h36v7h-36zM-8-6H8v10H-8zM-13 55h26v6h-26z"/></g>`).join('')}</g>`,
    tent: `<g transform="translate(200 352)"><path fill="#FFF4DA" d="M-104 34 0-86 104 34z"/><path fill="#EBCB8B" d="M-104 34 0-86-34 34z"/><path fill="#7E1219" d="M-34 34 0-86 34 34z"/><path fill="#5C0B12" d="M-12 34 0-60 12 34z"/><path stroke="#7E1219" stroke-width="4" d="M0-86v-30"/><path fill="#FFCF3F" d="M2-116h34l-9 9 9 9H2z"/></g>`
  };
  const skies = { fire: ['#3B2A78', '#E9714A'], kite: ['#2FB0E6', '#CDEFF9'], moon: ['#171342', '#4A3C93'], tent: ['#1F8F6B', '#BFE9C9'] };
  function poster(k) {
    const [a, b] = skies[k] || skies.kite, id = 'pg' + (++uid), dark = k === 'moon' || k === 'fire';
    return `<svg class="art ${dark ? 'nt' : ''}" viewBox="0 0 400 460" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="460" fill="url(#${id})"/>
    ${k === 'kite' ? '<circle cx="78" cy="84" r="40" fill="#FFCF3F"/>' : ''}<g transform="translate(0 128) scale(1 .98)" opacity="${k === 'tent' ? .95 : 1}">${ksar(34, dark ? 24 : 0, { seed: 31 })}</g>
    <path fill="${dark ? '#201A52' : k === 'tent' ? '#0F5E45' : '#F4D489'}" d="M0 346q110-22 210-6t190-10v130H0z"/>${props[k] || ''}</svg>`;
  }
  return { ksar, scene, poster, palm };
})();
