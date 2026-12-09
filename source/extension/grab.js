// Exécuté dans la page ouverte : lit le produit affiché.
function plumeGrab(){
  const T=s=>(s||'').replace(/\s+/g,' ').trim();
  const num=s=>{if(s==null)return null;if(typeof s==='number')return s;const m=String(s).replace(/\u00a0/g,' ').match(/(\d{1,4}(?:[ .]\d{3})*)(?:[,.](\d{1,2}))?/);if(!m)return null;const v=parseFloat(m[1].replace(/[ .]/g,'')+'.'+(m[2]||'0'));return isNaN(v)?null:v};
  const abs=u=>{try{return u?new URL(u,location.href).href:''}catch(e){return ''}};
  const out={n:'',p:null,img:'',imgs:[],u:location.href.split('#')[0],host:location.hostname};
  // 1. JSON-LD
  const walk=o=>{if(!o||typeof o!=='object')return null;if(Array.isArray(o)){for(const x of o){const r=walk(x);if(r)return r}return null}
    const t=[].concat(o['@type']||[]).map(String);if(t.some(x=>/Product/i.test(x)))return o;if(o['@graph'])return walk(o['@graph']);return null};
  document.querySelectorAll('script[type="application/ld+json"]').forEach(s=>{if(out.n)return;try{const p=walk(JSON.parse(s.textContent));if(!p)return;
    const brand=p.brand&&(p.brand.name||p.brand);out.n=T(p.name);if(brand&&typeof brand==='string'&&out.n&&!out.n.toLowerCase().startsWith(brand.toLowerCase()))out.n=T(brand+' '+out.n);
    const im=[].concat(p.image||[]).map(x=>typeof x==='string'?x:x&&(x.url||x.contentUrl)).filter(Boolean);out.imgs.push(...im.map(abs));
    const of=[].concat(p.offers||[]);for(const o of of){const v=num(o.price??o.lowPrice??(o.priceSpecification&&o.priceSpecification.price));if(v!=null){out.p=v;break}}}catch(e){}});
  // 2. Méta
  const meta=k=>{const m=document.querySelector(`meta[property="${k}"],meta[name="${k}"],meta[itemprop="${k}"]`);return m?m.content:''};
  if(!out.n)out.n=T(meta('og:title'));
  if(out.p==null)out.p=num(meta('product:price:amount')||meta('og:price:amount')||meta('price')||(document.querySelector('[itemprop="price"]')||{}).content||'');
  const og=meta('og:image');if(og)out.imgs.push(abs(og));
  // 3. Page affichée (sites comme DM, rendus en direct)
  const h1=document.querySelector('[data-dmid="detail-page-headline"],h1');
  if(/(^|\.)dm\.(de|at|fr)$/.test(location.hostname)&&document.querySelector('h1'))out.n=T(document.querySelector('h1').innerText);
  if(!out.n&&h1)out.n=T(h1.innerText);
  if(!out.n)out.n=T(document.title.split(/[|–-]/)[0]);
  if(out.p==null){
    const cands=[...document.querySelectorAll('[data-dmid="price-localized"],[data-dmid*="price"],[class*="price" i],[class*="prix" i],[data-testid*="price" i]')].filter(e=>e.offsetParent);
    for(const e of cands){const t=e.innerText||'';if(/\d/.test(t)&&/€|eur/i.test(t+' '+(e.parentElement?e.parentElement.innerText:''))){const v=num(t);if(v!=null&&v>0&&v<10000){out.p=v;break}}}
  }
  if(out.p==null){ // premier "x,xx €" visible après le titre
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let seen=!h1,n;
    while(n=walker.nextNode()){if(!seen&&h1&&h1.contains(n)){seen=true;continue}if(!seen)continue;const m=n.textContent.match(/(\d{1,4}[,.]\d{2})\s*€|€\s*(\d{1,4}[,.]\d{2})/);if(m&&n.parentElement&&n.parentElement.offsetParent){out.p=num(m[1]||m[2]);break}}
  }
  // grande image visible
  const big=[...document.images].filter(i=>{const r=i.getBoundingClientRect();return r.width>=120&&r.height>=120&&r.top<innerHeight*1.5&&!/logo|sprite|icon/i.test(i.src)}).sort((a,b)=>{const A=a.getBoundingClientRect(),B=b.getBoundingClientRect();return B.width*B.height-A.width*A.height}).slice(0,6).map(i=>abs(i.currentSrc||i.src));
  out.imgs.push(...big);
  out.imgs=[...new Set(out.imgs.filter(u=>/^https:\/\//.test(u)))].slice(0,8);out.img=out.imgs[0]||'';
  out.n=out.n.slice(0,120);return out;
}
