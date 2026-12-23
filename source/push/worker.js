// Plume, service de rappels (Cloudflare Worker, plan gratuit).
// Reçoit la liste des prochains rappels de chaque appareil, puis, chaque minute,
// envoie une notification Web Push (RFC 8291 + VAPID RFC 8292) à l'heure prévue.
// Connexion par code à 8 chiffres reçu par mail : /otp/send puis /otp/verify, qui renvoie
// un jeton Firebase pour se connecter au compte existant (ou en créer un).
// Liaison D1 attendue : DB. Secrets (collés par Marion dans Cloudflare) :
//   GMAIL_ID (texte) et GMAIL_SECRET (secret) = client OAuth du projet Google « Plume Mail ». Ouvrir /gmail/connect une fois
//   avec plume.note.app@gmail.com : le Worker garde l'accès dans D1 et les codes partent de Gmail (Brevo en secours).
//   SA = clé JSON du compte de service Firebase, BREVO_KEY = clé API Brevo, SENDER = adresse d'envoi validée dans Brevo.
// Les clés de notification (VAPID) et le sel des codes sont créés par le Worker lui même et gardés dans D1.

const ORIGINS = ['https://plume-note.web.app', 'https://plume-note.firebaseapp.com', 'https://kaymsl.github.io'];
const MAX_ITEMS = 300, LATE_MS = 30 * 60 * 1000;

const enc = new TextEncoder();
const b64u = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return Uint8Array.from(atob(s), c => c.charCodeAt(0)); };
const cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
const hmac = async (key, data) => new Uint8Array(await crypto.subtle.sign('HMAC', await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']), data));

// Chiffrement aes128gcm du message pour un abonnement (RFC 8291).
export async function encrypt(payload, p256dh, authSecret) {
  const ua = unb64u(p256dh), auth = unb64u(authSecret);
  const as = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const asPub = new Uint8Array(await crypto.subtle.exportKey('raw', as.publicKey));
  const uaKey = await crypto.subtle.importKey('raw', ua, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const ecdh = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, as.privateKey, 256));
  const prkKey = await hmac(auth, ecdh);
  const ikm = await hmac(prkKey, cat(enc.encode('WebPush: info\0'), ua, asPub, new Uint8Array([1])));
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const prk = await hmac(salt, ikm);
  const cek = (await hmac(prk, cat(enc.encode('Content-Encoding: aes128gcm\0'), new Uint8Array([1])))).slice(0, 16);
  const nonce = (await hmac(prk, cat(enc.encode('Content-Encoding: nonce\0'), new Uint8Array([1])))).slice(0, 12);
  const key = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, key, cat(enc.encode(payload), new Uint8Array([2]))));
  const head = new Uint8Array(21); head.set(salt, 0); new DataView(head.buffer).setUint32(16, 4096); head[20] = 65;
  return cat(head, asPub, ct);
}

