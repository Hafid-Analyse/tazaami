// الاتصال بقاعدة البيانات. المفتاح هنا عام بطبيعته: الجداول مغلقة، ولا يعمل إلا عبر دوال تتحقق من الجلسة والصلاحية
const API = (() => {
  const local = /^(localhost|127\.)/.test(location.hostname), URL_ = local ? location.origin : 'https://uwqavadkfbbrepamiwof.supabase.co', KEY = 'sb_publishable_0yyXfAbpl1j4hiR-fhOcyA_cPgxZx1M';
  const get = k => { try { return localStorage.getItem(k); } catch { return null; } }, set = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { } };
  let token = get('tzToken');
  async function rpc(fn, body) {
    let r; const c = new AbortController, t = setTimeout(() => c.abort(), 20000);
    try { r = await fetch(`${URL_}/rest/v1/rpc/${fn}`, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: c.signal }); }
    catch { throw Object.assign(Error('تعذّر الاتصال. تحقق من الإنترنت ثم أعد المحاولة'), { net: true }); } finally { clearTimeout(t); }
    const j = await r.json().catch(() => null);
    if (!r.ok || !j) { console.warn(fn, j); throw Error('لم تُحفظ العملية، أعد المحاولة'); }
    if (j.error) { const e = Error(j.error); if (j.auth) { e.auth = true; if (fn !== 'org') throw e; const had = token; setToken(null); if (had && API.onOut) API.onOut(j.error); } throw e; }
    return j;
  }
  const setToken = t => { token = t; set('tzToken', t); };
  const enter = j => { setToken(j.token); set('tzName', j.name); return j; };
  return {
    get, set, has: () => !!token, org: (d, p = {}) => rpc('org', { p_token: token || '', p_do: d, p }), enter: (id, a) => rpc('form_enter', { p_program: id, p_phone: a.phone, p_dob: a.dob, p_proof: a.proof || null }), form: (id, d, p = {}) => rpc('form', { p_token: get('tzForm') || '', p_program: id, p_do: d, p }), page: id => rpc('program_page', { p_id: id || null }), poster: id => rpc('program_poster', { p_id: id }), ratePage: c => rpc('eval_page', { p_code: c }), rate: (c, a) => rpc('eval_send', { p_code: c, p_answers: a }), invite: t => rpc('org_invite', { p_invite: t }),
    claim: async (t, c) => enter(await rpc('org_claim', { p_invite: t, p_code: c })), login: async (n, c) => enter(await rpc('org_login', { p_name: n, p_code: c })),
    logout: () => { API.org('logout').catch(() => { }); setToken(null); set('tzBoot', null); }
  };
})();
