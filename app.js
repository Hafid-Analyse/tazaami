{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const P = { rep: 'M4 20h16M7 16v-5M12 16V5M17 16V9', pen: 'M4 20l1-4.500L16 4.500a2 2 0 0 1 3 0l.5.5a2 2 0 0 1 0 3L8.500 19z', key: 'M14.500 14a5 5 0 1 0-4.700-3.300L4 16.500V20h3.500l.5-2h2l.5-2.500 1.200-1.800a5 5 0 0 0 2.800.3zM16 8.500h.01', wa: 'M4 20l1.300-4A8 8 0 1 1 8.500 19zM9 9.500c0 3 2.500 5.500 5.500 5.500l1-1.800-2-1-1 .8a5 5 0 0 1-1.800-1.800l.8-1-1-2z', home: 'M3 11.500 12 4l9 7.500M5.500 10v10h13V10M10 20v-5a2 2 0 0 1 4 0v5', cal: 'M4 6h16v14H4zM4 10.500h16M8 3v5M16 3v5', fam: 'M12 3 4 9v11h16V9zM9 20v-4a3 3 0 0 1 6 0v4M12 9.500h.01', bin: 'M5 7h14M10 4h4M7 7l1 13h8l1-13M10.500 11v5M13.500 11v5', users: 'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2.500 20a6.500 6.500 0 0 1 13 0M16 4.300a3.500 3.500 0 0 1 0 6.500M18 14.500a6.500 6.500 0 0 1 3.500 5.500', set: 'M4 7h9M18 7h2M4 17h2M11 17h9M15.500 9.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM8.500 19.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z', plus: 'M12 5v14M5 12h14', ok: 'm5 12.500 4.500 4.500L19 7.500', x: 'M6 6l12 12M18 6 6 18', back: 'm9 5 7 7-7 7', go: 'm15 5-7 7 7 7', tel: 'M5 4h4l1.500 5-2.500 1.500a11 11 0 0 0 5.500 5.500L15 13.500l5 1.500v4a1.500 1.500 0 0 1-1.500 1.500A15 15 0 0 1 3.500 5.500 1.500 1.500 0 0 1 5 4z', find: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4', link: 'M10 14a4 4 0 0 0 6 .5l3-3a4 4 0 0 0-5.700-5.700l-1.300 1.300M14 10a4 4 0 0 0-6-.5l-3 3a4 4 0 0 0 5.700 5.700l1.300-1.300', img: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.500 9.500h.01', sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.400 1.400M17.600 17.600 19 19M19 5l-1.400 1.400M6.400 17.600 5 19', moon: 'M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z', eye: 'M2 12s3.500-7 10-7 10 7 10 7-3.500 7-10 7-10-7-10-7zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', down: 'M12 4v11M7 10.500l5 5 5-5M5 20h14', dots: 'M12 5.500h.01M12 12h.01M12 18.500h.01', shr: 'M12 15V4M8 7.500 12 3.500l4 4M7 11H5v9h14v-9h-2', out: 'M14 4h5v16h-5M10 8l-4 4 4 4M6 12h9', note: 'M12 8v5M12 16.500h.01M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', walk: 'M13 5.500a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3zM9 21l2.500-6-2.500-2.500L10.500 8l3 2.500 3 .5M11.500 15l3 2 .5 4M8 12l2.500-4' };
const I = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[k]}"/></svg>`;
const logo = `<svg class="logo" viewBox="55 180 520 280" role="img" aria-label="تزعمي"><path fill-rule="evenodd" d="${LOGO}"/></svg>`;
const buzz = n => { try { navigator.vibrate && navigator.vibrate(n || 8); } catch { } };

/* ---------- أدوات الحركة ---------- */
let tT; const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('on'), 2200); };
// الأسماء بالعربية فقط (n)، والأجوبة المكتوبة بلا حروف لاتينية (t). التنبيه يظهر أثناء الكتابة
const AR = { n: /^[\u0621-\u065F\u0670-\u06D3\s().'’"«»-]*$/, t: /^[^A-Za-z\u00C0-\u024F]*$/ }, arBad = i => !AR[i.dataset.ar].test(i.value.trim());
const arHint = i => { const o = i.nextElementSibling, on = arBad(i); i.classList.toggle('bad', on); if (on && !o?.matches('.arh')) { i.insertAdjacentHTML('afterend', `<small class="arh">${i.dataset.ar === 'n' && /\d|[٠-٩]/.test(i.value) ? 'الاسم بالحروف العربية فقط، دون أرقام' : 'اكتب بالعربية من فضلك'}</small>`); buzz([20, 30, 20]); } else if (!on && o?.matches('.arh')) o.remove(); };
document.addEventListener('input', e => e.target.dataset?.ar && arHint(e.target));
// رقم الهاتف (data-tel): عشرة أرقام تبدأ بـ 05 أو 06 أو 07، والتنبيه يظهر أثناء الكتابة
const telOK = t => /^0[567]\d{8}$/.test(t);
const telHint = (i, end) => {
  const v = digits(i.value), o = i.nextElementSibling, n = 10 - v.length; if (i.value !== v) i.value = v;
  const [k, m] = !v ? ['', ''] : telOK(v) ? ['ok', 'الرقم مكتمل'] : !/^0([567]|$)/.test(v) ? ['no', 'رقم الهاتف يبدأ بـ 05 أو 06 أو 07'] : n < 0 ? ['no', `كتبت ${v.length} رقمًا، والصحيح 10 أرقام`] : [end ? 'no' : '', n === 1 ? 'بقي رقم واحد' : n === 2 ? 'بقي رقمان' : `بقيت ${n} أرقام`];
  const was = o?.matches('.tlh') ? o.dataset.k : ''; i.classList.toggle('bad', k === 'no'); i.classList.toggle('good', k === 'ok'); if (k !== was && k) buzz(k === 'no' ? [20, 30, 20] : 10);
  if (!m) return o?.matches('.tlh') && o.remove(); const h = o?.matches('.tlh') ? o : (i.insertAdjacentHTML('afterend', '<small class="tlh" role="status"></small>'), i.nextElementSibling); h.dataset.k = k; h.innerHTML = (k === 'ok' ? I('ok') : '') + m;
};
document.addEventListener('input', e => e.target.dataset && 'tel' in e.target.dataset && telHint(e.target));
document.addEventListener('focusout', e => e.target.dataset && 'tel' in e.target.dataset && e.target.isConnected && telHint(e.target, true));
const arShort = i => i.dataset.ar === 'n' && i.value.trim() && i.value.replace(/[^\u0621-\u064A\u0671-\u06D3]/g, '').length < 2;
const arStop = box => { const i = $$('[data-ar],[data-tel]', box).find(x => x.offsetParent && ('tel' in x.dataset ? digits(x.value) && !telOK(digits(x.value)) : arBad(x) || arShort(x))); if (!i) return false; if ('tel' in i.dataset) telHint(i, true); else if (arBad(i)) arHint(i); else toast('الاسم قصير، اكتبه كاملًا'); i.focus({ preventScroll: true }); i.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); buzz([30, 40, 30]); return true; };
const roll = (el, to) => { if (!el) return; const a = +el.dataset.v || 0; el.dataset.v = to; if (calm || a === to) { el.textContent = to; return; } const t0 = performance.now(), f = t => { const k = Math.min(1, (t - t0) / 600); el.textContent = Math.round(a + (to - a) * (1 - (1 - k) ** 3)); if (k < 1 && +el.dataset.v === to) requestAnimationFrame(f); }; requestAnimationFrame(f); };
const morph = (from, fn, to) => { if (!document.startViewTransition || calm || !from) return fn(); from.style.viewTransitionName = 'poster'; const t = document.startViewTransition(() => { from.style.viewTransitionName = ''; fn(); const e = to(); if (e) e.style.viewTransitionName = 'poster'; }); t.finished.finally(() => { const e = to(); if (e) e.style.viewTransitionName = ''; }); };
// الطبقات المفتوحة، وزر الرجوع في الهاتف يغلق آخرها
const layers = []; let popping = false, skip = 0, unw = null;
const unwind = n => { layers.splice(-n); skip++; history.go(-n); return new Promise(r => { const f = () => { unw = null; r(); }; unw = f; setTimeout(f, 400); }); }; // إغلاق عدة طبقات دفعة واحدة
const pushL = c => { layers.push(c); history.pushState({ l: layers.length }, ''); };
const popL = c => { const i = layers.indexOf(c); if (i < 0) return false; layers.splice(i, 1); if (!popping) { skip++; history.back(); } return true; };
addEventListener('popstate', () => { if (skip) { skip--; return unw && unw(); } if (!layers.length) return; popping = true; try { layers.at(-1)(); } finally { popping = false; } });
addEventListener('keydown', e => { if (e.key === 'Escape' && layers.length) layers.at(-1)(); });

// ورقة تُسحب بالإصبع وتُغلق بالسحب إلى الأسفل
function sheet(html) {
  const v = document.createElement('div'), s = document.createElement('div'); v.className = 'veil'; s.className = 'sheet'; s.setAttribute('role', 'dialog'); s.innerHTML = `<div class="grab"></div><div class="sb">${html}</div>`;
  app.append(v, s); s.offsetHeight; v.classList.add('on'); s.classList.add('on'); buzz(5);
  const close = () => { if (!popL(close)) return; s.classList.remove('dr', 'on'); s.style.transform = ''; v.style.opacity = ''; v.classList.remove('on'); setTimeout(() => { v.remove(); s.remove(); }, calm ? 0 : 420); };
  pushL(close); v.onclick = close;
  const sb = $('.sb', s); let y0 = null, y = 0, t0, last, vel = 0;
  const mv = yy => { y = yy - y0; y = y < 0 ? -Math.sqrt(-y) * 2 : y; const n = performance.now(); vel = (yy - last) / Math.max(1, n - t0); last = yy; t0 = n; s.classList.add('dr'); s.style.transform = `translateY(${y}px)`; v.style.opacity = 1 - y / s.offsetHeight; };
  const end = () => { if (y0 === null) return; y0 = null; s.classList.remove('dr'); if (y > s.offsetHeight * .3 || vel > .55) close(); else { s.style.transform = ''; v.style.opacity = ''; } y = 0; };
  const g = $('.grab', s); g.onpointerdown = e => { g.setPointerCapture(e.pointerId); y0 = last = e.clientY; t0 = performance.now(); }; g.onpointermove = e => y0 !== null && mv(e.clientY); g.onpointerup = g.onpointercancel = end;
  let ty; sb.addEventListener('touchstart', e => { ty = e.touches[0].clientY; vel = 0; }, { passive: true });
  sb.addEventListener('touchmove', e => { const c = e.touches[0].clientY; if (y0 === null && sb.scrollTop <= 0 && c - ty > 8 && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) { y0 = last = c; t0 = performance.now(); } if (y0 !== null) { e.preventDefault(); mv(c); } }, { passive: false });
  sb.addEventListener('touchend', end);
  return { el: s, close, $: q => $(q, s), $$: q => $$(q, s) };
}
// الرجوع بالسحب من حافة الشاشة
function edgeBack(L, close) {
  let x0 = null, dx = 0, t0;
  L.addEventListener('pointerdown', e => { const r = L.getBoundingClientRect(); if (r.right - e.clientX < 26) { x0 = e.clientX; t0 = performance.now(); } });
  L.addEventListener('pointermove', e => { if (x0 === null) return; dx = Math.max(0, x0 - e.clientX); L.style.transform = `translateX(${-dx}px)`; });
  const up = () => { if (x0 === null) return; x0 = null; L.style.transition = 'transform .32s cubic-bezier(.22,.9,.24,1)'; if (dx > 90 || dx / (performance.now() - t0) > .5) { L.style.transform = 'translateX(-105%)'; setTimeout(() => close(true), calm ? 0 : 280); } else L.style.transform = ''; setTimeout(() => L.style.transition = '', 330); dx = 0; };
  L.addEventListener('pointerup', up); L.addEventListener('pointercancel', up);
}
const seg = (b, cb) => { const s = b.parentNode, k = [...s.children].indexOf(b); s.style.setProperty('--k', k); [...s.children].forEach(x => x.setAttribute('aria-pressed', x === b)); buzz(5); cb && cb(k); };
const press = (b, all) => { all.forEach(x => x.setAttribute('aria-pressed', x === b)); buzz(5); };

/* ---------- المظهر ---------- */
let mode = 'auto'; try { mode = localStorage.tzMode || 'auto'; } catch { }
const dk = matchMedia('(prefers-color-scheme:dark)');
const paint = () => { document.documentElement.dataset.theme = mode === 'auto' ? (dk.matches ? 'dark' : 'light') : mode; }; dk.onchange = paint; paint();
const setMode = m => { mode = m; try { localStorage.tzMode = m; } catch { } paint(); };
const themeBtn = () => { const d = document.documentElement.dataset.theme === 'dark'; return `<button class="ib tap" data-theme-btn aria-label="${d ? 'الوضع النهاري' : 'الوضع الليلي'}">${I(d ? 'sun' : 'moon')}</button>`; };

/* ---------- البيانات ---------- */
const S = { me: null, today: '', programs: [], texts: [], users: null }, CO = ['#FBE3A8', '#BFE4F0', '#F6CF74', '#CFEBD9', '#F7C9B5', '#D9D3F5'];
const can = k => !!S.me && (S.me.admin || S.me.perms.includes(k)), T = id => S.texts.find(t => t.id === id)?.v || '', prg = id => S.programs.find(p => p.id === id);
const PERM = [['programs', 'إنشاء البرامج وفتح التسجيل'], ['attendance', 'تسجيل الحضور والإضافة بعين المكان'], ['money', 'استلام المبالغ'], ['reports', 'رؤية التقارير والمعفيين']];
const norm = t => String(t || '').replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى|ئ/g, 'ي').replace(/ؤ/g, 'و').replace(/\s+/g, '').toLowerCase();
const digits = t => String(t || '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g, '').replace(/^(00213|213)0?/, '0').replace(/^(?=[567]\d{8}$)/, '0');
const tel = t => t ? t.replace(/^(\d{4})(\d\d)(\d\d)(\d\d)$/, '$1 $2 $3 $4') : '', hue = id => CO[(+String(id).replace(/\D/g, '') || 0) % 6];
const fmt = (d, o) => new Date(d + (d.length > 10 ? '' : 'T00:00')).toLocaleDateString('ar-DZ-u-nu-latn', o);
const dayOf = p => !p.day ? 'بلا تاريخ' : p.day === S.today ? 'اليوم' : fmt(p.day, { weekday: 'long', day: 'numeric', month: 'long', ...(p.day.slice(0, 4) !== (S.today || p.day).slice(0, 4) && { year: 'numeric' }) });
const when = t => fmt(t, { weekday: 'long', day: 'numeric', month: 'long' }) + ' ' + t.slice(11, 16);
const yrs = n => n == null ? 'العمر غير مسجّل' : n > 10 || n < 3 ? n + ' سنة' : n + ' سنوات', who = n => n === 1 ? 'طفل واحد سجّله قريب' : n === 2 ? 'طفلان سجّلهما قريب' : n > 10 ? n + ' طفلًا سجّلهم قريب' : n + ' أطفال سجّلهم قريب';
const ages = p => p.a != null && p.b != null ? `من ${p.a} إلى ${p.b} سنة` : p.a != null ? `من ${p.a} سنوات فما فوق` : p.b != null ? `إلى ${p.b} سنة` : '';
const left = p => Math.max(0, p.cap - p.n), wins = p => p.cap || Math.max(p.n, 40);
const ROOT = new URL('.', document.baseURI).href, HOME = ROOT + 'form/', urlOf = p => ROOT + 'form/?p=' + p.id;
const copyText = async (t, m) => { try { await navigator.clipboard.writeText(t); toast(m); } catch { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); toast(ok ? m : 'انسخ الرابط يدويًا'); } };
const copy = p => copyText(urlOf(p), 'نُسخ رابط ' + p.name);
const oops = e => { if (!e.auth) { toast(e.message); buzz([30, 40, 30]); } };
const busy = async (b, f) => { if (b.disabled) return; b.disabled = true; b.classList.add('wait'); try { return await f(); } catch (e) { oops(e); } finally { b.disabled = false; b.classList.remove('wait'); } };

// صور الإعلانات: تُحمَّل مرة وتبقى في الهاتف
const posters = new Map, posterBox = 'caches' in window ? caches.open('tz-posters').catch(() => null) : null;
async function loadPoster(p) {
  const k = p.id + '/' + p.img; if (posters.has(k)) return; posters.set(k, ''); let v;
  try { const c = await posterBox, u = '/_poster/' + k, h = c && await c.match(u); v = h ? await h.text() : (await API.poster(p.id)).image; if (c && !h && v) c.put(u, new Response(v)); } catch { posters.delete(k); return; }
  if (!v) return; posters.set(k, v); $$(`img[data-ps="${k}"]`).forEach(i => { i.onload = () => i.classList.add('in-p'); i.src = v; });
  if (S.me && can('programs') && !p.thumb) shrink(v).then(async x => { await API.org('poster_set', { id: p.id, v: p.img, ...x }); }).catch(() => { }); // إعلان قديم ثقيل: يُخفَّف مرة واحدة
}
// تظهر نسخة مصغّرة فورًا، ثم الصورة الكاملة
const pic = p => { if (!p.img) return Art.poster(p.art); if (p.img.length) return `<img alt="" src="${p.img}">`; const k = p.id + '/' + p.img, v = posters.get(k); if (!v) loadPoster(p); return `<img alt="" data-ps="${k}" ${v ? `class="in-p" src="${v}"` : `src="${p.thumb || 'data:image/gif;base64,R0lGODlhAQABAAAAACw='}"`}>`; };

