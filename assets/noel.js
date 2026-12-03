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

  /* ---------- styles ---------- */
  var css =
    /* aurore boréale */
    "#kln-aurora{position:fixed;left:0;right:0;top:0;height:62vh;z-index:44;pointer-events:none;overflow:hidden;mix-blend-mode:screen;" +
    "-webkit-mask-image:linear-gradient(#000 25%,transparent);mask-image:linear-gradient(#000 25%,transparent);opacity:.8}" +
    "#kln-aurora i{position:absolute;border-radius:50%;filter:blur(64px);will-change:transform}" +
    "#kln-aurora .a1{left:-10vw;top:-14vh;width:62vw;height:40vh;background:rgba(30,230,170,.38);animation:kna1 21s ease-in-out infinite alternate}" +
    "#kln-aurora .a2{left:30vw;top:-18vh;width:58vw;height:38vh;background:rgba(70,130,255,.34);animation:kna2 26s ease-in-out infinite alternate}" +
    "#kln-aurora .a3{right:-12vw;top:-12vh;width:54vw;height:36vh;background:rgba(170,90,255,.28);animation:kna3 23s ease-in-out infinite alternate}" +
    "@keyframes kna1{to{transform:translate(18vw,6vh) scale(1.25)}}" +
    "@keyframes kna2{to{transform:translate(-22vw,8vh) scale(.85)}}" +
    "@keyframes kna3{to{transform:translate(-16vw,4vh) scale(1.2)}}" +
    /* bokeh doré */
    "#kln-bokeh{position:fixed;inset:0;z-index:46;pointer-events:none;overflow:hidden;mix-blend-mode:screen}" +
    "#kln-bokeh i{position:absolute;border-radius:50%;opacity:var(--o1);animation:knbk var(--d) ease-in-out infinite alternate}" +
    "@keyframes knbk{to{transform:translate(var(--dx),-70px) scale(1.18);opacity:var(--o2)}}" +
    /* givre */
    "#kln-frost{position:fixed;inset:0;z-index:47;pointer-events:none;mix-blend-mode:screen;" +
    "box-shadow:inset 0 0 130px 10px rgba(170,215,255,.20),inset 0 0 36px 2px rgba(255,255,255,.10)}" +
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
    "#kln-splash h2{position:relative;margin:0;font:400 clamp(30px,6.2vw,78px)/1.1 'Playfair Display',Georgia,'Times New Roman',serif;letter-spacing:.34em;text-transform:uppercase;padding-left:.34em;" +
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

  /* ---------- neige avec profondeur de champ + poussière d'or ---------- */
  if (!reduce) {
    var cv = document.createElement("canvas");
    cv.id = "kln-snow"; cv.setAttribute("aria-hidden", "true");
    document.body.appendChild(cv);
    var ctx = cv.getContext("2d"), W = 0, H = 0, flakes = [], sparks = [], running = true, last = 0, T = 0, mx = 0;
    // sprite doux pour les flocons proches (flous)
    var sp = document.createElement("canvas"); sp.width = sp.height = 64;
    var sc = sp.getContext("2d"), gr = sc.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.45, "rgba(255,255,255,.55)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    sc.fillStyle = gr; sc.fillRect(0, 0, 64, 64);
    var LAYERS = [
      { share: 0.52, r: [0.6, 1.2], v: [14, 26], a: [0.35, 0.6], par: 0.4, soft: false },
      { share: 0.36, r: [1.2, 2.4], v: [30, 52], a: [0.5, 0.85], par: 1, soft: false },
      { share: 0.12, r: [5, 11], v: [62, 100], a: [0.14, 0.30], par: 2.6, soft: true }
    ];
    var rnd = function (a) { return a[0] + Math.random() * (a[1] - a[0]); };
    var mk = function (li, any) {
      var L = LAYERS[li];
      return { l: li, x: Math.random() * W, y: any ? Math.random() * H : -12, r: rnd(L.r), vy: rnd(L.v), ph: Math.random() * 6.28, sw: 6 + Math.random() * 14, a: rnd(L.a) };
    };
    var size = function () {
      W = cv.width = window.innerWidth; H = cv.height = window.innerHeight;
      var n = Math.max(44, Math.min(130, Math.round((W * H) / (W < 700 ? 12000 : 8200))));
      flakes = [];
      LAYERS.forEach(function (L, li) { for (var k = 0, c = Math.round(n * L.share); k < c; k++) flakes.push(mk(li, true)); });
    };
    var star = function (x, y, s, a) {
      ctx.globalAlpha = a; ctx.fillStyle = "#ffe2a0";
      ctx.fillRect(x - s, y - 0.6, s * 2, 1.2); ctx.fillRect(x - 0.6, y - s, 1.2, s * 2);
      ctx.beginPath(); ctx.arc(x, y, s * 0.35, 0, 6.2832); ctx.fill();
    };
    var frame = function (ts) {
      if (!running) return;
      var dt = Math.min(0.05, (ts - last) / 1000 || 0.016); last = ts; T += dt;
      var wind = Math.sin(T * 0.15) * 18 + Math.sin(T * 0.37) * 8;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i], L = LAYERS[f.l];
        f.y += f.vy * dt; f.ph += dt * 0.8; f.x += wind * L.par * dt;
        var x = f.x + Math.sin(f.ph) * f.sw + mx * 26 * L.par;
        if (f.y > H + 14 || x < -30 || x > W + 30) {
          var nf = mk(f.l, false);
          if (x < -30) nf.x = W + 10; else if (x > W + 30) nf.x = -10;
          flakes[i] = nf; continue;
        }
        ctx.globalAlpha = f.a;
        if (L.soft) ctx.drawImage(sp, x - f.r, f.y - f.r, f.r * 2, f.r * 2);
        else { ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x, f.y, f.r, 0, 6.2832); ctx.fill(); }
      }
      for (var j = sparks.length - 1; j >= 0; j--) {
        var p = sparks[j]; p.life -= dt;
        if (p.life <= 0) { sparks.splice(j, 1); continue; }
        p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 40 * dt;
        star(p.x, p.y, p.s * (0.5 + p.life / p.max * 0.5), Math.max(0, p.life / p.max));
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    };
    size();
    window.addEventListener("resize", size);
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
    sa.innerHTML = "<h2>Joyeux Noël</h2><i></i><p>Toute l'équipe K&amp;L Global Import vous souhaite de très belles fêtes</p>";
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
    h.id = "kln-hello"; h.setAttribute("role", "status");
    h.innerHTML = '<div class="i"><span>✦ <b>Joyeuses fêtes</b> de la part de toute l\'équipe K&amp;L</span>' +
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