let vapid = null;
async function getVapid(env) {
  if (vapid) return vapid;
  let row = await env.DB.prepare("SELECT v FROM kv WHERE k = 'vapid'").first();
  if (!row) {
    const k = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
    const v = JSON.stringify({ jwk: await crypto.subtle.exportKey('jwk', k.privateKey), pub: b64u(await crypto.subtle.exportKey('raw', k.publicKey)) });
    await env.DB.prepare("INSERT OR IGNORE INTO kv (k, v) VALUES ('vapid', ?)").bind(v).run();
    row = await env.DB.prepare("SELECT v FROM kv WHERE k = 'vapid'").first();
  }
  const o = JSON.parse(row.v);
  vapid = { pub: o.pub, key: await crypto.subtle.importKey('jwk', o.jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']) };
  return vapid;
}
async function vapidAuth(env, endpoint) {
  const V = await getVapid(env), vapidKey = V.key;
  const aud = new URL(endpoint).origin, exp = Math.floor(Date.now() / 1000) + 12 * 3600;
  const unsigned = b64u(enc.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' }))) + '.' + b64u(enc.encode(JSON.stringify({ aud, exp, sub: 'https://plume-note.web.app' })));
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, vapidKey, enc.encode(unsigned));
  return `vapid t=${unsigned}.${b64u(sig)}, k=${V.pub}`;
}

async function sendPush(env, sub, msg) {
  const body = await encrypt(JSON.stringify(msg), sub.keys.p256dh, sub.keys.auth);
  return fetch(sub.endpoint, { method: 'POST', body, headers: {
    'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', TTL: '3600', Urgency: 'high',
    Topic: (msg.tag || 'plume').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 32) || 'plume',
    Authorization: await vapidAuth(env, sub.endpoint) } });
}

async function schema(env) {
  await env.DB.batch([
    env.DB.prepare('CREATE TABLE IF NOT EXISTS devices (id TEXT PRIMARY KEY, secret TEXT NOT NULL, sub TEXT NOT NULL, updated INTEGER)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS items (dev TEXT NOT NULL, k TEXT NOT NULL, at INTEGER NOT NULL, title TEXT, body TEXT, PRIMARY KEY (dev, k))'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS items_at ON items (at)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS shop (h TEXT NOT NULL, id TEXT NOT NULL, at INTEGER NOT NULL, v TEXT NOT NULL, PRIMARY KEY (h, id))'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS otp (email TEXT PRIMARY KEY, h TEXT, exp INTEGER, tries INTEGER, sent INTEGER, hour INTEGER, nhour INTEGER)')]);
}

const cors = o => ({ 'Access-Control-Allow-Origin': ORIGINS.includes(o) ? o : ORIGINS[0], 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Vary': 'Origin' });
const json = (o, data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', ...cors(o) } });
const okId = s => typeof s === 'string' && /^[A-Za-z0-9_-]{16,64}$/.test(s);

let ctxRef = null;
export default {
  async fetch(req, env, ctx) {
    ctxRef = ctx;
    const o = req.headers.get('Origin') || '';
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors(o) });
    const url = new URL(req.url);
    if (req.method === 'GET' && url.pathname === '/') { await schema(env); return json(o, { ok: true, service: 'plume', key: (await getVapid(env)).pub, otp: !!(env.SA && (await gmailReady(env) || (env.BREVO_KEY && env.SENDER))), mail: (await gmailReady(env)) ? 'gmail' : 'brevo'}); }
    if (req.method === 'GET' && url.pathname.startsWith('/gmail/')) { await schema(env); return gmailRoute(env, url); }
    if (req.method === 'POST' && (url.pathname === '/shop/add' || url.pathname === '/shop/take')) { await schema(env); return shop(env, o, url.pathname, req); }
    if (req.method === 'GET' && (url.pathname.startsWith('/wall/m/') || url.pathname.startsWith('/wall/a/'))) { try { await schema(env); await wallSchema(env); } catch (e) {} return wallMedia(env, url, req); }
    if (req.method !== 'POST' || !ORIGINS.includes(o)) return json(o, { error: 'forbidden' }, 403);
    let d; try { d = await req.json(); } catch (e) { return json(o, { error: 'bad json' }, 400); }
    if (url.pathname === '/otp/send' || url.pathname === '/otp/verify') { await schema(env); return otp(env, o, url.pathname, d); }
    if (url.pathname.startsWith('/wall/')) { await schema(env); await wallSchema(env); return wall(env, o, url.pathname, d); }
    if (url.pathname === '/gif/search') return gifSearch(env, o, d);
    if (url.pathname === '/admin/log') { await schema(env); return adminLog(env, o, d); }
    if (url.pathname === '/member' || url.pathname === '/member/join') { await schema(env); await memberSchema(env); return member(env, o, url.pathname, d); }
    if (!okId(d.id) || !okId(d.secret)) return json(o, { error: 'bad id' }, 400);
    await schema(env);
    const row = await env.DB.prepare('SELECT secret FROM devices WHERE id = ?').bind(d.id).first();
    if (row && row.secret !== d.secret) return json(o, { error: 'forbidden' }, 403);

    if (url.pathname === '/forget') {
      await env.DB.batch([env.DB.prepare('DELETE FROM items WHERE dev = ?').bind(d.id), env.DB.prepare('DELETE FROM devices WHERE id = ?').bind(d.id)]);
      return json(o, { ok: true });
    }
    if (url.pathname === '/test') {
      if (!row) return json(o, { error: 'unknown device' }, 404);
      const dev = await env.DB.prepare('SELECT sub FROM devices WHERE id = ?').bind(d.id).first();
      const go = async () => { const r = await sendPush(env, JSON.parse(dev.sub), { title: 'Plume 🔔', body: 'Ta notification de test est bien arrivée. Les rappels marchent même app fermée.', tag: 'test-' + Date.now() });
        try { await env.DB.prepare('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)').bind('push-last', JSON.stringify({ at: Date.now(), status: r.status, body: (await r.text()).slice(0, 200) })).run(); } catch (e) {} return r; };
      const delay = Math.max(0, Math.min(8, +d.delay || 0));
      if (delay) { ctxRef && ctxRef.waitUntil((async () => { await new Promise(z => setTimeout(z, delay * 1000)); await go(); })()); return json(o, { ok: true, delayed: delay }); }
      const r = await go();
      return json(o, { ok: r.ok, status: r.status });
    }
    if (url.pathname !== '/sync') return json(o, { error: 'not found' }, 404);
    const s = d.sub;
    if (!s || typeof s.endpoint !== 'string' || !/^https:\/\//.test(s.endpoint) || !s.keys || !s.keys.p256dh || !s.keys.auth) return json(o, { error: 'bad sub' }, 400);
    const now = Date.now();
    const items = (Array.isArray(d.items) ? d.items : []).filter(x => x && typeof x.k === 'string' && Number.isFinite(x.at) && x.at > now - 60000 && x.at < now + 40 * 86400000)
      .slice(0, MAX_ITEMS).map(x => [x.k.slice(0, 80), Math.round(x.at), String(x.title || 'Plume').slice(0, 80), String(x.body || '').slice(0, 160)]);
    const sub = JSON.stringify({ endpoint: s.endpoint, keys: { p256dh: s.keys.p256dh, auth: s.keys.auth } });
    const st = [env.DB.prepare('INSERT INTO devices (id, secret, sub, updated) VALUES (?, ?, ?, ?) ON CONFLICT(id) DO UPDATE SET sub = excluded.sub, updated = excluded.updated').bind(d.id, d.secret, sub, now),
      env.DB.prepare('DELETE FROM items WHERE dev = ?').bind(d.id)];
    for (const [k, at, t, b] of items) st.push(env.DB.prepare('INSERT OR REPLACE INTO items (dev, k, at, title, body) VALUES (?, ?, ?, ?, ?)').bind(d.id, k, at, t, b));
    await env.DB.batch(st);
    return json(o, { ok: true, n: items.length });
  },

  async scheduled(ev, env, ctx) {
    await schema(env);
    const now = Date.now();
    const due = await env.DB.prepare('SELECT items.dev, items.k, items.at, items.title, items.body, devices.sub FROM items JOIN devices ON devices.id = items.dev WHERE items.at <= ? ORDER BY items.at LIMIT 25').bind(now + 20000).all();
    const done = [], gone = new Set();
    for (const r of due.results || []) {
      done.push(env.DB.prepare('DELETE FROM items WHERE dev = ? AND k = ?').bind(r.dev, r.k));
      if (r.at < now - LATE_MS || gone.has(r.dev)) continue;
      try {
        const res = await sendPush(env, JSON.parse(r.sub), { title: r.title, body: r.body, tag: r.k });
        if (res.status === 404 || res.status === 410) gone.add(r.dev);
      } catch (e) {}
    }
    for (const id of gone) done.push(env.DB.prepare('DELETE FROM items WHERE dev = ?').bind(id), env.DB.prepare('DELETE FROM devices WHERE id = ?').bind(id));
    if (done.length) await env.DB.batch(done);
    try { await wallSchema(env); await wallClean(env); } catch (e) {}
  }
};


// ---------- connexion par code ----------
const MAILRE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;
const sha = async t => b64u(await crypto.subtle.digest('SHA-256', enc.encode(t)));
async function pepper(env) {
  let r = await env.DB.prepare("SELECT v FROM kv WHERE k = 'pepper'").first();
  if (!r) { await env.DB.prepare("INSERT OR IGNORE INTO kv (k, v) VALUES ('pepper', ?)").bind(b64u(crypto.getRandomValues(new Uint8Array(32)))).run(); r = await env.DB.prepare("SELECT v FROM kv WHERE k = 'pepper'").first(); }
  return r.v;
}
function code8() { const a = new Uint32Array(1); let n; do { crypto.getRandomValues(a); n = a[0]; } while (n >= 4200000000); return String(n % 100000000).padStart(8, '0'); }
const same = (a, b) => { if (a.length !== b.length) return false; let x = 0; for (let i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i); return x === 0; };

async function otp(env, o, path, d) {
  const email = String(d.email || '').trim().toLowerCase();
  if (!MAILRE.test(email)) return json(o, { error: 'mail', msg: 'Cette adresse mail n’est pas valable.' }, 400);
  const now = Date.now(), P = await pepper(env);
  const row = await env.DB.prepare('SELECT * FROM otp WHERE email = ?').bind(email).first();
  if (path === '/otp/send') {
    if (row && now - row.sent < 60000) return json(o, { error: 'wait', msg: 'Un code vient de partir. Patiente une minute avant d’en demander un autre.', wait: Math.ceil((60000 - (now - row.sent)) / 1000) }, 429);
    const hour = Math.floor(now / 3600000), nhour = row && row.hour === hour ? row.nhour + 1 : 1;
    if (nhour > 5) { await alog(env, email, 'limite'); return json(o, { error: 'many', msg: 'Trop de codes demandés. Réessaie dans une heure.' }, 429); }
    const day = Math.floor(now / 86400000), cnt = await env.DB.prepare("SELECT v FROM kv WHERE k = 'mails-' || ?").bind(day).first();
    if (cnt && +cnt.v >= 280) return json(o, { error: 'quota', msg: 'Trop de codes envoyés aujourd’hui. Utilise Google ou réessaie demain.' }, 429);
    if (d.mode === 'login' && !(await fbLookup(env, email))) return (await alog(env, email, 'inconnu'), json(o, { error: 'nouser', msg: 'Aucun compte avec cette adresse. Touche « Créer un compte ».' }, 404));
    if (d.mode !== 'login' && !(await fbLookup(env, email))) { await memberSchema(env); const inv = await inviteOk(env, d.invite); if (!inv) { await alog(env, email, 'refus', 'sans parrainage'); return json(o, inviteErr(), 403); } }
    const c = code8();
    const sent = await sendMail(env, email, `${c} est ton code Plume`, mailHtml(c), `Ton code Plume : ${c}\nIl est valable 10 minutes. Si tu n’as rien demandé, ignore ce mail.`);
    if (!sent) return json(o, { error: 'send', msg: 'Le mail n’a pas pu partir. Réessaie dans un instant.' }, 502);
    await env.DB.batch([env.DB.prepare('INSERT OR REPLACE INTO otp (email, h, exp, tries, sent, hour, nhour) VALUES (?, ?, ?, 0, ?, ?, ?)').bind(email, await sha(P + email + c), now + 600000, now, hour, nhour),
      env.DB.prepare("INSERT INTO kv (k, v) VALUES ('mails-' || ?, '1') ON CONFLICT(k) DO UPDATE SET v = CAST(v AS INTEGER) + 1").bind(day)]);
    await alog(env, email, 'code', d.mode === 'login' ? 'connexion' : 'inscription');
    return json(o, { ok: true });
  }
  const c = String(d.code || '').replace(/\D/g, '');
  if (!row || !row.h || row.exp < now) return json(o, { error: 'expired', msg: 'Ce code a expiré. Demande un nouveau code.' }, 400);
  if (row.tries >= 5) return json(o, { error: 'locked', msg: 'Trop d’essais. Demande un nouveau code.' }, 429);
  if (c.length !== 8 || !same(await sha(P + email + c), row.h)) {
    await env.DB.prepare('UPDATE otp SET tries = tries + 1 WHERE email = ?').bind(email).run(); await alog(env, email, 'mauvais code');
    return json(o, { error: 'code', msg: `Ce code ne correspond pas. Il te reste ${4 - row.tries} essai${4 - row.tries > 1 ? 's' : ''}.` }, 400);
  }
  await env.DB.prepare('UPDATE otp SET h = NULL WHERE email = ?').bind(email).run();
  let uid = await fbLookup(env, email);
  let isNew = false;
  if (!uid) { await memberSchema(env); const inv = await inviteOk(env, d.invite); if (!inv) { await alog(env, email, 'refus', 'sans parrainage'); return json(o, inviteErr(), 403); }
    uid = await fbCreate(env, email); isNew = true; await env.DB.prepare('INSERT OR IGNORE INTO members (uid, email, code, by_uid, at) VALUES (?, ?, NULL, ?, ?)').bind(uid, email, inv.uid, Date.now()).run(); }
  await alog(env, email, isNew ? 'inscrite' : 'connectée', 'code mail');
  return json(o, { ok: true, token: await customToken(env, uid) });
}

// ---------- Firebase, avec le compte de service ----------
let gTok = null;
const pem = p => Uint8Array.from(atob(p.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '')), c => c.charCodeAt(0));
let saKey = null;
async function rs256(env, claims) {
  const sa = JSON.parse(env.SA);
  saKey = saKey || await crypto.subtle.importKey('pkcs8', pem(sa.private_key), { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
  const u = b64u(enc.encode(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))) + '.' + b64u(enc.encode(JSON.stringify(claims)));
  return u + '.' + b64u(await crypto.subtle.sign('RSASSA-PKCS1-v1_5', saKey, enc.encode(u)));
}
async function gToken(env) {
  if (gTok && gTok.exp > Date.now() + 60000) return gTok.t;
  const sa = JSON.parse(env.SA), iat = Math.floor(Date.now() / 1000);
  const jwt = await rs256(env, { iss: sa.client_email, scope: 'https://www.googleapis.com/auth/identitytoolkit https://www.googleapis.com/auth/cloud-platform', aud: 'https://oauth2.googleapis.com/token', iat, exp: iat + 3600 });
  const r = await (await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=' + jwt })).json();
  gTok = { t: r.access_token, exp: Date.now() + (r.expires_in || 3600) * 1000 };
  return gTok.t;
}
async function idt(env, path, body) {
  const sa = JSON.parse(env.SA);
  const r = await fetch(`https://identitytoolkit.googleapis.com/v1/projects/${sa.project_id}/${path}`, { method: 'POST', headers: { Authorization: 'Bearer ' + await gToken(env), 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  return r.json();
}
async function fbLookup(env, email) { const r = await idt(env, 'accounts:lookup', { email: [email] }); return r.users && r.users[0] ? r.users[0].localId : null; }
async function fbCreate(env, email) { const r = await idt(env, 'accounts', { email, emailVerified: true }); return r.localId; }
async function customToken(env, uid) {
  const sa = JSON.parse(env.SA), iat = Math.floor(Date.now() / 1000);
  return rs256(env, { iss: sa.client_email, sub: sa.client_email, aud: 'https://identitytoolkit.googleapis.com/google.identity.identitytoolkit.v1.IdentityToolkit', iat, exp: iat + 3600, uid });
}

// ---------- le mail ----------
function mailHtml(c) {
  const sp = c.slice(0, 4) + ' ' + c.slice(4);
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light"></head>
<body style="margin:0;background:#fbf4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#2b2232">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fbf4f6;padding:32px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:420px;background:#ffffff;border-radius:28px;box-shadow:0 20px 60px -30px rgba(107,75,106,.4)">
<tr><td align="center" style="padding:32px 28px 8px"><img src="https://plume-note.web.app/icons/icon-192.png" width="64" height="64" alt="Plume" style="display:block;border-radius:18px"></td></tr>
<tr><td align="center" style="padding:8px 28px 0;font-size:26px;font-weight:800;letter-spacing:-.02em">Plume</td></tr>
<tr><td align="center" style="padding:6px 28px 0;font-size:15px;color:#857a88;font-weight:600">Voici ton code pour te connecter</td></tr>
<tr><td align="center" style="padding:22px 28px 6px"><div style="display:inline-block;background:#f4eef0;border-radius:18px;padding:16px 22px;font-size:34px;font-weight:800;letter-spacing:6px;font-family:ui-monospace,Menlo,Consolas,monospace;color:#2b2232">${sp}</div></td></tr>
<tr><td align="center" style="padding:14px 28px 0"><a href="https://plume-note.web.app/copier.html?c=${c}" style="display:inline-block;background:#e2557a;color:#ffffff;text-decoration:none;font-weight:800;font-size:15px;border-radius:14px;padding:12px 26px">Copier le code</a></td></tr>
<tr><td align="center" style="padding:18px 32px 0;font-size:13.5px;line-height:1.5;color:#857a88">Il est valable 10 minutes. Colle le dans Plume et c’est tout.<br>Si tu n’as rien demandé, ignore simplement ce mail.</td></tr>
<tr><td align="center" style="padding:24px 28px 28px;font-size:12px;color:#b3a9b5">Plume, ton agenda doux</td></tr>
</table></td></tr></table></body></html>`;
}


/* Envoi des mails : Gmail (API, compte Plume App) en priorité, Brevo en secours */
const MAILER = env => (env.GMAIL_USER || 'plume.note.app@gmail.com').toLowerCase();
const GID = env => env.GMAIL_ID || '346374335847-vcccmcvkfffsenuat5io8s1t1f5ml4le.apps.googleusercontent.com';
const REDIR = 'https://plume.marion-massolin.workers.dev/gmail/callback';
const kvGet = async (env, k) => { const r = await env.DB.prepare('SELECT v FROM kv WHERE k = ?').bind(k).first(); return r ? r.v : null; };
const kvSet = (env, k, v) => env.DB.prepare('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)').bind(k, v).run();
async function gmailReady(env) { return !!(env.GMAIL_SECRET && await kvGet(env, 'gmail-rt')); }
const page = (t, ok) => new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Plume</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#f7f4f2;font:17px system-ui;color:#2b2333;text-align:center"><div style="background:#fff;border-radius:24px;padding:32px 28px;max-width:340px;box-shadow:0 10px 30px #0001"><div style="font-size:42px">${ok ? '🪶' : '⚠️'}</div><p style="line-height:1.5">${t}</p></div>`, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
async function gmailRoute(env, url) {
  if (!env.GMAIL_SECRET) return page('Ajoute d’abord GMAIL_SECRET dans les variables du Worker.', false);
  if (url.pathname === '/gmail/connect') {
    const st = crypto.randomUUID(); await kvSet(env, 'gmail-state', st + '|' + Date.now());
    const q = new URLSearchParams({ client_id: GID(env), redirect_uri: REDIR, response_type: 'code', access_type: 'offline', prompt: 'consent', login_hint: MAILER(env),
      scope: 'openid email https://www.googleapis.com/auth/gmail.send', state: st });
    return Response.redirect('https://accounts.google.com/o/oauth2/v2/auth?' + q, 302);
  }
  if (url.pathname === '/gmail/callback') {
    const saved = (await kvGet(env, 'gmail-state') || '').split('|');
    if (!url.searchParams.get('code') || url.searchParams.get('state') !== saved[0] || Date.now() - +saved[1] > 600000) return page('Lien expiré. Rouvre la page de connexion Gmail.', false);
    await kvSet(env, 'gmail-state', 'x');
    const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ code: url.searchParams.get('code'), client_id: GID(env), client_secret: env.GMAIL_SECRET, redirect_uri: REDIR, grant_type: 'authorization_code' }) });
    const t = await r.json();
    if (!t.refresh_token || !t.id_token) return page('Google n’a pas donné l’accès. Réessaie.', false);
    if (!String(t.scope || '').includes('gmail.send')) return page('Il manque la case « Envoyer des e-mails en votre nom ». Rouvre <a href="/gmail/connect">ce lien</a> et coche la bien avant de continuer.', false);
    const em = (JSON.parse(atob(t.id_token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).email || '').toLowerCase();
    if (em !== MAILER(env)) return page('Connecte toi avec ' + MAILER(env) + ', pas avec ' + em + '.', false);
    await kvSet(env, 'gmail-rt', t.refresh_token); await kvSet(env, 'gmail-at', JSON.stringify({ t: t.access_token, exp: Date.now() + (t.expires_in - 120) * 1000 }));
    return page('C’est bon, Plume envoie maintenant les codes depuis ' + MAILER(env) + '. Tu peux fermer cette page.', true);
  }
  return page('Page inconnue.', false);
}
async function gmailToken(env) {
  const c = JSON.parse(await kvGet(env, 'gmail-at') || '{}'); if (c.t && c.exp > Date.now()) return c.t;
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: GID(env), client_secret: env.GMAIL_SECRET, refresh_token: await kvGet(env, 'gmail-rt'), grant_type: 'refresh_token' }) });
  const t = await r.json(); if (!t.access_token) throw new Error('gmail token ' + (t.error || r.status));
  await kvSet(env, 'gmail-at', JSON.stringify({ t: t.access_token, exp: Date.now() + (t.expires_in - 120) * 1000 })); return t.access_token;
}
const b64 = s => { const b = new TextEncoder().encode(s); let t = ''; for (const x of b) t += String.fromCharCode(x); return btoa(t); };
async function sendMail(env, to, subject, html, text) {
  if (await gmailReady(env)) {
    try {
      const bnd = 'plume' + Date.now().toString(36), from = MAILER(env);
      const mime = [`From: =?UTF-8?B?${b64('Plume')}?= <${from}>`, `To: <${to}>`, `Subject: =?UTF-8?B?${b64(subject)}?=`, 'MIME-Version: 1.0', `Content-Type: multipart/alternative; boundary="${bnd}"`, '',
        `--${bnd}`, 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64', '', b64(text),
        `--${bnd}`, 'Content-Type: text/html; charset=UTF-8', 'Content-Transfer-Encoding: base64', '', b64(html), `--${bnd}--`].join('\r\n');
      const r = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', { method: 'POST', headers: { Authorization: 'Bearer ' + await gmailToken(env), 'Content-Type': 'application/json' },
        body: JSON.stringify({ raw: b64(mime).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') }) });
      if (r.ok) return true; console.log('gmail send', r.status, await r.text());
    } catch (e) { console.log('gmail', e && e.message); }
  }
  if (env.BREVO_KEY && env.SENDER) {
    const r = await fetch('https://api.brevo.com/v3/smtp/email', { method: 'POST', headers: { 'api-key': env.BREVO_KEY, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ sender: { name: 'Plume', email: env.SENDER }, to: [{ email: to }], subject, htmlContent: html, textContent: text }) });
    return r.ok;
  }
  return false;
}

// Courses : l'extension Chrome dépose un article, l'app le récupère puis il est effacé ici.
const shopHash = async k => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('plume-shop:' + k)))].map(b => b.toString(16).padStart(2, '0')).join('');
const shopStr = (v, n) => typeof v === 'string' ? v.trim().slice(0, n) : '';
const shopUrl = v => { const u = shopStr(v, 1000); return /^https:\/\/[^\s"<>]+$/i.test(u) ? u : ''; };
async function shop(env, o, path, req) {
  const h0 = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' };
  const out = (d, st = 200) => new Response(JSON.stringify(d), { status: st, headers: ORIGINS.includes(o) ? { 'Content-Type': 'application/json', ...cors(o) } : h0 });
  let d; try { d = await req.json(); } catch (e) { return out({ error: 'bad json' }, 400); }
  if (!okId(d.k)) return out({ error: 'clé' }, 400);
  const h = await shopHash(d.k);
  if (path === '/shop/add') {
    const it = d.item || {}, n = shopStr(it.n, 120);
    if (!n) return out({ error: 'nom' }, 400);
    const p = typeof it.p === 'number' && isFinite(it.p) && it.p >= 0 && it.p < 100000 ? Math.round(it.p * 100) / 100 : null;
    const v = JSON.stringify({ n, p, s: shopStr(it.s, 40) || 'Autre', img: shopUrl(it.img), u: shopUrl(it.u) });
    const c = await env.DB.prepare('SELECT COUNT(*) AS c FROM shop WHERE h = ?').bind(h).first();
    if (c && c.c >= 200) return out({ error: 'trop d’articles en attente, ouvre Plume' }, 429);
    await env.DB.prepare('INSERT INTO shop (h, id, at, v) VALUES (?, ?, ?, ?)').bind(h, crypto.randomUUID(), Date.now(), v).run();
    return out({ ok: true });
  }
  if (!ORIGINS.includes(o)) return out({ error: 'forbidden' }, 403);
  const r = await env.DB.prepare('SELECT id, v FROM shop WHERE h = ? ORDER BY at LIMIT 100').bind(h).all();
  const rows = r.results || [];
  if (rows.length) await env.DB.batch(rows.map(x => env.DB.prepare('DELETE FROM shop WHERE h = ? AND id = ?').bind(h, x.id)));
  return out({ ok: true, items: rows.map(x => { try { return JSON.parse(x.v); } catch (e) { return null; } }).filter(Boolean) });
}

// ---------- le mur public : visible par toutes les comptes Plume, effacé chaque nuit à minuit (heure de Paris) ----------
const WALL_ADMINS = ['marion.massolin@protonmail.com'];
const okEmo = e => typeof e === 'string' && e.length <= 14 && /^\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}\p{Emoji_Modifier}]*$/u.test(e);
const WALL_MAX = 1400000; // octets par photo, gif ou vidéo (une ligne D1 reste sous 2 Mo)
let jwks = null;
const parisDay = t => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).format(t || Date.now());
const ub64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), c => c.charCodeAt(0));
async function fbUser(env, tok) {
  try {
    const [h, p, s] = String(tok || '').split('.'); if (!s) return null;
    const head = JSON.parse(new TextDecoder().decode(ub64(h))), c = JSON.parse(new TextDecoder().decode(ub64(p)));
    const proj = env.SA ? JSON.parse(env.SA).project_id : 'plume-13a4f', now = Date.now() / 1000;
    if (head.alg !== 'RS256' || c.aud !== proj || c.iss !== 'https://securetoken.google.com/' + proj || !(c.exp > now) || !(c.iat < now + 300) || !c.sub) return null;
    if (!jwks || jwks.exp < Date.now() || !jwks.keys[head.kid]) {
      const r = await fetch('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com');
      const k = await r.json(), keys = {};
      for (const j of k.keys || []) keys[j.kid] = await crypto.subtle.importKey('jwk', j, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
      jwks = { keys, exp: Date.now() + 3600000 };
    }
    const key = jwks.keys[head.kid]; if (!key) return null;
    const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, ub64(s), enc.encode(h + '.' + p));
    return ok ? { uid: c.sub, email: (c.email || '').toLowerCase() } : null;
  } catch (e) { return null; }
}
let wallDur = false; // colonne « dur » : durée des vocaux, ajoutée une fois
async function wallSchema(env) {
  await env.DB.batch([
    env.DB.prepare('CREATE TABLE IF NOT EXISTS wall (id TEXT PRIMARY KEY, day TEXT NOT NULL, uid TEXT NOT NULL, name TEXT, at INTEGER NOT NULL, parent TEXT, t TEXT, emo TEXT, font TEXT, col TEXT, mid TEXT, mtype TEXT, murl TEXT)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS wall_day ON wall (day, at)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS wall_media (id TEXT PRIMARY KEY, day TEXT NOT NULL, type TEXT NOT NULL, d BLOB NOT NULL)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS wall_react (pid TEXT NOT NULL, uid TEXT NOT NULL, e TEXT NOT NULL, day TEXT NOT NULL, PRIMARY KEY (pid, uid, e))'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS wall_av (uid TEXT PRIMARY KEY, type TEXT NOT NULL, d BLOB NOT NULL, at INTEGER NOT NULL)')]);
  if (!wallDur) { try { await env.DB.prepare('ALTER TABLE wall ADD COLUMN dur INTEGER').run(); } catch (e) {} wallDur = true; }
}
const WALL_KEEP = 30; // jours d’archives du Fil
async function wallClean(env) {
  const d = parisDay(Date.now() - WALL_KEEP * 864e5);
  await env.DB.batch([env.DB.prepare('DELETE FROM wall WHERE day < ?').bind(d), env.DB.prepare('DELETE FROM wall_media WHERE day < ?').bind(d),
    env.DB.prepare('DELETE FROM wall_react WHERE day < ?').bind(d), env.DB.prepare("DELETE FROM kv WHERE k LIKE 'wallv-%' AND k < ?").bind('wallv-' + d)]);
}
const wallBump = (env, day) => env.DB.prepare("INSERT INTO kv (k, v) VALUES (?, '1') ON CONFLICT(k) DO UPDATE SET v = CAST(v AS INTEGER) + 1").bind('wallv-' + day);
const okGif = u => { try { const x = new URL(u); return x.protocol === 'https:' && /^(media\d*\.giphy\.com|i\.giphy\.com|media\d*\.tenor\.com|c\.tenor\.com)$/.test(x.hostname) && u.length < 400; } catch (e) { return false; } };
async function wallMedia(env, url, req) {
  const id = url.pathname.slice(8);
  if (url.pathname.startsWith('/wall/a/')) {
    if (!/^[A-Za-z0-9_-]{1,128}$/.test(id)) return new Response('', { status: 404 });
    const a = await env.DB.prepare('SELECT type, d FROM wall_av WHERE uid = ?').bind(id).first();
    if (!a) return new Response('', { status: 404, headers: { 'Access-Control-Allow-Origin': '*' } });
    return new Response(new Uint8Array(a.d), { headers: { 'Content-Type': a.type, 'Cache-Control': 'public, max-age=604800, immutable', 'Access-Control-Allow-Origin': '*' } });
  }
  if (!/^[A-Za-z0-9_-]{16,40}$/.test(id)) return new Response('', { status: 404 });
  const r = await env.DB.prepare('SELECT type, d FROM wall_media WHERE id = ?').bind(id).first();
  if (!r) return new Response('', { status: 404, headers: { 'Access-Control-Allow-Origin': '*' } });
  const b = new Uint8Array(r.d), h = { 'Content-Type': r.type, 'Cache-Control': 'private, max-age=86400, immutable', 'Access-Control-Allow-Origin': '*', 'Accept-Ranges': 'bytes' };
  const g = /^bytes=(\d*)-(\d*)$/.exec((req && req.headers.get('Range')) || '');
  if (g && (g[1] || g[2])) { // l’iPhone lit vidéos et vocaux par morceaux
    let a = g[1] ? +g[1] : Math.max(0, b.length - +g[2]), z = g[1] && g[2] ? Math.min(+g[2], b.length - 1) : b.length - 1;
    if (a >= b.length || a > z) return new Response('', { status: 416, headers: { ...h, 'Content-Range': 'bytes */' + b.length } });
    return new Response(b.slice(a, z + 1), { status: 206, headers: { ...h, 'Content-Range': `bytes ${a}-${z}/${b.length}`, 'Content-Length': String(z - a + 1) } });
  }
  return new Response(b, { headers: h });
}
async function wall(env, o, path, d) {
  const me = await fbUser(env, d.tok);
  if (!me) return json(o, { error: 'auth', msg: 'Reconnecte‑toi pour voir le Fil.' }, 401);
  await memberSchema(env); if (!(await memberOf(env, me))) return json(o, { error: 'member', msg: 'Il faut un code de parrainage pour rejoindre Plume.' }, 403);
  const day = parisDay(), admin = WALL_ADMINS.includes(me.email);
  if (path === '/wall/days') {
    const r = await env.DB.prepare('SELECT day, COUNT(*) AS n FROM wall WHERE day < ? AND parent IS NULL GROUP BY day ORDER BY day DESC LIMIT 40').bind(day).all();
    return json(o, { ok: true, days: r.results || [] });
  }
  if (path === '/wall/feed' && d.day && d.day !== day) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(d.day)) || d.day > day) return json(o, { error: 'day', msg: 'Ce jour n’existe pas.' }, 400);
    const k = String(d.day);
    const [p, r] = await env.DB.batch([env.DB.prepare('SELECT id, uid, name, at, parent, t, emo, font, col, mid, mtype, murl, dur FROM wall WHERE day = ? ORDER BY at DESC LIMIT 400').bind(k),
      env.DB.prepare('SELECT pid, uid, e FROM wall_react WHERE day = ?').bind(k)]);
    const uids = [...new Set((p.results || []).map(x => x.uid))], av = {};
    if (uids.length) { const a = await env.DB.prepare(`SELECT uid, at FROM wall_av WHERE uid IN (${uids.map(() => '?').join(',')})`).bind(...uids).all(); for (const x of a.results || []) av[x.uid] = x.at; }
    return json(o, { ok: true, v: 'arch:' + k, day: k, archive: true, me: me.uid, admin, posts: p.results || [], reacts: r.results || [], av });
  }
  if (path === '/wall/feed') {
    const v = await env.DB.prepare('SELECT v FROM kv WHERE k = ?').bind('wallv-' + day).first(), ver = day + ':' + (v ? v.v : 0);
    if (d.v === ver) return json(o, { ok: true, same: true, v: ver, me: me.uid, admin });
    const [p, r] = await env.DB.batch([env.DB.prepare('SELECT id, uid, name, at, parent, t, emo, font, col, mid, mtype, murl, dur FROM wall WHERE day = ? ORDER BY at DESC LIMIT 400').bind(day),
      env.DB.prepare('SELECT pid, uid, e FROM wall_react WHERE day = ?').bind(day)]);
    const uids = [...new Set((p.results || []).map(x => x.uid))], av = {};
    if (uids.length) { const a = await env.DB.prepare(`SELECT uid, at FROM wall_av WHERE uid IN (${uids.map(() => '?').join(',')})`).bind(...uids).all(); for (const x of a.results || []) av[x.uid] = x.at; }
    return json(o, { ok: true, v: ver, day, me: me.uid, admin, posts: p.results || [], reacts: r.results || [], av });
  }
  if (path === '/wall/post') {
    const t = String(d.t || '').slice(0, 600).trim(), parent = d.parent ? String(d.parent) : null;
    if (parent && !(await env.DB.prepare('SELECT id FROM wall WHERE id = ? AND day = ? AND parent IS NULL').bind(parent, day).first())) return json(o, { error: 'gone', msg: 'Ce post a disparu du Fil.' }, 404);
    const cnt = await env.DB.prepare('SELECT COUNT(*) AS n FROM wall WHERE day = ? AND uid = ?').bind(day, me.uid).first();
    if (cnt && cnt.n >= 120) return json(o, { error: 'many', msg: 'Tu as beaucoup posté aujourd’hui. Le Fil repart à zéro à minuit.' }, 429);
    let mid = null, mtype = null, murl = null; const st = [];
    if (d.media && d.media.d) {
      const m = /^data:((?:image|video|audio)\/[a-z0-9.+-]+)(?:;[^,]*)?;base64,([A-Za-z0-9+/=]+)$/.exec(String(d.media.d));
      if (!m) return json(o, { error: 'media', msg: 'Ce fichier n’est pas pris en charge.' }, 400);
      const bin = Uint8Array.from(atob(m[2]), c => c.charCodeAt(0));
      if (bin.length > WALL_MAX) return json(o, { error: 'big', msg: 'Ce fichier est trop lourd pour le Fil.' }, 413);
      mid = b64u(crypto.getRandomValues(new Uint8Array(16))); mtype = m[1];
      st.push(env.DB.prepare('INSERT INTO wall_media (id, day, type, d) VALUES (?, ?, ?, ?)').bind(mid, day, mtype, bin));
    } else if (d.gif) { if (!okGif(String(d.gif))) return json(o, { error: 'gif', msg: 'Ce lien de GIF n’est pas reconnu.' }, 400); murl = String(d.gif); mtype = 'gif-url'; }
    if (!t && !mid && !murl) return json(o, { error: 'empty', msg: 'Écris quelque chose ou ajoute une image.' }, 400);
    const id = b64u(crypto.getRandomValues(new Uint8Array(12))), now = Date.now();
    const name = String(d.name || '').replace(/\s+/g, ' ').trim().slice(0, 30) || (me.email.split('@')[0] || 'Quelqu’une').slice(0, 30);
    const dur = mtype && mtype.startsWith('audio/') ? Math.max(1, Math.min(60, Math.round(+(d.media && d.media.sec) || 0) || 1)) : null;
    st.push(env.DB.prepare('INSERT INTO wall (id, day, uid, name, at, parent, t, emo, font, col, mid, mtype, murl, dur) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .bind(id, day, me.uid, name, now, parent, t, String(d.emo || '').slice(0, 16), String(d.font || '').slice(0, 12), /^#[0-9a-f]{3,8}$/i.test(d.col || '') ? d.col : '', mid, mtype, murl, dur), wallBump(env, day));
    await env.DB.batch(st);
    if (Math.random() < 0.2) await wallClean(env);
    return json(o, { ok: true, id, at: now });
  }
  if (path === '/wall/del') {
    const r = await env.DB.prepare('SELECT uid, mid FROM wall WHERE id = ?').bind(String(d.id || '')).first();
    if (!r) return json(o, { ok: true });
    if (r.uid !== me.uid && !admin) return json(o, { error: 'forbidden', msg: 'Tu peux seulement retirer tes propres posts.' }, 403);
    const kids = (await env.DB.prepare('SELECT id, mid FROM wall WHERE parent = ?').bind(String(d.id)).all()).results || [];
    const st = [env.DB.prepare('DELETE FROM wall WHERE id = ? OR parent = ?').bind(String(d.id), String(d.id)), env.DB.prepare('DELETE FROM wall_react WHERE pid = ?').bind(String(d.id)), wallBump(env, day)];
    for (const x of [r, ...kids]) if (x.mid) st.push(env.DB.prepare('DELETE FROM wall_media WHERE id = ?').bind(x.mid));
    await env.DB.batch(st);
    return json(o, { ok: true });
  }
  if (path === '/wall/av') {
    const m = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(String(d.d || ''));
    if (!m) return json(o, { error: 'media' }, 400);
    const bin = Uint8Array.from(atob(m[2]), c => c.charCodeAt(0));
    if (bin.length > 90000) return json(o, { error: 'big' }, 413);
    const now = Date.now();
    await env.DB.batch([env.DB.prepare('INSERT INTO wall_av (uid, type, d, at) VALUES (?, ?, ?, ?) ON CONFLICT(uid) DO UPDATE SET type = excluded.type, d = excluded.d, at = excluded.at').bind(me.uid, m[1], bin, now), wallBump(env, day)]);
    return json(o, { ok: true, at: now });
  }
  if (path === '/wall/react') {
    const e = String(d.e || ''); if (!okEmo(e)) return json(o, { error: 'emo' }, 400);
    if (!(await env.DB.prepare('SELECT id FROM wall WHERE id = ? AND day = ?').bind(String(d.id || ''), day).first())) return json(o, { error: 'gone', msg: 'Ce post a disparu du Fil.' }, 404);
    const has = await env.DB.prepare('SELECT e FROM wall_react WHERE pid = ? AND uid = ? AND e = ?').bind(String(d.id), me.uid, e).first();
    await env.DB.batch([has ? env.DB.prepare('DELETE FROM wall_react WHERE pid = ? AND uid = ? AND e = ?').bind(String(d.id), me.uid, e)
      : env.DB.prepare('INSERT INTO wall_react (pid, uid, e, day) VALUES (?, ?, ?, ?)').bind(String(d.id), me.uid, e, day), wallBump(env, day)]);
    return json(o, { ok: true, on: !has });
  }
  return json(o, { error: 'not found' }, 404);
}

// ---------- recherche de GIF (GIPHY), la clé reste sur le serveur ----------
const gifCache = new Map();
async function gifSearch(env, o, d) {
  const me = await fbUser(env, d.tok);
  if (!me) return json(o, { error: 'auth', msg: 'Reconnecte‑toi pour chercher des GIF.' }, 401);
  await memberSchema(env); if (!(await memberOf(env, me))) return json(o, { error: 'member', msg: 'Il faut un code de parrainage pour rejoindre Plume.' }, 403);
  if (!env.GIPHY_KEY) return json(o, { error: 'nokey', msg: 'La recherche de GIF arrive très vite.' }, 503);
  const q = String(d.q || '').trim().slice(0, 60), off = Math.max(0, Math.min(4900, +d.offset || 0));
  const k = q + '|' + off, c = gifCache.get(k);
  if (c && c.exp > Date.now()) return json(o, { ok: true, items: c.items });
  const u = q ? `https://api.giphy.com/v1/gifs/search?api_key=${env.GIPHY_KEY}&q=${encodeURIComponent(q)}&limit=24&offset=${off}&rating=pg-13&lang=fr&bundle=messaging_non_clips`
    : `https://api.giphy.com/v1/gifs/trending?api_key=${env.GIPHY_KEY}&limit=24&offset=${off}&rating=pg-13&bundle=messaging_non_clips`;
  try {
    const r = await (await fetch(u)).json();
    const items = (r.data || []).map(g => { const im = g.images || {}, pv = im.fixed_width || {}, big = im.downsized || im.fixed_height || {};
      return { id: g.id, t: (g.title || '').slice(0, 80), w: +pv.width || 200, h: +pv.height || 150, prev: pv.webp || pv.url, url: (big.url || '').split('?')[0] }; })
      .filter(x => x.prev && /^https:\/\/(media\d*|i)\.giphy\.com\//.test(x.url));
    if (gifCache.size > 300) gifCache.clear();
    gifCache.set(k, { items, exp: Date.now() + 600000 });
    return json(o, { ok: true, items });
  } catch (e) { return json(o, { error: 'giphy', msg: 'GIPHY ne répond pas pour le moment.' }, 502); }
}

// ---------- parrainage : Plume est privée, on la rejoint avec le code à 6 chiffres d'un membre ----------
const FOUNDERS_BEFORE = Date.parse('2026-12-21T02:00:00+01:00'); // les comptes créés avant restent membres et reçoivent un code
async function memberSchema(env) {
  await env.DB.batch([env.DB.prepare('CREATE TABLE IF NOT EXISTS members (uid TEXT PRIMARY KEY, email TEXT, code TEXT UNIQUE, by_uid TEXT, at INTEGER)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS invite_fail (h INTEGER PRIMARY KEY, n INTEGER)')]);
}
const inviteErr = () => ({ error: 'invite', msg: 'Plume est privée. Il faut le code de parrainage à 6 chiffres d’une personne déjà inscrite.' });
async function newCode(env) {
  for (let i = 0; i < 30; i++) { const a = new Uint32Array(1); crypto.getRandomValues(a); const c = String(100000 + a[0] % 900000);
    if (!(await env.DB.prepare('SELECT uid FROM members WHERE code = ?').bind(c).first())) return c; }
  throw new Error('code');
}
async function memberOf(env, me) {
  const row = await env.DB.prepare('SELECT uid, code FROM members WHERE uid = ?').bind(me.uid).first();
  if (row) return row;
  let u = null; try { const r = await idt(env, 'accounts:lookup', { localId: [me.uid] }); u = r.users && r.users[0]; } catch (e) {}
  if (u && +u.createdAt < FOUNDERS_BEFORE) {
    const code = await newCode(env);
    await env.DB.prepare('INSERT OR IGNORE INTO members (uid, email, code, by_uid, at) VALUES (?, ?, ?, NULL, ?)').bind(me.uid, me.email || u.email || '', code, Date.now()).run();
    return env.DB.prepare('SELECT uid, code FROM members WHERE uid = ?').bind(me.uid).first();
  }
  return null;
}
/* Journal des connexions : visible seulement par l’admin, gardé 30 jours */
let alogT = false;
async function alogSchema(env) { if (!alogT) { await env.DB.prepare('CREATE TABLE IF NOT EXISTS auth_log (at INTEGER NOT NULL, email TEXT, ev TEXT NOT NULL, x TEXT)').run(); alogT = true; } }
async function alog(env, email, ev, x) {
  try {
    await alogSchema(env);
    const now = Date.now(); await env.DB.prepare('INSERT INTO auth_log (at, email, ev, x) VALUES (?, ?, ?, ?)').bind(now, String(email || '').slice(0, 120), ev, x ? String(x).slice(0, 60) : null).run();
    if (Math.random() < .05) await env.DB.prepare('DELETE FROM auth_log WHERE at < ?').bind(now - 30 * 864e5).run();
  } catch (e) {}
}
async function adminLog(env, o, d) {
  const me = await fbUser(env, d.tok);
  if (!me) return json(o, { error: 'auth' }, 401);
  if (!WALL_ADMINS.includes(me.email)) return json(o, { error: 'forbidden' }, 403);
  await alogSchema(env);
  const r = await env.DB.prepare("SELECT at, email, ev, x FROM auth_log WHERE at > ? ORDER BY at DESC LIMIT 400").bind(Date.now() - 30 * 864e5).all();
  return json(o, { ok: true, log: r.results || [] });
}
async function inviteOk(env, code) {
  const h = Math.floor(Date.now() / 3600000), f = await env.DB.prepare('SELECT n FROM invite_fail WHERE h = ?').bind(h).first();
  if (f && f.n >= 30) return null;
  const c = String(code || '').replace(/\D/g, '');
  const row = /^\d{6}$/.test(c) ? await env.DB.prepare('SELECT uid FROM members WHERE code = ?').bind(c).first() : null;
  if (!row) await env.DB.batch([env.DB.prepare("INSERT INTO invite_fail (h, n) VALUES (?, 1) ON CONFLICT(h) DO UPDATE SET n = n + 1").bind(h), env.DB.prepare('DELETE FROM invite_fail WHERE h < ?').bind(h - 48)]);
  return row;
}
async function member(env, o, path, d) {
  const me = await fbUser(env, d.tok);
  if (!me) return json(o, { error: 'auth' }, 401);
  let m = await memberOf(env, me);
  if (path === '/member/join' && !m) {
    const inv = await inviteOk(env, d.code);
    if (!inv) { await alog(env, me.email, 'refus', 'mauvais parrainage'); return json(o, inviteErr(), 403); }
    await alog(env, me.email, 'inscrite', 'parrainage');
    await env.DB.prepare('INSERT OR IGNORE INTO members (uid, email, code, by_uid, at) VALUES (?, ?, NULL, ?, ?)').bind(me.uid, me.email, inv.uid, Date.now()).run();
    m = await memberOf(env, me);
  }
  if (path === '/member') { try { // une ligne « ouverture » par personne et par jour
    const t0 = Date.parse(parisDay() + 'T00:00:00+01:00'); await alogSchema(env);
    const seen = await env.DB.prepare("SELECT 1 FROM auth_log WHERE email = ? AND ev IN ('ouverture','non membre') AND at >= ?").bind(me.email, t0).first();
    if (!seen) await alog(env, me.email, m ? 'ouverture' : 'non membre');
  } catch (e) {} }
  return json(o, { ok: true, member: !!m, code: m && m.code || null });
}
