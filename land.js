// Plume : page d'accueil et fond aurore boréale de la connexion.
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var gate = $('gate'); if (!gate) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  // ---------- aurore ----------
  var hexv = function (h) { return [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255]; };
  var dk0 = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches;
  var cv = $('gAur'), SA = cv && silk(cv, { b: hexv('#140f1c'), c1: hexv('#ff8fbf'), c2: hexv('#9d8bff'), k: 1, res: .55, on: gate });
  var ctx = !SA && cv && cv.getContext('2d'), raf = 0, t0 = performance.now(); if (SA) cv.classList.add('silk');
  var BL = [
    { c: [62, 255, 182], x: .2, y: .35, r: .55, sx: .13, sy: .07, p: 0 },
    { c: [80, 170, 255], x: .75, y: .3, r: .6, sx: .09, sy: .11, p: 1.7 },
    { c: [196, 108, 255], x: .55, y: .7, r: .6, sx: .11, sy: .08, p: 3.1 },
    { c: [255, 110, 170], x: .15, y: .8, r: .45, sx: .07, sy: .1, p: 4.4 },
    { c: [40, 230, 220], x: .9, y: .85, r: .5, sx: .1, sy: .06, p: 5.2 }];
  function size() { if (!cv) return; var k = .25; cv.width = Math.max(64, innerWidth * k | 0); cv.height = Math.max(64, innerHeight * k | 0); }
  function frame(now) {
    var w = cv.width, h = cv.height, t = (now - t0) / 1000;
    ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = '#0b0a1a'; ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    for (var i = 0; i < BL.length; i++) { var b = BL[i];
      var x = (b.x + Math.sin(t * b.sx + b.p) * .18) * w, y = (b.y + Math.cos(t * b.sy + b.p * 1.3) * .14) * h, r = b.r * Math.max(w, h) * (1 + .12 * Math.sin(t * .4 + b.p));
      var g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(' + b.c + ',.55)'); g.addColorStop(.5, 'rgba(' + b.c + ',.18)'); g.addColorStop(1, 'rgba(' + b.c + ',0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); }
    // rubans
    for (var j = 0; j < 3; j++) { ctx.beginPath(); var base = h * (.28 + j * .14), col = j === 0 ? '90,255,190' : j === 1 ? '120,180,255' : '210,130,255';
      for (var X = 0; X <= w; X += 4) { var Y = base + Math.sin(X / w * 3.2 + t * (.35 + j * .1) + j) * h * .08 + Math.sin(X / w * 7 + t * .6) * h * .02; X ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }
      ctx.lineTo(w, 0); ctx.lineTo(0, 0); ctx.closePath();
      var lg = ctx.createLinearGradient(0, base - h * .25, 0, base + h * .05); lg.addColorStop(0, 'rgba(' + col + ',0)'); lg.addColorStop(.85, 'rgba(' + col + ',.22)'); lg.addColorStop(1, 'rgba(' + col + ',0)');
      ctx.fillStyle = lg; ctx.fill(); }
    if (!reduce) raf = requestAnimationFrame(frame);
  }
  // ---------- fond soyeux (WebGL), lignes qui ondulent et suivent le doigt ----------
  function silk(c, o) { var gl = c && (c.getContext('webgl', { antialias: false, premultipliedAlpha: false }) || c.getContext('experimental-webgl')); if (!gl) return null;
    var sh = function (t, src) { var x = gl.createShader(t); gl.shaderSource(x, src); gl.compileShader(x); return x; };
    var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision mediump float;uniform vec2 R;uniform float T;uniform vec2 M;uniform vec3 B,C1,C2;uniform float K;' +
      'void main(){vec2 uv=(2.*gl_FragCoord.xy-R)/min(R.x,R.y);vec2 m=2.*(M/R)-1.;float t=T*.28;vec2 d=uv;' +
      'for(float i=1.;i<6.;i++){d.x+=.42/i*cos(i*2.2*d.y+t+m.x*1.2);d.y+=.42/i*cos(i*2.2*d.x+t*.8+m.y*1.2);}' +
      'float w=abs(sin(d.x+d.y+t));float g=smoothstep(.9,.05,w);vec3 c=mix(C1,C2,.5+.5*sin(t*.6+d.x*1.3));' +
      'vec3 col=mix(B,c,g*K)+c*pow(g,6.)*.15;gl_FragColor=vec4(col,1.);}'));
    gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null; gl.useProgram(pr);
    var bf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    var a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    var U = function (n) { return gl.getUniformLocation(pr, n); }, uR = U('R'), uT = U('T'), uM = U('M');
    gl.uniform3fv(U('B'), o.b); gl.uniform3fv(U('C1'), o.c1); gl.uniform3fv(U('C2'), o.c2); gl.uniform1f(U('K'), o.k);
    var raf = 0, mx = .5, my = .5, tx = .5, ty2 = .5, st = performance.now() - 4000;
    var mv = function (e) { var p = e.touches ? e.touches[0] : e, r = c.getBoundingClientRect(); if (!p) return; tx = (p.clientX - r.left) / r.width; ty2 = 1 - (p.clientY - r.top) / r.height; };
    (o.on || c.parentElement).addEventListener('pointermove', mv, { passive: true }); (o.on || c.parentElement).addEventListener('touchmove', mv, { passive: true });
    function f(now) { var k = o.res || .6, w = Math.max(64, c.clientWidth * k | 0), h = Math.max(64, c.clientHeight * k | 0); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
      mx += (tx - mx) * .04; my += (ty2 - my) * .04; gl.viewport(0, 0, w, h); gl.uniform2f(uR, w, h); gl.uniform1f(uT, (now - st) / 1000); gl.uniform2f(uM, mx * w, my * h); gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (!reduce) raf = requestAnimationFrame(f); }
    return { on: function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(f); }, off: function () { cancelAnimationFrame(raf); } }; }
  // aurore douce derrière le haut de la page d'accueil
  var hc = $('gHaur'), dark = dk0, SH = hc && silk(hc, dark ? { b: hexv('#141016'), c1: hexv('#ff8fbf'), c2: hexv('#9d8bff'), k: .85, res: .5, on: gate } : { b: hexv('#fbf6f1'), c1: hexv('#f6a9c6'), c2: hexv('#b9a6ff'), k: .55, res: .5, on: gate });
  var hx = !SH && hc && hc.getContext('2d'), hraf = 0; if (SH) hc.classList.add('silk');
  var HB = dark ? BL : [
    { c: [255, 170, 200], x: .15, y: .3, r: .5, sx: .12, sy: .08, p: 0 }, { c: [180, 160, 255], x: .8, y: .25, r: .55, sx: .09, sy: .1, p: 1.8 },
    { c: [140, 230, 200], x: .5, y: .6, r: .5, sx: .1, sy: .07, p: 3.3 }, { c: [130, 190, 255], x: .95, y: .7, r: .45, sx: .08, sy: .09, p: 4.6 }];
  function hframe(now) { var w = hc.width, h = hc.height, t = (now - t0) / 1000;
    hx.globalCompositeOperation = 'source-over'; hx.clearRect(0, 0, w, h); if (dark) { hx.fillStyle = '#141016'; hx.fillRect(0, 0, w, h); }
    hx.globalCompositeOperation = dark ? 'lighter' : 'source-over';
    for (var i = 0; i < HB.length; i++) { var b = HB[i];
      var x = (b.x + Math.sin(t * b.sx + b.p) * .2) * w, y = (b.y + Math.cos(t * b.sy + b.p) * .16) * h, r = b.r * Math.max(w, h);
      var g = hx.createRadialGradient(x, y, 0, x, y, r), a = dark ? .3 : .42; g.addColorStop(0, 'rgba(' + b.c + ',' + a + ')'); g.addColorStop(1, 'rgba(' + b.c + ',0)');
      hx.fillStyle = g; hx.fillRect(0, 0, w, h); }
    for (var j = 0; j < 2; j++) { hx.beginPath(); var base = h * (.35 + j * .18), col = j ? '170,150,255' : (dark ? '90,255,190' : '255,150,190');
      for (var X = 0; X <= w; X += 4) { var Y = base + Math.sin(X / w * 3 + t * (.3 + j * .12) + j * 2) * h * .1; X ? hx.lineTo(X, Y) : hx.moveTo(X, Y); }
      hx.lineTo(w, 0); hx.lineTo(0, 0); hx.closePath(); var lg = hx.createLinearGradient(0, base - h * .3, 0, base);
      lg.addColorStop(0, 'rgba(' + col + ',0)'); lg.addColorStop(1, 'rgba(' + col + ',' + (dark ? .18 : .25) + ')'); hx.fillStyle = lg; hx.fill(); }
    if (!reduce) hraf = requestAnimationFrame(hframe); }
  function hero(on) { if (SH) { on ? SH.on() : SH.off(); return; } if (!hx) return; cancelAnimationFrame(hraf); if (on) { hc.width = Math.max(64, hc.offsetWidth / 4 | 0); hc.height = Math.max(64, hc.offsetHeight / 4 | 0); hraf = requestAnimationFrame(hframe); } }
  // frappe de la saisie rapide, en rythme avec le moment qui apparaît
  var ty = document.querySelector('.ltype'), tyT = 0;
  function typing() { if (!ty) return; clearTimeout(tyT); var full = ty.dataset.t, n = 0;
    (function step() { ty.textContent = full.slice(0, n); if (n < full.length) { n++; tyT = setTimeout(step, 95); } else tyT = setTimeout(function () { ty.textContent = ''; typing(); }, 6000 - full.length * 95); })(); }
  function aurora(on) { if (SA) { on ? SA.on() : SA.off(); return; } if (!ctx) return; cancelAnimationFrame(raf); if (on) { size(); raf = requestAnimationFrame(frame); } }
  addEventListener('resize', function () { if (!gate.classList.contains('landing')) size(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) { cancelAnimationFrame(raf); cancelAnimationFrame(hraf); if (SA) SA.off(); if (SH) SH.off(); } else if (gate.classList.contains('landing')) hero(true); else if (document.body.contains(gate) && !gate.classList.contains('landing')) aurora(true); });
  aurora(true);
  new MutationObserver(function () { if (!document.body.contains(gate) || gate.classList.contains('out')) { cancelAnimationFrame(raf); cancelAnimationFrame(hraf); if (SA) SA.off(); if (SH) SH.off(); clearTimeout(tyT); } }).observe(document.body, { childList: true });
  // ---------- accueil ----------
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var notesDone = false;
  function notes() { if (notesDone) return; notesDone = true; var el = $('gNotes');
    fetch('updates.json?v=' + Date.now()).then(function (r) { return r.json(); }).then(function (L) {
      var all = false, draw = function () { var S = all ? L : L.slice(0, 3);
        el.innerHTML = S.map(function (u) { return '<div class="lnv"><h3><span>' + esc(u.v) + '</span>' + esc(u.t) + ' <small>' + esc(u.d) + '</small></h3><ul>' + u.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul></div>'; }).join('') +
          (L.length > 3 ? '<button class="lnmore" type="button">' + (all ? 'Voir moins' : 'Voir toutes les mises à jour') + '</button>' : '');
        var b = el.querySelector('.lnmore'); if (b) b.onclick = function () { all = !all; draw(); }; }; draw(); })
      .catch(function () { el.innerHTML = '<p class="lnload">Les nouveautés arrivent bientôt.</p>'; notesDone = false; });
  }
  function reveal() { var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { root: gate, threshold: .15 }) : null;
    document.querySelectorAll('.lf').forEach(function (f, i) { f.style.transitionDelay = (i % 4) * 70 + 'ms'; io ? io.observe(f) : f.classList.add('in'); }); }
  var seen = false;
  function show() { gate.classList.add('landing'); aurora(false); setTimeout(function () { hero(true); }, 30); if (reduce && ty) ty.textContent = ty.dataset.t; else setTimeout(typing, 1000); $('gHome').hidden = false; if (!seen) { seen = true; notes(); reveal(); } gate.scrollTop = 0; }
  function auth(mode) { gate.classList.remove('landing'); hero(false); clearTimeout(tyT); aurora(true);
    var b = document.querySelector('#gSeg [data-m="' + (mode || 'login') + '"]'); if (b) b.click();
    setTimeout(function () { var m = $('gMail'); if (m && !$('gStep1').hidden && innerWidth > 700) m.focus(); }, 350); }
  gate.addEventListener('click', function (e) { var g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); auth(g.dataset.go); }
    var a = e.target.closest('a[href^="#"]'); if (a) { e.preventDefault(); var t = document.querySelector(a.getAttribute('href')); if (t) gate.scrollTo({ top: t.offsetTop - 70, behavior: 'smooth' }); } });
  $('gHome').onclick = function () { show(); };
  window.PLUME_LAND = { show: show, auth: auth };
})();
