// Clic droit sur une image : l'ajouter à Plume avec le nom de la page.
const W='https://plume.marion-massolin.workers.dev';
chrome.runtime.onInstalled.addListener(()=>{chrome.contextMenus.create({id:'plume-img',title:'Ajouter cette image à mes produits Plume',contexts:['image']})});
chrome.contextMenus.onClicked.addListener(async(info,tab)=>{if(info.menuItemId!=='plume-img')return;const {k}=await chrome.storage.local.get('k');if(!k){chrome.action.openPopup&&chrome.action.openPopup();return}
 const h=(()=>{try{return new URL(tab.url).hostname.replace(/^www\./,'')}catch(e){return ''}})();const s=/(^|\.)dm\./.test(h)?'DM':/leclerc/.test(h)?'Leclerc':/lidl/.test(h)?'Lidl':(h.split('.').slice(-2,-1)[0]||'Autre').replace(/^./,c=>c.toUpperCase());
 const item={n:(tab.title||'Article').split(/ [|–-] /)[0].slice(0,120),p:null,s,img:/^https:/.test(info.srcUrl)?info.srcUrl:'',u:tab.url||''};
 try{const r=await fetch(W+'/shop/add',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({k,item})});chrome.action.setBadgeText({text:r.ok?'✓':'!'});setTimeout(()=>chrome.action.setBadgeText({text:''}),2500)}catch(e){chrome.action.setBadgeText({text:'!'})}});
