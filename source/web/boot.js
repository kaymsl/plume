// Plume : connexion (Google ou lien par mail), sauvegarde Firebase et hors ligne.
import { FIREBASE_CONFIG, ADMIN_EMAILS } from './firebase-config.js';
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult,
  sendSignInLinkToEmail, isSignInWithEmailLink, signInWithEmailLink, signOut,
  signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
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
const showForm = () => { $('gLoad').hidden = true; $('gForm').hidden = false; };
$('gGoogle').onclick = async () => {
  const p = new GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' });
  try { await signInWithPopup(auth, p); }
  catch (e) {
    if (['auth/popup-blocked', 'auth/operation-not-supported-in-this-environment', 'auth/cancelled-popup-request'].includes(e.code)) {
      try { await signInWithRedirect(auth, p); } catch (x) { say('Connexion Google impossible ici. Essaie le lien par mail.', 'err'); }
    } else if (e.code !== 'auth/popup-closed-by-user') say('Connexion Google impossible ici. Essaie le lien par mail.', 'err');
  }
};
$('gMailF').onsubmit = async e => {
  e.preventDefault(); const mail = $('gMail').value.trim(); if (!mail) return;
  if (pendingLink) { try { await signInWithEmailLink(auth, mail, location.href); cleanUrl(); } catch (x) { say('Ce lien a expiré ou n’est pas valable. Demande‑en un nouveau.', 'err'); pendingLink = false; } return; }
  try {
    await sendSignInLinkToEmail(auth, mail, { url: location.origin + location.pathname, handleCodeInApp: true });
    localStorage.setItem('plumeMail', mail);
    say('C’est envoyé. Ouvre le mail de Plume et touche le lien, sur cet appareil.', 'ok');
  } catch (x) { say('Envoi impossible pour le moment. Vérifie l’adresse et ta connexion.', 'err'); }
};
// ---------- mot de passe ----------
let pwCreate = false;
$('gSeg').onclick = e => { const b = e.target.closest('[data-m]'); if (!b) return; [...$('gSeg').children].forEach(x => x.classList.toggle('on', x === b));
  const pw = b.dataset.m === 'pw'; $('gPwF').hidden = !pw; $('gMailF').hidden = pw;
  say(pw ? (pwCreate ? 'Choisis un mot de passe d’au moins 6 caractères.' : 'Connecte toi avec ton adresse mail et ton mot de passe.') : 'Tu reçois un lien par mail, tu le touches, et tu es connectée. Pas de mot de passe.'); };
$('gEye').onclick = () => { const i = $('gPw'), v = i.type === 'password'; i.type = v ? 'text' : 'password'; $('gEye').textContent = v ? 'Cacher' : 'Voir'; };
$('gPwMode').onclick = () => { pwCreate = !pwCreate; $('gPwGo').textContent = pwCreate ? 'Créer mon compte' : 'Me connecter'; $('gPwMode').textContent = pwCreate ? 'J’ai déjà un compte' : 'Créer mon compte';
  $('gPw').autocomplete = pwCreate ? 'new-password' : 'current-password'; say(pwCreate ? 'Choisis un mot de passe d’au moins 6 caractères.' : 'Connecte toi avec ton adresse mail et ton mot de passe.'); };
const PWERR = { 'auth/invalid-credential': 'Adresse ou mot de passe incorrect.', 'auth/wrong-password': 'Mot de passe incorrect.', 'auth/user-not-found': 'Aucun compte avec cette adresse. Touche « Créer mon compte ».',
  'auth/email-already-in-use': 'Un compte existe déjà avec cette adresse. Connecte toi, ou utilise « Mot de passe oublié ».', 'auth/weak-password': 'Mot de passe trop court, 6 caractères minimum.',
  'auth/invalid-email': 'Cette adresse mail n’est pas valable.', 'auth/too-many-requests': 'Trop d’essais. Patiente quelques minutes.', 'auth/operation-not-allowed': 'La connexion par mot de passe n’est pas encore activée.', 'auth/network-request-failed': 'Pas de réseau pour le moment.' };
$('gPwF').onsubmit = async e => { e.preventDefault(); const mail = $('gPwMail').value.trim(), pw = $('gPw').value; if (!mail || !pw) return;
  try { if (pwCreate) await createUserWithEmailAndPassword(auth, mail, pw); else await signInWithEmailAndPassword(auth, mail, pw); }
  catch (x) { say(PWERR[x.code] || 'Connexion impossible pour le moment.', 'err'); } };
$('gForgot').onclick = async () => { const mail = $('gPwMail').value.trim(); if (!mail) { say('Écris ton adresse mail, puis touche « Mot de passe oublié ».', 'err'); $('gPwMail').focus(); return; }
  try { await sendPasswordResetEmail(auth, mail); say('C’est envoyé. Ouvre le mail de Plume pour choisir un nouveau mot de passe.', 'ok'); } catch (x) { say(PWERR[x.code] || 'Envoi impossible pour le moment.', 'err'); } };
const cleanUrl = () => history.replaceState(null, '', location.origin + location.pathname);
let pendingLink = false;
getRedirectResult(auth).catch(() => {});
if (isSignInWithEmailLink(auth, location.href)) {
  const mail = localStorage.getItem('plumeMail');
  if (mail) signInWithEmailLink(auth, mail, location.href).then(cleanUrl).catch(() => { showForm(); say('Ce lien a expiré ou n’est pas valable. Demande‑en un nouveau.', 'err'); });
  else { pendingLink = true; showForm(); $('gSeg').children[1].click(); say('Confirme ton adresse mail pour terminer la connexion.', ''); }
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
  window.PLUME_ACCOUNT = user.email || user.displayName || 'Compte connecté';
  if (user.email && (ADMIN_EMAILS || []).map(x => x.toLowerCase()).includes(user.email.toLowerCase())) {
    window.PLUME_ADMIN = true;
    window.PLUME_IDEAS = async () => { const q = await getDocs(collection(fs, 'ideas')); return Promise.all(q.docs.map(d => unpack('ideas/' + d.id, d.data()))); };
  }
}

let started = false;
onAuthStateChanged(auth, async user => {
  if (!user) { if (!pendingLink) showForm(); return; }
  if (started) return; started = true;
  $('gForm').hidden = true; $('gLoad').hidden = false;
  try { await getDoc(doc(fs, 'data/users/' + user.uid + '/agenda3')); }
  catch (e) { if (e.code === 'permission-denied') { started = false; await signOut(auth); showForm();
    say('Cette adresse n’a pas encore accès à Plume. Demande à Marion de l’ajouter.', 'err'); return; } }
  bridge(user);
  const s = document.createElement('script'); s.src = 'app.js';
  s.onload = () => { gate.classList.add('out'); setTimeout(() => gate.remove(), 600); };
  document.body.appendChild(s);
});
