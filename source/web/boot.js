// Plume : connexion (Google ou lien par mail), sauvegarde Firebase et hors ligne.
import { FIREBASE_CONFIG, ADMIN_EMAILS } from './firebase-config.js';
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult,
  sendSignInLinkToEmail, isSignInWithEmailLink, signInWithEmailLink, signOut,
  signInWithCustomToken } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, doc, getDoc, getDocFromCache, setDoc,
  onSnapshot, collection, getDocs } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const $ = id => document.getElementById(id);
const gate = $('gate'), msg = $('gMsg');
const say = (t, k) => { msg.textContent = t; msg.className = 'ghint' + (k ? ' ' + k : ''); };

// Service worker : l'app s'ouvre même sans réseau et se met à jour toute seule.
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

if (!FIREBASE_CONFIG || String(FIREBASE_CONFIG.apiKey || '').includes('REMPLACE')) {
  $('gLoad').hidden = true; $('gForm').hidden = false;
  say('Plume n’est pas encore reliée à Firebase. Colle ta configuration dans firebase-config.js.', 'err');
  throw new Error('firebase-config manquant');
}

const app = initializeApp(FIREBASE_CONFIG);
const auth = getAuth(app);
auth.languageCode = 'fr';
const fs = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });

// ---------- connexion ----------
const showForm = (stay) => { $('gLoad').hidden = true; $('gForm').hidden = false; if (!stay && !pendingLink && window.PLUME_LAND) window.PLUME_LAND.show(); };
$('gGoogle').onclick = async () => {
  const p = new GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' });
  try { await signInWithPopup(auth, p); }
  catch (e) {
    if (['auth/popup-blocked', 'auth/operation-not-supported-in-this-environment', 'auth/cancelled-popup-request'].includes(e.code)) {
      try { await signInWithRedirect(auth, p); } catch (x) { say('Connexion Google impossible ici. Essaie avec ton adresse mail.', 'err'); }
    } else if (e.code !== 'auth/popup-closed-by-user') say('Connexion Google impossible ici. Essaie avec ton adresse mail.', 'err');
  }
};
// ---------- code à 8 chiffres par mail ----------
const API0 = (window.PLUME_PUSH && window.PLUME_PUSH.url || '').replace(/\/$/, '');
let API = '';
let mode = 'login', curMail = '', resendT = null;
$('gSend').textContent = 'Recevoir mon lien';
const HINT = false ? { login: 'Tu reçois un code à 8 chiffres par mail. Pas de mot de passe à retenir.', new: 'Écris ton adresse mail. Tu reçois un code à 8 chiffres pour créer ton compte.' } : { login: 'Tu reçois un lien de connexion par mail. Pas de mot de passe à retenir.', new: 'Écris ton adresse mail. Tu reçois un lien pour créer ton compte.' };
$('gMsg').textContent = HINT.login;
const HINT_CODE = { login: 'Tu reçois un code à 8 chiffres par mail. Pas de mot de passe à retenir.', new: 'Écris ton adresse mail. Tu reçois un code à 8 chiffres pour créer ton compte.' };
if (API0) fetch(API0).then(r => r.json()).then(d => { if (d && d.otp) { API = API0; Object.assign(HINT, HINT_CODE); $('gSend').textContent = 'Recevoir mon code'; if ($('gStep2').hidden) say(HINT[mode]); } }).catch(() => {});
$('gSeg').onclick = e => { const b = e.target.closest('[data-m]'); if (!b) return; mode = b.dataset.m;
  [...$('gSeg').children].forEach(x => x.classList.toggle('on', x === b)); $('gVerify').textContent = mode === 'new' ? 'Créer mon compte' : 'Me connecter'; $('gInvW').hidden = mode !== 'new';
  if (!$('gStep2').hidden) return; say(HINT[mode]); };
const step = n => { $('gStep1').hidden = n !== 1; $('gStep2').hidden = n !== 2; if (n === 2) setTimeout(() => $('gCode').focus(), 50); else $('gMail').focus(); };
const cool = sec => { const b = $('gResend'); clearInterval(resendT); let t = sec; b.disabled = true; b.textContent = `Renvoyer dans ${t} s`;
  resendT = setInterval(() => { t--; if (t <= 0) { clearInterval(resendT); b.disabled = false; b.textContent = 'Renvoyer le code'; } else b.textContent = `Renvoyer dans ${t} s`; }, 1000); };
