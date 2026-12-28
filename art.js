// قصر تغردايت: بيوت متراكبة على ربوة، وكل نافذة مضاءة طفل مسجَّل
const Art = (() => {
  let uid = 0;
  const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  // صومعة غرداية: برج مربع يضيق صاعدا، وفي أركانه أربعة رؤوس قائمة (الخلفيان أغمق)
  const minaret = (x, y, h, w, c) => {
    const t = w * .54, top = y - h, k = h / 80, q = a => a.toFixed(1), fw = t * .2, fh = 11 * k;
    const pin = (a, hh, cl) => `<path class="${cl}" d="M${q(a)} ${q(top + 1)}v${q(-hh)}q${q(fw / 2)} ${q(-fw * 1.1)} ${q(fw)} 0v${q(hh)}z"/>`;
    const L = x - t / 2, step = (t - fw) / 3, body = `M${q(x - w / 2)} ${q(y)}Q${q(x - w * .36)} ${q(y - h * .5)} ${q(L)} ${q(top)}H${q(x + t / 2)}Q${q(x + w * .36)} ${q(y - h * .5)} ${q(x + w / 2)} ${q(y)}z`;
    return `<g class="${c}">${[1, 2].map(i => pin(L + step * i, fh * .92, 'mb')).join('')}<path class="mt" d="${body}"/>${pin(L, fh, 'mt')}${pin(L + step * 3, fh, 'mt')}
    <path class="sh" d="M${q(x - w / 2)} ${q(y)}Q${q(x - w * .36)} ${q(y - h * .5)} ${q(L)} ${q(top - fh)}h${q(fw * .8)}V${q(top)}Q${q(x - w * .16)} ${q(y - h * .5)} ${q(x - w * .2)} ${q(y)}z"/>
    ${[.1, .3, .5, .68].map((f, i) => `<rect class="mw" x="${q(x + (i % 2 ? .6 : -1) * k)}" y="${q(top + h * f)}" width="${q((i ? 2 : 3.6) * k)}" height="${q((i ? 3.6 : 4.4) * k)}" rx="${q(k)}"/>`).join('')}</g>`;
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
    let out = minaret(200, base - (rows - 1) * dy - 14, 80, 36, 'mn') + minaret(246, base - (rows - 2) * dy - 12, 30, 17, 'mn');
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
  const palm = (x, y, s, c = 'pl') => `<g class="${c}" transform="translate(${x} ${y}) scale(${s})"><path class="tk" d="M-2.500 0q3-20 .5-42h4q3 22 1 42z"/><path d="M0-42q-16-12-27 3 14-7 27-3zM0-42q-18-3-23 14 10-11 23-14zM0-42q16-12 27 3-14-7-27-3zM0-42q18-3 23 14-10-11-23-14zM0-42q-6-17-19-15 12 4 19 15zM0-42q6-17 19-15-12 4-19 15zM0-42q-4-12 1-21 4 9-1 21zM0-42q-12 3-13 19 6-12 13-19zM0-42q12 3 13 19-6-12-13-19z"/><path class="dt" d="M-6-40q-5 5-3 11 5-3 5-10zM6-40q5 5 3 11-5-3-5-10zM-1.500-39q-1 7 1.500 10 2.500-3 1.500-10z"/></g>`;
  // البئر (تيرست): عمودان من طين، وخشبتان بينهما البكرة، ودلو من جلد يصب في الحوض
  const well = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="wd" d="M-15-45h31v3h-31zM-15-31h31v3h-31z"/>
    <path class="f0" d="M-22 0q3-26 5-50 4-5 8 0 2 26 3 50zM8 0q0-26 2-50 4-5 8 0 3 24 6 50z"/><path class="sh" d="M-22 0q3-26 5-50 1-2 3-2.500-2 27-3 52.500zM8 0q0-26 2-50 1-2 3-2.500-2 27-2 52.500z"/>
    <circle class="wd" cy="-37" r="7"/><circle class="wd2" cy="-37" r="4.600"/><circle class="wd" cy="-37" r="1.500"/><path class="rp" d="M7-37V-24M-7-37-46-26"/>
    <path class="lh" d="M2-25q6-3 10 0 3 9-1 13 5 5 13 7l-2 4q-12-2-16-9-7-5-4-15z"/><path class="wt" d="M22-3.500q6 1 7 9h-4q0-5-4-6z"/>
    <path class="f0" d="M-26 0H46l5 13H-28z"/><path class="wt" d="M12 2.500h31l2.500 7H12z"/><path class="wl2" d="M16 5.500h9M31 7.500h9"/><path class="st" d="M-20 4h6v4h-6zM-10 3h7v4h-7zM1 5h7v4H1z"/></g>`;
  // تيسنباض: سقف واطئ مبيض على صف أعمدة، يدخل السيل من بينها فتقتسمه خمس سواق
  const tis = (x, y, s) => { const R = rnd(9); return `<g transform="translate(${x} ${y}) scale(${s})"><path class="op" d="M-58-17H58V0H-58z"/><path class="wt" d="M-58-4H58V1H-58z"/>
    ${Array.from({ length: 12 }, (_, i) => { const a = -60 + i * 10.500, w = 3.400 + R() * 1.600, l = R() * 1.400; return `<path class="wh" d="M${a.toFixed(1)}-18h${(w + 1).toFixed(1)}q-1.200 9 ${l.toFixed(1)} 19h${(-w - .6).toFixed(1)}q.8-10-${(l + .4).toFixed(1)}-19z"/>`; }).join('')}
    <path class="wh" d="M-64-17q-2-9 3-13 14-3 30-1.500t32-.8 32 .6 28 1q5 5 3 13.700z"/><path class="sh" d="M-64-17q-.5-3 0-5H64.500q.5 2-.5 5z"/></g>`; };
  // المنسج: زربية نصف منسوجة على نول قائم
  const loom = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="wp" d="M-15-46V-30M-12-46V-30M-9-46V-30M-6-46V-30M-3-46V-30M0-46V-30M3-46V-30M6-46V-30M9-46V-30M12-46V-30M15-46V-30"/>
    <path fill="#8E1620" d="M-17-31H17V-5H-17z"/><path fill="#FFCF3F" d="M-17-28.500H17v1.600H-17zM-17-9H17v1.600H-17z"/><path fill="#FFF4DA" d="m-10-25 5.500 7-5.500 7-5.500-7zM10-25l5.500 7-5.500 7-5.500-7z"/><path fill="#1E1957" d="m-10-21.500 2.800 3.500-2.800 3.500-2.800-3.500zM10-21.500l2.800 3.500-2.800 3.500-2.800-3.500z"/><path fill="#FFCF3F" d="m0-23 3 5-3 5-3-5z"/><path stroke="#FFF4DA" stroke-width="1.200" d="M-15-5v3M-11-5v3M-7-5v3M-3-5v3M1-5v3M5-5v3M9-5v3M13-5v3"/>
    <path class="wd" d="M-22-52h4V2h-4zM18-52h4V2h-4zM-25-48.500h50v3.500h-50zM-24-3.500h48V-.5h-48z"/></g>`;
  const cloud = (x, y, s, k) => `<path class="cl ${k}" transform="translate(${x} ${y}) scale(${s})" d="M0 14a10 10 0 0 1 4-19 15 15 0 0 1 28-3 11 11 0 0 1 17 9 7 7 0 0 1 1 13z"/>`;
  // المشهد الكامل. p من 0 إلى 1: ارتفاع الشمس. يظهر كله مهما كان شكل الإطار، والأرض ممتدة خارج حدوده
  function scene(o = {}) {
    const p = o.p ?? .6, sy = 132 - p * 86, sx = o.sx ?? 304, top = o.top ?? 26, bot = o.bot ?? 292;
    const saqya = [[176, 'q-10 24-46 42t-60 62'], [202, 'q-6 28-26 46t-26 58'], [228, 'q0 30 0 104'], [254, 'q6 28 26 46t26 58'], [280, 'q8 24 40 42t60 62']];
    return `<svg class="scene ${o.cls || ''}" viewBox="46 ${top} 308 ${bot - top}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <g class="stars">${[[30, 40], [70, 90], [110, 28], [150, 70], [350, 30], [320, 100], [380, 80], [230, 24], [20, 120], [185, 16], [90, -20], [290, -34], [170, -50]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${1 + i % 3 * .4}" style="--d:${i}"/>`).join('')}</g>
    <g class="sun" style="--sy:${sy}px;--sx:${sx}px"><circle class="s1" r="31"/><circle class="s2" r="26"/><clipPath id="sc${++uid}"><circle r="26"/></clipPath><g clip-path="url(#sc${uid})"><circle class="s3" cx="7" cy="-6" r="23"/></g></g>
    ${cloud(52, 58, .9, 'a')}${cloud(330, 32, .7, 'b')}
    <path class="hl" d="M-400 200q200-40 400-14 60-24 130-8t120-6 150 10q200-24 400 10v80H-400z"/>
    ${[[-150, 208, .8], [-96, 212, .6], [-40, 208, .75], [4, 212, .6], [440, 210, .75], [500, 212, .6], [560, 208, .8]].map(a => palm(...a)).join('')}${palm(38, 210, .62)}${palm(58, 214, .5)}${palm(364, 212, .66)}${palm(344, 215, .48)}
    <g class="ks" transform="translate(40 31.200) scale(.8)">${ksar(o.n, o.lit, o)}</g>
    <path class="gd" d="M-400 212q300-8 600-2t600-2v300H-400z"/>
    <path class="wt" d="M800 214q-300 6-430 6-90 1-130 16h-24q30-22 154-23 150-2 430-6z"/>
    <path class="gn" d="M-400 268q340-12 540-14l180 0q180 2 480 14v240H-400z"/>
    ${palm(146, 254, .66)}
    <g class="sq">${saqya.map(([x, d]) => `<path class="sb" d="M${x} 251${d}"/><path class="sw" d="M${x} 250${d}"/><path class="sl" d="M${x} 251${d}"/>`).join('')}</g>
    ${tis(228, 252, .92)}${well(88, 264, 1.12)}${loom(323, 272, .92)}
    ${palm(50, 312, .8)}${palm(164, 306, .6)}${palm(254, 308, .62)}${palm(362, 312, .82)}${palm(-30, 296, 1.1)}${palm(430, 298, 1.1)}${palm(-110, 300, 1)}${palm(510, 300, 1)}</svg>`;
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
