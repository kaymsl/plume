// Met en ligne source/reply/site sur un site Firebase Hosting séparé de Plume (FoxFlow Reply).
import { readFileSync, readdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
const PROJET = 'plume-13a4f', NOMS = ['foxflow-reply', 'foxflow-reply-app'], API = 'https://firebasehosting.googleapis.com/v1beta1', DIR = new URL('./site/', import.meta.url);
const H = { Authorization: 'Bearer ' + process.env.GTOKEN, 'Content-Type': 'application/json' };
const call = async (url, method = 'GET', body) => { const r = await fetch(url, { method, headers: H, body: body && JSON.stringify(body) }); const t = await r.text(); if (!r.ok) throw Object.assign(new Error(`${r.status} ${url} ${t.slice(0, 400)}`), { status: r.status }); return t ? JSON.parse(t) : {}; };
const existants = ((await call(`${API}/projects/${PROJET}/sites?pageSize=50`)).sites || []).map(s => s.name.split('/').pop());
let site = NOMS.find(n => existants.includes(n));
for (const n of NOMS) { if (site) break; try { await call(`${API}/projects/${PROJET}/sites?siteId=${n}`, 'POST', {}); site = n; } catch (e) { console.log('Adresse refusée', n, e.message); if (e.status === 403) throw e; } }
if (!site || site === 'plume-note') throw new Error('Aucune adresse disponible');
const config = { headers: [{ glob: '**', headers: { 'Cache-Control': 'no-cache', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'X-Robots-Tag': 'noindex, nofollow' } }] };
const v = await call(`${API}/sites/${site}/versions`, 'POST', { config });
const gz = {}, map = {};
for (const f of readdirSync(DIR)) { const z = gzipSync(readFileSync(new URL(f, DIR)), { level: 9 }), h = createHash('sha256').update(z).digest('hex'); gz[h] = z; map['/' + f] = h; }
const pop = await call(`${API}/${v.name}:populateFiles`, 'POST', { files: map });
for (const h of pop.uploadRequiredHashes || []) { const r = await fetch(`${pop.uploadUrl}/${h}`, { method: 'POST', headers: { ...H, 'Content-Type': 'application/octet-stream' }, body: gz[h] }); if (!r.ok) throw new Error('envoi ' + r.status); }
await call(`${API}/${v.name}?update_mask=status`, 'PATCH', { status: 'FINALIZED' });
await call(`${API}/sites/${site}/releases?versionName=${encodeURIComponent(v.name)}`, 'POST', {});
console.log(`::notice::En ligne sur https://${site}.web.app`);
