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
    "#kln-hello{position:fixed;left:0;right:0;bottom:14px;z-index:2147482500;display:flex;justify-content:center;pointer-events:none}" +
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
    "@media (prefers-reduced-motion:reduce){#kln-garland .b{animation:none}#kln-hello .i{animation:none}}";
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
      var n = Math.min(80, Math.round((W * H) / (W < 700 ? 20000 : 16000)));
      while (flakes.length < n) flakes.push(mk(true));
      flakes.length = n;
    };
    var mk = function (any) {
      var r = 0.8 + Math.random() * 2.2;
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
