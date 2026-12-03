/* =========================================================================
   Ambiance de Noël « cinéma » — K&L Global Import
   Aurores boréales, neige avec profondeur de champ, bokeh doré, givre,
   étoile filante, poussière d'or qui suit le curseur, annonce élégante.
   • S'éteint tout seul après le 31/12/2026.
   • Retirer plus tôt : supprimer <script src="/assets/noel.js" defer></script>
   • Aperçu forcé : ?noel=1   — masqué : ?noel=0
   • Respecte prefers-reduced-motion (alors : halo fixe seulement).
   ========================================================================= */
(function () {
  "use strict";
  var END = Date.UTC(2026, 11, 31, 22, 59, 59); // 31/12/2026 23:59:59, heure de Paris
  var q = location.search;
  if (/[?&]noel=0\b/.test(q)) return;
  if (!/[?&]noel=1\b/.test(q) && Date.now() > END) return;
  if (window.__klNoel) return;
  window.__klNoel = true;

  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var coarse = window.matchMedia && matchMedia("(pointer: coarse)").matches;

  /* ---------- textes selon la date (heure de Paris) ---------- */
  var now;
  try { now = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Paris" })); } catch (e) { now = new Date(); }
  var d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()), xm = new Date(now.getFullYear(), 11, 25);
  var days = Math.round((xm - d0) / 864e5);
  var forceAn = /[?&]fete=an\b/.test(q);
  var forceNoel = /[?&]fete=noel\b/.test(q), inDec = now.getMonth() === 11;
  var phase = forceAn || (inDec && now.getDate() >= 26) ? "an" : (forceNoel || (inDec && now.getDate() >= 20) ? "noel" : "avant");
  var FIREWORKS = forceAn || (now.getMonth() === 11 && now.getDate() === 31);
  var T_TITLE = phase === "an" ? "Bonne année" : (phase === "noel" ? "Joyeux Noël" : "Les fêtes approchent");
  var T_SUB = phase === "an" ? "Toute l'équipe K&amp;L Global Import vous présente ses meilleurs vœux pour 2027" : "Toute l'équipe K&amp;L Global Import vous souhaite de très belles fêtes";
  var T_PILL = phase === "an" ? "✦ <b>Meilleurs vœux 2027</b> de toute l'équipe K&amp;L" :
    phase === "noel" ? "✦ <b>Joyeux Noël</b> de la part de toute l'équipe K&amp;L" :
    "✦ <b>Noël dans " + days + " jour" + (days > 1 ? "s" : "") + "</b> — toute l'équipe K&amp;L vous souhaite de belles fêtes";
  var T_LEO = phase === "an" ? "Bonne année&nbsp;🥂" : (phase === "noel" ? "Joyeux Noël&nbsp;🎅" : "Bientôt Noël&nbsp;🎅");
  var T_LEO_MSG = phase === "an" ? "Bonne année&nbsp;! 🥂 " : (phase === "noel" ? "Joyeux Noël&nbsp;! 🎄 " : "Bientôt Noël&nbsp;! 🎄 ");

  /* ---------- styles ---------- */
  var css =
    /* aurore boréale (dégradés radiaux : léger pour le GPU) */
    "@property --c{syntax:'<color>';inherits:false;initial-value:rgba(0,0,0,0)}" +
    "#kln-aurora{position:fixed;left:0;right:0;top:0;height:60vh;z-index:44;pointer-events:none;overflow:hidden;opacity:.85}" +
    "#kln-aurora i{position:absolute;border-radius:50%;will-change:transform;background:radial-gradient(closest-side,var(--c),rgba(0,0,0,0));transition:--c 3.5s ease}" +
    "#kln-aurora .a1{--c:rgba(30,230,170,.55);left:-18vw;top:-26vh;width:84vw;height:56vh;animation:kna1 21s ease-in-out infinite alternate}" +
    "#kln-aurora .a2{--c:rgba(70,130,255,.50);left:22vw;top:-30vh;width:80vw;height:54vh;animation:kna2 26s ease-in-out infinite alternate}" +
    "#kln-aurora .a3{--c:rgba(170,90,255,.42);right:-20vw;top:-26vh;width:76vw;height:52vh;animation:kna3 23s ease-in-out infinite alternate}" +
    "@keyframes kna1{to{transform:translate(18vw,6vh) scale(1.2)}}" +
    "@keyframes kna2{to{transform:translate(-22vw,8vh) scale(.85)}}" +
    "@keyframes kna3{to{transform:translate(-16vw,4vh) scale(1.15)}}" +
    /* bokeh doré */
    "#kln-bokeh{position:fixed;inset:0;z-index:46;pointer-events:none;overflow:hidden}" +
    "#kln-bokeh i{position:absolute;border-radius:50%;opacity:var(--o1);animation:knbk var(--d) ease-in-out infinite alternate}" +
    "@keyframes knbk{to{transform:translate(var(--dx),-70px) scale(1.18);opacity:var(--o2)}}" +
    /* givre */
    "#kln-frost{position:fixed;inset:0;z-index:47;pointer-events:none;" +
    "box-shadow:inset 0 0 170px 26px rgba(175,220,255,.30),inset 0 0 60px 8px rgba(255,255,255,.18)}" +
    "#kln-ice{position:fixed;inset:0;width:100%;height:100%;z-index:47;pointer-events:none;opacity:.6}" +
    /* neige / poussière d'or */
    "#kln-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147481000}" +
    /* étoile filante */
    ".kln-ss{position:fixed;width:150px;height:2px;z-index:2147481200;pointer-events:none;border-radius:2px;" +
    "background:linear-gradient(90deg,#fff,rgba(255,255,255,0));box-shadow:0 0 10px 1px rgba(200,225,255,.8);opacity:0;" +
    "animation:knss 1s cubic-bezier(.3,.1,.5,1) forwards}" +
    "@keyframes knss{0%{opacity:0;transform:rotate(-26deg) translateX(0)}12%{opacity:1}100%{opacity:0;transform:rotate(-26deg) translateX(-420px)}}" +
    /* annonce */
    "#kln-splash{position:fixed;left:0;right:0;top:20vh;z-index:2147482800;text-align:center;pointer-events:none;animation:knsp 6.4s ease both}" +
    "#kln-splash:before{content:'';position:absolute;left:50%;top:50%;width:min(90vw,900px);height:260px;transform:translate(-50%,-50%);" +
    "background:radial-gradient(closest-side,rgba(255,200,110,.22),transparent);filter:blur(10px)}" +
    "#kln-splash h2{position:relative;margin:0;font:400 clamp(26px,5.4vw,70px)/1.1 'Playfair Display',Georgia,'Times New Roman',serif;letter-spacing:.34em;text-transform:uppercase;padding-left:.34em;" +
    "background:linear-gradient(100deg,#a8741f 0%,#ffe6a3 30%,#fff 50%,#ffe6a3 70%,#a8741f 100%);background-size:260% 100%;" +
    "-webkit-background-clip:text;background-clip:text;color:transparent;animation:knsh 3.4s ease .3s both;filter:drop-shadow(0 4px 16px rgba(0,0,0,.7))}" +
    "#kln-splash i{display:block;height:1px;width:0;margin:20px auto 0;background:linear-gradient(90deg,transparent,#ffd98a,transparent);animation:knln 1.8s ease .5s forwards}" +
    "#kln-splash p{position:relative;margin:16px 0 0;color:#f3e7cf;font:500 clamp(12px,1.6vw,18px)/1.4 Inter,-apple-system,Segoe UI,sans-serif;letter-spacing:.22em;text-transform:uppercase;text-shadow:0 2px 14px rgba(0,0,0,.9)}" +
    "@keyframes knsp{0%{opacity:0;transform:translateY(16px)}14%{opacity:1;transform:none}80%{opacity:1}100%{opacity:0;transform:translateY(-10px)}}" +
    "@keyframes knsh{from{background-position:150% 0}to{background-position:-60% 0}}" +
    "@keyframes knln{to{width:min(56vw,520px)}}" +
    /* petit mot */
    "#kln-hello{position:fixed;left:0;right:0;bottom:22px;z-index:2147482500;display:flex;justify-content:center;pointer-events:none}" +
    "#kln-hello .i{pointer-events:auto;display:flex;align-items:center;gap:12px;max-width:min(90vw,440px);padding:10px 12px 10px 18px;border-radius:999px;color:#f3e7cf;" +
    "font:500 13px/1.35 Inter,-apple-system,Segoe UI,sans-serif;letter-spacing:.02em;background:rgba(14,14,18,.72);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);" +
    "border:1px solid rgba(255,214,140,.45);box-shadow:0 10px 34px rgba(0,0,0,.55),0 0 24px rgba(255,200,110,.14);animation:knin .8s cubic-bezier(.2,1,.3,1) 1s both}" +
    "#kln-hello b{color:#ffd98a;font-weight:700}" +
    "#kln-hello button{all:unset;cursor:pointer;flex:none;width:22px;height:22px;border-radius:50%;text-align:center;line-height:22px;font-size:15px;background:rgba(255,255,255,.12)}" +
    "#kln-hello button:focus-visible{outline:2px solid #ffd98a}" +
    "@keyframes knin{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}" +
    /* lanterne qui suit le curseur */
    "#kln-light{position:fixed;inset:0;z-index:48;pointer-events:none;" +
    "background:radial-gradient(circle 300px at var(--lx,50%) var(--ly,50%),rgba(255,206,130,.17),rgba(255,206,130,.05) 55%,transparent 75%)}" +
    "#kln-toast{position:fixed;left:0;right:0;top:86px;z-index:2147482900;display:flex;justify-content:center;pointer-events:none;animation:knin .5s ease both}" +
    "#kln-toast span{padding:11px 20px;border-radius:999px;color:#f3e7cf;font:600 14px/1.3 Inter,-apple-system,Segoe UI,sans-serif;background:rgba(14,14,18,.78);" +
    "-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border:1px solid rgba(255,214,140,.55);box-shadow:0 10px 34px rgba(0,0,0,.55),0 0 28px rgba(255,90,70,.25)}" +
    /* menu : filet doré */
    ".top,header.top{box-shadow:0 1px 0 rgba(255,214,140,.35)!important}" +
    /* bonnet de Léo */
    ".kln-hat{position:absolute;pointer-events:none;z-index:3;filter:drop-shadow(0 2px 3px rgba(0,0,0,.45))}" +
    "#klw-mascot .kln-hat{left:20%;top:-31%;width:42%;transform:rotate(-8deg)}" +
    "#klw-chat .klav{position:relative;overflow:visible}" +
    "#klw-chat .klav .kln-hat{left:8%;top:-52%;width:80%;transform:rotate(-8deg)}" +
    ".ic.leo .kln-hat{left:0;top:-15px;width:26px;transform:rotate(-8deg)}" +
    "#leoDock .kln-hat{left:30%;top:-4%;width:40%;transform:rotate(-8deg)}" +
    "@media (max-width:720px){#kln-hello{bottom:calc(14px + env(safe-area-inset-bottom,0px))}#kln-hello .i{font-size:12px;max-width:min(68vw,440px)}#kln-aurora{height:48vh}}" +
    "@media (prefers-reduced-motion:reduce){#kln-aurora i,#kln-bokeh i,#kln-hello .i,#kln-splash,#kln-splash h2,#kln-splash i{animation:none!important}#kln-splash{opacity:0}#kln-splash i{width:min(56vw,520px)}}";
  var st = document.createElement("style");
  st.id = "kln-style";
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- aurore, bokeh, givre ---------- */
  var au = document.createElement("div");
  au.id = "kln-aurora"; au.setAttribute("aria-hidden", "true");
  au.innerHTML = '<i class="a1"></i><i class="a2"></i><i class="a3"></i>';
  document.body.appendChild(au);

  var bk = document.createElement("div");
  bk.id = "kln-bokeh"; bk.setAttribute("aria-hidden", "true");
  var nb = window.innerWidth < 700 ? 9 : 16, bh = "";
  for (var i = 0; i < nb; i++) {
    var sz = 26 + Math.random() * 110, x = Math.random() * 100, y = 52 + Math.random() * 56;
    var hue = Math.random() < 0.8 ? "255,205,120" : (Math.random() < 0.5 ? "255,235,200" : "170,210,255");
    var o1 = (0.10 + Math.random() * 0.16).toFixed(2), o2 = (0.05 + Math.random() * 0.16).toFixed(2);
    bh += '<i style="left:' + x.toFixed(1) + "vw;top:" + y.toFixed(1) + "vh;width:" + sz.toFixed(0) + "px;height:" + sz.toFixed(0) + "px;" +
      "background:radial-gradient(circle,rgba(" + hue + ",.75) 0%,rgba(" + hue + ",.28) 45%,rgba(" + hue + ",0) 70%);" +
      "--o1:" + o1 + ";--o2:" + o2 + ";--dx:" + ((Math.random() - 0.5) * 90).toFixed(0) + "px;--d:" + (7 + Math.random() * 9).toFixed(1) + "s;animation-delay:-" + (Math.random() * 9).toFixed(1) + 's"></i>';
  }
  bk.innerHTML = bh;
  document.body.appendChild(bk);

  var fr = document.createElement("div");
  fr.id = "kln-frost"; fr.setAttribute("aria-hidden", "true");
  document.body.appendChild(fr);

  /* ---------- givre : fougères de glace qui poussent depuis les bords ---------- */
  var icePts = [], iceQ = [], iceCv = document.createElement("canvas"), iceX = iceCv.getContext("2d"), iceRun = false;
  iceCv.id = "kln-ice"; iceCv.setAttribute("aria-hidden", "true");
  document.body.appendChild(iceCv);
  function iceStep(n) {
    iceX.lineCap = "round"; iceX.shadowColor = "rgba(190,225,255,.85)"; iceX.shadowBlur = 3;
    for (var k = 0; k < n && iceQ.length; k++) {
      var b = iceQ.shift(), seg = 5 + Math.random() * 4, a = b.a + (Math.random() - 0.5) * 0.25;
      var nx = b.x + Math.cos(a) * seg, ny = b.y + Math.sin(a) * seg;
      iceX.strokeStyle = "rgba(232,246,255," + Math.max(0.2, 0.62 - b.d * 0.13) + ")"; iceX.lineWidth = Math.max(0.5, 1.6 - b.d * 0.4);
      iceX.beginPath(); iceX.moveTo(b.x, b.y); iceX.lineTo(nx, ny); iceX.stroke();
      if (icePts.length < 520 && Math.random() < 0.025) icePts.push([nx, ny]);
      b.x = nx; b.y = ny; b.a = a; b.l -= seg;
      if (b.l > 0) {
        iceQ.push(b);
        if (b.d < 3 && Math.random() < 0.17 - b.d * 0.035) { var sd = Math.random() < 0.5 ? 1 : -1; iceQ.push({ x: nx, y: ny, a: a + sd * (0.7 + Math.random() * 0.4), l: b.l * (0.45 + Math.random() * 0.2), d: b.d + 1 }); }
      }
    }
  }
  function iceSeed() {
    var w = iceCv.width = window.innerWidth, h = iceCv.height = window.innerHeight, mob = w < 700, gap = mob ? 150 : 95, x, y, k;
    iceX.clearRect(0, 0, w, h); icePts = []; iceQ = [];
    var add = function (px, py, ang, len) { iceQ.push({ x: px, y: py, a: ang, l: len, d: 0 }); };
    var j = function () { return (Math.random() - 0.5) * 0.7; };
    for (x = 16; x < w; x += gap * (0.6 + Math.random() * 0.8)) { add(x, 0, Math.PI / 2 + j(), 40 + Math.random() * 90); add(x, h, -Math.PI / 2 + j(), 22 + Math.random() * 50); }
    for (y = 16; y < h; y += gap * (0.6 + Math.random() * 0.8)) { add(0, y, j(), 40 + Math.random() * 90); add(w, y, Math.PI + j(), 40 + Math.random() * 90); }
    [[0, 0, Math.PI / 4], [w, 0, 3 * Math.PI / 4], [0, h, -Math.PI / 4], [w, h, -3 * Math.PI / 4]].forEach(function (c) {
      for (k = 0; k < 7; k++) add(c[0], c[1], c[2] + (Math.random() - 0.5) * 1.3, 110 + Math.random() * (mob ? 80 : 150));
    });
    // grain de givre le long des bords
    for (k = 0; k < (mob ? 1200 : 2600); k++) {
      var side = (Math.random() * 4) | 0, d = Math.pow(Math.random(), 2.2) * 150, px = Math.random() * w, py = Math.random() * h;
      if (side === 0) py = d; else if (side === 1) py = h - d; else if (side === 2) px = d; else px = w - d;
      iceX.fillStyle = "rgba(235,247,255," + (0.08 + Math.random() * 0.3) + ")"; iceX.fillRect(px, py, 1 + Math.random() * 1.6, 1 + Math.random() * 1.6);
    }
  }
  function iceGrow() { iceStep(26); if (iceQ.length) requestAnimationFrame(iceGrow); else iceRun = false; }
  iceSeed();
  if (reduce) { while (iceQ.length) iceStep(500); } else { iceRun = true; setTimeout(function () { requestAnimationFrame(iceGrow); }, 700); }
  var iceRz;
  window.addEventListener("resize", function () { clearTimeout(iceRz); iceRz = setTimeout(function () { iceSeed(); while (iceQ.length) iceStep(500); }, 250); });

  /* ---------- neige avec profondeur de champ + poussière d'or ---------- */
  if (!reduce) {
    var cv = document.createElement("canvas");
    cv.id = "kln-snow"; cv.setAttribute("aria-hidden", "true");
    document.body.appendChild(cv);
    var ctx = cv.getContext("2d"), W = 0, H = 0, flakes = [], sparks = [], running = true, last = 0, T = 0, mx = 0, lastSy = window.pageYOffset || 0, gust = null, gustNext = /[?&]gust=1\b/.test(q) ? 3 : 35, glintT = 1;
    // sprite doux pour les flocons proches (flous)
    var sp = document.createElement("canvas"); sp.width = sp.height = 64;
    var sc = sp.getContext("2d"), gr = sc.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.45, "rgba(255,255,255,.55)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    sc.fillStyle = gr; sc.fillRect(0, 0, 64, 64);
    var LAYERS = [
      { share: 0.44, r: [0.6, 1.2], v: [14, 26], a: [0.35, 0.6], par: 0.4, kind: 0 },
      { share: 0.38, r: [1.2, 2.5], v: [30, 54], a: [0.5, 0.9], par: 1, kind: 0 },
      { share: 0.09, r: [5, 11], v: [62, 100], a: [0.14, 0.30], par: 2.6, kind: 1 },
      { share: 0.05, r: [7, 15], v: [26, 46], a: [0.45, 0.8], par: 1.6, kind: 2 }
    ];
    // vrais cristaux de neige à six branches (3 variantes)
    var CR = [0, 1, 2].map(function (v) {
      var c = document.createElement("canvas"); c.width = c.height = 96;
      var g = c.getContext("2d"); g.translate(48, 48); g.strokeStyle = "#fff"; g.lineCap = "round"; g.shadowColor = "rgba(190,225,255,.9)"; g.shadowBlur = 5;
      for (var a = 0; a < 6; a++) {
        g.save(); g.rotate(a * Math.PI / 3); g.lineWidth = 2.4; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -42); g.stroke(); g.lineWidth = 1.6;
        [[0.36, 13 + v * 2], [0.62, 10 + v * 2], [0.82, 6 + v]].forEach(function (b) {
          var y = -42 * b[0]; g.beginPath(); g.moveTo(0, y); g.lineTo(-b[1] * 0.7, y - b[1] * 0.7); g.moveTo(0, y); g.lineTo(b[1] * 0.7, y - b[1] * 0.7); g.stroke();
        });
        if (v === 2) { g.beginPath(); g.moveTo(-5, -44); g.lineTo(0, -38); g.lineTo(5, -44); g.stroke(); }
        g.restore();
      }
      return c;
    });
    var rnd = function (a) { return a[0] + Math.random() * (a[1] - a[0]); };
    var mk = function (li, any) {
      var L = LAYERS[li];
      return { l: li, x: Math.random() * W, y: any ? Math.random() * H : -12, r: rnd(L.r), vy: rnd(L.v), ph: Math.random() * 6.28, sw: 6 + Math.random() * 14, a: rnd(L.a), rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.9, spr: (Math.random() * 3) | 0 };
    };
    var size = function () {
      W = cv.width = window.innerWidth; H = cv.height = window.innerHeight;
      var n = Math.max(90, Math.min(W < 700 ? 170 : 300, Math.round((W * H) / (W < 700 ? 6200 : 4300))));
      flakes = [];
      LAYERS.forEach(function (L, li) { for (var k = 0, c = Math.round(n * L.share); k < c; k++) flakes.push(mk(li, true)); });
    };
    var star = function (x, y, s, a, c) {
      ctx.globalAlpha = a; ctx.fillStyle = c || "#ffe2a0";
      ctx.fillRect(x - s, y - 0.6, s * 2, 1.2); ctx.fillRect(x - 0.6, y - s, 1.2, s * 2);
      ctx.beginPath(); ctx.arc(x, y, s * 0.35, 0, 6.2832); ctx.fill();
    };
    /* feux d'artifice (31/12) */
    var rockets = [], bursts = [], nextRocket = 1.2, FWC = ["#ffd98a", "#ffffff", "#9ad8ff", "#ff9eb5", "#ffcf5a"];
    var fwStep = function (dt) {
      if (!FIREWORKS) return;
      var i, k;
      nextRocket -= dt;
      if (nextRocket <= 0) {
        nextRocket = 0.9 + Math.random() * 1.6;
        rockets.push({ x: W * (0.15 + Math.random() * 0.7), y: H + 10, vy: -(H * 0.9 + Math.random() * H * 0.25), ty: H * (0.16 + Math.random() * 0.3), c: FWC[(Math.random() * FWC.length) | 0] });
      }
      ctx.globalCompositeOperation = "lighter";
      for (i = rockets.length - 1; i >= 0; i--) {
        var r = rockets[i];
        r.vy *= Math.pow(0.45, dt); r.y += r.vy * dt;
        ctx.globalAlpha = 0.9; ctx.fillStyle = "#ffe9b0"; ctx.fillRect(r.x - 1, r.y, 2, 12);
        if (r.y <= r.ty || r.vy > -90) {
          var n = 64 + ((Math.random() * 30) | 0);
          for (k = 0; k < n; k++) { var a = Math.random() * 6.2832, sp = 70 + Math.random() * 190; bursts.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1.3 + Math.random() * 0.9, c: r.c }); }
          rockets.splice(i, 1);
        }
      }
      for (i = bursts.length - 1; i >= 0; i--) {
        var b = bursts[i]; b.life -= dt;
        if (b.life <= 0) { bursts.splice(i, 1); continue; }
        b.vx *= 0.985; b.vy = b.vy * 0.985 + 90 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
        ctx.globalAlpha = Math.min(1, b.life / 1.1); ctx.fillStyle = b.c;
        ctx.beginPath(); ctx.arc(b.x, b.y, 1.8, 0, 6.2832); ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    };
    /* le nez rouge qui traverse le ciel (cliquable) */
    var rdA = null, rdNext = /[?&]rudolph=1\b/.test(q) ? 2 : 14;
    var rdStep = function (dt) {
      rdNext -= dt;
      if (!rdA && rdNext <= 0) { rdA = { t: 0, dur: 6, ltr: Math.random() < 0.5, by: H * (0.09 + Math.random() * 0.13) }; rdNext = 45 + Math.random() * 40; }
      if (!rdA) return;
      var a = rdA; a.t += dt;
      var p = a.t / a.dur;
      if (p >= 1) { rdA = null; return; }
      a.x = a.ltr ? -40 + (W + 80) * p : W + 40 - (W + 80) * p;
      a.y = a.by + Math.sin(p * 9) * 16 + p * H * 0.04;
      ctx.save();
      ctx.shadowColor = "rgba(255,40,40,.95)"; ctx.shadowBlur = 24; ctx.globalAlpha = 1;
      ctx.fillStyle = "#ff3b30"; ctx.beginPath(); ctx.arc(a.x, a.y, 4.2, 0, 6.2832); ctx.fill();
      ctx.shadowBlur = 0; ctx.fillStyle = "#ffd0c8"; ctx.beginPath(); ctx.arc(a.x - 1, a.y - 1, 1.4, 0, 6.2832); ctx.fill();
      ctx.restore();
      if (sparks.length < 150) for (var k = 0; k < 2; k++) sparks.push({ x: a.x - (a.ltr ? 1 : -1) * (4 + Math.random() * 12), y: a.y + (Math.random() - 0.5) * 8, vx: (Math.random() - 0.5) * 16, vy: Math.random() * 18, s: 1.6 + Math.random() * 2.4, life: 1.1, max: 1.1 });
    };
    var frame = function (ts) {
      if (!running) return;
      var dt = Math.min(0.05, (ts - last) / 1000 || 0.016); last = ts; T += dt;
      var wind = Math.sin(T * 0.15) * 18 + Math.sin(T * 0.37) * 8;
      gustNext -= dt;
      if (!gust && gustNext <= 0) {
        gust = { t: 0, dur: 6.5, dir: Math.random() < 0.5 ? 1 : -1 }; gustNext = 40 + Math.random() * 35;
        for (var g0 = 0, gn = W < 700 ? 40 : 90; g0 < gn; g0++) { var tf = mk(Math.random() < 0.7 ? 1 : 0, true); tf.tmp = true; tf.y = Math.random() * H * 0.7; flakes.push(tf); }
      }
      if (gust) { gust.t += dt; var gp = gust.t / gust.dur; if (gp >= 1) gust = null; else { var ge = Math.sin(Math.PI * gp); wind += gust.dir * 190 * ge * ge; } }
      var sy = window.pageYOffset || 0, ds = Math.max(-120, Math.min(120, sy - lastSy)); lastSy = sy;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i], L = LAYERS[f.l];
        f.y += f.vy * dt - ds * L.par * 0.3; f.ph += dt * 0.8; f.x += wind * L.par * dt;
        var x = f.x + Math.sin(f.ph) * f.sw + mx * 26 * L.par;
        if (f.y > H + 14 || f.y < -40 || x < -30 || x > W + 30) {
          if (f.tmp) { flakes.splice(i, 1); i--; continue; }
          var nf = mk(f.l, false); if (f.y < -40) nf.y = H + 10;
          if (x < -30) nf.x = W + 10; else if (x > W + 30) nf.x = -10;
          flakes[i] = nf; continue;
        }
        ctx.globalAlpha = f.a;
        if (L.kind === 1) ctx.drawImage(sp, x - f.r, f.y - f.r, f.r * 2, f.r * 2);
        else if (L.kind === 2) { f.rot += f.vr * dt; ctx.save(); ctx.translate(x, f.y); ctx.rotate(f.rot); ctx.drawImage(CR[f.spr], -f.r, -f.r, f.r * 2, f.r * 2); ctx.restore(); }
        else { ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x, f.y, f.r, 0, 6.2832); ctx.fill(); }
      }
      for (var j = sparks.length - 1; j >= 0; j--) {
        var p = sparks[j]; p.life -= dt;
        if (p.life <= 0) { sparks.splice(j, 1); continue; }
        p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 40 * dt;
        star(p.x, p.y, p.s * (0.5 + p.life / p.max * 0.5), Math.max(0, p.life / p.max), p.c);
      }
      glintT -= dt;
      if (glintT <= 0 && icePts.length) { glintT = 0.3 + Math.random() * 0.6; var gq = icePts[(Math.random() * icePts.length) | 0]; sparks.push({ x: gq[0], y: gq[1], vx: 0, vy: 0, s: 3 + Math.random() * 3.5, life: 1, max: 1, c: "#eaf6ff" }); }
      fwStep(dt); rdStep(dt);
      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    };
    size();
    window.addEventListener("resize", size);
    /* éclat doré au clic / au toucher (et clic sur le nez rouge = surprise) */
    window.addEventListener("click", function (e) {
      var hit = rdA && Math.hypot(e.clientX - rdA.x, e.clientY - rdA.y) < 50, n = hit ? 46 : 16;
      for (var k = 0; k < n; k++) {
        var a = Math.random() * 6.2832, sp = (hit ? 90 : 50) + Math.random() * (hit ? 200 : 120);
        sparks.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, s: 2 + Math.random() * 3, life: 0.9, max: 0.9, c: hit && k % 2 ? "#ff7a6a" : null });
      }
      if (hit) { rdA = null; toast("Ho ho ho ! 🎅 Vous l'avez vu passer…"); }
    }, { passive: true });
    var toast = function (txt) {
      var t = document.createElement("div");
      t.id = "kln-toast"; t.innerHTML = "<span>" + txt + "</span>";
      document.body.appendChild(t);
      setTimeout(function () { t.style.transition = "opacity .6s"; t.style.opacity = "0"; }, 3200);
      setTimeout(function () { t.remove(); }, 3900);
    };
    /* lanterne qui suit la souris (ordinateur) */
    if (!coarse) {
      var lt = document.createElement("div"); lt.id = "kln-light"; lt.setAttribute("aria-hidden", "true");
      document.body.appendChild(lt);
      var lx = 0, ly = 0, lpend = false;
      window.addEventListener("mousemove", function (e) {
        lx = e.clientX; ly = e.clientY;
        if (!lpend) { lpend = true; requestAnimationFrame(function () { lpend = false; lt.style.setProperty("--lx", lx + "px"); lt.style.setProperty("--ly", ly + "px"); }); }
      }, { passive: true });
    }
    /* l'aurore change de couleurs au fil du défilement */
    var PAL = [["rgba(30,230,170,.38)", "rgba(70,130,255,.34)", "rgba(170,90,255,.28)"],
      ["rgba(60,170,255,.38)", "rgba(140,90,255,.34)", "rgba(255,110,200,.26)"],
      ["rgba(255,190,90,.34)", "rgba(255,120,80,.28)", "rgba(150,90,255,.26)"],
      ["rgba(30,230,170,.36)", "rgba(255,215,120,.30)", "rgba(70,130,255,.30)"]];
    var palCur = -1, palTick = false;
    var palSet = function () {
      var de = document.documentElement, max = Math.max(1, de.scrollHeight - window.innerHeight);
      var b = Math.min(3, Math.floor(((window.pageYOffset || 0) / max) * 4));
      if (b === palCur) return;
      palCur = b;
      for (var i = 0; i < 3; i++) au.children[i].style.setProperty("--c", PAL[b][i]);
    };
    window.addEventListener("scroll", function () {
      if (palTick) return; palTick = true;
      requestAnimationFrame(function () { palTick = false; palSet(); });
    }, { passive: true });

    document.addEventListener("visibilitychange", function () {
      running = !document.hidden;
      if (running) { last = 0; requestAnimationFrame(frame); }
    });
    if (!coarse) {
      var lastSp = 0;
      window.addEventListener("mousemove", function (e) {
        mx = e.clientX / window.innerWidth - 0.5;
        var now = performance.now();
        if (now - lastSp < 38 || sparks.length > 70) return;
        lastSp = now;
        for (var k = 0; k < 2; k++) sparks.push({ x: e.clientX + (Math.random() - 0.5) * 8, y: e.clientY + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 50, vy: (Math.random() - 0.5) * 40 - 14, s: 2.2 + Math.random() * 3.2, life: 0.9, max: 0.9 });
      }, { passive: true });
    }
    requestAnimationFrame(frame);

    // étoile filante, de temps en temps
    var shoot = function () {
      if (!document.hidden) {
        var s = document.createElement("div");
        s.className = "kln-ss";
        s.style.top = (4 + Math.random() * 24) + "vh";
        s.style.left = (45 + Math.random() * 48) + "vw";
        document.body.appendChild(s);
        setTimeout(function () { s.remove(); }, 1200);
      }
      setTimeout(shoot, 8000 + Math.random() * 9000);
    };
    setTimeout(shoot, 3500);
  }

  /* ---------- annonce élégante (1 fois par visite) ---------- */
  var seen = false;
  try { seen = sessionStorage.getItem("kln-splash") === "1"; sessionStorage.setItem("kln-splash", "1"); } catch (e) {}
  if (!seen) {
    var sa = document.createElement("div");
    sa.id = "kln-splash"; sa.setAttribute("aria-hidden", "true");
    sa.innerHTML = "<h2>" + T_TITLE + "</h2><i></i><p>" + T_SUB + "</p>";
    document.body.appendChild(sa);
    setTimeout(function () { sa.remove(); }, 6600);
  }

  /* ---------- bonnet de Père Noël sur Léo ---------- */
  var HAT = '<svg class="kln-hat" viewBox="0 0 100 90" aria-hidden="true">' +
    '<path d="M12 70 C 18 30, 44 6, 74 10 C 86 12, 92 22, 90 34 C 88 28, 80 26, 72 30 C 56 38, 50 56, 52 72 Z" fill="#d8271f"/>' +
    '<path d="M12 70 C 18 30, 44 6, 74 10 C 62 18, 40 36, 36 70 Z" fill="#b01a14" opacity=".55"/>' +
    '<circle cx="86" cy="34" r="9.5" fill="#fff"/>' +
    '<rect x="6" y="64" width="86" height="19" rx="9.5" fill="#fff"/>' +
    '<rect x="6" y="64" width="86" height="19" rx="9.5" fill="none" stroke="#e6e6e6" stroke-width="1"/></svg>';
  function addHat(el) {
    if (!el || el.querySelector(".kln-hat")) return;
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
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
  whenEl("#leoDock", addHat);

  /* ---------- Léo : voeux ---------- */
  whenEl("#klw-bubble b", function (b) { b.innerHTML = T_LEO; });
  whenEl("#lb b", function (b) { b.innerHTML = T_LEO; });
  whenEl("#klw-body .klmsg.klbot", function (m) {
    if (!/^(Joyeux|Bonne|Bientôt)/.test(m.textContent)) m.insertAdjacentHTML("afterbegin", T_LEO_MSG);
  });

  /* ---------- petit mot de fêtes ---------- */
  var closed = false;
  try { closed = sessionStorage.getItem("kln-hello") === "1"; } catch (e) {}
  if (!closed) {
    var h = document.createElement("div");
    h.id = "kln-hello"; h.setAttribute("role", "status");
    h.innerHTML = '<div class="i"><span>' + T_PILL + '</span>' +
      '<button type="button" aria-label="Fermer le message">&times;</button></div>';
    document.body.appendChild(h);
    h.querySelector("button").addEventListener("click", function () {
      h.remove();
      try { sessionStorage.setItem("kln-hello", "1"); } catch (e) {}
    });
    setTimeout(function () { if (h.parentNode) { h.style.transition = "opacity 1s"; h.style.opacity = "0"; } }, 14000);
    setTimeout(function () { if (h.parentNode) h.remove(); }, 15200);
  }
})();