/* ---------- التثبيت على الهاتف ---------- */
const installed = () => matchMedia('(display-mode:standalone)').matches || navigator.standalone === true, apple = /iphone|ipad|ipod/i.test(navigator.userAgent) || /mac/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1;
const setupCard = () => installed() || API.get('tzNoSetup') ? '' : `<div class="card setup"><img src="img/icon-192.png" alt=""><span class="grow"><h3>ثبّت التطبيق</h3><small>يفتح من شاشة هاتفك مباشرة</small></span><button class="btn sm" data-setup>ثبّته</button><button class="ib fl tap" data-nosetup aria-label="إخفاء">${I('x')}</button></div>`;
async function setup() {
  if (window.tzPrompt) { const e = window.tzPrompt; window.tzPrompt = null; e.prompt(); return; }
  sheet(`<h2>ثبّت تزعمي على هاتفك</h2>` + (apple ? `<p>من متصفح Safari:</p><ol class="how"><li>اضغط زر المشاركة ${I('shr')}</li><li>اختر «إضافة إلى الشاشة الرئيسية»</li><li>اضغط «إضافة»، ثم افتحه من شاشتك وادخل باسمك ورمزك</li></ol>` : `<p>من متصفح Chrome:</p><ol class="how"><li>اضغط النقاط الثلاث ${I('dots')} في أعلى المتصفح</li><li>اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»</li><li>اضغط «تثبيت»</li></ol>`));
}
addEventListener('appinstalled', () => { window.tzPrompt = null; API.set('tzNoSetup', 1); if (S.me && !layers.length) render(); toast('ثُبّت التطبيق، تجده في شاشة هاتفك'); });

/* ---------- الصفحات ---------- */
const greet = () => { const h = new Date().getHours(); return h < 12 && h > 3 ? 'صباح الخير' : 'مساء الخير'; };
const star = () => { const a = S.programs; return a.find(p => p.day === S.today) || a.find(p => p.open) || a.filter(p => !p.old && p.day).at(-1) || a.find(p => !p.old) || a[0]; };
const put = (id, h) => { const e = $(id); if (e.dataset.h === h) return false; const y = e.scrollTop; e.innerHTML = h; e.dataset.h = h; e.scrollTop = y; return true; };
let shown = false;
function home() {
  const p = star(), top = `<div class="row">${logo}<span class="grow"></span>${themeBtn()}</div><h1>${greet()}</h1>`, mk = can('programs') ? `<button class="act a tap" data-new>${I('plus')}<span>أنشئ برنامجًا جديدًا</span></button>` : '';
  const foot = `<div><img class="maktab" src="img/maktab.jpg" alt="مكتب قصر تغردايت بالعاصمة"></div>`;
  if (!p) { put('#p0', `<div class="hero"><div class="hero-t">${top}<p>القصر ينتظر أول برنامج</p></div>${Art.scene({ n: 40, lit: 0, p: .2, bot: 318 })}</div><div class="lift">${mk ? `<div class="acts one">${mk}</div>` : '<div class="card"><h3>لا برامج بعد</h3></div>'}${foot}</div>`); return; }
  const td = [], t = (ic, a, b, go) => td.push(`<button class="todo" ${go}><i>${I(ic)}</i><span class="grow">${esc(a)}<br><small>${esc(b)}</small></span>${I('go')}</button>`);
  S.programs.filter(x => !x.old).forEach(x => {
    const go = `data-open="${x.id}"`;
    if (x.miss) t('tel', who(x.miss) + '، ورقم الأب ناقص', x.name, go);
    if (x.cap && x.n >= x.cap && x.open) t('note', 'اكتملت الأماكن والتسجيل ما زال مفتوحًا', x.name, go);
    if (x.unc && msgOK()) t('wa', `${fams(x.unc)} لم تصلها رسالة التأكيد`, x.name, `data-cf="${x.id}"`);
    if (x.wait) t('users', x.wait + ' في قائمة الانتظار', x.name, go);
    if (x.soon) t('cal', `${x.name} لم يُفتح بعد`, 'يُفتح تلقائيًا ' + when(x.opens), go);
    else if (!x.day) t('cal', `${x.name} بلا تاريخ`, 'أضف التاريخ والمكان', go);
  });
  (S.users || []).filter(u => u.active && !u.ready).forEach(u => t('key', `${u.name} لم يختر رمزه بعد`, 'أرسل إليه رابط الدخول', `data-user="${u.id}"`));
  const nw = p.n > 2 && p.n < 11 ? 'نوافذ أضاءت' : 'نافذة أضاءت', money = p.cash != null;
  const ch = put('#p0', `<div class="hero"><div class="hero-t">${top}<p><b class="num" data-r="reg">0</b>${nw} في ${esc(p.name)}${p.cap ? `، بقيت ${left(p)}` : ''}</p></div>${Art.scene({ n: wins(p), lit: Math.min(p.n, wins(p)) / wins(p) * Math.min(110, Math.max(6, wins(p))), p: p.cap ? Math.min(1, p.n / p.cap) : .62, cls: shown ? '' : 'off', bot: 318 })}</div>
  <div class="lift"><div class="acts ${mk ? '' : 'no-a'}">${mk}<button class="act b tap" data-open="${p.id}">${can('attendance') ? 'سجّل الحضور' : 'افتح القائمة'}</button><button class="act c tap" data-link="${p.id}">رابط البرنامج</button></div>${can('programs') ? `<div class="card row ${S.paused ? 'stop' : ''}"><div class="grow"><h3>${S.paused ? 'كل التسجيلات موقوفة' : 'التسجيلات تعمل'}</h3><small>${S.paused ? 'الولي يجد: ' + esc(T('no_program')) : (n => n ? `${n === 1 ? 'برنامج واحد مفتوح' : n === 2 ? 'برنامجان مفتوحان' : n + ' برامج مفتوحة'} للأولياء` : 'لا برنامج مفتوح الآن')(S.programs.filter(x => x.open).length)}</small></div><button class="sw" role="switch" data-pause aria-label="تشغيل التسجيلات كلها" aria-checked="${!S.paused}"></button></div>` : ''}${setupCard()}
  <div class="card fig ${money ? '' : 'f2'}"><div><b class="num" data-r="reg2">0</b><small>مسجّل</small></div><div><b class="num" data-r="here">0</b><small>حاضر</small></div>${money ? '<div><b class="num" data-r="cash">0</b><small>دج مستلمة</small></div>' : ''}</div>
  <div class="card"><h2>يحتاج نظرك</h2>${td.join('') || `<div class="todo"><i class="g">${I('ok')}</i><span class="grow">كل شيء على ما يرام</span></div>`}</div>${foot}</div>`);
  const r = (k, v) => roll($(`#p0 [data-r=${k}]`), v); r('reg', p.n); r('reg2', p.n); r('here', p.here); r('cash', p.cash || 0); return ch;
}
const badge = p => p.open ? '<span class="st o">التسجيل مفتوح</span>' : p.soon ? '<span class="st w">يُفتح قريبًا</span>' : '<span class="st c">مغلق</span>';
const pcard = p => `<button class="prg tap ${p.old ? 'old' : ''}" data-open="${p.id}">${pic(p)}<span class="cap"><span class="grow"><h3>${esc(p.name)}</h3><small>${esc(dayOf(p))}</small></span>${p.old ? `<small class="num">${p.n} مسجّل</small>` : badge(p) + `<span class="ring num" style="--v:${p.cap ? p.n / p.cap * 100 : p.n ? 100 : 0}">${p.n}</span>`}</span></button>`;
function list() {
  const a = S.programs.filter(p => !p.old), b = S.programs.filter(p => p.old);
  put('#p1', `<div class="head"><h1 class="grow">البرامج</h1>${can('programs') ? `<button class="btn sun sm" data-new>${I('plus')}برنامج جديد</button>` : ''}</div><div class="plist">${a.map(pcard).join('') || '<div class="card"><h3>لا برامج قادمة</h3><small>أنشئ برنامجًا جديدًا ليظهر هنا</small></div>'}${b.length ? '<h2>انتهت</h2>' + b.map(pcard).join('') : ''}</div>`);
}
const roleOf = u => u.admin ? 'كل الصلاحيات' : !u.active ? 'موقوف' : !u.ready ? 'لم يدخل بعد' : PERM.filter(([k]) => u.perms.includes(k)).map(([, t]) => t.split(' ').slice(0, 2).join(' ')).join('، ') || 'بلا صلاحيات';
const people = () => prefs();
const usersCard = () => !S.users ? '' : `<div class="card"><h2>المستخدمون</h2>${S.users.map(u => `<button class="opt ${u.active ? '' : 'dim'}" data-user="${u.id}"><span class="av" style="--c:${hue(u.id)}">${esc(u.name.replace(/^ال/, '')[0])}</span><span class="grow"><h3>${esc(u.name)}</h3><small>${esc(roleOf(u))}</small></span>${u.id === S.me.id ? '<span class="st o">أنت</span>' : I('go')}</button>`).join('')}<button class="btn sun" data-adduser style="margin-top:10px">${I('plus')}أضف مستخدمًا</button><p class="nota" style="margin-top:10px">تكتب اسمه وتختار صلاحياته، ثم ترسل إليه رابطًا يعمل مرة واحدة. هو يختار رمزه بنفسه، ولا يراه أحد غيره.</p></div>`;
function prefs() {
  put('#p3', `<div class="head"><h1 class="grow">الإعدادات</h1></div><div class="plist"><div class="card gap"><h2>المظهر</h2><div class="seg" style="--n:3;--k:${['light', 'dark', 'auto'].indexOf(mode)}">${[['light', 'نهار'], ['dark', 'ليل'], ['auto', 'تلقائي']].map(([k, t]) => `<button data-mode="${k}" aria-pressed="${mode === k}">${t}</button>`).join('')}</div></div>
  <div class="card"><h2>${esc(S.me.name)}</h2><button class="opt" data-code><span class="grow">غيّر رمزي</span>${I('go')}</button></div>${usersCard()}
  ${S.me.admin ? `<div class="card"><h2>نصوص الفورم والرسائل</h2>${S.texts.map(t => `<button class="opt" data-tx="${esc(t.id)}"><span class="grow"><small>${esc(t.hint)}</small><br>${esc(t.v)}</span>${I('go')}</button>`).join('')}</div>` : ''}<div class="card"><h2>الرابط الدائم للأولياء</h2><p>رابط واحد لكل البرامج: يعرض البرنامج المفتوح، وإن لم يوجد يقول ذلك.</p><p class="ltr" style="word-break:break-all;margin:8px 0">${esc(HOME.replace(/^https?:\/\//, ''))}</p><button class="btn ln" data-perma>${I('link')}انسخ الرابط الدائم</button></div>${can('programs') && S.bank?.length ? `<div class="card"><h2>بنك الأسئلة</h2>${S.bank.map(q => `<div class="opt"><span class="grow">${esc(q.text)}<br><small>عن ${q.about}</small></span><button class="lnk" data-bankoff="${q.id}">أخفِه</button></div>`).join('')}</div>` : ''}${installed() ? '' : `<button class="btn ln" data-setup>${I('down')}ثبّت التطبيق على الهاتف</button>`}<button class="btn ln" data-out>${I('out')}خروج</button></div>`);
}
const render = () => { home(); list(); reports(); prefs(); famPane(); };
const setProgram = p => { const i = S.programs.findIndex(x => x.id === p.id); if (i < 0) S.programs.unshift(p); else Object.assign(S.programs[i], p); return prg(p.id); };
let last = 0;
async function refresh() { const j = await API.org('boot'); last = Date.now(); Object.assign(S, j); API.set('tzBoot', JSON.stringify(j)); tabs(); if (!layers.length) render(); }
// التحديث التلقائي: عند ظهور نسخة جديدة يعيد التطبيق تحميل نفسه، إلا إن كان المستخدم وسط عمل
const VER = '13'; let newer = '';
const update = () => { if (!newer || layers.length || document.querySelector('.sheet') || document.activeElement?.matches('input,textarea,select')) return; try { if (sessionStorage.tzVer === newer) return; sessionStorage.tzVer = newer; } catch { return; } location.reload(); };
const check = () => fetch('version.txt?' + Date.now(), { cache: 'no-store' }).then(r => r.ok ? r.text() : '').then(v => { v = v.trim(); if (/^\d+$/.test(v) && v !== VER) { newer = v; update(); } }).catch(() => { });
check(); setInterval(() => { if (!document.hidden) newer ? update() : check(); }, 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.me && API.has() && Date.now() - last > 20000) refresh().catch(() => { }); });

/* ---------- شريط التبويب يتبع الإصبع ---------- */
const TB = [['الرئيسية', 'home'], ['البرامج', 'cal'], ['الأسر', 'fam'], ['التقارير', 'rep'], ['الإعدادات', 'set']], pager = $('#pager'); let cur = 0, tabKey = '';
function tabs() {
  const key = S.me.admin + '/' + repOK(); if (key === tabKey) return; tabKey = key; const show = TB.map((_, i) => i).filter(i => i < 2 || i > 3 || (i === 3 ? repOK() : S.me.admin));
  $('#p2').hidden = !repOK(); $('#p4').hidden = !S.me.admin; $('#tabs').style.setProperty('--tn', show.length); $$('#tabs button').forEach(b => b.remove());
  $('#tabs').insertAdjacentHTML('beforeend', show.map((i, k) => `<button role="tab" aria-selected="${k === cur}" data-tab="${k}">${I(TB[i][1])}<span>${TB[i][0]}</span></button>`).join(''));
}
const follow = () => { const x = Math.abs(pager.scrollLeft) / pager.clientWidth, k = Math.round(x), st = 1 + Math.min(.28, Math.abs(x - k) * .6); $('#blob').style.transform = `translateX(${-x * 100}%) scaleX(${st})`; if (k !== cur) { cur = k; buzz(5); { const id = $$('.pane:not([hidden])')[k]?.id; if (id === 'p4') famLoad(); if (id === 'p2') repLoad(); } $$('#tabs button').forEach((b, i) => b.setAttribute('aria-selected', i === k)); $('#tabs').classList.remove('hide'); } };
pager.addEventListener('scroll', () => requestAnimationFrame(follow), { passive: true });
const goTab = (k, now) => pager.scrollTo({ left: -k * pager.clientWidth, behavior: calm || now ? 'auto' : 'smooth' });
new ResizeObserver(() => { pager.scrollLeft = -cur * pager.clientWidth; }).observe(pager);
$$('.pane').forEach(p => { let y0 = 0; p.addEventListener('scroll', () => { const y = p.scrollTop, s = p.id === 'p0' && $('.scene', p); if (s) s.style.transform = `translateY(${Math.min(y, 400) * .35}px)`; if (Math.abs(y - y0) > 12) { $('#tabs').classList.toggle('hide', y > y0 && y > 90 && y < p.scrollHeight - p.clientHeight - 40); y0 = y; } }, { passive: true }); });

