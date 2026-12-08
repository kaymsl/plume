// Plume, service de rappels (Cloudflare Worker, plan gratuit).
// Reçoit la liste des prochains rappels de chaque appareil, puis, chaque minute,
// envoie une notification Web Push (RFC 8291 + VAPID RFC 8292) à l'heure prévue.
// Secrets attendus : VAPID_JWK (clé privée JSON), VAPID_PUB (clé publique base64url).
// Liaison D1 attendue : DB.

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

let vapidKey = null;
async function vapidAuth(env, endpoint) {
  vapidKey = vapidKey || await crypto.subtle.importKey('jwk', JSON.parse(env.VAPID_JWK), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const aud = new URL(endpoint).origin, exp = Math.floor(Date.now() / 1000) + 12 * 3600;
  const unsigned = b64u(enc.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' }))) + '.' + b64u(enc.encode(JSON.stringify({ aud, exp, sub: 'https://plume-note.web.app' })));
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, vapidKey, enc.encode(unsigned));
  return `vapid t=${unsigned}.${b64u(sig)}, k=${env.VAPID_PUB}`;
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
    env.DB.prepare('CREATE INDEX IF NOT EXISTS items_at ON items (at)')]);
}

const cors = o => ({ 'Access-Control-Allow-Origin': ORIGINS.includes(o) ? o : ORIGINS[0], 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Vary': 'Origin' });
const json = (o, data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', ...cors(o) } });
const okId = s => typeof s === 'string' && /^[A-Za-z0-9_-]{16,64}$/.test(s);

export default {
  async fetch(req, env) {
    const o = req.headers.get('Origin') || '';
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors(o) });
    const url = new URL(req.url);
    if (req.method === 'GET' && url.pathname === '/') return json(o, { ok: true, service: 'plume-push', key: env.VAPID_PUB });
    if (req.method !== 'POST' || !ORIGINS.includes(o)) return json(o, { error: 'forbidden' }, 403);
    let d; try { d = await req.json(); } catch (e) { return json(o, { error: 'bad json' }, 400); }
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
      const r = await sendPush(env, JSON.parse(dev.sub), { title: 'Plume', body: 'Les rappels arrivent bien, même app fermée.', tag: 'test' });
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
  }
};
