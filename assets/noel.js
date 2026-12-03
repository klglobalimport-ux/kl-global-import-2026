/* =========================================================================
   Thème Noël — K&L Global Import
   Guirlande lumineuse, neige légère, bonnet de Père Noël sur Léo, petit mot de fêtes.
   • S'éteint tout seul après le 31/12/2026 (aucune action à faire en janvier).
   • Pour retirer plus tôt / pour la suite : supprimer la ligne
       <script src="/assets/noel.js" defer></script>
     des pages (ou ce fichier).
   • Aperçu forcé : ajouter ?noel=1 à l'adresse ; masqué : ?noel=0
   • Respecte prefers-reduced-motion (pas de neige ni de clignotement).
   ========================================================================= */
(function () {
  "use strict";
  var END = Date.UTC(2026, 11, 31, 22, 59, 59); // 31/12/2026 23:59:59 heure de Paris
  var q = location.search;
  if (/[?&]noel=0\b/.test(q)) return;
  if (!/[?&]noel=1\b/.test(q) && Date.now() > END) return;
  if (window.__klNoel) return;
  window.__klNoel = true;

  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var COLORS = ["#ff3b30", "#ffd24a", "#34c759", "#5ac8fa"];

  /* ---------- styles ---------- */
  var css =
    "#kln-glow{position:fixed;inset:0;pointer-events:none;z-index:45;mix-blend-mode:screen;" +
    "background:radial-gradient(70% 28% at 0% 0%,rgba(214,58,47,.20),transparent 70%)," +
    "radial-gradient(70% 28% at 100% 0%,rgba(36,150,84,.20),transparent 70%)," +
    "radial-gradient(90% 22% at 50% 100%,rgba(255,196,80,.09),transparent 70%)}" +
    "#kln-garland{position:fixed;top:0;left:0;width:100%;height:44px;z-index:2147482000;pointer-events:none;overflow:visible}" +
    "#kln-garland .w{fill:none;stroke:#1a2a1f;stroke-width:2.6;stroke-linecap:round}" +
    "#kln-garland .b{animation:klntw 2.6s ease-in-out infinite}" +
    "#kln-garland .b.p1{animation-delay:.4s}#kln-garland .b.p2{animation-delay:.9s}#kln-garland .b.p3{animation-delay:1.5s}" +
    "@keyframes klntw{0%,100%{opacity:1}50%{opacity:.35}}" +
    "#kln-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147481000}" +
    "#kln-hello{position:fixed;left:0;right:0;bottom:46px;z-index:2147482500;display:flex;justify-content:center;pointer-events:none}" +
    "#kln-hello .i{pointer-events:auto;display:flex;align-items:center;gap:10px;max-width:min(88vw,420px);padding:10px 12px 10px 16px;border-radius:999px;color:#fff;font:600 13px/1.3 Inter,-apple-system,Segoe UI,sans-serif;" +
    "background:linear-gradient(135deg,rgba(176,30,30,.96),rgba(18,92,56,.96));border:1px solid rgba(255,214,120,.55);" +
    "box-shadow:0 8px 28px rgba(0,0,0,.5),0 0 18px rgba(255,200,90,.25);animation:klnin .7s cubic-bezier(.2,1.3,.4,1) .8s both}" +
    "#kln-hello b{color:#ffd98a;font-weight:800}" +
    "#kln-hello button{all:unset;cursor:pointer;flex:none;width:22px;height:22px;border-radius:50%;text-align:center;line-height:22px;font-size:15px;background:rgba(255,255,255,.18)}" +
    "#kln-hello button:focus-visible{outline:2px solid #ffd98a}" +
    "@keyframes klnin{from{opacity:0;transform:translateY(20px) scale(.9)}to{opacity:1;transform:none}}" +
    ".kln-hat{position:absolute;pointer-events:none;z-index:3;filter:drop-shadow(0 2px 3px rgba(0,0,0,.45))}" +
    "#klw-mascot .kln-hat{left:20%;top:-31%;width:42%;transform:rotate(-8deg)}" +
    "#klw-chat .klav{position:relative;overflow:visible}" +
    "#klw-chat .klav .kln-hat{left:8%;top:-52%;width:80%;transform:rotate(-8deg)}" +
    ".ic.leo .kln-hat{left:0;top:-15px;width:26px;transform:rotate(-8deg)}" +
    "#leoDock .kln-hat{left:30%;top:-4%;width:40%;transform:rotate(-8deg)}" +
    "@media (max-width:720px){#kln-hello{bottom:calc(10px + env(safe-area-inset-bottom,0px))}#kln-hello .i{font-size:12px;max-width:min(66vw,420px)}}" +

    "#kln-strand-l,#kln-strand-r{position:fixed;top:0;height:100%;z-index:2147481800;pointer-events:none;overflow:visible}" +
    "#kln-strand-l{left:0}#kln-strand-r{right:0;transform:scaleX(-1)}" +
    "#kln-strand-l .w,#kln-strand-r .w{fill:none;stroke:#1a2a1f;stroke-width:2.6;stroke-linecap:round}" +
    ".kln-sw{animation:klnsw 4.2s ease-in-out infinite}.kln-sw.s2{animation-duration:5.1s;animation-delay:-1.3s}.kln-sw.s3{animation-duration:3.6s;animation-delay:-2.2s}" +
    "@keyframes klnsw{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}" +
    "#kln-drift{position:fixed;left:0;bottom:0;width:100%;height:46px;z-index:2147481700;pointer-events:none}" +
    "#kln-splash{position:fixed;left:0;right:0;top:19vh;z-index:2147482800;text-align:center;pointer-events:none;animation:klnsp 6.2s ease both}" +
    "#kln-splash h2{margin:0;font:italic 800 clamp(44px,10vw,124px)/1.05 Georgia,'Times New Roman',serif;letter-spacing:.01em;" +
    "background:linear-gradient(180deg,#fff7d6,#ffd25a 45%,#c98a12);-webkit-background-clip:text;background-clip:text;color:transparent;" +
    "filter:drop-shadow(0 4px 18px rgba(0,0,0,.65)) drop-shadow(0 0 22px rgba(255,190,60,.55))}" +
    "#kln-splash p{margin:10px 0 0;color:#fff;font:600 clamp(14px,2vw,22px)/1.3 Inter,-apple-system,Segoe UI,sans-serif;text-shadow:0 2px 12px rgba(0,0,0,.9)}" +
    "@keyframes klnsp{0%{opacity:0;transform:scale(.7) translateY(20px)}12%{opacity:1;transform:none}78%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-14px) scale(1.04)}}" +
    "#kln-confetti{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147482700}" +
    ".top,header.top{box-shadow:0 1px 0 rgba(255,214,120,.55),0 8px 28px rgba(214,58,47,.28)!important;border-bottom-color:rgba(255,214,120,.45)!important}" +
    ".kln-hat-logo{left:-4px;top:-8px;width:30px;transform:rotate(-12deg);z-index:5}" +
    "@media (max-width:720px){#kln-drift{height:30px}#kln-hello{bottom:calc(34px + env(safe-area-inset-bottom,0px))}}" +
    "@media (prefers-reduced-motion:reduce){#kln-garland .b,.kln-sw{animation:none}#kln-hello .i{animation:none}#kln-splash{animation:none;opacity:0}}";
  var st = document.createElement("style");
  st.id = "kln-style";
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- halo de couleur (très léger) ---------- */
  var glow = document.createElement("div");
  glow.id = "kln-glow";
  glow.setAttribute("aria-hidden", "true");
  document.body.appendChild(glow);

  /* ---------- guirlande ---------- */
  var NS = "http://www.w3.org/2000/svg";
  var garland = document.createElementNS(NS, "svg");
  garland.id = "kln-garland";
  garland.setAttribute("aria-hidden", "true");
  document.body.appendChild(garland);
  function drawGarland() {
    var W = window.innerWidth, seg = W < 600 ? 96 : 150, n = Math.ceil(W / seg), per = 3;
    var html = "", d = "M-10,1";
    var sw = (W + 20) / n;
    for (var i = 0; i < n; i++) {
      var x0 = -10 + i * sw, x1 = x0 + sw;
      d += " Q" + (x0 + sw / 2) + ",22 " + x1 + ",1";
    }
    html += '<path class="w" d="' + d + '"/>';
    for (var s = 0; s < n; s++) {
      for (var k = 1; k <= per; k++) {
        var t = k / (per + 1), x = -10 + s * sw + t * sw;
        // courbe de Bézier quadratique : y(t) = 2·t·(1-t)·17 + 1
        var y = 2 * t * (1 - t) * 22 + 1 + 3;
        var idx = s * per + k - 1, c = COLORS[idx % COLORS.length];
        html += '<g class="b p' + (idx % 4) + '"><rect x="' + (x - 1.6) + '" y="' + (y - 5) + '" width="3.2" height="4" rx="1" fill="#2b2b2b"/>' +
          '<circle cx="' + x + '" cy="' + (y + 3) + '" r="5.6" fill="' + c + '" style="filter:drop-shadow(0 0 5px ' + c + ')"/>' +
          '<circle cx="' + (x - 1.3) + '" cy="' + (y + 1.6) + '" r="1.6" fill="#fff" opacity=".7"/></g>';
      }
    }
    garland.innerHTML = html;
  }
  drawGarland();
  var rz;
  window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(drawGarland, 150); });


  /* ---------- guirlandes latérales + grosses boules ---------- */
  function gradDefs(p) {
    var g = function (id, a, b, c) {
      return '<radialGradient id="' + p + id + '" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="' + a + '"/><stop offset=".55" stop-color="' + b + '"/><stop offset="1" stop-color="' + c + '"/></radialGradient>';
    };
    return "<defs>" + g("r", "#ff8a7c", "#d8271f", "#6e0d08") + g("o", "#fff3b8", "#e3b233", "#7d5a0c") + g("b", "#9ad8ff", "#2e9fff", "#0a3a75") + g("s", "#ffffff", "#c3c9d4", "#5f6676") + g("v", "#86e6a8", "#1fa05a", "#0a5230") + "</defs>";
  }
  function bauble(p, x, y, r, col, cls) {
    return '<g class="kln-sw ' + cls + '" style="transform-origin:' + x + "px " + (y - r - 30) + 'px">' +
      '<line x1="' + x + '" y1="' + (y - r - 30) + '" x2="' + x + '" y2="' + (y - r - 4) + '" stroke="#c9a23a" stroke-width="1.4"/>' +
      '<rect x="' + (x - r * 0.3) + '" y="' + (y - r - 7) + '" width="' + (r * 0.6) + '" height="7" rx="2" fill="#d4af37"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + p + col + ')" style="filter:drop-shadow(0 4px 6px rgba(0,0,0,.55))"/>' +
      '<ellipse cx="' + (x - r * 0.36) + '" cy="' + (y - r * 0.42) + '" rx="' + (r * 0.3) + '" ry="' + (r * 0.18) + '" fill="#fff" opacity=".6" transform="rotate(-35 ' + (x - r * 0.36) + " " + (y - r * 0.42) + ')"/></g>';
  }
  var strandL = document.createElementNS(NS, "svg"), strandR = document.createElementNS(NS, "svg");
  strandL.id = "kln-strand-l"; strandR.id = "kln-strand-r";
  strandL.setAttribute("aria-hidden", "true"); strandR.setAttribute("aria-hidden", "true");
  document.body.appendChild(strandL); document.body.appendChild(strandR);
  function drawStrands() {
    var H = window.innerHeight, wide = window.innerWidth >= 900, L = 160, n = Math.ceil((H + 20) / L), bw = wide ? 80 : 18;
    [strandL, strandR].forEach(function (sv, side) {
      var p = side ? "kr" : "kl", d = "M4,-10", h = gradDefs(p), cols = ["r", "o", "b", "s", "v"];
      sv.setAttribute("width", bw); sv.style.width = bw + "px";
      for (var i = 0; i < n; i++) { var y0 = -10 + i * L; d += " Q20," + (y0 + L / 2) + " 4," + (y0 + L); }
      h += '<path class="w" d="' + d + '"/>';
      for (var s2 = 0; s2 < n; s2++) {
        for (var k = 1; k <= 3; k++) {
          var t = k / 4, x = 4 + 2 * t * (1 - t) * 16, y = -10 + s2 * L + t * L, idx = s2 * 3 + k - 1 + side * 2, c = COLORS[idx % 4];
          h += '<g class="b p' + (idx % 4) + '"><circle cx="' + (x + 4) + '" cy="' + y + '" r="5.6" fill="' + c + '" style="filter:drop-shadow(0 0 5px ' + c + ')"/><circle cx="' + (x + 2.8) + '" cy="' + (y - 1.4) + '" r="1.6" fill="#fff" opacity=".7"/></g>';
        }
      }
      if (wide && side === 1) {
        for (var j = 0; j < n; j++) {
          var by = 190 + j * 230;
          if (by > H - 260) continue;
          h += bauble(p, 40 + (j % 2) * 8, by, 17 + (j % 3) * 4, cols[(j + side * 2) % 5], "s" + (1 + (j % 3)));
        }
      }
      sv.innerHTML = h;
    });
  }
  drawStrands();
  window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(function () { drawGarland(); drawStrands(); }, 150); });

  /* ---------- congère de neige en bas ---------- */
  var drift = document.createElementNS(NS, "svg");
  drift.id = "kln-drift"; drift.setAttribute("aria-hidden", "true");
  drift.setAttribute("viewBox", "0 0 1200 46"); drift.setAttribute("preserveAspectRatio", "none");
  drift.innerHTML = '<defs><linearGradient id="kln-dg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cfd9ea"/></linearGradient></defs>' +
    '<path d="M0 46V26C60 8 110 30 180 20S300 4 380 22 500 34 590 18 720 6 800 24 930 36 1010 18 1130 8 1200 24V46Z" fill="url(#kln-dg)" style="filter:drop-shadow(0 -3px 6px rgba(0,0,0,.35))"/>' +
    '<g fill="#fff" opacity=".9"><circle cx="120" cy="30" r="1.6"/><circle cx="330" cy="26" r="1.4"/><circle cx="560" cy="30" r="1.8"/><circle cx="880" cy="28" r="1.5"/><circle cx="1090" cy="32" r="1.6"/></g>';
  document.body.appendChild(drift);

  /* ---------- annonce « Joyeux Noël » + confettis (1 fois par visite) ---------- */
  var seen = false;
  try { seen = sessionStorage.getItem("kln-splash") === "1"; sessionStorage.setItem("kln-splash", "1"); } catch (e) {}
  if (!seen) {
    var sp = document.createElement("div");
    sp.id = "kln-splash"; sp.setAttribute("aria-hidden", "true");
    sp.innerHTML = "<h2>Joyeux Noël&nbsp;!</h2><p>Toute l'équipe K&amp;L Global Import vous souhaite de très belles fêtes 🎄</p>";
    document.body.appendChild(sp);
    setTimeout(function () { sp.remove(); }, 6400);
    if (!reduce) {
      var cc = document.createElement("canvas"); cc.id = "kln-confetti";
      cc.width = window.innerWidth; cc.height = window.innerHeight;
      document.body.appendChild(cc);
      var cx = cc.getContext("2d"), pcs = [], cols = ["#ffd24a", "#ff3b30", "#34c759", "#ffffff", "#5ac8fa", "#ff9f0a"], t0 = 0, lt = 0;
      for (var i = 0; i < 150; i++) pcs.push({ x: Math.random() * cc.width, y: -20 - Math.random() * cc.height * 0.6, w: 5 + Math.random() * 7, h: 3 + Math.random() * 5,
        vx: (Math.random() - 0.5) * 90, vy: 120 + Math.random() * 220, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 9, c: cols[i % cols.length] });
      var cf = function (ts) {
        if (!t0) { t0 = ts; lt = ts; }
        var dt = Math.min(0.05, (ts - lt) / 1000); lt = ts;
        if (ts - t0 > 5200) { cc.remove(); return; }
        cx.clearRect(0, 0, cc.width, cc.height);
        for (var j = 0; j < pcs.length; j++) {
          var q = pcs[j]; q.x += q.vx * dt + Math.sin(q.r) * 0.6; q.y += q.vy * dt; q.r += q.vr * dt;
          cx.save(); cx.translate(q.x, q.y); cx.rotate(q.r); cx.globalAlpha = Math.max(0, 1 - (ts - t0) / 5200 * 0.5);
          cx.fillStyle = q.c; cx.fillRect(-q.w / 2, -q.h / 2, q.w, q.h); cx.restore();
        }
        requestAnimationFrame(cf);
      };
      requestAnimationFrame(cf);
    }
  }

  /* ---------- neige ---------- */
  if (!reduce) {
    var cv = document.createElement("canvas");
    cv.id = "kln-snow";
    cv.setAttribute("aria-hidden", "true");
    document.body.appendChild(cv);
    var ctx = cv.getContext("2d"), flakes = [], W = 0, H = 0, running = true, last = 0;
    var size = function () {
      W = cv.width = window.innerWidth;
      H = cv.height = window.innerHeight;
      var n = Math.min(150, Math.round((W * H) / (W < 700 ? 11000 : 8500)));
      while (flakes.length < n) flakes.push(mk(true));
      flakes.length = n;
    };
    var mk = function (any) {
      var r = 0.9 + Math.random() * (Math.random() < 0.12 ? 5 : 2.4);
      return { x: Math.random() * W, y: any ? Math.random() * H : -6, r: r, vy: 22 + r * 14 + Math.random() * 10,
        ph: Math.random() * 6.28, sw: 8 + Math.random() * 18, a: 0.45 + Math.random() * 0.45 };
    };
    var frame = function (ts) {
      if (!running) return;
      var dt = Math.min(0.05, (ts - last) / 1000 || 0.016); last = ts;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#fff";
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.vy * dt; f.ph += dt * 0.9;
        var x = f.x + Math.sin(f.ph) * f.sw;
        if (f.y > H + 6) { flakes[i] = mk(false); continue; }
        ctx.globalAlpha = f.a;
        ctx.beginPath(); ctx.arc(x, f.y, f.r, 0, 6.2832); ctx.fill();
      }
      requestAnimationFrame(frame);
    };
    size();
    window.addEventListener("resize", size);
    document.addEventListener("visibilitychange", function () {
      running = !document.hidden;
      if (running) { last = 0; requestAnimationFrame(frame); }
    });
    requestAnimationFrame(frame);
  }

  /* ---------- bonnet de Père Noël ---------- */
  var HAT = '<svg class="kln-hat" viewBox="0 0 100 90" aria-hidden="true">' +
    '<path d="M12 70 C 18 30, 44 6, 74 10 C 86 12, 92 22, 90 34 C 88 28, 80 26, 72 30 C 56 38, 50 56, 52 72 Z" fill="#d8271f"/>' +
    '<path d="M12 70 C 18 30, 44 6, 74 10 C 62 18, 40 36, 36 70 Z" fill="#b01a14" opacity=".55"/>' +
    '<circle cx="86" cy="34" r="9.5" fill="#fff"/>' +
    '<rect x="6" y="64" width="86" height="19" rx="9.5" fill="#fff"/>' +
    '<rect x="6" y="64" width="86" height="19" rx="9.5" fill="none" stroke="#e6e6e6" stroke-width="1"/></svg>';
  function addHat(el) {
    if (!el || el.querySelector(".kln-hat")) return;
    var cs = getComputedStyle(el);
    if (cs.position === "static") el.style.position = "relative";
    el.insertAdjacentHTML("beforeend", HAT);
  }
  function whenEl(sel, cb) {
    var el = document.querySelector(sel);
    if (el) { cb(el); return; }
    var mo = new MutationObserver(function () {
      var e = document.querySelector(sel);
      if (e) { mo.disconnect(); cb(e); }
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(function () { mo.disconnect(); }, 20000);
  }
  whenEl("#klw-mascot", addHat);
  whenEl("#klw-chat .klav", addHat);
  whenEl(".ic.leo", addHat);
  whenEl(".top .logo, header .logo, a.logo", function (el) { if (el.querySelector(".kln-hat")) return; if (getComputedStyle(el).position === "static") el.style.position = "relative"; el.insertAdjacentHTML("beforeend", HAT.replace("kln-hat", "kln-hat kln-hat-logo")); });
  whenEl("#leoDock", addHat);

  /* ---------- Léo : voeux ---------- */
  whenEl("#klw-bubble b", function (b) { b.innerHTML = "Joyeux Noël&nbsp;🎅"; });
  whenEl("#lb b", function (b) { b.innerHTML = "Joyeux Noël&nbsp;🎅"; });
  whenEl("#klw-body .klmsg.klbot", function (m) {
    if (!/^Joyeux/.test(m.textContent)) m.insertAdjacentHTML("afterbegin", "Joyeux Noël&nbsp;! 🎄 ");
  });

  /* ---------- petit mot de fêtes ---------- */
  var closed = false;
  try { closed = sessionStorage.getItem("kln-hello") === "1"; } catch (e) {}
  if (!closed) {
    var h = document.createElement("div");
    h.id = "kln-hello";
    h.setAttribute("role", "status");
    h.innerHTML = '<div class="i"><span>🎄 <b>Joyeuses fêtes</b> de la part de toute l\'équipe K&amp;L&nbsp;!</span>' +
      '<button type="button" aria-label="Fermer le message">&times;</button></div>';
    document.body.appendChild(h);
    h.querySelector("button").addEventListener("click", function () {
      h.remove();
      try { sessionStorage.setItem("kln-hello", "1"); } catch (e) {}
    });
    setTimeout(function () { if (h.parentNode) h.style.transition = "opacity 1s", h.style.opacity = "0"; }, 14000);
    setTimeout(function () { if (h.parentNode) h.remove(); }, 15200);
  }
})();