/* ---------- تفاصيل البرنامج والحضور ---------- */
function detail(p, from) {
  const L = document.createElement('div'); L.className = 'layer'; L.id = 'detail'; let filt = 0, q = '', regs = null, dead = false, pend = 0; const att = can('attendance'), mny = can('money');
  const D = s => $(s, L), F = [['الكل', () => true], ['لم يصل بعد', r => !r.here && r.state !== 'انتظار'], ['حاضر', r => r.here], ['انتظار', r => r.state === 'انتظار'], ['رقم الأب ناقص', r => r.miss]];
  L.innerHTML = `<div class="bar"><button class="ib tap" data-x aria-label="رجوع">${I('back')}</button><h3 data-nm></h3><span class="row" style="gap:8px"><button class="ib tap" data-share aria-label="رابط البرنامج">${I('link')}</button>${can('programs') ? `<button class="ib tap" data-edit aria-label="تعديل البرنامج">${I('pen')}</button>` : ''}</span></div><div class="dsc"><div class="dh"></div><div class="lift"><div><h1 data-nm></h1><small data-inf></small></div>
  <div class="card row"><div class="grow"><h3 data-ot></h3><small data-os></small></div>${can('programs') ? '<button class="sw" role="switch" data-sw aria-label="فتح التسجيل"></button>' : ''}</div>
  ${msgOK() && !p.old ? `<button class="card row tap cfb" data-cf><i>${I('wa')}</i><span class="grow"><h3>رسائل التأكيد</h3><small data-cfs></small></span>${I('go')}</button>` : ''}
  <div class="card fig ${p.cash == null ? 'f2' : ''}"><div><b class="num" data-n="here">0</b><small data-of></small></div>${p.cash == null ? '' : '<div><b class="num" data-n="cash">0</b><small>دج مستلمة</small></div>'}<div><b class="num" data-n="left">0</b><small data-lf></small></div></div>
  <label class="srch">${I('find')}<input class="in" id="q" placeholder="اكتب اسم الطفل أو رقم الولي" autocomplete="off" enterkeyhint="search"></label><div class="hs" data-fs></div>
  ${att ? '<small>اضغط «حضر؟» عند وصول الطفل، واضغط على اسمه للمبلغ أو الاتصال بوليّه</small>' : ''}<div class="gap" data-list style="gap:9px">${'<div class="kid sk"></div>'.repeat(5)}</div></div></div>${att ? `<div class="foot"><button class="btn" data-walk>${I('plus')}أضف طفلًا بعين المكان</button></div>` : ''}`;
  const stat = () => {
    if (regs) { p.n = regs.filter(r => r.state === 'مسجل').length; p.wait = regs.length - p.n; p.here = regs.filter(r => r.here && r.state === 'مسجل').length; p.miss = regs.filter(r => r.miss).length; if (p.cash != null) p.cash = regs.reduce((s, r) => s + (r.got || 0), 0); }
    const cs = D('[data-cfs]'); if (cs) cs.textContent = !p.n ? 'تظهر هنا كل أسرة تسجّل' : p.unc ? `${fams(p.unc)} لم تصلها بعد` : 'وصلت إلى كل الأسر';
    roll(D('[data-n=here]'), p.here); roll(D('[data-n=cash]'), p.cash || 0); roll(D('[data-n=left]'), p.cap ? left(p) : p.n); D('[data-of]').textContent = 'حاضر من ' + p.n; D('[data-lf]').textContent = p.cap ? 'مكان باقٍ' : 'مسجّل';
  };
  const facts = () => {
    $$('[data-nm]', L).forEach(e => e.textContent = p.name); D('[data-inf]').textContent = [dayOf(p), p.time, p.place, ages(p), p.g !== 'الكل' && p.g].filter(Boolean).join('، ');
    D('[data-ot]').textContent = S.paused ? 'كل التسجيلات موقوفة' : p.open ? 'التسجيل مفتوح للأولياء' : p.soon ? 'التسجيل يُفتح تلقائيًا' : 'التسجيل مغلق'; D('[data-os]').textContent = S.paused ? 'أعد تشغيلها من الرئيسية' : p.open ? (p.closes ? 'يُغلق ' + when(p.closes) : 'أغلقه متى اكتملت الأماكن') : p.soon ? when(p.opens) : 'الإضافة بعين المكان تبقى ممكنة'; const w = D('[data-sw]'); if (w) w.setAttribute('aria-checked', !!p.open);
    const h = D('.dh'), k = p.img ? p.img + '' : p.art; if (h.dataset.k !== k) { h.dataset.k = k; h.innerHTML = pic(p); }
  };
  const chips = () => { const v = F.map((f, i) => [f, i]).filter(([f, i]) => i < 3 || regs && regs.some(f[1])); if (!v.some(x => x[1] === filt)) filt = 0; const h = v.map(([f, i]) => `<button class="chip" data-fl="${i}" aria-pressed="${filt === i}">${f[0]}</button>`).join(''); if (D('[data-fs]').innerHTML !== h) D('[data-fs]').innerHTML = h; };
  const note = r => r.got != null && r.here && !r.arr ? `استلمت ${r.got} دج` : r.arr ? 'تم الترتيب مع الولي' : r.plan ? `معه ${r.plan} دج` : '';
  const kid = r => { const w = note(r); return `<div class="kid ${r.here ? 'yes' : ''}" data-k="${r.id}"><div class="un" aria-hidden="true"><span>${I(r.here ? 'x' : 'ok')}${r.here ? 'إلغاء' : 'حاضر'}</span><span>${I('tel')}اتصال</span></div><div class="fr"><span class="av" style="--c:${hue(r.child)}">${esc(r.name[0])}</span><div class="grow" data-card role="button" tabindex="0"><h3>${esc(r.name)} ${esc(r.fam)}</h3><small>${yrs(r.age)}${w ? '، ' + w : ''}${r.miss ? ' <span class="st w">رقم الأب ناقص</span>' : ''}${r.state === 'انتظار' ? ' <span class="st w">انتظار</span>' : ''}</small></div>${att ? `<button class="pill" data-ck aria-pressed="${r.here}">${I('ok')}<span>${r.here ? 'حاضر' : 'حضر؟'}</span></button>` : ''}</div></div>`; };
  const draw = () => { if (!regs) return; chips(); const nq = norm(q), dq = digits(q), a = regs.filter(r => F[filt][1](r) && (!q || norm(r.name + r.fam).includes(nq) || dq.length > 2 && (r.tel || '').includes(dq))); D('[data-list]').innerHTML = a.map(kid).join('') || `<div class="card" style="text-align:center"><h3>${regs.length ? 'لا أحد في هذه القائمة' : 'لا تسجيلات بعد'}</h3><small>${regs.length ? 'غيّر البحث أو التصفية' : 'كل من يُسجَّل يظهر هنا'}</small></div>`; };
  const swap = r => { const i = regs.findIndex(x => x.id === r.id); if (r.state === 'ملغى') { if (i >= 0) regs.splice(i, 1); } else if (i < 0) regs.unshift(r); else regs[i] = r; };
  const load = async first => { try { const j = await API.org('program', { id: p.id }); if (dead || pend || sw) return; const s = JSON.stringify(j.regs); regs = j.regs; Object.assign(p, j.program); facts(); stat(); if (s !== L.dataset.s) { L.dataset.s = s; draw(); } } catch (e) { if (first) { oops(e); D('[data-list]').innerHTML = `<div class="card gap" style="text-align:center"><h3>لم تصل القائمة</h3><button class="btn ln" data-again>أعد المحاولة</button></div>`; } } };
  const poll = setInterval(() => { if (!document.hidden && !pend && L.isConnected) load(); }, 12000);
  const paint1 = r => { const o = $(`[data-k="${r.id}"]`, L); if (o) o.outerHTML = kid(r); stat(); };
  // يظهر التغيير فورًا، ويرجع كما كان إن لم يُحفظ
  const send = async (r, d, args, now) => { const old = { ...r }; Object.assign(r, now); paint1(r); pend++; try { const j = await API.org(d, { id: r.id, ...args }); if (j.reg.state !== r.state) { swap(j.reg); draw(); } else { Object.assign(r, j.reg); swap(r); if ('miss' in (now || {})) draw(); else paint1(r); } stat(); return true; } catch (e) { Object.assign(r, old); paint1(r); oops(e); } finally { pend--; } };
  const flip = r => { if (!att) return; const h = !r.here, o = $(`[data-k="${r.id}"]`, L); buzz(h ? [10, 30, 14] : 8); if (h && r.plan && r.got == null && !r.arr) toast(`${r.name} حاضر، معه ${r.plan} دج`); const old = r.here; r.here = h; o.classList.toggle('yes', h); $('.pill', o).setAttribute('aria-pressed', h); $('.pill span', o).textContent = h ? 'حاضر' : 'حضر؟'; $('.un span', o).innerHTML = I(h ? 'x' : 'ok') + (h ? 'إلغاء' : 'حاضر'); stat(); pend++; API.org('attend', { id: r.id, here: h }).then(j => { Object.assign(r, j.reg, { here: r.here }); }).catch(e => { r.here = old; paint1(r); oops(e); }).finally(() => { pend--; stat(); }); };
  const call = r => sheet(`<h2>ولي ${esc(r.name)}</h2><p class="big ltr" style="font-size:1.7rem;text-align:right">${esc(tel(r.tel))}</p><div class="two"><a class="btn" href="tel:${esc(r.tel)}">${I('tel')}اتصل</a><a class="btn ln" target="_blank" rel="noopener" href="https://wa.me/213${esc(String(r.tel).replace(/^0/, ''))}">${I('wa')}واتساب</a></div>`);
  const card = r => {
    const pay = !mny ? (r.arr ? '<p class="dua">تم الترتيب مع الولي. لا تطلب من الطفل شيئًا.</p>' : '') : r.arr && r.got == null ? '<p class="dua">تم الترتيب مع الولي. لا تطلب من الطفل شيئًا.</p>' : `<div><span class="lb">${r.got != null ? `استلمه ${esc(r.by || 'منظم')}، صحّحه إن لزم` : 'كم استلمت؟' + (r.plan ? ` قال الولي إنه سيرسل ${r.plan} دج` : '')}</span><div class="stp"><button class="ib fl tap" data-d="100">+</button><input class="in num" id="amt" inputmode="numeric" value="${r.got ?? r.plan ?? p.fee ?? 0}"><button class="ib fl tap" data-d="-100">−</button></div></div><button class="btn sun" data-get>${r.got != null ? 'احفظ المبلغ' : 'استلمت المبلغ'}</button>`;
    const s = sheet(`<div class="row"><span class="av" style="--c:${hue(r.child)}">${esc(r.name[0])}</span><div class="grow"><h2>${esc(r.name)} ${esc(r.fam)}</h2><small>${yrs(r.age)}، الولي <span class="ltr">${esc(tel(r.tel))}</span>${r.spot ? '، سُجّل بعين المكان' : ''}${r.ex === 'نعم' ? '، معفى' : ''}</small></div></div>${r.ans || r.via || r.photo === 'لا' ? `<div class="fac ans">${r.via ? `<span>سجّله ${esc(r.via)}</span>` : ''}${(r.ans || '').split(' | ').filter(Boolean).map(x => `<span>${esc(x)}</span>`).join('')}${r.photo === 'لا' ? '<span class="no">لا تُنشر صوره</span>' : ''}</div>` : ''}
    ${r.miss && att ? `<div class="two" style="grid-template-columns:1fr auto;align-items:start"><div><input class="in num" id="ftl" data-tel inputmode="tel" placeholder="رقم هاتف الأب"></div><button class="btn sm" data-ftl style="min-height:54px">احفظ</button></div>` : ''}${pay}${r.state === 'انتظار' && att ? '<button class="btn" data-in>أدخله، توفّر مكان</button>' : ''}<div class="two"><button class="btn ln sm" style="width:100%" data-call>${I('tel')}اتصال</button>${att ? `<button class="btn ln sm" style="width:100%" data-h>${r.here ? 'ألغِ الحضور' : 'سجّله حاضرًا'}</button>` : ''}</div>${att ? '<button class="lnk" data-cn style="text-align:center">ألغِ تسجيله في هذا البرنامج</button>' : ''}${S.me.admin ? `<button class="btn ln" data-ff>${I('fam')}ملف الأسرة: تعديل أو حذف</button>` : ''}`);
    s.el.onclick = e => {
      const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
      if (d.d) { const a = s.$('#amt'); a.value = Math.max(0, (+digits(a.value) || 0) + +d.d); buzz(5); }
      if ('get' in d) { const v = +digits(s.$('#amt').value) || 0; s.close(); buzz([10, 30, 14]); send(r, 'receive', { amount: v }, { got: v, here: true, arr: false }).then(k => k && toast(`استلمت ${v} دج من ${r.name}`)); }
      if ('ftl' in d) { const v = digits(s.$('#ftl').value); if (!telOK(v)) return telHint(s.$('#ftl'), true), v || toast('اكتب رقم الأب أولًا'); s.close(); send(r, 'father_tel', { tel: v }, { miss: false }).then(k => k && toast('حُفظ رقم الأب')); }
      if ('in' in d) { s.close(); send(r, 'state', { state: 'مسجل' }).then(k => k && toast(`دخل ${r.name} من الانتظار`)); }
      if ('cn' in d) { if (!d.sure) { d.sure = 1; b.textContent = 'اضغط مرة أخرى لتأكيد الإلغاء'; b.style.color = 'var(--wine)'; return buzz(12); } s.close(); send(r, 'state', { state: 'ملغى' }).then(k => k && toast(`أُلغي تسجيل ${r.name}`)); }
      if ('ff' in d) { s.close(); setTimeout(() => family({ child: r.child }, () => load(true)), 60); } if ('h' in d) { s.close(); flip(r); } if ('call' in d) { s.close(); setTimeout(() => call(r), 250); }
    };
  };
  const by = e => regs.find(r => r.id === e.closest('.kid').dataset.k);
  let sw = null, moved = false; const ls = D('[data-list]'); // السحب
  ls.addEventListener('pointerdown', e => { const k = e.target.closest('.kid:not(.sk)'); moved = false; if (k && att && app.getBoundingClientRect().right - e.clientX > 26) sw = { k, f: $('.fr', k), x: e.clientX, y: e.clientY, d: 0, on: false, id: e.pointerId }; });
  ls.addEventListener('pointermove', e => { if (!sw) return; const d = e.clientX - sw.x; if (!sw.on) { if (Math.abs(e.clientY - sw.y) > 12) return sw = null; if (Math.abs(d) < 9) return; sw.on = moved = true; try { ls.setPointerCapture(sw.id); } catch { } sw.k.classList.remove('go'); sw.k.classList.add('sw1'); } const m = Math.abs(d), v = m > 110 ? 110 + (m - 110) * .3 : m; sw.d = Math.sign(d) * v; sw.f.style.transform = `translateX(${sw.d}px)`; sw.k.classList.toggle('call', d > 0); const arm = m > 84; if (arm !== sw.arm) { sw.arm = arm; if (arm) buzz(12); } });
  const end = () => { if (!sw) return; const { k, f, d, on } = sw; sw = null; if (!on) return; k.classList.add('go'); f.style.transform = ''; setTimeout(() => k.classList.remove('sw1'), 520); if (d < -84) flip(by(k)); else if (d > 84) call(by(k)); };
  ls.addEventListener('pointerup', end); ls.addEventListener('pointercancel', end);
  ls.onclick = e => { if (e.target.closest('[data-again]')) return load(true); if (moved) return moved = false; const k = e.target.closest('.kid:not(.sk)'); if (!k) return; const r = by(k); if (e.target.closest('[data-ck]')) flip(r); else if (e.target.closest('[data-card]')) card(r); };
  D('#q').oninput = e => { q = e.target.value.trim(); draw(); };
  const close = swiped => { if (!popL(close)) return; dead = true; clearInterval(poll); const back = () => { L.remove(); render(); }; const c = () => $(`#p1 [data-open="${p.id}"]`); if (swiped === true || cur !== 1) { if (swiped !== true && !calm) { L.animate([{ transform: 'none' }, { transform: 'translateX(-105%)' }], { duration: 320, easing: 'cubic-bezier(.4,0,.7,.4)' }).onfinish = back; } else back(); } else morph(D('.dh'), back, c); };
  L.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if ('x' in d) close();
    if ('sw' in d) S.paused ? toast('كل التسجيلات موقوفة، شغّلها من الرئيسية') : busy(b, async () => { const on = !p.open; b.setAttribute('aria-checked', on); buzz(12); try { Object.assign(p, (await API.org('status', { id: p.id, status: on ? 'مفتوح' : 'مغلق' })).program); toast(p.open ? 'فُتح التسجيل' : on ? 'تاريخ البرنامج فات، عدّله أولًا' : 'أُغلق التسجيل'); } finally { facts(); } });
    if (d.fl) { filt = +d.fl; press(b, $$('.chip', L)); draw(); } if ('cf' in d) confirms(p, stat); if ('share' in d) shareSheet(p); if ('edit' in d) create(p, facts); if ('walk' in d) walk(p, a => { a.forEach(swap); draw(); stat(); });
  });
  facts(); chips(); const add = () => { app.append(L); pushL(close); };
  if (from && cur === 1) morph(from, add, () => D('.dh')); else { add(); calm || L.animate([{ transform: 'translateX(-100%)' }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.22,.9,.24,1)' }); }
  setTimeout(() => load(true), calm ? 0 : 260); setTimeout(stat, 250); const sc = D('.dsc'); sc.addEventListener('scroll', () => { D('.bar').classList.toggle('sc', sc.scrollTop > 250); D('.dh').firstElementChild.style.transform = `translateY(${sc.scrollTop * .4}px) scale(${1 + Math.max(0, -sc.scrollTop) / 300})`; }, { passive: true }); edgeBack(L, close);
}
/* ---------- رسائل التأكيد: رسالة لكل أسرة فيها أسماء أبنائها ورابط المجموعة ---------- */
const msgOK = () => can('programs') || can('attendance');
function textSheet(id, after) {
  const t = S.texts.find(x => x.id === id), s = sheet(`<h2>${esc(t.hint)}</h2><textarea class="in" id="tx" rows="${Math.min(13, t.v.split('\n').length + 1)}">${esc(t.v)}</textarea><button class="btn">احفظ النص</button>`);
  s.$('.btn').onclick = x => busy(x.currentTarget, async () => { const v = s.$('#tx').value.trim(); await API.org('text', { id: t.id, v }); t.v = v; prefs(); s.close(); toast('حُفظ النص'); after && after(); });
}
function confirms(p, after) {
  const L = document.createElement('div'); L.className = 'layer cf'; let rows = null, link = '', filt = 0, dead = false, pend = 0;
  const D = s => $(s, L), done = r => r.kids.every(k => k.sent), todo = () => rows.filter(r => !done(r)), full = r => [r.name, r.sur].filter(Boolean).join(' ') || tel(r.tel);
  const kidsOf = r => { const a = r.kids.filter(k => !k.sent); return a.length ? a : r.kids; }, join = a => a.map(k => (k.name || '').trim()).filter(Boolean).join(' و');
  const call = r => { const a = kidsOf(r), n = a.length, f = a.every(k => k.g === 'أنثى'); return (r.own ? n === 1 ? f ? 'ابنتكم' : 'ابنكم' : n === 2 ? f ? 'ابنتيكم' : 'ابنيكم' : f ? 'بناتكم' : 'أبنائكم' : n === 1 ? f ? 'الطفلة' : 'الطفل' : n === 2 ? f ? 'الطفلتين' : 'الطفلين' : f ? 'البنات' : 'الأطفال') + ' ' + join(a); };
  const text = r => { const v = { 'الاسم': r.name || '', 'الأبناء': call(r), 'البرنامج': p.name.replace(/^برنامج\s+/, ''), 'الرابط': link || '' }, t = T('confirm_msg').replace(/\{([^}]+)\}/g, (m, k) => k in v ? v[k] : m); return link && !t.includes(link) ? t + '\n' + link : t; };
  const href = (r, t) => `https://api.whatsapp.com/send?phone=213${String(r.tel).replace(/\D/g, '').replace(/^0/, '')}&text=${encodeURIComponent(t || text(r))}`, wa = r => telOK(r.tel || '');
  const rich = t => esc(t).replace(/https:\/\/\S+/g, m => `<u class="ltr">${m}</u>`);
  L.innerHTML = `<div class="bar"><button class="ib tap" data-x aria-label="رجوع">${I('back')}</button></div><div class="dsc" style="padding:calc(74px + env(safe-area-inset-top)) 20px 130px"><div class="gap" style="gap:18px"><div><h1>رسائل التأكيد</h1><small>${esc(p.name)}</small></div><div data-b class="gap" style="gap:18px">${'<div class="kid sk"></div>'.repeat(5)}</div></div></div><div class="foot" data-ft hidden></div>`;
  const row = (r, i) => { const s = done(r), nw = !s && r.kids.some(k => k.sent); return `<div class="kid cfr ${s ? 'yes' : ''}"><div class="fr"><span class="av" style="--c:${hue(r.tel)}">${esc((r.name || r.sur || '؟')[0])}</span><button class="grow" data-see="${i}"><h3>${esc(full(r))}</h3><small>${esc(join(r.kids))}${nw ? ' <span class="st w">طفل جديد</span>' : ''}</small></button>${s ? `<button class="ck" data-un="${i}" aria-label="أُرسلت إلى ${esc(full(r))}، اضغط للتراجع">${I('ok')}</button>` : wa(r) ? `<a class="btn sm wa" target="_blank" rel="noopener" data-send="${i}" ${link ? `href="${esc(href(r))}"` : 'role="button" tabindex="0"'}>${I('wa')}أرسل</a>` : '<span class="st w">ليس رقم واتساب</span>'}</div></div>`; };
  const draw = () => {
    const td = todo(), n = rows.length, ok = n - td.length, nx = td.find(wa), y = D('.dsc').scrollTop; if (!td.length && !filt) filt = 1; if (!ok && filt) filt = 0; const a = filt ? rows.filter(done) : td; p.unc = td.length;
    D('[data-b]').innerHTML = !n ? '<div class="card"><h3>لا تسجيلات بعد</h3><small>كل أسرة تسجّل تظهر هنا لترسل إليها الرسالة</small></div>' : `<div class="card"><p class="cfn"><b class="num">${ok}</b> من ${fams(n)} ${ok === n ? 'وصلتها الرسالة كلها' : 'وصلتها الرسالة'}</p><div class="cfw" aria-hidden="true">${rows.map(r => `<i class="${done(r) ? 'on' : ''}" data-t="${esc(r.tel)}"></i>`).join('')}</div></div>
    ${link ? `<div class="card row"><div class="grow"><small>مجموعة البرنامج</small><p class="ltr cfl">${esc(link.replace('https://', ''))}</p></div>${can('programs') ? `<button class="ib fl tap" data-ed aria-label="غيّر رابط المجموعة">${I('pen')}</button>` : ''}</div>` : can('programs') ? `<div class="card gap"><div><h2>رابط مجموعة واتساب</h2><small>من المجموعة: معلومات المجموعة، ثم «الدعوة عبر رابط»، ثم انسخه</small></div><input class="in" id="gl" inputmode="url" dir="ltr" placeholder="https://chat.whatsapp.com/..." autocomplete="off"><button class="btn" data-ls>احفظ الرابط</button></div>` : '<p class="dua">لم يُضف رابط المجموعة بعد. اطلبه ممن أنشأ البرنامج.</p>'}
    <div><div class="row" style="margin-bottom:8px"><h2 class="grow">الرسالة</h2>${S.me.admin ? '<button class="lnk" data-te>عدّل النص</button>' : ''}</div><div class="bub">${rich(text(nx || rows[0]))}</div></div>
    <div class="seg" style="--n:2;--k:${filt}"><button data-f="0" aria-pressed="${!filt}" ${td.length ? '' : 'disabled'}>لم تُرسل ${td.length}</button><button data-f="1" aria-pressed="${!!filt}" ${ok ? '' : 'disabled'}>أُرسلت ${ok}</button></div>
    <div class="gap" style="gap:9px">${a.map(r => row(r, rows.indexOf(r))).join('')}</div>`;
    const ft = D('[data-ft]'); ft.hidden = !nx || !link; if (nx && link) ft.innerHTML = `<a class="btn wa" target="_blank" rel="noopener" data-send="${rows.indexOf(nx)}" href="${esc(href(nx))}">${I('wa')}أرسل إلى ${esc(full(nx))}</a>`; D('.dsc').scrollTop = y;
  };
  const load = async first => { try { const j = await API.org('msg_list', { id: p.id }); if (dead || pend) return; const k = JSON.stringify(j); if (k === L.dataset.k) return; L.dataset.k = k; rows = j.rows; link = j.link || ''; draw(); } catch (e) { if (first) { oops(e); D('[data-b]').innerHTML = '<div class="card gap" style="text-align:center"><h3>لم تصل القائمة</h3><button class="btn ln" data-again>أعد المحاولة</button></div>'; } } };
  const mark = async (r, on) => { const a = (on ? kidsOf(r) : r.kids), old = a.map(k => k.sent); a.forEach(k => k.sent = on); L.dataset.k = ''; pend++; setTimeout(() => { if (dead) return; draw(); const w = $(`.cfw [data-t="${r.tel}"]`, L); w && on && w.classList.add('pop'); }, on ? 350 : 0); try { await API.org('msg_sent', { id: p.id, regs: a.map(k => k.id), on }); } catch (e) { a.forEach((k, i) => k.sent = old[i]); setTimeout(() => dead || draw(), 360); oops(e); } finally { pend--; } };
  const see = r => {
    const s = sheet(`<div><h2>${esc(full(r))}</h2><small class="ltr">${esc(tel(r.tel))}</small></div><textarea class="in" id="mt" rows="13" aria-label="نص الرسالة">${esc(text(r))}</textarea>${link ? wa(r) ? `<a class="btn wa" target="_blank" rel="noopener" data-go>${I('wa')}${done(r) ? 'أرسلها من جديد' : 'أرسل'}</a>` : '' : '<p class="dua">أضف رابط المجموعة أولًا</p>'}<div class="two"><button class="btn ln sm" style="width:100%" data-cp>انسخ الرسالة</button><a class="btn ln sm" style="width:100%" href="tel:${esc(r.tel)}">${I('tel')}اتصل</a></div>`);
    const g = s.$('[data-go]'); if (g) g.onclick = () => { g.href = href(r, s.$('#mt').value.trim()); if (!done(r)) mark(r, true); setTimeout(s.close, 350); }; s.$('[data-cp]').onclick = () => copyText(s.$('#mt').value, 'نُسخت الرسالة');
  };
  const close = sw => { if (!popL(close)) return; dead = true; document.removeEventListener('visibilitychange', vis); after ? after() : render(); const e = () => L.remove(); calm || sw === true ? e() : L.animate([{ transform: 'none' }, { transform: 'translateX(-105%)' }], { duration: 320, easing: 'cubic-bezier(.4,0,.7,.4)' }).onfinish = e; };
  const vis = () => { if (!document.hidden && !dead && !document.activeElement?.matches('input,textarea')) load(); }; document.addEventListener('visibilitychange', vis);
  const saveLink = (b, v, ok) => busy(b, async () => { link = (await API.org('msg_link', { id: p.id, link: v })).link || ''; L.dataset.k = ''; ok && ok(); draw(); toast(link ? 'حُفظ رابط المجموعة' : 'حُذف الرابط'); });
  L.addEventListener('click', e => {
    const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset; if ('x' in d) close(); if ('again' in d) load(true);
    if (d.send) { if (!link) { toast('أضف رابط المجموعة أولًا'); const i = D('#gl'); if (i) { i.scrollIntoView({ block: 'center' }); i.focus({ preventScroll: true }); } return; } buzz([10, 30, 14]); mark(rows[+d.send], true); }
    if (d.un) { buzz(8); mark(rows[+d.un], false).then(() => toast('رجعت إلى قائمة «لم تُرسل»')); } if (d.see) see(rows[+d.see]); if (d.f) { filt = +d.f; seg(b); setTimeout(draw, calm ? 0 : 260); }
    if ('ls' in d) { const v = D('#gl').value.trim(); v ? saveLink(b, v) : toast('الصق الرابط أولًا'); } if ('te' in d) textSheet('confirm_msg', draw);
    if ('ed' in d) { const s = sheet(`<h2>رابط مجموعة ${esc(p.name)}</h2><input class="in" id="g2" dir="ltr" inputmode="url" value="${esc(link)}" autocomplete="off"><button class="btn">احفظ الرابط</button>`); s.$('.btn').onclick = x => saveLink(x.currentTarget, s.$('#g2').value, s.close); }
  });
  app.append(L); pushL(close); calm || L.animate([{ transform: 'translateX(-100%)' }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.22,.9,.24,1)' }); edgeBack(L, close); load(true);
}
let names = null; // قائمة الألقاب
function walk(p, done) {
  const s = sheet(`<h2>إضافة بعين المكان</h2><label class="f"><span>رقم هاتف الولي</span><input class="in num" id="wt" data-tel inputmode="tel" placeholder="مثال: 0661234567" autocomplete="off"></label><div data-w class="gap"></div>`), W = s.$('[data-w]'), pick = new Set; let fam = null, seen = '', g = '';
  const v = () => digits(s.$('#wt').value), btn = () => { const b = s.$('[data-go]'); if (b) { b.disabled = !pick.size; b.textContent = pick.size > 1 ? `سجّل ${pick.size} حاضرين` : 'سجّله حاضرًا'; } };
  const form = () => {
    W.innerHTML = `<p>${fam ? `طفل جديد في أسرة ${esc(fam.name)}` : 'رقم جديد علينا، أهلًا بهم. أربع خانات فقط.'}</p>${fam ? '' : `<div><label class="f"><span>لقب العائلة</span><input class="in" id="ws" data-ar="n" autocomplete="off"></label><div class="hs" data-sg></div></div><label class="f"><span>اسم الأب</span><input class="in" id="wf" data-ar="n" autocomplete="off"></label>`}<div class="two" style="grid-template-columns:1.6fr 1fr"><label class="f"><span>اسم الطفل</span><input class="in" id="wn" data-ar="n" autocomplete="off"></label><label class="f"><span>عمره</span><input class="in num" id="wa" inputmode="numeric" maxlength="2" style="text-align:center"></label></div><div class="two g3" style="grid-template-columns:1fr 1fr">${['ذكر', 'أنثى'].map(x => `<button data-gn="${x}" aria-pressed="${g === x}">${x}</button>`).join('')}</div><button class="btn" data-sv>سجّله حاضرًا</button>`;
    if (!fam) { names || API.org('lists').then(j => names = j.surnames || []).catch(() => { }); surnames(s.$('#ws'), s.$('[data-sg]'), () => names || [], ok => ok && s.$('#wf').focus({ preventScroll: true })); }
    setTimeout(() => s.$(fam ? '#wn' : '#ws')?.focus({ preventScroll: true }), 60);
  };
  const look = async () => {
    const t = v(); if (!telOK(t)) { seen = ''; W.innerHTML = ''; pick.clear(); return; } if (t === seen) return; seen = t; pick.clear(); W.innerHTML = '<div class="kid sk"></div><div class="kid sk"></div>';
    try { const j = await API.org('family', { tel: t, program: p.id }); if (seen !== t) return; fam = j.found ? j : null; buzz(8); if (!fam) return form(); W.innerHTML = `<p>أسرة ${esc(j.name)}. من حضر؟</p>${j.kids.map(k => `<button class="ch" data-kid="${k.id}" aria-pressed="false" ${k.in ? 'disabled' : ''}><span class="av" style="--c:${hue(k.id)}">${esc(k.name[0])}</span><span class="grow"><h3>${esc(k.name)} ${esc(k.fam)}</h3><small>${yrs(k.age)}${k.in ? '، حاضر' : k.in === false ? '، مسجّل ولم يُؤكَّد حضوره' : ''}</small></span><span class="ck">${I('ok')}</span></button>`).join('')}<button class="btn" data-go disabled>سجّله حاضرًا</button><button class="btn ln" data-nw>${I('plus')}طفل آخر</button>`; }
    catch (e) { oops(e); seen = ''; W.innerHTML = `<button class="btn ln" data-re>أعد المحاولة</button>`; }
  };
  const ok = j => { buzz([10, 30, 14]); s.close(); done(j.regs); toast(j.regs.length > 1 ? `سُجّل ${j.regs.length} حاضرين` : `${j.regs[0].name} حاضر`); };
  s.$('#wt').oninput = look;
  s.el.onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.kid) { pick.has(d.kid) ? pick.delete(d.kid) : pick.add(d.kid); b.setAttribute('aria-pressed', pick.has(d.kid)); buzz(8); btn(); }
    if ('nw' in d) form(); if ('re' in d) look(); if (d.gn) { g = d.gn; press(b, s.$$('[data-gn]')); }
    if ('go' in d) busy(b, async () => ok(await API.org('walkin', { program: p.id, kids: [...pick] })));
    if ('sv' in d && !arStop(s.el)) busy(b, async () => ok(await API.org('walknew', { program: p.id, tel: v(), surname: s.$('#ws')?.value, father: s.$('#wf')?.value, name: s.$('#wn').value, age: +digits(s.$('#wa').value) || null, gender: g })));
  };
  setTimeout(() => s.$('#wt').focus({ preventScroll: true }), calm ? 0 : 450);
}