async function call(path, body) { const r = await fetch(API + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); let d = {}; try { d = await r.json(); } catch (e) {} return { ok: r.ok, d }; }
async function sendCode() {
  const mail = $('gMail').value.trim(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) { say('Écris une adresse mail valable.', 'err'); $('gMail').focus(); return; }
  if (pendingLink) { try { await signInWithEmailLink(auth, mail, location.href); cleanUrl(); } catch (x) { say('Ce lien a expiré ou n’est pas valable. Demande un code.', 'err'); pendingLink = false; } return; }
  if (!API) { // en attendant le service de codes : lien de connexion par mail (Firebase, gratuit)
    $('gSend').disabled = true;
    try { await sendSignInLinkToEmail(auth, mail, { url: location.origin + location.pathname, handleCodeInApp: true }); localStorage.setItem('plumeMail', mail);
      say('C’est envoyé. Ouvre le mail de Plume et touche le lien, sur cet appareil.', 'ok'); }
    catch (x) { say('Envoi impossible pour le moment. Vérifie l’adresse et ta connexion.', 'err'); }
    $('gSend').disabled = false; return; }
  $('gSend').disabled = true; say('Envoi du code…');
  const invite = ($('gInv').value || '').replace(/\D/g, '');
  if (mode === 'new' && invite.length !== 6) { say('Écris le code de parrainage à 6 chiffres d’une personne inscrite.', 'err'); $('gInv').focus(); $('gSend').disabled = false; return; }
  try { const { ok, d } = await call('/otp/send', { email: mail, mode, invite });
    if (ok) { curMail = mail; $('gTo').innerHTML = 'Envoyé à <b></b>. Regarde aussi dans les indésirables.'; $('gTo').querySelector('b').textContent = mail; $('gCode').value = ''; step(2); cool(60); say('Le code est valable 10 minutes.', 'ok'); }
    else { if (d.error === 'nouser') { $('gSeg').children[1].click(); setTimeout(() => $('gInv').focus(), 60); } if (d.wait && curMail === mail) { step(2); cool(d.wait); } say(d.msg || 'Envoi impossible pour le moment.', 'err'); }
  } catch (x) { say('Pas de réseau pour le moment. Réessaie dans un instant.', 'err'); }
  $('gSend').disabled = false;
}
$('gInv').oninput = () => { const v = $('gInv').value.replace(/\D/g, '').slice(0, 6); $('gInv').value = v.length > 3 ? v.slice(0, 3) + ' ' + v.slice(3) : v; };
$('gStep1').onsubmit = e => { e.preventDefault(); sendCode(); };
$('gCode').oninput = () => { const v = $('gCode').value.replace(/\D/g, '').slice(0, 8); $('gCode').value = v.length > 4 ? v.slice(0, 4) + ' ' + v.slice(4) : v; if (v.length === 8) $('gStep2').requestSubmit(); };
$('gStep2').onsubmit = async e => { e.preventDefault(); const code = $('gCode').value.replace(/\D/g, ''); if (code.length !== 8) { say('Le code a 8 chiffres.', 'err'); return; }
  $('gVerify').disabled = true; say('Vérification…');
  try { const { ok, d } = await call('/otp/verify', { email: curMail, code, invite: ($('gInv').value || '').replace(/\D/g, '') });
    if (ok && d.token) { await signInWithCustomToken(auth, d.token); say('C’est bon, bienvenue.', 'ok'); }
    else { say(d.msg || 'Ce code ne fonctionne pas.', 'err'); $('gCode').select(); }
  } catch (x) { say('Connexion impossible pour le moment. Réessaie.', 'err'); }
  $('gVerify').disabled = false; };
$('gBack').onclick = () => { step(1); say(HINT[mode]); };
$('gResend').onclick = () => { $('gMail').value = curMail; sendCode(); };
const cleanUrl = () => history.replaceState(null, '', location.origin + location.pathname);
let pendingLink = false;
getRedirectResult(auth).catch(() => {});
if (isSignInWithEmailLink(auth, location.href)) {
  const mail = localStorage.getItem('plumeMail');
  if (mail) signInWithEmailLink(auth, mail, location.href).then(cleanUrl).catch(() => { showForm(true); say('Ce lien a expiré ou n’est pas valable. Demande‑en un nouveau.', 'err'); });
  else { pendingLink = true; showForm(); say('Confirme ton adresse mail pour terminer la connexion.', ''); }
}

window.PLUME_SIGNOUT = async () => { try { await signOut(auth); } finally { location.reload(); } };

// ---------- photos rangées à part (une fiche Firestore est limitée à 1 Mo) ----------
const MEDIA = new Map();
const hash = s => { let h1 = 0xdeadbeef, h2 = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909); h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0'); };
const RX = /data:image\/[a-z+]+;base64,[A-Za-z0-9+/=]+/g, RREF = /plume-media:([0-9a-f]{16})/g;
async function pack(path, data) {
  let s = JSON.stringify(data); const found = new Map();
  s = s.replace(RX, m => { const h = hash(m); found.set(h, m); return 'plume-media:' + h; });
  for (const [h, d] of found) { if (MEDIA.get(h) === d) continue; MEDIA.set(h, d); setDoc(doc(fs, path + '/media/' + h), { d }).catch(() => {}); }
  return JSON.parse(s);
}
async function unpack(path, data) {
  let s = JSON.stringify(data); const need = [...new Set([...s.matchAll(RREF)].map(m => m[1]))].filter(h => !MEDIA.has(h));
  await Promise.all(need.map(async h => { const r = doc(fs, path + '/media/' + h);
    try { let x; try { x = await getDocFromCache(r); } catch (e) { x = await getDoc(r); } if (x.exists()) MEDIA.set(h, x.data().d); } catch (e) {} }));
  s = s.replace(RREF, (m, h) => MEDIA.get(h) || ''); return JSON.parse(s);
}

