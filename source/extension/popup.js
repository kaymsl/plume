const W='https://plume.marion-massolin.workers.dev';
const STORES=[[/(^|\.)dm\.(de|fr|at)$/,'DM'],[/leclerc/,'Leclerc'],[/lidl/,'Lidl'],[/aldi/,'Aldi'],[/carrefour/,'Carrefour'],[/auchan/,'Auchan'],[/intermarche/,'Intermarché'],[/monoprix/,'Monoprix'],[/action\./,'Action'],[/amazon\./,'Amazon'],[/rossmann/,'Rossmann'],[/woolworth/,'Woolworth'],[/penny/,'Penny'],[/sephora/,'Sephora'],[/kaufland/,'Kaufland'],[/rewe/,'Rewe'],[/edeka/,'Edeka'],[/super-u|coursesu/,'Super U'],[/casino/,'Casino']];
const $=s=>document.querySelector(s),m=$('#m');
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store=h=>{h=(h||'').replace(/^www\./,'');for(const[r,n]of STORES)if(r.test(h))return n;const b=h.split('.').slice(-2,-1)[0]||h;return b?b[0].toUpperCase()+b.slice(1):'Autre'};
function pair(msg){m.innerHTML=`<p>Colle ta clé Plume. Tu la trouves dans Plume, Mon espace, Mes courses, bouton 🔗.</p><div class="f"><label>Ta clé</label><input id="k" placeholder="pl…" autocomplete="off"></div><button class="pri" id="ok">Enregistrer</button>${msg?`<div class="msg err">${esc(msg)}</div>`:''}`;
 $('#ok').onclick=async()=>{const k=$('#k').value.trim();if(!/^[A-Za-z0-9_-]{16,64}$/.test(k)){pair('Cette clé ne ressemble pas à une clé Plume.');return}await chrome.storage.local.set({k});start()}}
async function start(){const {k}=await chrome.storage.local.get('k');if(!k)return pair();
 const [tab]=await chrome.tabs.query({active:true,currentWindow:true});let d=null;
 try{if(/^https?:/.test(tab.url)){await chrome.scripting.executeScript({target:{tabId:tab.id},files:['grab.js']});const [r]=await chrome.scripting.executeScript({target:{tabId:tab.id},func:()=>plumeGrab()});d=r&&r.result}}catch(e){}
 if(!d)d={n:'',p:null,img:'',imgs:[],u:/^https?:/.test(tab.url||'')?tab.url:'',host:''};
 form(d,k)}
function form(d,k){let img=d.img;
 m.innerHTML=`<div class="card"><div class="pic" id="pic">${img?`<img src="${esc(img)}" alt="">`:'🛍️'}</div><div style="flex:1;min-width:0"><div class="f" style="margin-top:0"><label>Produit</label><textarea id="n" maxlength="120">${esc(d.n)}</textarea></div></div></div>
 ${d.imgs&&d.imgs.length>1?`<div class="imgs">${d.imgs.map((u,i)=>`<img src="${esc(u)}" data-u="${esc(u)}" class="${i?'':'on'}" alt="">`).join('')}</div>`:''}
 <div class="two"><div class="f"><label>Prix (€)</label><input id="p" inputmode="decimal" value="${d.pok&&d.p!=null?String(d.p).replace('.',','):''}" placeholder="À inscrire"${d.pok?'':' class="need"'}></div><div class="f"><label>Magasin</label><input id="s" value="${esc(store(d.host))}"></div></div>
 ${d.pok?'':`<div class="msg ask">Je ne suis pas sûre du prix. Inscris‑le ici.${d.pg!=null?` <button class="lnk" id="pg">C’est ${esc(String(d.pg).replace('.',','))} € ?</button>`:''}</div>`}<button class="pri" id="go">Ajouter à mes produits</button><div id="r"></div><button class="lnk" id="cle">Changer de clé</button>`;
 m.querySelectorAll('.imgs img').forEach(x=>x.onclick=()=>{img=x.dataset.u;m.querySelectorAll('.imgs img').forEach(y=>y.classList.toggle('on',y===x));$('#pic').innerHTML=`<img src="${esc(img)}" alt="">`});
 $('#cle').onclick=()=>pair();const pgb=$('#pg');if(pgb)pgb.onclick=()=>{$('#p').value=String(d.pg).replace('.',',');$('#p').classList.remove('need');pgb.parentElement.remove()};
 $('#p').oninput=()=>$('#p').classList.toggle('need',!$('#p').value.trim());let noP=false;if(!d.pok)setTimeout(()=>$('#p').focus(),50);
 $('#go').onclick=async()=>{const n=$('#n').value.trim();if(!n){$('#n').focus();return}const pv=$('#p').value.replace(/[^\d,.]/g,'').replace(',','.');
  if(pv===''&&!noP){noP=true;$('#p').focus();$('#go').textContent='Ajouter sans prix';$('#r').innerHTML='<div class="msg ask">Pas de prix. Tu pourras l’inscrire dans Plume.</div>';return}
  const item={n,p:pv===''||isNaN(+pv)?null:+pv,s:$('#s').value.trim()||'Autre',img:img||'',u:d.u||''};$('#go').disabled=true;$('#go').textContent='Envoi…';
  try{const r=await fetch(W+'/shop/add',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({k,item})});const j=await r.json().catch(()=>({}));
   if(r.ok&&j.ok){$('#r').innerHTML='<div class="msg ok">Ajouté ✓ Il arrive dans Mes produits dans moins d’une minute.</div>';$('#go').textContent='Ajouté';setTimeout(()=>window.close(),1600)}
   else throw new Error(j.error||r.status)}catch(e){$('#go').disabled=false;$('#go').textContent='Réessayer';$('#r').innerHTML=`<div class="msg err">Pas envoyé (${esc(e.message||e)}). Vérifie ta connexion ou ta clé.</div>`}}}
start();