/* ---------- إنشاء برنامج أو تعديله ---------- */
const shrink = f => new Promise((ok, no) => {
  const u = f.name ? URL.createObjectURL(f) : f, i = new Image, end = () => f.name && URL.revokeObjectURL(u);
  i.onload = () => { const cut = (m, q) => { const k = Math.min(1, m / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(i.width * k)); c.height = Math.max(1, Math.round(i.height * k)); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(i, 0, 0, c.width, c.height); const w = c.toDataURL('image/webp', q); return w.startsWith('data:image/webp') ? w : c.toDataURL('image/jpeg', q); }; let m = 1280, q = .8, r; do { r = cut(m, q); m *= .9; q -= .04; } while (r.length > 260000 && m > 500); const thumb = cut(32, .5); end(); ok({ image: r, thumb }); };
  i.onerror = () => { end(); no(Error('لم تُفتح هذه الصورة، جرّب غيرها')); }; i.src = u;
});
function create(ed, after) {
  const n = ed ? { ...ed, a: ed.a ?? 3, b: ed.b ?? 18, q: [...ed.q], custom: [...(ed.custom || [])] } : { name: '', day: '', time: '09:00', place: '', desc: '', note: '', a: 6, b: 13, g: 'الكل', cap: 40, fee: 300, art: 'kite', q: [0], custom: [], status: 'مفتوح', opens: null, closes: null, img: null }, L = document.createElement('div'); L.className = 'layer'; let k = 0, img, dirty = false;
  const QS = ['هل يستطيع طفلك الجري والقفز؟', 'هل هناك شيء تحب أن يعرفه المنظمون للعناية بطفلك؟', 'هل تحب أن تساعدنا في هذا البرنامج؟'], WH = ['مفتوح', 'تلقائي', 'مغلق'], FE = [0, 200, 300, 500];
  L.innerHTML = `<div class="mk"><div class="mk-top"><span data-sc></span><div class="mini" data-mini></div><div class="tx"><h3 data-t></h3><small data-s></small></div></div><div class="bar"><button class="ib tap" data-x aria-label="إغلاق">${I('x')}</button></div><div class="dots">${'<i></i>'.repeat(4)}</div><div class="steps" tabindex="-1">
  <section><h1>كيف يبدو الإعلان؟</h1><label class="f"><span>اسم البرنامج</span><input class="in" id="nn" maxlength="60" value="${esc(n.name)}" placeholder="مثال: رحلة الربيع" autocomplete="off"></label><label class="up"><input type="file" id="nf" accept="image/*">${I('img')}<span class="grow">ارفع صورة الإعلان<br><small>من هاتفك، بأي مقاس</small></span></label><div><span class="lb">أو اختر رسمًا جاهزًا</span><div class="arts">${['kite', 'tent', 'fire', 'moon'].map(x => `<button data-art="${x}" aria-pressed="${!n.img && x === n.art}" aria-label="رسم">${Art.poster(x)}</button>`).join('')}</div></div></section>
  <section><h1>متى وأين؟</h1><div class="two"><label class="f"><span>التاريخ</span><input class="in" type="date" id="nd" value="${n.day || ''}"></label><label class="f"><span>الساعة</span><input class="in" type="time" id="nh" value="${n.time || ''}"></label></div><label class="f"><span>المكان</span><input class="in" id="np" value="${esc(n.place)}" placeholder="مثال: مركب البيان" autocomplete="off"></label><label class="f"><span>كلمة للأولياء (اختياري)</span><textarea class="in" id="nx" placeholder="ماذا سيفعل الأطفال؟ وماذا يحضرون معهم؟">${esc(n.desc)}</textarea></label></section>
  <section><h1>من سيشارك؟</h1><div><div class="row"><span class="lb grow">السن</span><b class="big" data-age></b></div><div class="rng"><i></i><input type="range" min="3" max="18" value="${n.a}" id="ra" aria-label="السن من"><input type="range" min="3" max="18" value="${n.b}" id="rb" aria-label="السن إلى"></div></div><div class="g3">${['ذكور', 'إناث', 'الكل'].map(g => `<button data-g="${g}" aria-pressed="${g === n.g}">${g}</button>`).join('')}</div><div><span class="lb">عدد الأماكن. كل مكان نافذة في القصر</span><div class="stp"><button class="ib fl tap" data-c="5">+</button><input class="in num" id="nc" inputmode="numeric" value="${n.cap ?? ''}" placeholder="بلا حد"><button class="ib fl tap" data-c="-5">−</button></div></div><label class="f"><span>لمن البرنامج؟ اتركها فارغة للنص المعتاد</span><textarea class="in" id="nt" placeholder="${esc(T('audience_note'))}">${esc(n.note)}</textarea></label></section>
  <section><h1>المساهمة والأسئلة</h1><div><span class="lb">المساهمة الرمزية للطفل</span><div class="hs">${FE.map(f => `<button class="chip" data-fee="${f}" aria-pressed="${f === n.fee}">${f ? f + ' دج' : 'مجاني'}</button>`).join('')}<input class="in chip-in num" id="fx" inputmode="numeric" placeholder="مبلغ آخر" value="${FE.includes(n.fee) ? '' : n.fee}"></div></div><div class="card"><h3>أسئلة هذا البرنامج</h3>${QS.map((t, i) => `<div class="opt"><span class="grow">${t}</span><button class="sw" role="switch" data-q="${i}" aria-label="${t}" aria-checked="${n.q.includes(i)}"></button></div>`).join('')}</div><div class="card"><h3>بيانات تجمعها هذه المرة</h3><small>من أجاب من قبل لا يُسأل مرة ثانية. سؤالان في كل برنامج يكفيان حتى لا يطول الفورم.</small><div data-bk1></div><button class="btn ln" data-nq style="margin-top:8px">${I('plus')}سؤال جديد</button></div><div class="gap"><div><span class="lb">متى يُفتح التسجيل؟</span><div class="seg" style="--n:3;--k:${WH.indexOf(n.status)}">${['الآن', 'بتاريخ', 'لاحقًا'].map((t, i) => `<button data-wh="${i}" aria-pressed="${WH[i] === n.status}">${t}</button>`).join('')}</div></div><label class="f" data-op><span>يُفتح في</span><input class="in" type="datetime-local" id="no" value="${n.opens ? n.opens.slice(0, 16) : ''}"></label><label class="f" data-cl><span>يُغلق في (اختياري)</span><input class="in" type="datetime-local" id="ne" value="${n.closes ? n.closes.slice(0, 16) : ''}"></label></div>${ed && S.me.admin ? `<button class="btn red" data-rmp>${I('bin')}احذف هذا البرنامج نهائيًا</button>` : ''}</section></div></div><div class="foot"><button class="btn" data-next></button></div>`;
  const D = s => $(s, L), st = D('.steps');
  const sc = () => { D('[data-sc]').innerHTML = Art.scene({ n: n.cap || 60, lit: Math.min(n.cap || 60, 110) * .12, p: .35 + k * .2, h: 250, sx: 96 }); };
  const agt = () => n.a <= 3 && n.b >= 18 ? 'كل الأعمار' : `من ${n.a} إلى ${n.b}${n.b >= 18 ? '+' : ''}`;
  const show = () => { D('[data-t]').textContent = n.name || 'اسم البرنامج'; D('[data-s]').textContent = `${agt()}، ${n.cap ? n.cap + ' مكانًا' : 'بلا حد للأماكن'}`; D('[data-age]').textContent = agt(); const i = D('.rng i'); i.style.left = (n.a - 3) / 15 * 100 + '%'; i.style.right = (18 - n.b) / 15 * 100 + '%'; D('[data-op]').hidden = n.status !== 'تلقائي'; D('[data-cl]').hidden = n.status === 'مغلق'; };
  const mini = () => { D('[data-mini]').innerHTML = pic(n); }, dot = () => { $$('.dots i', L).forEach((d, i) => d.classList.toggle('on', i === k)); D('.mk-top').classList.toggle('town', k === 2); D('[data-next]').textContent = k < 3 ? 'التالي' : ed ? 'احفظ التعديل' : 'انشر البرنامج'; const s = D('.sun'); if (s) s.style.setProperty('--sy', 150 - (.35 + k * .2) * 92 + 'px'); };
  const step = i => st.scrollTo({ left: -i * st.clientWidth, behavior: calm ? 'auto' : 'smooth' });
  st.addEventListener('scroll', () => { const j = Math.round(Math.abs(st.scrollLeft) / st.clientWidth); if (j !== k) { k = j; dot(); buzz(5); } }, { passive: true });
  const bye = () => { if (!popL(close)) return; if (calm) return L.remove(); L.animate([{ transform: 'none' }, { transform: 'translateY(105%)' }], { duration: 340, easing: 'cubic-bezier(.5,0,.8,.4)' }).onfinish = () => L.remove(); };
  let asked = false; const close = () => { if (dirty && !asked) { asked = true; if (popping) { history.pushState({ l: 1 }, ''); } setTimeout(() => asked = false, 3500); buzz([20, 40, 20]); return toast('لم تحفظ بعد. اضغط مرة أخرى للخروج'); } bye(); };
  L.addEventListener('input', e => { dirty = true; const t = e.target, v = t.value; ({ nn: () => n.name = v, nd: () => n.day = v, nh: () => n.time = v, np: () => n.place = v, nx: () => n.desc = v, nt: () => n.note = v, no: () => n.opens = v || null, ne: () => n.closes = v || null, ra: () => { n.a = Math.min(+v, n.b); t.value = n.a; }, rb: () => { n.b = Math.max(+v, n.a); t.value = n.b; }, nc: () => { n.cap = Math.min(500, +digits(v)) || null; sc(); }, fx: () => { const f = digits(v); n.fee = f ? +f : 300; $$('[data-fee]', L).forEach(b => b.setAttribute('aria-pressed', +b.dataset.fee === n.fee)); } }[t.id] || (() => { }))(); show(); });
  D('#nf').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { img = await shrink(f); n.img = img.image; dirty = true; mini(); $$('[data-art]', L).forEach(b => b.setAttribute('aria-pressed', false)); D('.mini').animate([{ transform: 'scale(.8)' }, { transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.3,1.600,.5,1)' }); } catch (x) { oops(x); } };
  const save = b => busy(b, async () => {
    if (!n.name.trim()) { step(0); setTimeout(() => D('#nn').focus({ preventScroll: true }), 450); throw Error('اكتب اسم البرنامج أولًا'); }
    const o = { id: ed?.id, name: n.name, day: n.day || null, time: n.time || null, place: n.place, desc: n.desc, note: n.note, a: n.a <= 3 ? null : n.a, b: n.b >= 18 ? null : n.b, g: n.g, cap: n.cap, fee: n.fee, art: n.art, q: n.q, custom: n.custom, status: n.status, opens: n.status === 'تلقائي' ? n.opens : null, closes: n.status === 'مغلق' ? null : n.closes };
    if (!ed) delete o.id; if (img !== undefined) { o.image = img && img.image; o.thumb = img && img.thumb; } const p = setProgram((await API.org('save_program', o)).program); if (img) posters.set(p.id + '/' + p.img, img.image);
    buzz([10, 40, 20]); bye(); if (ed) { after && after(); toast('حُفظ التعديل'); return; } render(); goTab(1); setTimeout(() => shareSheet(p, true), 650);
  });
  L.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if ('x' in d) return close(); if ('next' in d) return k < 3 ? step(k + 1) : save(b); dirty = true;
    if (d.art) { n.art = d.art; n.img = null; img = ed && ed.img || img ? null : undefined; press(b, $$('[data-art]', L)); mini(); } if (d.g) { n.g = d.g; press(b, $$('[data-g]', L)); } if (d.c) { n.cap = Math.min(500, Math.max(5, (n.cap || 0) + +d.c)); D('#nc').value = n.cap; sc(); show(); buzz(5); } if (d.fee) { n.fee = +d.fee; D('#fx').value = ''; press(b, $$('[data-fee]', L)); } if (d.q) { const q = +d.q, on = !n.q.includes(q); n.q = on ? [...n.q, q] : n.q.filter(x => x !== q); b.setAttribute('aria-checked', on); buzz(5); } if (d.cq) { const on = !n.custom.includes(d.cq); n.custom = on ? [...n.custom, d.cq] : n.custom.filter(x => x !== d.cq); b.setAttribute('aria-checked', on); buzz(5); } if ('nq' in d) newQ(q => { S.bank = [...(S.bank || []).filter(x => x.id !== q.id), q]; n.custom = [...new Set([...n.custom, q.id])]; bank(); }); if ('rmp' in d) wipe('programs', ed.id, ed.name, () => { dirty = false; bye(); setTimeout(() => { layers.at(-1)?.(true); refresh(); }, 120); }); if (d.wh) seg(b, i => { n.status = WH[i]; show(); const o = D(i === 1 ? '[data-op]' : '[data-cl]'); if (!o.hidden) o.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); });
  });
  const bank = () => { D('[data-bk1]').innerHTML = (S.bank || []).map(q => `<div class="opt"><span class="grow">${esc(q.text)}<br><small>عن ${q.about}${q.kind === 'اختيار' ? '، ' + esc(q.options.join('، ')) : ''}</small></span><button class="sw" role="switch" data-cq="${q.id}" aria-label="${esc(q.text)}" aria-checked="${n.custom.includes(q.id)}"></button></div>`).join(''); };
  bank(); mini(); sc(); show(); dot(); app.append(L); pushL(close); calm || L.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.22,.9,.24,1)' });
}
function shareSheet(p, fresh) {
  const s = sheet(`<h2>${fresh ? `أُنشئ ${esc(p.name)}` : esc(p.name)}</h2><div class="shot">${pic(p)}</div>${S.paused || !p.open ? `<p class="dua">${S.paused ? 'كل التسجيلات موقوفة الآن.' : p.soon ? 'يُفتح التسجيل ' + esc(when(p.opens)) + '.' : 'التسجيل مغلق الآن، ومن يفتح الرابط يجد: ' + esc(T('no_program'))}</p>` : ''}<a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(`*${p.name}*\n${T('cover')}\n${urlOf(p)}`)}">${I('wa')}أرسله في واتساب</a><div class="two"><button class="btn ln sm" style="width:100%" data-cp>${I('link')}انسخ الرابط</button><button class="btn ln sm" style="width:100%" data-pv>${I('eye')}جرّب الفورم</button></div><button class="lnk" data-pm style="text-align:center">انسخ الرابط الدائم، يصلح لكل البرامج</button>`);
  s.$('[data-cp]').onclick = () => copy(p); s.$('[data-pm]').onclick = () => copyText(HOME, 'نُسخ الرابط الدائم'); s.$('[data-pv]').onclick = () => { s.close(); setTimeout(() => parent(p), 60); };
}
function newQ(done) {
  let about = 'الولي', kind = 'نص'; const s = sheet(`<h2>سؤال جديد</h2><label class="f"><span>السؤال كما يقرؤه الولي</span><input class="in" id="qt" maxlength="120" placeholder="مثال: ما مهنتك؟" autocomplete="off"></label><div><span class="lb">عن من؟</span><div class="g3 yn">${['الولي', 'الطفل'].map(x => `<button data-ab="${x}" aria-pressed="${x === about}">${x}</button>`).join('')}</div></div><div><span class="lb">كيف يجيب؟</span><div class="g3">${[['نص', 'يكتب'], ['نعم أو لا', 'نعم أو لا'], ['اختيار', 'يختار']].map(([v, t]) => `<button data-kn="${v}" aria-pressed="${v === kind}">${t}</button>`).join('')}</div></div><label class="f" data-op hidden><span>الخيارات، كل خيار في سطر</span><textarea class="in" id="qo"></textarea></label><button class="btn" data-sv>أضف السؤال</button>`);
  s.el.onclick = e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.ab) { about = d.ab; press(b, s.$$('[data-ab]')); } if (d.kn) { kind = d.kn; press(b, s.$$('[data-kn]')); s.$('[data-op]').hidden = kind !== 'اختيار'; } if ('sv' in d) busy(b, async () => { const j = await API.org('question_save', { text: s.$('#qt').value, about, kind, options: kind === 'اختيار' ? s.$('#qo').value.split('\n').map(x => x.trim()).filter(Boolean) : [] }); s.close(); done(j.question); }); };
}