// ---------- pont entre l'app et Firebase ----------
function bridge(user) {
  const USER = { id: async () => user.uid, me: async () => ({ id: user.uid, name: user.displayName || '' }) };
  const DB = { doc(path) { const r = doc(fs, path); return {
    async set(data) { const p = setDoc(r, await pack(path, data)); if (!navigator.onLine) return;
      await Promise.race([p, new Promise((_, no) => setTimeout(() => no({ code: 'timeout' }), 9000))]); },
    async get() { const x = await getDoc(r); const d = x.exists() ? await unpack(path, x.data()) : null; return { exists: x.exists(), data: () => d }; },
    onSnapshot(cb, err) { return onSnapshot(r, { includeMetadataChanges: true }, async x => { const ex = x.exists(); const d = ex ? await unpack(path, x.data()) : null;
      cb({ exists: ex, data: () => d, metadata: x.metadata }); }, err); } }; } };
  window.claude = { use: async n => n === 'user' ? USER : n === 'db' ? DB : null };
  window.PLUME_UID = user.uid;
  window.PLUME_IDTOKEN = () => user.getIdToken();
  window.PLUME_ACCOUNT = user.email || user.displayName || 'Compte connecté';
  if (user.email && (ADMIN_EMAILS || []).map(x => x.toLowerCase()).includes(user.email.toLowerCase())) {
    window.PLUME_ADMIN = true;
    window.PLUME_IDEAS = async () => { const q = await getDocs(collection(fs, 'ideas')); return Promise.all(q.docs.map(d => unpack('ideas/' + d.id, d.data()))); };
  }
}

// Plume est privée : un nouveau compte doit donner le code de parrainage d'une personne inscrite
async function memberGate(user) {
  const API_M = (window.PLUME_PUSH && window.PLUME_PUSH.url || '').replace(/\/$/, ''), K = 'plume-member-' + user.uid;
  if (!API_M) return true;
  let ok = false; try { ok = localStorage.getItem(K) === '1'; } catch (e) {}
  const ask = async (path, body) => { const r = await fetch(API_M + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...body, tok: await user.getIdToken() }) }); let d = {}; try { d = await r.json(); } catch (e) {} return d; };
  if (ok) { ask('/member', {}).then(d => { if (d && d.ok && !d.member) { try { localStorage.removeItem(K); } catch (e) {} location.reload(); } }).catch(() => {}); return true; }
  let d = null; try { d = await ask('/member', {}); } catch (e) {}
  if (d && d.member) { try { localStorage.setItem(K, '1'); } catch (e) {} return true; }
  if (d && !('member' in d) && d.error !== 'auth') return true; // ancien serveur : on ne bloque pas les comptes existants
  $('gLoad').hidden = true; $('gForm').hidden = true; $('gJoin').hidden = false;
  if (window.PLUME_LAND) window.PLUME_LAND.auth && document.getElementById('gate').classList.remove('landing');
  const m = $('gJoinM'); m.textContent = d ? '' : 'Pas de réseau pour le moment. Réessaie dans un instant.';
  $('gJoinC').oninput = () => { const v = $('gJoinC').value.replace(/\D/g, '').slice(0, 6); $('gJoinC').value = v.length > 3 ? v.slice(0, 3) + ' ' + v.slice(3) : v; };
  setTimeout(() => $('gJoinC').focus(), 100);
  return new Promise(res => {
    $('gJoinOut').onclick = async () => { $('gJoin').hidden = true; started = false; await signOut(auth); showForm(true); res(false); };
    $('gJoin').onsubmit = async e => { e.preventDefault(); const c = $('gJoinC').value.replace(/\D/g, '');
      if (c.length !== 6) { m.textContent = 'Le code a 6 chiffres.'; return; }
      $('gJoinB').disabled = true; m.textContent = '';
      try { const r = await ask('/member/join', { code: c });
        if (r && r.member) { try { localStorage.setItem(K, '1'); } catch (e) {} $('gJoin').hidden = true; $('gLoad').hidden = false; res(true); }
        else m.textContent = (r && r.msg) || 'Ce code ne fonctionne pas.'; }
      catch (x) { m.textContent = 'Pas de réseau pour le moment. Réessaie.'; }
      $('gJoinB').disabled = false; };
  });
}
let started = false;
onAuthStateChanged(auth, async user => {
  if (!user) { if (!pendingLink) showForm(); return; }
  if (started) return; started = true;
  $('gForm').hidden = true; $('gLoad').hidden = false;
  try { await getDoc(doc(fs, 'data/users/' + user.uid + '/agenda3')); }
  catch (e) { if (e.code === 'permission-denied') { started = false; await signOut(auth); showForm(true);
    say('Cette adresse n’a pas encore accès à Plume. Demande à Marion de l’ajouter.', 'err'); return; } }
  if (!(await memberGate(user))) return;
  bridge(user);
  const s = document.createElement('script'); s.src = 'app.js' + (window.PLUME_APPV ? '?v=' + window.PLUME_APPV : '');
  s.onload = () => { gate.classList.add('out'); setTimeout(() => gate.remove(), 600); };
  document.body.appendChild(s);
});
