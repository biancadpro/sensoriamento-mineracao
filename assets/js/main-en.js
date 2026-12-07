/* Tecnexus | Fiber optic sensing for mining (English version)
Plain JS, no dependencies. Measurement (GA4) only loads AFTER the visitor accepts.
Same consent key as the Portuguese version, so the choice carries over between languages. */
(function () {
  'use strict';

 /* ===== CONFIGURATION ===== */
 var GA_ID = 'G-0LVV8KP7D4';
  var CONSENT_KEY = 'tx_cookie_consent_v1';

 function store(k, v) { try { if (v === undefined) { return localStorage.getItem(k); } localStorage.setItem(k, v); } catch (e) { return null; } }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function fmt(n, d) { return n.toFixed(d); }

 /* ===== CONSENT + GA4 ===== */
 var gaLoaded = false;
  function loadGA() {
    if (gaLoaded || !GA_ID || GA_ID.indexOf('XXXX') > -1) { return; }
    gaLoaded = true;
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true });
  }
  var banner = $('#cookie-banner');
  function showBanner() { if (banner) { banner.classList.add('show'); var b = $('#ck-accept'); if (b) { b.focus({ preventScroll: true }); } } }
  function hideBanner() { if (banner) { banner.classList.remove('show'); } }
  var consent = store(CONSENT_KEY);
  if (consent === 'granted') { loadGA(); } else if (!consent) { setTimeout(showBanner, 700); }
  var ca = $('#ck-accept'), cr = $('#ck-reject'), co = $('#cookie-open');
  if (ca) { ca.addEventListener('click', function () { store(CONSENT_KEY, 'granted'); hideBanner(); loadGA(); }); }
  if (cr) { cr.addEventListener('click', function () { store(CONSENT_KEY, 'denied'); hideBanner(); }); }
  if (co) { co.addEventListener('click', showBanner); }

 // Conversions: clicks on WhatsApp and email buttons (only recorded with consent and GA active)
 document.addEventListener('click', function (e) {
   var a = e.target.closest ? e.target.closest('[data-track]') : null;
   if (a && window.gtag) { window.gtag('event', 'contact_click', { method: a.getAttribute('data-track'), page_path: location.pathname }); }
 });

 /* ===== ENTRANCE ANIMATION ===== */
 document.documentElement.classList.add('js');
  var rv = $$('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { threshold: .12 });
    rv.forEach(function (el) { io.observe(el); });
  } else { rv.forEach(function (el) { el.classList.add('in'); }); }
  // Safety: if the observer never fires for any reason, nothing stays hidden.
 setTimeout(function () { rv.forEach(function (el) { el.classList.add('in'); }); }, 3500);

 /* ===== TABS ===== */
 var tabs = $$('[role="tab"]');
  function selectTab(t, focus) {
    tabs.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', on ? 'true' : 'false'); x.tabIndex = on ? 0 : -1; var p = document.getElementById(x.getAttribute('aria-controls')); if (p) { p.hidden = !on; } });
    if (focus) { t.focus(); }
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(t); });
    t.addEventListener('keydown', function (e) {
      var n = null;
      if (e.key === 'ArrowRight') { n = tabs[(i + 1) % tabs.length]; }
      if (e.key === 'ArrowLeft') { n = tabs[(i - 1 + tabs.length) % tabs.length]; }
      if (n) { e.preventDefault(); selectTab(n, true); }
    });
  });

 /* ===== WIDGET 1: CONVEYOR (DTS) ===== */
 (function () {
   var sl = $('#belt-temp'); if (!sl) { return; }
   var strip = $('#belt-strip'), idl = $('#belt-idler'), dot = $('#belt-dot'), txt = $('#belt-status'), out = $('#belt-read');
   var N = 56, W = 560 / N, base = 36, ns = 'http://www.w3.org/2000/svg', rects = [];
   for (var i = 0; i < N; i++) { var r = document.createElementNS(ns, 'rect'); r.setAttribute('x', 20 + i * W); r.setAttribute('y', 138); r.setAttribute('width', W + .6); r.setAttribute('height', 24); strip.appendChild(r); rects.push(r); }
   function col(t) { // 36°C green -> 70 yellow -> 110 red
   var k = Math.max(0, Math.min(1, (t - 36) / 74)); var h = 125 - 125 * k; return 'hsl(' + h + ',85%,' + (46 + 6 * k) + '%)';
   }
   function upd() {
     var T = +sl.value, cx = 300;
     rects.forEach(function (r, i) { var x = 20 + i * W + W / 2; var g = Math.exp(-Math.pow((x - cx) / 26, 2)); var t = base + (T - base) * g + (Math.sin(i * 1.7) * .6); r.setAttribute('fill', col(t)); });
     idl.setAttribute('fill', col(T));
     var cls = 'dot', msg;
     if (T >= 80) { cls += ' alarm'; msg = 'Alarm: idler overheating, section located'; }
     else if (T >= 60) { cls += ' warn'; msg = 'Warning: heating above normal'; }
     else { msg = 'Normal: no anomaly on the belt'; }
     dot.className = cls; txt.textContent = msg;
     out.textContent = fmt(T, 0) + ' °C at idler 5 (km 0.9)';
   }
   sl.addEventListener('input', upd); upd();
 })();

 /* ===== WIDGET 2: PIPELINE (leak + pig) ===== */
 (function () {
   var bL = $('#duct-leak'), bP = $('#duct-pig'); if (!bL) { return; }
   var leak = $('#leak-g'), pig = $('#pig-g'), txt = $('#duct-status'), dot = $('#duct-dot');
   function kmX(km) { return 40 + km * 52; }
   var pigOn = false, pigKm = 0, raf = null, last = 0, leakKm = null;
   function msg() {
     var m = [];
     if (leakKm !== null) { m.push('Leak located at km ' + fmt(leakKm, 1) + ' (±10 m)'); }
     if (pigOn) { m.push('Pig at km ' + fmt(pigKm, 1)); }
     txt.textContent = m.length ? m.join(' · ') : 'System monitoring the entire pipeline';
     dot.className = 'dot' + (leakKm !== null ? ' alarm' : '');
   }
   bL.addEventListener('click', function () {
     leakKm = 1.5 + Math.random() * 7.5; var x = kmX(leakKm);
     leak.setAttribute('transform', 'translate(' + x + ',0)'); leak.style.display = '';
     bL.classList.add('on'); bL.textContent = 'New leak'; msg();
   });
   function tick(ts) { if (!pigOn) { return; } var dt = Math.min(.1, (ts - last) / 1000); last = ts; pigKm += dt * .75; if (pigKm > 10) { pigKm = 0; } pig.setAttribute('transform', 'translate(' + kmX(pigKm) + ',0)'); msg(); raf = requestAnimationFrame(tick); }
   bP.addEventListener('click', function () {
     pigOn = !pigOn; bP.classList.toggle('on', pigOn); pig.style.display = pigOn ? '' : 'none';
     bP.textContent = pigOn ? 'Stop pig tracking' : 'Track pig';
     if (pigOn) { pigKm = 0; last = performance.now(); raf = requestAnimationFrame(tick); } else { cancelAnimationFrame(raf); msg(); }
   });
 })();

 /* ===== WIDGET 3: DAM (DSS + DTS) ===== */
 (function () {
   var sl = $('#dam-def'); if (!sl) { return; }
   var path = $('#dam-fiber'), seep = $('#dam-seep'), bs = $('#dam-seep-btn'), dot = $('#dam-dot'), txt = $('#dam-status'), out = $('#dam-read');
   var seepOn = false;
   function upd() {
     var d = +sl.value, a = d / 50 * 26;
     path.setAttribute('d', 'M95 150 C 200 150, 230 ' + (150 + a) + ', 300 ' + (150 + a) + ' S 400 150, 505 150');
     var cls = 'dot', m;
     if (d >= 35) { cls += ' alarm'; m = 'Alarm: deformation above the defined threshold'; }
     else if (d >= 20) { cls += ' warn'; m = 'Warning: deformation increasing, consider maintenance'; }
     else { m = 'Normal: within thresholds'; }
     if (seepOn) { m += ' · temperature variation located (possible seepage)'; if (cls === 'dot') { cls += ' warn'; } }
     dot.className = cls; txt.textContent = m; out.textContent = 'Deformation: ' + fmt(d, 0) + ' mm (example)';
   }
   sl.addEventListener('input', upd);
   bs.addEventListener('click', function () { seepOn = !seepOn; bs.classList.toggle('on', seepOn); seep.style.display = seepOn ? '' : 'none'; upd(); });
   upd();
 })();

 /* ===== WIDGET 4: PERIMETER (DAS + AI) ===== */
 (function () {
   var wrap = $('#perim-btns'); if (!wrap) { return; }
   var mark = $('#perim-mark'), ring = $('#perim-ring'), core = $('#perim-core'), txt = $('#perim-status'), dot = $('#perim-dot');
   $$('button', wrap).forEach(function (b) {
     b.addEventListener('click', function () {
       $$('button', wrap).forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on');
       var real = b.getAttribute('data-real') === '1', x = 70 + Math.random() * 460;
       mark.setAttribute('transform', 'translate(' + x + ',0)'); mark.style.display = '';
       var c = real ? '#ff4d3d' : '#8A8F94'; ring.setAttribute('stroke', c); core.setAttribute('fill', c);
       ring.classList.remove('go'); void ring.getBoundingClientRect(); ring.classList.add('go');
       dot.className = 'dot' + (real ? ' alarm' : '');
       txt.textContent = real ? 'Alarm: ' + b.getAttribute('data-name') + ' · position marked on the fence' : 'Ignored: ' + b.getAttribute('data-name') + ' · no alarm';
     });
   });
 })();
})();