/* ---------- الأسر: بحث وتعديل وحذف ---------- */
let famQ = '', famGap = false, famT, famSeen = '';
function famPane() { if (!S.me.admin || $('#p4').dataset.h) return; $('#p4').dataset.h = 1; $('#p4').innerHTML = `<div class="head"><h1 class="grow">الأسر</h1></div><div class="plist"><label class="srch">${I('find')}<input class="in" id="fq" placeholder="اسم الولي أو الطفل أو الرقم" autocomplete="off" enterkeyhint="search"></label><div class="hs"><button class="chip" data-gp="0" aria-pressed="true">الكل</button><button class="chip" data-gp="1" aria-pressed="false">بياناتها ناقصة</button></div><div class="gap" data-fl1 style="gap:9px">${'<div class="kid sk"></div>'.repeat(5)}</div></div>`; $('#fq').oninput = e => { famQ = e.target.value; clearTimeout(famT); famT = setTimeout(famLoad, 250); }; $('#p4 .hs').onclick = e => { const b = e.target.closest('button'); if (!b) return; famGap = b.dataset.gp === '1'; press(b, $$('#p4 .chip')); famLoad(); }; }
const nk = n => !n ? 'بلا أبناء' : n === 1 ? 'طفل واحد' : n === 2 ? 'طفلان' : n < 11 ? n + ' أطفال' : n + ' طفلًا';
async function famLoad() {
  const k = famQ + famGap; try { const j = await API.org('families', { q: famQ, gaps: famGap }); if (k !== famQ + famGap) return; const c = $$('#p4 .chip'); c[0].textContent = `الكل ${j.total}`; c[1].textContent = `بياناتها ناقصة ${j.gaps}`;
    $('[data-fl1]').innerHTML = j.rows.map(f => `<button class="kid row tap fr" data-fam="${f.id}" style="width:100%"><span class="av" style="--c:${hue(f.id)}">${esc((f.name || '؟')[0])}</span><span class="grow"><h3>${esc(f.name)}</h3><small>${nk(f.kids)}، <span class="ltr">${esc(tel(f.phone))}</span></small></span>${f.gap ? '<span class="st w">ناقصة</span>' : I('go')}</button>`).join('') + (j.rows.length === 80 ? '<p class="nota">تظهر أول 80 أسرة. اكتب في البحث لتجد غيرها.</p>' : '') || '<div class="card" style="text-align:center"><h3>لا أسرة بهذا البحث</h3></div>'; } catch (e) { oops(e); }
}
async function wipe(t, id, name, done) {
  let n; try { n = await API.org('wipe_info', { t, id }); } catch (e) { return oops(e); }
  const l = [[n.programs, 'البرنامج نفسه'], [n.families, 'ملف الأسرة'], [n.children, n.children === 1 ? 'طفل واحد' : nk(n.children)], [n.registrations, n.registrations === 1 ? 'تسجيل واحد' : n.registrations === 2 ? 'تسجيلان' : n.registrations < 11 ? n.registrations + ' تسجيلات' : n.registrations + ' تسجيلًا']].filter(x => x[0]).map(x => `<li>${x[1]}</li>`).join('');
  const s = sheet(`<h2>حذف ${esc(name)}</h2><p>سيُحذف نهائيًا من التطبيق والشيت:</p><ul class="wl">${l}</ul><button class="btn red" data-ok>${I('bin')}احذف نهائيًا</button><button class="btn ln" data-no>تراجع</button>`);
  s.$('[data-no]').onclick = () => s.close(); s.$('[data-ok]').onclick = e => { const b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'اضغط مرة أخرى للتأكيد'; return buzz([20, 40, 20]); } busy(b, async () => { await API.org('wipe', { t, id }); s.close(); toast('حُذف ' + name); setTimeout(done, 60); }); };
}
async function family(q, after) {
  let f; try { [{ family: f }] = await Promise.all([API.org('family_get', q), kl()]); } catch (e) { return oops(e); }
  const L = document.createElement('div'); L.className = 'layer'; let ch = false; const miss = v => v ? esc(v) : '<span class="st w">ناقص</span>', row = (a, b) => `<div class="opt"><small class="grow">${a}</small><b>${b}</b></div>`;
  const draw = () => { L.innerHTML = `<div class="bar"><button class="ib tap" data-x aria-label="رجوع">${I('back')}</button></div><div class="dsc" style="padding:calc(74px + env(safe-area-inset-top)) 20px 40px"><div class="gap"><h1>${esc([f.name, f.surname].filter(Boolean).join(' '))}</h1><div class="card">${row('الهاتف', `<span class="ltr">${esc(tel(f.phone))}</span>`)}${row('اسم والد الولي', miss(f.father))}${row('تاريخ الميلاد', miss(f.dob))}${row('العشيرة', miss(f.clan))}${f.area ? row('السكن في العاصمة', esc(f.area)) : ''}${f.answers.filter(a => !a.child).map(a => row(esc(a.q), esc(a.v))).join('')}${f.notes ? row('ملاحظات', esc(f.notes)) : ''}<button class="btn ln" data-ef>${I('pen')}عدّل معلومات الولي</button></div>
    ${f.kids.map(k => `<div class="card"><div class="row"><span class="av" style="--c:${hue(k.id)}">${esc((k.name || '؟')[0])}</span><div class="grow"><h3>${esc(k.name || 'طفل بلا اسم')}</h3><small>${yrs(k.age)}${k.g ? '، ' + (k.g === 'ذكر' ? 'ولد' : 'بنت') : ''}${k.rel !== 'ابن' ? '، ' + k.rel : ''}</small></div></div>${row('تاريخ الميلاد', miss(k.dob))}${row('المستوى', miss(k.level || (k.ns && 'لم يدخل المدرسة بعد')))}${row('المدرسة القرآنية', miss(k.school))}${f.answers.filter(a => a.child === k.id).map(a => row(esc(a.q), esc(a.v))).join('')}${k.progs.length ? `<small>شارك في (اضغط على برنامج لحذف التسجيل)</small><div class="fac" style="margin:6px 0 10px">${k.progs.map(r => `<button class="chip" data-rr="${r.reg}" data-nm="${esc(r.name)}">${esc(r.name)}${r.state !== 'مسجل' ? '، ' + r.state : ''}</button>`).join('')}</div>` : ''}<div class="two"><button class="btn ln sm" style="width:100%" data-ek="${k.id}">${I('pen')}عدّل</button><button class="btn red sm" style="width:100%" data-dk="${k.id}">${I('bin')}احذف الطفل</button></div></div>`).join('')}<button class="btn red" data-df>${I('bin')}احذف الأسرة كلها</button></div></div>`; };
  const close = () => { if (!popL(close)) return; if (ch) { famLoad(); after && after(); refresh().catch(() => { }); } const e = () => L.remove(); calm ? e() : L.animate([{ transform: 'none' }, { transform: 'translateX(-105%)' }], { duration: 320, easing: 'cubic-bezier(.4,0,.7,.4)' }).onfinish = e; };
  const again = async () => { ch = true; try { f = (await API.org('family_get', { id: f.id })).family; draw(); } catch { close(); } };
  const edit = (title, h, act, vals) => { const s = sheet(`<h2>${title}</h2>${h}<button class="btn" data-sv>احفظ</button>`); ['#e1', '#e2', '#e3'].forEach(q => { s.$(q).dataset.ar = 'n'; }); s.$('[data-sv]').onclick = e => arStop(s.el) || busy(e.currentTarget, async () => { f = (await API.org(act, vals(s))).family; ch = true; s.close(); draw(); toast('حُفظ التعديل'); }); return s; };
  const inp = (id, l, v, x = '') => `<label class="f"><span>${l}</span><input class="in" id="${id}" value="${esc(v)}" autocomplete="off" ${x}></label>`, sel = (id, l, a, v) => `<label class="f"><span>${l}</span><select class="in" id="${id}"><option value=""></option>${[...new Set([...a, ...(v ? [v] : [])])].map(x => `<option ${x === v ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></label>`;
  L.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if ('x' in d) close();
    if ('ef' in d) { const s = edit('معلومات الولي', `<div class="two">${inp('e1', 'اللقب', f.surname)}${inp('e2', 'الاسم', f.name)}</div>${inp('e3', 'اسم والد الولي', f.father)}${inp('e4', 'الهاتف', f.phone, 'data-tel inputmode="tel" style="direction:ltr;text-align:right"')}<div><span class="lb">تاريخ الميلاد</span>${dobSel('e5', new Date().getFullYear() - 16, 1930, f.dob || '')}</div>${sel('e6', 'العشيرة', [...new Set(KL.surnames.map(x => x[1]).filter(Boolean))].sort(), f.clan)}${inp('e7', 'السكن في العاصمة', f.area)}${inp('e8', 'ملاحظات', f.notes)}`, 'family_put', s => ({ id: f.id, surname: s.$('#e1').value, name: s.$('#e2').value, father: s.$('#e3').value, phone: s.$('#e4').value, dob: dobVal(s.$('#e5')), clan: s.$('#e6').value, area: s.$('#e7').value, notes: s.$('#e8').value })); }
    if (d.ek) { const k = f.kids.find(x => x.id === d.ek); edit('معلومات الطفل', `${inp('e1', 'الاسم', k.name)}<div class="two">${inp('e2', 'اسم الأب', k.father)}${inp('e3', 'اللقب', k.surname)}</div>${sel('e4', 'الجنس', ['ذكر', 'أنثى'], k.g)}<div><span class="lb">تاريخ الميلاد</span>${dobSel('e5', new Date().getFullYear() - 1, new Date().getFullYear() - 25, k.dob || '')}</div>${sel('e6', 'المستوى', KL.levels, k.level)}${sel('e7', 'المدرسة القرآنية', KL.schools, k.school)}`, 'child_put', s => ({ id: k.id, name: s.$('#e1').value, father: s.$('#e2').value, surname: s.$('#e3').value, g: s.$('#e4').value, dob: dobVal(s.$('#e5')), level: s.$('#e6').value, school: s.$('#e7').value })); }
    if (d.dk) wipe('children', d.dk, f.kids.find(x => x.id === d.dk).name || 'طفل بلا اسم', again); if (d.rr) wipe('registrations', d.rr, 'التسجيل في ' + d.nm, again); if ('df' in d) wipe('families', f.id, 'أسرة ' + [f.name, f.surname].filter(Boolean).join(' '), () => { ch = true; close(); });
  });
  draw(); app.append(L); pushL(close); calm || L.animate([{ transform: 'translateX(-100%)' }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.22,.9,.24,1)' }); edgeBack(L, close);
}
let KL = null; const kl = async () => KL || (KL = await API.org('lists').then(j => ({ surnames: j.surnames || [], schools: j.schools || [], levels: j.levels || [] })));

/* ---------- المستخدمون ---------- */
const linkOf = t => ROOT + '#i=' + t;
function inviteSheet(name, t) { const m = `السلام عليكم ${name}، هذا رابط دخولك إلى تطبيق تزعمي. افتحه واختر رمزك. يعمل مرة واحدة، فلا ترسله إلى أحد:\n${linkOf(t)}`, s = sheet(`<h2>رابط دخول ${esc(name)}</h2><p>أرسله إليه وحده. يفتحه ويختار رمزه، ثم لا يعمل الرابط مرة ثانية. صالح سبعة أيام.</p><a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(m)}">${I('wa')}أرسله في واتساب</a><button class="btn ln" data-cp>${I('link')}انسخ الرابط</button>`); s.$('[data-cp]').onclick = () => copyText(linkOf(t), 'نُسخ الرابط'); }
function user(id) {
  const u = S.users.find(x => x.id === id) || { name: '', perms: ['attendance'], active: true }, nw = !id, pr = new Set(u.perms);
  const s = sheet(`<h2>${nw ? 'مستخدم جديد' : esc(u.name)}</h2>${u.admin ? '<p class="nota">المدير العام يملك كل الصلاحيات، ولا يمكن إيقافه.</p>' : `<label class="f"><span>الاسم واللقب</span><input class="in" id="un" value="${esc(u.name)}" autocomplete="off" maxlength="40"></label>`}<div>${PERM.map(([k, t]) => `<div class="opt"><span class="grow">${t}</span><button class="sw" role="switch" data-pm="${k}" aria-label="${t}" aria-checked="${!!u.admin || pr.has(k)}" ${u.admin ? 'disabled style="opacity:.6"' : ''}></button></div>`).join('')}</div>${u.admin ? '' : `<button class="btn" data-sv>${nw ? 'أضفه وأنشئ رابط دخوله' : 'احفظ'}</button>`}${nw || u.admin ? '' : `<div class="two"><button class="btn ln sm" style="width:100%" data-rs>${u.ready ? 'رمز جديد' : 'رابط الدخول'}</button><button class="btn ln sm" style="width:100%" data-ac>${u.active ? 'أوقفه' : 'أعده'}</button></div>`}`);
  s.el.onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.pm) { pr.has(d.pm) ? pr.delete(d.pm) : pr.add(d.pm); b.setAttribute('aria-checked', pr.has(d.pm)); buzz(5); }
    const end = async t => { s.close(); await refresh(); people(); if (t) toast(t); };
    if ('sv' in d) busy(b, async () => { const v = s.$('#un').value.trim(), j = await API.org('save_user', { ...(id && { id }), name: v, perms: [...pr] }); await end(nw ? '' : 'حُفظت الصلاحيات'); if (j.invite) setTimeout(() => inviteSheet(v, j.invite), 300); });
    if ('rs' in d) { if (u.ready && !d.sure) { d.sure = 1; b.textContent = 'تأكيد: رمزه الحالي سيتوقف'; return; } busy(b, async () => { const j = await API.org('reset_user', { id }); await end(); setTimeout(() => inviteSheet(u.name, j.invite), 300); }); }
    if ('ac' in d) busy(b, async () => { await API.org('active_user', { id, active: !u.active }); await end(u.active ? `أُوقف ${u.name}` : `عاد ${u.name}`); });
  };
}
function codeSheet() { const s = sheet(`<h2>غيّر رمزي</h2><label class="f"><span>الرمز الحالي</span><input class="in" type="password" id="c0" autocomplete="current-password"></label><label class="f"><span>الرمز الجديد، ستة أحرف أو أرقام على الأقل</span><input class="in" type="password" id="c1" autocomplete="new-password"></label><button class="btn">احفظ الرمز</button>`); s.$('.btn').onclick = e => busy(e.currentTarget, async () => { await API.org('code', { old: s.$('#c0').value, new: s.$('#c1').value }); s.close(); toast('تغيّر رمزك'); }); }

