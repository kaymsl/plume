{
const CONFIG={"id": "__UID__", "name": "", "cats": [], "template": [], "posts": [], "mine": [], "goal": "", "gainGoal": 300};CONFIG.id=window.PLUME_UID||"local";
let START=7,END=24,SNAP=15;
const $=id=>document.getElementById(id);
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,10);
const pad=n=>String(n).padStart(2,'0');
const dkey=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const pd=k=>{const[a,b,c]=k.split('-').map(Number);return new Date(a,b-1,c)};
const addD=(d,n)=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()+n);return x};
const wd=d=>(d.getDay()+6)%7;
const mon=d=>addD(d,-wd(d));
const fm=m=>(m>=1440?'0':Math.floor(m/60))+'h'+(m%60?pad(m%60):'');
const fd=m=>m<60?m+' min':Math.floor(m/60)+'h'+(m%60?pad(m%60):'');
const toT=m=>pad(Math.floor(m/60)%24)+':'+pad(m%60);
const fromT=v=>{const[a,b]=(v||'0:0').split(':').map(Number);return a*60+(b||0)};
const cap=s=>s.replace(/^./,c=>c.toUpperCase());
const MS=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
const DN=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'];
const MN=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const KEY='agenda-'+CONFIG.id+'-v3';
const POSTC=['#fff3a8','#ffd6e3','#d8f1e0','#dfe3ff','#ffe2c6'];
const okUrl=u=>/^https:\/\/[^\s]+$/i.test(u||'');
const isVid=u=>/youtu\.?be|vimeo|tiktok|instagram\.com\/(reel|p)|dailymotion|\.mp4/i.test(u||'');
const host=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return u}};

/* état */
function fresh(){return{name:'',avatar:'',travel:30,sound:'goutte',vol:.6,defRem:30,cats:[],ev:[],posts:[],goals:[],links:[],photos:[],cur:null,view:innerWidth<700?'day':'week',
 sleep:{wk:480,we:480,bed:1380,weOn:false},ui:{sleepCal:false},onboarded:false,tut:false,tutSpace:false}}
let st;const BOOT_EMPTY=(()=>{try{return !localStorage.getItem(KEY)}catch(e){return true}})();try{st=JSON.parse(localStorage.getItem(KEY))}catch(e){}
let readyRes;const READY=new Promise(r=>readyRes=r);setTimeout(()=>readyRes(),6000);
if(!st||!Array.isArray(st.cats))st=fresh();
if(!st.ui)st.ui={};st.ui={start:7,end:24,snap:15,dur:60,ws:1,we:true,wn:true,fs:1,font:'rounded',motion:true,defView:'last',...st.ui};
function applyUI(){if(!st.sl)st.sl={};if(!st.ui.slOn2){st.ui.slOn2=1;st.ui.sleepCal=true}if(!st.hab)st.hab={};(st.cats||[]).forEach(c=>{if(/pay[ée]|double/i.test(c.name)&&/mus[ée]e/i.test(c.name))c.name='Musée X2'});st.ui=Object.assign(st.ui||{},{start:7,end:24,snap:15,dur:60,ws:1,we:true,wn:true,fs:1,font:'rounded',motion:true,defView:'last'},{...(st.ui||{})});if(!st.sleep)st.sleep={wk:480,we:570,bed:1410};if(!st.hol)st.hol={on:true,am:CONFIG.am!==false,key:true};const u=st.ui,r=document.documentElement;u.fs=ZOOMS.reduce((a,z)=>Math.abs(z[0]-(+u.fs||1))<Math.abs(a-(+u.fs||1))?z[0]:a,1);zoomBtn();START=u.start;END=u.end;SNAP=u.snap;r.style.setProperty('--fs',u.fs);r.style.setProperty('--font',{rounded:'ui-rounded,"SF Pro Rounded",-apple-system,BlinkMacSystemFont,Nunito,system-ui,sans-serif',classic:'-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",Nunito,system-ui,sans-serif',serif:'ui-serif,"New York",Georgia,serif'}[u.font]||'');document.body.classList.toggle('calm',!u.motion)}
if(st.ui.defView!=='last')st.view=st.ui.defView==='auto'?(innerWidth<700?'day':'week'):st.ui.defView;
if(!st.sleep)st.sleep={wk:480,we:570,bed:1410};if(!st.sl)st.sl={};
if(!st.hol)st.hol={on:true,am:CONFIG.am!==false,key:true};
function norm0(){}
function norm(){(st.ev||[]).forEach(e=>{if(e.rep==='w')e.rep={f:'w',i:1,days:[wd(pd(e.date))]};else if(!e.rep||!e.rep.f)e.rep=null})}norm();
const hasPat=e=>!!(e&&e.rep&&e.rep.f);
const isRec=e=>!!(e&&(hasPat(e)||(e.more&&e.more.length)));
const DAY=86400000,dd=(a,b)=>Math.round((b-a)/DAY);
function hits(e,d){const r=e.rep,s=pd(e.date);if(d<s)return false;
 if(r.f==='d')return dd(s,d)%(r.i||1)===0;
 if(r.f==='wd')return wd(d)<5;
 if(r.f==='w')return (r.days&&r.days.length?r.days:[wd(s)]).includes(wd(d))&&(dd(mon(s),mon(d))/7)%(r.i||1)===0;
 if(r.f==='m'){const md=(d.getFullYear()-s.getFullYear())*12+d.getMonth()-s.getMonth();return d.getDate()===s.getDate()&&md%(r.i||1)===0}
 if(r.f==='y')return d.getDate()===s.getDate()&&d.getMonth()===s.getMonth()&&(d.getFullYear()-s.getFullYear())%(r.i||1)===0;
 return false}
function occurs(e,k){if((e.ex||[]).includes(k))return false;if(e.date===k||(e.more||[]).includes(k))return true;if(!hasPat(e))return false;const d=pd(k),r=e.rep;
 if((r.until&&k>r.until)||!hits(e,d))return false;
 if(r.count){let n=0;for(let x=pd(e.date);x<=d&&n<=r.count;x=addD(x,1))if(hits(e,x))n++;if(n>r.count)return false}
 return true}
const DL=['L','M','M','J','V','S','D'];
/* jours fériés et dates clés */
function easter(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=(h+l-7*m+114)%31+1;return new Date(y,mo-1,da)}
const lastSun=(y,m)=>{let d=new Date(y,m+1,0);while(d.getDay())d=addD(d,-1);return d};
const nthSun=(y,m,n)=>{let d=new Date(y,m,1);while(d.getDay())d=addD(d,1);return addD(d,7*(n-1))};
const HCACHE={};
function yearDays(y){if(HCACHE[y])return HCACHE[y];const H={},K={},p=easter(y),fx=(m,d)=>dkey(new Date(y,m,d)),put=(o,k,t)=>{o[k]=o[k]?o[k]+' · '+t:t};
 [[fx(0,1),'Jour de l’an'],[dkey(addD(p,1)),'Lundi de Pâques'],[fx(4,1),'Fête du Travail'],[fx(4,8),'Victoire 1945'],[dkey(addD(p,39)),'Ascension'],[dkey(addD(p,50)),'Lundi de Pentecôte'],[fx(6,14),'Fête nationale'],[fx(7,15),'Assomption'],[fx(10,1),'Toussaint'],[fx(10,11),'Armistice'],[fx(11,25),'Noël']].forEach(([k,t])=>put(H,k,t));
 const AM={};AM[dkey(addD(p,-2))]='Vendredi saint';AM[fx(11,26)]='Saint‑Étienne';
 let mere=lastSun(y,4);if(dkey(mere)===dkey(addD(p,49)))mere=nthSun(y,5,1);
 [[fx(1,14),'Saint‑Valentin'],[dkey(lastSun(y,2)),'Heure d’été (+1 h)'],[dkey(p),'Pâques'],[dkey(mere),'Fête des mères'],[dkey(nthSun(y,5,3)),'Fête des pères'],[fx(5,21),'Fête de la musique'],[dkey(lastSun(y,9)),'Heure d’hiver (−1 h)'],[fx(9,31),'Halloween'],[fx(11,24),'Réveillon de Noël'],[fx(11,31),'Réveillon du Nouvel An']].forEach(([k,t])=>put(K,k,t));
 return HCACHE[y]={H,AM,K}}
function dayInfo(k){const h=st.hol||{on:true,am:true,key:true},Y=yearDays(+k.slice(0,4));
 const fer=h.on?(Y.H[k]||(h.am?Y.AM[k]:'')||''):'';const key=h.key?(Y.K[k]||''):'';return{fer,key}}
function nextHoliday(){const t=new Date();for(let i=0;i<400;i++){const d=addD(t,i),inf=dayInfo(dkey(d));if(inf.fer)return{d,t:inf.fer,i}}return null}
function repText(r,date,more){const extra=(more||[]).length;if(!r||!r.f)return extra?'Le '+pd(date).getDate()+' et '+extra+' autre'+(extra>1?'s':'')+' date'+(extra>1?'s':''):'Une seule fois';const s=pd(date);let t;
 if(r.f==='d')t=r.i>1?`Tous les ${r.i} jours`:'Tous les jours';
 else if(r.f==='wd')t='Du lundi au vendredi';
 else if(r.f==='w'){const ds=(r.days&&r.days.length?r.days:[wd(s)]).slice().sort();const names=ds.map(i=>'le '+DN[i]);const l=names.length>1?names.slice(0,-1).join(', ')+' et '+names.at(-1):names[0];t=(r.i>1?`Toutes les ${r.i} semaines, `:'Chaque semaine, ')+(ds.length===7?'tous les jours':l)}
 else if(r.f==='m')t=(r.i>1?`Tous les ${r.i} mois`:'Chaque mois')+', le '+s.getDate();
 else t='Chaque année, le '+s.getDate()+' '+MN[s.getMonth()];
 if(r.until){const u=pd(r.until);t+=`, jusqu’au ${u.getDate()} ${MN[u.getMonth()]}`}else if(r.count)t+=`, ${r.count} fois`;if(extra)t+=`, et ${extra} date${extra>1?'s':''} en plus`;return t}
try{setTimeout(()=>applyIcon(st&&st.ui&&st.ui.icon),0)}catch(e){}
let BOOTV='week';let anchor=(()=>{try{const o=JSON.parse(localStorage.getItem('plume-anchor')||'null');if(o&&Date.now()-o.at<3*3600000){if(o.v)BOOTV=o.v;return new Date(o.d)}}catch(e){}return new Date()})(),tool='sel',dir=0,SEL=[];
try{if(st&&['day','week','month','year'].includes(BOOTV))st.view=BOOTV}catch(e){}
addEventListener('pagehide',()=>{try{localStorage.setItem('plume-anchor',JSON.stringify({d:anchor.getTime(),v:st.view,at:Date.now()}))}catch(e){}});document.addEventListener('visibilitychange',()=>{if(document.hidden)try{localStorage.setItem('plume-anchor',JSON.stringify({d:anchor.getTime(),v:st.view,at:Date.now()}))}catch(e){}});
const icPin='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>';
const placeOf=e=>((e&&e.loc)||(cat(e&&e.c)||{}).place||'').trim();
const gmapUrl=a=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(a);
const mapUrl=a=>{const q=encodeURIComponent(a);return /Mac|iPhone|iPad|iPod/.test(navigator.userAgent)?'https://maps.apple.com/?daddr='+q:'https://www.google.com/maps/dir/?api=1&destination='+q};
const ZOOMS=[[1,'Standard'],[1.15,'Grand'],[1.3,'Très grand']];
function zoomBtn(){const b=$('zoomB');if(!b)return;const i=ZOOMS.findIndex(z=>z[0]===st.ui.fs);b.dataset.z=i;b.hidden=st.view==='month'||st.view==='year';b.title='Zoom du calendrier '+(ZOOMS[i]||ZOOMS[0])[1].toLowerCase()+', touche pour changer (Ctrl ou ⌘ + Alt + plus ou moins)'}
function setZoom(d,abs){const i=Math.max(0,ZOOMS.findIndex(z=>z[0]===st.ui.fs));const j=abs!=null?abs:Math.max(0,Math.min(ZOOMS.length-1,i+d));st.ui.fs=ZOOMS[j][0];save();render();toast('Calendrier en zoom '+ZOOMS[j][1].toLowerCase())}
const MOODS=[['','Neutre','🤍',''],['calme','Sereine','🌿','#5f9e86'],['joie','Joyeuse','☀️','#e0a43a'],['tendre','Tendre','🌸','#e07a9c'],['energie','Pleine d’énergie','⚡','#ee7b4f'],['reve','Rêveuse','🌙','#8a7ad8'],['focus','Concentrée','🎯','#4a86d0'],['fatigue','Fatiguée','🌙','#2f4275'],['melancolie','Mélancolique','🌧️','#9fb6d8'],['fiere','Fière','✨','#b05fb0'],['amour','Amoureuse','💗','#d9506e'],['zen','Apaisée','🍵','#8aa05a']];
const moodOf=()=>MOODS.find(m=>m[0]===st.mood&&m[0]);
const baseAcc=()=>{const m=moodOf();return m?m[3]:(st.accent||'')};
const ICONS=[['rose','Rose','#ffc2d4','#c9bfff','#fff'],['nuit','Nuit','#1c2a66','#3b2d6e','#e9e4ff'],['sauge','Sauge','#cfe9d6','#9fcfb5','#fff'],['peche','Pêche','#ffd9b8','#ffb3a7','#fff'],['creme','Crème','#fbf4ea','#efe3d3','#c98aa7'],['encre','Encre','#2b2232','#4a3b55','#ffc2d4']];
const icoSvg=(a,b,f)=>`<svg viewBox="0 0 64 64" width="52" height="52"><defs><linearGradient id="ig${a.slice(1)}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#ig${a.slice(1)})"/><path d="M44 14c-12 2-22 12-24 28l-3 8 4-2c3-9 9-16 17-21-6 6-10 12-12 19 10-2 17-11 18-32z" fill="${f}"/></svg>`;
function applyIcon(k){k=k||'rose';try{localStorage.setItem('plume-icon',k)}catch(e){}if(!window.PLUME_APPV)return;const q=s=>document.querySelector(s);const t=q('link[rel=apple-touch-icon]'),i=q('link[rel=icon]');
 if(t)t.href=k==='rose'?'icons/apple-touch-icon.png':'icons/alt/'+k+'-180.png';if(i)i.href=k==='rose'?'icons/icon-192.png':'icons/alt/'+k+'-192.png';
 fetch('manifest.webmanifest').then(r=>r.json()).then(m=>{if(k!=='rose')m.icons=[{src:location.origin+'/icons/alt/'+k+'-192.png',sizes:'192x192',type:'image/png'},{src:location.origin+'/icons/alt/'+k+'-512.png',sizes:'512x512',type:'image/png'}];m.start_url=location.origin+'/';const l=q('link[rel=manifest]');if(l)l.href=URL.createObjectURL(new Blob([JSON.stringify(m)],{type:'application/manifest+json'}))}).catch(()=>{})}
const ACCS=[['#e2557a','Framboise'],['#ff7eb6','Rose'],['#7b6cf6','Lilas'],['#4fae8b','Sauge'],['#f08a4b','Pêche'],['#4a9be8','Ciel'],['#2b2232','Encre']];
const mq=matchMedia('(prefers-color-scheme: dark)');

/* couleurs intelligentes : l'interface s'accorde à la couleur choisie et reste lisible */
function hexRgb(h){h=h.replace('#','');if(h.length===3)h=h.split('').map(x=>x+x).join('');const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255]}
function rgbHsl([r,g,b]){r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2;let h=0,s=0;if(M!==m){const d=M-m;s=l>.5?d/(2-M-m):d/(M+m);h=M===r?(g-b)/d+(g<b?6:0):M===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s*100,l*100]}
function hsl(h,s,l){s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));return'#'+[f(0),f(8),f(4)].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('')}
const lum=hex=>{const c=hexRgb(hex).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const AMB={fatigue:{'--acc':'#a9bcff','--onacc':'#0e1530','--bg':'#0e1530','--card':'#16204a','--soft':'#1d2958','--line':'#25336a','--hov':'#2a3a76','--seg':'#1d2958','--segon':'#2f4080','--sheet':'#16204a','--top':'#0e1530cc','--today':'#1a2554','--dash':'#33448a','--nextbg':'linear-gradient(135deg,#1c2a66,#2a2560)','--nextink':'#cdd7ff','--ink':'#eef1ff','--mut':'#97a3d1','--glass':'#ffffff12'},
 melancolie:{'--acc':'#5f7ba6','--onacc':'#ffffff','--bg':'#edf2f9','--card':'#fafcff','--soft':'#e3eaf4','--line':'#d4deec','--hov':'#dbe4f1','--seg':'#e0e8f3','--segon':'#ffffff','--sheet':'#fafcff','--top':'#edf2f9cc','--today':'#f3f7fc','--dash':'#c2d0e4','--nextbg':'linear-gradient(135deg,#dde7f5,#e5e5f4)','--nextink':'#4a5d7e','--ink':'#2c3546','--mut':'#7684a0','--glass':'#ffffff80'}};
function smartTheme(dark){const r=document.documentElement,base=baseAcc();
 ['--ink','--mut'].forEach(k=>r.style.removeProperty(k));
 if(AMB[st.mood]){const A=AMB[st.mood];for(const k in A)r.style.setProperty(k,A[k]);moodBtn();return}
 if(!base){/* neutre : doux, chaud, calé sur clair ou sombre */
  const N=dark?{'--acc':'#ddd5cf','--onacc':'#1a181c','--bg':'#141316','--card':'#1c1b1e','--soft':'#252327','--line':'#2c2a2e','--hov':'#302e33','--seg':'#252327','--segon':'#37343a','--sheet':'#1c1b1e','--top':'#141316cc','--today':'#232126','--dash':'#3a373d','--nextbg':'linear-gradient(135deg,#2b282b,#25252c)','--nextink':'#cdc6cb'}
   :{'--acc':'#5b5361','--onacc':'#ffffff','--bg':'#f7f5f3','--card':'#ffffff','--soft':'#f1eeeb','--line':'#e9e4df','--hov':'#ebe6e2','--seg':'#eeeae6','--segon':'#ffffff','--sheet':'#ffffff','--top':'#f7f5f3cc','--today':'#fbfaf8','--dash':'#ddd6d0','--nextbg':'linear-gradient(135deg,#f0ece8,#eae8ee)','--nextink':'#5c5560'};
  for(const k in N)r.style.setProperty(k,N[k]);moodBtn();return}
 let[h,sa,l]=rgbHsl(hexRgb(base));
 /* accent lisible sur le fond : on éclaircit en sombre, on fonce en clair */
 const card=dark?'#1e1922':'#ffffff';let acc=base,g=0;while(contrast(acc,card)<3&&g++<40){l+=dark?2:-2;acc=hsl(h,sa,Math.max(5,Math.min(92,l)))}
 r.style.setProperty('--acc',acc);
 /* texte posé sur l'accent : blanc ou encre, le plus lisible */
 r.style.setProperty('--onacc',contrast(acc,'#ffffff')>=2.6?'#ffffff':'#2b2232');
 const P=['--bg','--card','--soft','--line','--hov','--seg','--segon','--sheet','--top','--today','--dash','--nextbg','--nextink','--glass'];
 if(st.ui.smartCol===false||sa<8){P.forEach(k=>r.style.removeProperty(k));moodBtn();return}
 const S=Math.min(sa,60);
 const V=dark?{'--bg':hsl(h,S*.22,7.5),'--card':hsl(h,S*.2,11.5),'--soft':hsl(h,S*.2,16),'--line':hsl(h,S*.18,19),'--hov':hsl(h,S*.2,21),'--seg':hsl(h,S*.2,16),'--segon':hsl(h,S*.2,24),'--sheet':hsl(h,S*.2,11.5),'--top':hsl(h,S*.22,7.5)+'cc','--today':hsl(h,S*.3,14),'--dash':hsl(h,S*.18,24),'--nextbg':`linear-gradient(135deg,${hsl(h,S*.45,20)},${hsl((h+40)%360,S*.4,18)})`,'--nextink':hsl(h,S*.25,80)}
 :{'--bg':hsl(h,S*.5,97.6),'--card':'#ffffff','--soft':hsl(h,S*.45,95),'--line':hsl(h,S*.4,91),'--hov':hsl(h,S*.45,91.5),'--seg':hsl(h,S*.45,93),'--segon':'#ffffff','--sheet':'#ffffff','--top':hsl(h,S*.5,97.6)+'cc','--today':hsl(h,S*.8,98.5),'--dash':hsl(h,S*.35,85),'--nextbg':`linear-gradient(135deg,${hsl(h,S*1.2,93)},${hsl((h+40)%360,S*1.1,93)})`,'--nextink':hsl(h,S*.35,35)};
 for(const k in V)r.style.setProperty(k,V[k]);moodBtn()}
function moodBtn(){const b=$('moodB');if(!b)return;const m=moodOf();b.innerHTML=`<i style="background:${m?m[3]:'conic-gradient(from 200deg,#e9e4df,#cfc6cc,#e9e4df)'}"></i><span>${m?m[2]:'🤍'}</span>`;b.title=m?'Humeur '+m[1]+', touche pour changer':'Mon humeur, change la couleur de l’app'}
function moodDlg(){
 sheet(`<h2>Ton humeur du moment</h2><p class="hint">Choisis une humeur, toute l’app prend sa couleur. Neutre garde un ton doux qui suit le mode clair ou sombre.</p>
 <div class="moods" id="mdL">${MOODS.map(([id,n,e,c])=>`<button data-m="${id}" class="${(moodOf()?st.mood:'')===id&&(id||!st.accent)?'on':''}"><i style="background:${c||'conic-gradient(from 200deg,#ece7e2,#cdc4ca,#ece7e2)'}">${e}</i><span>${n}</span></button>`).join('')}</div>
 <div class="acts"><button class="btn pri" id="mdOk">Terminé</button></div>`,sh=>{
  sh.querySelector('#mdL').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;st.mood=b.dataset.m;if(!st.mood)st.accent='';save();const m=moodOf();toast(m?'Humeur '+m[1].toLowerCase()+' '+m[2]:'Retour au neutre');sh.querySelectorAll('#mdL button').forEach(y=>y.classList.toggle('on',y===b));applyTheme()};
  sh.querySelector('#mdOk').onclick=()=>{render();close()}})}
function applyTheme(){const r=document.documentElement,t=st.theme||'auto',vt=r.getAttribute('data-theme');
 let dark=t==='dark'||(t==='auto'&&(vt?vt==='dark':mq.matches));if(st.mood==='fatigue')dark=true;else if(st.mood==='melancolie')dark=false;r.dataset.mode=dark?'dark':'light';
 smartTheme(dark);$('cs').content=dark?'dark':'light'}
$('moodB').onclick=()=>moodDlg();
$('qaB').onclick=()=>{const o=document.body.classList.toggle('qa-open');$('qaB').setAttribute('aria-expanded',o);if(o)setTimeout(()=>$('qa').focus(),30);else $('qa').blur()};
$('toolsB').onclick=()=>{const o=document.body.classList.toggle('tools-open');$('toolsB').setAttribute('aria-expanded',o)};
/* glisser à gauche ou à droite pour changer de jour, de semaine ou de mois */
(()=>{let x0=null,y0=0,t0=0;const c=$('cal');c.addEventListener('touchstart',e=>{if(e.touches.length!==1||e.target.closest('.ev,.night .hd'))return x0=null;x0=e.touches[0].clientX;y0=e.touches[0].clientY;t0=Date.now()},{passive:true});c.addEventListener('touchend',e=>{if(x0==null)return;const t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;x0=null;if(Date.now()-t0<600&&Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.6&&tool==='sel')go(dx<0?1:-1)},{passive:true})})();
$('zoomB').onclick=()=>{const i=Math.max(0,ZOOMS.findIndex(z=>z[0]===st.ui.fs));setZoom(0,(i+1)%ZOOMS.length)};
addEventListener('keydown',e=>{if(!(e.ctrlKey||e.metaKey)||!e.altKey)return;if(['=','+','Equal','NumpadAdd'].includes(e.key)||e.code==='Equal'||e.code==='NumpadAdd'){e.preventDefault();setZoom(1)}else if(e.key==='-'||e.code==='Minus'||e.code==='NumpadSubtract'){e.preventDefault();setZoom(-1)}else if(e.code==='Digit0'||e.code==='Numpad0'){e.preventDefault();setZoom(0,0)}});
mq.addEventListener&&mq.addEventListener('change',()=>{applyTheme()});
new MutationObserver(()=>{if((st.theme||'auto')==='auto')applyTheme()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
const cat=id=>st.cats.find(c=>c.id===id)||(id==null||id==='_free'?{name:'Éphémère',col:'#efe8f6',eph:1}:{name:'Sans couleur',col:'#eeeeee'});
/* motif lisible sur chaque teinte : même famille de couleur, assez foncé pour se voir, jamais criard */
const deep=c=>{try{const[h,sa,l]=rgbHsl(hexRgb(c));const S=sa<12?sa:Math.min(72,sa*.8+18);let L=Math.max(28,l-30),d=hsl(h,S,L),g=0;while(contrast(d,c)<1.9&&g++<20){L=Math.max(18,L-3);d=hsl(h,S,L)}while(contrast(d,c)>3.2&&g++<40){L=Math.min(l-8,L+3);d=hsl(h,S,L)}return d}catch(e){return '#00000055'}};
const patOf=c=>c.pat||(c.dot?'dots':'');
const bg=c=>{const p=patOf(c);let d=p&&c.pat?deep(c.col):(c.dot||deep(c.col));if(!/^#[0-9a-f]{6}$/i.test(d||''))d='#8a7f8c';if(!/^#[0-9a-f]{3,8}$/i.test(c.col||''))return '#eee';return p==='dots'?`radial-gradient(circle,${d}b0 1.6px,transparent 2.1px) 0 0/10px 10px,${c.col}`:p==='stripes'?`repeating-linear-gradient(135deg,${d}${(()=>{try{const l=rgbHsl(hexRgb(c.col))[2];return l>88?'90':l>78?'6a':'4a'}catch(e){return '6a'}})()} 0 2.5px,transparent 2.5px 9px),${c.col}`:c.col};
const PAL_H=[[345,'Rose'],[12,'Corail'],[32,'Pêche'],[50,'Miel'],[85,'Anis'],[140,'Vert'],[168,'Menthe'],[198,'Ciel'],[222,'Bleu'],[262,'Lavande'],[300,'Mauve']];
const PAL_T=[[96,80],[91,78],[86,72],[80,62],[73,50]];
const PASTELS=(()=>{const o=[];PAL_T.forEach(([l,sa])=>PAL_H.forEach(([h])=>o.push(hsl(h,sa,l))));['#faf6f0','#f1e9df','#e6dccf','#e9e8ec','#dcdde3'].forEach(x=>o.push(x));return o})();

/* sauvegarde + compte */
let SYNC='local';function syncDot(s){SYNC=s;const d=$('sdot');if(!d)return;d.className='sdot '+s;const T={ok:'Tout est sauvegardé',saving:'Sauvegarde en cours',warn:navigator.onLine?'Souci de sauvegarde en ligne, tes données restent sur cet appareil':'Hors ligne, tout est gardé sur cet appareil et sera envoyé au retour du réseau',local:'Sauvegardé sur cet appareil'};$('clock').title=T[s]||'';$('clock').setAttribute('aria-label',T[s]||'')}
addEventListener('offline',()=>syncDot('warn'));addEventListener('online',()=>{if(ref){syncDot('saving');push()}else syncDot('local')});
let ref=null,pushT=null,lastRemote='',writing=false,again=false,localAt=+(localStorage.getItem(KEY+'-at')||0);
function save(){typeof badge==='function'&&badge();typeof pushSoon==='function'&&pushSoon();typeof tray==='function'&&setTimeout(tray,50);localAt=Date.now();try{localStorage.setItem(KEY,JSON.stringify(st));localStorage.setItem(KEY+'-at',localAt)}catch(e){toast('Mémoire pleine, retire une photo')}if(ref){syncDot(navigator.onLine?'saving':'warn');clearTimeout(pushT);pushT=setTimeout(push,700)}histUI()}
let gotRemote=false,held=false;
/* sauvegardes automatiques : une par jour, les 7 derniers jours gardés en ligne */
let BK=null;async function autoBk(json){if(!BK)return;const day=dkey(new Date());try{if(localStorage.getItem('plume-bk')===day)return;const L=JSON.parse(json);if(!L.onboarded&&!(L.ev||[]).length)return;await BK(new Date().getDay()).set({json,at:Date.now(),day});localStorage.setItem('plume-bk',day)}catch(e){}}
async function bkDlg(){if(!BK){toast('Les sauvegardes en ligne arrivent dès que tu es connectée');return}
 sheet(`<h2>Mes sauvegardes</h2><p class="hint">Plume garde une copie de ton agenda chaque jour, pendant 7 jours. Tu peux revenir à l’une d’elles à tout moment.</p><div class="bkl" id="bkL"><p class="hint">Chargement…</p></div><div class="acts"><button class="btn pri" id="bkOk">Fermer</button></div>`,async sh=>{sh.querySelector('#bkOk').onclick=close;
  const out=[];for(let i=0;i<7;i++){try{const x=await BK(i).get();if(x.exists){const v=x.data();if(v&&v.json)out.push(v)}}catch(e){}}
  out.sort((a,b)=>b.at-a.at);const L=sh.querySelector('#bkL');if(!L)return;
  L.innerHTML=out.length?out.map((v,i)=>{let n=0;try{n=(JSON.parse(v.json).ev||[]).length}catch(e){}const d=new Date(v.at);return `<div class="row"><span><b>${cap(DN[wd(d)])} ${d.getDate()} ${MN[d.getMonth()]}</b><br><span class="hint">à ${fm(d.getHours()*60+d.getMinutes())} · ${n} moment${n>1?'s':''}</span></span><button class="btn" data-i="${i}">Revenir ici</button></div>`}).join(''):'<p class="hint">Pas encore de sauvegarde. La première se fait aujourd’hui, dès ton prochain changement.</p>';
  L.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const v=out[+b.dataset.i];if(b.dataset.c!=='1'){b.dataset.c='1';b.textContent='Confirmer';b.classList.add('danger');return}
   try{snap();const o=JSON.parse(v.json);Object.keys(st).forEach(k=>delete st[k]);Object.assign(st,o);save();close();render();toast('Agenda remis comme le '+new Date(v.at).getDate()+' '+MN[new Date(v.at).getMonth()],'',true)}catch(x){toast('Cette sauvegarde est illisible')}}})}
async function push(){if(!ref)return;if(BOOT_EMPTY&&!gotRemote){held=true;return}if(writing){again=true;return}writing=true;
 try{if(!navigator.onLine)throw{code:'offline'};const json=JSON.stringify(st);lastRemote=json;await ref.set({json,at:localAt||Date.now()});syncDot('ok');autoBk(json)}catch(e){syncDot('warn');if(e&&e.code==='quota_exceeded')toast('Espace en ligne plein, retire des photos');else if(e&&e.code==='invalid_argument'){ref=null;$('cloud').classList.remove('on');toast('Sauvegarde en ligne impossible, il y a trop de photos. Retire en une ou deux.')}}
 writing=false;if(again){again=false;push()}}
(async()=>{try{const C=window.claude;if(!C||!C.use)return readyRes();
 const [d,u]=await Promise.all([C.use('db'),C.use('user')]);if(!d||!u)return readyRes();const id=await u.id();if(!id)return readyRes();
 ref=d.doc('data/users/'+id+'/agenda3');BK=k=>d.doc('data/users/'+id+'/bk-'+k);let first=true;
 ref.onSnapshot(s=>{
  const fresh0=BOOT_EMPTY&&!gotRemote;
  if(s.exists){const b=s.data();if(b&&typeof b.json==='string'&&b.json!==lastRemote&&!(s.metadata&&s.metadata.hasPendingWrites)){if(!fresh0&&(pushT&&localAt>(b.at||0)||writing||localAt>(b.at||0)+1500)){gotRemote=true;readyRes();push();return}try{const r=JSON.parse(b.json);if(r&&r.cats){const v0=st.view;st=r;if(v0)st.view=v0;lastRemote=b.json;localAt=b.at||Date.now();try{localStorage.setItem(KEY,b.json);localStorage.setItem(KEY+'-at',localAt)}catch(e){}if(st.onboarded&&window.onbRedraw){window.onbRedraw=null;close()}render()}}catch(e){}}}
  if(!gotRemote&&(!s.metadata||!s.metadata.fromCache||s.exists)){gotRemote=true;readyRes();if(held){held=false;push()}}
  if(!s.exists&&gotRemote&&!(s.metadata&&s.metadata.fromCache)&&!window._plInit){window._plInit=1;push()}
  if(!(s.metadata&&s.metadata.fromCache)&&ref){$('cloud').classList.add('on');if(!pushT&&!writing&&SYNC!=='warn')syncDot('ok')}first=false},()=>{gotRemote=true;readyRes();ref=null;$('cloud').classList.remove('on');syncDot('warn')});
}catch(e){}})();

/* occurrences */
function occ(k){const d=pd(k),out=[];
 for(const e of st.ev)if(occurs(e,k))out.push({...e,od:k});
 return out.sort((a,b)=>a.s-b.s)}
const wakeReg=d=>st.sleep.weOn&&wd(d)>=5?st.sleep.we:st.sleep.wk;
const wakeOf=d=>{const o=(st.sl||{})[dkey(d)];return o&&o.w!=null?o.w:wakeReg(d)};
const bedOf=d=>{const o=(st.sl||{})[dkey(d)];return o&&o.b!=null?o.b:st.sleep.bed};
function freeMin(k,fromMin){const d=pd(k),w=Math.max(wakeOf(d),fromMin||0),b=bedOf(d);if(b<=w)return 0;
 const l=occ(k),iv=[...l.map(e=>[e.s,e.e]),...trips(l).map(t=>[t.s,t.e])].map(([a,c])=>[Math.max(a,w),Math.min(c,b)]).filter(([a,c])=>c>a).sort((x,y)=>x[0]-y[0]);
 let busy=0,cs=-1,ce=-1;iv.forEach(([a,c])=>{if(a>ce){if(ce>cs)busy+=ce-cs;cs=a;ce=c}else ce=Math.max(ce,c)});if(ce>cs)busy+=ce-cs;return b-w-busy}
function trips(list){const out=[];
 list.forEach(e=>{if(!cat(e.c).trip)return;const A=e.ta??(+st.travel||0),R=e.tr??(+st.travel||0);
  if(A>0){const b=Math.max(START*60,e.s-A);if(e.s>START*60&&!list.some(o=>o.id!==e.id&&o.e>b&&o.s<e.s))out.push({s:b,e:e.s,ev:e,k:'a'})}
  if(R>0){const a=Math.min(END*60,e.e+R);if(e.e<END*60&&!list.some(o=>o.id!==e.id&&o.s<a&&o.e>e.e))out.push({s:e.e,e:a,ev:e,k:'r'})}});return out}

/* rendu */
const hp=()=>{const v=getComputedStyle(document.documentElement).getPropertyValue('--hp').trim();const n=parseFloat(v);return n?(v.endsWith('rem')?n*parseFloat(getComputedStyle(document.documentElement).fontSize):n):52};
const wkStart=d=>st.ui.ws===0?addD(d,-d.getDay()):mon(d);
const days=()=>(st.view==='month'||st.view==='year')?(()=>{const a=new Date(anchor.getFullYear(),anchor.getMonth(),1),n=new Date(a.getFullYear(),a.getMonth()+1,0).getDate();return Array.from({length:n},(_,i)=>addD(a,i))})():st.view==='day'?[addD(anchor,0)]:[0,1,2,3,4,5,6].map(i=>addD(wkStart(anchor),i)).filter(d=>st.ui.we||wd(d)<5);
const isoW=d=>{const t=new Date(d.getFullYear(),d.getMonth(),d.getDate()+3-wd(d)),f=new Date(t.getFullYear(),0,4);return 1+Math.round(((t-f)/864e5-3+wd(f))/7)};
const FIT_IN='<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>',FIT_OUT='<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
function fitH(){const r=document.documentElement;const fit=st.fit!==false;if(!MOB()){$('fit').innerHTML=fit?FIT_OUT:FIT_IN;$('fit').title=fit?'Agrandir les heures':'Voir toute la journée'}else{try{mobBar()}catch(e){}}
 const zf=+st.ui.fs||1;if(!fit){if(zf>1)r.style.setProperty('--hp',Math.round(52*zf)+'px');else r.style.removeProperty('--hp');return}
 const top=$('cal').getBoundingClientRect().top+scrollY,avail=innerHeight-Math.min(top,innerHeight*.55)-(innerWidth<700?20:40)-(innerWidth<700&&st.view==='day'?8:58);
 const base=Math.max(innerWidth<=560?46:innerHeight<620?22:16,Math.min(64,Math.floor(avail/(END-START+.6))));r.style.setProperty('--hp',Math.round(zf>1?Math.max(base*zf,zf>1.2?60:44):base)+'px')}
let rzT;addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(()=>{fitH();cal()},120)});
function render(){if(typeof MOB==='function'){document.body.classList.toggle('mob',MOB())}if(st.cats.length&&st.cur!=='_free'&&!st.cats.some(c=>c.id===st.cur))st.cur=st.cats[0].id;if(!st.cats.length)st.cur=null;const y0=scrollY;applyUI();applyTheme();header();pal();fitH();cal();side();space();if(Math.abs(scrollY-y0)>1)scrollTo(0,y0);requestAnimationFrame(()=>{if(Math.abs(scrollY-y0)>1)scrollTo(0,y0)})}
function mobBar(){const m=MOB(),q=document.querySelector('.qrow'),f=$('fit'),z=$('zoomB'),vc=document.querySelector('.vctl');if(!q||!f||!z||!vc)return;
 if(m&&f.parentNode!==q){let sp=q.querySelector('.qsp');if(!sp){sp=document.createElement('span');sp.className='qsp'}q.prepend(f,z,sp)}else if(!m&&f.parentNode===q){vc.append(z,f)}
 if(m){const d=st.view==='day',w=st.view==='week',t=d?st.ui.tight!==false:st.ui.wkList!==true;f.classList.add('modeb');f.innerHTML=t?(d?'<span>⤒</span>Journée entière':'<span>▦</span>Vue globale'):'<span>↕</span>Défilement';f.title=t?'Passer en défilement':'Tout voir sur un écran';f.style.display=d||w?'':'none';z.style.display=d?'':'none'}else{f.classList.remove('modeb');f.style.display='';z.style.display=''}}
/* passage fluide vers un jour (mois, année) */
function goDay(k){const f=()=>{anchor=pd(k);st.view='day';save();render()};
 const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(document.startViewTransition&&!rm){document.documentElement.classList.add('vt-zoom');const t=document.startViewTransition(f);t.finished.finally(()=>document.documentElement.classList.remove('vt-zoom'))}else{f();const g=document.querySelector('#cal>*');if(g&&!rm){g.classList.add('zin')}}}
function header(){zoomBtn();try{mobBar()}catch(e){}try{const tk=dkey(new Date());$('todayB').classList.toggle('isnow',days().some(d=>dkey(d)===tk))}catch(e){}const n=new Date(),h=n.getHours();
 $('hi').textContent=(h<5||h>=18?'Bonsoir ':'Bonjour ')+(st.name||'');
 $('today').textContent=cap(DN[wd(n)])+' '+n.getDate()+' '+MN[n.getMonth()];
 $('av').innerHTML=st.avatar?`<img alt="" src="${st.avatar}">`:esc((st.name||'?')[0].toUpperCase());
 const ds=days(),a=ds[0],b=ds[ds.length-1];
 $('wk').textContent=st.view==='day'?cap(DN[wd(a)])+' '+a.getDate()+' '+MN[a.getMonth()]+(()=>{const i=dayInfo(dkey(a));return i.fer||i.key?' · '+(i.fer||i.key):''})():a.getMonth()===b.getMonth()?`${a.getDate()} au ${b.getDate()} ${MN[b.getMonth()]}`:`${a.getDate()} ${MN[a.getMonth()]} au ${b.getDate()} ${MN[b.getMonth()]}`;
 if(st.view==='month')$('wk').textContent=cap(MN[anchor.getMonth()])+' '+anchor.getFullYear();
 if(st.view==='year')$('wk').textContent=String(anchor.getFullYear());
 if(st.ui.wn&&st.view!=='month'&&st.view!=='year')$('wk').insertAdjacentHTML('beforeend',`<small class="wn">S${isoW(ds[Math.floor(ds.length/2)])}</small>`);$('jump').value=dkey(anchor);[...$('view').children].forEach(x=>x.classList.toggle('on',x.dataset.v===st.view));document.body.classList.toggle('erase',tool==='erase');document.body.classList.toggle('dupmode',tool==='dup');document.body.classList.toggle('selmode',tool==='sel')}
let penArmed=true;
function penSync(){const live=tool!=='sel'&&!(tool==='pen'&&MOB()&&!penArmed);document.body.classList.toggle('drawing',live);document.body.classList.toggle('pen-idle',tool==='pen'&&MOB()&&!penArmed);const b=document.querySelector('#pal [data-t="pen"]');if(b)b.classList.toggle('idle',tool==='pen'&&MOB()&&!penArmed)}
function pal(){setTimeout(penSync,0);
 const icPen='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10z"/><path d="m14 7 3 3"/></svg>';
 const icDup='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';
 const icGum='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 20h12M5.5 15.5l8-8a2 2 0 0 1 3 0l2.5 2.5a2 2 0 0 1 0 3L13 19H8.5z"/><path d="m9 12 5 5"/></svg>';
 const icSel='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 3.5v15l4.2-3.9 2.8 6.3 2.7-1.2-2.7-6.2h5.8z"/></svg>';
 const hint={sel:'',pen:'',dup:'Glisse un moment pour le copier ailleurs, ou touche‑le pour le doubler juste après.',erase:'Gomme les moments, ou trace un cadre pour en effacer plusieurs.'}[tool];
 $('pal').innerHTML=`<button class="tb${tool==='sel'?' on':''}" data-t="sel" title="Flèche, pour sélectionner et naviguer (V)" aria-label="Flèche">${icSel}</button><button class="tb${tool==='pen'?' on':''}" data-t="pen" title="Crayon" aria-label="Crayon">${icPen}</button><button class="tb${tool==='dup'?' on':''}" data-t="dup" title="Dupliquer, ou Alt + glisser" aria-label="Dupliquer">${icDup}</button><button class="tb${tool==='erase'?' on':''}" data-t="erase" title="Gomme" aria-label="Gomme">${icGum}</button>`
 +`<div class="cols-w${tool==='pen'?'':' hide'}"><span class="sep"></span><button class="swn free${st.cur==='_free'?' on':''}" data-c="_free" title="Éphémère, sans couleur ni catégorie"><i></i><span>Éphémère</span></button>`+st.cats.map(x=>`<button class="swn${st.cur===x.id?' on':''}" data-c="${x.id}" title="${st.cur===x.id?'Touche encore pour modifier '+esc(x.name):esc(x.name)}"><i style="background:${bg(x)}"></i><span>${esc(x.name)}</span></button>`).join('')
 +`<button class="tb" data-t="cats" title="Mes couleurs" aria-label="Mes couleurs"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button></div>`
 +(hint?`<span class="thint">${hint}</span>`:'')+(tool==='erase'?`<button class="tb more" data-t="more" title="Plus d’options" aria-label="Plus d’options"><svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5.5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="18.5" cy="12" r="1.7"/></svg></button>`:'')}
function monthCal(){const a=new Date(anchor.getFullYear(),anchor.getMonth(),1),ws=st.ui.ws??1,off=((a.getDay()-ws)+7)%7,start=addD(a,-off),tk=dkey(new Date());
 const end=new Date(a.getFullYear(),a.getMonth()+1,0),cells=Math.ceil((off+end.getDate())/7)*7;const names=[0,1,2,3,4,5,6].map(i=>DN[wd(addD(start,i))].slice(0,3));
 const g=document.createElement('div');g.className='mv'+(dir>0?' in-l':dir<0?' in-r':'');dir=0;
 let h=names.map(n=>`<div class="mvh">${cap(n)}</div>`).join('');
 for(let i=0;i<cells;i++){const d=addD(start,i),k=dkey(d),inM=d.getMonth()===a.getMonth(),L=occ(k),inf=dayInfo(k),max=3;
  h+=`<div class="mvd${inM?'':' out'}${k===tk?' today':''}" data-k="${k}"><div class="mvn"><b>${d.getDate()}</b>${inf.fer?`<em title="${esc(inf.fer)}">férié</em>`:''}</div>${L.slice(0,max).map(e=>{const c=cat(e.c);return `<button class="mve" data-id="${e.id}" data-od="${e.od||''}" data-k="${k}" style="background:${bg(c)}" title="${esc((e.t||c.name)+' · '+fm(e.s)+' à '+fm(e.e))}"><i>${fm(e.s)}</i> ${esc(e.t||c.name)}</button>`}).join('')}${L.length>max?`<span class="mvm">+${L.length-max}</span>`:''}</div>`}
 g.innerHTML=h;$('cal').replaceChildren(g)}
function yearCal(){const Y=anchor.getFullYear(),ws=st.ui.ws??1,tk=dkey(new Date());
 const g=document.createElement('div');g.className='yrv'+(dir>0?' in-l':dir<0?' in-r':'');dir=0;let h='';
 for(let m=0;m<12;m++){const a=new Date(Y,m,1),off=((a.getDay()-ws)+7)%7,n=new Date(Y,m+1,0).getDate();let cnt=0,c='';
  const ini=[0,1,2,3,4,5,6].map(i=>DN[(((ws+6)%7)+i)%7][0].toUpperCase());
  for(let i=0;i<off;i++)c+='<span></span>';
  for(let d=1;d<=n;d++){const k=dkey(new Date(Y,m,d)),L=occ(k);cnt+=L.length;const col=L.length?bg(cat(L[0].c)):'';
   c+=`<button class="yrd${k===tk?' yr-td':''}${L.length?' yr-has':''}" data-k="${k}" title="${d} ${MN[m]}${L.length?' · '+L.length+' moment'+(L.length>1?'s':''):''}"${L.length?` style="--yc:${col.includes('gradient')?cat(L[0].c).col:col}"`:''}>${d}</button>`}
  h+=`<section class="yrm${Y===new Date().getFullYear()&&m===new Date().getMonth()?' yr-now':''}"><button class="yrh" data-m="${m}"><b>${cap(MN[m])}</b>${cnt?`<small>${cnt}</small>`:''}</button><div class="yrw">${ini.map(x=>`<i>${x}</i>`).join('')}</div><div class="yrg">${c}</div></section>`}
 g.innerHTML=h;$('cal').replaceChildren(g)}
const MOB=()=>innerWidth<=560;let touchSel=false;addEventListener('pointerdown',e=>{touchSel=(e.pointerType==='touch'&&tool==='sel')||(tool==='pen'&&MOB()&&!penArmed)},true);
function dayStrip(){const ws=wkStart(anchor),tk=dkey(new Date()),ak=dkey(anchor);return '<div class="dstrip">'+[0,1,2,3,4,5,6].map(i=>{const d=addD(ws,i),k=dkey(d),n=occ(k);return `<button class="ds${k===ak&&st.view==='day'?' on':''}${k===tk?' td':''}" data-k="${k}"><small>${DN[wd(d)].slice(0,3)}</small><b>${d.getDate()}</b><span>${n.slice(0,3).map(e=>`<i style="background:${cat(e.c).col}"></i>`).join('')}</span></button>`}).join('')+'</div>'}
function weekList(){const ws=wkStart(anchor),tk=dkey(new Date()),g=document.createElement('div');g.className='wl'+(dir>0?' in-l':dir<0?' in-r':'');dir=0;let h='';
 for(let i=0;i<7;i++){const d=addD(ws,i),k=dkey(d),L=occ(k).sort((a,b)=>a.s-b.s),inf=dayInfo(k);if(!st.ui.we&&wd(d)>4&&!L.length)continue;
  h+=`<section class="wd${k===tk?' td':''}"><button class="wdh" data-k="${k}"><b>${cap(DN[wd(d)])} ${d.getDate()}</b>${inf.fer?`<em>${esc(inf.fer)}</em>`:''}<span>${L.length?L.length+' moment'+(L.length>1?'s':''):''}</span></button>
  ${L.length?L.map(e=>{const c=cat(e.c),pl=placeOf(e);return `<button class="wev" data-id="${e.id}" data-k="${k}"><i style="background:${bg(c)}"></i><span><b>${esc(e.t||c.name)}</b><small>${fm(e.s)} à ${fm(e.e)}${pl?' · '+esc(pl):''}</small></span></button>`}).join(''):'<p class="wnone">Rien de prévu</p>'}</section>`}
 g.innerHTML=h;$('cal').replaceChildren(g)}
/* journée resserrée sur téléphone : heures vides fines, heures occupées grandes */
let YMAP=null;const Ym=(m,H)=>YMAP?YMAP.y(m):(m-START*60)/60*H;
function tightMap(k,H){const ks=Array.isArray(k)?k:[k],L=ks.flatMap(x=>occ(x)),tk=dkey(new Date()),wkg=ks.length>1;
 let a0=1e9,b0=-1;const mark=(a,b)=>{a0=Math.min(a0,a);b0=Math.max(b0,b)};
 L.forEach(e=>mark(e.s,e.e));try{trips(L).forEach(t=>mark(t.s,t.e))}catch(x){}
 if(ks.includes(tk)){const d=new Date(),m=d.getHours()*60+d.getMinutes();if(m>=START*60&&m<=END*60)mark(m,m+1)}
 let a,b;if(b0<0){a=Math.max(START,8)*60;b=Math.min(END,20)*60}else{a=Math.max(START*60,Math.floor(a0/60)*60-60);b=Math.min(END*60,Math.ceil(b0/60)*60+60)}
 if(!wkg){a=START*60;b=END*60}
 const MIN=6*60;while(b-a<MIN&&(a>START*60||b<END*60)){if(a>START*60)a-=60;if(b-a<MIN&&b<END*60)b+=60}
 const hrs=(b-a)/60,T=Math.max(360,innerHeight-(wkg?150:190)),ph=Math.max(wkg?32:26,Math.min(96,Math.floor(T/hrs)));
 const y=m=>(Math.max(a,Math.min(b,m))-a)/60*ph;const inv=py=>a+Math.max(0,Math.min(b-a,py/ph*60));
 let lines='';for(let m=a+60;m<b;m+=60)lines+=`<i class="tl" style="top:${y(m)}px"></i>`;
 return {y,inv,lines,a,b,small:h=>h*60<a||h*60>b}}
(()=>{let tip=null;const show=el=>{if(!tip){tip=document.createElement('div');tip.id='evtip';document.body.appendChild(tip)}tip.textContent=el.dataset.tip;const r=el.getBoundingClientRect();tip.classList.add('on');const w=tip.offsetWidth,h=tip.offsetHeight;let x=Math.min(innerWidth-w-8,Math.max(8,r.left+r.width/2-w/2)),y=r.bottom+6;if(y+h>innerHeight-8)y=r.top-h-6;tip.style.left=x+'px';tip.style.top=y+'px'};
 addEventListener('mouseover',e=>{const i=e.target.closest&&e.target.closest('.ninfo');if(i)show(i);else if(tip)tip.classList.remove('on')});addEventListener('scroll',()=>tip&&tip.classList.remove('on'),true)})();
function fitEvs(){document.querySelectorAll('#cal .cg .ev:not(.ghost)').forEach(el=>{el.classList.add('wrap');let k=1;el.style.setProperty('--k',k);const xs=el.classList.contains('xs');
 if(xs){const sp=el.querySelector('span');if(sp)sp.style.display='inline'}
 const bb=el.querySelector('b');if(bb&&!xs)el.classList.add('nobrk');const over=()=>el.scrollHeight>el.clientHeight+1||el.scrollWidth>el.clientWidth+1||(bb&&bb.scrollWidth>bb.clientWidth+1);
 let g=0;while(over()&&k>0.5&&g++<14){k=+(k-0.05).toFixed(2);el.style.setProperty('--k',k)}
 if(over()&&el.classList.contains('nobrk')){el.classList.remove('nobrk');k=1;el.style.setProperty('--k',k);g=0;while((el.scrollHeight>el.clientHeight+1||el.scrollWidth>el.clientWidth+1)&&k>0.6&&g++<10){k=+(k-0.06).toFixed(2);el.style.setProperty('--k',k)}}
 if(xs&&(el.scrollHeight>el.clientHeight+1||el.scrollWidth>el.clientWidth+1)){const sp=el.querySelector('span');if(sp)sp.style.display='none'}
 el.title=(el.querySelector('b')||{}).textContent+' · '+((el.querySelector('span')||{}).textContent||'')})}
function cal(){const y0=scrollY,r=calDraw();try{fitEvs()}catch(e){}if(Math.abs(scrollY-y0)>1)scrollTo(0,y0);requestAnimationFrame(()=>{if(Math.abs(scrollY-y0)>1)scrollTo(0,y0)});return r}
function calDraw(){if(st.view==='month')return monthCal();if(st.view==='year')return yearCal();if(MOB()&&st.view==='week'&&st.ui.wkList===true)return weekList();const ds=days(),H=hp(),tk=dkey(new Date());YMAP=(MOB()&&st.view==='day'&&st.ui.tight!==false)?tightMap(dkey(ds[0]),H):(MOB()&&st.view==='week')?tightMap(ds.map(dkey),H):null;
 const g=document.createElement('div');g.className='cg'+(st.view==='day'?' day':MOB()?' wkg':'')+(YMAP?' tight':'')+(dir>0?' in-l':dir<0?' in-r':'');dir=0;
 g.style.gridTemplateColumns=`${MOB()&&ds.length>1?30:46}px repeat(${ds.length},minmax(0,1fr))`;
 let h='<div></div>'+ds.map(d=>{const k=dkey(d),pins=st.posts.filter(p=>p.due===k&&!p.done).length;const inf=dayInfo(k);return `<button class="dh${k===tk?' today':''}${inf.fer?' fer':''}" data-k="${k}" title="${esc([inf.fer,inf.key].filter(Boolean).join(' · '))}"><small>${DN[wd(d)].slice(0,3)}</small><b>${d.getDate()}</b>${inf.fer||inf.key?`<em class="hl ${inf.fer?'f':'k'}">${esc(inf.fer||inf.key)}</em>`:'<em class="hl" style="visibility:hidden">.</em>'}<span class="pin">${'<i></i>'.repeat(Math.min(pins,3))}</span></button>`}).join('');
 h+='<div class="hours">'+Array.from({length:END-START+1},(_,i)=>`<div style="top:${Ym((START+i)*60,H)}px"${YMAP&&YMAP.small(START+i)?' class="sm"':''}>${(START+i)%24}h</div>`).join('')+'</div>';
 h+=ds.map(d=>`<div class="col${dkey(d)===tk?' today':''}${dayInfo(dkey(d)).fer?' fer':''}" data-k="${dkey(d)}" style="height:${Ym(END*60,H)}px">${YMAP?YMAP.lines:''}</div>`).join('');
 g.innerHTML=h;$('cal').replaceChildren(g);if(MOB()&&st.view==='day'){$('cal').insertAdjacentHTML('afterbegin',dayStrip());}
 ds.forEach(d=>{const k=dkey(d),col=g.querySelector(`.col[data-k="${k}"]`),list=occ(k);
  if(st.ui.sleepCal!==false){const k=dkey(d),w=wakeOf(d),b=bedOf(d),o=(st.sl||{})[k]||{};{const z=document.createElement('div'),hh=Ym(Math.max(w,START*60),H);z.className='night'+(o.w!=null?' moved':'')+(hh<14?' edge':'');z.style.top='0';z.style.height=hh+'px';z.innerHTML='<span data-sl="'+dkey(addD(d,-1))+'"><em>Réveil </em>'+fm(w)+(YMAP&&w<YMAP.a?' ↑':'')+'</span><i class="hd" data-sk="'+k+'" data-sw="w"></i>';col.appendChild(z)}
   {const bb=b<w?b+1440:b,yb=Ym(Math.min(bb,END*60),H),hb=Ym(END*60,H)-yb;const z=document.createElement('div');z.className='night bot'+(o.b!=null?' moved':'')+(hb<14?' edge':'');z.style.top=yb+'px';z.style.height=hb+'px';z.innerHTML='<i class="hd" data-sk="'+k+'" data-sw="b"></i><span data-sl="'+k+'"><em>Coucher </em>'+fm(b)+(YMAP&&bb>YMAP.b?' ↓':'')+'</span>';col.appendChild(z)}}
  trips(list).forEach(t=>{const el=document.createElement('div');el.className='trip';el.dataset.id=t.ev.id;el.dataset.k=t.k;el.dataset.od=k;el.style.top=Ym(t.s,H)+1+'px';el.style.height=Math.max(10,Ym(t.e,H)-Ym(t.s,H)-2)+'px';el.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${t.k==='a'?'<path d="M5 12h14M13 6l6 6-6 6"/>':'<path d="M19 12H5M11 6l-6 6 6 6"/>'}</svg><span>${fd(t.e-t.s)}</span>${st.ui.tripTime?`<em>·${t.k==='a'?fm(t.s):fm(t.e)}</em>`:''}`;el.title=(t.k==='a'?'Départ à '+fm(t.s):'Rentrée vers '+fm(t.e))+', '+fd(t.e-t.s)+'. Touche pour régler.';col.appendChild(el)});
  lanes(list).forEach(([e,i,n])=>col.appendChild(evEl(e,i,n)));
  if(k===tk){const n=new Date(),m=n.getHours()*60+n.getMinutes();if(m>=START*60&&(!YMAP||(m>=YMAP.a&&m<=YMAP.b))){const nl=document.createElement('div');nl.className='now';nl.style.top=Ym(m,H)+'px';col.appendChild(nl)}}})}
function ephName(id,k,s0,e0){sheet(`<h3>Un petit nom ?</h3><p class="hint" style="margin:-4px 0 12px">Moment éphémère, ${fm(s0)} à ${fm(e0)}. Sans couleur ni catégorie, juste pour cette fois.</p><div class="f"><input type="text" id="ephT" maxlength="60" placeholder="Ex. Appeler maman, pause, RDV…" autocomplete="off"></div><div class="acts"><button class="btn" id="ephX">Sans nom</button><button class="btn pr" id="ephOk">Poser</button></div>`,sh=>{const t=sh.querySelector('#ephT');setTimeout(()=>t.focus(),60);
 const ok=()=>{const e=st.ev.find(x=>x.id===id);if(e){e.t=t.value.trim();save();cal();side()}close();toast(e&&e.t?'« '+e.t+' » posé':'Moment éphémère posé','',true)};sh.querySelector('#ephOk').onclick=ok;sh.querySelector('#ephX').onclick=()=>{close();toast('Moment éphémère posé','',true)};t.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();ok()}})})}
function lanes(list){const out=[];let grp=[],end=-1;
 const flush=()=>{const cols=[];grp.forEach(e=>{let i=cols.findIndex(x=>x<=e.s);if(i<0){i=cols.length;cols.push(0)}cols[i]=e.e;e._l=i});grp.forEach(e=>out.push([e,e._l,cols.length]));grp=[]};
 list.forEach(e=>{if(e.s>=end&&grp.length)flush();grp.push(e);end=Math.max(end,e.e)});if(grp.length)flush();return out}
const I={bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/></svg>',rep:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2"/></svg>',link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"><path d="m5 12 5 5 9-10"/></svg>'};
function evEl(e,i=0,n=1){const c=cat(e.c),H=hp(),el=document.createElement('div');el.className='ev'+(SEL.some(x=>x.id===e.id&&x.od===e.od)?' picked':'')+(c.eph?' eph':'');el.dataset.id=e.id;el.dataset.od=e.od;
 el.style.top=Ym(e.s,H)+1+'px';const hh=Math.max(YMAP?26:10,Ym(e.e,H)-Ym(e.s,H)-2);el.style.height=hh+'px';el.style.setProperty('--h',hh+'px');el.style.left=`calc(${i/n*100}% + 3px)`;el.style.width=`calc(${100/n}% - 6px)`;el.style.background=c.eph&&e.col?e.col:bg(c);if(c.eph&&e.col){el.classList.add('ephc');el.style.setProperty('--ec',e.col)}
 const hgt=Ym(e.e,H)-Ym(e.s,H);if(hgt<34)el.classList.add('xs');
 el.innerHTML=`<div class="rz t"></div><div class="flags">${e.n?`<i class="ninfo" data-tip="${esc(e.n)}" aria-label="Description">i</i>`:''}${(e.links||[]).length?I.link:''}${remsOf(e).length?I.bell+(remsOf(e).length>1?'<small class="rmn">'+remsOf(e).length+'</small>':''):''}${isRec(e)?I.rep:''}</div><b>${esc(e.t||c.name)}</b><span>${fm(e.s)} à ${fm(e.e)}</span><div class="rz b"></div>`;return el}
let postsPending=false;
function side(){const now=new Date(),nm=now.getHours()*60+now.getMinutes();let nx=null;
 for(let i=0;i<14&&!nx;i++){const d=addD(now,i),l=occ(dkey(d)).filter(e=>i>0||e.e>nm);if(l.length)nx={e:l[0],d,i}}
 let h='<h2>Et maintenant</h2>';
 if(nx){const e=nx.e,c=cat(e.c),now0=nx.i===0&&e.s<=nm;let w;
  if(now0)w='Jusqu’à '+fm(e.e);else if(nx.i===0){const m=e.s-nm;w=m<=180?'Dans '+fd(m):'À '+fm(e.s)}else w=(nx.i===1?'Demain':cap(DN[wd(nx.d)]))+' à '+fm(e.s);
  const A=e.ta??(+st.travel||0);if(c.trip&&A&&nx.i===0&&!now0)w+=' · pars à '+fm(Math.max(0,e.s-A));
  const pl=placeOf(e);h+=`<div class="big"><span class="dot" style="width:18px;height:18px;background:${bg(c)}"></span>${esc(e.t||c.name)}</div><p class="when">${w}</p>${pl?`<a class="btn igo nxgo" href="${esc(mapUrl(pl))}" target="_blank" rel="noopener" title="${esc(pl)}">${icPin}Itinéraire</a><a class="gmap" href="${esc(gmapUrl(pl))}" target="_blank" rel="noopener">🗺️ ${esc(pl)} sur Google Maps</a>`:''}`}
 else h+='<div class="big">Rien de prévu</div>';
 const tl=occ(dkey(now)).filter(e=>e.e>nm);if(tl.length>1)h+='<div class="agenda">'+tl.slice(nx&&nx.i===0?1:0).map(e=>`<div><time>${fm(e.s)}</time><span class="dot" style="background:${bg(cat(e.c))}"></span>${esc(e.t||cat(e.c).name)}</div>`).join('')+'</div>';
 if(nm<bedOf(now)){const f=freeMin(dkey(now),nm);if(f>0)h+=`<p class="hint" style="margin-top:10px;color:var(--nextink)"><b>${fd(f)}</b> libres aujourd’hui</p>`}
 const nh=nextHoliday();if(nh&&nh.i<=7)h+=`<p class="hint" style="margin-top:4px">${esc(nh.t)} ${nh.i===0?'aujourd’hui':nh.i===1?'demain':DN[wd(nh.d)]}, férié</p>`;
 $('nextC').innerHTML=h;
 const left=st.posts.filter(p=>!p.done).length;$('pcount').textContent=st.posts.length?(left?left+' à faire':'tout est fait'):'';
 const _ae=document.activeElement;if(_ae&&_ae.closest&&_ae.closest('#posts .txt')&&st.posts.some(x=>x.id===_ae.closest('.post').dataset.p)){postsPending=true;return}postsPending=false;
 $('posts').innerHTML=st.posts.map(p=>`<div class="post${p.done?' done':''}" data-p="${p.id}" style="background:${p.col}"><span class="txt" contenteditable="true" spellcheck="false" data-ph="Écris ta tâche">${esc(p.txt)}</span><div class="pf"><button class="ck" data-a="done" aria-label="Cocher">${I.check}</button>${p.due?`<span>${pd(p.due).getDate()} ${MS[pd(p.due).getMonth()]}${p.time?' '+fm(fromT(p.time)):''}</span>`:''}<button class="more" data-a="more" aria-label="Options">···</button></div></div>`).join('')+(st.posts.length?'':'<button class="add-empty" id="addP0">Note ta première tâche</button>')}
$('addP').onclick=()=>{st.posts.unshift({id:uid(),txt:'',col:POSTC[st.posts.length%POSTC.length],done:false,due:'',time:''});save();side();const t=$('posts').querySelector('.txt');t&&t.focus()};
const LV=['Vidée','Fatiguée','Ça va','Bien','Pleine d’énergie'],LVC=['#c9bfd0','#f4b6c8','#f9d98f','#a9dcc0','#7fd1a6'];
const eur=n=>n.toLocaleString('fr-FR',{style:'currency',currency:'EUR',maximumFractionDigits:n%1?2:0});
let enPick=null;
function goalsInit(){if(st.goals)st.goals.forEach(g=>{if(!g.steps){g.steps=[];g.type='steps'}});if(!st.goals)st.goals=[];if(false){st.goals=[{id:uid(),txt:(st.goal&&st.goal.txt)||CONFIG.goal||'Gagner mes premiers euros avec ce que je crée',type:'time',cats:(st.goal&&st.goal.cats)||CONFIG.mine||[],target:(st.goal&&st.goal.hours)||4,per:'w',col:'',type:'steps',steps:[]}]}}
function perRange(per){if(per==='m'){const a=new Date(anchor.getFullYear(),anchor.getMonth(),1);return[a,new Date(anchor.getFullYear(),anchor.getMonth()+1,0)]}if(per==='t')return[new Date(2000,0,1),new Date(2100,0,1)];const a=mon(anchor);return[a,addD(a,6)]}
const perKey=per=>per==='m'?dkey(anchor).slice(0,7):per==='t'?'total':dkey(mon(anchor));
const perTxt={w:'cette semaine',m:'ce mois‑ci',t:'au total'};
function goalVal(g){const[a,b]=perRange(g.per||'w');
 if(g.type==='time'){let m=0;if(g.per!=='t')for(let d=a;d<=b;d=addD(d,1))occ(dkey(d)).forEach(e=>{if(g.cats.includes(e.c))m+=e.e-e.s});return{val:m,tgt:g.target*60,lab:fd(m),sub:'sur '+g.target+' h'}}
 if(g.type==='tasks'){const n=st.posts.filter(p=>p.done&&p.doneAt&&(g.per==='t'||(p.doneAt>=dkey(a)&&p.doneAt<=dkey(b)))).length;return{val:n,tgt:g.target,lab:String(n),sub:'sur '+g.target+' tâche'+(g.target>1?'s':'')}}
 const n=(g.counts||{})[perKey(g.per||'w')]||0;return{val:n,tgt:g.target,lab:String(n),sub:'sur '+g.target+(g.unit?' '+g.unit:'')}}
function goalHint(g){const p=perTxt[g.per||'w'];if(g.type==='time')return 'Temps '+p+' en '+(st.cats.filter(c=>g.cats.includes(c.id)).map(c=>c.name).join(' et ')||'aucune couleur choisie');if(g.type==='tasks')return 'Tâches cochées '+p;return (g.unit?cap(g.unit):'Compteur')+' '+p+', touche +1 à chaque fois'}
/* concentration : une plante pousse pendant que tu restes concentrée */
const FDUR=[15,25,45,60,90];let fTick=null,fHidAt=0;
function fPlant(p,dead,sz=150){const a=dead?'#b8a99a':'color-mix(in srgb,var(--acc) 30%,#6fbf8a)',l=dead?'#c9bba9':'color-mix(in srgb,var(--acc) 70%,#7fc89a)',h=Math.round(8+70*Math.min(1,p*1.25));
 const lf=(x,y,r,o)=>`<ellipse cx="${x}" cy="${y}" rx="11" ry="5.5" fill="${l}" transform="rotate(${r} ${x} ${y})" opacity="${o}"/>`;
 const top=118-h,crown=p>.55?Math.min(1,(p-.55)/.45):0;
 return `<svg class="fplant${dead?' dead':''}" viewBox="0 0 120 160" width="${sz}" height="${sz*4/3}" aria-hidden="true"><ellipse cx="60" cy="150" rx="34" ry="5" fill="#0000000f"/>
 <path d="M34 118h52l-6 30H40z" fill="color-mix(in srgb,var(--acc) 22%,#f3e7dc)"/><rect x="31" y="112" width="58" height="9" rx="4.5" fill="color-mix(in srgb,var(--acc) 32%,#eadbcc)"/>
 ${p>0||dead?`<path d="M60 116 C60 ${116-h*.5} ${dead?70:58} ${top+10} ${dead?76:60} ${top}" stroke="${dead?'#a8957f':'#6aa77f'}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`:'<circle cx="60" cy="112" r="4" fill="#a9876a"/>'}
 ${p>.15||dead?lf(dead?66:52,116-h*.35,dead?40:-30,1)+lf(dead?70:68,116-h*.45,dead?60:30,1):''}
 ${p>.38&&!dead?lf(51,116-h*.62,-35,1)+lf(69,116-h*.7,35,1):''}
 ${crown&&!dead?`<g transform="translate(60 ${top}) scale(${.35+.65*crown})"><circle r="22" fill="${a}" opacity=".9"/><circle cx="-14" cy="6" r="13" fill="${a}" opacity=".75"/><circle cx="14" cy="5" r="13" fill="${a}" opacity=".75"/><circle cx="-6" cy="-9" r="5" fill="#fff" opacity=".35"/></g>`:''}
 ${dead?`<path d="M${76-8} ${top+2}q8 6 14 2" stroke="#a8957f" stroke-width="3" fill="none" stroke-linecap="round"/>`:''}</svg>`}
function fmMs(ms){const t=Math.max(0,Math.ceil(ms/1000)),m=Math.floor(t/60),x=t%60;return m+':'+String(x).padStart(2,'0')}
function fEnd(ok,why){const f=st.focus;if(!f)return;st.flog=st.flog||[];st.flog.push({at:f.s,d:f.d,ok,t:f.t||''});st.focus=null;save();clearInterval(fTick);fTick=null;
 if(ok){try{chime()}catch(e){}toast('Ta plante a poussé 🌳 '+f.d+' min de concentration')}else if(why)toast(why);focusUI();try{pushSoon()}catch(e){}}
function focusUI(){const el=$('focusZ');if(!el){if(st.focus){st.focus=null;try{save()}catch(e){}}return}const f=st.focus,now=Date.now(),L=st.flog||[],tk=dkey(new Date()),mw=mon(new Date()).getTime();
 const today=L.filter(x=>dkey(new Date(x.at))===tk),okMin=a=>a.filter(x=>x.ok).reduce((s,x)=>s+x.d,0),wk=L.filter(x=>x.at>=mw);
 const hm=m=>m>=60?Math.floor(m/60)+' h'+(m%60?' '+String(m%60).padStart(2,'0'):''):m+' min';
 $('fTot').textContent=okMin(wk)?'Semaine '+hm(okMin(wk)):'';
 const forest=today.length?`<div class="fforest"><small>Aujourd’hui · ${hm(okMin(today))}</small><div>${today.map(x=>`<span title="${esc((x.t?x.t+' · ':'')+x.d+' min')}">${fPlant(x.ok?1:.6,!x.ok,30)}</span>`).join('')}</div></div>`:'';
 if(f){const end=f.s+f.d*60000;if(now>=end){fEnd(true);return}
  const p=(now-f.s)/(f.d*60000);
  el.innerHTML=`<div class="frun"><div class="fpot">${fPlant(p,false)}</div><div class="ftime" id="fTime">${fmMs(end-now)}</div>${f.t?`<div class="flab">${esc(f.t)}</div>`:''}<div class="fhint">${f.strict?'Reste dans Plume, ta plante pousse. Si tu pars plus de 15 s, elle fane.':'Ta plante pousse, une notification te prévient à la fin.'}</div><button class="btn fstop" id="fStop">Abandonner</button></div>${forest}`;
  el.querySelector('#fStop').onclick=e=>{const b=e.currentTarget;if(!b.classList.contains('sure')){b.classList.add('sure');b.textContent='Vraiment ? Ta plante va faner';setTimeout(()=>{if(b.isConnected){b.classList.remove('sure');b.textContent='Abandonner'}},2600);return}fEnd(false,'Plante abandonnée, ce n’est pas grave 🍂')};
  clearInterval(fTick);let lastStage=-1;fTick=setInterval(()=>{const f2=st.focus;if(!f2){clearInterval(fTick);return}const n=Date.now(),e2=f2.s+f2.d*60000;if(n>=e2){fEnd(true);return}const t=$('fTime');if(t)t.textContent=fmMs(e2-n);const pp=(n-f2.s)/(f2.d*60000),stg=Math.floor(pp*40);if(stg!==lastStage){lastStage=stg;const pot=el.querySelector('.fpot');if(pot)pot.innerHTML=fPlant(pp,false)}},1000);return}
 const d=st.ui.fDur||25,strict=st.ui.fStrict!==false;
 el.innerHTML=`<div class="fidle"><div class="fpot">${fPlant(0,false)}</div>
  <div class="fdur" id="fDur">${FDUR.map(m=>`<button data-m="${m}" class="${m===d?'on':''}">${m}<small>min</small></button>`).join('')}</div>
  <div class="fstep"><button class="ib" data-s="-5" aria-label="5 minutes de moins">−</button><b id="fD">${d} min</b><button class="ib" data-s="5" aria-label="5 minutes de plus">+</button></div>
  <input type="text" id="fLab" maxlength="40" placeholder="Sur quoi je me concentre ? (facultatif)" value="${esc(st.ui.fLab||'')}">
  <label class="fstrict"><input type="checkbox" id="fStr" ${strict?'checked':''}><span>Si je quitte Plume, ma plante fane</span></label>
  <button class="btn acc fgo" id="fGo">🌱 Planter et commencer</button></div>${forest}`;
 const setD=m=>{m=Math.max(5,Math.min(180,m));st.ui.fDur=m;save();el.querySelector('#fD').textContent=m+' min';el.querySelectorAll('#fDur button').forEach(b=>b.classList.toggle('on',+b.dataset.m===m))};
 el.querySelector('#fDur').onclick=e=>{const b=e.target.closest('[data-m]');if(b)setD(+b.dataset.m)};
 el.querySelectorAll('.fstep [data-s]').forEach(b=>b.onclick=()=>setD((st.ui.fDur||25)+ +b.dataset.s));
 el.querySelector('#fStr').onchange=e=>{st.ui.fStrict=e.target.checked;save()};
 el.querySelector('#fGo').onclick=()=>{const t=el.querySelector('#fLab').value.trim();st.ui.fLab=t;st.focus={s:Date.now(),d:st.ui.fDur||25,t,strict:st.ui.fStrict!==false};save();try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){}focusUI();try{pushSoon()}catch(e){}}}
document.addEventListener('visibilitychange',()=>{const f=st.focus;if(!f)return;if(document.hidden){fHidAt=Date.now();return}
 const end=f.s+f.d*60000;if(Date.now()>=end&&(!f.strict||!fHidAt||fHidAt>=end-15000||Date.now()-fHidAt<=15000)){fEnd(true);fHidAt=0;return}
 if(f.strict&&fHidAt&&Date.now()-fHidAt>15000){fHidAt=0;fEnd(false,'Ta plante a fané, tu as quitté Plume trop longtemps 🍂');return}fHidAt=0;focusUI()});
function space(){try{focusUI()}catch(e){}try{shopUI()}catch(e){console.error(e)}const ds=days(),n={};let used=0;sleepCard();
 /* objectif + temps pour moi */
 goalsInit();
 const wk=[0,1,2,3,4,5,6].map(i=>addD(mon(anchor),i));
 const C=2*Math.PI*48;
 const perT={w:'cette semaine',m:'ce mois‑ci',t:'au total'};
 $('goal').innerHTML=st.goals.length?st.goals.map(g=>{if(g.mode==='serie'){const n=Math.max(1,g.n||1),k=perKey(g.per||'w'),c=Math.min(n,(g.ticks||{})[k]||0),pct=c/n;
  return `<div class="gwrap" data-g="${g.id}"><div class="ring"><svg viewBox="0 0 110 110"><circle class="bgc" cx="55" cy="55" r="48"/><circle class="fg" cx="55" cy="55" r="48" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-pct)}" style="stroke:${g.col||'var(--acc)'}"/></svg><b><span>${c}/${n}<small>${perT[g.per||'w']}</small></span></b></div>
  <div class="gbody"><div class="ghead"><div class="gtxt">${esc(g.txt)}</div><button class="ib" data-a="edit" aria-label="Modifier l’objectif" title="Modifier"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></button></div>
  ${pct>=1?`<p class="gdone">Fait ${perT[g.per||'w']}, bravo</p>`:`<p class="hint" style="margin-top:4px;color:var(--nextink)">Coche à chaque fois que c’est fait</p>`}
  <div class="serie">${Array.from({length:n},(_,j)=>`<button class="sck${j<c?' on':''}" data-a="ser" data-j="${j}" aria-label="${j<c?'Décocher':'Cocher'} ${j+1}">${j<c?'<svg viewBox="0 0 24 24" width="14" height="14"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>':j+1}</button>`).join('')}</div></div></div>`}
  const S=g.steps||[],dn=S.filter(x=>x.done).length,tot=S.length,pct=tot?dn/tot:0;
  return `<div class="gwrap" data-g="${g.id}"><div class="ring"><svg viewBox="0 0 110 110"><circle class="bgc" cx="55" cy="55" r="48"/><circle class="fg" cx="55" cy="55" r="48" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-pct)}" style="stroke:${g.col||'var(--acc)'}"/></svg><b><span>${tot?Math.round(pct*100)+'%':'0%'}<small>${tot?dn+' sur '+tot:'à lancer'}</small></span></b></div>
  <div class="gbody"><div class="ghead"><div class="gtxt">${esc(g.txt)}</div><button class="ib" data-a="edit" aria-label="Modifier l’objectif" title="Modifier"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></button></div>
  ${pct>=1&&tot?'<p class="gdone">Objectif atteint, bravo</p>':''}
  <ul class="steps">${S.map(x=>`<li class="${x.done?'on':''}" data-s="${x.id}"><button class="sck" data-a="tick" aria-label="${x.done?'Décocher':'Cocher'}">${x.done?'<svg viewBox="0 0 24 24" width="13" height="13"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}</button><span>${esc(x.t)}</span><button class="sx" data-a="rm" aria-label="Retirer">✕</button></li>`).join('')}
  <li class="sadd"><span class="sck"></span><input type="text" maxlength="80" placeholder="${tot?'Ajouter une étape':'Première étape, ex. Faire 5 photos'}" data-a="add"></li></ul></div></div>`}).join('<div class="gsep"></div>'):'<p class="hint">Fixe‑toi un objectif, découpe‑le en petites étapes et coche‑les une à une.</p>';
 /* énergie */
 const tk=dkey(new Date());st.energy=st.energy||{};
 $('energy').innerHTML=`<div class="en">${wk.map(d=>{const k=dkey(d),v=st.energy[k];return `<button data-k="${k}" class="${k===tk?'td':''}" aria-label="${DN[wd(d)]}${v?', '+LV[v-1]:''}"><span class="bar2" style="height:${v?18+v*16:10}%;background:${v?LVC[v-1]:'var(--soft)'}"></span><small>${DL[wd(d)]}</small></button>`}).join('')}</div>`
  +(enPick?`<div class="lv">${LV.map((l,i)=>`<button data-v="${i+1}" style="background:${LVC[i]};color:#2b2232">${l}</button>`).join('')}</div>`:`<p class="hint" style="margin-top:8px">${(()=>{const v=wk.map(d=>st.energy[dkey(d)]).filter(Boolean);if(!v.length)return'Note ton énergie chaque soir, tu verras ce qui te vide et ce qui te recharge.';const m=v.reduce((a,b)=>a+b,0)/v.length;return 'Cette semaine, en moyenne '+LV[Math.round(m)-1].toLowerCase()+'.'})()}</p>`);
 /* cagnotte */
 st.gains=st.gains||[];const ym=dkey(new Date()).slice(0,7),month=st.gains.filter(g=>g.date.slice(0,7)===ym),tot=month.reduce((a,g)=>a+g.amt,0),gg=st.gainGoal??CONFIG.gainGoal??600;
 $('gains').innerHTML=`<div class="gsum"><b>${eur(tot)}</b><span class="hint">ce mois‑ci, sur ${eur(gg)}</span></div><div class="gbar"><i style="width:${Math.min(100,tot/gg*100)}%"></i></div>`
  +(st.gains.length?`<div class="glist">${st.gains.slice().sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5).map(g=>`<div><time>${pd(g.date).getDate()} ${MS[pd(g.date).getMonth()]}</time><span>${eur(g.amt)}</span><span class="hint" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(g.note)}</span><button class="x" data-g="${g.id}" aria-label="Retirer">✕</button></div>`).join('')}</div>`:'<p class="hint">Chaque vente, chaque petit revenu à toi. Tu vois ta cagnotte grandir vers ton objectif.</p>');
 /* carnet */
 carnet();
 ds.forEach(d=>{const l=occ(dkey(d));l.forEach(e=>{n[e.c]=(n[e.c]||0)+e.e-e.s;used+=e.e-e.s});trips(l).forEach(t=>{n._t=(n._t||0)+t.e-t.s;used+=t.e-t.s})});
 const max=Math.max(60,...Object.values(n)),rows=st.cats.filter(c=>n[c.id]).map(c=>[c.name,bg(c),n[c.id]]);if(n._t)rows.push(['Trajets','repeating-linear-gradient(135deg,#e6dccf 0 4px,#f4eee7 4px 8px)',n._t]);
 $('tot').innerHTML=(rows.length?rows.map(([a,b,m])=>`<div class="tr"><span class="dot" style="background:${b}"></span><div><div style="display:flex;justify-content:space-between;gap:8px"><span>${esc(a)}</span><time>${fd(m)}</time></div><div class="b"><i style="width:${m/max*100}%;background:${b}"></i></div></div></div>`).join(''):'<p class="hint">Rien de posé sur cette période.</p>')+`<p class="hint">Vrai temps libre ${fd(ds.reduce((a,d)=>a+Math.max(0,freeMin(dkey(d))),0))}, entre ton réveil et ton coucher.</p>`;
 $('photos').innerHTML=st.photos.map(p=>`<figure data-ph="${p.id}"><img alt="" src="${p.src}"></figure>`).join('')+'<button class="addp" id="addPh" aria-label="Ajouter des photos">+</button>';
 $('links').innerHTML=st.links.length?st.links.map(l=>lkHtml(l,true)).join(''):'<p class="hint">Ton compte, une boutique, une expo, une vidéo qui t’inspire.</p>'}
function lkHtml(l,del){const ok=okUrl(l.u),v=isVid(l.u);return `<a class="lk" ${ok?`href="${esc(l.u)}" target="_blank" rel="noopener"`:''}><span class="k">${v?'▶':'↗'}</span><span style="min-width:0;flex:1"><b>${esc(l.t||host(l.u))}</b>${l.d?`<span class="u" style="white-space:normal">${esc(l.d)}</span>`:''}<span class="u">${esc(host(l.u))}</span></span>${del?`<button class="x" data-l="${l.id}" aria-label="Retirer">✕</button>`:''}</a>`}

/* feuilles */

/* mini calendrier maison, remplace le sélecteur de date du système */
let DP=null;
const dFmt=k=>{const d=pd(k);return cap(DN[wd(d)].slice(0,3))+'. '+d.getDate()+' '+MS[d.getMonth()]+(d.getFullYear()!==new Date().getFullYear()?' '+d.getFullYear():'')};
const icCal='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15.5" rx="4"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg>';
function dpClose(){if(!DP)return;DP.el.remove();DP.btn&&DP.btn.classList.remove('act');DP=null}
function dpOpen(inp,anchor,btn){dpClose();const opt=inp.dataset.opt==='1';let v=inp.value,mv=v?pd(v):new Date();mv=new Date(mv.getFullYear(),mv.getMonth(),1);
 const el=document.createElement('div');el.className='dp';el.setAttribute('role','dialog');document.body.appendChild(el);DP={el,inp,btn};btn&&btn.classList.add('act');
 const pick=k=>{inp.value=k;inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}));dpSync(inp);dpClose()};
 const draw=()=>{const t=dkey(new Date()),y=mv.getFullYear(),m=mv.getMonth(),f=new Date(y,m,1-wd(mv));let g='';
  for(let i=0;i<42;i++){const d=new Date(f.getFullYear(),f.getMonth(),f.getDate()+i),k=dkey(d);if(i===35&&d.getMonth()!==m)break;g+=`<button class="md${d.getMonth()!==m?' out':''}${k===t?' td':''}${k===inp.value?' st':''}" data-k="${k}">${d.getDate()}</button>`}
  el.innerHTML=`<div class="mh"><button class="tb" data-n="-1" aria-label="Mois précédent">‹</button><b>${cap(MN[m])} ${y}</b><button class="tb" data-n="1" aria-label="Mois suivant">›</button></div><div class="mg">${['L','M','M','J','V','S','D'].map(x=>`<i>${x}</i>`).join('')}${g}</div><div class="ft">${opt&&inp.value?'<button data-x>Effacer</button>':''}<button class="go" data-t>Aujourd’hui</button></div>`};
 el.onclick=e=>{const n=e.target.closest('[data-n]'),k=e.target.closest('[data-k]');
  if(n){mv=new Date(mv.getFullYear(),mv.getMonth()+ +n.dataset.n,1);draw();place()}
  else if(k)pick(k.dataset.k);else if(e.target.closest('[data-t]'))pick(dkey(new Date()));
  else if(e.target.closest('[data-x]')){inp.value='';inp.dispatchEvent(new Event('change',{bubbles:true}));dpSync(inp);dpClose()}};
 el.addEventListener('wheel',e=>{e.preventDefault();mv=new Date(mv.getFullYear(),mv.getMonth()+(e.deltaY>0?1:-1),1);draw()},{passive:false});
 const place=()=>{const r=anchor.getBoundingClientRect(),w=el.offsetWidth,h=el.offsetHeight;let x=Math.min(Math.max(8,r.left),innerWidth-w-8),y=r.bottom+8;el.classList.remove('up');if(y+h>innerHeight-8&&r.top-h-8>8){y=r.top-h-8;el.classList.add('up')}el.style.left=x+'px';el.style.top=Math.max(8,y)+'px'};
 DP.place=place;draw();place()}
function dpSync(inp){const b=inp._dpb;if(!b)return;b.classList.toggle('empty',!inp.value);b.querySelector('span').textContent=inp.value?dFmt(inp.value):(inp.dataset.ph||'Choisir')}
function dpEnh(root){(root||document).querySelectorAll('input[type=date]').forEach(inp=>{
 const opt=['eU','pD'].includes(inp.id);inp.dataset.opt=opt?'1':'';inp.dataset.ph=inp.id==='eU'?'Sans fin':inp.id==='pD'?'Sans date':'Choisir';inp.type='hidden';
 if(inp.id==='jump'){const l=inp.closest('label');l.addEventListener('click',e=>{e.preventDefault();DP&&DP.inp===inp?dpClose():dpOpen(inp,l)});return}
 const b=document.createElement('button');b.type='button';b.className='dbtn';b.innerHTML=icCal+'<span></span>';if(inp.id)b.id=inp.id+'_b';inp.after(b);inp._dpb=b;
 const lb=inp.id&&document.querySelector(`label[for="${inp.id}"]`);if(lb)lb.htmlFor=b.id;
 b.onclick=()=>DP&&DP.inp===inp?dpClose():dpOpen(inp,b,b);dpSync(inp)})}
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&(n.matches?.('input[type=date]')||n.querySelector?.('input[type=date]')))dpEnh(n.parentNode||document)}).observe(document.body,{childList:true,subtree:true});
dpEnh();
if(matchMedia('(max-width:560px)').matches)document.querySelectorAll('[data-phs]').forEach(i=>i.placeholder=i.dataset.phs);
/* une app, pas un site : pas de zoom à deux doigts ni de double toucher */
['gesturestart','gesturechange'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
/* sélecteur d'heure maison, dans la DA */
const icClk='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>';
const tFmt=v=>{if(!v)return '';const[h,m]=v.split(':').map(Number);return h+'h'+(m?String(m).padStart(2,'0'):'')};
function tpSync(inp){const b=inp._dpb;if(!b)return;b.classList.toggle('empty',!inp.value);b.querySelector('span').textContent=inp.value?tFmt(inp.value):(inp.dataset.ph||'Choisir')}
function tpOpen(inp,btn){dpClose();const opt=inp.dataset.opt==='1',stp=5;
 let [h,m]=(inp.value||'').split(':').map(Number);const had=!!inp.value;if(!had){const n=new Date();h=n.getHours();m=0}
 const el=document.createElement('div');el.className='dp tp';el.setAttribute('role','dialog');document.body.appendChild(el);DP={el,inp,btn};btn.classList.add('act');
 const put=close=>{inp.value=String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}));tpSync(inp);if(close)dpClose()};
 const mins=[];for(let x=0;x<60;x+=stp)mins.push(x);if(!(m>=0&&m<60))m=0;if(!mins.includes(m)){mins.push(m);mins.sort((a,b)=>a-b)}
 const draw=()=>{el.innerHTML=`<div class="mh tph"><b>${had||inp.value?tFmt(String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')):'Choisis l’heure'}</b><input class="tpin" type="text" inputmode="numeric" enterkeyhint="done" placeholder="Taper, ex. 18h37" aria-label="Taper une heure" autocomplete="off"></div><div class="tcols"><div class="tcol" data-c="h"><i>Heure</i>${Array.from({length:24},(_,x)=>`<button class="md${x===h?' st':''}" data-h="${x}">${x}h</button>`).join('')}</div><div class="tcol" data-c="m"><i>Minutes</i>${mins.map(x=>`<button class="md${x===m?' st':''}" data-m="${x}">${String(x).padStart(2,'0')}</button>`).join('')}</div></div><div class="ft">${opt&&inp.value?'<button data-x>Effacer</button>':''}<button class="go" data-ok>OK</button></div>`;
  el.querySelectorAll('.tcol').forEach(c=>{const on=c.querySelector('.st');if(on)c.scrollTop=on.offsetTop-c.clientHeight/2+on.offsetHeight/2});
  const ti=el.querySelector('.tpin'),apply=()=>{const v=ti.value.trim().toLowerCase().replace(/\s+/g,'');if(!v)return false;const mm=v.match(/^(\d{1,2})(?:[h:.,]?(\d{1,2}))?h?$/)||v.match(/^(\d{1,2})(\d{2})$/);if(!mm){ti.classList.add('bad');return false}const H=+mm[1],M=+(mm[2]||0);if(H>23||M>59){ti.classList.add('bad');return false}h=H;m=M;if(!mins.includes(m)){mins.push(m);mins.sort((a,b)=>a-b)}put(true);return true};el._apply=apply;
  ti.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();apply()}});ti.addEventListener('input',()=>ti.classList.remove('bad'));ti.addEventListener('blur',()=>setTimeout(()=>{if(el.isConnected&&ti.isConnected&&ti.value.trim()&&DP&&DP.el===el)apply()},0))};
 el.onclick=e=>{const a=e.target.closest('[data-h]'),b=e.target.closest('[data-m]');
  if(a){h=+a.dataset.h;put(false);const sc=el.querySelector('[data-c=m]').scrollTop;draw();el.querySelector('[data-c=m]').scrollTop=sc}
  else if(b){m=+b.dataset.m;put(true)}
  else if(e.target.closest('[data-ok]')){const ti=el.querySelector('.tpin');if(!(ti&&ti.value.trim()&&el._apply()))put(true)}
  else if(e.target.closest('[data-x]')){inp.value='';inp.dispatchEvent(new Event('change',{bubbles:true}));tpSync(inp);dpClose()}};
 const place=()=>{const r=btn.getBoundingClientRect(),w=el.offsetWidth,hh=el.offsetHeight;let x=Math.min(Math.max(8,r.left),innerWidth-w-8),y=r.bottom+8;el.classList.remove('up');if(y+hh>innerHeight-8&&r.top-hh-8>8){y=r.top-hh-8;el.classList.add('up')}el.style.left=x+'px';el.style.top=Math.max(8,y)+'px'};
 DP.place=place;draw();place()}
function tpEnh(root){(root||document).querySelectorAll('input[type=time]').forEach(inp=>{
 const opt=inp.id==='pT';inp.dataset.opt=opt?'1':'';inp.dataset.ph=opt?'Pas de rappel':'Choisir';inp.type='hidden';
 const b=document.createElement('button');b.type='button';b.className='dbtn';b.innerHTML=icClk+'<span></span>';if(inp.id)b.id=inp.id+'_b';inp.after(b);inp._dpb=b;
 const lb=inp.id&&document.querySelector(`label[for="${inp.id}"]`);if(lb)lb.htmlFor=b.id;
 b.onclick=()=>DP&&DP.inp===inp?dpClose():tpOpen(inp,b);tpSync(inp)})}
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&(n.matches?.('input[type=time]')||n.querySelector?.('input[type=time]')))tpEnh(n.parentNode||document)}).observe(document.body,{childList:true,subtree:true});
tpEnh();
/* listes de choix maison, dans la DA */
const icChev='<svg class="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
function spSync(sel){const b=sel._spb;if(!b)return;const o=sel.options[sel.selectedIndex];b.querySelector('span').textContent=o?o.textContent:'Choisir'}
function spOpen(sel,btn){dpClose();const el=document.createElement('div');el.className='dp sp';el.setAttribute('role','listbox');document.body.appendChild(el);DP={el,inp:sel,btn};btn.classList.add('act');
 el.innerHTML=[...sel.options].map((o,i)=>`<button class="spo${i===sel.selectedIndex?' st':''}" data-i="${i}" role="option">${esc(o.textContent)}</button>`).join('');
 el.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;sel.selectedIndex=+b.dataset.i;sel.dispatchEvent(new Event('input',{bubbles:true}));sel.dispatchEvent(new Event('change',{bubbles:true}));spSync(sel);dpClose()};
 const place=()=>{const r=btn.getBoundingClientRect();el.style.minWidth=r.width+'px';const w=el.offsetWidth,hh=el.offsetHeight;let x=Math.min(Math.max(8,r.left),innerWidth-w-8),y=r.bottom+6;el.classList.remove('up');if(y+hh>innerHeight-8&&r.top-hh-6>8){y=r.top-hh-6;el.classList.add('up')}el.style.left=x+'px';el.style.top=Math.max(8,y)+'px'};
 DP.place=place;place();const on=el.querySelector('.st');if(on)el.scrollTop=on.offsetTop-el.clientHeight/2}
function spEnh(root){(root||document).querySelectorAll('select:not([data-sp])').forEach(sel=>{sel.dataset.sp='1';sel.style.display='none';
 const b=document.createElement('button');b.type='button';b.className='dbtn sbtn';b.innerHTML='<span></span>'+icChev;if(sel.id)b.id=sel.id+'_b';sel.after(b);sel._spb=b;
 const lb=sel.id&&document.querySelector(`label[for="${sel.id}"]`);if(lb)lb.htmlFor=b.id;sel.addEventListener('change',()=>spSync(sel));
 b.onclick=()=>DP&&DP.inp===sel?dpClose():spOpen(sel,b);spSync(sel)})}
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&(n.matches?.('select')||n.querySelector?.('select')))spEnh(n.parentNode||document)}).observe(document.body,{childList:true,subtree:true});
spEnh();
document.addEventListener('pointerdown',e=>{if(DP&&!DP.el.contains(e.target)&&!(DP.btn&&DP.btn.contains(e.target))&&!e.target.closest('label.wk'))dpClose()},true);
document.addEventListener('keydown',e=>{if(DP&&e.key==='Escape'){e.stopImmediatePropagation();e.preventDefault();dpClose()}},true);
addEventListener('resize',dpClose);document.addEventListener('scroll',e=>{if(DP&&!DP.el.contains(e.target)){if(DP.place){const r=(DP.btn||DP.inp).getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)dpClose();else DP.place()}else dpClose()}},true);


/* sommeil : cadran 24 h, heures régulières + nuit par nuit */
const MIN_SLEEP=420;
const clampW=v=>Math.max(180,Math.min(840,v)),clampB=v=>Math.max(1080,Math.min(1680,v));
const normB=m=>clampB(m<720?m+1440:m);
const slDur=(b,w)=>((w-b%1440)%1440+1440)%1440;
const icMoon='<path d="M15.5 13.2A6 6 0 0 1 8.8 6.5a6.2 6.2 0 1 0 6.7 6.7z" fill="currentColor"/>';
const icSun='<circle cx="12" cy="12" r="3.6" fill="currentColor"/><path d="M12 4.2v1.6M12 18.2v1.6M4.2 12h1.6M18.2 12h1.6M6.5 6.5l1.1 1.1M16.4 16.4l1.1 1.1M6.5 17.5l1.1-1.1M16.4 7.6l1.1-1.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>';
function dial(el,o){const C=110,R=86,T=2*Math.PI;let b=o.bed,w=o.wake;
 const pt=(m,r=R)=>{const a=(m%1440)/1440*T;return[C+r*Math.sin(a),C-r*Math.cos(a)]};
 let tk='';for(let h=0;h<24;h++){if(h%6===0)continue;const big=false,[x1,y1]=pt(h*60,R-21),[x2,y2]=pt(h*60,R-(big?29:25));tk+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${big?'tk b':'tk'}"/>`}
 [0,6,12,18].forEach(h=>{const[x,y]=pt(h*60,R-27);tk+=`<text x="${x}" y="${y}" class="tl">${h}h</text>`});
 el.innerHTML=`<div class="dial"><svg viewBox="0 0 220 220"><defs><linearGradient id="dgr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--lil)"/><stop offset="1" style="stop-color:var(--acc)"/></linearGradient></defs>
  <circle cx="${C}" cy="${C}" r="${R}" class="trk"/><path class="bz" d="M${pt(1320,R+20).join(' ')}A${R+20} ${R+20} 0 0 1 ${pt(1380,R+20).join(' ')}"/>${tk}<path class="arc"/><circle r="2.6" class="m7"/>
  <g class="kn" data-k="b" tabindex="0" role="slider" aria-label="Coucher"><circle r="15"/><svg x="-10" y="-10" width="20" height="20" viewBox="0 0 24 24">${icMoon}</svg></g>
  <g class="kn" data-k="w" tabindex="0" role="slider" aria-label="Réveil"><circle r="15"/><svg x="-10" y="-10" width="20" height="20" viewBox="0 0 24 24">${icSun}</svg></g></svg>
  <div class="dc"><b></b><span>de sommeil</span><em class="dok"></em></div></div>
  <div class="dr"><div class="db"><small><svg viewBox="0 0 24 24">${icMoon}</svg>Coucher</small><b data-o="b"></b><em class="bzt"></em></div><div class="dw"><small><svg viewBox="0 0 24 24">${icSun}</svg>Réveil</small><b data-o="w"></b><em class="wzt">Même heure chaque jour</em></div></div>`;
 const svg=el.querySelector('svg'),arc=el.querySelector('.arc'),kb=el.querySelector('[data-k=b]'),kw=el.querySelector('[data-k=w]'),m7=el.querySelector('.m7');
 const upd=()=>{const d=slDur(b,w),[x1,y1]=pt(b),[x2,y2]=pt(w);arc.setAttribute('d',`M${x1} ${y1}A${R} ${R} 0 ${d>720?1:0} 1 ${x2} ${y2}`);
  kb.setAttribute('transform',`translate(${x1} ${y1})`);kw.setAttribute('transform',`translate(${x2} ${y2})`);const[mx,my]=pt(b+MIN_SLEEP);m7.setAttribute('cx',mx);m7.setAttribute('cy',my);
  el.querySelector('.dc b').textContent=fd(d);el.querySelector('[data-o=b]').textContent=fm(b%1440);el.querySelector('[data-o=w]').textContent=fm(w);
  {const bm=b%1440,bt=el.querySelector('.bzt'),in_=bm>=1320&&bm<1380;bt.className='bzt'+(in_?' ok':'');bt.textContent=in_?'✓ Entre 22h et 23h':'Idéal entre 22h et 23h';el.querySelector('.dial').classList.toggle('bzin',in_)}
  const ok=d>=MIN_SLEEP,p=el.querySelector('.dok');p.className='dok'+(ok?' ok':'');p.textContent=ok?'✓ Conseillé':'Il manque '+fd(MIN_SLEEP-d);
  el.querySelector('.dial').classList.toggle('low',!ok)};
 const ang=e=>{const r=svg.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*220-C,y=(e.clientY-r.top)/r.height*220-C;let a=Math.atan2(x,-y);if(a<0)a+=T;return Math.round(a/T*1440/15)*15%1440};
 let dr=null;
 svg.addEventListener('pointerdown',e=>{const k=e.target.closest('.kn'),onArc=e.target.closest('.arc');if(!k&&!onArc)return;e.preventDefault();svg.setPointerCapture(e.pointerId);dr={k:k?k.dataset.k:'both',a0:ang(e),b0:b,w0:w};el.querySelector('.dial').classList.add('drag')});
 svg.addEventListener('pointermove',e=>{if(!dr)return;const m=ang(e);
  if(dr.k==='b')b=normB(m);else if(dr.k==='w')w=clampW(m);
  else{const dl=((m-dr.a0)%1440+2160)%1440-720,r=((dr.b0+dl)%1440+1440)%1440,nb=r<720?r+1440:r,nw=dr.w0+dl;if(nb>=1080&&nb<=1680&&nw>=180&&nw<=840){b=nb;w=nw}}
  upd();o.onInput&&o.onInput(b,w)});
 const end=()=>{if(!dr)return;dr=null;el.querySelector('.dial').classList.remove('drag');o.onChange&&o.onChange(b,w)};
 svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);
 [kb,kw].forEach(k=>k.addEventListener('keydown',e=>{const s={ArrowUp:15,ArrowRight:15,ArrowDown:-15,ArrowLeft:-15}[e.key];if(!s)return;e.preventDefault();if(k.dataset.k==='b')b=clampB(b+s);else w=clampW(w+s);upd();o.onChange&&o.onChange(b,w)}));
 upd();return{set(nb,nw){b=nb;w=nw;upd()}}}
let slMode=null;
/* réveils à l'heure cochés : plus elle coche, plus elle est stable */
function slHab(){const el=$('slHab');if(!el)return;if(!st.hab)st.hab={};const t=new Date(),tk=dkey(t),m0=mon(t);
 let n14=0;for(let i=0;i<14;i++)if(st.hab[dkey(addD(t,-i))])n14++;
 let sk=0;for(let i=st.hab[tk]?0:1;i<400&&st.hab[dkey(addD(t,-i))];i++)sk++;
 const lv=n14>=12?['Très stable',4]:n14>=8?['Stable',3]:n14>=4?['Ça se stabilise',2]:n14>0?['On démarre',1]:['',0];
 el.innerHTML=`<div class="hh"><b>Réveillée à l’heure</b>${lv[1]?`<span class="lv l${lv[1]}">${lv[0]}</span>`:'<span class="hint">coche tes matins</span>'}</div>
 <div class="hd7">${[0,1,2,3,4,5,6].map(i=>{const d=addD(m0,i),k=dkey(d),fut=k>tk,on=!!st.hab[k];return `<button data-k="${k}" class="${on?'on':''}${k===tk?' tdy':''}"${fut?' disabled':''} aria-label="${DN[i]}${on?', coché':''}" title="${fut?'Pas encore':'Réveil '+fm(wakeOf(d))}"><small>${DN[i][0].toUpperCase()}</small><i>${on?'<svg viewBox="0 0 24 24" width="15" height="15"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}</i></button>`}).join('')}</div>
 <div class="hb"><div class="gb"><i style="width:${n14/14*100}%"></i></div><span><b>${n14}</b>/14 jours${sk>1?` · ${sk} d’affilée`:''}</span></div>`;
 el.querySelector('.hd7').onclick=e=>{const b=e.target.closest('[data-k]');if(!b||b.disabled)return;const k=b.dataset.k;if(st.hab[k])delete st.hab[k];else{st.hab[k]=1;try{chime('bulle')}catch(_){}}save();slHab();const nb=$('slHab').querySelector(`[data-k="${k}"]`);nb&&nb.classList.add('pop')}}
const nightDay=()=>new Date(Date.now()-4*3600000);let slView='night';
function slRow(){const r=$('slRow');if(!r)return;const t=nightDay(),k=dkey(t),tm=addD(t,1),moved=(st.sl[k]||{}).b!=null||(st.sl[dkey(tm)]||{}).w!=null,b=bedOf(t),w=wakeOf(tm);
 r.innerHTML=`<span>Cette nuit${moved?' <i>ajustée</i>':''}<small>${fm(b%1440)} → ${fm(w)}</small></span><b>${fd(slDur(b,w))}</b><button class="btn" id="slT">${moved?'Modifier':'Ajuster'}</button>`;$('slT').onclick=()=>sleepNight(k)}
let slOptOpen=false;
const sw=(id,on,lab)=>`<div class="srow"><span>${lab}</span><button class="sw3${on?' on':''}" id="${id}" role="switch" aria-checked="${on}" aria-label="${lab}"><i></i></button></div>`;
function sleepCard(){const el=$('slp');if(!el)return;if(el.querySelector('.dial.drag')||el.contains(document.activeElement)&&document.activeElement.closest('.dial'))return slRow();
 const weOn=!!st.sleep.weOn;if(!weOn)slMode='wk';else if(slMode==null)slMode=wd(new Date())>=4&&wd(new Date())<=5?'we':'wk';
 slView='hab';if(slView==='night'){const t=nightDay(),k=dkey(t),nx=addD(t,1),nk=dkey(nx),b=bedOf(t),w=wakeOf(nx),rb=st.sleep.bed,rw=wakeReg(nx),moved=b!==rb||w!==rw;
  el.innerHTML=`<div class="seg" id="slV"><button data-v="night" class="on">Cette nuit</button><button data-v="hab">Mes heures habituelles</button></div><div id="slD"></div>
  <p class="slnote">${moved?'Ajustée pour cette nuit seulement.':'Tes heures habituelles.'} À 4h du matin, Plume revient toute seule à ${fm(rb%1440)} → ${fm(rw)}.</p>${moved?'<button class="btn slback" id="slBack">Revenir à mes heures habituelles</button>':''}
  <div class="hab" id="slHab"></div>
  <div class="sopt${slOptOpen?' open':''}" id="slO"><div>${sw('slCal',st.ui.sleepCal!==false,'Voir mon sommeil et réveil dans l’agenda')}${sw('slWe',weOn,'Heures différentes le week‑end')}</div></div>`;
  dial($('slD'),{bed:b,wake:w,onChange:(nb,nw)=>{slSet(k,'b',nb);slSet(nk,'w',nw);save();cal();side();const n=el.querySelector('.slnote');if(n){const mv=nb!==rb||nw!==rw;n.textContent=(mv?'Ajustée pour cette nuit seulement.':'Tes heures habituelles.')+' À 4h du matin, Plume revient toute seule à '+fm(rb%1440)+' → '+fm(rw)+'.'}setTimeout(()=>{if(!el.querySelector('.dial.drag')){el.innerHTML='';sleepCard()}},60)}});
  const bk=$('slBack');if(bk)bk.onclick=()=>{slSet(k,'b',rb);slSet(nk,'w',rw);save();cal();side();el.innerHTML='';sleepCard();toast('Retour à tes heures habituelles','',true)};
 }else el.innerHTML=`${weOn?`<div class="seg" id="slSeg"><button data-m="wk" class="${slMode==='wk'?'on':''}">Semaine</button><button data-m="we" class="${slMode==='we'?'on':''}">Week‑end</button></div>`:''}<div id="slD"></div>
  <div class="hab" id="slHab"></div>
  <div class="td" id="slRow"></div>
  <div class="slcal">${sw('slCal',st.ui.sleepCal!==false,'Afficher mon réveil et mon coucher dans l’agenda')}</div>
  <div class="sopt${slOptOpen?' open':''}" id="slO"><div>${sw('slWe',weOn,'Heures différentes le week‑end')}</div></div>`;
 {const v=$('slV');if(v)v.onclick=e=>{const q=e.target.closest('[data-v]');if(!q||q.dataset.v===slView)return;slView=q.dataset.v;el.innerHTML='';sleepCard()}}
 if(slView==='hab')dial($('slD'),{bed:st.sleep.bed,wake:st.sleep[slMode],onChange:(nb,nw)=>{st.sleep.bed=nb;st.sleep[slMode]=nw;if(!st.sleep.weOn)st.sleep.we=nw;save();cal();side();slRow()}});
 const sg=$('slSeg');if(sg&&slView==='hab')sg.onclick=e=>{const q=e.target.closest('[data-m]');if(!q)return;slMode=q.dataset.m;el.innerHTML='';sleepCard()};
 const T=(id,fn)=>{const b=$(id);b.onclick=()=>{const on=!b.classList.contains('on');b.classList.toggle('on',on);b.setAttribute('aria-checked',on);fn(on);save();setTimeout(()=>{el.innerHTML='';render()},220)}};
 T('slCal',v=>st.ui.sleepCal=v);T('slWe',v=>{st.sleep.weOn=v;if(v)st.sleep.we=st.sleep.wk;slMode=v?'we':'wk'});
 $('slInfo').onclick=sleepInfo;$('slOpt').classList.toggle('on',slOptOpen);$('slOpt').onclick=()=>{slOptOpen=!slOptOpen;$('slO').classList.toggle('open',slOptOpen);$('slOpt').classList.toggle('on',slOptOpen)};
 slRow();slHab()}
function sleepInfo(){const S=(t,p,src)=>`<section class="sci"><h4>${t}</h4><p>${p}</p><small>${src}</small></section>`;
 sheet(`<h3>Bien dormir, ce que dit la science</h3>
 ${S('Combien d’heures ?','Pour un adulte de 18 à 60 ans, il faut <b>au moins 7 heures</b> par nuit, régulièrement. Dormir moins, nuit après nuit, est lié à plus de fatigue, plus d’erreurs, une humeur plus fragile et plus de risques pour le cœur et le poids.','American Academy of Sleep Medicine et Sleep Research Society, 2015')}
 ${S('La nuit, un signal naturel','Quand la lumière baisse le soir, ton cerveau fabrique la <b>mélatonine</b>, l’hormone qui prépare au sommeil. Elle monte peu avant l’heure du coucher et redescend avant le réveil. La lumière la freine, c’est pour ça que la nuit noire aide à bien dormir.','Inserm, Centre de recherche en neurosciences de Lyon')}
 ${S('À quelle heure s’endormir ?','Le mieux est de suivre ce signal plutôt que de lutter contre. Une grande étude sur plus de 100 000 personnes l’illustre. Celles qui s’endormaient <b>entre 22h et 23h</b> avaient le moins de maladies du cœur, et après minuit le risque montait de 25 %. Les chercheurs pensent qu’un coucher tardif décale l’horloge du corps et prive de la lumière du matin.','Nikbakhtian et al., European Heart Journal Digital Health, 2021')}
 ${S('Les écrans, le soir','Un écran envoie une lumière riche en bleu, celle qui réveille le plus. Dans une étude de Harvard, lire sur tablette avant de dormir <b>freinait la mélatonine</b>, décalait l’horloge, retardait l’endormissement et laissait moins en forme le lendemain matin. Lâcher l’écran un peu avant le coucher, c’est laisser la nuit faire son travail.','Chang et al., PNAS, 2015')}
 ${S('Pourquoi garder le même rythme ?','Ton corps a une horloge interne réglée sur 24 heures. Te lever et te coucher <b>aux mêmes heures</b>, week‑end compris, l’aide à savoir quand dormir et quand être en forme. Dans une étude sur près de 61 000 personnes, les plus régulières avaient <b>20 à 48 % de risque de décès en moins</b>, et la régularité comptait même plus que la durée.','Windred et al., revue Sleep, 2024')}
 ${S('Et la grasse matinée ?','Se coucher et se lever beaucoup plus tard le week‑end, c’est comme changer de fuseau horaire chaque semaine. Les chercheurs appellent ça le <b>décalage horaire social</b>. L’horloge du corps glisse, le dimanche soir on s’endort mal et le lundi pique. Sur plus de 65 000 adultes, chaque heure de décalage allait avec <b>33 % de risque en plus</b> d’être en surpoids. Si tu manques de sommeil, mieux vaut te coucher un peu plus tôt que te lever beaucoup plus tard.','Roenneberg et al., Current Biology, 2012')}
 ${S('La sieste, la bonne alliée','Pour récupérer, une <b>courte sieste</b> marche mieux qu’un réveil tardif, car ton heure de lever ne bouge pas. Dans une étude, <b>10 minutes</b> de sommeil en début d’après‑midi suffisaient à réduire tout de suite la fatigue et à mieux réfléchir. Au‑delà de 30 minutes, on tombe en sommeil profond et on se réveille groggy. Le bon réflexe, 10 à 20 minutes, avant 15h.','Brooks et Lack, revue Sleep, 2006')}
 ${S('Le petit plus, la lumière du matin','La lumière reçue le matin dit à ton horloge que la journée commence. Elle t’aide à avoir sommeil plus tôt le soir. Ouvre les rideaux ou sors quelques minutes après ton réveil.','Sleep Research Society')}
 <p class="hint" style="margin-top:4px">Si tu dors mal depuis longtemps, parles‑en à ton médecin.</p>
 <div class="acts"><button class="btn pri" id="siOk">J’ai compris</button></div>`,sh=>{sh.querySelector('#siOk').onclick=close})}
try{const _ni=new Image();_ni.src='nuit.jpg'}catch(e){}
function clockTick(){const c=$('clk');if(c){const n=new Date();c.textContent=String(n.getHours()).padStart(2,'0')+':'+String(n.getMinutes()).padStart(2,'0')}}
clockTick();setInterval(clockTick,5000);
document.addEventListener('click',e=>{if(e.target.closest('#hUndo'))undo();else if(e.target.closest('#hRedo'))redo()});
setTimeout(()=>{histUI();syncDot(ref?(navigator.onLine?'ok':'warn'):(navigator.onLine?'local':'warn'))},0);

/* ===== carnet : phrases du jour, phrase de la semaine, carnets à feuilleter ===== */
const FONTS=[['soft','Douce',"inherit"],['hand','Manuscrite',"'Caveat',cursive"],['serif','Élégante',"'Iowan Old Style','Palatino Linotype',Georgia,serif"],['mono','Machine',"ui-monospace,'SF Mono',Menlo,monospace"],['bold','Affirmée',"inherit"]];
const EMOS=['🙂','😊','🥰','😌','🤩','😎','🥳','💪','✨','🌸','☀️','🌙','🌧️','😴','😮‍💨','😔','😢','😤','🤯','🤔','🙏','❤️','📸','☕'];
let cDraft={k:'day',emo:'',font:'soft',img:'',col:''},cMode='w';
const NCOLS=['','#f9c9cf','#ffd9b8','#fff0a8','#c8efd8','#cfe6ff','#e2d6ff','#f6d0ea'];
function applyCol(){const t=$('cTx'),b=$('cColB');if(!t||!b)return;const c=cDraft.col||'';t.style.background=c||'';t.style.color=c?'#2b2232':'';b.style.setProperty('--cc',c||'transparent');b.classList.toggle('set',!!c)}
function noteMig(){if(st.notes)return;st.notes=[];for(const[k,v]of Object.entries(st.journal||{}))if((v||'').trim())st.notes.push({id:uid(),kind:'week',day:k,at:pd(k).getTime(),t:v.trim(),emo:'',font:'soft',img:''})}
const fontCss=f=>{const x=FONTS.find(y=>y[0]===f)||FONTS[0];return `font-family:${x[2]};${f==='bold'?'font-weight:900;':''}${f==='hand'?'font-size:1.35em;line-height:1.15;':''}`};
function carnet(){if(!$('books'))return;noteMig();const isSun=new Date().getDay()===0,hasW=st.notes.some(n=>n.kind==='week'&&n.day===dkey(mon(new Date())));
 const ty=$('cType');ty.hidden=!isSun;if(!isSun)cDraft.k='day';ty.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.k===cDraft.k));
 $('cTx').placeholder=cDraft.k==='week'?(hasW?'Ta phrase de la semaine est déjà là, tu peux en ajouter une autre…':'Ma phrase de la semaine…'):'Ma phrase du jour…';
 $('cEmo').textContent=cDraft.emo||'🙂';$('cEmo').classList.toggle('set',!!cDraft.emo);
 $('cFont').innerHTML=FONTS.map(([k,n])=>`<button data-f="${k}" class="${cDraft.font===k?'on':''}" style="${fontCss(k)}" title="${n}">Aa</button>`).join('');
 {const t=$('cTx'),h=t.style.height;t.setAttribute('style',fontCss(cDraft.font));if(h)t.style.height=h;applyCol()}
 [...$('cMode').children].forEach(b=>b.classList.toggle('on',b.dataset.m===cMode));
 books()}
/* mon mur : toutes les phrases en mosaïque, à feuilleter */
let wvI=0,wvL=[];
function wall(){const el=$('wall');if(!el)return;const L=(st.notes||[]).slice().sort((a,b)=>b.at-a.at);wvL=L;$('wallN').textContent=L.length?L.length+' phrase'+(L.length>1?'s':''):'';
 if(!L.length){el.innerHTML='<p class="wempty">Tes phrases viendront se poser ici, comme un tableau d’inspiration.</p>';return}
 const dt=n=>{const d=pd(n.day);return n.kind==='week'?'Semaine du '+d.getDate()+' '+MS[d.getMonth()]:cap(DN[wd(d)])+' '+d.getDate()+' '+MS[d.getMonth()]};
 el.innerHTML=L.map((n,i)=>`<button class="wcard${n.col?' hc':''}" data-i="${i}" style="${n.col?'background:'+n.col+';':''}animation-delay:${Math.min(i,12)*45}ms">${n.img?`<img alt="" src="${n.img}" loading="lazy">`:''}<span class="wtx" style="${fontCss(n.font)}"></span><span class="wft">${n.emo?`<i>${n.emo}</i>`:''}<small>${dt(n)}</small></span></button>`).join('');
 el.querySelectorAll('.wtx').forEach((x,i)=>x.textContent=L[i].t||'');
 el.onclick=e=>{const b=e.target.closest('.wcard');if(b)wvOpen(+b.dataset.i)}}
function wvOpen(i){wvI=i;let v=$('wv');if(!v){v=document.createElement('div');v.id='wv';v.className='wv';v.innerHTML='<div class="wvbg"></div><button class="ib wvx" aria-label="Fermer">✕</button><div class="wvstage"></div><div class="wvnav"><button class="ib wvp" aria-label="Précédente">‹</button><span class="wvc"></span><button class="ib wvn" aria-label="Suivante">›</button></div>';document.body.appendChild(v);
  v.querySelector('.wvbg').onclick=wvClose;v.querySelector('.wvx').onclick=wvClose;v.querySelector('.wvp').onclick=()=>wvGo(-1);v.querySelector('.wvn').onclick=()=>wvGo(1);
  let x0=null,y0=0;v.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});v.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))wvGo(dx<0?1:-1);else if(dy>90&&Math.abs(dy)>Math.abs(dx)*1.5)wvClose()},{passive:true});
  addEventListener('keydown',e=>{if(!$('wv')||!$('wv').classList.contains('on'))return;if(e.key==='ArrowRight')wvGo(1);else if(e.key==='ArrowLeft')wvGo(-1);else if(e.key==='Escape')wvClose()})}
 document.documentElement.classList.add('wv-lock');v.classList.add('on');wvShow(0)}
function wvShow(d){const v=$('wv'),n=wvL[wvI];if(!v||!n)return;const st0=v.querySelector('.wvstage');const dd=pd(n.day);
 const c=document.createElement('article');c.className='wvcard'+(n.col?' hc':'')+(d>0?' from-r':d<0?' from-l':' pop');if(n.col)c.style.background=n.col;
 c.innerHTML=`${n.img?`<img alt="" src="${n.img}">`:''}<p style="${fontCss(n.font)}"></p><footer>${n.emo?`<i>${n.emo}</i>`:''}<small>${n.kind==='week'?'Phrase de la semaine du '+dd.getDate()+' '+MN[dd.getMonth()]:cap(DN[wd(dd)])+' '+dd.getDate()+' '+MN[dd.getMonth()]+' '+dd.getFullYear()}</small></footer>`;c.querySelector('p').textContent=n.t||'';
 const old=st0.querySelector('.wvcard');if(old){old.classList.add(d>0?'to-l':d<0?'to-r':'fade');setTimeout(()=>old.remove(),320)}st0.appendChild(c);
 v.querySelector('.wvc').textContent=(wvI+1)+' / '+wvL.length;v.querySelector('.wvp').disabled=wvI<=0;v.querySelector('.wvn').disabled=wvI>=wvL.length-1}
function wvGo(d){const j=wvI+d;if(j<0||j>=wvL.length)return;wvI=j;wvShow(d)}
function wvClose(){const v=$('wv');if(!v)return;v.classList.remove('on');document.documentElement.classList.remove('wv-lock')}
function books(){try{setTimeout(wall,0)}catch(e){}const N=st.notes.slice().sort((a,b)=>b.at-a.at),G=new Map();
 for(const n of N){const d=pd(n.day),k=cMode==='w'?dkey(mon(d)):n.day.slice(0,7);if(!G.has(k))G.set(k,[]);G.get(k).push(n)}
 const thisK=cMode==='w'?dkey(mon(new Date())):dkey(new Date()).slice(0,7);if(!G.has(thisK))G.set(thisK,[]);
 const keys=[...G.keys()].sort().reverse();
 const title=k=>{if(cMode==='m'){const[y,m]=k.split('-');return cap(MN[+m-1])+(+y!==new Date().getFullYear()?' '+y:'')}const d=pd(k),e=addD(d,6);return 'Semaine du '+d.getDate()+(d.getMonth()!==e.getMonth()?' '+MS[d.getMonth()]:'')+' au '+e.getDate()+' '+MS[e.getMonth()]};
 const one=n=>`<article class="nt${n.kind==='week'?' wk':''}${n.col?' hasc':''}" data-n="${n.id}"${n.col?` style="--nc:${n.col}"`:''}><div class="nm">${n.emo?`<span class="ne">${n.emo}</span>`:'<span class="nd"></span>'}</div><div class="nb${n.col?' hc':''}"><small>${n.kind==='week'?'Phrase de la semaine':cap(DN[wd(pd(n.day))])+' '+pd(n.day).getDate()+(cMode==='m'?'':'')}</small><p style="${fontCss(n.font)}"></p>${n.img?`<img alt="" src="${n.img}" loading="lazy">`:''}</div><button class="ib nx" data-x="${n.id}" aria-label="Supprimer cette phrase">✕</button></article>`;
 $('books').innerHTML=`<div class="btrack" id="btrack">${keys.map(k=>{const L=G.get(k),W=L.filter(n=>n.kind==='week'),D=L.filter(n=>n.kind!=='week');
  return `<div class="book" data-k="${k}"><div class="bring"></div><header><b>${title(k)}</b><small>${L.length?L.length+' phrase'+(L.length>1?'s':''):'Page blanche'}</small></header>${W.map(one).join('')}${D.map(one).join('')||(W.length?'':'<p class="bempty">Écris ta première phrase, elle viendra se ranger ici.</p>')}</div>`}).join('')}</div>${keys.length>1?`<div class="bnav"><button class="ib" data-d="-1" aria-label="Carnet plus récent">‹</button><span id="bpos">1 / ${keys.length}</span><button class="ib" data-d="1" aria-label="Carnet plus ancien">›</button></div>`:''}`;
 const all=N;$('books').querySelectorAll('.nt').forEach(a=>{const n=all.find(x=>x.id===a.dataset.n);a.querySelector('p').textContent=n.t});
 const tr=$('btrack');tr.onscroll=()=>{const i=Math.round(tr.scrollLeft/tr.clientWidth);const p=$('bpos');if(p)p.textContent=(i+1)+' / '+keys.length}}
(function(){const $$=$;
 $$('cType').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;cDraft.k=b.dataset.k;carnet()};
 $$('cMode').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;cMode=b.dataset.m;carnet()};
 $$('cFont').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;cDraft.font=b.dataset.f;const y=scrollY,t=$$('cTx');$$('cFont').querySelectorAll('[data-f]').forEach(x=>x.classList.toggle('on',x===b));const h=t.style.height;t.setAttribute('style',fontCss(cDraft.font));if(h)t.style.height=h;applyCol();scrollTo(0,y);requestAnimationFrame(()=>scrollTo(0,y))};
 $$('cFont').addEventListener('pointerdown',e=>{if(e.target.closest('[data-f]')&&document.activeElement===$$('cTx'))e.preventDefault()});
 $$('cColB').addEventListener('pointerdown',e=>{if(document.activeElement===$$('cTx'))e.preventDefault()});
 $$('cCols').addEventListener('pointerdown',e=>{if(document.activeElement===$$('cTx'))e.preventDefault()});
 $$('cColB').onclick=()=>{const p=$$('cCols');p.hidden=!p.hidden;if(!p.hidden){p.innerHTML=NCOLS.map(c=>`<button data-c="${c}" class="${(cDraft.col||'')===c?'on':''}${c?'':' none'}" style="${c?'background:'+c:''}" aria-label="${c?'Couleur':'Sans couleur'}"></button>`).join('')}};
 $$('cCols').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;cDraft.col=b.dataset.c;$$('cCols').hidden=true;applyCol()};
 $$('cEmo').onclick=()=>{const p=$$('cEmos');p.hidden=!p.hidden;if(!p.hidden)p.innerHTML=(cDraft.emo?'<button data-e="" class="none">Aucun</button>':'')+EMOS.map(x=>`<button data-e="${x}">${x}</button>`).join('')};
 $$('cEmos').onclick=e=>{const b=e.target.closest('[data-e]');if(!b)return;cDraft.emo=b.dataset.e;$$('cEmos').hidden=true;carnet();$$('cTx').focus()};
 $$('cTx').addEventListener('input',e=>{if(MOB())return;const t=e.target,y=window.scrollY,h=t.offsetHeight;t.style.minHeight=h+'px';t.style.height='auto';const n=Math.min(160,t.scrollHeight);t.style.minHeight='';t.style.height=Math.max(n,0)+'px';if(Math.abs(window.scrollY-y)>1)window.scrollTo(0,y)});
 $$('cTx').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$$('cAdd').click()}});
 $$('cPic').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{cDraft.img=await shrink(f,720);const pv=$$('cPrev');pv.querySelector('img').src=cDraft.img;pv.hidden=false}catch(x){toast('Image illisible')}e.target.value=''};
 $$('cPicX').onclick=()=>{cDraft.img='';$$('cPrev').hidden=true};
 $$('cAdd').onclick=()=>{const t=$$('cTx').value.trim();if(!t&&!cDraft.img){$$('cTx').focus();return}snap();noteMig();const now=new Date();
  st.notes.push({id:uid(),kind:cDraft.k,day:cDraft.k==='week'?dkey(mon(now)):dkey(now),at:Date.now(),t,emo:cDraft.emo,font:cDraft.font,img:cDraft.img,col:cDraft.col||''});
  save();$$('cTx').value='';$$('cTx').style.height='';cDraft.img='';cDraft.emo='';cDraft.col='';$$('cCols').hidden=true;$$('cPrev').hidden=true;$$('cEmos').hidden=true;carnet();try{chime('bulle')}catch(e){}
  const tr=$$('btrack');tr&&tr.scrollTo({left:0,behavior:'smooth'});const a=document.querySelector('.book .nt');a&&a.classList.add('flash');toast(cDraft.k==='week'?'Phrase de la semaine rangée dans ton carnet':'Rangée dans ton carnet','',true)};
 $$('books').onclick=e=>{const x=e.target.closest('[data-x]');if(x){if(!x.classList.contains('sure')){x.classList.add('sure');x.textContent='Supprimer ?';setTimeout(()=>{x.classList.remove('sure');x.textContent='✕'},2600);return}snap();st.notes=st.notes.filter(n=>n.id!==x.dataset.x);save();books();toast('Phrase supprimée','',true);return}
  const d=e.target.closest('[data-d]');if(d){const tr=$$('btrack');tr.scrollBy({left:tr.clientWidth*+d.dataset.d,behavior:'smooth'});return}
  const im=e.target.closest('.nb img');if(im)sheet(`<img src="${im.src}" alt="" style="width:100%;border-radius:18px;display:block"><div class="acts"><button class="btn pri" id="imOk">Fermer</button></div>`,sh=>sh.querySelector('#imOk').onclick=close)};
})();
/* une nuit précise : coucher le soir k, réveil le lendemain */
function sleepNight(k){const d=pd(k),n=addD(d,1),kn=dkey(n);let b=bedOf(d),w=wakeOf(n);const rb=st.sleep.bed,rw=wakeReg(n);
 const tn=k===dkey(nightDay()),ttl=tn?'Cette nuit, autre chose ?':'La nuit du '+DN[wd(d)]+' au '+DN[wd(n)]+', autre chose ?',sub='Coucher plus tard, réveil plus tôt ou plus tard, seulement pour '+(tn?'cette nuit':'cette nuit‑là')+'. Ton agenda suit tout seul, et à 4h du matin tes heures habituelles reviennent.';
 sheet(`<div class="nimg"></div><h3>${ttl}</h3><p class="hint" style="margin:-4px 0 6px">${sub}</p><div id="snD"></div>
  <div class="acts"><button class="btn l" id="slR" style="${b===rb&&w===rw?'visibility:hidden':''}">Comme d’habitude</button><button class="btn pri" id="slOk">OK</button></div>`,sh=>{
  const vis=()=>sh.querySelector('#slR').style.visibility=b===rb&&w===rw?'hidden':'';const dd=dial(sh.querySelector('#snD'),{bed:b,wake:w,onInput:(nb,nw)=>{b=nb;w=nw;vis()},onChange:(nb,nw)=>{b=nb;w=nw;vis()}});
  sh.querySelector('#slR').onclick=()=>{b=rb;w=rw;dd.set(b,w);vis()};
  sh.querySelector('#slOk').onclick=()=>{const t0=JSON.stringify([st.sl[k],st.sl[kn]]);snap();slSet(k,'b',b);slSet(kn,'w',w);save();close();render();
   if(JSON.stringify([st.sl[k],st.sl[kn]])!==t0)toast('Réveil à '+fm(w)+' '+(kn===dkey(addD(new Date(),1))?'demain':DN[wd(n)])+', '+fd(slDur(b,w))+' de sommeil','',true)}})}
function slSet(k,f,v){const o=st.sl[k]||(st.sl[k]={});const reg=f==='w'?wakeReg(pd(k)):st.sleep.bed;if(v===reg)delete o[f];else o[f]=v;if(o.w==null&&o.b==null)delete st.sl[k]}
document.addEventListener('click',e=>{const s=e.target.closest('.night span[data-sl]');if(s){e.stopPropagation();sleepNight(s.dataset.sl)}},true);
let sdrag=null;
document.addEventListener('pointerdown',e=>{if(e.target.closest('.night span[data-sl]')){e.stopPropagation();return}const h=e.target.closest('.night .hd');if(!h)return;e.preventDefault();e.stopPropagation();const k=h.dataset.sk,f=h.dataset.sw,d=pd(k);sdrag={k,f,y:e.clientY,v0:f==='w'?wakeOf(d):bedOf(d),v:null,band:h.parentNode};sdrag.band.classList.add('drag');snap()},true);
addEventListener('pointermove',e=>{if(!sdrag)return;const H=hp();let v=sdrag.v0+Math.round((e.clientY-sdrag.y)/H*60/15)*15;v=sdrag.f==='w'?Math.max(START*60+15,clampW(v)):Math.min(END*60-15,clampB(v));if(v===sdrag.v)return;sdrag.v=v;const z=sdrag.band;
 if(sdrag.f==='w'){z.style.height=(v-START*60)/60*H+'px';z.querySelector('span').textContent='Réveil '+fm(v)}else{z.style.top=(v-START*60)/60*H+'px';z.style.height=(END*60-v)/60*H+'px';z.querySelector('span').textContent='Coucher '+fm(v)}});
addEventListener('pointerup',()=>{if(!sdrag)return;const d=sdrag;sdrag=null;d.band.classList.remove('drag');if(d.v==null||d.v===d.v0){UNDO.pop?.();return}slSet(d.k,d.f,d.v);save();render();toast((d.f==='w'?'Réveil':'Coucher')+' à '+fm(d.v)+' '+(d.k===dkey(new Date())?'aujourd’hui':DN[wd(pd(d.k))]),'',true)});
function sheet(html,fn){const W=$('sheet');W.classList.remove('setw','wide');delete W.dataset.sec;W.scrollTop=0;W.innerHTML=html;$('dlg').classList.add('open');fn&&fn($('sheet'))}
const close=()=>{dpClose();$('dlg').classList.remove('open');$('sheet').classList.remove('wide')};
$('dlg').addEventListener('pointerdown',e=>{if(e.target.id==='dlg')close()});
const UNDO=[],REDO=[];const cap_=()=>JSON.stringify({ev:st.ev,posts:st.posts,gains:st.gains||[],cats:st.cats,sl:st.sl,sleep:st.sleep,hab:st.hab,goals:st.goals,notes:st.notes,journal:st.journal,shop:st.shop});
function snap(){UNDO.push(cap_());if(UNDO.length>60)UNDO.shift();REDO.length=0;histUI()}
function histUI(){const u=$('hUndo'),r=$('hRedo');if(u)u.disabled=!UNDO.length;if(r)r.disabled=!REDO.length}
function undo(){const j=UNDO.pop();if(!j){toast('Rien à annuler');return}REDO.push(cap_());Object.assign(st,JSON.parse(j));save();render();toast('Retour en arrière')}
function redo(){const j=REDO.pop();if(!j){toast('Rien à refaire');return}UNDO.push(cap_());Object.assign(st,JSON.parse(j));save();render();toast('Rétabli')}
let tT;function toast(t,ico='',canUndo){$('toast').innerHTML='<span class="tt">'+ico+esc(t)+'</span>'+(canUndo?'<button class="tu" id="tUndo">Annuler</button>':'');if(canUndo)$('tUndo').onclick=()=>{$('toast').classList.remove('show');undo()};$('toast').classList.add('show');clearTimeout(tT);tT=setTimeout(()=>$('toast').classList.remove('show'),canUndo?5000:3200)}

/* lien : petit formulaire réutilisable */
function linkForm(l,onOk,title){sheet(`<h3>${title}</h3><div class="f"><label for="lU">Adresse</label><input type="url" id="lU" value="${esc(l.u||'')}" placeholder="https://"></div><div class="f"><label for="lT">Nom</label><input type="text" id="lT" maxlength="50" value="${esc(l.t||'')}" placeholder="Sinon, le nom du site"></div><div class="f"><label for="lD">Description</label><textarea id="lD" placeholder="Pourquoi ce lien">${esc(l.d||'')}</textarea></div><div class="acts"><button class="btn" id="lNo">Annuler</button><button class="btn pri" id="lOk">OK</button></div>`,sh=>{
 sh.querySelector('#lNo').onclick=()=>onOk(null);sh.querySelector('#lOk').onclick=()=>{let u=$('lU').value.trim();if(!u){$('lU').focus();return}u='https://'+u.replace(/^https?:\/\//,'');onOk({id:l.id||uid(),u,t:$('lT').value.trim(),d:$('lD').value.trim()})}})}

const remsOf=x=>x?(Array.isArray(x.rems)?x.rems.filter(n=>n>0):(x.rem?[x.rem]:[])):[];
const remLab=n=>n>=1440&&n%1440===0?(n===1440?'La veille':n/1440+' jours avant'):n>=60&&n%60===0?n/60+' h avant':n>=60?Math.floor(n/60)+' h '+(n%60)+' avant':n+' min avant';
const REMS=[5,10,15,30,60,120,180,1440];
function remHTML(sel){const all=[...new Set([...REMS,...sel])].sort((a,b)=>a-b);return `<div class="rmc" id="eRc"><button type="button" data-r="0" class="${sel.length?'':'on'}">Aucun</button>${all.map(n=>`<button type="button" data-r="${n}" class="${sel.includes(n)?'on':''}">${remLab(n).replace(' avant','')}</button>`).join('')}<button type="button" data-r="x" class="rmx">+ Autre</button></div><div class="rmadd" id="eRa" hidden><input type="number" id="eRx" min="1" max="999" inputmode="numeric" placeholder="45"><select id="eRu"><option value="1">min</option><option value="60">h</option><option value="1440">jours</option></select><button type="button" class="btn" id="eRok">Ajouter</button></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('#eRc [data-r]');if(b){const c=b.parentNode;if(b.dataset.r==='0'){c.querySelectorAll('[data-r]').forEach(x=>x.classList.toggle('on',x===b))}else if(b.dataset.r==='x'){const a=$('eRa');a.hidden=!a.hidden;if(!a.hidden)$('eRx').focus()}else{b.classList.toggle('on');const any=c.querySelector('[data-r].on:not([data-r="0"])');c.querySelector('[data-r="0"]').classList.toggle('on',!any)}return}
 if(e.target.closest('#eRok')){const v=Math.round(+$('eRx').value*+$('eRu').value);if(!(v>0)){$('eRx').focus();return}const c=$('eRc');let ex=c.querySelector(`[data-r="${v}"]`);if(!ex){ex=document.createElement('button');ex.type='button';ex.dataset.r=v;ex.textContent=remLab(v).replace(' avant','');const nx=[...c.querySelectorAll('[data-r]')].find(x=>+x.dataset.r>v||x.dataset.r==='x');c.insertBefore(ex,nx)}ex.classList.add('on');c.querySelector('[data-r="0"]').classList.remove('on');$('eRx').value='';$('eRa').hidden=true}});
const remsUI=()=>{const c=$('eRc');return c?[...c.querySelectorAll('[data-r].on')].map(b=>+b.dataset.r).filter(n=>n>0).sort((a,b)=>b-a):null};
function editEv(o,isNew){
 const base=st.ev.find(x=>x.id===o.id),rec=!isNew&&isRec(base);let cur=o.c==null?'_free':o.c,ecol=o.col||(base&&base.col)||'',links=[...(o.links||[])];let rep=o.rep&&o.rep.f?JSON.parse(JSON.stringify(o.rep)):null,more=[...((base&&base.more)||[])],exl=[...((base&&base.ex)||[])],mv=null;
 const draw=()=>{sheet(`<h3>${isNew?'Nouveau moment':'Ce moment'}</h3>
 <div class="f"><div class="cpick" id="cp"><button data-c="_free" class="${cur==='_free'?'on':''}"><span class="dot efree"></span>Éphémère</button>${st.cats.map(c=>`<button data-c="${c.id}" class="${c.id===cur?'on':''}"><span class="dot" style="background:${bg(c)}"></span>${esc(c.name)}</button>`).join('')}</div><div class="ecols" id="eCol"${cur==='_free'?'':' hidden'}>${['',...NCOLS.slice(1),'#d9e7c4','#f3c9a8'].map(c=>`<button data-k="${c}" class="${c===ecol?'on':''}${c?'':' none'}" style="${c?'background:'+c:''}" aria-label="${c?'Couleur':'Sans couleur'}"></button>`).join('')}</div><p class="hint" id="eFh"${cur==='_free'?'':' hidden'} style="margin:6px 0 0">Juste ce moment, sans groupe ni catégorie. Donne lui un nom, une couleur et des infos si tu veux.</p></div>
 <div class="f"><label for="eT">Titre</label><input type="text" id="eT" maxlength="50" value="${esc(o.t)}" placeholder="${esc(cat(cur).name)}"></div>
 <div class="f"><label for="eL">Lieu</label><div class="eloc"><input type="text" id="eL" maxlength="120" value="${esc(o.loc||'')}" placeholder="${esc(cat(cur).place||'Adresse, facultatif')}"><a class="btn igo" id="eGo" target="_blank" rel="noopener">${icPin}Itinéraire</a></div><a class="gmap" id="eGm" target="_blank" rel="noopener" hidden>🗺️ Voir le lieu sur Google Maps</a></div>
 <div class="f"><label for="eD">Date</label><input type="date" id="eD" value="${o.od||o.date}"></div>
 <div class="two"><div class="f"><label for="eS">Début</label><input type="time" id="eS" step="300" value="${toT(o.s)}"></div><div class="f"><label for="eE">Fin</label><input type="time" id="eE" step="300" value="${toT(o.e)}"></div></div>
 <div class="f"><label>Rappels <span class="hint">touche pour en choisir plusieurs</span></label>${remHTML(remsOf(o))}</div>
 <div class="rep" id="repBox"></div>
 <div class="f"><label for="eN">Description</label><textarea id="eN" placeholder="Ce que tu veux retenir">${esc(o.n)}</textarea></div>
 <div class="f"><label>Liens et vidéos</label><div class="elinks" id="el">${links.map(l=>lkHtml(l,true)).join('')}</div><button class="btn" id="eAddL" style="justify-self:start">+ Coller un lien</button></div>
 <div class="acts">${isNew?'':'<button class="btn danger l" id="eDel">Supprimer</button>'}<button class="btn" id="eNo">Annuler</button><button class="btn pri" id="eOk">Enregistrer</button></div>`,sh=>{
  const goUp=()=>{const a=($('eL').value.trim()||cat(cur).place||'').trim(),g=$('eGo'),gm=$('eGm');g.hidden=!a;gm.hidden=!a;if(a){g.href=mapUrl(a);gm.href=gmapUrl(a)}};$('eL').addEventListener('input',goUp);goUp();
  sh.querySelector('#eCol').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;ecol=b.dataset.k;sh.querySelectorAll('#eCol button').forEach(x=>x.classList.toggle('on',x===b))};
  sh.querySelector('#cp').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;cur=b.dataset.c;sh.querySelectorAll('#cp button').forEach(x=>x.classList.toggle('on',x===b));sh.querySelector('#eCol').hidden=cur!=='_free';sh.querySelector('#eFh').hidden=cur!=='_free';$('eT').placeholder=cat(cur).name;$('eL').placeholder=cat(cur).place||'Adresse, facultatif';goUp()};
  sh.querySelector('#el').onclick=e=>{const x=e.target.closest('[data-l]');if(x){e.preventDefault();links=links.filter(l=>l.id!==x.dataset.l);x.closest('.lk').remove()}};
  sh.querySelector('#eAddL').onclick=()=>{keep();linkForm({},l=>{if(l)links.push(l);draw()},'Coller un lien')};
  sh.querySelector('#eNo').onclick=close;
  const fo=sh.querySelector('#fo');if(fo)fo.onclick=ev=>{const b=ev.target.closest('[data-m]');if(!b)return;close();focusStart(o,b.dataset.m==='ev'?Math.max(5,o.e-o.s):+b.dataset.m)};
  repUI(sh);sh.querySelector('#eD').addEventListener('change',()=>repUI(sh));
  const apply=scope=>{const v=vals();snap();
   if(isNew)st.ev.push({id:uid(),...v});
   else if(!rec)Object.assign(base,v);
   else if(scope==='one'){base.ex=[...(base.ex||[]),o.od];st.ev.push({id:uid(),...v,rep:null,more:[],ex:[]})}
   else if(scope==='next'&&o.od>base.date){const prev=dkey(addD(pd(o.od),-1));const nr={...base,...v,id:uid(),date:v.date,ex:(base.ex||[]).filter(x=>x>=o.od)};base.rep={...base.rep,until:prev,count:0};st.ev.push(nr)}
   else{const keepStart=v.rep&&v.date===o.od;Object.assign(base,v,{date:keepStart?base.date:v.date})}
   const ov=overlaps(v.date,v.s,v.e,isNew?null:o.id);save();close();cal();side();space();toast(ov?'Attention, ça chevauche '+(ov[2].t||cat(ov[2].c).name):(isNew?'Moment ajouté':'C’est noté'))};
  sh.querySelector('#eOk').onclick=()=>rec?askScope('Enregistrer',apply):apply('all');
  if(!isNew)sh.querySelector('#eDel').onclick=()=>{const del=scope=>{snap();if(!rec)st.ev=st.ev.filter(x=>x.id!==o.id);else if(scope==='one')base.ex=[...(base.ex||[]),o.od];else if(scope==='next'&&o.od>base.date)base.rep={...base.rep,until:dkey(addD(pd(o.od),-1)),count:0};else st.ev=st.ev.filter(x=>x.id!==o.id);save();close();cal();side();space();toast('Moment supprimé','',true)};rec?askScope('Supprimer',del,true):del('all')}})};
 const askScope=(verb,fn,danger)=>{const box=document.createElement('div');box.className='scope';box.innerHTML=`<p class="lab" style="margin-bottom:8px">Ce moment se répète</p><div style="display:grid;gap:7px"><button class="btn${danger?' danger':''}" data-s="one">${verb} ce jour seulement</button><button class="btn${danger?' danger':''}" data-s="next">${verb} celui‑ci et les suivants</button><button class="btn${danger?' danger':''}" data-s="all">${verb} toute la série</button><button class="btn" data-s="">Annuler</button></div>`;
  const acts=$('sheet').querySelector('.acts');acts.replaceWith(box);box.onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;if(!b.dataset.s){box.replaceWith(acts);return}fn(b.dataset.s)}};
 const repUI=sh=>{const box=sh.querySelector('#repBox'),date=sh.querySelector('#eD').value||o.od,d0=pd(date),w0=wd(d0);
  if(!mv)mv=new Date(d0.getFullYear(),d0.getMonth(),1);
  const tmp={date,rep,more,ex:exl},mode=rep?rep.f:'';const open=!!rep||more.length>0||exl.length>0||sh._calOpen;
  const first=mv,start=addD(first,-wd(first)),cells=[];for(let i=0;i<42;i++)cells.push(addD(start,i));
  const tk=dkey(new Date());
  box.innerHTML=`<div class="f"><label>Répéter</label><div class="themes" id="eP">${[['','Jamais'],['d','Chaque jour'],['w','Chaque semaine'],['m','Chaque mois']].map(([k,v])=>`<button data-v="${k}" class="${(k===''?!rep&&!open:mode===k||(k==='w'&&mode==='wd'))?'on':''}">${v}</button>`).join('')}${!rep?`<button data-o class="${open?'on':''}">Certains jours</button>`:''}</div></div>
  ${open?`<div class="mcal"><div class="mh"><button class="tb" data-n="-1" aria-label="Mois précédent">‹</button><b>${cap(MN[mv.getMonth()])} ${mv.getFullYear()}</b><button class="tb" data-n="1" aria-label="Mois suivant">›</button></div>
  <div class="mg">${DL.map((l,i)=>`<span class="ml${rep&&(rep.f==='w'||rep.f==='wd')&&(rep.f==='wd'?i<5:(rep.days&&rep.days.length?rep.days:[w0]).includes(i))?' on':''}" data-w="${i}">${l}</span>`).join('')}
  ${cells.map(c=>{const k=dkey(c),inM=c.getMonth()===mv.getMonth(),on=occurs(tmp,k),isS=k===date,isX=exl.includes(k);return `<button class="md${inM?'':' out'}${on?' on':''}${isS?' st':''}${isX?' x':''}${k===tk?' td':''}" data-k="${k}">${c.getDate()}</button>`}).join('')}</div></div>
  <p class="hint rsum">${esc(repText(rep,date,more))}${rep?'':'. Touche d’autres jours pour le poser aussi.'}${rep&&(rep.f==='w'||rep.f==='wd')?'. Touche les lettres pour choisir les jours.':''}</p>`:''}
  ${rep?`<div class="f" style="margin-top:8px"><label for="eU">Jusqu’au</label><input type="date" id="eU" value="${rep.until||''}"></div>`:''}`;
  box.querySelector('#eP').onclick=e=>{if(e.target.closest('[data-o]')){sh._calOpen=!open;if(open){more=[];exl=[]}repUI(sh);return}const b=e.target.closest('[data-v]');if(!b)return;if(!b.dataset.v)sh._calOpen=false;const v=b.dataset.v;rep=v?{f:v,i:1,days:v==='w'?[w0]:[],until:rep?.until||'',count:0}:null;repUI(sh)};
  if(!open)return;box.querySelector('.mh').onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;mv=new Date(mv.getFullYear(),mv.getMonth()+ +b.dataset.n,1);repUI(sh)};
  box.querySelector('.mg').onclick=e=>{const w=e.target.closest('[data-w]');
   if(w){if(!rep||!(rep.f==='w'||rep.f==='wd'))return;let ds=rep.f==='wd'?[0,1,2,3,4]:(rep.days&&rep.days.length?rep.days:[w0]);const i=+w.dataset.w;ds=ds.includes(i)?ds.filter(x=>x!==i):[...ds,i];if(!ds.length)ds=[i];rep.f='w';rep.days=ds;repUI(sh);return}
   const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;if(k===date)return;
   if(more.includes(k))more=more.filter(x=>x!==k);else if(exl.includes(k))exl=exl.filter(x=>x!==k);else if(occurs({date,rep,more:[],ex:[]},k))exl.push(k);else more.push(k);repUI(sh)};
  const u=box.querySelector('#eU');if(u)u.onchange=e=>{rep.until=e.target.value;repUI(sh)};
 };
 setTimeout(()=>{if(!$('eS')||!$('eE'))return;let pS=fromT($('eS').value);$('eS').addEventListener('change',()=>{const nS=fromT($('eS').value);let pE=fromT($('eE').value);if(pE===0)pE=1440;const d=Math.max(SNAP,pE-pS);if(nS!==pS){let nE=Math.min(nS+d,END*60);if(nE<=nS)nE=Math.min(nS+SNAP,1440);const ee=$('eE');ee.value=String(Math.floor(nE/60)%24).padStart(2,'0')+':'+String(nE%60).padStart(2,'0');if(typeof tpSync==='function')tpSync(ee)}pS=nS})},0);
 const vals=()=>{let s=fromT($('eS').value),e=fromT($('eE').value);if(e===0)e=1440;s=Math.max(START*60,Math.min(s,END*60-SNAP));e=Math.max(s+SNAP,Math.min(e,END*60));const fr=cur==='_free';return{c:fr?null:cur,col:fr?ecol:undefined,eph:fr||undefined,t:$('eT').value.trim(),date:$('eD').value||o.od,s,e,rems:remsUI()||remsOf(o),rem:(remsUI()||remsOf(o))[0]||0,rep:rep?{...rep}:null,more:[...more],ex:[...exl],n:$('eN').value.trim(),links,loc:$('eL').value.trim()}};
 const keep=()=>{const v=vals();Object.assign(o,{t:v.t,od:v.date,s:v.s,e:v.e,rem:v.rem,rems:v.rems,rep:v.rep,n:v.n,loc:v.loc})};
 draw()}

/* glisser : créer, déplacer, étirer en haut et en bas */
const snapM=y=>YMAP?Math.round(YMAP.inv(y)/SNAP)*SNAP:Math.round(y/hp()*60/SNAP)*SNAP+START*60;
let drag=null,lastTap={};
$('cal').addEventListener('click',e=>{if(Date.now()-noClick<700)return;if(touchSel&&(st.view==='day'||st.view==='week')){const ev=e.target.closest('.ev');if(ev&&!ev.classList.contains('ghost')){const o=occ(ev.dataset.od).find(x=>x.id===ev.dataset.id);if(o){editEv(o,false);return}}}
 const sb=e.target.closest('.ds');if(sb){anchor=pd(sb.dataset.k);st.view='day';save();render();return}
 const wh=e.target.closest('.wdh');if(wh){anchor=pd(wh.dataset.k);st.view='day';save();render();return}
 const we=e.target.closest('.wev');if(we){const o=occ(we.dataset.k).find(x=>x.id===we.dataset.id);if(o)editEv(o,false);return}
 if(st.view==='year'){const yd0=e.target.closest('.yrd');if(yd0&&yd0.dataset.k){goDay(yd0.dataset.k);return}if(MOB()){const cm=e.target.closest('.yrm');if(cm){const m=+cm.querySelector('.yrh').dataset.m;anchor=new Date(anchor.getFullYear(),m,1);st.view='month';save();render();return}}const mh=e.target.closest('.yrh');if(mh){anchor=new Date(anchor.getFullYear(),+mh.dataset.m,1);st.view='month';save();render();return}return}
 if(st.view!=='month')return;const ev=MOB()?null:e.target.closest('.mve');if(ev){const o=occ(ev.dataset.k).find(x=>x.id===ev.dataset.id&&String(x.od||'')===ev.dataset.od)||occ(ev.dataset.k).find(x=>x.id===ev.dataset.id);if(o)editEv(o,false);return}
 const d=e.target.closest('.mvd');if(d){goDay(d.dataset.k)}});
/* téléphone : appui long sur un moment pour le soulever, puis glisser pour le déplacer ou tirer un bord pour l'étirer */
let LP=null,noClick=0;
function lpCancel(){if(LP){clearTimeout(LP.tm);LP=null}}
let CLIP=null;
function clipSet(o){const base=st.ev.find(x=>x.id===o.id);if(!base)return;const {id,date,rep,more,ex,...rest}=base;CLIP={...rest,s:o.s,e:o.e,len:o.e-o.s};clipBar();toast('Copié. Touche un créneau pour coller');try{navigator.vibrate&&navigator.vibrate(10)}catch(_){}}
function clipBar(){let b=$('clipBar');if(!CLIP){if(b)b.remove();document.body.classList.remove('clip-on');return}if(!b){b=document.createElement('div');b.id='clipBar';b.setAttribute('role','status');document.body.appendChild(b);b.onclick=e=>{if(e.target.closest('#clipX')){CLIP=null;clipBar()}}}
 document.body.classList.add('clip-on');b.innerHTML=`<span class="dot" style="background:${CLIP.c?bg(cat(CLIP.c)):(CLIP.col||'#ddd')}"></span><span class="cbt"><b>${esc(CLIP.t||(CLIP.c?cat(CLIP.c).name:'Moment'))}</b><small>${fd(CLIP.len)} · touche un créneau pour coller, autant de fois que tu veux</small></span><button class="btn" id="clipX">Terminer</button>`}
function clipPaste(k,m){if(!CLIP)return;let s0=Math.min(Math.max(START*60,m),END*60-SNAP),e0=Math.min(s0+CLIP.len,END*60);if(e0-s0<SNAP){toast('Pas assez de place ici');return}
 const ov=overlaps(k,s0,e0,null);if(ov){toast('Déjà pris par '+(ov[2].t||cat(ov[2].c).name)+' à cette heure');return}
 snap();const {len,...r}=CLIP;st.ev.push({...r,id:uid(),date:k,s:s0,e:e0,rep:null,more:[],ex:[],links:[...(r.links||[])]});save();cal();side();space();chime('bulle');const d=pd(k);toast('Collé '+DN[wd(d)]+' à '+fm(s0),'',true)}
addEventListener('keydown',e=>{if(e.key==='Escape'&&CLIP){CLIP=null;clipBar()}});
function liftMenu(o,el){dpClose();const m=document.createElement('div');m.className='dp liftm';document.body.appendChild(m);DP={el:m,inp:null,btn:el};
 m.innerHTML='<button data-a="edit">✏️ Modifier</button><button data-a="copy">📋 Copier</button><button data-a="dup">⧉ Dupliquer</button><button data-a="del" class="del">🗑 Supprimer</button>';
 const r=el.getBoundingClientRect();m.style.left=Math.max(8,Math.min(innerWidth-m.offsetWidth-8,r.left+r.width/2-m.offsetWidth/2))+'px';m.style.top=(r.top>70?r.top-m.offsetHeight-8:r.bottom+8)+'px';
 m.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;dpClose();const a=b.dataset.a;
  if(a==='edit')editEv(o,false);
  else if(a==='copy')clipSet(o);
  else if(a==='del'){removeOcc(o.id,o.od,true)}
  else if(a==='dup'){const len=o.e-o.s;let s0=o.e;if(s0+len>END*60||overlaps(o.od,s0,s0+len,null)){s0=o.s-len;if(s0<START*60||overlaps(o.od,s0,s0+len,null)){toast('Pas de place juste à côté pour la copie');return}}snap();const base=st.ev.find(x=>x.id===o.id);st.ev.push({...base,id:uid(),date:o.od,s:s0,e:s0+len,rep:null,ex:[]});save();cal();side();space();toast('Dupliqué à '+fm(s0)+', appuie longtemps dessus pour le déplacer','',true)}}}
document.addEventListener('touchmove',e=>{if(drag&&drag.lift)e.preventDefault()},{passive:false});
addEventListener('pointermove',e=>{if(LP&&Math.hypot(e.clientX-LP.x,e.clientY-LP.y)>9)lpCancel()},true);
addEventListener('pointerup',()=>lpCancel(),true);addEventListener('pointercancel',e=>{lpCancel();if(drag&&drag.lift&&e.pointerType==='touch'){/* le glisser continue via touch */}},true);
$('cal').addEventListener('pointerdown',e=>{if(st.view==='month'||st.view==='year')return;if(e.button>0)return;
 if(CLIP){const ev1=e.target.closest('.ev'),col1=e.target.closest('.col');if(col1&&!ev1){e.preventDefault();clipPaste(col1.dataset.k,snapM(e.clientY-col1.getBoundingClientRect().top));noClick=Date.now();return}}
 if(e.pointerType==='touch'&&tool==='sel'){const ev0=e.target.closest('.ev');if(ev0&&!ev0.classList.contains('ghost')&&(st.view==='day'||st.view==='week')){const col0=ev0.closest('.col'),x=e.clientX,y=e.clientY;lpCancel();
  LP={x,y,tm:setTimeout(()=>{LP=null;const o=occ(ev0.dataset.od).find(z=>z.id===ev0.dataset.id);if(!o||!col0)return;try{navigator.vibrate&&navigator.vibrate(12)}catch(_){}
   const r=ev0.getBoundingClientRect(),edge=Math.min(22,r.height/3),type=y-r.top<edge?'top':r.bottom-y<edge?'bot':'move',m=snapM(y-col0.getBoundingClientRect().top);
   ev0.classList.add('lift');document.body.classList.add('lifting');noClick=Date.now();drag={type,dup:false,o,el:ev0,start:m,s0:o.s,e0:o.e,k0:o.od,x0:x,y0:y,moved:false,lift:true}},380)}}}
 if(((e.pointerType==='touch'&&tool==='sel')||(tool==='pen'&&MOB()&&!penArmed))&&!e.target.closest('.dh,.trip,.night .hd'))return;
 const dh=e.target.closest('.dh');if(dh){anchor=pd(dh.dataset.k);if(st.view==='week'){st.view='day';save()}render();return}
 const tr=e.target.closest('.trip');if(tr&&tool!=='erase'){e.preventDefault();tripDlg(tr.dataset.id,tr.dataset.k,tr.dataset.od);return}
 const ev=e.target.closest('.ev'),col=e.target.closest('.col');if(!col)return;e.preventDefault();
 const m=snapM(e.clientY-col.getBoundingClientRect().top);
 if(tool==='erase'){const g=$('cal').querySelector('.cg'),gr=g.getBoundingClientRect();if(ev){snap();removeOccRaw(ev.dataset.id,ev.dataset.od);ev.classList.add('gone');drag={type:'rub',n:1}}else{const m=document.createElement('div');m.className='marq';g.appendChild(m);drag={type:'marq',x0:e.clientX,y0:e.clientY,m,g,gr}}return}
 if(ev){const o=occ(ev.dataset.od).find(x=>x.id===ev.dataset.id);const rz=e.target.closest('.rz');const dup=!rz&&(e.altKey||tool==='dup');drag={type:rz?(rz.classList.contains('t')?'top':'bot'):'move',dup,o,el:ev,start:m,s0:o.s,e0:o.e,k0:o.od,x0:e.clientX,y0:e.clientY,moved:false}}
 else if(tool==='sel'){const g=$('cal').querySelector('.cg');if(!e.shiftKey)clearSel(true);const mq=document.createElement('div');mq.className='marq sel';g.appendChild(mq);drag={type:'msel',x0:e.clientX,y0:e.clientY,m:mq,g}}
 else{const s=Math.min(Math.max(START*60,m),END*60-SNAP);drag={type:'new',k:col.dataset.k,s,e:s+60,start:s,col,moved:false}}});
addEventListener('pointermove',e=>{if(!drag)return;const H=hp();
 if(drag.type==='rub'){const el=document.elementsFromPoint(e.clientX,e.clientY).find(x=>x.classList&&x.classList.contains('ev')&&!x.classList.contains('gone'));if(el){removeOccRaw(el.dataset.id,el.dataset.od);el.classList.add('gone');drag.n++}return}
 if(drag.type==='msel'){const gr=drag.g.getBoundingClientRect(),x1=Math.min(drag.x0,e.clientX),y1=Math.min(drag.y0,e.clientY),x2=Math.max(drag.x0,e.clientX),y2=Math.max(drag.y0,e.clientY);Object.assign(drag.m.style,{left:x1-gr.left+'px',top:y1-gr.top+'px',width:x2-x1+'px',height:y2-y1+'px'});drag.g.querySelectorAll('.ev').forEach(el=>{const r=el.getBoundingClientRect(),hit=r.left<x2&&r.right>x1&&r.top<y2&&r.bottom>y1;el.classList.toggle('picked',hit||SEL.some(x=>x.id===el.dataset.id&&x.od===el.dataset.od))});return}
 if(drag.type==='marq'){const gr=drag.g.getBoundingClientRect(),x1=Math.min(drag.x0,e.clientX),y1=Math.min(drag.y0,e.clientY),x2=Math.max(drag.x0,e.clientX),y2=Math.max(drag.y0,e.clientY);
  Object.assign(drag.m.style,{left:x1-gr.left+'px',top:y1-gr.top+'px',width:x2-x1+'px',height:y2-y1+'px'});
  drag.g.querySelectorAll('.ev').forEach(el=>{const r=el.getBoundingClientRect();el.classList.toggle('picked',r.left<x2&&r.right>x1&&r.top<y2&&r.bottom>y1)});return}
 if(drag.type==='new'){const m=Math.max(START*60,Math.min(END*60,snapM(e.clientY-drag.col.getBoundingClientRect().top)));if(Math.abs(m-drag.start)>=SNAP)drag.moved=true;if(!drag.moved)return;
  drag.s=Math.min(drag.start,m);drag.e=Math.max(drag.start+SNAP,m);
  if(!drag.g){drag.g=evEl({id:'g',s:drag.s,e:drag.e,c:st.cur==='_free'?null:st.cur,t:'',n:''});drag.g.classList.add('ghost');drag.col.appendChild(drag.g)}
  drag.g.style.top=Ym(drag.s,H)+1+'px';drag.g.style.height=Math.max(10,Ym(drag.e,H)-Ym(drag.s,H)-3)+'px';drag.g.querySelector('span').textContent=fm(drag.s)+' à '+fm(drag.e);return}
 if(!drag.moved&&Math.abs(e.clientX-drag.x0)+Math.abs(e.clientY-drag.y0)<6)return;if(!drag.moved&&drag.dup){const c=drag.el.cloneNode(true);c.classList.add('ghost');c.style.opacity='.85';drag.el.parentElement.appendChild(c);drag.el=c}drag.moved=true;drag.el.classList.add('drag');
 const col=drag.el.parentElement,dm=snapM(e.clientY-col.getBoundingClientRect().top)-drag.start;
 if(drag.type==='bot'){drag.ns=drag.s0;drag.ne=Math.max(drag.s0+SNAP,Math.min(END*60,drag.e0+dm))}
 else if(drag.type==='top'){drag.ne=drag.e0;drag.ns=Math.min(drag.e0-SNAP,Math.max(START*60,drag.s0+dm))}
 else{const len=drag.e0-drag.s0;drag.ns=Math.max(START*60,Math.min(END*60-len,drag.s0+dm));drag.ne=drag.ns+len;
  const over=document.elementsFromPoint(e.clientX,e.clientY).find(x=>x.classList&&x.classList.contains('col'));if(over&&over!==col){over.appendChild(drag.el);drag.k=over.dataset.k}}
 Object.assign(drag.el.style,{top:Ym(drag.ns,H)+1+'px',height:Math.max(10,Ym(drag.ne,H)-Ym(drag.ns,H)-3)+'px',left:'3px',width:'calc(100% - 6px)'});
 drag.el.querySelector('span').textContent=fm(drag.ns)+' à '+fm(drag.ne)});
addEventListener('pointerup',()=>{if(!drag)return;const d=drag;drag=null;
 if(d.type==='rub'){save();setTimeout(()=>{cal();side();space()},180);toast(d.n>1?d.n+' moments effacés':'Effacé','',true);return}
 if(d.type==='msel'){d.m.remove();d.g.querySelectorAll('.ev.picked').forEach(el=>{if(!SEL.some(x=>x.id===el.dataset.id&&x.od===el.dataset.od))SEL.push({id:el.dataset.id,od:el.dataset.od})});selBar();return}
 if(d.type==='marq'){d.m.remove();const p=[...d.g.querySelectorAll('.ev.picked')];if(!p.length)return;snap();p.forEach(el=>{removeOccRaw(el.dataset.id,el.dataset.od);el.classList.add('gone')});save();setTimeout(()=>{cal();side();space()},220);toast(p.length+' moment'+(p.length>1?'s':'')+' effacé'+(p.length>1?'s':''),'',true);return}
 if(d.type==='new'){if(d.g)d.g.remove();const gap=freeGap(d.k,d.start,null);if(!gap){toast('Ce créneau est déjà pris');return}let ns=Math.max(gap[0],d.s),ne=Math.min(gap[1],d.moved?d.e:d.s+(st.ui.dur||60));if(ne-ns<SNAP){toast('Pas assez de place ici');return}snap();const fr=st.cur==='_free',nid=uid();st.ev.push({id:nid,date:d.k,s:ns,e:ne,c:fr?null:st.cur,t:'',n:'',links:[],rem:fr?0:(st.defRem||0),rep:null,ex:[],eph:fr||undefined});save();cal();side();space();if(MOB()){tool='sel';penArmed=true;pal();const ne_=st.ev.find(x=>x.id===nid);if(ne_){editEv({...ne_,od:ne_.date},false);setTimeout(()=>{const t=$('eT');if(t){t.focus({preventScroll:true});t.select()}},80)}}else if(fr){const ne_=st.ev.find(x=>x.id===nid);if(ne_)editEv({...ne_,od:ne_.date},false)}return}
 if(!d.moved&&d.dup){const len=d.o.e-d.o.s,s0=Math.min(d.o.e,END*60-len);if(overlaps(d.o.od,s0,s0+len,null)){toast('Pas de place juste après');return}snap();st.ev.push({...st.ev.find(x=>x.id===d.o.id),id:uid(),date:d.o.od,s:s0,e:s0+len,rep:null,ex:[]});save();cal();side();space();toast('Dupliqué juste après','',true);return}
 document.body.classList.remove('lifting');if(d.lift&&d.el)d.el.classList.remove('lift');if(d.lift&&!d.moved){noClick=Date.now();liftMenu(d.o,d.el);return}
 if(!d.moved){const now=Date.now();
  if(lastTap.id===d.o.id&&lastTap.od===d.o.od&&now-lastTap.t<380){clearTimeout(lastTap.tm);lastTap={};removeOcc(d.o.id,d.o.od,true);tool='erase';pal();header();toast('Effacé. Tu as la gomme en main','',true);return}
  lastTap={id:d.o.id,od:d.o.od,t:now,tm:setTimeout(()=>{lastTap={};editEv(d.o,false)},390)};return}
 const base=st.ev.find(x=>x.id===d.o.id),nk=d.k||d.k0;
 const nk0=d.k||d.k0;if(overlaps(nk0,d.ns,d.ne,d.dup?null:d.o.id)){d.el.remove&&d.dup&&d.el.remove();cal();side();toast('Ce créneau est déjà pris, rien n’a bougé');return}
 snap();
 if(d.dup){d.el.remove();st.ev.push({...base,id:uid(),date:nk,s:d.ns,e:d.ne,rep:null,ex:[]});save();cal();side();space();toast('Copie posée','',true);return}
 if(isRec(base)){base.ex=[...(base.ex||[]),d.k0];st.ev.push({...base,id:uid(),date:nk,s:d.ns,e:d.ne,rep:null,ex:[]});toast('Déplacé pour ce jour seulement','',true)}else{Object.assign(base,{date:nk,s:d.ns,e:d.ne});toast((d.type==='move'?'Déplacé à ':'Maintenant ')+fm(d.ns)+' à '+fm(d.ne),'',true)}
 save();cal();side();space()});
/* pas de créneaux en double */
function busyOn(k,ex){return occ(k).filter(o=>o.id!==ex).map(o=>[o.s,o.e,o])}
function freeGap(k,at,ex){const b=busyOn(k,ex);let lo=START*60,hi=END*60;for(const[a,c]of b){if(at>=a&&at<c)return null;if(c<=at)lo=Math.max(lo,c);if(a>at)hi=Math.min(hi,a)}return[lo,hi]}
function overlaps(k,s0,e0,ex){return busyOn(k,ex).find(([a,c])=>a<e0&&c>s0)}
function dedupe(){let n=0;const seen=new Map();
 st.ev=st.ev.filter(e=>{if(!isRec(e))return true;const key=[e.date,e.s,e.e,e.c,JSON.stringify(e.rep)].join('|');if(seen.has(key)){n++;return false}seen.set(key,1);return true});
 const singles=st.ev.filter(e=>!isRec(e)).sort((a,b)=>a.date.localeCompare(b.date)||a.s-b.s);
 for(const e of singles){if(!st.ev.includes(e))continue;
  const recHit=st.ev.find(r=>isRec(r)&&r.c===e.c&&occurs(r,e.date)&&r.s<e.e&&r.e>e.s);if(recHit&&recHit.s<=e.s&&recHit.e>=e.e){st.ev=st.ev.filter(x=>x!==e);n++;continue}
  const touch=st.ev.find(r=>r!==e&&isRec(r)&&r.c===e.c&&occurs(r,e.date)&&(r.s===e.e||r.e===e.s));if(touch&&!e.t&&!e.n&&!(e.links||[]).length&&e.e-e.s<=Math.max(60,st.ui?.dur||60)){st.ev=st.ev.filter(x=>x!==e);n++;continue}
  for(const o of singles){if(o===e||!st.ev.includes(o)||o.date!==e.date||o.c!==e.c)continue;if(o.s<e.e&&o.e>e.s||o.s===e.e||o.e===e.s){if(o.s<e.e&&o.e>e.s){e.s=Math.min(e.s,o.s);e.e=Math.max(e.e,o.e);st.ev=st.ev.filter(x=>x!==o);n++}}}}
 return n}
function tripDlg(id,k,od){const b=st.ev.find(x=>x.id===id);if(!b)return;const o=occ(od).find(x=>x.id===id)||b,c=cat(b.c);let m=k==='a'?(b.ta??(+st.travel||0)):(b.tr??(+st.travel||0));
 const txt=()=>k==='a'?`Pars à <b>${fm(Math.max(0,o.s-m))}</b> pour arriver à ${fm(o.s)} à ${esc(o.t||c.name)}.`:`Tu repars à ${fm(o.e)}, tu es rentrée vers <b>${fm(Math.min(1440,o.e+m))}</b>.`;
 sheet(`<h3>${k==='a'?'Trajet aller':'Trajet retour'}</h3><p id="tTx" style="font-size:17px;margin-bottom:14px">${txt()}</p>
 <div class="f"><label>Durée</label><div class="themes" id="tDu">${[0,10,15,20,30,45,60,90].map(v=>`<button data-v="${v}" class="${m===v?'on':''}">${v?fd(v):'Aucun'}</button>`).join('')}</div></div>
 <div class="f"><label for="tMin">Ou en minutes</label><input type="text" inputmode="numeric" id="tMin" value="${m}"></div>
 <p class="hint">S’applique à ce moment${isRec(b)?' et à ses répétitions':''}.</p>
 <div class="acts"><button class="btn l" id="tAll">Pour tous mes trajets</button><button class="btn pri" id="tOk">OK</button></div>`,sh=>{
  const set=v=>{m=Math.max(0,Math.min(240,v|0));sh.querySelector('#tTx').innerHTML=txt();sh.querySelector('#tMin').value=m;sh.querySelectorAll('#tDu button').forEach(x=>x.classList.toggle('on',+x.dataset.v===m))};
  sh.querySelector('#tDu').onclick=e=>{const x=e.target.closest('[data-v]');if(x)set(+x.dataset.v)};
  sh.querySelector('#tMin').oninput=e=>set(parseInt(e.target.value)||0);
  sh.querySelector('#tOk').onclick=()=>{snap();if(k==='a')b.ta=m;else b.tr=m;save();close();cal();side();toast(m?'Trajet de '+fd(m):'Trajet retiré','',true)};
  sh.querySelector('#tAll').onclick=()=>{snap();st.travel=m;st.ev.forEach(x=>{delete x.ta;delete x.tr});save();close();cal();side();toast('Tous tes trajets font '+(m?fd(m):'0 min'),'',true)}})}
function widget(on){st.ui.widget=on;save();document.body.classList.toggle('widget',on);if(on)wDraw();
 if(desk&&desk.window){desk.window.setOptions(winOpts()).catch(()=>{toast('L’app Mac doit autoriser l’overlay')})}}
function winOpts(){return st.ui.widget?{frame:false,alwaysOnTop:true,width:360,height:460,minWidth:300,minHeight:260,dragHeight:0}:{titleBarStyle:'hiddenInset',dragHeight:44,width:1280,height:860,minWidth:420,minHeight:600}}
function wDraw(){if(!document.body.classList.contains('widget'))return;const left=st.posts.filter(p=>!p.done&&p.txt).length,n=new Date(),f=freeMin(dkey(n),n.getHours()*60+n.getMinutes());
 $('wBody').innerHTML=`<div class="next">${$('nextC').innerHTML}</div><div class="wt"><span>${left?left+' tâche'+(left>1?'s':'')+' à faire':'Tout est fait'}</span><span class="sp"></span><span>${fd(Math.max(0,f))} libres</span></div>`}
$('wOpen').onclick=()=>widget(false);
function clearSel(quiet){SEL=[];document.querySelectorAll('.ev.picked').forEach(x=>x.classList.remove('picked'));selBar()}
function selBar(){let b=$('selbar');if(!b){b=document.createElement('div');b.id='selbar';b.className='selbar';document.body.appendChild(b)}
 if(!SEL.length){b.classList.remove('show');return}
 b.innerHTML=`<b>${SEL.length} sélectionné${SEL.length>1?'s':''}</b><div class="sbc">${st.cats.map(c=>`<button data-c="${c.id}" style="background:${bg(c)}" title="${esc(c.name)}" aria-label="${esc(c.name)}"></button>`).join('')}</div><button class="btn danger" id="sbDel">Supprimer</button><button class="tb" id="sbX" aria-label="Désélectionner"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;b.classList.add('show');
 $('sbDel').onclick=()=>selDel();$('sbX').onclick=()=>clearSel();
 b.querySelector('.sbc').onclick=e=>{const x=e.target.closest('[data-c]');if(!x)return;snap();SEL.forEach(({id,od})=>{const ev=st.ev.find(y=>y.id===id);if(!ev)return;if(isRec(ev)){ev.ex=[...(ev.ex||[]),od];st.ev.push({...ev,id:uid(),date:od,rep:null,more:[],ex:[],c:x.dataset.c})}else ev.c=x.dataset.c});SEL=[];save();cal();side();space();selBar();toast('Couleur changée','',true)}}
function selDel(){if(!SEL.length)return;snap();const n=SEL.length;SEL.forEach(({id,od})=>removeOccRaw(id,od));SEL=[];save();cal();side();space();selBar();toast(n+' moment'+(n>1?'s':'')+' supprimé'+(n>1?'s':''),'',true)}
function wipeAsk(){const ks=days().map(dkey);let n=0;ks.forEach(k=>n+=occ(k).length);if(!n){toast('Rien à vider ici');return}const day=st.view==='day';
 sheet(`<div class="wipe"><div class="wico"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg></div>
 <h3>${day?'Vider ce jour ?':'Vider cette semaine ?'}</h3><p class="hint">${n} moment${n>1?'s':''} ${n>1?'vont':'va'} partir, ${esc($('wk').textContent.replace(/S\d+$/,''))}. Les moments qui se répètent restent en place les autres jours.</p>
 <div class="acts"><button class="btn pri" id="wNo">Garder</button><button class="btn danger" id="wYes">Vider</button></div></div>`,sh=>{sh.querySelector('#wNo').onclick=close;sh.querySelector('#wYes').onclick=()=>{close();wipe()}})}
function wipe(){const ks=days().map(dkey);let n=0;ks.forEach(k=>n+=occ(k).length);if(!n){toast('Rien à vider ici');return}
 snap();st.ev=st.ev.filter(e=>isRec(e)||!ks.includes(e.date));st.ev.forEach(e=>{if(isRec(e))ks.forEach(k=>{if(occurs(e,k))e.ex=[...(e.ex||[]),k]})});
 save();cal();side();space();toast((st.view==='day'?'Journée vidée':'Semaine vidée')+', '+n+' moment'+(n>1?'s':''),'',true)}
function removeOccRaw(id,od){const b=st.ev.find(x=>x.id===id);if(!b)return;if(isRec(b))b.ex=[...(b.ex||[]),od];else st.ev=st.ev.filter(x=>x.id!==id)}
function removeOcc(id,od,quiet){const b=st.ev.find(x=>x.id===id);if(!b)return;snap();if(!quiet&&tool==='erase')toast('Effacé','',true);if(isRec(b))b.ex=[...(b.ex||[]),od];else st.ev=st.ev.filter(x=>x.id!==id);save();cal();side();space()}

/* navigation */
function go(n){dir=n;anchor=st.view==='year'?new Date(anchor.getFullYear()+n,0,1):st.view==='month'?new Date(anchor.getFullYear(),anchor.getMonth()+n,1):addD(anchor,n*(st.view==='day'?1:7));render()}
$('prev').onclick=()=>go(-1);$('next').onclick=()=>go(1);
$('fit').onclick=()=>{if(MOB()){if(st.view==='week')st.ui.wkList=st.ui.wkList!==true;else st.ui.tight=st.ui.tight===false;save();fitH();cal();return}st.fit=st.fit===false;save();fitH();cal()};
$('todayB').onclick=()=>{anchor=new Date();render()};
$('jump').onchange=e=>{if(e.target.value){anchor=pd(e.target.value);render()}};
$('view').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;st.view=b.dataset.v;save();render()};
$('tabs').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;document.body.dataset.tab=b.dataset.t;[...$('tabs').children].forEach(x=>x.classList.toggle('on',x===b));scrollTo({top:0,behavior:'smooth'});if(b.dataset.t==='space'&&st.onboarded&&!st.tutSpace)setTimeout(()=>{if(document.body.dataset.tab==='space'&&!st.tutSpace)spaceTour()},450)};
/* clic droit sur un moment, ses outils à portée de main */
$('cal').addEventListener('contextmenu',e=>{const el=e.target.closest('.ev,.mve');if(!el||el.classList.contains('ghost'))return;e.preventDefault();
 const k=el.dataset.od||el.dataset.k,o=occ(k).find(x=>x.id===el.dataset.id);if(!o)return;const base=st.ev.find(x=>x.id===o.id),pl=placeOf(o),rec=isRec(base);
 dpClose();const m=document.createElement('div');m.className='dp sp cmenu';m.setAttribute('role','menu');document.body.appendChild(m);DP={el:m,inp:null,btn:null};
 m.innerHTML=`<div class="cmh"><span class="dot" style="background:${bg(cat(o.c))}"></span><b>${esc(o.t||cat(o.c).name)}</b><small>${fm(o.s)} à ${fm(o.e)}</small></div>
  <button class="spo" data-x="edit">${I.pen||''}Modifier</button>
  <button class="spo" data-x="copy">📋 Copier, puis coller où je veux</button>
  <button class="spo" data-x="dup">Dupliquer juste après</button>
  <button class="spo" data-x="tom">Copier au lendemain</button>
  ${pl?`<a class="spo" data-x="go" href="${esc(mapUrl(pl))}" target="_blank" rel="noopener">${icPin} Itinéraire</a><a class="spo" data-x="gm" href="${esc(gmapUrl(pl))}" target="_blank" rel="noopener">🗺️ Google Maps</a>`:''}
  <div class="cmc">${st.cats.map(c=>`<button data-cc="${c.id}" class="${c.id===o.c?'on':''}" style="background:${bg(c)}" title="${esc(c.name)}" aria-label="Passer en ${esc(c.name)}"></button>`).join('')}</div>
  <button class="spo del" data-x="del">Supprimer${rec?' ce jour':''}</button>`;
 m.onclick=ev=>{const cc=ev.target.closest('[data-cc]'),x=ev.target.closest('[data-x]');
  if(cc){snap();base.c=cc.dataset.cc;save();dpClose();cal();side();toast('Couleur changée','',true);return}
  if(!x)return;const a=x.dataset.x;if(a==='go'||a==='gm'){dpClose();return}dpClose();
  if(a==='copy')return clipSet(o);
  if(a==='edit')editEv(o,false);
  else if(a==='dup'||a==='tom'){snap();const d=o.e-o.s;let s0=a==='dup'?o.e:o.s,date=a==='dup'?k:dkey(addD(pd(k),1));if(a==='dup'&&s0+d>END*60)s0=Math.max(START*60,END*60-d);
   st.ev.push({...base,id:uid(),date,s:s0,e:s0+d,rep:null,more:[],ex:[]});save();cal();side();toast(a==='dup'?'Copié juste après':'Copié au lendemain','',true)}
  else if(a==='del'){snap();removeOccRaw(o.id,k);save();cal();side();space();toast('Moment supprimé','',true)}};
 const w=m.offsetWidth,h=m.offsetHeight;m.style.left=Math.min(e.clientX,innerWidth-w-8)+'px';m.style.top=Math.max(8,Math.min(e.clientY,innerHeight-h-8))+'px'});
$('pal').addEventListener('contextmenu',e=>{const b=e.target.closest('[data-c]');if(!b)return;e.preventDefault();catsDlg(b.dataset.c)});
$('pal').addEventListener('dblclick',e=>{const b=e.target.closest('[data-c]');if(b)catsDlg(b.dataset.c)});
$('pal').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.t==='pen'&&!st.cats.length){tool='pen';pal();return catsDlg()}if(b.dataset.c&&b.dataset.c!=='_free'&&st.cur===b.dataset.c&&tool==='pen'&&penArmed)return catsDlg(b.dataset.c);if(b.dataset.c){st.cur=b.dataset.c;tool='pen';penArmed=true}else if(['sel','pen','dup','erase'].includes(b.dataset.t)){if(b.dataset.t==='pen')penArmed=true;tool=b.dataset.t;if(tool!=='sel')clearSel()}else if(b.dataset.t==='more'){dpClose();const m=document.createElement('div');m.className='dp sp cmenu';document.body.appendChild(m);DP={el:m,inp:null,btn:b};m.innerHTML=`<button class="spo del" data-w>${st.view==='day'?'Vider ce jour…':'Vider cette semaine…'}</button>`;m.onclick=()=>{dpClose();wipeAsk()};const r=b.getBoundingClientRect();m.style.left=Math.min(r.left,innerWidth-m.offsetWidth-8)+'px';m.style.top=(r.bottom+6)+'px';return}else return catsDlg();save();pal();header()};
addEventListener('keydown',e=>{const k=e.key.toLowerCase(),inF=e.target.closest('input,textarea,[contenteditable]');if((e.metaKey||e.ctrlKey)&&!inF&&((k==='z'&&e.shiftKey)||(k==='y'&&e.ctrlKey&&!e.metaKey))){e.preventDefault();redo();return}
 if((e.metaKey||e.ctrlKey)&&!inF&&k===','){e.preventDefault();profile();return}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'&&!e.shiftKey&&!(e.target.closest('input,textarea,[contenteditable]')&&!(e.target.id==='qa'&&!e.target.value))){e.preventDefault();undo();return}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('qa').focus();return}
 if($('dlg').classList.contains('open')){if(e.key==='Escape')close();return}if(e.target.closest('input,textarea,[contenteditable]'))return;
 if((e.key==='Delete'||e.key==='Backspace')&&SEL.length){e.preventDefault();selDel();return}
 if(e.key==='Escape'&&SEL.length){clearSel();return}
 {const t={v:'sel',p:'pen',d:'dup',e:'erase'}[e.key.toLowerCase()];if(t&&!e.metaKey&&!e.ctrlKey){tool=t;if(t!=='sel')clearSel();pal();header();return}}
 if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)});
/* glisser horizontalement sur téléphone pour changer de jour */
let sx=null;$('cal').addEventListener('touchstart',e=>{if(!e.target.closest('.ev'))sx=e.touches[0].clientX},{passive:true});
$('cal').addEventListener('touchend',e=>{if(sx==null||drag)return;const dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>80&&st.view==='day')go(dx<0?1:-1)});

/* tâches */
$('posts').addEventListener('click',e=>{
 if(e.target.closest('#addP0')){st.posts.unshift({id:uid(),txt:'',col:POSTC[st.posts.length%POSTC.length],done:false,due:'',time:''});save();side();const t=$('posts').querySelector('.txt');t&&t.focus();return}
 const p=e.target.closest('.post');if(!p)return;const it=st.posts.find(x=>x.id===p.dataset.p);const a=e.target.closest('[data-a]')?.dataset.a;
 if(a==='done'){it.done=!it.done;it.doneAt=it.done?dkey(new Date()):'';save();side();cal();if(it.done){chime('bulle');toast('Bravo, une de moins')}}
 if(a==='more')sheet(`<h3>Cette tâche</h3><div class="two"><div class="f"><label for="pD">Pour quand</label><input type="date" id="pD" value="${it.due||''}"></div><div class="f"><label for="pT">Me le rappeler à</label><input type="time" id="pT" value="${it.time||''}"></div></div><div class="f"><label>Couleur</label><div class="cpick" id="pc">${POSTC.map(c=>`<button data-c="${c}" class="${c===it.col?'on':''}" aria-label="Couleur"><span class="dot" style="background:${c}"></span></button>`).join('')}</div></div><div class="acts"><button class="btn danger l" id="pDel">Supprimer</button><button class="btn pri" id="pOk">OK</button></div>`,sh=>{
  sh.querySelector('#pc').onclick=ev=>{const b=ev.target.closest('[data-c]');if(!b)return;it.col=b.dataset.c;sh.querySelectorAll('#pc button').forEach(x=>x.classList.toggle('on',x===b))};
  sh.querySelector('#pOk').onclick=()=>{it.due=$('pD').value;it.time=it.due?$('pT').value:'';save();close();side();cal()};
  sh.querySelector('#pDel').onclick=()=>{snap();toast('Tâche supprimée','',true);st.posts=st.posts.filter(x=>x!==it);save();close();side();cal()}})});
$('posts').addEventListener('focusout',e=>{const t=e.target.closest('.txt');if(!t)return;if(postsPending)setTimeout(()=>{if(!(document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#posts .txt')))side()},0);const it=st.posts.find(x=>x.id===t.closest('.post').dataset.p);if(!it)return;const v=(t.innerText||t.textContent).replace(/\n{3,}/g,'\n\n').trim();if(!v&&!it.due){st.posts=st.posts.filter(x=>x!==it);save();side();return}if(v!==it.txt){it.txt=v;save()}});
$('posts').addEventListener('keydown',e=>{if((e.key==='Enter'||e.keyCode===13)&&e.target.closest('.txt')){e.stopPropagation();if(e.isComposing||e.keyCode===229||MOB())return;e.preventDefault();try{document.execCommand('insertLineBreak')||document.execCommand('insertText',false,'\n')}catch(_){}}});

/* photos */
/* recadrage carré de la photo de profil, comme sur les réseaux */
function cropSquare(file){return new Promise((res,rej)=>{const r=typeof file==='string'?{result:file}:new FileReader();r.onerror=rej;const go=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{
 const ov=document.createElement('div');ov.className='crop';ov.innerHTML=`<div class="crbox"><h3>Recadre ta photo</h3><p>Glisse pour placer et centrer, pince ou utilise le curseur pour agrandir ou réduire.</p><div class="crf"><img alt=""><i></i></div><input type="range" min="0.6" max="4" step="0.01" value="1" aria-label="Zoom"><div class="cra"><button class="btn" data-x="no">Annuler</button><button class="btn pri" data-x="ok">Valider</button></div></div>`;
 document.body.appendChild(ov);const fr=ov.querySelector('.crf'),pic=ov.querySelector('img'),rg=ov.querySelector('input');pic.src=r.result;
 const F=()=>fr.clientWidth,base=()=>F()/Math.min(im.width,im.height);let z=1,x=0,y=0;
 const clamp=()=>{const sc=base()*z,w=im.width*sc,h=im.height*sc,f=F();x=w>=f?Math.min(0,Math.max(f-w,x)):Math.min(f-w,Math.max(0,x));y=h>=f?Math.min(0,Math.max(f-h,y)):Math.min(f-h,Math.max(0,y))};
 const draw=()=>{clamp();const sc=base()*z;pic.style.width=im.width*sc+'px';pic.style.height=im.height*sc+'px';pic.style.transform=`translate(${x}px,${y}px)`};
 const zoomTo=(nz,cx,cy)=>{const f=F();cx=cx??f/2;cy=cy??f/2;const o=base()*z,n=base()*nz;x=cx-(cx-x)*n/o;y=cy-(cy-y)*n/o;z=nz;rg.value=z;draw()};
 requestAnimationFrame(()=>{const sc=base();x=(F()-im.width*sc)/2;y=(F()-im.height*sc)/2;draw()});
 const P=new Map();let d0=0,z0=1;
 fr.addEventListener('pointerdown',e=>{fr.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===2){const[a,b]=[...P.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1]);z0=z}});
 fr.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const p=P.get(e.pointerId);if(P.size===1){x+=e.clientX-p[0];y+=e.clientY-p[1];P.set(e.pointerId,[e.clientX,e.clientY]);draw()}else{P.set(e.pointerId,[e.clientX,e.clientY]);const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),rc=fr.getBoundingClientRect();zoomTo(Math.min(4,Math.max(.6,z0*d/d0)),(a[0]+b[0])/2-rc.left,(a[1]+b[1])/2-rc.top)}});
 const up=e=>P.delete(e.pointerId);fr.addEventListener('pointerup',up);fr.addEventListener('pointercancel',up);
 fr.addEventListener('wheel',e=>{e.preventDefault();const rc=fr.getBoundingClientRect();zoomTo(Math.min(4,Math.max(.6,z*(e.deltaY<0?1.08:1/1.08))),e.clientX-rc.left,e.clientY-rc.top)},{passive:false});
 rg.oninput=()=>zoomTo(+rg.value);
 ov.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;if(b.dataset.x==='ok'){const sc=base()*z,c=document.createElement('canvas');c.width=c.height=320;const cx=c.getContext('2d');cx.fillStyle='#f4eef0';cx.fillRect(0,0,320,320);cx.drawImage(im,-x/sc,-y/sc,F()/sc,F()/sc,0,0,320,320);ov.remove();res(c.toDataURL('image/jpeg',.86))}else{ov.remove();res(null)}}};im.src=r.result};if(typeof file==='string')go();else{r.onload=go;r.readAsDataURL(file)}})}
function shrink(file,max){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.8))};im.onerror=rej;im.src=r.result};r.onerror=rej;r.readAsDataURL(file)})}
$('fileAv').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const cr=await cropSquare(f);e.target.value='';if(!cr)return;st.avatar=cr;save();header();if(window.onbRedraw)onbRedraw();else if($('dlg').classList.contains('open'))profile()}catch(x){toast('Image illisible')}e.target.value=''};
$('photos').addEventListener('click',e=>{if(e.target.closest('#addPh'))return $('filePh').click();const f=e.target.closest('figure');if(!f)return;const p=st.photos.find(x=>x.id===f.dataset.ph);
 sheet(`<div class="lb"><img alt="" src="${p.src}"></div><div class="acts"><button class="btn danger l" id="phDel">Supprimer</button><button class="btn pri" id="phOk">Fermer</button></div>`,sh=>{sh.querySelector('#phOk').onclick=close;sh.querySelector('#phDel').onclick=()=>{st.photos=st.photos.filter(x=>x!==p);save();close();space()}})});
$('filePh').onchange=async e=>{for(const f of [...e.target.files].slice(0,6)){if(st.photos.length>=12){toast('12 photos au maximum');break}try{st.photos.push({id:uid(),src:await shrink(f,560)})}catch(x){}}save();space();e.target.value=''};

/* saisie rapide */
const strip=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const QKW=['demain','aujourdhui','lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche','prochain','prochaine','semaine','matin','soir','apres-demain','janvier','fevrier','avril','juillet','septembre','octobre','novembre','decembre','weekend','chaque','jusqu'];
function lev(a,b){if(Math.abs(a.length-b.length)>2)return 9;const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[b.length]}
function qTypo(x){return x.split(/(\s+)/).map(w=>{if(/['’\d]/.test(w))return w;const k=strip(w).replace(/[^a-z-]/g,'');if(k.length<4||QKW.includes(k))return w;let best=null,bd=9;for(const q of QKW){const dd=lev(k,q);if(dd<bd){bd=dd;best=q}}if(best&&(k.startsWith(best)||best.startsWith(k.slice(0,-1)))&&Math.abs(k.length-best.length)<=2&&k[0]===best[0]&&k.slice(0,best.length-1)===best.slice(0,-1)&&k.length>best.length)return w;return bd>0&&bd<=(k.length>=7?2:1)&&k[0]===best[0]&&!/^(mardis|lundis|jeudis|samedis|vendredis|dimanches|mercredis|mars|mai|juin|aout|lundis)$/.test(k)?best:w}).join('')}
function normQ(x){x=qTypo(String(x||''));return String(x||'').replace(/[\u2010-\u2015\u2212]/g,'-').replace(/[\u2018\u2019\u2032]/g,"'").replace(/\u00a0/g,' ')
 .replace(/(\d{1,2})\s*heures?\b/gi,'$1h').replace(/(\d{1,2})\s*h\s*et\s*quart\b/gi,'$1h15').replace(/(\d{1,2})\s*h\s*et\s*demie?\b/gi,'$1h30').replace(/(\d{1,2})\s*h\s*moins\s*le\s*quart\b/gi,(m,h)=>((+h+23)%24)+'h45').replace(/\bmidi\s*et\s*demie?\b/gi,'12h30').replace(/\bminuit\s*et\s*demie?\b/gi,'0h30')
 .replace(/\b(\d{1,2})h(\d{0,2})\s*du\s*soir\b/gi,(m,h,mm)=>(+h<12?+h+12:+h)+'h'+mm).replace(/\b(\d{1,2})h(\d{0,2})\s*de\s*l'?\s*apr[eè]s[- ]?midi\b/gi,(m,h,mm)=>(+h<12?+h+12:+h)+'h'+mm).replace(/\b(\d{1,2})h(\d{0,2})\s*du\s*matin\b/gi,'$1h$2')
 .replace(/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/g,'$3/$2/$1').replace(/\b(\d{1,2})-(\d{1,2})-(\d{4})\b/g,'$1/$2/$3').replace(/\bvers\s+(?=\d)/gi,'').replace(/(?:\bentre\s+)?\b(\d{1,2}h(?:[0-5]\d)?)\s+et\s+(\d{1,2}h(?:[0-5]\d)?)(?!\s*\d)/gi,'$1-$2').replace(/\b(\d{1,2})\.([0-5]\d)\b(?![.\/]\d)/g,(m,h,mm)=>+mm>12&&+h<24?h+'h'+mm:m).replace(/\bentre\s+(\d{1,2}h\d{0,2})\s+et\s+(\d{1,2}h\d{0,2})/gi,'$1-$2')
 .replace(/(\d{1,2})\s*(am|pm)\b/gi,(m,h,a)=>((+h%12)+(a.toLowerCase()==='pm'?12:0))+'h')
 .replace(/(\d{1,2})\s+h(?=[\s\d-]|$)/gi,'$1h').replace(/(\d{1,2}h)(\d{1,2}h)/gi,'$1-$2').replace(/(\d{1,2})\s*h\s*([0-5]\d)\b(?![\/.\d])/gi,'$1h$2')
 .replace(/(\d{1,2}h\d{0,2})\s*(?:\/|-|–)\s*(\d{1,2})/gi,'$1-$2').replace(/(\d{1,2}h\d{0,2})(?=\d{1,2}h)/gi,'$1-')
 .replace(/jusqu\s*'?\s*(?:a|à)(?!u)/gi,'à').replace(/apr[eè]s[- ]?midi/gi,'aprem').replace(/(^|\s)midi(?=\s|$)/gi,'$112h').replace(/(^|\s)minuit(?=\s|$)/gi,'$10h').replace(/\s+/g,' ')}
function parseQuick(txt){txt=normQ(txt);let t=' '+strip(txt)+' ';const now=new Date();let date=null,s=null,e=null,rep=null,c=null;
 const cut=re=>{const m=t.match(re);if(m)t=t.replace(m[0],' ');return m};
 /* dates en avance */
 const MO=['janv','fevr','mars','avr','mai','juin','juil','aout','sept','oct','nov','dec'],NW={un:1,une:1,deux:2,trois:3,quatre:4,cinq:5,six:6,sept:7,huit:8,neuf:9,dix:10,quinze:15},num=x=>NW[x]!=null?NW[x]:+x;
 const fut=d=>{if(d<addD(now,-1))d.setFullYear(d.getFullYear()+1);return d},dom=n=>{let d=new Date(now.getFullYear(),now.getMonth(),n);if(d<addD(now,-1))d=new Date(now.getFullYear(),now.getMonth()+1,n);return d};
 let badD='',rel=null,tod=null,more=[],until=null,count=0;

 const span=(a,b)=>{const out=[];for(let x=addD(a,1);x<=b&&out.length<60;x=addD(x,1))out.push(dkey(x));return out};
 let m=cut(/\sdu\s(\d{1,2})(?:er)?(?:\s*(janv|fevr|mars|avr|mai|juin|juil|aout|sept|oct|nov|dec)[a-z]*\.?)?\s(?:au|a|à)\s(\d{1,2})(?:er)?\s*(janv|fevr|mars|avr|mai|juin|juil|aout|sept|oct|nov|dec)?[a-z]*\.?\s/);
 if(m){const m2=m[4]?MO.indexOf(m[4]):m[2]?MO.indexOf(m[2]):now.getMonth(),m1=m[2]?MO.indexOf(m[2]):m2;let a=fut(new Date(now.getFullYear(),m1,+m[1]));let b2=new Date(a.getFullYear(),m2,+m[3]);if(b2<a)b2.setFullYear(b2.getFullYear()+1);date=a;more=span(a,b2)}
 if(!date){m=cut(/\sdu\s(\d{1,2})\/(\d{1,2})\s(?:au|a|à)\s(\d{1,2})\/(\d{1,2})\s/);if(m){const a=fut(new Date(now.getFullYear(),+m[2]-1,+m[1]));let b2=new Date(a.getFullYear(),+m[4]-1,+m[3]);if(b2<a)b2.setFullYear(b2.getFullYear()+1);date=a;more=span(a,b2)}}
 if(!date){m=cut(/\s(?:du\s|de\s)(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)(\sprochain)?\s(?:au|a|à)\s(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\s/);if(m){const i=DN.indexOf(m[1]),j=DN.indexOf(m[3]);let n=(i-wd(now)+7)%7;if(m[2])n=7-wd(now)+i;const a=addD(now,n),b2=addD(a,(j-i+7)%7);date=a;more=span(a,b2)}}
 m=cut(/\s(?:jusqu'?\s?(?:au|a|à)|jusqu)\s(?:le\s)?(\d{1,2})(?:er)?(?:\s*(janv|fevr|mars|avr|mai|juin|juil|aout|sept|oct|nov|dec)[a-z]*\.?|\/(\d{1,2}))(?:[\/\s](\d{2,4}))?\s/);if(m){const mi=m[2]?MO.indexOf(m[2]):+m[3]-1;let y=m[4]?+m[4]:now.getFullYear();if(y<100)y+=2000;until=new Date(y,mi,+m[1]);if(!m[4])fut(until)}
 m=cut(/\s(\d+|deux|trois|quatre|cinq|six|dix)\sfois\s/);if(m)count=num(m[1]);
 let pdur=null;m=cut(/\spendant\s(\d+|une?|deux|trois|quatre|cinq|six|sept|huit|dix|quinze)\s(jours?|semaines?|mois)\s/);if(m)pdur=[num(m[1]),m[2][0]];
 m=cut(/\s(?:a\spartir\sd[eu']?|des)\s/);
 m=cut(/\sdans\s(\d+|une?|deux|trois|quatre|cinq|six|dix|quinze)\s*(h|heures?|min|minutes?)\s/);if(m){const n=num(m[1]),mins=/^h/.test(m[2])?n*60:n;const d=new Date(now.getTime()+mins*60000);date=d;rel=Math.ceil((d.getHours()*60+d.getMinutes())/SNAP)*SNAP}
 if(!date){m=cut(/\s(?:(?:lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\s)?(?:le\s)?(\d{1,2})[\/.](\d{1,2})(?:[\/.](\d{2,4}))?\s/);if(m){let y=m[3]?+m[3]:now.getFullYear();if(y<100)y+=2000;const dd=new Date(y,+m[2]-1,+m[1]);if(dd.getMonth()!==+m[2]-1||+m[1]<1){badD=m[0].trim()}else{date=dd;if(!m[3])fut(date)}}}
 if(!date){m=cut(/\s(?:(?:lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\s)?(?:le\s)?(\d{1,2})(?:er)?\s*(janv|fevr|mars|avr|mai|juin|juil|aout|sept|oct|nov|dec)[a-z]*\.?(?:\s(\d{4}))?\s/);if(m){const mi=MO.indexOf(m[2]);date=new Date(m[3]?+m[3]:now.getFullYear(),mi,+m[1]);if(!m[3])fut(date)}}
 if(!date){m=cut(/\sdans\s(\d+|une?|deux|trois|quatre|cinq|six|sept|huit|dix|quinze)\s(jours?|semaines?|mois)\s/);if(m){const n=num(m[1]);date=/^j/.test(m[2])?addD(now,n):/^s/.test(m[2])?addD(now,7*n):new Date(now.getFullYear(),now.getMonth()+n,now.getDate())}}
 if(!date){m=cut(/\s(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\s(\d{1,2})(?:er)?\s/);if(m)date=dom(+m[2])}
 if(!date){m=cut(/\s(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)?\s*(?:de\s)?(?:la\s)?semaine\sprochaine\s/);if(m){const mon=addD(now,7-((wd(now)+7)%7));const i=m[1]?DN.indexOf(m[1]):0;date=addD(mon,i)}}
 if(!date){m=cut(/\s(?:(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\s)?en\s(8|huit|15|quinze)\s/);if(m){const i=m[1]?DN.indexOf(m[1]):wd(now);const n=(i-wd(now)+7)%7;date=addD(now,n+(/8|huit/.test(m[2])?7:14))}}
 if(!date){m=cut(/\s(?:ce\s|le\s)?week[- ]?end(\sprochain)?\s/);if(m){let n=(5-wd(now)+7)%7;if(m[1]&&n<7)n+=7;date=addD(now,n)}}
 if(!date){m=cut(/\s(?:en\s)?fin\sde\s(?:la\s)?semaine\s/);if(m)date=addD(now,Math.max(0,4-wd(now)))}
 if(!date){m=cut(/\s(?:a\s|le\s|en\s)?(debut|mi|fin)[- ](janv|fevr|mars|avr|mai|juin|juil|aout|sept|oct|nov|dec)[a-z]*\.?\s/);if(m){const mi=MO.indexOf(m[2]);date=fut(new Date(now.getFullYear(),mi,m[1]==='debut'?1:m[1]==='mi'?15:new Date(now.getFullYear(),mi+1,0).getDate()))}}
 if(!date){m=cut(/\s(?:le\s|au\s)?(debut|milieu|fin)\sdu\smois(\sprochain)?\s/);if(m){const mo=now.getMonth()+(m[2]?1:0);date=new Date(now.getFullYear(),mo,m[1]==='debut'?1:m[1]==='milieu'?15:new Date(now.getFullYear(),mo+1,0).getDate());if(date<addD(now,-1))date=new Date(now.getFullYear(),mo+1,date.getDate())}}
 if(!date){m=cut(/\s(?:le\s)?mois\sprochain\s/);if(m)date=new Date(now.getFullYear(),now.getMonth()+1,1)}
 if(!date){m=cut(/\s(?:la\s)?semaine\spro\s/);if(m)date=addD(now,7-((wd(now)+7)%7))}
 if(!date){m=cut(/\s(?:ce\s|le\s)?(lun|mar|mer|jeu|ven|sam|dim)\.?\s(?=\d)/);if(m){const i=['lun','mar','mer','jeu','ven','sam','dim'].indexOf(m[1]);date=addD(now,(i-wd(now)+7)%7)}}
 if(!date){m=cut(/\s(?:ce\s)(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\s/);if(m){const i=DN.indexOf(m[1]);date=addD(now,(i-wd(now)+7)%7)}}
 if(!date){m=cut(/\sle\s(\d{1,2})(?:er)?\s(?!h)/);if(m)date=dom(+m[1])}
 let blk=null;m=cut(/\s(?:toute\s(?:la\s)?journee|journee\sentiere|toute\sla\sjournee|all\sday)\s/);if(m)blk='day';
 m=cut(/\s(?:en\s|la\s|dans\sla\s)?matinee\s/);if(m)blk=[9*60,12*60];
 m=cut(/\s(?:en\s)soiree\s/);if(m)blk=[19*60,22*60];
 m=cut(/\s(ce\s|cette\s)?nuit\s/);if(m){tod=22*60;if(!date&&m[1])date=now}
 m=cut(/\s(ce\s)?soir\s/);if(m){tod=19*60;if(!date&&m[1])date=now}
 m=cut(/\s(cet\s|l'?\s?|le\s|dans\sl'?\s?|en\s)?(apres[- ]?midi|aprem|aprem's|apm)\s/);if(m){tod=14*60}
 m=cut(/\s(ce\s|le\s|du\s)?matin\s/);if(m){tod=9*60}
 if(/\smidi\s/.test(t)&&!/\d\s*(h|:)/.test(t)){cut(/\s(a\s)?midi\s/);tod=12*60}
 /* répétition */
 const DIX=x=>DN.findIndex(d=>strip(x).startsWith(strip(d).slice(0,3)));
 m=cut(/\s(?:tous\sles|chaque)\s((?:(?:lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)s?(?:\s*,\s*|\s+et\s+|\s+))+)/);if(m&&/(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)/.test(m[1])){const ds=[...m[1].matchAll(/(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)/g)].map(x=>DIX(x[1]));rep={f:'w',i:1,days:[...new Set(ds)]};const i0=Math.min(...ds.map(i=>(i-wd(now)+7)%7));date=addD(now,i0);t=' '+t+' '}
 m=cut(/\s(?:toutes\sles\s(\d|deux|trois)\ssemaines|une\ssemaine\ssur\s(deux|2|trois|3))\s/);if(m){const n=num(m[1]||m[2])||2;rep={f:'w',i:n,days:rep&&rep.days||[]}}
 m=cut(/\s(?:tous\sles\s(\d+)\sjours)\s/);if(m)rep={f:'d',i:+m[1]};
 m=cut(/\s(?:chaque\sjour|quotidien(?:nement)?|tous\sles\sjours|daily)\s/);if(m)rep={f:'d',i:1};
 m=cut(/\s(?:en\ssemaine|du\slundi\sau\svendredi|les\sjours\sde\ssemaine)\s/);if(m)rep={f:'wd',i:1};
 m=cut(/\s(?:tous\sles\smois|chaque\smois|mensuel(?:lement)?)\s/);if(m)rep={f:'m',i:1};
 m=cut(/\s(?:tous\sles\sans|chaque\sannee|annuel(?:lement)?)\s/);if(m)rep={f:'y',i:1};
 m=cut(/\s(chaque semaine|toutes les semaines|hebdo(?:madaire)?)\s/);if(m)rep={f:'w',i:1,days:rep&&rep.days||[]};
 m=cut(/\stous les (lundis|mardis|mercredis|jeudis|vendredis|samedis|dimanches)\s/);if(m){const i=DN.findIndex(x=>m[1].startsWith(strip(x)));rep={f:'w',i:1,days:[i]};date=addD(now,(i-wd(now)+7)%7)}
 if(!date){m=cut(/\s(\d{1,2})\s*(janv|fevr|mars|avr|mai|juin|juil|aout|sept|oct|nov|dec)\w*\.?\s/);if(m){const mi=['janv','fevr','mars','avr','mai','juin','juil','aout','sept','oct','nov','dec'].indexOf(m[2]);date=new Date(now.getFullYear(),mi,+m[1]);if(date<addD(now,-1))date.setFullYear(date.getFullYear()+1)}}
 if(!date){m=cut(/\s(\d{1,2})\/(\d{1,2})\s/);if(m){date=new Date(now.getFullYear(),+m[2]-1,+m[1]);if(date<addD(now,-1))date.setFullYear(date.getFullYear()+1)}}
 /* heures */
 const tm=x=>{const r=x.match(/(\d{1,2})(?:[h:](\d{2})?)?/);return(+r[1])*60+(+(r[2]||0))};
 m=cut(/\s(?:de\s|a\s|à\s)?(\d{1,2}(?:[h:]\d{0,2})?)(?:\s*(?:-|a|à|jusqu'?a|>)\s*|\s+)(\d{1,2}(?:[h:]\d{0,2})?)\s(?!min)/);
 if(m&&/[h:]/.test(m[2])){s=tm(m[1]);e=tm(m[2]);if(e===0)e=1440;else if(e<=s)e=s+e}else{if(m)t=' '+m[0]+t;m=cut(/\s(?:a\s)?(\d{1,2}[h:]\d{0,2})\s/);if(m){s=tm(m[1]);e=s+60}}
if(s==null&&rel!=null){s=rel;e=s+(st.ui.dur||60)}if(s==null&&tod!=null){s=tod;e=s+(st.ui.dur||60)}if(s==null&&blk){if(blk==='day'){const dd=date||now;s=wakeOf(dd);e=bedOf(dd)}else{s=blk[0];e=blk[1]}}
 m=cut(/\s(?:pendant|pour|duree|durant)\s(\d{1,2})h(\d{0,2})\s/);if(m&&s!=null)e=s+(+m[1])*60+(+(m[2]||0));
 m=cut(/\s(?:pendant|pour|duree|durant)\s(\d+)\s*min(?:utes?)?\s/);if(m&&s!=null)e=s+(+m[1]);
 m=cut(/\s\(?(\d{1,2})h(\d{2})\)?\s/);if(m&&s!=null&&(+m[1])*60+(+m[2])<=s)e=s+(+m[1])*60+(+m[2]);else if(m)t=' '+m[0]+t;
 m=cut(/\s\(?(\d+)\s*(h|min)\)?\s/);if(m&&s!=null)e=s+(m[2]==='h'?+m[1]*60:+m[1]);
 /* date */
 if(!date){if(cut(/\saujourd'?hui\s/))date=now;else if(cut(/\sapres[- ]demain\s/))date=addD(now,2);else if(cut(/\sdemain\s/))date=addD(now,1);}
 if(!date){m=cut(/\s(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)(\s+prochain)?\s/);if(m){const i=DN.indexOf(m[1]);let n=(i-wd(now)+7)%7;if(m[2])n=7-wd(now)+i;date=addD(now,n)}}

 /* couleur */
 const words=t.trim();let best=null;st.cats.forEach(x=>{const n=strip(x.name);if(words.includes(n)&&(!best||n.length>strip(best.name).length))best=x});
 if(!best)st.cats.forEach(x=>{const n=strip(x.name).split(/\s/)[0];if(n.length>2&&new RegExp('(^|\\s)'+n.slice(0,4)).test(words)&&!best)best=x});
 if(best){c=best.id;t=t.replace(strip(best.name),' ')}
 const rest=t.replace(/\s(le|la|les|de|du|a|à|au|et|pour)\s/g,' ').replace(/\s+/g,' ').trim();
 const miss={d:!date,t:s==null,s0:s,e0:e};
 if(!date)date=st.view==='day'?anchor:now;if(s==null){s=9*60;e=s+(st.ui.dur||60)}
 {const dur=Math.max(SNAP,(e||s+60)-s);s=Math.max(START*60,Math.min(s,END*60-SNAP));e=(miss.s0!=null&&(miss.s0<START*60||miss.s0>=END*60))?s+dur:e;e=Math.max(s+SNAP,Math.min(e||s+60,END*60))}
 if(rep&&rep.f==='w'&&!rep.days.length)rep.days=[wd(date)];
 if(pdur){const [n,u]=pdur,end=u==='j'?addD(date,n-1):u==='s'?addD(date,7*n-1):addD(new Date(date.getFullYear(),date.getMonth()+n,date.getDate()),-1);if(rep)until=until||end;else if(!more.length)more=span(date,end)}
 if(rep&&until)rep.until=dkey(until);if(rep&&count)rep.count=count;
 const orig=txt.trim();let title='';if(rest){const bag={};t.trim().split(/\s+/).filter(Boolean).forEach(w=>bag[w]=(bag[w]||0)+1);const kept=orig.split(/\s+/).filter(w=>{const k=strip(w).trim();if(k&&bag[k]){bag[k]--;return true}return false});title=(kept.join(' ')||rest).replace(/^(le|la|les|de|du|à|a|au|et|pour)\s+/i,'').replace(/\s+(le|la|les|de|du|à|a|au|et)$/i,'');title=title.charAt(0).toUpperCase()+title.slice(1)}
 if(badD)title=title||'';const odd=(badD?[badD]:[]).concat(title.match(/\S*\d+\s*[h:\/.]\S*|\b\d{3,}\b/gi)||[]).filter(x=>!/^\d{4}$/.test(x));
 return{date:dkey(date),s,e,c:c||st.cur,t:best&&!rest?'':title,rep,more,miss,odd}}
function qaHelp(r,v){const out=[],sug=[],T=(r.t||'').trim()||'Moment',now=new Date(),nm=now.getHours()*60+now.getMinutes(),tk=dkey(now),m=r.miss||{};
 const base=T.replace(/\s+$/,'');
 if(r.odd&&r.odd.length)out.push('Je n’ai pas compris « '+esc(r.odd.join(' '))+' ». Écris l’heure comme 18h, 18h30 ou 18h-20h, et la date comme 20/12 ou 20 décembre.');
 const oddOn=r.odd&&r.odd.length;if(oddOn){let cl=v;r.odd.forEach(x=>cl=cl.replace(x,' '));cl=cl.replace(/\s+/g,' ').trim();sug.push(cl+' demain',cl+' samedi');if(!/\d{1,2}\s*h/i.test(cl))sug.push(cl+' demain 18h')}
 else if(m.d&&m.t){out.push('Je n’ai trouvé ni jour ni heure.');sug.push(base+' demain 18h',base+' ce soir',base+' samedi 10h')}
 else if(m.t){out.push('Pas d’heure trouvée, je mets 9h.');const dw=v.replace(/\s+$/,'');sug.push(dw+' 10h',dw+' 14h-16h',dw+' le soir')}
 else if(m.d&&r.date===tk&&r.s<nm&&!r.rep){out.push(fm(r.s)+' est déjà passé aujourd’hui.');sug.push(v.trim()+' demain')}
 if(m.s0!=null&&(m.s0<START*60||m.s0>=END*60))out.push('Ta journée va de '+START+'h à '+(END%24)+'h, j’ai ramené l’heure à '+fm(r.s)+'.');
 if(r.t&&r.t.length>16&&r.e-r.s<=45)out.push('Titre long pour un créneau court, il sera écrit plus petit pour tenir en entier.');
 if(r.date<tk&&!r.rep)out.push('Cette date est déjà passée.');
 return {msg:out,sug:sug.filter((x,i,a)=>a.indexOf(x)===i).slice(0,3),bad:(m.d&&m.t)||!!(r.odd&&r.odd.length)}}
function qaPreview(){const v=$('qa').value.trim(),qp=$('qp');$('qa').parentNode.classList.toggle('has',!!v);if(!v){qp.classList.remove('show');return}const parts=qSplit(v);
 const line=r=>{const c=cat(r.c),d=pd(r.date),last=r.more&&r.more.length?pd(r.more.at(-1)):null;const yr=x=>x.getFullYear()!==new Date().getFullYear()?' '+x.getFullYear():'';return {c,txt:(last?`Du ${DN[wd(d)]} ${d.getDate()} ${MN[d.getMonth()]} au ${DN[wd(last)]} ${last.getDate()} ${MN[last.getMonth()]}${yr(last)}`:`${cap(DN[wd(d)])} ${d.getDate()} ${MN[d.getMonth()]}${yr(d)}`)+`, ${fm(r.s)} à ${fm(r.e)}`+(r.rep?', '+esc(repText(r.rep,r.date).toLowerCase()):'')}};
 if(parts.length>1){qp.innerHTML=parts.map(p=>{const r=parseQuick(p),L=line(r);return `<div class="row1"><span class="dot" style="background:${bg(L.c)}"></span>${esc(r.t||L.c.name)}</div><p class="hint">${L.txt}</p>`}).join('')+`<p class="hint"><b>${parts.length} moments</b>. Entrée ou touche pour tout ajouter.</p>`;qp.classList.add('show');return}
 const r=parseQuick(v),c=cat(r.c),d=pd(r.date),L=line(r),H=qaHelp(r,v);qp.classList.toggle('warn',H.bad);
 qp.innerHTML=`<div class="row1"><span class="dot" style="background:${bg(c)}"></span>${esc(r.t||c.name)}</div><p class="hint">${L.txt}.${H.bad?'':' Entrée ou touche pour ajouter.'}</p>${H.msg.length?`<p class="qmsg">${H.msg.join(' ')}</p>`:''}${H.sug.length?`<div class="qsug"><small>Tu voulais dire</small>${H.sug.map(x=>`<button type="button" data-q="${esc(x)}">${esc(x)}</button>`).join('')}</div>`:''}${H.bad?'<p class="hint">Touche une idée, complète ta phrase, ou appuie encore sur Entrée pour poser quand même.</p>':''}`;qp.classList.add('show')}
$('qa').addEventListener('input',qaPreview);
$('qa').addEventListener('blur',()=>setTimeout(()=>$('qp').classList.remove('show'),150));
$('qa').addEventListener('keydown',e=>{if(e.key==='Escape'){$('qa').value='';qaPreview();$('qa').blur();document.body.classList.remove('qa-open')}if(e.key!=='Enter'&&e.keyCode!==13)return;if(e.isComposing&&!MOB())return;e.preventDefault();setTimeout(qaAdd,e.isComposing?30:0)});
$('qgo').addEventListener('pointerdown',e=>e.preventDefault());$('qgo').onclick=()=>qaAdd();$('qp').addEventListener('pointerdown',e=>{e.preventDefault();const b=e.target.closest('[data-q]');if(b){$('qa').value=b.dataset.q;qaBad='';qaPreview();chime('bulle');return}qaAdd()});
function qSplit(v){const hasT=x=>/\d{1,2}\s*(h|:|heures?)|\bmidi\b|\bminuit\b|\bsoir\b|\bmatin\b|\baprem|demain|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|\d{1,2}\/\d{1,2}/i.test(x);
 let parts=v.split(/\s*(?:;|\n|\s+puis\s+|\s+ensuite\s+)\s*/).filter(Boolean),out=[];
 parts.forEach(p=>{const bits=p.split(/\s+(?:et|&)\s+/);let cur=bits[0];for(let i=1;i<bits.length;i++){if(/\d{1,2}\s*(h|:)|midi|minuit/i.test(cur)&&/\d{1,2}\s*(h|:)|midi|minuit/i.test(bits[i])&&/[a-zà-ÿ]{3,}/i.test(bits[i].replace(/\b(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|demain|de|a|à|h)\b/gi,''))&&hasT(bits[i])){out.push(cur);cur=bits[i]}else cur+=' et '+bits[i]}out.push(cur)});return out}
let qaBad='';
function qaAdd(){const v=$('qa').value.trim();if(!v){$('qa').focus();return}const parts=qSplit(v),rs=parts.map(parseQuick);
 if(rs.length===1&&qaHelp(rs[0],v).bad&&qaBad!==v){qaBad=v;qaPreview();const q=$('qp');q.classList.remove('shake');void q.offsetWidth;q.classList.add('shake');$('qa').focus();return}qaBad='';
 for(const r of rs){const ov=overlaps(r.date,r.s,r.e,null);if(ov){toast('Déjà pris par '+(ov[2].t||cat(ov[2].c).name)+' à cette heure'+(rs.length>1?' ('+(r.t||'')+')':'')+'. Ajoute une autre heure, ex. 18h');$('qa').focus();return}}
 snap();let nid,r=rs[0];rs.forEach((x,i)=>{const id=uid();if(!i)nid=id;st.ev.push({id,date:x.date,s:x.s,e:x.e,c:x.c,t:x.t,n:'',links:[],rem:st.defRem||0,rep:x.rep,ex:[],more:x.more&&x.more.length?x.more:undefined})});save();
 const d=pd(r.date);if(!days().some(x=>dkey(x)===r.date)){dir=d>anchor?1:-1;anchor=d}render();$('qa').value='';qaPreview();if(MOB()){document.body.classList.remove('qa-open');$('qa').blur()}chime('bulle');toast(rs.length>1?rs.length+' moments posés':r.more&&r.more.length?'Posé du '+d.getDate()+' au '+pd(r.more.at(-1)).getDate()+' '+MN[pd(r.more.at(-1)).getMonth()]:'Posé '+DN[wd(d)]+' à '+fm(r.s),'',true);requestAnimationFrame(()=>{const el=document.querySelector(`.ev[data-id="${nid}"]`);el&&el.classList.add('flash')})}

/* minuteur de concentration */
let FO=null;
function focusStart(o,min){const total=min*60;FO={title:o.t||cat(o.c).name,col:bg(cat(o.c)),total,left:total,run:true,last:Date.now()};
 let el=$('focus');if(!el){el=document.createElement('div');el.id='focus';el.className='focus';document.body.appendChild(el)}
 el.innerHTML=`<div class="fring"><svg viewBox="0 0 60 60"><circle class="bgc" cx="30" cy="30" r="25"/><circle class="fg" id="fArc" cx="30" cy="30" r="25" stroke-dasharray="${2*Math.PI*25}"/></svg><span class="dot" style="background:${FO.col}"></span></div><div style="min-width:0"><b>${esc(FO.title)}</b><span id="fT"></span></div><button class="tb" id="fP" aria-label="Pause"></button><button class="tb" id="fX" aria-label="Arrêter"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;
 el.classList.add('show');$('fP').onclick=()=>{FO.run=!FO.run;FO.last=Date.now();fdraw()};$('fX').onclick=()=>focusEnd(false);chime('harpe');fdraw()}
function fdraw(){if(!FO)return;const m=Math.floor(FO.left/60),s=FO.left%60,C=2*Math.PI*25;$('fT').textContent=(FO.run?'':'En pause, ')+m+':'+pad(s)+' restantes';$('fArc').style.strokeDashoffset=C*(1-FO.left/FO.total);
 $('fP').innerHTML=FO.run?'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.5"/><rect x="14" y="5" width="4" height="14" rx="1.5"/></svg>':'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l10-6.5z"/></svg>';document.title=(FO.run?'◷ ':'❚❚ ')+m+':'+pad(s)+' · '+FO.title}
function focusEnd(done){const el=$('focus');if(el)el.classList.remove('show');if(done){chime('carillon');setTimeout(()=>chime('carillon'),1600);remind('Bravo',FO.title+', c’est terminé')}FO=null;document.title=TITLE}
const TITLE=document.title;
setInterval(()=>{if(!FO||!FO.run)return;const n=Date.now(),dt=Math.floor((n-FO.last)/1000);if(dt<1)return;FO.last+=dt*1000;FO.left=Math.max(0,FO.left-dt);fdraw();if(!FO.left)focusEnd(true)},500);

$('fileBk').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);if(!o||!o.cats||!o.ev)throw 0;snap();st=o;norm();save();close();render();toast('Agenda remis','',true)}catch(x){toast('Ce fichier n’est pas une sauvegarde')}};r.readAsText(f);e.target.value=''};
/* mon espace, interactions */
function goalDlg(g){const isNew=!g;g=g?JSON.parse(JSON.stringify(g)):{id:uid(),txt:'',type:'steps',mode:'list',steps:[],n:2,per:'w',col:''};g.steps=g.steps||[];g.mode=g.mode||'list';g.n=g.n||2;g.per=g.per||'w';
 const row=x=>`<li data-s="${x.id}" class="${x.done?'on':''}"><button class="sck" data-a="tick" aria-label="Cocher">${x.done?'<svg viewBox="0 0 24 24" width="13" height="13"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}</button><input type="text" maxlength="80" value="${esc(x.t)}" aria-label="Étape"><button class="sx" data-a="rm" aria-label="Retirer">✕</button></li>`;
 const draw=()=>sheet(`<h3>${isNew?'Nouvel objectif':'Mon objectif'}</h3>
 <div class="f"><label for="gTx">Ce que je veux atteindre</label><input type="text" id="gTx" maxlength="90" value="${esc(g.txt)}" placeholder="${g.mode==='serie'?'Ex. Faire du sport':'Ex. Lancer ma boutique'}"></div>
 <div class="gmode" id="gMo"><button data-m="list" class="${g.mode==='list'?'on':''}"><b>Une liste</b><small>Je coche chaque étape une fois</small></button><button data-m="serie" class="${g.mode==='serie'?'on':''}"><b>Une série</b><small>Je coche chaque fois que je le fais</small></button></div>
 ${g.mode==='list'?`<div class="f"><label>Mes étapes</label><ul class="steps edit" id="gSt">${g.steps.map(row).join('')}<li class="sadd"><span class="sck"></span><input type="text" id="gNew" maxlength="80" placeholder="Ajoute une étape puis Entrée"></li></ul></div>`
 :`<div class="f"><label>Combien de fois</label><div class="gser"><div class="stp" id="gNn"><button data-d="-1" aria-label="Moins">−</button><b>${g.n} fois</b><button data-d="1" aria-label="Plus">+</button></div><div class="themes" id="gPe">${[['w','par semaine'],['m','par mois'],['t','au total']].map(([k,v])=>`<button data-p="${k}" class="${g.per===k?'on':''}">${v}</button>`).join('')}</div></div><p class="hint" style="margin-top:8px">${g.per==='t'?'Tu coches jusqu’à atteindre ton total.':'Tes cases se vident toutes seules '+(g.per==='m'?'chaque mois':'chaque lundi')+'.'}</p></div>`}
 <div class="f"><label>Couleur</label><div class="accs" id="gCol">${['',...ACCS.map(a=>a[0])].map(c=>`<button data-c="${c}" class="${(g.col||'')===c?'on':''}" style="background:${c||'conic-gradient(var(--acc) 0 50%,var(--soft) 0)'}" aria-label="${c?'Couleur':'Couleur de l’app'}"></button>`).join('')}</div></div>
 <div class="acts">${isNew?'':'<button class="btn danger l" id="gDel">Supprimer</button>'}<button class="btn" id="gNo">Annuler</button><button class="btn pri" id="gOk">${isNew?'Créer':'Enregistrer'}</button></div>`,sh=>{
  const ul=sh.querySelector('#gSt'),nw=sh.querySelector('#gNew');
  const sync=()=>{g.txt=sh.querySelector('#gTx').value;if(ul)ul.querySelectorAll('li[data-s]').forEach(li=>{const x=g.steps.find(y=>y.id===li.dataset.s);if(x)x.t=li.querySelector('input').value.trim()})};
  const addStep=()=>{if(!nw)return false;const v=nw.value.trim();if(!v)return false;const x={id:uid(),t:v,done:false};g.steps.push(x);nw.closest('li').insertAdjacentHTML('beforebegin',row(x));nw.value='';nw.focus();return true};
  if(nw)nw.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();addStep()}});
  if(ul)ul.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const li=b.closest('[data-s]'),x=g.steps.find(y=>y.id===li.dataset.s);if(!x)return;
   if(b.dataset.a==='rm'){g.steps=g.steps.filter(y=>y!==x);li.remove()}else{x.done=!x.done;li.outerHTML=row(x)}};
  sh.querySelector('#gMo').onclick=e=>{const b=e.target.closest('[data-m]');if(!b||b.dataset.m===g.mode)return;sync();addStep();g.mode=b.dataset.m;draw()};
  const nn=sh.querySelector('#gNn');if(nn)nn.onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;g.n=Math.max(1,Math.min(30,g.n+ +b.dataset.d));nn.querySelector('b').textContent=g.n+' fois'};
  const pe=sh.querySelector('#gPe');if(pe)pe.onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;sync();g.per=b.dataset.p;draw()};
  sh.querySelector('#gTx').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();nw&&nw.focus()}});
  sh.querySelector('#gCol').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;g.col=b.dataset.c;sh.querySelectorAll('#gCol button').forEach(x=>x.classList.toggle('on',x===b))};
  sh.querySelector('#gNo').onclick=close;
  sh.querySelector('#gOk').onclick=()=>{sync();addStep();g.txt=g.txt.trim();if(!g.txt){sh.querySelector('#gTx').focus();return}g.steps=g.steps.filter(x=>x.t);snap();const i=st.goals.findIndex(x=>x.id===g.id);if(i<0)st.goals.push(g);else st.goals[i]={...st.goals[i],...g};save();close();space();toast(isNew?'Objectif créé':'Objectif modifié')};
  const d=sh.querySelector('#gDel');if(d)d.onclick=()=>{snap();st.goals=st.goals.filter(x=>x.id!==g.id);save();close();space();toast('Objectif supprimé','',true)};
  if(isNew&&!g.txt)setTimeout(()=>sh.querySelector('#gTx').focus(),60)});
 draw()}
$('gAdd').onclick=()=>goalDlg(null);
$('goal').addEventListener('click',e=>{const b=e.target.closest('[data-a]'),w=e.target.closest('[data-g]');if(!b||!w||b.tagName==='INPUT')return;const g=st.goals.find(x=>x.id===w.dataset.g);if(!g)return;
 if(b.dataset.a==='edit')return goalDlg(g);
 if(b.dataset.a==='ser'){const k=perKey(g.per||'w'),n=Math.max(1,g.n||1);g.ticks=g.ticks||{};const c=g.ticks[k]||0,j=+b.dataset.j;g.ticks[k]=j<c?j:Math.min(n,c+1);save();if(g.ticks[k]>c){chime('bulle');if(g.ticks[k]>=n)toast('Fait, bravo')}space();return}
 const li=b.closest('[data-s]'),x=li&&g.steps.find(y=>y.id===li.dataset.s);if(!x)return;
 if(b.dataset.a==='tick'){x.done=!x.done;save();if(x.done){chime('bulle');if(g.steps.every(y=>y.done))toast('Objectif atteint, bravo')}space()}
 else if(b.dataset.a==='rm'){snap();g.steps=g.steps.filter(y=>y!==x);save();space();toast('Étape retirée','',true)}});
$('goal').addEventListener('keydown',e=>{const i=e.target.closest('input[data-a=add]');if(!i||e.key!=='Enter'||e.isComposing)return;const v=i.value.trim();if(!v)return;const g=st.goals.find(x=>x.id===i.closest('[data-g]').dataset.g);g.steps=g.steps||[];g.steps.push({id:uid(),t:v,done:false});save();space();const ni=$('goal').querySelector(`[data-g="${g.id}"] input[data-a=add]`);ni&&ni.focus()});
$('energy').addEventListener('click',e=>{const d=e.target.closest('[data-k]'),v=e.target.closest('[data-v]');
 if(d){enPick=d.dataset.k;space();return}
 if(v&&enPick){st.energy[enPick]=+v.dataset.v;enPick=null;save();space()}});
$('addG').onclick=()=>sheet(`<h3>Ajouter à ma cagnotte</h3><div class="two"><div class="f"><label for="aA">Montant</label><input type="text" inputmode="decimal" id="aA" placeholder="50"></div><div class="f"><label for="aD">Date</label><input type="date" id="aD" value="${dkey(new Date())}"></div></div><div class="f"><label for="aN">Pour quoi</label><input type="text" id="aN" maxlength="50" placeholder="Set de press‑on, tirage photo…"></div><div class="acts"><button class="btn" id="aNo">Annuler</button><button class="btn acc" id="aOk">Ajouter</button></div>`,sh=>{
 sh.querySelector('#aNo').onclick=close;sh.querySelector('#aOk').onclick=()=>{const a=parseFloat($('aA').value.replace(',','.'));if(!(a>0)){$('aA').focus();return}st.gains.push({id:uid(),amt:Math.round(a*100)/100,date:$('aD').value||dkey(new Date()),note:$('aN').value.trim()});save();close();space();chime('bulle');toast('Ajouté à ta cagnotte')}});
$('gains').addEventListener('click',e=>{const x=e.target.closest('[data-g]');if(!x)return;snap();toast('Retiré de ta cagnotte','',true);st.gains=st.gains.filter(g=>g.id!==x.dataset.g);save();space()});
/* liens */
$('addL').onclick=()=>linkForm({},l=>{if(l){st.links.push(l);save();space()}close()},'Nouveau lien');
$('links').addEventListener('click',e=>{const x=e.target.closest('[data-l]');if(!x)return;e.preventDefault();st.links=st.links.filter(l=>l.id!==x.dataset.l);save();space()});

/* couleurs */
function catsDlg(only){let L=st.cats.map(c=>({...c,pat:patOf(c)})),open=null;
 const icD='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';
 const icT='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>';
 const icCar='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14M6 17v2M18 17v2M4 13l2-5a2 2 0 0 1 2-1h8a2 2 0 0 1 2 1l2 5v4H4z"/><circle cx="8" cy="14" r=".8" fill="currentColor"/><circle cx="16" cy="14" r=".8" fill="currentColor"/></svg>';
 const draw=sh=>{const box=sh.querySelector('#cl');box.innerHTML=L.filter(c=>!only||c.id===only).map((c,i)=>`<div class="crow${open===c.id?' open':''}" data-id="${c.id}">
   <div class="chead"><button class="cdot" data-a="tog" style="background:${bg(c)}" aria-label="Changer la couleur de ${esc(c.name)||'cette couleur'}"></button><input type="text" maxlength="30" value="${esc(c.name)}" placeholder="Nom, ex. Sport" data-a="name">
   <button class="cic${c.trip?' on':''}" data-a="trip" title="Ajouter ${st.travel} min de trajet avant et après" aria-label="Trajet" aria-pressed="${!!c.trip}">${icCar}</button><button class="cic" data-a="dup" title="Dupliquer" aria-label="Dupliquer">${icD}</button><button class="cic del" data-a="del" title="Supprimer" aria-label="Supprimer">${icT}</button></div>
   <label class="cloc">${icPin}<input type="text" maxlength="120" value="${esc(c.place||'')}" placeholder="Lieu habituel, facultatif (ex. 12 rue des Lilas, Strasbourg)" data-a="place"></label>
   ${open===c.id?`<div class="cedit"><div class="cpal">${PASTELS.map(h=>`<button data-a="col" data-c="${h}" class="${c.col.toLowerCase()===h?'on':''}" style="background:${h}" aria-label="Couleur ${h}"></button>`).join('')}<label class="cplus" title="Ma couleur à moi" aria-label="Ma couleur à moi"><input type="color" value="${c.col}" data-a="pick"><span>+</span></label></div>
   <div class="cpat">${[['','Uni'],['dots','Pointillés'],['stripes','Rayures']].map(([k,v])=>`<button data-a="pat" data-p="${k}" class="${(c.pat||'')===k?'on':''}"><i style="background:${bg({...c,pat:k,dot:''})}"></i>${v}</button>`).join('')}</div></div>`:''}</div>`).join('')||'<p class="hint">Aucune couleur pour l’instant.</p>'};
 sheet(`<h3>${only?'Modifier cette couleur':'Mes couleurs'}</h3><p class="hint" style="margin:-4px 0 14px">${only?'Change son nom, sa teinte, son motif. Tous ses moments suivent.':'Touche un rond pour choisir sa teinte et son motif. Ajoute un lieu pour ouvrir l’itinéraire en un geste. La petite voiture ajoute '+st.travel+' min de trajet avant et après.'}</p><div id="cl" class="clist"></div>${only?'':'<button class="btn" id="cAdd">+ Nouvelle couleur</button>'}<div class="acts"><button class="btn" id="cNo">Annuler</button><button class="btn pri" id="cOk">Enregistrer</button></div>`,sh=>{
  draw(sh);const box=sh.querySelector('#cl');
  box.addEventListener('input',e=>{const r=e.target.closest('[data-id]');if(!r)return;const c=L.find(x=>x.id===r.dataset.id);if(e.target.dataset.a==='name')c.name=e.target.value;if(e.target.dataset.a==='place')c.place=e.target.value;if(e.target.dataset.a==='pick'){c.col=e.target.value;c.dot='';r.querySelector('.cdot').style.background=bg(c)}});
  box.addEventListener('change',e=>{if(e.target.dataset.a==='pick')draw(sh)});
  box.onclick=e=>{const b=e.target.closest('[data-a]');if(!b||b.tagName==='INPUT')return;const r=b.closest('[data-id]'),c=L.find(x=>x.id===r.dataset.id),a=b.dataset.a;
   if(a==='tog')open=open===c.id?null:c.id;
   else if(a==='trip')c.trip=!c.trip;
   else if(a==='dup'){const n={...c,id:uid(),name:(c.name||'Couleur')+' 2'};L.splice(L.indexOf(c)+1,0,n);open=null;if(only)only=n.id}
   else if(a==='del'){const used=st.ev.filter(x=>x.c===c.id).length;if(used&&!b.classList.contains('sure')){b.classList.add('sure');b.title='Touche encore, '+used+' moment'+(used>1?'s':'')+' partira'+(used>1?'ont':'');toast(used+' moment'+(used>1?'s':'')+' utilise'+(used>1?'nt':'')+' cette couleur. Touche encore pour supprimer.');return}L=L.filter(x=>x!==c);if(only){sh.querySelector('#cOk').click();return}}
   else if(a==='col'){c.col=b.dataset.c;c.dot=''}
   else if(a==='pat'){c.pat=b.dataset.p;c.dot=''}
   draw(sh)};
  if(!only)sh.querySelector('#cAdd').onclick=()=>{const used=new Set(L.map(c=>c.col));const col=PASTELS.find(h=>!used.has(h))||PASTELS[0];const n={id:uid(),name:'',col,pat:'',trip:false};L.push(n);open=null;draw(sh);box.querySelector(`[data-id="${n.id}"] input[type=text]`).focus()};
  sh.querySelector('#cNo').onclick=close;
  sh.querySelector('#cOk').onclick=()=>{snap();const next=L.map(c=>({id:c.id,name:(c.name||'').trim()||'Sans nom',col:c.col,pat:c.pat||'',dot:c.dot||'',trip:!!c.trip,place:(c.place||'').trim()}));
   const ids=new Set(next.map(c=>c.id)),gone=st.ev.filter(x=>!ids.has(x.c)).length;st.ev=st.ev.filter(x=>ids.has(x.c));st.cats=next;if(!ids.has(st.cur))st.cur=next[0]?next[0].id:null;save();close();render();if(gone)toast(gone+' moment'+(gone>1?'s':'')+' retiré'+(gone>1?'s':''),'',true)}})}

/* sons doux, générés sur place */
let AC=null;
const SOUNDS={plume:'Plume',goutte:'Goutte',cristal:'Cristal',carillon:'Carillon',bulle:'Bulle',harpe:'Harpe',aucun:'Silence'};
try{navigator.serviceWorker&&navigator.serviceWorker.addEventListener('message',e=>{const d=e.data||{};if(d.type!=='plume-push')return;if(document.visibilityState==='visible'){chime();toast((d.title&&d.title!=='Plume'?d.title+' · ':'')+(d.body||'Rappel'))}})}catch(e){}
function chime(name=st.sound){if(name==='aucun')return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
 const t=AC.currentTime,V=(st.vol??.6)*.32;
 const note=(f,at,dur,type='sine',g=1,f2)=>{const o=AC.createOscillator(),a=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t+at);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+at+dur*.6);a.gain.setValueAtTime(0,t+at);a.gain.linearRampToValueAtTime(V*g,t+at+.015);a.gain.exponentialRampToValueAtTime(.0001,t+at+dur);o.connect(a).connect(AC.destination);o.start(t+at);o.stop(t+at+dur+.05)};
 ({goutte:()=>{note(1046,0,.5,'sine',1,784);note(1568,.08,.45,'sine',.35)},
  cristal:()=>{note(1760,0,1.1,'triangle',.7);note(2637,.06,1,'sine',.35);note(2093,.18,1.2,'sine',.4)},
  carillon:()=>{[784,988,1175].forEach((f,i)=>note(f,i*.16,1.2,'sine',.8));note(1568,.5,1.4,'sine',.3)},
  bulle:()=>{note(520,0,.22,'sine',.9,980);note(880,.14,.3,'sine',.5,1320)},
  harpe:()=>{[523,659,784,1046,1318].forEach((f,i)=>note(f,i*.09,1.1,'triangle',.55))},
  plume:()=>{note(698,0,.9,'sine',.7,1047);note(1397,.12,.8,'sine',.3);note(880,.32,1.1,'sine',.55);note(1760,.4,.9,'sine',.18)}})[name]()}catch(e){}}

/* profil */
let IDB=null;(async()=>{try{const C=window.claude;if(!C||!C.use)return;const[d,u]=await Promise.all([C.use('db'),C.use('user')]);if(!d||!u)return;const id=await u.id();if(id)IDB=d.doc('ideas/'+id)}catch(e){}})();
function ideasUI(sh){let pic='';const L=st.ideas||(st.ideas=[]);
 const list=()=>{const el=sh.querySelector('#idL');el.innerHTML=L.length?'<div class="sec2">Mes idées envoyées</div>'+L.slice().reverse().map(x=>`<div class="idc">${x.img?`<img alt="" src="${x.img}">`:''}<div><p></p><small>${new Date(x.at).toLocaleDateString('fr-FR',{day:'numeric',month:'short'})} · ${x.sent?'reçue':'en attente d’envoi'}</small></div></div>`).join(''):'';
  el.querySelectorAll('.idc p').forEach((p,i)=>p.textContent=L[L.length-1-i].t)};
 list();
 const ia=sh.querySelector('#idAll');if(ia)ia.onclick=async()=>{ia.disabled=true;ia.textContent='Chargement…';try{const docs=await window.PLUME_IDEAS();const el=sh.querySelector('#idAllL');const all=[];docs.forEach(d=>(d.list||[]).forEach(x=>all.push({...x,who:d.who||'Quelqu’un'})));all.sort((a,b)=>b.at-a.at);
  el.innerHTML=all.length?all.map(x=>`<div class="idc">${x.img&&x.img.startsWith('data:image/')?`<img alt="" src="${x.img}">`:''}<div><p></p><small></small></div></div>`).join(''):'<p class="hint">Aucune idée pour l’instant.</p>';
  el.querySelectorAll('.idc').forEach((c,i)=>{c.querySelector('p').textContent=all[i].t;c.querySelector('small').textContent=all[i].who+' · '+new Date(all[i].at).toLocaleDateString('fr-FR',{day:'numeric',month:'short'})});ia.textContent='Actualiser'}catch(e){ia.textContent='Impossible de charger'}ia.disabled=false};
 sh.querySelector('#idPic').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{pic=await shrink(f,900);const im=sh.querySelector('#idPrev');im.src=pic;im.hidden=false;sh.querySelector('#idPicL span').textContent='Changer la capture'}catch(x){toast('Image illisible')}};
 sh.querySelector('#idGo').onclick=async()=>{const t=sh.querySelector('#idT').value.trim();if(!t&&!pic){sh.querySelector('#idT').focus();return}
  const it={t,img:pic,at:Date.now(),sent:false};L.push(it);if(L.length>12)L.splice(0,L.length-12);save();sh.querySelector('#idT').value='';pic='';const im=sh.querySelector('#idPrev');im.hidden=true;sh.querySelector('#idPicL span').textContent='Ajouter une capture';
  const ok=await sendIdeas();list();toast(ok?'Merci, ton idée est envoyée':'Idée gardée, elle partira dès que possible')}}
async function sendIdeas(){if(!IDB||!navigator.onLine)return false;try{const L=st.ideas||[];await IDB.set({who:st.name||'',list:L.slice(-12).map(x=>({t:x.t,img:x.img||'',at:x.at})),at:Date.now()});L.forEach(x=>x.sent=true);save();return true}catch(e){return false}}
addEventListener('online',()=>setTimeout(sendIdeas,1500));
function profile(sec){const synced=!!ref&&$('cloud').classList.contains('on'),u=st.ui;
 const seg=(id,opts,cur)=>`<div class="themes" id="${id}">${opts.map(([k,v])=>`<button data-v="${k}" class="${String(cur)===String(k)?'on':''}">${v}</button>`).join('')}</div>`;
 const tog=(id,on,label,hint)=>`<div class="row"><span><b>${label}</b>${hint?`<br><span class="hint">${hint}</span>`:''}</span><button class="sw3${on?' on':''}" id="${id}" role="switch" aria-checked="${on}"><i></i></button></div>`;
 const H=Array.from({length:13},(_,i)=>i+5);
 sheet(`<div class="shd"><button class="ib sback" id="sBack" aria-label="Retour aux paramètres"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg></button><h3 id="sTitle">Paramètres</h3></div><nav class="smenu" id="snav"><button data-s="p"><span class="mi"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg></span><span class="mt"><b>Profil</b><small>Prénom, photo, compte</small></span><span class="mc">›</span></button><button data-s="i"><span class="mi"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1 0 1.5-.8 1.5-1.6 0-1.2-1-1.4-1-2.4 0-.9.7-1.5 1.6-1.5H16a5 5 0 0 0 5-5c0-4-4-7.5-9-7.5z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/></svg></span><span class="mt"><b>Apparence</b><small>Thème, couleur, texte, animations</small></span><span class="mc">›</span></button><button data-s="a"><span class="mi"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="4"/><path d="M8 3v4M16 3v4M3 10h18"/></svg></span><span class="mt"><b>Agenda</b><small>Vue, journée, trajets, fériés, couleurs, courses</small></span><span class="mc">›</span></button><button data-s="r"><span class="mi"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4z"/><path d="M10 21h4"/></svg></span><span class="mt"><b>Rappels et sons</b><small>Son, volume, alertes</small></span><span class="mc">›</span></button><button data-s="d"><span class="mi"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9a4.5 4.5 0 0 0 1 9z"/></svg></span><span class="mt"><b>Données</b><small>Sauvegarde, export, installation</small></span><span class="mc">›</span></button><button data-s="h"><span class="mi"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></span><span class="mt"><b>Idées et aide</b><small>Proposer une idée, tutoriel</small></span><span class="mc">›</span></button><p class="appv">Plume · version ${APPVER.n} · ${APPVER.d}</p></nav>
 <section id="S-p" class="sset">
 <div class="prof"><button class="av" id="pAv" aria-label="Changer ma photo">${st.avatar?`<img alt="" src="${st.avatar}">`:esc((st.name||'?')[0].toUpperCase())}</button><div style="flex:1"><div class="f" style="margin:0"><label for="sN">Prénom</label><input type="text" id="sN" maxlength="30" value="${esc(st.name)}"></div></div></div>
 ${st.avatar?'<div style="display:flex;gap:6px;justify-content:center;margin-bottom:6px"><button class="btn" id="pAvC">Recadrer</button><button class="btn danger" id="pAvX">Retirer ma photo</button></div>':''}
 ${window.PLUME_ACCOUNT?`<div class="row"><span><b>Mon compte</b><br><span class="hint">${esc(window.PLUME_ACCOUNT)}</span></span><button class="btn" id="pOut">Se déconnecter</button></div>`:''}
 <p class="hint">${window.PLUME_ACCOUNT?'Tout est sauvegardé automatiquement et te suit sur tous tes appareils, même hors ligne.':synced?'Connectée à ton compte, tout te suit sur tes appareils.':'Tout est gardé sur cet appareil. Connecte‑toi à ton compte Claude pour retrouver ton agenda partout.'}</p></section>
 <section id="S-i" class="sset">
 <div class="f"><label>Thème</label><div class="themes" id="thm">${[['auto','Comme mon appareil'],['light','Clair'],['dark','Sombre']].map(([k,v])=>`<button data-m="${k}" class="${(st.theme||'auto')===k?'on':''}">${v}</button>`).join('')}</div></div>
 <div class="f"><label>Couleur de l’app</label><div class="accs" id="acc">${[['','Neutre'],...ACCS].map(([c,n])=>`<button data-a="${c}" class="${baseAcc()===c?'on':''}" style="background:${c||'conic-gradient(from 200deg,#ece7e2,#cdc4ca,#ece7e2)'}" aria-label="${n}" title="${n}"></button>`).join('')}<input type="color" id="accC" value="${baseAcc()||'#8a7f8c'}" aria-label="Autre couleur"></div><p class="hint" style="margin-top:6px">Ou touche le rond d’humeur en haut pour colorer l’app selon ton humeur.</p></div>
 <div class="f"><label>Icône de l’app</label><div class="icos" id="icoL">${ICONS.map(([k,n,a,b,f])=>`<button data-i="${k}" class="${(st.ui.icon||'rose')===k?'on':''}" aria-label="${n}" title="${n}">${icoSvg(a,b,f)}<small>${n}</small></button>`).join('')}</div><p class="hint" style="margin-top:6px">Sur iPhone, l’icône de l’écran d’accueil se choisit au moment de l’ajout. Pour la changer, supprime Plume de l’écran d’accueil puis ajoute la à nouveau (Partager, Sur l’écran d’accueil). Tes moments restent dans ton compte, il faudra juste te reconnecter.</p></div>
 <div class="f"><label>Zoom du calendrier</label>${seg('uFs',ZOOMS,u.fs)}<p class="hint" style="margin-top:6px">Les heures et les moments s’agrandissent en vue Jour et Semaine. Raccourci rapide avec la loupe à côté de Jour, Semaine, Mois, ou Ctrl ou ⌘ + Alt + plus ou moins.</p></div>
 <div class="f"><label>Police</label>${seg('uFont',[['rounded','Arrondie'],['classic','Classique'],['serif','Élégante']],u.font)}</div>
 ${tog('uSc',u.smartCol!==false,'Couleurs assorties','Toute l’app prend une teinte douce de ta couleur, toujours lisible en clair comme en sombre.')}
 ${tog('uMo',u.motion,'Animations','Les petits mouvements doux de l’app.')}
 ${tog('uFit',st.fit!==false,'Journée entière à l’écran','Sinon, des heures plus hautes et un défilement.')}
 ${tog('uTt',!!u.tripTime,'Heure de départ sur les trajets','Sinon, seulement la durée. L’heure reste visible en touchant le trajet.')}
 ${tog('uOv',!!u.widget,'Mini fenêtre flottante','Un petit widget avec ton moment en cours, tes tâches et ton temps libre. Sur ton Mac, il reste au‑dessus des autres fenêtres.')}</section>
 <section id="S-a" class="sset">
 <div class="f"><label>Vue à l’ouverture</label>${seg('uDv',[['last','La dernière'],['auto','Selon l’écran'],['day','Jour'],['week','Semaine']],u.defView)}</div>
 <div class="f"><label>La semaine commence le</label>${seg('uWs',[[1,'Lundi'],[0,'Dimanche']],u.ws)}</div>
 ${tog('uWe',u.we,'Afficher le week‑end')}
 ${tog('uWn',u.wn,'Numéro de la semaine')}
 <div class="two"><div class="f"><label for="uSt">Début de journée</label><select id="uSt">${H.filter(h=>h<=12).map(h=>`<option value="${h}"${u.start===h?' selected':''}>${h}h</option>`).join('')}</select></div><div class="f"><label for="uEn">Fin de journée</label><select id="uEn">${[18,19,20,21,22,23,24].map(h=>`<option value="${h}"${u.end===h?' selected':''}>${h===24?'Minuit':h+'h'}</option>`).join('')}</select></div></div>
 <div class="two"><div class="f"><label for="uDu">Durée d’un nouveau moment</label><select id="uDu">${[15,30,45,60,90,120].map(v=>`<option value="${v}"${u.dur===v?' selected':''}>${fd(v)}</option>`).join('')}</select></div><div class="f"><label for="uSn">Précision du glisser</label><select id="uSn">${[5,10,15,30].map(v=>`<option value="${v}"${u.snap===v?' selected':''}>${v} min</option>`).join('')}</select></div></div>
 <div class="f"><label for="sT">Temps de trajet autour du travail</label><select id="sT">${[0,10,15,20,30,40,45,60].map(v=>`<option value="${v}"${+st.travel===v?' selected':''}>${v?v+' min':'Pas de trajet'}</option>`).join('')}</select></div>
 <div class="f"><label>Dans l’agenda</label><div class="themes" id="holT"><button data-h="on" class="${st.hol.on?'on':''}">Jours fériés</button><button data-h="am" class="${st.hol.am?'on':''}">Alsace‑Moselle</button><button data-h="key" class="${st.hol.key?'on':''}">Dates clés de l’année</button></div></div>
 <div class="row"><span><b>Mes courses</b><br><span class="hint">Une section Courses dans Mon espace, avec ton panier et son total.</span></span><button class="btn" id="pShop">${shopOn()?'Masquer':'Afficher'}</button></div>
 <div class="row"><span><b>Extension Plume pour Chrome</b><br><span class="hint">Ajoute en un clic un produit vu sur DM, Lidl, Leclerc ou un autre site. Pour PC et Mac.</span></span><button class="btn" id="pExt">Installer</button></div>
 <div class="row"><span><b>Mes couleurs</b><br><span class="hint">Renommer, changer, ajouter, supprimer.</span></span><button class="btn" id="pCats">Ouvrir</button></div></section>
 <section id="S-r" class="sset">
 <div class="f"><label>Son</label><div class="snd" id="snd">${Object.entries(SOUNDS).map(([k,v])=>`<button data-s="${k}" class="${st.sound===k?'on':''}">${v}</button>`).join('')}</div></div>
 <div class="two"><div class="f"><label for="sV">Volume</label><input type="range" id="sV" min="0.1" max="1" step="0.1" value="${st.vol??.6}" style="accent-color:var(--acc)"></div><div class="f"><label for="sR">Rappel par défaut</label><select id="sR">${[[0,'Aucun'],[10,'10 min avant'],[30,'30 min avant'],[60,'1 h avant']].map(([v,l])=>`<option value="${v}"${(st.defRem||0)==v?' selected':''}>${l}</option>`).join('')}</select></div></div>
 <div class="row"><span><b>Alertes sur l’écran</b><br><span class="hint" id="nSt">${notifState()}</span></span><button class="btn" id="nOn">${notifOK()?(PUSH?'Tester':'Activées'):'Autoriser'}</button></div></section>
 <section id="S-d" class="sset">
 <div class="row"><span><b>Calendrier Apple</b><br><span class="hint">Tes moments à venir et leurs rappels, dans un fichier à ouvrir.</span></span><button class="btn acc" id="pIcs">Exporter</button></div>
 <div class="row"><span><b>Sauvegardes automatiques</b><br><span class="hint">Une copie chaque jour, gardée 7 jours en ligne.</span></span><button class="btn acc" id="bkA">Voir</button></div>
 <div class="row"><span><b>Sauvegarde dans un fichier</b><br><span class="hint">Tout ton agenda dans un fichier, pour le garder ou le remettre.</span></span><span style="display:flex;gap:6px"><button class="btn" id="bkS">Sauvegarder</button><button class="btn" id="bkR">Remettre</button></span></div>
 <div class="row" id="instRow" hidden><span><b>App sur ton Mac</b><br><span class="hint">Sa propre fenêtre, son icône dans le Dock, ton prochain moment dans la barre de menu et de vraies notifications.</span></span><button class="btn" id="pInst">Installer</button></div>
 <div class="row"><span><b>Doublons</b><br><span class="hint">Fusionne les moments identiques posés deux fois.</span></span><button class="btn" id="ddp">Nettoyer</button></div>
 <div class="row"><span><b>Réinitialiser l’app</b><br><span class="hint">Tout effacer et repartir comme au premier jour.</span></span><button class="btn danger" id="rst">Réinitialiser</button></div></section>
 <section id="S-h" class="sset">
 <div class="f"><label for="idT">Une idée pour améliorer Plume ?</label><textarea id="idT" rows="4" maxlength="1200" placeholder="Ce que tu aimerais, ce qui te gêne, ce qui manque…"></textarea></div>
 <div class="idrow"><label class="btn" id="idPicL"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="15" rx="3"/><circle cx="12" cy="12.5" r="3.5"/><path d="M8 5l1.5-2h5L16 5"/></svg><span>Ajouter une capture</span><input type="file" id="idPic" accept="image/*" hidden></label><img id="idPrev" alt="" hidden><span class="sp"></span><button class="btn acc" id="idGo">Envoyer</button></div>
 <p class="hint" id="idSt" style="margin-top:8px">Ton idée part dans la boîte à idées de Plume, avec ta capture, pour la prochaine mise à jour.</p>
 <div id="idL" class="idl"></div>${window.PLUME_ADMIN?'<button class="btn" id="idAll" style="margin-top:10px">Voir toute la boîte à idées</button><div id="idAllL" class="idl" style="margin-top:8px"></div>':''}
 <div class="row" style="margin-top:14px"><span><b>Tutoriel</b><br><span class="hint">Revoir comment tout marche, pas à pas.</span></span><button class="btn" id="pTut">Revoir</button></div>
 <div class="row"><span><b>Raccourcis clavier</b><br><span class="hint">⌘ ou Ctrl + Z revenir · ⌘ ou Ctrl + Maj + Z avancer · Ctrl + Y avancer · ⌘ ou Ctrl + Alt + plus ou moins zoomer · ⌘ ou Ctrl + K ajouter vite · ⌘ ou Ctrl + , paramètres · V flèche · P crayon · D dupliquer · E gomme · Suppr effacer · Échap fermer · ← → semaine</span></span></div></section>
 <div class="acts sfoot"><button class="btn pri" id="sOk">Terminé</button></div>`,sh=>{
  {const W=$('sheet');W.classList.add('setw');const T={p:'Profil',i:'Apparence',a:'Agenda',r:'Rappels et sons',d:'Données',h:'Idées et aide'};
   const show=k=>{W.dataset.sec=k||'';sh.querySelector('#sTitle').textContent=k?T[k]:'Paramètres';W.scrollTop=0;const sc=W.querySelector('.sheet-in')||W;sc.scrollTop=0};
   sh.querySelector('#snav').onclick=e=>{const b=e.target.closest('[data-s]');if(b)show(b.dataset.s)};sh.querySelector('#sBack').onclick=()=>show('');show(sec==='i'?'i':sec||'');ideasUI(sh)}

  const live=()=>{save();render()};
  const segOn=(id,fn)=>{sh.querySelector('#'+id).onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;sh.querySelectorAll('#'+id+' button').forEach(y=>y.classList.toggle('on',y===b));fn(b.dataset.v);live()}};
  segOn('uFs',v=>u.fs=+v);segOn('uFont',v=>u.font=v);segOn('uDv',v=>u.defView=v);segOn('uWs',v=>u.ws=+v);
  const togOn=(id,fn)=>{const b=sh.querySelector('#'+id);b.onclick=()=>{const on=!b.classList.contains('on');b.classList.toggle('on',on);b.setAttribute('aria-checked',on);fn(on);live()}};
  togOn('uMo',v=>u.motion=v);togOn('uSc',v=>u.smartCol=v);togOn('uTt',v=>u.tripTime=v);{const b=sh.querySelector('#uOv');b.onclick=()=>{close();widget(true)}}togOn('uFit',v=>st.fit=v);togOn('uWe',v=>u.we=v);togOn('uWn',v=>u.wn=v);
  ['uSt','uEn','uDu','uSn'].forEach(id=>sh.querySelector('#'+id).onchange=e=>{u[{uSt:'start',uEn:'end',uDu:'dur',uSn:'snap'}[id]]=+e.target.value;live()});
  sh.querySelector('#sT').onchange=e=>{st.travel=+e.target.value;live()};
  sh.querySelector('#sR').onchange=e=>{st.defRem=+e.target.value;save()};
  sh.querySelector('#sN').onchange=e=>{st.name=e.target.value.trim();save();header()};
  sh.querySelector('#pCats').onclick=()=>catsDlg();
  sh.querySelector('#pExt').onclick=()=>{close();setTimeout(shopExt,60)};
  sh.querySelector('#pShop').onclick=e=>{const S=shopSt();S.on=!shopOn();if(S.on)shopSeed(S);save();e.target.textContent=S.on?'Masquer':'Afficher';shopUI();toast(S.on?'Courses ajoutées dans Mon espace':'Courses masquées, rien n’est effacé')};
  (async()=>{try{const d=desk||(window.claude&&await window.claude.use('desktop'));if(!d||d.window)return;const s=await d.install.state();if(s==='available'||(s==='installed'&&d.install.open)){const r=sh.querySelector('#instRow');r.hidden=false;const b=sh.querySelector('#pInst');if(s==='installed')b.textContent='Ouvrir';b.onclick=()=>d.install[s==='installed'?'open':'request']().catch(()=>{})}}catch(e){}})();
  sh.querySelector('#pAv').onclick=()=>$('fileAv').click();{const o=sh.querySelector('#pOut');if(o)o.onclick=()=>window.PLUME_SIGNOUT&&window.PLUME_SIGNOUT()}
  sh.querySelector('#thm').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;st.theme=b.dataset.m;sh.querySelectorAll('#thm button').forEach(y=>y.classList.toggle('on',y===b));applyTheme();save()};
  {const il=sh.querySelector('#icoL');if(il)il.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;st.ui.icon=b.dataset.i;save();il.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));applyIcon(st.ui.icon);toast('Icône '+b.title.toLowerCase()+' choisie')}}
  const setAcc=c=>{st.accent=c;st.mood='';sh.querySelectorAll('#acc button').forEach(y=>y.classList.toggle('on',y.dataset.a===c));applyTheme();save()};
  sh.querySelector('#acc').onclick=e=>{const b=e.target.closest('[data-a]');if(b)setAcc(b.dataset.a)};
  sh.querySelector('#accC').oninput=e=>setAcc(e.target.value);
  {const c=sh.querySelector('#pAvC');if(c)c.onclick=async()=>{const cr=await cropSquare(st.avatar);if(cr){st.avatar=cr;save();header();profile('p')}}}
  const x=sh.querySelector('#pAvX');if(x)x.onclick=()=>{st.avatar='';save();header();profile('p')};
  sh.querySelector('#snd').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;st.sound=b.dataset.s;sh.querySelectorAll('#snd button').forEach(y=>y.classList.toggle('on',y===b));chime();save()};
  sh.querySelector('#sV').onchange=e=>{st.vol=+e.target.value;chime();save()};
  sh.querySelector('#nOn').onclick=async()=>{if(notifOK()&&PUSH){$('nSt').textContent='Envoi d’un test…';$('nOn').disabled=true;const ok=(await pushSync(true))&&(await pushTest());$('nOn').disabled=false;$('nSt').textContent=ok?'C’est parti. Dans 5 secondes, une vraie notification Plume arrive avec son. Verrouille ton téléphone ou quitte Plume pour la voir.':'Le test n’est pas parti. Vérifie le réseau et réessaie.';if(ok)toast('Notification dans 5 secondes 🔔');return}askNotif(true)};
  sh.querySelector('#pIcs').onclick=()=>exportIcs();{const a=sh.querySelector('#bkA');if(a)a.onclick=()=>bkDlg()}
  sh.querySelector('#pTut').onclick=()=>{close();st.tutSpace=false;setTimeout(agendaTour,300)};
  sh.querySelector('#holT').onclick=e=>{const b=e.target.closest('[data-h]');if(!b)return;st.hol[b.dataset.h]=!st.hol[b.dataset.h];b.classList.toggle('on',st.hol[b.dataset.h]);live()};
  sh.querySelector('#bkS').onclick=async()=>{const t=JSON.stringify(st);try{const dl=window.claude&&await window.claude.use('downloads');if(dl){await dl.save({filename:'sauvegarde-agenda-'+dkey(new Date())+'.json',data:t});toast('Sauvegarde prête');return}}catch(e){if(e&&e.code==='declined')return}try{await navigator.clipboard.writeText(t);toast('Sauvegarde copiée')}catch(e){toast('Sauvegarde impossible ici')}};
  sh.querySelector('#ddp').onclick=()=>{snap();const n=dedupe();save();render();toast(n?n+' doublon'+(n>1?'s':'')+' nettoyé'+(n>1?'s':''):'Aucun doublon','',!!n)};
  sh.querySelector('#bkR').onclick=()=>$('fileBk').click();
  let armed=false;sh.querySelector('#rst').onclick=e=>{const b=e.currentTarget;if(!armed){armed=true;b.textContent='Sûre ? Touche encore';setTimeout(()=>{armed=false;b.textContent='Réinitialiser'},3000);return}snap();try{localStorage.removeItem(KEY)}catch(x){}st=fresh();save();close();location.reload()};
  sh.querySelector('#sOk').onclick=()=>{close();$('sheet').classList.remove('wide')}})}
function notifState(){if(IOS&&!STANDALONE())return 'Sur iPhone, ajoute d’abord Plume à l’écran d’accueil.';try{const p=window.Notification&&Notification.permission;return p==='granted'?(pushOn()?'Activées, même quand Plume est fermée.':'Activées quand Plume est ouverte.'):p==='denied'?'Bloquées dans ton navigateur.':'Avec un son doux, tant que l’app est ouverte.'}catch(e){return'Avec un son doux, tant que l’app est ouverte.'}}
$('av').onclick=()=>profile('p');$('gear').onclick=()=>profile();


/* tutoriel */
const TUT=[
 {t:'Bienvenue dans Plume',p:'Ton agenda à toi. Tout ce qui compte dans ta semaine, au même endroit, doux et clair.',ill:`<div class="mini" style="background:#fff;left:22%;top:26px;font-size:20px;padding:12px 16px">Bonjour</div><div class="mini" style="background:#f9c9cf;right:18%;bottom:24px;animation-delay:.6s">Boutique<br>14h à 20h</div>`,bg:'linear-gradient(135deg,#ffe3ec,#e8e3ff)'},
 {t:'Pose un moment',p:'La flèche est ton outil de base, pour toucher, déplacer et sélectionner. Pour poser un moment, prends le crayon et une couleur, puis glisse dans l’agenda.',ill:`<div class="mini" style="background:#d6f0e2;left:20%;top:30px;width:60%;height:84px">Photo<br>9h à 11h</div>`,bg:'#f6f1eb'},
 {t:'Modifie‑le comme tu veux',p:'Touche un moment pour l’ouvrir. Fais‑le glisser pour le déplacer, étire‑le par le haut ou par le bas. Double touche pour l’effacer. Pour le copier, prends l’outil Dupliquer ou maintiens Alt en le glissant.',ill:`<div class="mini" style="background:#e6dcfb;left:24%;top:22px;width:52%;height:96px">Créer<br>14h à 16h</div><div class="mini" style="background:#2b2232;color:#fff;right:10%;top:56px;animation-delay:.5s">↕ étirer</div>`,bg:'#f6f1eb'},
 {t:'Ce qui revient, posé une fois',p:'Tous les jours, en semaine, certains jours choisis, toutes les 2 semaines, chaque mois, avec une date de fin si tu veux. Ta semaine type est déjà là, avec 30 min de trajet autour du travail.',ill:`<div class="mini" style="background:repeating-linear-gradient(135deg,#efe7dc 0 6px,#f8f3ec 6px 12px);left:24%;top:16px;width:52%;color:#a2917f">Trajet 30 min</div><div class="mini" style="background:#f9c9cf;left:24%;top:50px;width:52%;height:70px;animation-delay:.3s">Boutique · chaque semaine</div>`,bg:'#fff7f9'},
 {t:'Tes tâches en post‑its',p:'Écris ce qui est indispensable, coche quand c’est fait. Ajoute une date et une heure pour qu’on te le rappelle.',ill:`<div class="mini" style="background:#fff3a8;left:16%;top:24px;font:700 20px Caveat,cursive;transform:rotate(-3deg)">Envoyer mes dispos</div><div class="mini" style="background:#ffd6e3;right:14%;bottom:20px;font:700 20px Caveat,cursive;transform:rotate(2deg);animation-delay:.6s">✓ Appeler la banque</div>`,bg:'#f6f1eb'},
 {t:'Ajoute en une phrase',p:'Tape « Musée jeudi 10h 18h » ou « Photo demain 14h 2h » dans la barre du haut, Entrée, c’est posé. Sur Mac, ⌘K pour y aller et ⌘Z pour annuler.',ill:`<div class="mini" style="background:#fff;left:10%;top:36px;width:80%;font-size:14px">＋ Musée jeudi 10h 18h</div><div class="mini" style="background:#e4eefc;left:22%;top:84px;animation-delay:.5s">Jeudi, 10h à 18h</div>`,bg:'#f6f1eb'},

 {t:'Des rappels tout doux',p:'Choisis le son de tes rappels, son volume et le rappel par défaut. Sur ton Mac, installe l’app pour de vraies notifications.',ill:`<div class="mini" style="background:#2b2232;color:#fff;left:18%;top:46px;font-size:14px;padding:10px 14px"><svg style="width:15px;height:15px;vertical-align:-2px;margin-right:6px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/></svg>Boutique, à 14h</div>`,bg:'linear-gradient(135deg,#e8e3ff,#ffe3ec)'},
 {t:'Mon espace',p:'Ton objectif avec ton temps pour toi de la semaine, ce que tu retiens de chaque semaine, et tes photos.',ill:`<div class="mini" style="background:#fff;left:16%;top:26px">Mon objectif · 3h sur 4h</div><div class="mini" style="background:#fff;right:16%;bottom:26px;animation-delay:.5s">Ce que je retiens</div>`,bg:'#f6f1eb'},
 {t:'Ton style',p:'Clair, sombre ou comme ton appareil. Choisis la couleur de l’app et celle de chaque moment, comme tu veux.',ill:`<div class="mini" style="background:#fbf7f2;left:16%;top:30px;width:30%;height:88px">Clair</div><div class="mini" style="background:#1e1922;color:#f4edf6;right:16%;top:30px;width:30%;height:88px;animation-delay:.5s">Sombre</div>`,bg:'linear-gradient(135deg,#ffe3ec,#2a2643)'},
 {t:'Calendrier Apple',p:'Exporte tes moments à venir, leurs rappels et tes tâches datées. Sur iPhone, ouvre le fichier puis « Tout ajouter ».',ill:`<div class="mini" style="background:#fff;left:30%;top:30px;width:40%;height:90px;text-align:center"><span style="display:block;background:#e2557a;color:#fff;border-radius:8px;margin:-6px -9px 6px">déc.</span><span style="font-size:34px">${new Date().getDate()}</span></div>`,bg:'#fff7f9'},
 {t:'Tous tes réglages',p:'Touche la roue en haut pour les retrouver.',list:['Ta photo et ton prénom','Le thème clair, sombre ou comme ton appareil','La couleur de l’app','Le son, le volume et le rappel par défaut','Les alertes sur l’écran','Tes heures de réveil et de coucher','Le temps de trajet','Les jours fériés, ceux d’Alsace‑Moselle et les dates clés','Tes couleurs, avec le bouton +','La vue Jour ou Semaine','L’export vers Calendrier Apple','L’app sur ton Mac','La taille du texte, la police et les animations','La mini fenêtre flottante','Le début et la fin de la journée, le week‑end, le numéro de semaine','La sauvegarde de ton agenda','Revoir ce tutoriel'],bg:'#f6f1eb'}
];

/* ===== accueil guidé : premiers pas ===== */
const SUGG=[['Travail','#f9c6d9'],['Cours','#cfe0ff'],['Sport','#c9efd9'],['Créer','#e3d9ff'],['Rendez‑vous','#ffe1c2'],['Famille','#ffd6e0'],['Repos','#d9eefc'],['Perso','#fff0a8']];
const PAST=['#f9c6d9','#cfe0ff','#c9efd9','#e3d9ff','#ffe1c2','#fff0a8','#d9eefc','#ffd6e0','#e8e0d4'];
let PNAME='';(async()=>{try{const u=await window.claude?.use?.('user');if(!u)return;const me=await u.me();const id=me&&(me.id||me);let n='';if(me&&me.name)n=me.name;else if(u.profiles&&id){const ps=await u.profiles([id]);n=(ps&&ps[id]&&ps[id].name)||''}PNAME=(n||'').trim().split(/\s+/)[0]||'';if(PNAME&&!st.name&&window.onbRedraw&&onbStep===0)onbRedraw()}catch(e){}})();
let onbStep=0;window.onbRedraw=null;
const onbHead=(i,n)=>`<div class="obar">${Array.from({length:n},(_,j)=>`<i class="${j<=i?'on':''}"></i>`).join('')}</div>`;
function onboarding(){onbStep=0;const N=3;
 const draw=()=>{window.onbRedraw=draw;
  if(onbStep===0)sheet(`${onbHead(0,N)}<div class="obig">👋</div><h3>Bienvenue dans Plume</h3><p class="hint" style="margin:-4px 0 16px">Ton agenda à toi, doux et clair. On le règle ensemble en trois petites étapes.</p>
   <div class="prof"><button class="av" id="oAv" aria-label="Ajouter ma photo">${st.avatar?`<img alt="" src="${st.avatar}">`:'+'}</button><div style="flex:1"><div class="f" style="margin:0"><label for="oN">Ton prénom</label><input type="text" id="oN" maxlength="30" value="${esc(st.name||PNAME)}" placeholder="Ton prénom"></div></div></div>
   <p class="hint" style="margin-top:8px">Ta photo est facultative.</p>
   <div class="acts"><button class="btn acc" id="oGo">Continuer</button></div>`,sh=>{
    sh.querySelector('#oAv').onclick=()=>{const n=sh.querySelector('#oN').value.trim();if(n)st.name=n;$('fileAv').click()};
    const go=()=>{const n=sh.querySelector('#oN').value.trim();if(!n){sh.querySelector('#oN').focus();return}st.name=n;save();header();onbStep=1;draw()};
    sh.querySelector('#oGo').onclick=go;sh.querySelector('#oN').onkeydown=e=>{if(e.key==='Enter')go()};setTimeout(()=>sh.querySelector('#oN').focus(),80)});
  else if(onbStep===1){const has=n=>st.cats.some(c=>c.name===n);
   sheet(`${onbHead(1,N)}<h3>Tes couleurs</h3><p class="hint" style="margin:-4px 0 14px">Chaque couleur, c’est une partie de ta vie. Touche celles qui te parlent ou crée les tiennes. Tu pourras tout changer plus tard.</p>
   <div class="ochips" id="oC">${SUGG.map(([n,c])=>`<button data-n="${n}" data-c="${c}" class="${has(n)?'on':''}"><span class="dot" style="background:${c}"></span>${n}</button>`).join('')}${st.cats.filter(c=>!SUGG.some(x=>x[0]===c.name)).map(c=>`<button data-n="${esc(c.name)}" class="on"><span class="dot" style="background:${c.col}"></span>${esc(c.name)}</button>`).join('')}</div>
   <div class="oadd"><input type="text" id="oNew" maxlength="24" placeholder="Une autre, ex. Musée, Boutique…"><button class="btn" id="oAdd">Ajouter</button></div>
   <div class="acts"><button class="btn" id="oBack">Retour</button><button class="btn acc" id="oGo"${st.cats.length?'':' disabled'}>Continuer</button></div>`,sh=>{
    sh.querySelector('#oC').onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;const n=b.dataset.n,i=st.cats.findIndex(c=>c.name===n);
     if(i>=0){if(st.ev.some(x=>x.c===st.cats[i].id))return toast('Cette couleur sert déjà dans ton agenda');st.cats.splice(i,1)}else st.cats.push({id:uid(),name:n,col:b.dataset.c||PAST[st.cats.length%PAST.length],trip:false});save();draw()};
    const add=()=>{const v=sh.querySelector('#oNew').value.trim();if(!v)return;if(!st.cats.some(c=>c.name===v))st.cats.push({id:uid(),name:v,col:PAST[st.cats.length%PAST.length],trip:false});save();draw();setTimeout(()=>{const x=$('oNew');x&&x.focus()},60)};
    sh.querySelector('#oAdd').onclick=add;sh.querySelector('#oNew').onkeydown=e=>{if(e.key==='Enter')add()};
    sh.querySelector('#oBack').onclick=()=>{onbStep=0;draw()};
    sh.querySelector('#oGo').onclick=()=>{if(!st.cats.length)return;st.cur=st.cats[0].id;onbStep=2;draw()}})}
  else{sheet(`${onbHead(2,N)}<h3>Ton rythme</h3><p class="hint" style="margin:-4px 0 6px">Fais glisser la lune pour ton coucher et le soleil pour ton réveil. Ton agenda te montrera ton vrai temps libre.</p><div id="oD"></div>
   <div class="acts"><button class="btn l" id="oSkip">Plus tard</button><button class="btn" id="oBack">Retour</button><button class="btn acc" id="oGo">Terminer</button></div>`,sh=>{
    let b=st.sleep.bed,w=st.sleep.wk;dial(sh.querySelector('#oD'),{bed:b,wake:w,onInput:(nb,nw)=>{b=nb;w=nw},onChange:(nb,nw)=>{b=nb;w=nw}});
    const fin=on=>{if(on){st.sleep.bed=b;st.sleep.wk=w;st.sleep.we=w;st.ui.sleepCal=true}st.onboarded=true;window.onbRedraw=null;save();close();render();setTimeout(agendaTour,350)};
    sh.querySelector('#oGo').onclick=()=>fin(true);sh.querySelector('#oSkip').onclick=()=>fin(false);sh.querySelector('#oBack').onclick=()=>{onbStep=1;draw()}})}};
 draw()}

/* bulles qui guident, posées sur l’app elle‑même */
let COACH=null;
function coach(steps,done){if(COACH)COACH.end(true);let i=0,poll=null,tgt=null;
 const el=document.createElement('div');el.className='coach';el.setAttribute('role','dialog');const ring=document.createElement('div');ring.className='cring';document.body.append(ring,el);
 const vis=x=>x&&x.getClientRects().length&&getComputedStyle(x).visibility!=='hidden';
 const find=s=>typeof s.sel==='function'?s.sel():document.querySelector(s.sel);
 const place=()=>{if(!tgt||!vis(tgt))return;const r=tgt.getBoundingClientRect(),p=8;
  ring.style.cssText=`left:${r.left-p}px;top:${r.top-p}px;width:${r.width+2*p}px;height:${r.height+2*p}px`;
  const bw=el.offsetWidth,bh=el.offsetHeight;let x=Math.min(Math.max(12,r.left+r.width/2-bw/2),innerWidth-bw-12),y;
  if(r.bottom+p+12+bh<innerHeight)y=r.bottom+p+12;else if(r.top-p-12-bh>0)y=r.top-p-12-bh;else{y=Math.min(Math.max(80,r.top),innerHeight-bh-16);if(r.right+p+16+bw<innerWidth)x=r.right+p+16;else if(r.left-p-16-bw>0)x=r.left-p-16-bw;else y=innerHeight-bh-16}
  el.style.left=x+'px';el.style.top=y+'px'};
 const draw=()=>{const s=steps[i];s.before&&s.before();tgt=find(s);if(!vis(tgt)){return next()}
  el.innerHTML=`<div class="cnum">${i+1} / ${steps.length}</div><b>${s.t}</b><p>${s.p}</p>${s.extra?s.extra():''}<div class="cacts"><button class="btn cskip">Passer le guide</button>${s.wait?`<span class="cwait">${s.waitTxt||'À toi de jouer'}</span>`:`<button class="btn pri cnext">${i===steps.length-1?'Terminé':'Suivant'}</button>`}</div>`;
  el.classList.remove('in');void el.offsetWidth;el.classList.add('in');
  el.querySelector('.cskip').onclick=()=>end();const n=el.querySelector('.cnext');if(n)n.onclick=next;s.bind&&s.bind(el);
  clearInterval(poll);if(s.wait)poll=setInterval(()=>{if(s.wait())next()},300);
  const r=tgt.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-40)tgt.scrollIntoView({block:r.height>innerHeight*.6?'start':'center',behavior:'smooth'});
  requestAnimationFrame(place);setTimeout(place,350)};
 const next=()=>{clearInterval(poll);i++;if(i>=steps.length)end();else draw()};
 const end=(silent)=>{clearInterval(poll);el.remove();ring.remove();removeEventListener('resize',place);removeEventListener('scroll',place,true);COACH=null;if(!silent)done&&done()};
 addEventListener('resize',place);addEventListener('scroll',place,true);COACH={end,place};draw()}
function goTab(t){const b=document.querySelector(`#tabs [data-t="${t}"]`);b&&b.click()}
function agendaTour(){goTab('agenda');const n0=st.ev.length;
 coach([
  {sel:'#pal',t:'Ta boîte à outils',p:'La flèche sert à toucher, déplacer et sélectionner. Le crayon sert à dessiner un moment. Prends le crayon.',wait:()=>tool==='pen',waitTxt:'Touche le crayon'},
  {sel:'.cols-w',t:'Choisis une couleur',p:'Tes couleurs sont là. Touche celle du moment que tu veux poser.',before:()=>{},},
  {sel:()=>document.querySelector('.cg'),t:'Pose ton premier moment',p:'Glisse dans l’agenda, de l’heure de début jusqu’à l’heure de fin. Un simple toucher pose une heure.',wait:()=>st.ev.length>n0,waitTxt:'Glisse dans l’agenda'},
  {sel:()=>document.querySelector('.ev.flash')||document.querySelector('.ev'),before:()=>{tool='sel';pal();header()},t:'Bravo',p:'Touche ce moment pour l’ouvrir et ajouter un titre, une note, un rappel ou une répétition. Glisse‑le pour le déplacer, étire‑le par le haut ou par le bas.'},
  {sel:'.qrow .qa',t:'Encore plus vite',p:'Écris ici, par exemple <b>Sport jeudi 18h</b>, et Plume le place tout seul.'},
  {sel:'#addP',t:'Tes tâches',p:'Le petit + ajoute un post‑it. Coche‑le quand c’est fait.'},
  {sel:'#tabs [data-t="space"]',t:'Ton espace',p:'Tes objectifs, ton sommeil et ce que tu retiens de chaque semaine t’attendent ici. Touche Mon espace.',wait:()=>document.body.dataset.tab==='space',waitTxt:'Touche Mon espace'}
 ],()=>{st.tut=true;save();setTimeout(notifInvite,900)});
}
const GEX=[['Faire 2 séances de sport par semaine',{mode:'serie',n:2,per:'w'}],['Finaliser 2 modules de formation',{mode:'list',steps:['Module 1','Module 2']}],['Lire 1 livre ce mois‑ci',{mode:'list',steps:['Choisir le livre','Lire la moitié','Le finir']}],['Vendre mes 3 premières créations',{mode:'serie',n:3,per:'t'}]];
function spaceTour(){if(COACH)COACH.end(true);goTab('space');
 coach([
  {sel:'.goal',t:'Tes objectifs',p:'Deux façons de cocher. <b>Une liste</b>, chaque étape une fois, comme les modules d’une formation. <b>Une série</b>, à cocher chaque fois que tu le fais, comme 2 séances de sport par semaine. Touche un exemple pour l’essayer.',
   extra:()=>`<div class="ochips sm">${GEX.map(([t],j)=>`<button data-x="${j}" class="${st.goals.some(g=>g.txt===t)?'on':''}">${t}</button>`).join('')}</div>`,
   bind:el=>{el.querySelector('.ochips').onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;const[t,o]=GEX[+b.dataset.x],i=st.goals.findIndex(g=>g.txt===t);
    if(i>=0)st.goals.splice(i,1);else st.goals.push({id:uid(),txt:t,type:'steps',mode:o.mode,n:o.n||2,per:o.per||'w',ticks:{},steps:(o.steps||[]).map(x=>({id:uid(),t:x,done:false})),col:''});save();space();b.classList.toggle('on');COACH&&setTimeout(COACH.place,30)}}},
  {sel:'.goal',t:'Coche, avance',p:'Touche un rond pour cocher, l’anneau se remplit. Une série se vide toute seule chaque semaine pour repartir à zéro. Le crayon sert à modifier ou supprimer.'},
  {sel:()=>$('slp').closest('.card'),t:'Ton sommeil',p:'Fais glisser la lune et le soleil. Le centre te dit si tu dors assez, au moins 7 h, et l’arc vert montre l’heure idéale pour t’endormir, entre 22h et 23h.'},
  {sel:'#slHab',t:'Un rythme stable',p:'Coche chaque matin où tu t’es levée à ton heure. Plus tu coches, plus ton rythme devient stable, et c’est ce qui compte le plus pour bien dormir.'},
  {sel:'#slInfo',t:'En savoir plus',p:'Le petit (i) t’explique en quelques mots ce que dit la science sur le sommeil, la sieste et les écrans.'},
  {sel:'#carnet',t:'Mon carnet',p:'Écris ta phrase du jour quand tu veux, autant que tu veux, avec un emoji, une photo et la typo de ton humeur. Le dimanche, ajoute ta phrase de la semaine. Chaque semaine et chaque mois a son carnet, glisse pour les feuilleter.'}
 ],()=>{st.tutSpace=true;save();toast('Tout est prêt, à toi de jouer')});
}

/* bienvenue */
function welcome(){sheet(`<h3>Bienvenue</h3><p style="margin-bottom:14px">Plume, c’est ton agenda à toi. Choisis ton prénom et ta photo, tu pourras tout changer en touchant ta photo en haut.</p>
 <div class="prof"><button class="av" id="wAv" aria-label="Ajouter ma photo">${st.avatar?`<img alt="" src="${st.avatar}">`:'+'}</button><div style="flex:1"><div class="f" style="margin:0"><label for="wN">Prénom</label><input type="text" id="wN" maxlength="30" value="${esc(st.name)}"></div></div></div>
 <div class="f"><label>Son de tes rappels</label><div class="snd" id="wS">${Object.entries(SOUNDS).map(([k,v])=>`<button data-s="${k}" class="${st.sound===k?'on':''}">${v}</button>`).join('')}</div></div>
 <div class="acts"><button class="btn acc" id="wOk">C’est parti</button></div>`,sh=>{
  sh.querySelector('#wAv').onclick=()=>$('fileAv').click();
  sh.querySelector('#wS').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;st.sound=b.dataset.s;sh.querySelectorAll('#wS button').forEach(y=>y.classList.toggle('on',y===b));chime()};
  sh.querySelector('#wOk').onclick=()=>{st.name=$('wN').value.trim()||st.name;st.onboarded=true;save();close();render()}})}

/* Calendrier Apple (.ics) */
const icsD=(k,m)=>k.replace(/-/g,'')+'T'+pad(Math.floor(m/60)%24)+pad(m%60)+'00';
const icsE=t=>String(t||'').replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\n/g,'\\n');
async function exportIcs(){const today=dkey(new Date()),list=st.ev.filter(e=>isRec(e)?!(e.rep.until&&e.rep.until<today):e.date>=today);
 const n=new Date(),stamp=n.getUTCFullYear()+pad(n.getUTCMonth()+1)+pad(n.getUTCDate())+'T'+pad(n.getUTCHours())+pad(n.getUTCMinutes())+'00Z';
 const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Agenda//FR','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:'+icsE('Agenda '+(st.name||''))];
 list.forEach(e=>{const c=cat(e.c),end=e.e>=1440?icsD(dkey(addD(pd(e.date),1)),0):icsD(e.date,e.e);
  L.push('BEGIN:VEVENT','UID:'+e.id+'@agenda','DTSTAMP:'+stamp,'DTSTART:'+icsD(e.date,e.s),'DTEND:'+end,'SUMMARY:'+icsE(e.t||c.name));
  const desc=[e.n,...(e.links||[]).map(l=>(l.t?l.t+' ':'')+l.u)].filter(Boolean).join('\n');if(desc)L.push('DESCRIPTION:'+icsE(desc));
  if((e.links||[])[0]&&okUrl(e.links[0].u))L.push('URL:'+e.links[0].u);
  (e.more||[]).forEach(x=>L.push('RDATE:'+icsD(x,e.s)));
  if(hasPat(e)){const r=e.rep,BD=['MO','TU','WE','TH','FR','SA','SU'];let R='RRULE:FREQ='+{d:'DAILY',wd:'WEEKLY',w:'WEEKLY',m:'MONTHLY',y:'YEARLY'}[r.f];
   if((r.i||1)>1)R+=';INTERVAL='+r.i;if(r.f==='wd')R+=';BYDAY=MO,TU,WE,TH,FR';if(r.f==='w')R+=';BYDAY='+(r.days&&r.days.length?r.days:[wd(pd(e.date))]).slice().sort().map(i=>BD[i]).join(',');
   if(r.until)R+=';UNTIL='+r.until.replace(/-/g,'')+'T235900';else if(r.count)R+=';COUNT='+r.count;L.push(R);(e.ex||[]).forEach(x=>L.push('EXDATE:'+icsD(x,e.s)))}
  remsOf(e).forEach(r=>L.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+icsE(e.t||c.name),'TRIGGER:-PT'+r+'M','END:VALARM'));
  L.push('END:VEVENT')});
 st.posts.filter(p=>p.due&&!p.done&&p.txt).forEach(p=>{L.push('BEGIN:VTODO','UID:'+p.id+'@agenda','DTSTAMP:'+stamp,'SUMMARY:'+icsE(p.txt),p.time?'DUE:'+icsD(p.due,fromT(p.time)):'DUE;VALUE=DATE:'+p.due.replace(/-/g,''));if(p.time)L.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+icsE(p.txt),'TRIGGER:PT0M','END:VALARM');L.push('END:VTODO')});
 L.push('END:VCALENDAR');const text=L.map(l=>l.length>74?l.match(/.{1,73}/g).join('\r\n '):l).join('\r\n');
 try{const dl=window.claude&&await window.claude.use('downloads');if(dl){await dl.save({filename:'agenda-'+(st.name||'moi').toLowerCase()+'.ics',data:text});toast('Ouvre le fichier, puis « Tout ajouter » dans Calendrier');return}}catch(e){if(e&&e.code==='declined')return}
 try{await navigator.clipboard.writeText(text);toast('Copié, colle‑le dans un fichier .ics')}catch(e){toast('Export impossible ici')}}

/* rappels quand l'app est ouverte */
const fired=new Set((()=>{try{return JSON.parse(localStorage.getItem('plume-fired')||'[]')}catch(e){return[]}})());const fire=k=>{fired.add(k);try{localStorage.setItem('plume-fired',JSON.stringify([...fired].slice(-200)))}catch(e){}};
let desk=null;
(async()=>{try{const C=window.claude;if(!C||!C.use)return;desk=await C.use('desktop');
 if(desk&&desk.window){document.body.classList.add('mac');
  desk.window.setOptions(winOpts()).catch(()=>{});
  desk.app.dock.setIcon(drawIcon()).catch(()=>{});badge();tray()}}catch(e){}})();
function drawIcon(){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');
 const g=x.createLinearGradient(0,0,512,512);g.addColorStop(0,'#fff1f6');g.addColorStop(1,'#ece8ff');x.fillStyle=g;x.beginPath();x.roundRect(16,16,480,480,112);x.fill();
 x.save();x.translate(56,40);x.scale(3.3,3.3);const f=new Path2D('M84 14C52 18 30 44 28 78c0 6 1 12 3 17 6-3 12-8 17-14 4 5 6 10 7 15 22-12 36-36 38-62 1-8-2-16-9-20z');
 const fg=x.createLinearGradient(20,10,100,100);fg.addColorStop(0,'#ff9fc2');fg.addColorStop(1,'#a99cff');x.fillStyle=fg;x.fill(f);x.strokeStyle='#fff';x.lineWidth=3.5;x.lineCap='round';x.beginPath();x.moveTo(78,26);x.bezierCurveTo(62,44,46,66,22,106);x.stroke();x.restore();
 return c.toDataURL('image/png')}
function drawIconOld(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
 const g=x.createLinearGradient(0,0,256,256);g.addColorStop(0,'#ffd0e0');g.addColorStop(1,'#d6cdfd');x.fillStyle=g;x.beginPath();x.roundRect(8,8,240,240,56);x.fill();
 x.fillStyle='#fff';x.beginPath();x.roundRect(44,52,168,160,30);x.fill();x.fillStyle='#e2557a';x.beginPath();x.roundRect(44,52,168,44,[30,30,0,0]);x.fill();
 x.fillStyle='#2b2232';x.font='800 84px ui-rounded,-apple-system,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(String(new Date().getDate()),128,158);
 return c.toDataURL('image/png')}
function trayIcon(){const c=document.createElement('canvas');c.width=c.height=36;const x=c.getContext('2d');x.fillStyle='#000';x.beginPath();x.roundRect(4,7,28,25,6);x.fill();x.globalCompositeOperation='destination-out';x.fillRect(4,14,28,2.5);x.beginPath();x.arc(18,23,4,0,7);x.fill();x.globalCompositeOperation='source-over';x.fillRect(10,3,3,8);x.fillRect(23,3,3,8);return c.toDataURL('image/png')}
let trayIc=null,trayKey='';
async function tray(){try{if(!desk||!desk.tray)return;const n=new Date(),nm=n.getHours()*60+n.getMinutes(),k=dkey(n);
 const today=occ(k),cur=today.find(e=>e.s<=nm&&e.e>nm),nx=today.find(e=>e.s>nm);
 const title=cur?(cur.t||cat(cur.c).name)+' jusqu’à '+fm(cur.e):nx?(nx.t||cat(nx.c).name)+' '+fm(nx.s):'Libre';
 const items=today.map(e=>({label:fm(e.s)+' à '+fm(e.e)+'  '+(e.t||cat(e.c).name),enabled:false}));
 const left=st.posts.filter(p=>!p.done&&p.txt);
 const menu=[...(items.length?items:[{label:'Rien de prévu aujourd’hui',enabled:false}]),{type:'separator'},...(left.length?[{label:left.length+' tâche'+(left.length>1?'s':'')+' à faire',enabled:false}]:[]),{label:'Ouvrir mon agenda',click:()=>desk.window.show().catch(()=>{})}];
 const key=title+JSON.stringify(menu.map(m=>m.label));if(key===trayKey)return;trayKey=key;trayIc=trayIc||trayIcon();
 await desk.tray.set({icon:trayIc,title:title.slice(0,30),toolTip:'Ton prochain moment',menu})}catch(e){}}
function badge(){try{if(desk&&desk.app){const n=st.posts.filter(p=>!p.done&&p.txt).length;desk.app.dock.setBadge(n?String(n):'').catch(()=>{})}}catch(e){}}
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const STANDALONE=()=>!!(navigator.standalone||matchMedia('(display-mode: standalone)').matches);
const notifOK=()=>{try{return window.Notification&&Notification.permission==='granted'}catch(e){return false}};
async function showNote(title,body,tag){try{if(desk&&desk.notification){await desk.notification.show({body:title+', '+body});return true}}catch(e){}
 if(!notifOK())return false;const o={body,tag:tag||undefined,icon:'icons/icon-192.png',badge:'icons/icon-192.png',lang:'fr',renotify:!!tag};
 try{if(navigator.serviceWorker&&navigator.serviceWorker.controller){const r=await navigator.serviceWorker.ready;await r.showNotification(title,o);return true}}catch(e){}
 try{new Notification(title,o);return true}catch(e){return false}}
async function askNotif(fromUser){const set=t=>{const x=$('nSt');if(x)x.textContent=t};
 if(desk&&desk.permissions){try{const r=await desk.permissions.request(['notifications']);set(r.notifications==='granted'?'Activées sur ton Mac.':'Refusées. Tu peux les réactiver dans les permissions de l’app.');if(r.notifications==='granted')showNote('C’est prêt','Tes rappels arriveront ici, tout en douceur.')}catch(e){}return}
 if(IOS&&!STANDALONE()){sheet(`<div class="wipe"><div class="wico" style="background:color-mix(in srgb,var(--acc) 14%,transparent);color:var(--acc)">${I.bell}</div><h3>Une étape avant les rappels</h3><p class="hint">Sur iPhone, les notifications marchent quand Plume est sur ton écran d’accueil. Dans Safari, touche le bouton Partager, puis « Sur l’écran d’accueil ». Ouvre ensuite Plume depuis sa nouvelle icône et reviens ici.</p><div class="acts"><button class="btn pri" id="nOk">J’ai compris</button></div></div>`,sh=>sh.querySelector('#nOk').onclick=close);return}
 if(!('Notification' in window)){set('Ici, ton navigateur ne permet pas les notifications. Exporte vers Calendrier Apple pour des rappels même app fermée.');return}
 try{const r=await Notification.requestPermission();set(notifState());if(r==='granted'){st.ui.notifAsked=true;save();const ok=await pushSync(true);set(notifState());showNote('C’est prêt',ok?'Tes rappels arriveront ici, même app fermée.':'Tes rappels s’afficheront ici, avec un son doux.')}else if(r==='denied')set(IOS?'Bloquées. Pour les réactiver, va dans Réglages, Notifications, Plume.':'Bloquées. Tu peux les réactiver dans les réglages du site.')}catch(e){set('Ici, ton navigateur ne permet pas les notifications.')}}
/* rappels même app fermée, via le petit service Plume (Cloudflare, gratuit) */
const PUSH=window.PLUME_PUSH&&window.PLUME_PUSH.url?window.PLUME_PUSH:null;
/* ---------- Courses ---------- */
const sEur=n=>n==null||isNaN(n)?'':(Math.round(n*100)/100).toLocaleString('fr-FR',{style:'currency',currency:'EUR'});
const SHOPW=PUSH&&PUSH.url?PUSH.url.replace(/\/sync$/,'').replace(/\/$/,''):'';

const SHOP_SITES=[['DM','https://www.dm.de/search?query='],['Lidl','https://www.lidl.fr/q/search?q='],['Leclerc','https://www.e.leclerc/recherche?q='],['Woolworth','https://woolworth.de/prospekt',1],['Penny','https://www.penny.de/angebote',1]];
const STORES=[['dm','DM'],['leclerc','Leclerc'],['lidl','Lidl'],['aldi','Aldi'],['carrefour','Carrefour'],['auchan','Auchan'],['intermarche','Intermarché'],['monoprix','Monoprix'],['action','Action'],['amazon','Amazon'],['rossmann','Rossmann'],['sephora','Sephora']];
let shopF='',shopGotOpen=false;
const SHOP_BASE=[{"n": "dmBio Huile d'olive vierge extra, 750 ml", "p": 6.95, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1775776295/assets/pas/images/b806c71e-612f-40e2-9e58-e584fb1a3968/dmbio-natives-olivenoel-extra", "u": "https://www.dm.de/p/d/1459848/dmbio-natives-olivenoel-extra"}, {"n": "Dein Bestes Litière agglomérante ultra, 6 l", "p": 3.25, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1785365160/assets/pas/images/c28fd8f7-0936-49e4-ab6a-adf932c949c9/dein-bestes-katzenstreu-klumpstreu-ultra", "u": "https://www.dm.de/p/d/1046431/dein-bestes-katzenstreu-klumpstreu-ultra"}, {"n": "Dein Bestes Croquettes chat sensitive volaille, 750 g", "p": 1.75, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1747453177/assets/pas/images/d1949df3-571f-4f97-b623-01a069c48572/dein-bestes-trockenfutter-katze-sensitive-mit-gefluegel", "u": "https://www.dm.de/p/d/1574820/dein-bestes-trockenfutter-katze-sensitive-mit-gefluegel"}, {"n": "Mouson Crème hydratante, 75 ml", "p": 2.45, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1747488738/assets/pas/images/db310fea-777a-4e5f-9797-d8e44b543e49/mouson-feuchtigkeitscreme-mouson", "u": "https://www.dm.de/p/d/1008271/mouson-feuchtigkeitscreme-mouson"}, {"n": "Dontodent Dentifrice Complete Care & Protect, 75 ml", "p": 1.95, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1774993303/assets/pas/images/582a8471-64d6-4612-8030-3eac32efee37/dontodent-zahnpasta-complete-care-und-protect", "u": "https://www.dm.de/p/d/3126805/dontodent-zahnpasta-complete-care-und-protect"}, {"n": "Oral-B Dentifrice 3D White Luxe Perfection, 75 ml", "p": 3.95, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1779492629/assets/pas/images/f0262433-15df-4a89-a02d-5ccca0b45e8b/oral-b-zahnpasta-3d-white-luxe-perfection", "u": "https://www.dm.de/p/d/3088278/oral-b-zahnpasta-3d-white-luxe-perfection"}, {"n": "Borotalco Déo spray Soft Flower, 150 ml", "p": 4.45, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1747515410/assets/pas/images/1153dba4-4d99-4da3-a931-8a1c8b2050c9/borotalco-deospray-soft-flower", "u": "https://www.dm.de/p/d/1914782/borotalco-deospray-soft-flower"}, {"n": "Jean&Len Gel douche mangue maracuja, 250 ml", "p": 2.75, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1774309880/assets/pas/images/f9f33234-5d01-4d78-9b9c-18f203483546/jean-und-len-duschgel-mango-maracuja", "u": "https://www.dm.de/p/d/1409914/jean-und-len-duschgel-mango-maracuja"}, {"n": "alverde Eyeliner liquide 10 Black, 2,5 ml", "p": 2.75, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1747487734/assets/pas/images/2d9b8838-1120-4a59-9d3d-c4581d33098f/alverde-naturkosmetik-liquid-eyeliner-10-black", "u": "https://www.dm.de/p/d/3049864/alverde-naturkosmetik-liquid-eyeliner-10-black"}, {"n": "Zewa Papier toilette Just1 4 plis, 4 rouleaux", "p": 3.95, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1758499242/assets/pas/images/a0c810f5-707f-4ef7-a43e-0b899a0c664f/zewa-toilettenpapier-just1-4-lagig-4x99-blatt", "u": "https://www.dm.de/p/d/3098293/zewa-toilettenpapier-just1-4-lagig-4x99-blatt"}, {"n": "Saugstark&Sicher Essuie-tout Classic 3 plis, 4 rouleaux", "p": 2.65, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1761689963/assets/pas/images/8abc91bb-da2d-4f4a-827d-c2641a7f318b/saugstark-und-sicher-kuechentuecher-classic-3-lagig-4x64-blatt", "u": "https://www.dm.de/p/d/1556996/saugstark-und-sicher-kuechentuecher-classic-3-lagig-4x64-blatt"}, {"n": "nordesign Éponge vaisselle coco, lot de 2", "p": 2.95, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1772494024/assets/pas/images/decf7068-3dff-4160-8982-e9d9cf7b1c5a/nordesign-geschirrschwamm-kokos", "u": "https://www.dm.de/p/d/1689105/nordesign-geschirrschwamm-kokos"}, {"n": "Denkmit Liquide vaisselle citron, 1 l", "p": 0.85, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1790201068/assets/pas/images/e8514ec5-c34a-4781-81bf-d13d9d36daf0/denkmit-spuelmittel-zitronenfrische", "u": "https://www.dm.de/p/d/3158235/denkmit-spuelmittel-zitronenfrische"}, {"n": "Denkmit Lessive couleurs, 22 lavages", "p": 4.45, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1793666921/assets/pas/images/009a0d11-96de-4a1f-82d8-d8edc1e5a4db/denkmit-colorwaschmittel", "u": "https://www.dm.de/p/d/1586765/denkmit-colorwaschmittel"}, {"n": "Vernel Adoucissant Aromathérapie magnolia, 46 lavages", "p": 2.75, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1776251954/assets/pas/images/0bb28672-789a-4e97-a635-1971564faf2a/vernel-weichspueler-aromatherapie-bezaubernde-magnolie-46wl", "u": "https://www.dm.de/p/d/3119178/vernel-weichspueler-aromatherapie-bezaubernde-magnolie-46wl"}, {"n": "Denkmit Adoucissant Touch of Brazil, 40 lavages", "p": 1.25, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1789083208/assets/pas/images/46526d61-b307-4c60-81c6-9531fb62e64d/denkmit-weichspueler-touch-of-brazil-40wl", "u": "https://www.dm.de/p/d/3146719/denkmit-weichspueler-touch-of-brazil-40wl"}];
function shopSeed(S){if((S.seeded||0)>=SHOP_BASE.length)return;S.seeded=SHOP_BASE.length;const t=Date.now(),gone=S.gone||[];SHOP_BASE.forEach((x,i)=>{if(!gone.includes(x.u)&&!S.items.some(y=>y.u===x.u))S.items.push({id:uid(),...x,q:1,cart:false,got:false,at:t-i})})}
function shopSt(){if(!st.shop)st.shop={items:[],key:''};const S=st.shop;if(!S.items)S.items=[];return S}
const shopOn=()=>{const S=shopSt();return S.on===undefined?(!!window.PLUME_ADMIN||/^marion/i.test((st.name||'').trim())||/marion/i.test(window.PLUME_ACCOUNT||'')):!!S.on};
function shopKey(){const S=shopSt();if(!S.key){const a=crypto.getRandomValues(new Uint8Array(18));S.key='pl'+[...a].map(x=>x.toString(36).padStart(2,'0')).join('').slice(0,30);save()}return S.key}
function shopTotals(){const L=shopSt().items.filter(x=>x.cart);let all=0,left=0,unk=0;const by={};L.forEach(x=>{const v=(x.p||0)*(x.q||1);if(x.p==null&&!x.got)unk++;all+=v;if(!x.got){left+=v;by[x.s||'Autre']=(by[x.s||'Autre']||0)+v}});return{all,left,unk,by,n:L.filter(x=>!x.got).reduce((a,x)=>a+(x.q||1),0)}}
let shopQ='',shopNew=null,shopRank=null;
const shopOrd=(a,b)=>a==='DM'?-1:b==='DM'?1:a.localeCompare(b,'fr');
const APPVER={n:'2.7',d:'9 déc. 2026, 23h56'};
const SIMC=new Map();
const shopPic=x=>x.img?`<img alt="" src="${esc(x.img)}" referrerpolicy="no-referrer" onerror="this.replaceWith(Object.assign(document.createElement('i'),{className:'noimg',textContent:'🛍️'}))">`:'<i class="noimg">🛍️</i>';
function shopRow(x){return `<li class="sitem${x.got?' got':''}${shopNew===x.id?' snew':''}" data-i="${x.id}"><button class="sck" data-a="got" aria-label="${x.got?'Remettre dans le panier':'Marquer acheté'}"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></button><div class="spic" data-a="edit">${shopPic(x)}</div><div class="sinfo" data-a="edit"><b>${esc(x.n)}</b><small>${x.p!=null?sEur(x.p)+' l’unité':'prix à compléter'}</small></div><div class="sctl">${x.got?'':`<div class="sqty"><button data-a="minus" aria-label="${(x.q||1)<=1?'Retirer du panier':'Un de moins'}">−</button><span>${x.q||1}</span><button data-a="plus" aria-label="Un de plus">+</button></div>`}<b class="ssum">${x.p!=null?sEur(x.p*(x.q||1)):'–'}</b></div></li>`}
let shopAnc=null;
function shopUI(){const C=$('shopC');if(!C)return;const S=shopSt(),on=shopOn();C.hidden=!on;if(!on)return;if((S.seeded||0)<SHOP_BASE.length){shopSeed(S);save()}
 const ancSel=shopAnc;shopAnc=null;const ancEl=ancSel&&C.querySelector(ancSel),ancY=ancEl?ancEl.getBoundingClientRect().top:0;
 const y=scrollY,foc=document.activeElement&&document.activeElement.id==='shQ',ss=foc?[$('shQ').selectionStart,$('shQ').selectionEnd]:null;
 const T=shopTotals(),stores=[...new Set(S.items.map(x=>x.s||'Autre'))].sort(shopOrd);if(shopF&&!stores.includes(shopF))shopF='';
 const F=x=>!shopF||(x.s||'Autre')===shopF,q=strip(shopQ.trim()),Q=x=>!q||strip(x.n+' '+(x.s||'')).includes(q);
 const cart=S.items.filter(x=>x.cart&&!x.got&&F(x)),got=S.items.filter(x=>x.cart&&x.got&&F(x)),lib=S.items.filter(x=>F(x)&&Q(x));if(!shopRank){shopRank=new Map([...S.items].sort((a,b)=>(b.used||0)-(a.used||0)||b.at-a.at).map((x,i)=>[x.id,i]))}lib.sort((a,b)=>(shopRank.has(a.id)?shopRank.get(a.id):-1-a.at/1e13)-(shopRank.has(b.id)?shopRank.get(b.id):-1-b.at/1e13));
 const groups={};cart.forEach(x=>(groups[x.s||'Autre']=groups[x.s||'Autre']||[]).push(x));const gk=Object.keys(groups).sort(shopOrd);
 const allGot=!cart.length&&got.length;
 C.innerHTML=`<h2>Mes courses <span class="sp"></span><button class="ib" id="shExt" aria-label="Ajouter depuis Chrome" title="Ajouter depuis Chrome"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg></button><button class="btn" id="shAdd" style="min-height:34px;padding:6px 12px;background:var(--glass)">+ Article</button></h2>
 ${T.n||allGot?`<div class="stot${T.n?'':' z'}"><div class="stl"><small>${allGot?'Tout est acheté':'Mon panier'}</small><b>${sEur(allGot?T.all:T.left)}</b></div><div class="str"><small>${T.n?T.n+' article'+(T.n>1?'s':''):allGot?got.length+' produit'+(got.length>1?'s':'')+' achetés':'vide'}${T.unk?' · '+T.unk+' sans prix':''}</small>${T.all>T.left&&!allGot?`<small>${sEur(T.all-T.left)} déjà dans le sac</small>`:''}</div>${gk.length>1||Object.keys(T.by).length>1?`<div class="sby">${Object.entries(T.by).sort((a,b)=>shopOrd(a[0],b[0])).map(([k,v])=>`<span>${esc(k)} ${sEur(v)}</span>`).join('')}</div>`:''}</div>`:''}
 ${T.n?`<button class="btn slivego" id="shLive"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6"/><circle cx="10" cy="20.5" r="1"/><circle cx="17" cy="20.5" r="1"/></svg>Mode magasin, je coche en direct</button>`:''}
 ${shopListsHTML(S)}
 ${cart.length?gk.map(k=>`${gk.length>1?`<h4 class="sgh">${esc(k)}<small>${groups[k].reduce((a,x)=>a+(x.q||1),0)} · ${sEur(groups[k].reduce((a,x)=>a+(x.p||0)*(x.q||1),0))}</small></h4>`:''}<ul class="slist">${groups[k].map(shopRow).join('')}</ul>`).join(''):allGot?'':`<p class="sempty">Panier vide. Touche un produit plus bas pour l’ajouter.</p>`}
 ${got.length?`<details class="sgot"${shopGotOpen||allGot?' open':''}><summary>Dans le sac <span>${got.length}</span></summary><ul class="slist">${got.map(shopRow).join('')}</ul></details>`:''}
 ${S.items.some(x=>x.cart)?`<button class="btn sdone${allGot?' fin':''}" id="shDone">${allGot?'Courses terminées ✓':'Vider le panier'}</button>`:''}
 <div class="slibw"><h3 class="slibh">Mes produits <small>${S.items.length}</small></h3>
 <form class="sdm" id="shDm" role="search"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input type="search" id="shQ" value="${esc(shopQ)}" placeholder="Chercher un produit" enterkeyhint="search" autocomplete="off"></form>
 <div class="ssites"><small>${shopQ.trim()?'Chercher « '+esc(shopQ.trim())+' » sur':'Sites'}</small>${SHOP_SITES.map(([n,u,pr])=>`<a class="ssite" href="${pr?u:u+encodeURIComponent(shopQ.trim())}" target="_blank" rel="noopener"${pr?' title="Prospekt, pas de recherche en ligne"':''}>${n}${pr?' <i>prospekt</i>':''} ↗</a>`).join('')}</div>
 ${stores.length>1?`<div class="sstores">${['',...stores].map(s=>`<button data-f="${esc(s)}" class="${shopF===s?'on':''}">${s?esc(s):'Tous'}</button>`).join('')}</div>`:''}
 ${lib.length?`<div class="slib">${lib.map(x=>`<button class="stile${x.cart&&!x.got?' inc':''}" data-i="${x.id}" aria-label="${x.cart&&!x.got?'Enlever '+esc(x.n)+' du panier':'Mettre '+esc(x.n)+' au panier'}">${shopPic(x)}<i class="splus">${x.cart&&!x.got?'✓'+((x.q||1)>1?' ×'+x.q:''):'+'}</i><span>${esc(x.n)}</span><small>${x.p!=null?sEur(x.p):''}${x.p!=null&&stores.length>1?' · ':''}${stores.length>1?esc(x.s||''):''}</small></button>`).join('')}</div><p class="hint stip">Touche pour mettre au panier, retouche pour l’enlever. Appui long pour modifier.</p>`:q?`<p class="sempty">Rien de tel dans tes produits. Cherche‑le sur un site ci‑dessus, ou <button class="lnkb" id="shAddQ">ajoute‑le</button>.</p>`:`<p class="sempty">Ajoute ton premier produit avec + Article.</p>`}</div>`;
 C.querySelectorAll('img[src]').forEach(im=>{const k=(im.closest('.sitem')?'r':'t')+im.getAttribute('src'),o=SIMC.get(k);if(o&&o!==im&&!o.isConnected&&o.complete&&o.naturalWidth){im.replaceWith(o)}else SIMC.set(k,im)});
 shopNew=null;if(foc){const i=$('shQ');i.focus({preventScroll:true});try{i.setSelectionRange(ss[0],ss[1])}catch(e){}}
 if(Math.abs(scrollY-y)>1)scrollTo({top:y,behavior:'instant'});const a2=ancSel&&C.querySelector(ancSel);if(a2){const d=a2.getBoundingClientRect().top-ancY;if(Math.abs(d)>1)scrollTo({top:scrollY+d,behavior:'instant'})}}
function shopListsHTML(S){const L=S.lists||[];const tot=l=>l.items.reduce((a,r)=>{const x=S.items.find(i=>i.id===r.id);return a+(x&&x.p!=null?x.p*r.q:0)},0);
 return `<div class="slists"><div class="slh"><small>Mes listes</small></div><div class="slrow">${L.map(l=>{const n=l.items.filter(r=>S.items.some(i=>i.id===r.id)).length;return `<div class="slst" data-l="${l.id}"><button class="slgo" data-a="lgo"><b>${esc(l.n)}</b><small>${n} produit${n>1?'s':''} · ${sEur(tot(l))}</small><i>Au panier</i></button><button class="sled" data-a="led" aria-label="Modifier la liste ${esc(l.n)}"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></button></div>`}).join('')}<button class="slst snewl" id="shList"><b>+ Nouvelle liste</b><small>ex. Courses du mois</small></button></div></div>`}
function shopListAdd(l){const S=shopSt();snap();let n=0;l.items.forEach(r=>{const x=S.items.find(i=>i.id===r.id);if(!x)return;if(x.cart&&!x.got)x.q=Math.max(x.q||1,r.q);else{x.cart=true;x.got=false;x.q=r.q}x.used=(x.used||0)+1;n++});save();shopUI();chime('bulle');toast(n?l.n+' au panier, '+n+' produit'+(n>1?'s':''):'Cette liste est vide','',!!n)}
function shopListEdit(l){const S=shopSt(),isNew=!l;l=l?JSON.parse(JSON.stringify(l)):{id:uid(),n:'',items:[]};const sel=new Map(l.items.map(r=>[r.id,r.q]));
 const all=[...S.items].sort((a,b)=>shopOrd(a.s||'Autre',b.s||'Autre')||a.n.localeCompare(b.n,'fr'));
 const rows=()=>all.map(x=>{const q=sel.get(x.id)||0;return `<li class="lpk${q?' on':''}" data-i="${x.id}"><button class="lpc" data-a="tog" aria-label="${q?'Retirer':'Ajouter'}">${q?'✓':''}</button><span class="spic">${shopPic(x)}</span><span class="lpn" data-a="tog"><b>${esc(x.n)}</b><small>${esc(x.s||'')}${x.p!=null?' · '+sEur(x.p):''}</small></span>${q?`<span class="sqty"><button data-a="m">−</button><span>${q}</span><button data-a="p">+</button></span>`:''}</li>`}).join('');
 const sum=()=>{let t=0,c=0;sel.forEach((q,id)=>{const x=S.items.find(i=>i.id===id);if(x){c++;if(x.p!=null)t+=x.p*q}});return c+' produit'+(c>1?'s':'')+' · '+sEur(t)};
 sheet(`<h3>${isNew?'Nouvelle liste':'Modifier la liste'}</h3><div class="f"><label for="lN">Nom</label><input type="text" id="lN" maxlength="40" value="${esc(l.n)}" placeholder="Courses du mois"></div>
 <div class="lpbar"><small id="lSum">${sum()}</small>${S.items.some(x=>x.cart&&!x.got)?'<button class="lnkb" id="lCart">Prendre mon panier actuel</button>':''}</div>
 <ul class="lpl" id="lPk">${rows()}</ul>
 <div class="acts">${isNew?'':'<button class="btn danger l" id="lDel">Supprimer</button>'}<button class="btn pri" id="lOk">Enregistrer</button></div>`,sh=>{
  const pk=sh.querySelector('#lPk'),re=()=>{const y=pk.scrollTop;pk.innerHTML=rows();pk.scrollTop=y;sh.querySelector('#lSum').textContent=sum()};
  pk.onclick=e=>{const li=e.target.closest('.lpk'),a=e.target.closest('[data-a]');if(!li||!a)return;const id=li.dataset.i,q=sel.get(id)||0;
   if(a.dataset.a==='tog'){if(q)sel.delete(id);else sel.set(id,1)}if(a.dataset.a==='p')sel.set(id,Math.min(99,q+1));if(a.dataset.a==='m'){if(q<=1)sel.delete(id);else sel.set(id,q-1)}re()};
  const lc=sh.querySelector('#lCart');if(lc)lc.onclick=()=>{S.items.filter(x=>x.cart&&!x.got).forEach(x=>sel.set(x.id,x.q||1));re()};
  sh.querySelector('#lOk').onclick=()=>{const n=sh.querySelector('#lN').value.trim();if(!n){sh.querySelector('#lN').focus();return}if(!sel.size){toast('Choisis au moins un produit');return}
   snap();l.n=n;l.items=[...sel].map(([id,q])=>({id,q}));S.lists=S.lists||[];const i=S.lists.findIndex(x=>x.id===l.id);if(i>=0)S.lists[i]=l;else S.lists.push(l);save();close();shopUI();toast(isNew?'Liste « '+n+' » créée':'Liste enregistrée')};
  if(!isNew)sh.querySelector('#lDel').onclick=()=>{snap();S.lists=(S.lists||[]).filter(x=>x.id!==l.id);save();close();shopUI();toast('Liste supprimée','',true)};
  if(isNew)setTimeout(()=>sh.querySelector('#lN').focus(),60)})}
let shopLiveF='',wakeL=null;
async function shopWake(on){try{if(on&&'wakeLock' in navigator&&!wakeL){wakeL=await navigator.wakeLock.request('screen');wakeL.addEventListener('release',()=>wakeL=null)}if(!on&&wakeL){await wakeL.release();wakeL=null}}catch(e){}}
function shopLive(){let L=$('shopLive');if(!L){L=document.createElement('div');L.id='shopLive';L.setAttribute('role','dialog');L.setAttribute('aria-label','Mode magasin');document.body.appendChild(L);
  L.addEventListener('click',e=>{const S=shopSt(),t=e.target;
   if(t.closest('#lvX')){shopLiveClose();return}
   if(t.closest('#lvFin')){snap();S.items.forEach(x=>{if(x.cart){x.cart=false;x.got=false;x.q=1}});save();shopLiveClose();shopUI();chime('bulle');toast('Courses terminées, bravo','',true);return}
   const f=t.closest('[data-lf]');if(f){shopLiveF=f.dataset.lf;shopLiveDraw();return}
   const r=t.closest('.lvi');if(r){const x=S.items.find(i=>i.id===r.dataset.i);if(!x)return;snap();x.got=!x.got;if(x.got){x.used=(x.used||0)+1;chime('bulle')}try{navigator.vibrate&&navigator.vibrate(x.got?[10,40,10]:8)}catch(_){}save();r.classList.add(x.got?'pop':'unpop');setTimeout(()=>{shopLiveDraw();shopUI()},x.got?260:0)}});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&$('shopLive')&&$('shopLive').classList.contains('on'))shopWake(true)})}
 shopLiveDraw();L.classList.add('on');document.body.classList.add('live-on');shopWake(true);history.pushState({live:1},'');}
function shopLiveClose(){const L=$('shopLive');if(!L)return;L.classList.remove('on');document.body.classList.remove('live-on');shopWake(false);if(history.state&&history.state.live)history.back()}
addEventListener('popstate',()=>{const L=$('shopLive');if(L&&L.classList.contains('on')){L.classList.remove('on');document.body.classList.remove('live-on');shopWake(false)}});
function shopLiveDraw(){const L=$('shopLive');if(!L)return;const S=shopSt(),all=S.items.filter(x=>x.cart),stores=[...new Set(all.map(x=>x.s||'Autre'))].sort(shopOrd);if(shopLiveF&&!stores.includes(shopLiveF))shopLiveF='';
 const F=x=>!shopLiveF||(x.s||'Autre')===shopLiveF,todo=all.filter(x=>!x.got&&F(x)),done=all.filter(x=>x.got&&F(x));
 const left=all.filter(x=>!x.got).reduce((a,x)=>a+(x.p||0)*(x.q||1),0),paid=all.filter(x=>x.got).reduce((a,x)=>a+(x.p||0)*(x.q||1),0),n=all.length,k=all.filter(x=>x.got).length;
 const row=x=>`<li class="lvi${x.got?' got':''}" data-i="${x.id}"><span class="lvck"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span><span class="spic">${shopPic(x)}</span><span class="lvt"><b>${esc(x.n)}</b><small>${(x.q||1)>1?'<em>× '+x.q+'</em> ':''}${x.p!=null?sEur(x.p*(x.q||1)):''}${stores.length>1&&!shopLiveF?' · '+esc(x.s||''):''}</small></span></li>`;
 L.innerHTML=`<div class="lvh"><button class="ib" id="lvX" aria-label="Fermer le mode magasin"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button><div class="lvtt"><small>En magasin</small><b>${k} / ${n} dans le sac</b></div><div class="lvsum"><small>Reste</small><b>${sEur(left)}</b></div></div>
 <div class="lvbar"><i style="width:${n?Math.round(k/n*100):0}%"></i></div>
 ${stores.length>1?`<div class="lvst">${['',...stores].map(s=>`<button data-lf="${esc(s)}" class="${shopLiveF===s?'on':''}">${s?esc(s):'Tout'}</button>`).join('')}</div>`:''}
 <div class="lvbody"><ul class="lvl">${todo.map(row).join('')}</ul>${!todo.length?`<div class="lvdone"><b>${k===n?'Tout est dans le sac 🎉':'Rien ici'}</b><small>${k===n?'Total payé '+sEur(paid):''}</small>${k===n?'<button class="btn pri" id="lvFin">Courses terminées</button>':''}</div>`:''}${done.length?`<p class="lvdh">Dans le sac · ${done.length}</p><ul class="lvl">${done.map(row).join('')}</ul>`:''}</div>
 <p class="lvtip">Touche un produit pour le cocher, retouche pour le décocher. L’écran reste allumé.</p>`}
function shopEdit(x,pre,fromCart){const isNew=!x;x=x||{id:uid(),n:pre||'',p:null,s:shopF||'DM',img:'',u:'',q:1,cart:true,got:false,at:Date.now()};
 const opts=[...new Set(['DM','Lidl','Leclerc','Woolworth','Penny',...shopSt().items.map(i=>i.s).filter(Boolean)])];
 sheet(`<h3>${isNew?'Nouvel article':'Modifier'}</h3><div class="sedp"><button type="button" class="sedi" id="sPic" aria-label="Changer la photo">${x.img?`<img alt="" src="${esc(x.img)}" referrerpolicy="no-referrer">`:'<i class="noimg">📷</i>'}</button><div class="f" style="flex:1;margin:0"><label for="sN">Produit</label><textarea id="sN" rows="2" maxlength="120" placeholder="Ex. Balea shampoing">${esc(x.n)}</textarea></div></div>
 <div class="two"><div class="f"><label for="sP">Prix (€)</label><input type="text" id="sP" inputmode="decimal" value="${x.p!=null?String(x.p).replace('.',','):''}" placeholder="2,45"></div><div class="f"><label>Magasin</label><input type="text" id="sS" maxlength="40" value="${esc(x.s||'')}" autocomplete="off"></div></div>
 <div class="schips" id="sSc">${opts.map(o=>`<button type="button" data-s="${esc(o)}" class="${(x.s||'')===o?'on':''}">${esc(o)}</button>`).join('')}</div>
 <div class="f"><label for="sU">Lien du produit <span class="hint">facultatif</span></label><input type="url" id="sU" value="${esc(x.u||'')}" placeholder="https://"></div>
 <div class="acts">${isNew?'':fromCart&&x.cart?'<button class="btn l" id="sOut">Retirer du panier</button>':'<button class="btn danger l" id="sDel">Supprimer de mes produits</button>'}${x.u?'<a class="btn" href="'+esc(x.u)+'" target="_blank" rel="noopener">Voir ↗</a>':''}<button class="btn pri" id="sOk">${isNew?'Ajouter au panier':'Enregistrer'}</button></div>`,sh=>{
  let img=x.img;const fi=document.createElement('input');fi.type='file';fi.accept='image/*';fi.onchange=async()=>{const f=fi.files[0];if(!f)return;try{img=await shrink(f,240);sh.querySelector('#sPic').innerHTML=`<img alt="" src="${img}">`}catch(e){toast('Image illisible')}};
  sh.querySelector('#sPic').onclick=()=>fi.click();
  sh.querySelector('#sSc').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;sh.querySelector('#sS').value=b.dataset.s;sh.querySelectorAll('#sSc button').forEach(y=>y.classList.toggle('on',y===b))};
  sh.querySelector('#sS').oninput=e=>sh.querySelectorAll('#sSc button').forEach(y=>y.classList.toggle('on',y.dataset.s===e.target.value.trim()));
  sh.querySelector('#sN').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();sh.querySelector('#sP').focus()}};
  sh.querySelector('#sOk').onclick=()=>{const n=sh.querySelector('#sN').value.replace(/\s+/g,' ').trim();if(!n){sh.querySelector('#sN').focus();return}const pv=sh.querySelector('#sP').value.replace(/[^\d,.]/g,'').replace(',','.');
   snap();Object.assign(x,{n,p:pv===''||isNaN(+pv)?null:Math.round(+pv*100)/100,s:sh.querySelector('#sS').value.trim()||'Autre',u:/^https?:\/\//.test(sh.querySelector('#sU').value.trim())?sh.querySelector('#sU').value.trim():'',img});if(isNew){shopSt().items.unshift(x);shopNew=x.id;shopQ=''}save();close();shopUI();if(isNew){chime('bulle');toast('Ajouté au panier')}};
  const so=sh.querySelector('#sOut');if(so)so.onclick=()=>{snap();x.cart=false;x.got=false;x.q=1;save();close();shopUI();toast(x.n.split(',')[0]+' retiré du panier, il reste dans Mes produits','',true)};
  if(!isNew&&sh.querySelector('#sDel'))sh.querySelector('#sDel').onclick=()=>{snap();const S=shopSt();if(x.u){S.gone=S.gone||[];if(!S.gone.includes(x.u))S.gone.push(x.u)}S.items=S.items.filter(i=>i!==x);save();close();shopUI();toast('Supprimé de Mes produits','',true)};
  if(isNew)setTimeout(()=>sh.querySelector('#sN').focus(),60)})}
let shopOs=/Mac|iPhone|iPad/.test((navigator.platform||'')+' '+navigator.userAgent)?'mac':'pc';
function shopExt(){const k=shopKey();
 sheet(`<h3>Ajouter depuis Chrome</h3><p class="hint">Sur ton PC, l’extension Plume ajoute en un clic le produit de la page ouverte, chez DM, Leclerc, Lidl ou n’importe quel site. Il arrive tout seul dans Mes produits, et tu le mets au panier quand tu veux.</p>
 <div class="seg sos" id="sOs"><button data-os="pc"${shopOs==='pc'?' class="on"':''}>PC Windows</button><button data-os="mac"${shopOs==='mac'?' class="on"':''}>Mac</button></div>
 <ol class="sext">${shopOs==='mac'?`<li>Télécharge l’extension. Le Mac la décompresse tout seul dans Téléchargements (sinon double‑clique sur le fichier .zip).</li><li>Ouvre Chrome, Brave ou Edge et tape <b>chrome://extensions</b> dans la barre d’adresse (sur Edge, <b>edge://extensions</b>).</li><li>Active <b>Mode développeur</b> en haut à droite, clique sur <b>Charger l’extension non empaquetée</b> et choisis le dossier <b>plume-extension</b>.</li><li>Épingle l’icône Plume (la pièce de puzzle en haut à droite), clique dessus et colle ta clé une seule fois.</li>`:`<li>Télécharge l’extension. Dans Téléchargements, fais un clic droit sur le fichier .zip puis <b>Extraire tout</b>.</li><li>Ouvre Chrome, Brave ou Edge et tape <b>chrome://extensions</b> dans la barre d’adresse (sur Edge, <b>edge://extensions</b>).</li><li>Active <b>Mode développeur</b> en haut à droite, clique sur <b>Charger l’extension non empaquetée</b> et choisis le dossier <b>plume-extension</b>.</li><li>Épingle l’icône Plume (la pièce de puzzle en haut à droite), clique dessus et colle ta clé une seule fois.</li>`}</ol>
 <p class="hint">Marche avec Chrome, Brave et Edge, sur Mac comme sur PC. Safari n’est pas pris en charge.</p>
 <div class="f"><label>Ta clé Plume</label><div class="skey"><input type="text" readonly value="${k}" id="sKey"><button class="btn" id="sKc">Copier</button></div><span class="hint">Elle sert seulement à déposer des articles dans tes courses. Garde‑la pour toi.</span></div>
 ${SHOPW?'':'<p class="qmsg">Les articles de l’extension arrivent dans l’app Plume (plume-note.web.app), pas dans cette version.</p>'}
 <div class="acts"><button class="btn l" id="sKn">Nouvelle clé</button><a class="btn acc" href="https://plume-note.web.app/plume-extension.zip" download>Télécharger</a><button class="btn pri" id="sKo">Fermer</button></div>`,sh=>{
  sh.querySelector('#sKc').onclick=async()=>{try{await navigator.clipboard.writeText(k);toast('Clé copiée')}catch(e){sh.querySelector('#sKey').select()}};
  sh.querySelector('#sOs').onclick=e=>{const b=e.target.closest('[data-os]');if(!b||b.dataset.os===shopOs)return;shopOs=b.dataset.os;close();setTimeout(shopExt,0)};
  sh.querySelector('#sKo').onclick=close;sh.querySelector('#sKn').onclick=()=>{shopSt().key='';shopKey();shopExt();toast('Nouvelle clé, recolle‑la dans l’extension')};shopPull()})}
let shopBusy=false;
async function shopPull(){const S=st.shop;if(!S||!shopOn()||!S.key||!SHOPW||shopBusy||!navigator.onLine)return;shopBusy=true;
 try{const r=await fetch(SHOPW+'/shop/take',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({k:S.key})});const d=await r.json();
  if(d&&Array.isArray(d.items)&&d.items.length){let n=0;d.items.forEach(it=>{if(!it||!it.n)return;const same=S.items.find(x=>(it.u&&x.u===it.u)||(x.n===it.n&&(x.s||'')===(it.s||'')));
    if(same){Object.assign(same,{img:it.img||same.img,p:it.p??same.p,u:it.u||same.u})}else S.items.unshift({id:uid(),n:String(it.n).slice(0,120),p:typeof it.p==='number'?it.p:null,s:it.s||'Autre',img:it.img||'',u:it.u||'',q:1,cart:false,got:false,at:Date.now()});if(it.u&&S.gone)S.gone=S.gone.filter(u=>u!==it.u);n++});
   if(n){save();shopUI();chime('bulle');toast(n>1?n+' produits ajoutés à Mes produits':'Produit ajouté à Mes produits')}}}catch(e){}shopBusy=false}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)shopPull()});setInterval(()=>{if(!document.hidden)shopPull()},45000);setTimeout(shopPull,2500);
(()=>{const C=$('shopC');if(!C)return;C.style.overflowAnchor='none';
 const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};
 C.addEventListener('click',e=>{const S=shopSt(),t=e.target;
  if(t.closest('#shLive'))return shopLive();
  if(t.closest('#shAdd'))return shopEdit();if(t.closest('#shList'))return shopListEdit();
  const ls=t.closest('.slst[data-l]');if(ls){const l=(S.lists||[]).find(x=>x.id===ls.dataset.l);if(!l)return;if(t.closest('[data-a=led]'))return shopListEdit(l);return shopListAdd(l)}if(t.closest('#shExt'))return shopExt();if(t.closest('#shAddQ'))return shopEdit(null,shopQ.trim());
  if(t.closest('#shDone')){snap();const fin=!S.items.some(x=>x.cart&&!x.got);S.items.forEach(x=>{if(x.cart){x.cart=false;x.got=false;x.q=1}});save();shopUI();chime('bulle');toast(fin?'Courses terminées, bravo':'Panier vidé','',true);return}
  const f=t.closest('[data-f]');if(f){shopF=f.dataset.f;shopUI();return}
  const tile=t.closest('.stile');if(tile){if(lpDone){lpDone=false;return}const x=S.items.find(i=>i.id===tile.dataset.i);if(x){snap();const was=x.cart&&!x.got;if(was){x.cart=false;x.got=false;x.q=1}else{x.cart=true;x.got=false;x.q=1;x.used=(x.used||0)+1;shopNew=x.id;chime('bulle')}save();buzz();shopAnc='.stile[data-i="'+x.id+'"]';shopUI();toast(was?x.n.split(',')[0]+' enlevé du panier':x.n.split(',')[0]+' au panier','',true)}return}
  const li=t.closest('.sitem'),a=t.closest('[data-a]');if(!li||!a)return;const x=S.items.find(i=>i.id===li.dataset.i);if(!x)return;
  if(a.dataset.a==='edit')return shopEdit(x,'',true);
  snap();shopAnc=a.dataset.a==='got'||(a.dataset.a==='minus'&&(x.q||1)<=1)?'.stot':'.sitem[data-i="'+x.id+'"]';
  if(a.dataset.a==='plus'){x.q=Math.min(99,(x.q||1)+1);buzz()}
  if(a.dataset.a==='minus'){if((x.q||1)<=1){x.cart=false;x.got=false;toast(x.n.split(',')[0]+' retiré du panier','',true)}else x.q--;buzz()}
  if(a.dataset.a==='got'){x.got=!x.got;if(x.got){x.used=(x.used||0)+1;chime('bulle')}buzz()}
  save();shopUI()});
 C.addEventListener('toggle',e=>{if(e.target.classList&&e.target.classList.contains('sgot'))shopGotOpen=e.target.open},true);
 C.addEventListener('input',e=>{if(e.target.id==='shQ'){shopQ=e.target.value;shopUI()}});
 C.addEventListener('submit',e=>{e.preventDefault();const i=$('shQ');if(i)i.blur()});
 let lp=null,lpDone=false,lx=0,ly=0;C.addEventListener('pointerdown',e=>{const tile=e.target.closest('.stile');if(!tile)return;lx=e.clientX;ly=e.clientY;clearTimeout(lp);lp=setTimeout(()=>{lpDone=true;buzz();const x=shopSt().items.find(i=>i.id===tile.dataset.i);if(x)shopEdit(x)},520)});
 C.addEventListener('pointermove',e=>{if(lp&&Math.hypot(e.clientX-lx,e.clientY-ly)>8){clearTimeout(lp);lp=null}});
 ['pointerup','pointercancel'].forEach(k=>C.addEventListener(k,()=>{clearTimeout(lp);lp=null}));
 C.addEventListener('contextmenu',e=>{if(e.target.closest('.stile'))e.preventDefault()})})();
const pushSt=()=>{try{return JSON.parse(localStorage.getItem('plume-push')||'{}')}catch(e){return{}}};
const pushSet=o=>{try{localStorage.setItem('plume-push',JSON.stringify({...pushSt(),...o}))}catch(e){}};
const pushOn=()=>!!(PUSH&&pushSt().on&&notifOK());
const rid=()=>{const a=crypto.getRandomValues(new Uint8Array(24));return btoa(String.fromCharCode(...a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const u8=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
async function pushSub(){if(!PUSH||!notifOK()||!('serviceWorker' in navigator))return null;const reg=await navigator.serviceWorker.ready;if(!reg.pushManager)return null;
 if(!PUSH.key){try{PUSH.key=(await (await fetch(PUSH.url.replace(/\/$/,''))).json()).key}catch(e){}if(!PUSH.key)return null}
 let sub=await reg.pushManager.getSubscription();const key=u8(PUSH.key);
 if(sub&&sub.options&&sub.options.applicationServerKey){const k=new Uint8Array(sub.options.applicationServerKey);if(k.length!==key.length||k.some((x,i)=>x!==key[i])){await sub.unsubscribe();sub=null}}
 if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});return sub}
function pushItems(){const now=Date.now(),out=[];for(let i=0;i<15;i++){const dk=dkey(addD(new Date(),i));occ(dk).forEach(e=>{remsOf(e).forEach(r=>{const at=pd(dk).getTime()+(e.s-r)*60000;if(at>now-30000)out.push({k:(e.id+'-'+dk+'-'+r).slice(0,80),at,title:e.t||cat(e.c).name,body:'à '+fm(e.s)+' · '+(r>=1440?(r===1440?'demain':'dans '+r/1440+' jours'):'dans '+(r>=60?fd(r):r+' min'))})})})}
 if(st.focus&&$('focusZ')){const at=st.focus.s+st.focus.d*60000;if(at>now)out.push({k:'focus',at,title:'Concentration terminée 🌳',body:(st.focus.t?st.focus.t+' · ':'')+st.focus.d+' min, bravo !'})}
 st.posts.forEach(p=>{if(!p.due||!p.time||p.done)return;const at=pd(p.due).getTime()+fromT(p.time)*60000;if(at>now-30000&&at<now+15*86400000)out.push({k:'t-'+p.id,at,title:'Tâche',body:p.txt||'à faire'})});
 return out.sort((a,b)=>a.at-b.at).slice(0,300)}
let pushTm=null;function pushSoon(){if(!pushOn())return;clearTimeout(pushTm);pushTm=setTimeout(()=>pushSync(false),1500)}
async function pushSync(force){try{if(!PUSH||!notifOK())return false;const sub=await pushSub();if(!sub)return false;let ps=pushSt();if(!ps.id)pushSet({id:rid(),secret:rid()}),ps=pushSt();
 const items=pushItems(),body={id:ps.id,secret:ps.secret,sub:sub.toJSON(),items},h=JSON.stringify([body.sub.endpoint,items]);if(!force&&ps.on&&ps.h===h)return true;
 const r=await fetch(PUSH.url.replace(/\/$/,'')+'/sync',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});if(r.status===403){pushSet({id:rid(),secret:rid(),h:''});return pushSync(true)}
 if(r.ok){pushSet({on:true,h});return true}}catch(e){}return false}
async function pushTest(){const ps=pushSt();if(!ps.id)return false;try{const r=await fetch(PUSH.url.replace(/\/$/,'')+'/test',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:ps.id,secret:ps.secret,delay:5})});return r.ok&&(await r.json()).ok}catch(e){return false}}
function notifInvite(){if(st.ui.notifAsked||notifOK()||desk)return;try{if(!('Notification' in window)||Notification.permission==='denied')return}catch(e){return}if(IOS&&!STANDALONE())return;
 st.ui.notifAsked=true;save();sheet(`<div class="wipe"><div class="wico" style="background:color-mix(in srgb,var(--acc) 14%,transparent);color:var(--acc)">${I.bell}</div><h3>Active tes rappels</h3><p class="hint">Plume peut te prévenir avant chaque moment, avec une notification et un son doux. Tu choisis le délai pour chaque moment, et tu peux tout couper dans Rappels et sons.</p><div class="acts"><button class="btn" id="nLater">Plus tard</button><button class="btn pri" id="nYes">Autoriser</button></div></div>`,sh=>{sh.querySelector('#nLater').onclick=close;sh.querySelector('#nYes').onclick=()=>{close();askNotif(true)}})}
function remind(title,body){chime();try{if(desk&&desk.notification)desk.notification.show({body:title+', '+body}).catch(()=>{})}catch(e){}toast(title+' · '+body,'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/></svg>');if(!(desk&&desk.notification)&&!pushOn())showNote(title,body,title+body)}
function tick(){const n=new Date(),now=n.getTime();
 [0,1].forEach(i=>{const dk=dkey(addD(n,i));occ(dk).forEach(e=>{remsOf(e).forEach(r=>{const at=pd(dk).getTime()+(e.s-r)*60000,key=e.id+dk+(r===(e.rem||0)&&!Array.isArray(e.rems)?'':'-'+r);if(now>=at&&now<at+1800000&&!fired.has(key)){fire(key);remind(e.t||cat(e.c).name,'à '+fm(e.s))}})})});
 st.posts.forEach(p=>{if(!p.due||!p.time||p.done)return;const at=pd(p.due).getTime()+fromT(p.time)*60000;if(now>=at&&now<at+1800000&&!fired.has(p.id)){fire(p.id);remind('Tâche',p.txt||'à faire')}});
 if(!drag&&!$('dlg').classList.contains('open')){cal();side();header()}wDraw();tray()}
setInterval(tick,30000);
{const n=dedupe();if(n){save()}}
if(st.ui&&st.ui.widget)document.body.classList.add('widget');
render();wDraw();
{const sp=$('splash'),quick=!st.ui.motion||matchMedia('(prefers-reduced-motion: reduce)').matches;
 setTimeout(()=>{sp.classList.add('out');document.querySelector('.app').classList.add('enter');setTimeout(()=>sp.remove(),700)},quick?0:1650)}
const T0=(!st.ui.motion?300:2100);
setTimeout(()=>READY.then(()=>{if(!st.onboarded)onboarding();else if(!st.tut)agendaTour();else setTimeout(notifInvite,1200)}),T0);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&typeof tick==='function'){tick();pushSoon();checkUpd()}});
/* nouvelle version en ligne : petit bandeau pour recharger */
let updShown=false;async function checkUpd(){if(!window.PLUME_APPV||updShown)return;try{const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});const v=(await r.json()).v;if(v&&v!==window.PLUME_APPV){updShown=true;const b=document.createElement('button');b.className='updb';b.innerHTML='<b>Nouvelle version de Plume</b><span>Touche pour recharger</span>';b.onclick=()=>location.reload();document.body.appendChild(b);requestAnimationFrame(()=>b.classList.add('show'))}}catch(e){}}
setTimeout(checkUpd,8000);setInterval(checkUpd,10*60000);
READY.then(()=>setTimeout(()=>{if(PUSH&&notifOK())pushSync(false)},2500));
/* iPhone : le son ne joue qu'après un premier toucher */
addEventListener('pointerdown',function un(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const b=AC.createBuffer(1,1,22050),n=AC.createBufferSource();n.buffer=b;n.connect(AC.destination);n.start(0)}catch(e){}removeEventListener('pointerdown',un)},{once:true});
}
