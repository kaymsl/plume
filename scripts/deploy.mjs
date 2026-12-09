// Mise en ligne Firebase Hosting par l'API, avec le jeton fourni par GitHub Actions (aucune clé stockée).
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { gzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
const TOKEN = process.env.GTOKEN, SITE = 'plume-note', API = 'https://firebasehosting.googleapis.com/v1beta1';
if (!TOKEN) throw new Error('Pas de jeton');
const fb = JSON.parse(readFileSync('firebase.json', 'utf8')).hosting;
const toRe = g => new RegExp('^' + g.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*\*\//g, '\u0001').replace(/\*\*/g, '\u0002').replace(/\*/g, '[^/]*').replace(/\u0001/g, '(?:.*/)?').replace(/\u0002/g, '.*') + '$');
const ign = fb.ignore.map(toRe);
const files = [];
(function walk(d) { for (const n of readdirSync(d)) { const p = join(d, n), r = relative('.', p).split('\\').join('/');
  if (ign.some(re => re.test(r)) || n.startsWith('.')) continue; statSync(p).isDirectory() ? walk(p) : files.push(r); } })('.');
const H = { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' };
const call = async (url, opt = {}) => { const r = await fetch(url, { ...opt, headers: { ...H, ...(opt.headers || {}) } }); const t = await r.text(); if (!r.ok) throw new Error(r.status + ' ' + url + ' ' + t.slice(0, 400)); return t ? JSON.parse(t) : {}; };
const config = { headers: (fb.headers || []).map(h => ({ glob: h.source, headers: Object.fromEntries(h.headers.map(x => [x.key, x.value])) })) };
const v = await call(`${API}/sites/${SITE}/versions`, { method: 'POST', body: JSON.stringify({ config }) });
const gz = {}, map = {};
for (const f of files) { const z = gzipSync(readFileSync(f), { level: 9 }); const h = createHash('sha256').update(z).digest('hex'); gz[h] = z; map['/' + f] = h; }
const pop = await call(`${API}/${v.name}:populateFiles`, { method: 'POST', body: JSON.stringify({ files: map }) });
for (const h of pop.uploadRequiredHashes || []) {
  const r = await fetch(`${pop.uploadUrl}/${h}`, { method: 'POST', headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/octet-stream' }, body: gz[h] });
  if (!r.ok) throw new Error('upload ' + r.status + ' ' + (await r.text()).slice(0, 200));
}
await call(`${API}/${v.name}?update_mask=status`, { method: 'PATCH', body: JSON.stringify({ status: 'FINALIZED' }) });
await call(`${API}/sites/${SITE}/releases?versionName=${encodeURIComponent(v.name)}`, { method: 'POST', body: JSON.stringify({ message: 'GitHub ' + (process.env.GITHUB_SHA || '').slice(0, 7) }) });
console.log(`Plume en ligne : ${files.length} fichiers, ${(pop.uploadRequiredHashes || []).length} envoyés, version ${readFileSync('version.json', 'utf8').trim()}`);