/* ---------- فورم الولي ---------- */
const MON = 'جانفي فيفري مارس أفريل ماي جوان جويلية أوت سبتمبر أكتوبر نوفمبر ديسمبر'.split(' ');
const dobSel = (id, y0, y1, v = '') => { const [y, m, d] = v ? v.split('-').map(Number) : [], o = (a, s) => a.map(x => `<option value="${x[0]}" ${x[0] === s ? 'selected' : ''}>${x[1]}</option>`).join(''), R = (a, b) => Array.from({ length: Math.abs(b - a) + 1 }, (_, i) => a + (b > a ? i : -i)); return `<div class="three" id="${id}"><select class="in num" aria-label="اليوم"><option value="">يوم</option>${o(R(1, 31).map(x => [x, x]), d)}</select><select class="in" aria-label="الشهر"><option value="">شهر</option>${o(MON.map((x, i) => [i + 1, x]), m)}</select><select class="in num" aria-label="السنة"><option value="">سنة</option>${o(R(y0, y1).map(x => [x, x]), y)}</select></div>`; };
const dobVal = e => { const [d, m, y] = $$('select', e).map(s => +s.value); if (!d || !m || !y) return null; const t = new Date(y, m - 1, d); return t.getDate() === d ? `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}` : null; };
const pick = (k, a, v) => `<div class="g3 ${a.length % 3 ? 'yn' : ''}">${a.map(t => `<button type="button" data-yn="${k}" data-v="${esc(t)}" aria-pressed="${v === t}">${esc(t)}</button>`).join('')}</div>`;
const lvl = (dob, n) => { const w = new Date(), i = w.getFullYear() - (w.getMonth() < 8 ? 1 : 0) - +dob.slice(0, 4) - 6; return i >= 0 && i < n ? i + 1 : 0; }; // المستوى المعتاد لسنّه
const yn = (k, a, b, v) => `<div class="g3 yn">${[a, b].map((t, i) => `<button type="button" data-yn="${k}" data-v="${i ? 'لا' : 'نعم'}" aria-pressed="${v === (i ? 'لا' : 'نعم')}">${t}</button>`).join('')}</div>`;
// اقتراح الألقاب مع تجاهل الهمزة والشدة
const surnames = (inp, box, all, cb) => { inp.oninput = () => { const n = norm(inp.value), a = all(); box.innerHTML = n.length < 2 ? '' : [...new Set(a.filter(x => norm(x[0]).includes(n)).sort((x, y) => norm(y[0]).startsWith(n) - norm(x[0]).startsWith(n)).map(x => x[0]))].slice(0, 8).map(x => `<button type="button" class="chip" data-sn="${esc(x)}">${esc(x)}</button>`).join(''); cb && cb(); }; box.onclick = e => { const b = e.target.closest('[data-sn]'); if (b) { inp.value = b.dataset.sn; arHint(inp); box.innerHTML = ''; buzz(5); cb && cb(true); } }; };
// معاينة المنظم: الشاشات نفسها، بأسماء تجريبية ولا يُحفظ شيء
const demoApi = p => { let id = 9; const kids = [['يونس', 9], ['إياد', 7], ['سيرين', 4]].map(([name, age], i) => ({ id: 'D' + i, name, age, g: i > 1 ? 'أنثى' : 'ذكر', mine: true })), fit = k => k.no = p.g === 'ذكور' && k.g === 'أنثى' ? 'البرنامج للذكور' : p.g === 'إناث' && k.g === 'ذكر' ? 'البرنامج للإناث' : p.a != null && k.age < p.a ? `البرنامج من ${p.a} سنوات` : p.b != null && k.age > p.b ? `البرنامج إلى ${p.b} سنة` : null; kids.forEach(fit); const bq = w => (S.bank || []).filter(q => (p.custom || []).includes(q.id) && q.about === w); kids.forEach(k => k.ask = bq('الطفل')); const view = () => ({ known: true, name: 'أحمد', ask: bq('الولي'), kids: kids.map(k => ({ ...k })) });
  return { has: () => false, enter: async () => view(), out() { }, run: async (d, a) => { if (d === 'lists') return kl(); if (d === 'child') { if (!a.name || !a.dob) throw Error('اكتب اسم الطفل وتاريخ ميلاده'); const k = { id: 'D' + id++, name: a.name, age: new Date().getFullYear() - +a.dob.slice(0, 4), g: a.g, mine: true, ask: bq('الطفل') }; fit(k); kids.unshift(k); return { ...view(), child: k.id }; } if (d === 'submit') { a.kids.forEach(i => kids.find(k => k.id === i).in = 'مسجل'); return { ...view(), done: a.kids.map(i => ({ id: i, name: kids.find(k => k.id === i).name, state: 'مسجل' })) }; } if (d === 'cancel') kids.find(k => k.id === a.id).in = null; return view(); } }; };
function parent(p, live) {
  const X = live ? { has: () => !!API.get('tzForm'), enter: async a => { const j = await API.enter(p.id, a); if (j.token) API.set('tzForm', j.token); return j; }, run: (d, a) => API.form(p.id, d, a).catch(e => { if (e.auth) API.set('tzForm', null); throw e; }), out: () => { API.form(p.id, 'out').catch(() => { }); API.set('tzForm', null); } } : demoApi(p);
  const L = document.createElement('div'); L.className = 'layer'; L.id = 'form'; const F = { pick: new Set, extra: [], keys: {}, run: {}, care: {}, photo: {}, info: {}, cust: {}, help: null, amt: 0, ex: false }; let V = null, lists = null, st = [], n0 = Math.min(p.n, wins(p));
  L.innerHTML = `<div class="bg">${Art.scene({ n: wins(p), lit: Math.min(p.n, 110), p: .2, h: 250 })}</div><div class="bar"><button class="ib tap" data-bk aria-label="رجوع">${I('back')}</button><span class="ib" style="width:auto;padding:0 12px">${logo.replace('class="logo"', 'class="logo" style="width:54px"')}</span></div>`;
  const D = s => $(s, st.at(-1).el), full = p.cap && p.n >= p.cap, get = async () => lists || (lists = await X.run('lists'));
  const sun = () => { D('h1') && L.scrollTo(0, 0); $('.sun', L).style.setProperty('--sy', 150 - (.2 + Math.min(4, st.length - 1) * .2) * 92 + 'px'); $('[data-bk]', L).style.visibility = st.length > 1 || !live ? '' : 'hidden'; };
  const go = (html, on, center) => { // شاشة جديدة تنزلق، والرجوع يعيد ما قبلها كما كان
    const el = document.createElement('div'); el.className = 'fs nx'; el.innerHTML = `<div class="box ${center || ''}">${html}</div>`; $('.bg', L).after(el); el.offsetHeight; const o = st.at(-1); if (o) { o.el.className = 'fs pv'; o.el.inert = true; } el.className = 'fs'; buzz(6);
    const back = () => { if (!popL(back)) return; const s = st.pop(), q = st.at(-1); s.el.className = 'fs nx'; s.el.inert = true; setTimeout(() => s.el.remove(), 560); q.el.inert = false; q.el.className = 'fs'; q.again && q.again(); sun(); };
    st.push({ el, back }); if (o) pushL(back); el.addEventListener('click', e => { const b = e.target.closest('button'); if (b && on) on(b, b.dataset, e); }); sun(); return st.at(-1);
  };
  const close = () => { if (!popL(close)) return; if (calm) return L.remove(); L.animate([{ transform: 'none' }, { transform: 'translateY(105%)' }], { duration: 340, easing: 'cubic-bezier(.5,0,.8,.4)' }).onfinish = () => L.remove(); };
  $('.bar', L).onclick = e => { if (e.target.closest('[data-bk]')) st.length > 1 ? st.at(-1).back() : live || close(); };

  /* الإعلان */
  const shut = live && !p.open;
  const cover = () => go(`<div class="cover">${pic(p)}</div><h1>${esc(p.name)}</h1><p style="white-space:pre-line">${esc(p.desc || T('cover'))}</p><div class="fac"><span>${esc(dayOf(p))}</span>${p.time ? `<span class="num">${esc(p.time)}</span>` : ''}${p.place ? `<span>${esc(p.place)}</span>` : ''}${ages(p) ? `<span>${ages(p)}</span>` : ''}${p.g !== 'الكل' ? `<span>${p.g}</span>` : ''}${p.cap && !shut && !full ? `<span>${(n => n === 1 ? 'بقي مكان واحد' : n === 2 ? 'بقي مكانان' : n < 11 ? `بقيت ${n} أماكن` : `بقي ${n} مكانًا`)(left(p))}</span>` : ''}</div>
    ${live ? '' : '<p class="dua">معاينة بأسماء تجريبية، ولا يُسجَّل فيها أحد.</p>'}${shut ? `<p class="dua">${p.soon ? 'يُفتح التسجيل ' + esc(when(p.opens)) : esc(T('closed'))}</p>` : `${full ? '<p class="dua">اكتملت الأماكن. سجّل، وسنضعك في قائمة الانتظار.</p>' : ''}<button class="btn" data-n>سجّل أبناءك</button>`}<p class="nota">ملاحظة: ${esc(p.note || T('audience_note'))}</p>`,
    b => 'n' in b.dataset && (X.has() ? busy(b, async () => { try { V = await X.run('view'); V.known ? kids() : fam(); } catch (e) { if (!e.auth) throw e; who(); } }) : who()));

  /* رقم الواتساب وتاريخ ميلاد الولي */
  const Y = new Date().getFullYear();
  const who = () => { go(`<h1>${esc(T('login'))}</h1><label class="f"><span>رقم الواتساب</span><input class="in num" id="ft" data-tel type="tel" inputmode="tel" autocomplete="tel" placeholder="مثال: 0661234567" style="direction:ltr;text-align:right"></label><div><span class="lb">تاريخ ميلاد الولي</span>${dobSel('fd', Y - 18, 1940)}</div><p class="err" role="alert"></p><button class="btn" data-n>التالي</button><p class="nota">${esc(T('first_time'))}</p>`,
    b => 'n' in b.dataset && busy(b, () => enter())); if (!live) { D('#ft').value = '0555 00 00 00'; $$('#fd select', L).forEach((s, i) => s.selectedIndex = [5, 3, 20][i]); } };
  const fail = m => { const e = D('.err'); e.textContent = m; e.scrollIntoView({ block: 'nearest' }); buzz([30, 40, 30]); };
  const enter = async proof => {
    const w = st.find(s => $('#fd', s.el)).el, phone = digits($('#ft', w).value), dob = dobVal($('#fd', w)); D('.err').textContent = ''; if (!phone) return fail('اكتب رقم الواتساب أولًا'); if (!telOK(phone)) { telHint($('#ft', w), true); return $('#ft', w).focus(); } if (!dob) return fail('اختر اليوم والشهر والسنة');
    try { const j = await X.enter({ phone, dob, proof }); if (j.verify) return verify(j.verify); V = j; if (proof) st.at(-1).back(); j.known ? kids() : fam(); } catch (e) { fail(e.message); }
  };
  const verify = k => go(`<h1>نعرف أسرتك من برامج سابقة</h1><p>نتأكد فقط، حتى لا يرى أبناءك غيرك.</p>${k === 'dob' ? `<div><span class="lb">تاريخ ميلاد أحد أبنائك الذين شاركوا</span>${dobSel('vd', Y - 2, Y - 22)}</div>` : '<label class="f"><span>اسم أحد أبنائك الذين شاركوا</span><input class="in" id="vn" data-ar="n" autocomplete="off"></label>'}<p class="err" role="alert"></p><button class="btn" data-n>هذه أسرتي</button>`,
    b => 'n' in b.dataset && !arStop(st.at(-1).el) && busy(b, async () => { const v = k === 'dob' ? dobVal(D('#vd')) : D('#vn').value.trim(); if (!v) return fail(k === 'dob' ? 'اختر اليوم والشهر والسنة' : 'اكتب الاسم'); await enter(v); }));

  /* أسرة جديدة */
  const fam = () => {
    let clan = ''; go(`<h1>أهلًا بكم معنا لأول مرة</h1><p>هذه معلومات <b>الولي</b>، الأب أو من ينوب عنه. أما الأطفال ففي الشاشة التالية. اكتب الأسماء <b>بالعربية</b>.</p><div><label class="f"><span>لقب الولي</span><input class="in" id="gs" data-ar="n" autocomplete="off"></label><div class="hs" data-sg></div><div data-cl class="gap" hidden></div></div><label class="f"><span>اسم الولي</span><input class="in" id="gn" data-ar="n" autocomplete="off"></label><label class="f"><span>اسم والد الولي (جدّ الطفل)</span><input class="in" id="gf" data-ar="n" autocomplete="off"></label><p class="err" role="alert"></p><button class="btn" data-n>التالي</button>`,
      (b, d) => { if (d.cn) { clan = d.cn; press(b, $$('[data-cn]', L)); } if ('n' in d) busy(b, async () => { const q = D('[data-cl]'); if (arStop(st.at(-1).el)) return; if (!q.hidden && !clan) return fail('اختر عشيرتك'); try { const j = await X.run('family', { surname: D('#gs').value, name: D('#gn').value, father: D('#gf').value, clan }); V = j; const me = st.at(-1); kids(); drop(me); } catch (e) { fail(e.message); } }); });
    get().catch(() => { }); const box = D('[data-cl]'); surnames(D('#gs'), D('[data-sg]'), () => lists?.surnames || [], () => { const n = norm(D('#gs').value), c = [...new Set((lists?.surnames || []).filter(x => norm(x[0]) === n).map(x => x[1]))]; clan = ''; box.hidden = c.length < 2; box.innerHTML = c.length < 2 ? '' : `<span class="lb" style="margin:10px 0 -8px">هذا اللقب في عشيرتين، ما عشيرتك؟</span><div class="g3 yn">${c.map(x => `<button type="button" data-cn="${esc(x)}" aria-pressed="false">${esc(x)}</button>`).join('')}</div>`; });
  };
  const drop = s => { const i = st.indexOf(s); if (i < 0) return; st.splice(i, 1); const k = layers.indexOf(s.back); if (k >= 0) { layers.splice(k, 1); skip++; history.back(); } setTimeout(() => s.el.remove(), 600); };

  /* الأبناء */
  const all = () => [...V.kids, ...F.extra.filter(x => !V.kids.some(k => k.id === x.id))];
  const kcard = (k, i) => { const on = F.pick.has(k.id), sub = k.in ? (k.in === 'انتظار' ? 'في قائمة الانتظار' : 'مسجّل في هذا البرنامج') : k.no === 'أكمل' ? 'اضغط لإكمال معلوماته' : (k.age != null ? yrs(k.age) : '') + (k.no ? `، ${k.no}` : ''); return `<button class="ch ${k.no && !k.in && k.no !== 'أكمل' ? 'off' : ''} ${k.in ? 'in' : ''}" data-kd="${k.id}" aria-pressed="${on}"><span class="av" style="--c:${CO[i % 6]}">${esc((k.name || '؟')[0])}</span><span class="grow"><h3>${esc(k.name || 'طفل بلا اسم')}</h3><small>${esc(sub)}</small></span><span class="ck">${I(k.in ? 'ok' : k.no ? 'pen' : 'ok')}</span></button>`; };
  const drawK = () => { const a = all(), b = D('[data-ks]'); if (!b) return; b.innerHTML = a.map(kcard).join(''); const n = F.pick.size, t = D('[data-n]'); t.disabled = !n; t.textContent = nx(n); const ad = D('[data-ad]'); if (a.length) ad.innerHTML = I('plus') + 'أضف طفلًا آخر'; };
  const nx = n => n < 2 ? 'التالي' : n === 2 ? 'التالي مع طفلين' : `التالي مع ${n} أطفال`;
  const kids = () => {
    const nw = !V.kids.length; go(`<h1>${esc(nw ? `أهلًا ${V.name}، من سيشاركنا؟` : T('welcome'))}</h1><div class="gap" data-ks style="gap:10px"></div><button class="btn ln" data-ad>${I('plus')}${nw ? 'أضف طفلك الأول' : 'أضف طفلًا آخر'}</button><button class="btn" data-n disabled>التالي</button>${live ? '<button class="lnk" data-out style="text-align:center">لست صاحب هذه الأسرة؟ ادخل برقم آخر</button>' : ''}`, (b, d) => {
      if (d.kd) { const k = all().find(x => x.id === d.kd); if (k.in) return regd(k); if (k.no) return k.mine ? child(k) : toast(k.no); F.pick.has(k.id) ? F.pick.delete(k.id) : F.pick.add(k.id); buzz(8); const on = F.pick.has(k.id); b.setAttribute('aria-pressed', on); const n = F.pick.size, t = D('[data-n]'); t.disabled = !n; t.textContent = nx(n); }
      if ('ad' in d) child(); if ('n' in d) next(b); if ('out' in d) { X.out(); V = null; F.pick.clear(); F.extra = []; const old = st.slice(1); st = st.slice(0, 1); unwind(old.length).then(() => { old.forEach(s => { s.el.className = 'fs nx'; setTimeout(() => s.el.remove(), 560); }); st[0].el.inert = false; st[0].el.className = 'fs'; sun(); }); }
    }).again = drawK; drawK(); if (nw) setTimeout(child, 500);
  };
  const regd = k => { const s = sheet(`<div class="row"><span class="av">${esc(k.name[0])}</span><div class="grow"><h2>${esc(k.name)}</h2><small>${k.in === 'انتظار' ? 'في قائمة الانتظار، نخبرك فور توفر مكان' : 'مسجّل في ' + esc(p.name)}</small></div></div><button class="btn ln" data-c>لن يستطيع الحضور، ألغِ تسجيله</button>`); s.$('[data-c]').onclick = e => busy(e.currentTarget, async () => { V = await X.run('cancel', { id: k.id }); F.extra.forEach(x => { if (x.id === k.id) x.in = null; }); s.close(); drawK(); toast(`أُلغي تسجيل ${k.name}، نراه في برنامج آخر`); }); };
  const child = async k => {
    k = k && k.id ? k : null; let rel = k ? 'ابن' : '', g = k?.g || '', touched = !!k?.level; try { await get(); } catch (e) { return oops(e); }
    const s = sheet(`<h2>${k ? `${k.no === 'أكمل' ? 'أكمل' : 'صحّح'} معلومات ${esc(k.name || 'الطفل')}` : 'طفل جديد'}</h2>${k && k.no !== 'أكمل' ? `<p class="dua">${esc(k.no)}. إن كان تاريخ ميلاده خطأ فصحّحه هنا.</p>` : ''}${k ? '' : `<div><span class="lb">ما صلتك بالطفل؟</span><div class="g3">${[['ابن', 'من أبنائي'], ['كفالة', 'في كفالتي'], ['قريب', 'قريبي']].map(([v, t]) => `<button type="button" data-rl="${v}" aria-pressed="${v === rel}">${t}</button>`).join('')}</div></div>`}
      <label class="f"><span>اسم الطفل</span><input class="in" id="kn" data-ar="n" value="${esc(k?.name)}" autocomplete="off"></label><div><span class="lb">ولد أم بنت؟</span><div class="g3 yn">${[['ذكر', 'ولد'], ['أنثى', 'بنت']].map(([v, t]) => `<button type="button" data-g="${v}" aria-pressed="${g === v}">${t}</button>`).join('')}</div></div><div><span class="lb">تاريخ ميلاده</span>${dobSel('kd', Y - 2, Y - 20, k?.dob)}</div>
      <div data-xr class="gap" hidden><div><label class="f"><span>لقب الطفل</span><input class="in" id="ks" data-ar="n" autocomplete="off"></label><div class="hs" data-sg></div></div><label class="f"><span>اسم أبيه</span><input class="in" id="kf" data-ar="n" autocomplete="off"></label><label class="f" data-tl><span>هاتف أبيه، اتركه فارغًا إن لم تعرفه</span><input class="in num" id="kt" data-tel type="tel" inputmode="tel" style="direction:ltr;text-align:right"></label></div>
      <label class="f"><span>مستواه الدراسي</span><select class="in" id="kl"><option value="">لم يدخل المدرسة بعد</option>${lists.levels.map(x => `<option ${x === k?.level ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></label><label class="f"><span>مدرسته القرآنية</span><select class="in" id="kc"><option value="">اختر من القائمة</option>${lists.schools.map(x => `<option ${x === k?.school ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></label><p class="err" role="alert"></p><button class="btn" data-sv>${k ? 'احفظ' : 'أضفه'}</button>`);
    surnames(s.$('#ks'), s.$('[data-sg]'), () => lists.surnames); s.$('#kl').onchange = () => touched = true;
    s.$('#kd').onchange = () => { const v = dobVal(s.$('#kd')); if (v && !touched) s.$('#kl').selectedIndex = lvl(v, lists.levels.length); };
    s.el.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.rl) { rel = d.rl; press(b, s.$$('[data-rl]')); s.$('[data-xr]').hidden = rel === 'ابن'; s.$('[data-tl]').hidden = rel !== 'قريب'; } if (d.g) { g = d.g; press(b, s.$$('[data-g]')); }
      if ('sv' in d) busy(b, async () => {
        const er = s.$('.err'), dob = dobVal(s.$('#kd')); er.textContent = ''; if (arStop(s.el)) return; if (!rel) return er.textContent = 'اختر صلتك بالطفل'; if (!s.$('#kn').value.trim()) return er.textContent = 'اكتب اسم الطفل'; if (!g) return er.textContent = 'اختر: ولد أو بنت'; if (!dob) return er.textContent = 'اختر يوم ميلاده وشهره وسنته'; if (!s.$('#kc').value) return er.textContent = 'اختر مدرسته القرآنية';
        try { const j = await X.run('child', { ...(k && { id: k.id }), rel, name: s.$('#kn').value, dob, g, level: s.$('#kl').value, school: s.$('#kc').value, surname: s.$('#ks').value, father: s.$('#kf').value, tel: digits(s.$('#kt').value) }); V = j; if (j.extra) { F.extra = [j.extra, ...F.extra.filter(x => x.id !== j.extra.id)]; F.keys[j.extra.id] = j.extra.key; } const c = all().find(x => x.id === j.child); if (c && !c.no && !c.in) F.pick.add(c.id); s.close(); drawK(); buzz([10, 30, 14]); if (c?.no && c.no !== 'أكمل') toast(`حُفظ ${c.name}. ${c.no}`); } catch (x) { er.textContent = x.message; er.scrollIntoView({ block: 'nearest' }); }
      });
    });
  };

  /* الأسئلة ثم المساهمة */
  const chosen = () => all().filter(k => F.pick.has(k.id));
  const next = b => { const c = chosen(), ph = c.some(k => !k.photo); p.q.length || ph || V.nofather || V.ask?.length || c.some(k => k.gap || k.ask?.length) ? busy(b, async () => { await get(); ask(c, ph); }) : pay(b); };
  const cq = (q, key) => q.kind === 'نص' ? `<input class="in" data-cf="${key}" data-ar="t" maxlength="120" autocomplete="off" value="${esc(F.cust[key])}" aria-label="${esc(q.text)}">` : pick('c:' + key, q.kind === 'اختيار' ? q.options : ['نعم', 'لا'], F.cust[key]);
  const ask = (c, ph) => {
    const many = c.length > 1, last = !p.fee, gaps = c.filter(k => k.gap), kq = c.flatMap(k => (k.ask || []).map(q => [q, k])), nm = k => many ? ` (${esc(k.name)})` : ''; go(`<h1>${esc(T('questions') || 'سؤال أخير')}</h1>
      ${V.nofather ? `<label class="f"><span>اسم والد الولي (جدّ الطفل)</span><input class="in" data-gf data-ar="n" autocomplete="off" value="${esc(F.father)}"></label>` : ''}${(V.ask || []).map(q => `<div><span class="lb">${esc(q.text)}</span>${cq(q, q.id)}</div>`).join('')}
      ${gaps.map(k => `<div class="gap" style="gap:8px"><span class="lb" style="margin:0">أين يدرس ${esc(k.name)} هذا العام؟</span><select class="in" data-lv="${k.id}" aria-label="المستوى الدراسي"><option value="">لم يدخل المدرسة بعد</option>${lists.levels.map((x, i) => `<option ${(F.info[k.id] ? F.info[k.id].level === x : k.dob && lvl(k.dob, lists.levels.length) === i + 1) ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select><select class="in" data-sc="${k.id}" aria-label="المدرسة القرآنية"><option value="">المدرسة القرآنية</option>${lists.schools.map(x => `<option ${x === (F.info[k.id]?.school || k.school) ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></div>`).join('')}${kq.map(([q, k]) => `<div><span class="lb">${esc(q.text)}${nm(k)}</span>${cq(q, q.id + ':' + k.id)}</div>`).join('')}
      ${p.q.includes(0) ? `<div class="gap"><span class="lb" style="margin:0">هل يستطيع طفلك الجري والقفز؟</span>${c.map(k => `${many ? `<small style="margin-bottom:-10px">${esc(k.name)}</small>` : ''}${yn('run:' + k.id, 'نعم', 'لا', F.run[k.id])}`).join('')}</div>` : ''}
      ${p.q.includes(1) ? `<div class="gap" style="gap:8px"><span class="lb" style="margin:0">هل هناك شيء تحب أن يعرفه المنظمون للعناية بطفلك؟ (اختياري)</span>${c.map(k => `<textarea class="in" data-care="${k.id}" maxlength="300" style="min-height:64px" placeholder="${many ? esc(k.name) + ': ' : ''}حساسية، خوف، دواء…">${esc(F.care[k.id])}</textarea>`).join('')}</div>` : ''}
      ${p.q.includes(2) ? `<div><span class="lb">هل تحب أن تساعدنا في هذا البرنامج؟</span>${yn('help', 'نعم، يسعدني', 'ليس هذه المرة', F.help)}</div>` : ''}${ph ? `<div><span class="lb">نصوّر لحظات البرنامج. هل توافق على نشر صور ${many ? 'أبنائك' : 'طفلك'}؟</span>${yn('photo', 'أوافق', 'لا أوافق', F.ph)}</div>` : ''}<p class="err" role="alert"></p><button class="btn" data-n>${last ? 'أكّد التسجيل' : 'التالي'}</button>`,
      (b, d) => {
        const E = st.at(-1).el; if (d.yn) { press(b, $$(`[data-yn="${d.yn}"]`, E)); const [k, i, j] = d.yn.split(':'); if (k === 'run') F.run[i] = d.v; else if (k === 'c') F.cust[j ? i + ':' + j : i] = d.v; else if (k === 'help') F.help = d.v; else F.ph = d.v; }
        if ('n' in d) {
          if (arStop(E)) return; $$('[data-care]', E).forEach(t => F.care[t.dataset.care] = t.value); $$('[data-cf]', E).forEach(t => F.cust[t.dataset.cf] = t.value.trim()); if (V.nofather) { F.father = $('[data-gf]', E).value.trim(); if (!F.father) return fail('اكتب اسم والد الولي'); }
          gaps.forEach(k => F.info[k.id] = { level: $(`[data-lv="${k.id}"]`, E).value, school: $(`[data-sc="${k.id}"]`, E).value });
          const q = (V.ask || []).find(q => !F.cust[q.id]) || kq.find(([q, k]) => !F.cust[q.id + ':' + k.id])?.[0]; if (q) return fail('أجب عن: ' + q.text); const g = gaps.find(k => !F.info[k.id].school); if (g) return fail(`اختر المدرسة القرآنية لـ${g.name}`);
          if (p.q.includes(0) && c.some(k => !F.run[k.id])) return fail('أجب عن سؤال الجري والقفز' + (many ? ' لكل طفل' : '')); if (p.q.includes(2) && !F.help) return fail('أخبرنا: هل تحب أن تساعدنا؟'); if (ph && !F.ph) return fail('أجب عن سؤال الصور'); if (ph) c.forEach(k => { if (!k.photo) F.photo[k.id] = F.ph; }); pay(b);
        }
      });
  };
  const pay = b => {
    if (!p.fee) return busy(b, () => send(b)); const c = chosen(), n = c.length, base = p.fee * n; F.amt = base; const q = T('fee_question').replace('ابنك', n > 1 ? 'أبنائك' : c[0].g === 'أنثى' ? 'ابنتك' : 'ابنك'), her = t => c.every(k => k.g === 'أنثى') && n === 1 ? t.replace('ابنك', 'ابنتك') : n > 1 ? t.replace('مكان طفلك محفوظ', 'أماكن أبنائك محفوظة').replace('من ابنك', 'من أبنائك') : t;
    go(`<h1>${esc(q)}</h1><p>${esc(T('fee_note').replace('{المبلغ}', p.fee))}</p><div class="g3">${[base, base + 200, base + 700].map((v, i) => `<button type="button" class="num" data-am="${v}" aria-pressed="${!i}">${v} دج</button>`).join('')}</div><input class="in num" id="fo" inputmode="numeric" placeholder="أو اكتب مبلغًا آخر" style="text-align:center"><p class="dua">${esc(T('fee_more'))}</p><div class="exb"><p>${esc(her(T('fee_exempt')))}</p><button type="button" data-ex aria-pressed="false">${I('ok')}تعذّرت عليّ هذه المرة</button></div><button class="btn" data-n>أكّد التسجيل</button>`,
      (b, d) => { const off = () => { F.ex = false; D('[data-ex]').setAttribute('aria-pressed', false); }; if (d.am) { off(); press(b, $$('[data-am]', L)); D('#fo').value = ''; F.amt = +d.am; if (F.amt > base) toast(T('fee_thanks')); } if ('n' in d) busy(b, () => send(b, F.ex)); if ('ex' in d) { F.ex = !F.ex; b.setAttribute('aria-pressed', F.ex); buzz(8); D('#fo').value = ''; F.amt = base; $$('[data-am]', L).forEach((x, i) => x.setAttribute('aria-pressed', !F.ex && !i)); } });
    F.ex = false; D('#fo').oninput = e => { F.ex = false; D('[data-ex]').setAttribute('aria-pressed', false); const v = +digits(e.target.value); F.amt = v || base; $$('[data-am]', L).forEach(x => x.setAttribute('aria-pressed', +x.dataset.am === F.amt)); };
  };
  const send = async (b, ex) => {
    const ids = [...F.pick], j = await X.run('submit', { kids: ids, keys: F.keys, pledged: F.amt, exempt: !!ex, run: F.run, care: F.care, photo: F.photo, help: F.help, father: F.father, info: F.info, custom: Object.entries(F.cust).reduce((o, [k, v]) => { const [q, c] = k.split(':'); if (c) (o[q] = o[q] || {})[c] = v; else o[q] = v; return o; }, {}) }); V = j; F.extra.forEach(x => { const r = j.done.find(z => z.id === x.id); if (r) x.in = r.state; }); F.pick.clear(); const r0 = b.getBoundingClientRect(), A = app.getBoundingClientRect(), ok = j.done.filter(x => x.state === 'مسجل'), wt = j.done.filter(x => x.state !== 'مسجل');
    const old = st.slice(1); st = st.slice(0, 1); if (old.length) await unwind(old.length); old.forEach(s => { s.el.className = 'fs pv'; s.el.inert = true; setTimeout(() => s.el.remove(), 600); });
    const nm = a => a.map(x => x.name).join(' و'); go(`<h1>${ok.length ? (ok.length > 2 ? 'أضاءت نوافذ ' : ok.length > 1 ? 'أضاءت نافذتا ' : 'أضاءت نافذة ') + esc(nm(ok)) + ' في القصر' : esc(nm(wt)) + ' في قائمة الانتظار'}</h1>${ok.length ? `<p>${esc(ok.length > 1 ? T('done').replace('طفلك', 'أبنائك') : T('done'))}</p><div class="fac" style="justify-content:center"><span>${esc(dayOf(p))}</span>${p.time ? `<span class="num">${esc(p.time)}</span>` : ''}${p.place ? `<span>${esc(p.place)}</span>` : ''}</div>` : ''}${wt.length ? `<p class="dua">${ok.length ? esc(nm(wt)) + ': ' : ''}${esc(T('waiting'))}</p>` : ''}${ex ? `<p>لن نطلب من ${ids.length > 1 ? 'أبنائك' : 'طفلك'} شيئًا.</p>` : ''}<button class="btn sun" data-sh>أخبر وليًا آخر عن البرنامج</button>${live ? '' : '<button class="btn ln" data-x>أغلق المعاينة</button>'}`,
      (b, d) => { if ('x' in d) { st.at(-1).back(); setTimeout(close, 80); } if ('sh' in d) { const t = `${p.name}\n${T('cover')}\n${urlOf(p)}`; navigator.share ? navigator.share({ text: t }).catch(() => { }) : window.open('https://wa.me/?text=' + encodeURIComponent(t), '_blank', 'noopener'); } }, 'dn');
    st[0].again = () => { }; const from = n0; n0 += ok.length; p.n += ok.length;
    setTimeout(() => ok.forEach((_, i) => { const w = $(`.bg .w[data-r="${from + i}"]`, L); if (!w) return; const lit = () => { w.classList.add('on', 'pop'); buzz([12, 40, 20]); }; if (calm) return lit(); const t = w.getBoundingClientRect(), s = document.createElement('i'); s.className = 'spark'; L.append(s); const x0 = r0.left + r0.width / 2 - A.left - 8, y0 = r0.top - A.top, x1 = t.left - A.left - 6, y1 = t.top - A.top - 6; s.animate([{ transform: `translate(${x0}px,${y0}px) scale(.4)` }, { transform: `translate(${(x0 + x1) / 2 + 60}px,${Math.min(y0, y1) - 130}px) scale(1.300)`, offset: .45 }, { transform: `translate(${x1}px,${y1}px) scale(.5)` }], { duration: 1050, delay: i * 260, easing: 'cubic-bezier(.4,.1,.3,1)', fill: 'both' }).onfinish = () => { s.remove(); lit(); }; }), 420);
  };
  let tx, ty; L.addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; if (e.target.closest('.hs,input,select,textarea')) tx = null; }, { passive: true }); L.addEventListener('touchend', e => { if (tx == null) return; const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; if (dx < -80 && Math.abs(dy) < 45 && st.length > 1) st.at(-1).back(); });
  const clr = () => { const e = st.at(-1)?.el.querySelector('.err'); if (e) e.textContent = ''; }; L.addEventListener('input', clr); L.addEventListener('click', e => e.target.closest('[data-yn],[data-cn]') && clr());
  app.append(L); if (!live) pushL(close); cover(); if (!live) calm || L.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.22,.9,.24,1)' });
}
/* ---------- التقارير ---------- */
const repOK = () => can('reports'), fams = n => n === 1 ? 'أسرة واحدة' : n === 2 ? 'أسرتان' : n < 11 ? n + ' أسر' : n + ' أسرة';
const hbar = (l, v, max, t, lo, at = '') => `<${at ? `button ${at}` : 'div'} class="hb ${lo ? 'lo' : ''}"><span>${esc(l)}</span><i><b style="width:${max ? v / max * 100 : 0}%"></b></i><strong class="num">${t}</strong></${at ? 'button' : 'div'}>`;
let SE = null;
function clanCard() {
  const c = SE.clans; if (!c) return ''; const a = c.filter(x => x.c && x.k), z = c.filter(x => x.c && !x.k), no = c.find(x => !x.c && x.f), mx = a[0]?.k || 1;
  return `<div class="card"><h2>العشائر</h2><p class="nota">شاركت ${a.length} من ${a.length + z.length}. اضغط على عشيرة لترى أسرها وأرقامها.</p><div class="hbs c">${a.map(x => hbar(x.c, x.k, mx, x.k, false, `data-cl="${esc(x.c)}"`)).join('')}</div>${z.length ? `<div class="gap" style="gap:8px;margin-top:6px"><b>لم يسجّل منها أحد بعد</b><div class="fac">${z.map(x => `<span>${esc(x.c)}</span>`).join('')}</div></div>` : ''}${no ? `<button class="todo" data-cl=""><i>${I('fam')}</i><span class="grow">${fams(no.f)} بلا عشيرة<br><small>افتح كل أسرة واختر عشيرتها</small></span>${I('go')}</button>` : ''}<p class="nota">الأرقام أطفال سجّلوا معنا، ولا تدل على حجم العشيرة.</p></div>`;
}
async function clanSheet(c) {
  let f; try { f = (await API.org('clan', { clan: c || null })).fams; } catch (e) { return oops(e); } const k = SE.clans.find(x => (x.c || '') === c);
  const s = sheet(`<h2>${c ? esc(c) : 'أسر بلا عشيرة'}</h2><p class="nota">${c ? `${fams(k.f)}، ${nk(k.k)}${k.b ? `، و${fams(k.b)} شاركت أكثر من مرة` : ''}` : 'ألقابها مشتركة بين عشيرتين، فاسأل الولي ثم اختر عشيرته من «عدّل معلومات الولي».'}</p><div class="gap" style="gap:9px">${f.map(x => `<div class="kid evf cl"><button class="row grow" data-fo="${x.id}" style="text-align:start"><span class="av" style="--c:${hue(x.id)}">${esc((x.name || '؟')[0])}</span><span class="grow"><h3>${esc(x.name)}</h3><small>${esc(x.kids.join('، '))}</small></span></button>${x.tel ? `<a class="ib fl tap" target="_blank" rel="noopener" href="https://wa.me/213${esc(x.tel.replace(/^0/, ''))}" aria-label="واتساب ${esc(x.name)}">${I('wa')}</a>` : ''}</div>`).join('')}</div>`);
  s.el.addEventListener('click', e => { const b = e.target.closest('[data-fo]'); if (b) { s.close(); setTimeout(() => family({ id: b.dataset.fo }, repLoad), 60); } });
}
async function repLoad() { try { SE = await API.org('season'); reports(); } catch (e) { oops(e); } }
function reports() {
  if (!repOK()) return; const e = $('#p2'); if (!SE) { put('#p2', `<div class="head"><h1 class="grow">التقارير</h1></div><div class="plist">${'<div class="kid sk"></div>'.repeat(4)}</div>`); return; }
  const a = [...S.programs].filter(p => p.n).sort((x, y) => x.id.slice(1) - y.id.slice(1)).slice(-6), mx = Math.max(1, ...a.map(p => p.n)), pc = (x, y) => y ? Math.round(x / y * 100) : 0, last = a.at(-1), lb = last && SE.by[last.id];
  put('#p2', `<div class="head"><h1 class="grow">التقارير</h1></div><div class="plist"><div class="card fig"><div><b class="num">${SE.kids}</b><small>طفل</small></div><div><b class="num">${SE.fams}</b><small>أسرة</small></div><div><b class="num">${a.length}</b><small>${a.length === 2 ? 'برنامجان' : a.length > 2 && a.length < 11 ? 'برامج' : 'برنامج'}</small></div></div>
  <div class="card"><h2>الأطفال المسجلون</h2><div class="cols" style="--c:${a.length}">${a.map(p => `<button data-open="${p.id}" aria-label="${esc(p.name)}: ${p.n}"><b class="num">${p.n}</b><i style="height:${p.n / mx * 110}px"></i><small>${esc(p.name)}</small></button>`).join('')}</div></div>
  <div class="card row evt"><b class="num">${pc(SE.back, SE.fams)}%</b><span class="grow">من الأسر عادت<br><small>${SE.back} من ${SE.fams} شاركت في أكثر من برنامج${lb ? `. وفي ${esc(last.name)}: ${lb.old} من ${lb.f} شاركت من قبل` : ''}</small></span></div>
  ${clanCard()}
  <div class="card"><h2>أولاد وبنات</h2><div class="hbs">${hbar('أولاد', SE.boys, SE.kids, SE.boys)}${hbar('بنات', SE.girls, SE.kids, SE.girls)}</div></div>
  <div class="card"><h2>الأطفال حسب المدرسة</h2><div class="hbs l">${SE.schools.map(([s, n]) => hbar(s, n, SE.schools[0][1], n)).join('')}</div>${SE.noschool ? `<small>${SE.noschool} بلا مدرسة مسجلة</small>` : ''}</div>
  <div class="card"><h2>البرامج</h2>${[...a].reverse().map(p => `<button class="opt" data-open="${p.id}"><span class="grow">${esc(p.name)}<br><small>${p.n} مسجّل${p.here ? '، ' + p.here + ' حاضر' : ''}</small></span>${I('go')}</button>`).join('')}</div></div>`);
}

/* ---------- صفحة الرابط العام ---------- */
async function pub(id) {
  const g = $('#login'); g.className = 'pub'; g.innerHTML = Art.scene({ n: 60, lit: 22, p: .3, h: 250 }) + '<div class="pubx fs"><div class="box wt1"><i></i></div></div>';
  const box = h => { $('.pubx', g)?.remove(); g.insertAdjacentHTML('beforeend', `<div class="pubx fs"><div class="box">${h}</div></div>`); }, open = async id => { try { show(await API.page(id)); } catch (e) { toast(e.message); } };
  const show = p => {
    S.today = p.today; S.texts = Object.entries(p.texts).map(([id, v]) => ({ id, v })); const o = p.others || [];
    if (p.id && (p.open || p.soon)) { document.title = 'التسجيل في ' + p.name; $('#form')?.remove(); parent(p, true); g.hidden = true; return; }
    if (!p.id && o.length === 1) return open(o[0].id);
    box(`${logo}<h1 style="text-align:center">${o.length ? 'اختر البرنامج' : esc(T('no_program') || 'لا يوجد برنامج حاليًا')}</h1>${p.id && !p.paused ? `<p style="text-align:center">التسجيل في ${esc(p.name)} مغلق.</p>` : ''}${o.map(x => `<button class="ch" data-o="${esc(x.id)}">${x.thumb ? `<img class="av" alt="" src="${x.thumb}" style="object-fit:cover">` : ''}<span class="grow"><h3>${esc(x.name)}</h3><small>${esc(dayOf(x))}${x.open ? '' : '، يُفتح قريبًا'}</small></span>${I('go')}</button>`).join('')}`);
    $$('[data-o]', g).forEach(b => b.onclick = () => busy(b, () => open(b.dataset.o)));
  };
  try { const j = window.tzPage && await window.tzPage; show(j && j.texts ? j : await API.page(id)); }
  catch (e) { box(`${logo}<h2 style="text-align:center">${esc(e.message)}</h2><button class="btn" onclick="location.reload()">أعد المحاولة</button>`); }
}

/* ---------- الدخول ---------- */
function enter(g) {
  document.activeElement.blur(); buzz([10, 30, 16]); $('.sun', g).style.setProperty('--sy', '52px'); $$('.w', g).forEach(w => w.classList.add('on'));
  setTimeout(() => { render(); g.classList.add('bye'); setTimeout(() => { g.hidden = true; g.innerHTML = ''; }, calm ? 0 : 750); lights(500); }, calm ? 0 : 700);
}
const lights = ms => setTimeout(() => { shown = true; const s = $('#p0 .scene'); s && s.classList.remove('off'); }, ms);
function door(card, submit) {
  const g = $('#login'); g.className = ''; g.hidden = false; shown = false;
  g.innerHTML = `${Art.scene({ n: 60, lit: 22, p: .12, h: 250 })}<div class="lg-top">${logo}<b>لجنة الأطفال</b><small>التابعة لمكتب قصر تغردايت بالعاصمة وضواحيها</small></div><form class="lg-card gap">${card}<p class="err" role="alert"></p></form>`;
  const f = $('form', g); f.onsubmit = async e => { e.preventDefault(); const b = $('.btn', f); if (b.disabled) return; b.disabled = true; b.classList.add('wait'); $('.err', f).textContent = ''; try { await submit(f); await refresh(); goTab(0, true); enter(g); } catch (x) { b.disabled = false; b.classList.remove('wait'); $('.err', f).textContent = x.message; buzz([30, 40, 30]); calm || f.animate([0, -9, 8, -5, 3, 0].map(v => ({ transform: `translateX(${v}px)` })), { duration: 380 }); } };
  return f;
}
function login(msg) {
  const nm = API.get('tzName'), f = door(`${nm ? `<h2>مرحبًا ${esc(nm)}</h2><input type="hidden" id="lname" value="${esc(nm)}">` : `<label class="f"><span>اسمك في التطبيق</span><input class="in" id="lname" autocomplete="username"></label>`}<label class="f"><span>رمزك</span><input class="in num" id="pin" type="password" autocomplete="current-password" style="text-align:center"></label><button class="btn">ادخل</button>${nm ? '<button type="button" class="lnk" data-not style="text-align:center">الدخول باسم آخر</button>' : ''}`, f => API.login($('#lname', f).value, $('#pin', f).value));
  if (msg) $('.err', f).textContent = msg; const x = $('[data-not]', f); if (x) x.onclick = () => { API.set('tzName', null); login(); };
}
async function claim(t) {
  try {
    const { name } = await API.invite(t);
    door(`<h2>أهلًا ${esc(name)}</h2><p>اختر رمزًا تتذكره، ستة أحرف أو أرقام على الأقل. لا يراه أحد غيرك.</p><label class="f"><span>رمزك</span><input class="in num" id="c1" type="password" autocomplete="new-password" style="text-align:center"></label><label class="f"><span>أعد كتابته</span><input class="in num" id="c2" type="password" autocomplete="new-password" style="text-align:center"></label><button class="btn">احفظ الرمز وادخل</button>`, async f => { const c = $('#c1', f).value; if (c !== $('#c2', f).value) throw Error('الرمزان غير متطابقين'); if (!API.has() || !f.dataset.ok) { await API.claim(t, c); f.dataset.ok = 1; } history.replaceState(null, '', location.pathname); });
  } catch (e) { history.replaceState(null, '', location.pathname); API.has() && !e.net ? start() : login(e.message); }
}
API.onOut = m => { while (layers.length) layers.at(-1)(true); $$('.layer,.sheet,.veil').forEach(x => x.remove()); login(m); };
app.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.closest('.layer,.sheet,#login')) return; const d = b.dataset;
  if (d.tab) { if (+d.tab === cur) $$('.pane:not([hidden])')[cur].scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); goTab(+d.tab); } if ('new' in d) create(); if (d.open) detail(prg(d.open), b); if (d.link) shareSheet(prg(d.link)); if ('cl' in d) clanSheet(d.cl); 
  if ('themeBtn' in d) { setMode(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'); b.outerHTML = themeBtn(); prefs(); } if (d.mode) { seg(b); setMode(d.mode); const t = $('[data-theme-btn]'); if (t) t.outerHTML = themeBtn(); }
  if (d.user) user(+d.user); if ('adduser' in d) user(); if ('pause' in d) busy(b, async () => { const on = !S.paused; b.setAttribute('aria-checked', !on); buzz(12); try { await API.org('pause', { on }); await refresh(); toast(on ? 'أُوقفت كل التسجيلات' : 'عادت التسجيلات كما كانت'); } catch (e) { b.setAttribute('aria-checked', on); throw e; } }); if (d.fam) family({ id: d.fam }); if (d.bankoff) { if (!d.sure) { d.sure = 1; b.textContent = 'تأكيد'; } else busy(b, async () => { await API.org('question_off', { id: d.bankoff }); await refresh(); }); } if ('perma' in d) copyText(HOME, 'نُسخ الرابط الدائم'); if ('code' in d) codeSheet(); if ('setup' in d) setup(); if ('nosetup' in d) { API.set('tzNoSetup', 1); const c = b.closest('.setup'); if (calm) home(); else c.animate([{ height: c.offsetHeight + 'px', opacity: 1 }, { height: 0, opacity: 0, padding: 0, marginBottom: '-20px' }], { duration: 320, easing: 'ease' }).onfinish = home; toast('تجده متى أردت في الإعدادات'); } if ('out' in d) { API.logout(); login(); }
  if (d.tx) textSheet(d.tx); if (d.cf) confirms(prg(d.cf));
});
function start() { // آخر نسخة محفوظة تظهر فورًا، ثم تتحدّث
  let c = null; try { c = JSON.parse(API.get('tzBoot')); } catch { } if (c?.me) { Object.assign(S, c); tabs(); render(); lights(350); $('#login').hidden = true; }
  refresh().then(() => { if (!c?.me) { render(); $('#login').hidden = true; } lights(300); }).catch(e => { if (!e.auth) c?.me ? toast(e.message) : login(e.message); });
}
const inv = /^#i=([0-9a-f]{48})$/.exec(location.hash), pid = new URLSearchParams(location.search).get('p');
if (window.FORM) pub(pid); else if (pid) location.replace(ROOT + 'form/?p=' + encodeURIComponent(pid)); else if (inv) claim(inv[1]); else if (API.has()) start(); else login();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
}
