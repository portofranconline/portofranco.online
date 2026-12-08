/* Animações do sistema Porto Franco Online — GSAP + ScrollTrigger + Lenis
   (mesma técnica das propostas: rolagem suave, pin + scrub, cortina 3D, títulos por palavra,
   parallax e inclinação no mouse). Um arquivo só para todas as páginas.
   Só mexe na aparência: não altera dados, contas, fórmulas nem a lógica do sistema. */
(function () {
  "use strict";
  if (window.__pfoAnim) return; window.__pfoAnim = 1;
  var RED = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var HOVER = window.matchMedia && matchMedia("(hover:hover) and (pointer:fine)").matches;
  var MOB = innerWidth < 700;
  var INDEX = !!document.getElementById("quem");
  var lenis = null;

  /* ---------- estilos ---------- */
  var css = [
    "html.lenis,html.lenis body{height:auto}.lenis.lenis-smooth{scroll-behavior:auto!important}.lenis.lenis-smooth [data-lenis-prevent]{overscroll-behavior:contain}.lenis.lenis-stopped{overflow:hidden}",
    "#pfoProg{position:fixed;left:0;top:0;height:3px;width:100%;transform-origin:0 50%;transform:scaleX(0);background:linear-gradient(90deg,#0b7285,#12a37a,#7ee0c3);z-index:40;pointer-events:none;box-shadow:0 0 12px rgba(18,163,122,.7)}",
    "#pfoUp{position:fixed;left:10px;bottom:62px;z-index:6;width:44px;height:44px;border:0;border-radius:14px;background:#0b1f3a;color:#fff;font-size:20px;font-weight:800;box-shadow:0 8px 20px rgba(11,31,58,.3);opacity:0;pointer-events:none;transform:translateY(20px)}",
    "#pfoUp.on{pointer-events:auto}",
    "#pfoBar{position:fixed;left:0;right:0;top:0;z-index:30;background:rgba(11,31,58,.92);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);color:#fff;transform:translateY(-110%);box-shadow:0 6px 18px rgba(11,31,58,.25)}",
    "#pfoBar .in{max-width:860px;margin:auto;display:flex;align-items:center;gap:10px;padding:9px 14px;padding-top:calc(9px + env(safe-area-inset-top))}",
    "#pfoBar img{height:28px;background:#fff;border-radius:8px;padding:3px 5px}",
    "#pfoBar .t{font-weight:800;font-size:14px;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    "#pfoBar .ch{display:flex;gap:6px}",
    "#pfoBar .ch a{display:flex;align-items:center;gap:5px;font-size:12px;font-weight:800;border-radius:999px;padding:5px 10px;color:#fff;text-decoration:none;white-space:nowrap}",
    "#pfoBar .ch .v{background:#c62828}#pfoBar .ch .a{background:#ef8f00}",
    "#pfoBar .ch i{width:7px;height:7px;border-radius:50%;background:#fff;display:inline-block;animation:pfoBlink 1.6s infinite}",
    "#pfoBar button{border:0;background:rgba(255,255,255,.14);color:#fff;border-radius:10px;width:34px;height:34px;font-size:17px;font-weight:800;flex:none}",
    "@keyframes pfoBlink{50%{opacity:.25}}",
    "@media(max-width:420px){#pfoBar .t{display:none}#pfoBar .ch{flex:1}}",
    ".pfo-live{display:inline-flex;align-items:center;gap:6px;margin-left:8px;font-size:11px;font-weight:800;background:rgba(255,255,255,.16);border-radius:999px;padding:3px 9px;color:#fff;vertical-align:middle}",
    ".pfo-live i{width:7px;height:7px;border-radius:50%;background:#7ee0c3;animation:pfoPing 2s infinite}",
    "@keyframes pfoPing{0%{box-shadow:0 0 0 0 rgba(126,224,195,.7)}70%{box-shadow:0 0 0 7px rgba(126,224,195,0)}100%{box-shadow:0 0 0 0 rgba(126,224,195,0)}}",
    "header,.top{position:relative;overflow:hidden;isolation:isolate}",
    ".pfo-grid{position:absolute;inset:-40px 0 0;pointer-events:none;z-index:-1;opacity:.2;background-image:linear-gradient(rgba(255,255,255,.35) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.35) 1px,transparent 1px);background-size:26px 26px;-webkit-mask-image:linear-gradient(100deg,transparent 10%,#000 70%);mask-image:linear-gradient(100deg,transparent 10%,#000 70%)}",
    ".pfo-orb{position:absolute;border-radius:50%;pointer-events:none;z-index:-1;filter:blur(30px);opacity:.55}",
    ".pfo-orb.a{width:220px;height:220px;right:-40px;top:-80px;background:radial-gradient(circle,#7ee0c3,transparent 70%)}",
    ".pfo-orb.b{width:180px;height:180px;left:30%;bottom:-110px;background:radial-gradient(circle,#4fb3ff,transparent 70%);opacity:.4}",
    ".pfo-scan{position:absolute;top:0;bottom:0;width:30%;left:-30%;pointer-events:none;z-index:-1;background:linear-gradient(90deg,transparent,rgba(255,255,255,.16),transparent)}",
    ".pfo-w{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em;margin-bottom:-.08em}.pfo-w>span{display:inline-block;will-change:transform}",
    ".pfo-wait,.pfo-wait *{animation-play-state:paused!important}",
    ".pfo-tilt{transform-style:preserve-3d;position:relative}",
    ".pfo-glare{position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;background:radial-gradient(circle at var(--gx,50%) var(--gy,50%),rgba(255,255,255,.35),transparent 55%);transition:opacity .3s;z-index:2}",
    ".pfo-tilt:hover .pfo-glare{opacity:1}",
    ".bt i{transition:none!important}",
    ".kv{position:relative;overflow:hidden}",
    ".kv:after{content:'';position:absolute;right:-30px;top:-30px;width:110px;height:110px;border-radius:50%;background:rgba(255,255,255,.12)}",
    "details.dv.ve .ico{position:relative}",
    "details.dv.ve .ico:after{content:'';position:absolute;inset:0;border-radius:12px;animation:pfoAlert 2.4s infinite}",
    "@keyframes pfoAlert{0%{box-shadow:0 0 0 0 rgba(255,255,255,.55)}70%{box-shadow:0 0 0 9px rgba(255,255,255,0)}100%{box-shadow:0 0 0 0 rgba(255,255,255,0)}}",
    ".fe{position:relative}",
    ".fe .pfo-line{position:absolute;left:10%;right:10%;top:50%;height:3px;border-radius:3px;background:linear-gradient(90deg,#0b7285,#12a37a);transform-origin:0 50%;z-index:0;opacity:.45}",
    ".fe div{position:relative;z-index:1}",
    ".pfo-pinhint{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:800;color:#5b6b7f;letter-spacing:.04em;text-transform:uppercase;margin-top:10px}",
    ".pfo-pinhint i{flex:1;height:4px;border-radius:4px;background:#e7edf6;overflow:hidden;position:relative}",
    ".pfo-pinhint i b{position:absolute;inset:0;background:linear-gradient(90deg,#0b7285,#12a37a);transform-origin:0 50%;transform:scaleX(0)}",
    ".card.mu,.card.vazio{position:relative;overflow:hidden}",
    ".card.mu:after,.card.vazio:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(11,114,133,.08),transparent);animation:pfoShim 1.2s infinite;pointer-events:none}",
    "@keyframes pfoShim{from{transform:translateX(-100%)}to{transform:translateX(100%)}}",
    "a.mod .ic{transition:transform .25s}a.mod:hover .ic{transform:rotate(-6deg) scale(1.08)}",
    "@media(hover:hover){a.mod:hover,.card.vc:hover,.card[data-c]:hover,.it:hover{box-shadow:0 14px 30px rgba(11,31,58,.14)}}",
    "a.mod,.card.vc,.it,.card[data-c]{transition:box-shadow .3s}",
    "nav.pfo-st{box-shadow:0 8px 18px rgba(11,31,58,.16)!important}",
    ".tabs.pfo-st{box-shadow:0 8px 12px -8px rgba(11,31,58,.25)}",
    "body{overflow-x:hidden}"
  ].join("\n");
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function load(src) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  function $$(r, s) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function marcar(el) { if (el.dataset.pfoA) return false; el.dataset.pfoA = "1"; return true; }
  function visivel(el) { return !!(el.offsetParent || el.getClientRects().length); }
  function naTela(el) { var r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }
  function emModal(el) { return !!el.closest("#sheet,#pxsheet,#sh,#pxbox,#pfoBar"); }

  /* "fresco": logo depois de abrir a página ou de um toque (aba, mês, salvar).
     Dados chegando sozinhos ou digitação não fazem a tela piscar de novo. */
  var fresco = Date.now() + 3000;
  function eFresco() { return Date.now() < fresco; }
  document.addEventListener("click", function () { fresco = Date.now() + 1500; }, true);
  document.addEventListener("change", function (e) { if (e.target && e.target.tagName === "SELECT") fresco = Date.now() + 1500; }, true);

  /* ---------- contador ---------- */
  var NUM = /(\d{1,3}(?:\.\d{3})+|\d+)(,\d{2})?/;
  var CONTA = ".kv b,.kv small,.kp b,.hk b,.res b,.fe b,.cli .v,details.dv .tx b,details.dv .tx small,.pfleg b";
  function contar(el, dur, delay) {
    if (RED || !el || el.children.length || el.dataset.pfoN) return;
    var tn = el.firstChild; if (!tn || tn.nodeType !== 3) return;
    var txt = tn.nodeValue, m = txt.match(NUM); if (!m) return;
    el.dataset.pfoN = "1";
    var dec = !!m[2], alvo = parseFloat(m[1].replace(/\./g, "") + (dec ? "." + m[2].slice(1) : ""));
    if (!(alvo > 0)) return;
    var pre = txt.slice(0, m.index), pos = txt.slice(m.index + m[0].length), o = { v: 0 };
    var fmt = function (v) { return pre + v.toLocaleString("pt-BR", { minimumFractionDigits: dec ? 2 : 0, maximumFractionDigits: dec ? 2 : 0 }) + pos; };
    tn.nodeValue = fmt(0);
    gsap.to(o, { v: alvo, duration: dur || 1.2, delay: delay || 0, ease: "power3.out", onUpdate: function () { tn.nodeValue = fmt(dec ? o.v : Math.round(o.v)); }, onComplete: function () { tn.nodeValue = txt; } });
  }
  /* contador preso na rolagem (para os blocos com pin) */
  function contarScrub(el) {
    if (!el || el.children.length) return null;
    var tn = el.firstChild; if (!tn || tn.nodeType !== 3) return null;
    var txt = tn.nodeValue, m = txt.match(NUM); if (!m) return null;
    var dec = !!m[2], alvo = parseFloat(m[1].replace(/\./g, "") + (dec ? "." + m[2].slice(1) : ""));
    var pre = txt.slice(0, m.index), pos = txt.slice(m.index + m[0].length);
    return function (p) { tn.nodeValue = p >= 1 ? txt : pre + (alvo * p).toLocaleString("pt-BR", { minimumFractionDigits: dec ? 2 : 0, maximumFractionDigits: dec ? 2 : 0 }) + pos; };
  }

  /* ---------- títulos sobem palavra por palavra ---------- */
  function dividir(t) {
    if (!t || t.dataset.pfoS || t.children.length || !t.textContent.trim() || t.matches(CONTA)) return null;
    t.dataset.pfoS = "1";
    t.innerHTML = t.textContent.trim().split(/\s+/).map(function (w) { return '<span class="pfo-w"><span>' + w.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</span></span>"; }).join(" ");
    return $$(t, ".pfo-w>span");
  }
  function titulos(el) {
    var ts = $$(el, ":scope > b:first-child, :scope > .row > b:first-child, :scope > .vh > b, :scope > h2, :scope > h3").slice(0, 2);
    var out = [];
    ts.forEach(function (t) { var w = dividir(t); if (w) out = out.concat(w); });
    return out;
  }

  /* ---------- inclinação 3D no mouse (computador) ---------- */
  var TILT = ".kv,.kp > .card,.res > div,.hk > div,.opt,.cli";
  function inclinar(root) {
    if (RED || !HOVER || !root) return;
    $$(root, TILT).forEach(function (el) {
      if (el.dataset.pfoT) return; el.dataset.pfoT = "1";
      el.classList.add("pfo-tilt");
      var gl = document.createElement("i"); gl.className = "pfo-glare"; el.appendChild(gl);
      var rx = gsap.quickTo(el, "rotationX", { duration: .5, ease: "power3" }), ry = gsap.quickTo(el, "rotationY", { duration: .5, ease: "power3" });
      gsap.set(el, { transformPerspective: 700 });
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        ry((x - .5) * 12); rx((.5 - y) * 10);
        el.style.setProperty("--gx", x * 100 + "%"); el.style.setProperty("--gy", y * 100 + "%");
      });
      el.addEventListener("pointerleave", function () { rx(0); ry(0); });
    });
  }

  /* ---------- detalhes que animam quando o bloco aparece ---------- */
  function dentro(el, d) {
    d = d || 0;
    var cs = el.matches(CONTA) ? [el] : $$(el, CONTA);
    cs.forEach(function (c, i) { contar(c, 1.3, d + .15 + i * .05); });
    var rows = $$(el, ".li, .vl, .pft, .pfdl > div, .pfleg > div").slice(0, 24);
    if (rows.length) gsap.from(rows, { opacity: 0, x: function (i) { return i % 2 ? 26 : -26; }, rotationY: function (i) { return i % 2 ? -8 : 8; }, transformPerspective: 800, duration: .6, stagger: .05, delay: d + .2, ease: "expo.out", clearProps: "transform,opacity" });
    var vb = $$(el, ".bars .bar i");
    if (vb.length) gsap.from(vb, { scaleY: 0, transformOrigin: "50% 100%", duration: 1, stagger: { each: .03, from: "center" }, delay: d + .15, ease: "expo.out", clearProps: "transform" });
    var mc = $$(el, ".mg .mc");
    if (mc.length) gsap.from(mc, { opacity: 0, scale: .5, rotationX: -60, transformPerspective: 600, duration: .5, stagger: .03, delay: d + .15, ease: "back.out(2)", clearProps: "transform,opacity" });
    var ic = $$(el, ".ic, .av, .opt span");
    if (ic.length && ic.length < 30) gsap.from(ic, { scale: .3, rotationY: 180, transformPerspective: 500, duration: .8, stagger: .04, delay: d + .15, ease: "back.out(1.8)", clearProps: "transform" });
    var tg = $$(el, ".tag").slice(0, 20);
    if (tg.length) gsap.from(tg, { opacity: 0, scale: .4, duration: .4, stagger: .03, delay: d + .35, ease: "back.out(2.5)", clearProps: "transform,opacity" });
    var bt = $$(el, ".btn, button.chip").slice(0, 8);
    if (bt.length && !el.matches(".btn")) gsap.from(bt, { opacity: 0, y: 14, duration: .45, stagger: .04, delay: d + .3, ease: "power3.out", clearProps: "transform,opacity" });
    el.classList.remove("pfo-wait");
  }

  /* ---------- cortina 3D: entrada dos blocos ---------- */
  var DE = { clipPath: "inset(0% 0% 100% 0% round 16px)", y: 70, rotationX: -18, scale: .94, transformPerspective: 1100, transformOrigin: "50% 0%", opacity: 0 };
  var PARA = { clipPath: "inset(0% 0% 0% 0% round 16px)", y: 0, rotationX: 0, scale: 1, opacity: 1 };
  function ehLista(el) { return el.matches(".card.row[data-c], .it, .li, tr"); }
  var CONT = "main,#app,#dash,#funilres,#lista,#ok,.lista,.kp,.res,.resumo,.ab,.vg,.opts,.hk,.pin-spacer";
  function itens(root) {
    var out = [];
    (function walk(c) {
      Array.prototype.forEach.call(c.children, function (el) {
        if (el.tagName === "SCRIPT" || el.tagName === "STYLE" || emModal(el)) return;
        if (el.matches(CONT)) { walk(el); return; }
        out.push(el);
      });
    })(root);
    return out;
  }
  function revelar(root) {
    if (RED) return;
    var novos = itens(root).filter(function (el) { return !el.dataset.pfoA && visivel(el); });
    if (!novos.length) return;
    var agora = [], depois = [];
    novos.forEach(function (el) { marcar(el); (naTela(el) ? agora : depois).push(el); });
    if (agora.length && eFresco()) {
      agora.forEach(function (el, i) {
        var w = titulos(el), lst = ehLista(el);
        var tl = gsap.timeline({ delay: i * .07 });
        if (lst) tl.fromTo(el, { opacity: 0, x: i % 2 ? 50 : -50, rotationY: i % 2 ? -12 : 12, transformPerspective: 1000 }, { opacity: 1, x: 0, rotationY: 0, duration: .8, ease: "expo.out", clearProps: "transform,opacity" });
        else tl.fromTo(el, DE, Object.assign({ duration: 1, ease: "expo.out", clearProps: "clipPath,transform,opacity" }, PARA));
        if (w.length) tl.from(w, { yPercent: 110, rotation: 4, duration: .7, stagger: .05, ease: "expo.out", clearProps: "transform" }, .15);
        dentro(el, i * .07);
      });
    }
    if (!depois.length) return;
    depois.forEach(function (el) { el.classList.add("pfo-wait"); });
    /* listas longas entram em lote; blocos usam a cortina 3D presa à rolagem (scrub), como na proposta */
    var lst = depois.filter(ehLista), blocos = depois.filter(function (el) { return !ehLista(el); });
    if (blocos.length > 30) { lst = lst.concat(blocos.slice(30)); blocos = blocos.slice(0, 30); }
    blocos.forEach(function (el) {
      var w = titulos(el);
      var tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 102%", end: "top 62%", scrub: .7 } });
      tl.fromTo(el, DE, Object.assign({ ease: "power2.out", duration: 1 }, PARA));
      if (w.length) tl.from(w, { yPercent: 110, rotation: 4, stagger: .08, duration: .5, ease: "power2.out" }, .3);
      ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: function () { dentro(el, 0); } });
    });
    if (lst.length) {
      gsap.set(lst, { opacity: 0, x: function (i) { return i % 2 ? 50 : -50; }, rotationY: function (i) { return i % 2 ? -12 : 12; }, transformPerspective: 1000 });
      ScrollTrigger.batch(lst, { start: "top bottom-=20", once: true, onEnter: function (b) {
        gsap.to(b, { opacity: 1, x: 0, rotationY: 0, duration: .8, stagger: .07, ease: "expo.out", clearProps: "transform,opacity" });
        b.forEach(function (el, i) { dentro(el, i * .07); });
      } });
    }
  }

  /* ---------- tabela (página Tabelas) ---------- */
  function tabela() {
    var t = document.getElementById("t"); if (!t || RED) return;
    var rows = $$(t, "tr").filter(function (r) { return !r.dataset.pfoA; });
    rows.forEach(marcar);
    if (!rows.length || !eFresco()) return;
    gsap.from(rows.slice(0, 30), { opacity: 0, x: -30, rotationX: -40, transformPerspective: 800, transformOrigin: "50% 0%", duration: .6, stagger: .025, ease: "expo.out", clearProps: "transform,opacity" });
  }

  /* ---------- barra fixa com o resumo (página inicial) ---------- */
  var chips;
  function montarBarra() {
    var bar = document.createElement("div"); bar.id = "pfoBar";
    bar.innerHTML = '<div class="in"><img src="logo.png" alt=""><div class="t">Sistema Porto Franco Online</div><div class="ch"></div><button type="button" title="Voltar ao topo" aria-label="Voltar ao topo">↑</button></div>';
    document.body.appendChild(bar); chips = bar.querySelector(".ch");
    bar.querySelector("button").onclick = topo;
    if (RED) return;
    ScrollTrigger.create({ trigger: document.querySelector("header"), start: "bottom top+=10",
      onEnter: function () { gsap.to(bar, { y: "0%", duration: .45, ease: "expo.out" }); gsap.fromTo($$(bar, ".ch a"), { y: -20, opacity: 0 }, { y: 0, opacity: 1, stagger: .06, duration: .4, delay: .1, ease: "back.out(2)" }); },
      onLeaveBack: function () { gsap.to(bar, { y: "-110%", duration: .3, ease: "power2.in" }); } });
  }
  function atualizarChips() {
    if (!chips) return;
    var kv = document.querySelectorAll(".resumo .kv");
    if (kv.length < 2) { chips.innerHTML = ""; return; }
    var n = function (k) { return k.dataset.pfoTot || "0"; };
    chips.innerHTML = '<a class="v" href="#dash"><i></i>' + n(kv[0]) + ' vencidos</a><a class="a" href="#dash">' + n(kv[1]) + " a vencer</a>";
    $$(chips, "a").forEach(function (a) { a.onclick = function (e) { e.preventDefault(); ir(document.getElementById("dash"), -70); }; });
  }
  function ir(el, off) { if (!el) return; if (lenis) lenis.scrollTo(el, { offset: off || 0, duration: 1.2 }); else window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + (off || 0), behavior: RED ? "auto" : "smooth" }); }
  function topo() { if (lenis) lenis.scrollTo(0, { duration: 1.4 }); else window.scrollTo({ top: 0, behavior: RED ? "auto" : "smooth" }); }

  /* ---------- rolagem suave, progresso, voltar ao topo ---------- */
  var PREVENT = ".wrap,.dl,#sheet,#pxsheet,#sh,#pxbox,textarea,.chips,nav,.tabs,.pfch,.pfmq";
  function prevenir() { $$(document, PREVENT).forEach(function (e) { if (!e.hasAttribute("data-lenis-prevent")) e.setAttribute("data-lenis-prevent", ""); }); }
  function rolagem() {
    if (!RED && window.Lenis) {
      lenis = new Lenis({ lerp: .1, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); }); gsap.ticker.lagSmoothing(0);
      prevenir();
      /* janela aberta (cadastro, PIX...): a página de trás fica parada */
      $$(document, "#sheet,#pxsheet").forEach(function (sh) {
        new MutationObserver(function () { if (sh.classList.contains("on")) lenis.stop(); else lenis.start(); }).observe(sh, { attributes: true, attributeFilter: ["class"] });
      });
    }
    var prog = document.createElement("div"); prog.id = "pfoProg"; document.body.appendChild(prog);
    if (!INDEX) {
      var up = document.createElement("button"); up.id = "pfoUp"; up.type = "button"; up.textContent = "↑"; up.title = "Voltar ao topo"; up.setAttribute("aria-label", "Voltar ao topo");
      up.onclick = topo; document.body.appendChild(up);
      if (!RED) ScrollTrigger.create({ start: 600, end: "max", onToggle: function (s) { up.classList.toggle("on", s.isActive); gsap.to(up, { opacity: s.isActive ? 1 : 0, y: s.isActive ? 0 : 20, rotation: s.isActive ? 0 : -90, duration: .4, ease: "back.out(2)" }); } });
      else up.style.cssText = "opacity:1;transform:none;pointer-events:auto";
    }
    if (RED) return;
    gsap.to(prog, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: true } });
    $$(document, "nav#nav, .tabs").forEach(function (n) { ScrollTrigger.create({ trigger: n, start: "top top", end: "max", toggleClass: { targets: n, className: "pfo-st" } }); });
  }

  /* ---------- cabeçalho: entrada, luzes, parallax ---------- */
  function cabecalho() {
    var hd = document.querySelector("header") || document.querySelector(".top"); if (!hd) return;
    var g = document.createElement("div"); g.className = "pfo-grid";
    var oa = document.createElement("div"); oa.className = "pfo-orb a";
    var ob = document.createElement("div"); ob.className = "pfo-orb b";
    hd.insertBefore(ob, hd.firstChild); hd.insertBefore(oa, hd.firstChild); hd.insertBefore(g, hd.firstChild);
    var sc = null;
    if (!/pfspin/.test(getComputedStyle(hd, "::after").animationName || "")) { sc = document.createElement("div"); sc.className = "pfo-scan"; hd.insertBefore(sc, hd.firstChild); }
    var deco = [g, oa, ob, sc];
    Array.prototype.forEach.call(hd.children, function (c) { if (deco.indexOf(c) < 0 && getComputedStyle(c).position === "static") c.style.position = "relative"; });
    var h1 = hd.querySelector("h1");
    if (INDEX && h1 && !h1.querySelector(".pfo-live")) { var l = document.createElement("span"); l.className = "pfo-live"; l.innerHTML = "<i></i>online"; h1.appendChild(l); }
    if (RED) return;
    /* título: separa as palavras (mantém o selo "online") */
    var palavras = [];
    if (h1) {
      Array.prototype.slice.call(h1.childNodes).forEach(function (n) {
        if (n.nodeType !== 3 || !n.nodeValue.trim()) return;
        var f = document.createDocumentFragment();
        n.nodeValue.split(/(\s+)/).forEach(function (w) {
          if (!w) return;
          if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(w)); return; }
          var o = document.createElement("span"); o.className = "pfo-w"; var i = document.createElement("span"); i.textContent = w; o.appendChild(i); f.appendChild(o); palavras.push(i);
        });
        h1.replaceChild(f, n);
      });
    }
    var img = hd.querySelector("img"), sub = hd.querySelector("small") || hd.querySelector("p");
    var tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(hd, { clipPath: "inset(0 0 100% 0)", duration: .9, clearProps: "clipPath" })
      .from([oa, ob], { scale: 0, opacity: 0, duration: 1.4, stagger: .2 }, .1);
    if (img) tl.from(img, { rotationY: 120, scale: .5, opacity: 0, transformPerspective: 600, duration: 1, ease: "back.out(1.6)", clearProps: "transform,opacity" }, .25);
    if (palavras.length) tl.from(palavras, { yPercent: 115, rotation: 6, duration: .8, stagger: .07, clearProps: "transform" }, .35);
    if (sub) tl.from(sub, { y: 14, opacity: 0, duration: .6, clearProps: "transform,opacity" }, .6);
    var extra = $$(hd, ".hk > div, .dl button, .pfcor, .pfo-live");
    if (extra.length) tl.from(extra, { y: 24, opacity: 0, rotationX: -50, transformPerspective: 700, stagger: .06, duration: .7, clearProps: "transform,opacity" }, .55);
    if (sc) gsap.fromTo(sc, { left: "-30%" }, { left: "110%", duration: 1.8, ease: "power1.inOut", repeat: -1, repeatDelay: 4.5, delay: 1 });
    gsap.to(oa, { x: -40, y: 20, duration: 6, ease: "sine.inOut", yoyo: true, repeat: -1 });
    gsap.to(ob, { x: 50, y: -15, duration: 7, ease: "sine.inOut", yoyo: true, repeat: -1 });
    /* rolagem: camadas em velocidades diferentes (parallax) */
    var conteudo = Array.prototype.filter.call(hd.children, function (c) { return deco.indexOf(c) < 0; });
    var tr = function () { return { trigger: hd, start: "top top", end: "bottom top", scrub: true }; };
    gsap.to(conteudo, { y: function (i) { return 30 + i * 14; }, opacity: .15, ease: "none", scrollTrigger: tr() });
    gsap.to(g, { y: 40, ease: "none", scrollTrigger: tr() });
    gsap.to(oa, { yPercent: 80, ease: "none", scrollTrigger: tr() });
    gsap.to(ob, { yPercent: -60, ease: "none", scrollTrigger: tr() });
    if (HOVER) {
      var mx = gsap.quickTo(oa, "xPercent", { duration: 1.2, ease: "power3" }), my = gsap.quickTo(oa, "yPercent", { duration: 1.2, ease: "power3" });
      hd.addEventListener("pointermove", function (e) { var r = hd.getBoundingClientRect(); mx(((e.clientX - r.left) / r.width - .7) * 60); my(((e.clientY - r.top) / r.height - .3) * 60); });
    }
  }

  /* ---------- página inicial: resumo, gráfico preso (pin + scrub), áreas, funil ---------- */
  function painel(box) {
    var res = box.querySelector(".resumo");
    if (res && marcar(res)) {
      var kv = $$(res, ".kv");
      kv.forEach(function (k) { marcar(k); var b = k.querySelector("b"); if (b) k.dataset.pfoTot = b.textContent; });
      atualizarChips(); inclinar(res);
      if (!RED && eFresco()) {
        gsap.from(kv, { y: 60, rotationX: -50, scale: .85, opacity: 0, transformPerspective: 900, transformOrigin: "50% 100%", duration: 1.1, stagger: .14, ease: "expo.out", clearProps: "opacity" });
        kv.forEach(function (k, i) { contar(k.querySelector("b"), 1.4, .2 + i * .14); contar(k.querySelector("small"), 1.6, .3 + i * .14); });
      }
    }
    if (RED) return;
    $$(box, ".card").forEach(function (c) {
      if (!marcar(c)) return;
      var grs = $$(c, ".gr");
      if (grs.length && naTela(c)) { /* já aparece ao abrir: anima sozinho */
        var wt = titulos(c), tt = gsap.timeline();
        tt.fromTo(c, DE, Object.assign({ duration: 1, ease: "expo.out", clearProps: "clipPath,transform,opacity" }, PARA));
        if (wt.length) tt.from(wt, { yPercent: 110, stagger: .05, duration: .6, ease: "expo.out", clearProps: "transform" }, .15);
        grs.forEach(function (gr, gi) {
          tt.from(gr.querySelector(".gt"), { x: -20, opacity: 0, duration: .4 }, .3 + gi * .25);
          $$(gr, ".bt").forEach(function (bt, bi) {
            var i = bt.querySelector("i"), wd = i.style.width;
            tt.fromTo(i, { width: "0%" }, { width: wd, duration: 1.1, ease: "expo.out" }, .4 + gi * .25 + bi * .1);
            tt.add(function () { contar(bt.querySelector("span"), 1); }, .4 + gi * .25 + bi * .1);
          });
        });
        tt.from($$(c, ".leg span"), { opacity: 0, y: 8, stagger: .08, duration: .3 }, "-=.6");
        return;
      }
      if (grs.length) { /* gráfico vencidos x a vencer: fica preso e as barras enchem conforme rola */
        var w = titulos(c);
        var hint = document.createElement("div"); hint.className = "pfo-pinhint"; hint.innerHTML = "<span>role para ver</span><i><b></b></i>"; c.appendChild(hint);
        var hb = hint.querySelector("b");
        var tl = gsap.timeline({ scrollTrigger: { trigger: c, start: MOB ? "top 70px" : "top 90px", end: "+=" + (MOB ? 420 : 520), pin: true, scrub: .8, anticipatePin: 1 } });
        tl.fromTo(c, { rotationX: -10, scale: .95, transformPerspective: 1200 }, { rotationX: 0, scale: 1, duration: .3, ease: "power2.out" }, 0);
        if (w.length) tl.from(w, { yPercent: 110, stagger: .03, duration: .2 }, 0);
        tl.to(hb, { scaleX: 1, ease: "none", duration: 1 }, 0);
        grs.forEach(function (gr, gi) {
          tl.from(gr.querySelector(".gt"), { x: -30, opacity: 0, duration: .15 }, .08 + gi * .3);
          $$(gr, ".bt").forEach(function (bt, bi) {
            var i = bt.querySelector("i"), wd = i.style.width, sp = bt.querySelector("span"), up = contarScrub(sp), o = { p: 0 };
            var t0 = .12 + gi * .3 + bi * .08;
            tl.fromTo(i, { width: "0%" }, { width: wd, duration: .35, ease: "power2.out" }, t0);
            if (up) tl.to(o, { p: 1, duration: .35, ease: "power2.out", onUpdate: function () { up(o.p); } }, t0);
            tl.from(sp, { opacity: 0, x: -10, duration: .1 }, t0);
          });
        });
        tl.from($$(c, ".leg span"), { opacity: 0, y: 8, stagger: .05, duration: .1 }, .8);
        tl.to(hint, { opacity: 0, duration: .08 }, .92);
        return;
      }
      if (c.classList.contains("vc") && naTela(c)) {
        var dsn = $$(c, "details.dv"), wn = titulos(c);
        gsap.timeline().fromTo(c, DE, Object.assign({ duration: 1, ease: "expo.out", clearProps: "clipPath,transform,opacity" }, PARA))
          .from(dsn, { y: 40, rotationX: -60, opacity: 0, transformPerspective: 800, stagger: .12, duration: .8, ease: "expo.out", clearProps: "transform,opacity" }, .25)
          .from(wn, { yPercent: 110, stagger: .05, duration: .6, ease: "expo.out", clearProps: "transform" }, .15)
          .add(function () { dsn.forEach(function (d, i) { contar(d.querySelector(".tx b"), 1, i * .1); contar(d.querySelector(".tx small"), 1.2, i * .1); }); }, .4);
        return;
      }
      if (c.classList.contains("vc")) { /* blocos de cada área: cortina 3D presa na rolagem */
        var ds = $$(c, "details.dv"), w2 = titulos(c);
        var tl2 = gsap.timeline({ scrollTrigger: { trigger: c, start: "top 100%", end: "top 55%", scrub: .7 } });
        tl2.fromTo(c, DE, Object.assign({ duration: 1, ease: "power2.out" }, PARA))
          .from(ds, { y: 40, rotationX: -60, opacity: 0, transformPerspective: 800, stagger: .15, duration: .7, ease: "power2.out" }, .3);
        if (w2.length) tl2.from(w2, { yPercent: 110, stagger: .06, duration: .5 }, .2);
        ScrollTrigger.create({ trigger: c, start: "top 70%", once: true, onEnter: function () { ds.forEach(function (d, i) { contar(d.querySelector(".tx b"), 1, i * .1); contar(d.querySelector(".tx small"), 1.2, i * .1); }); } });
      }
    });
  }
  function funilInicio(box) {
    var fn = box.querySelector(".fn"); if (!fn || !marcar(fn) || RED) return;
    var fe = fn.querySelector(".fe"), its = fe ? Array.prototype.slice.call(fe.children) : [];
    var ln = document.createElement("span"); ln.className = "pfo-line"; if (fe) fe.insertBefore(ln, fe.firstChild);
    var w = titulos(fn);
    if (naTela(fn)) {
      var tf = gsap.timeline();
      tf.fromTo(fn, DE, Object.assign({ duration: 1, ease: "expo.out", clearProps: "clipPath,transform,opacity" }, PARA))
        .fromTo(ln, { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "power2.inOut" }, .3)
        .from(its, { y: 30, scale: .6, rotationY: 90, opacity: 0, transformPerspective: 600, duration: .6, stagger: .1, ease: "back.out(2)", clearProps: "transform,opacity" }, .3)
        .add(function () { its.forEach(function (d) { contar(d.querySelector("b"), .8); }); contar(fn.querySelector(".mu b"), 1); }, .5);
      if (w.length) tf.from(w, { yPercent: 110, stagger: .05, duration: .6, ease: "expo.out", clearProps: "transform" }, .15);
      return;
    }
    /* funil preso: a linha corre e cada etapa acende conforme rola */
    var tl = gsap.timeline({ scrollTrigger: { trigger: fn, start: MOB ? "top 70px" : "top 90px", end: "+=" + (MOB ? 360 : 440), pin: true, scrub: .8, anticipatePin: 1 } });
    tl.fromTo(fn, { rotationX: -10, scale: .95, transformPerspective: 1200 }, { rotationX: 0, scale: 1, duration: .2 }, 0);
    if (w.length) tl.from(w, { yPercent: 110, stagger: .03, duration: .15 }, 0);
    tl.fromTo(ln, { scaleX: 0 }, { scaleX: 1, duration: .8, ease: "none" }, .1);
    its.forEach(function (d, i) {
      var b = d.querySelector("b"), up = contarScrub(b), o = { p: 0 }, t0 = .1 + i * .16;
      tl.from(d, { y: 30, scale: .6, rotationY: 90, opacity: 0, transformPerspective: 600, duration: .14, ease: "back.out(2)" }, t0);
      if (up) tl.to(o, { p: 1, duration: .14, onUpdate: function () { up(o.p); } }, t0);
    });
    var mb = fn.querySelector(".mu b"), upm = contarScrub(mb), om = { p: 0 };
    if (upm) tl.to(om, { p: 1, duration: .2, onUpdate: function () { upm(om.p); } }, .8);
  }

  /* lista de clientes (vencidos / a vencer) abre com movimento */
  document.addEventListener("toggle", function (e) {
    var d = e.target; if (RED || !d.matches || !d.matches("details.dv") || !d.open || !window.gsap) return;
    var dl = d.querySelector(".dl"); if (!dl) return;
    if (lenis) dl.setAttribute("data-lenis-prevent", "");
    gsap.from(dl, { clipPath: "inset(0 0 100% 0)", duration: .5, ease: "expo.out", clearProps: "clipPath" });
    gsap.from($$(dl, ".vl").slice(0, 20), { opacity: 0, x: -24, rotationY: 20, transformPerspective: 700, duration: .5, stagger: .04, delay: .08, ease: "expo.out", clearProps: "transform,opacity" });
    setTimeout(function () { ScrollTrigger.refresh(); }, 400);
  }, true);

  /* janelas (cadastro, PIX...) abrem em 3D */
  function janelas() {
    $$(document, "#sheet, #pxsheet").forEach(function (sh) {
      new MutationObserver(function () {
        var on = sh.classList.contains("on");
        if (on && !sh.dataset.pfoOn && !RED) {
          var box = sh.firstElementChild;
          if (lenis) prevenir();
          gsap.fromTo(sh, { backgroundColor: "rgba(11,31,58,0)" }, { backgroundColor: "rgba(11,31,58,.55)", duration: .35, clearProps: "backgroundColor" });
          if (box) {
            gsap.fromTo(box, { y: 80, rotationX: 25, scale: .9, opacity: 0, transformPerspective: 1000, transformOrigin: "50% 100%" }, { y: 0, rotationX: 0, scale: 1, opacity: 1, duration: .7, ease: "expo.out", clearProps: "transform,opacity" });
            gsap.from($$(box, "label, input, select, textarea, .btn").slice(0, 30), { opacity: 0, y: 12, duration: .4, stagger: .015, delay: .15, ease: "power2.out", clearProps: "transform,opacity" });
          }
        }
        sh.dataset.pfoOn = on ? "1" : "";
      }).observe(sh, { attributes: true, attributeFilter: ["class"] });
    });
  }

  var tm = null, ocupado = false;
  function varrer() {
    if (ocupado) return; ocupado = true;
    try {
      ScrollTrigger.getAll().forEach(function (t) { if (t.trigger && !t.trigger.isConnected) t.kill(); });
      var d = document.getElementById("dash"); if (d) painel(d);
      var f = document.getElementById("funilres"); if (f) funilInicio(f);
      var m = document.querySelector("main"); if (m) { revelar(m); inclinar(m); }
      tabela();
      if (eFresco()) $$(document, ".hk b").forEach(function (b, i) { contar(b, 1.2, i * .07); });
      inclinar(document.querySelector("header"));
      if (lenis) prevenir();
    } finally { ocupado = false; }
    clearTimeout(tm); tm = setTimeout(function () { ScrollTrigger.refresh(); }, 200);
  }

  function iniciar() {
    gsap.registerPlugin(ScrollTrigger);
    rolagem(); if (INDEX) montarBarra(); cabecalho(); janelas();
    var m = document.querySelector("main");
    if (m) new MutationObserver(function (ms) {
      /* ignora o que as próprias animações mudam (títulos divididos, pin) */
      var proprias = ms.every(function (x) { var t = x.target; return t.nodeType === 1 && (t.dataset.pfoS || t.classList.contains("pin-spacer") || t.classList.contains("pfo-pinhint")); });
      if (!proprias) varrer();
    }).observe(m, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });
    var hk = document.getElementById("hk"); if (hk) new MutationObserver(varrer).observe(hk, { childList: true });
    varrer();
    addEventListener("load", function () { ScrollTrigger.refresh(); });
  }

  var V = "3.12.5";
  load("https://cdn.jsdelivr.net/npm/gsap@" + V + "/dist/gsap.min.js")
    .then(function () { return load("https://cdn.jsdelivr.net/npm/gsap@" + V + "/dist/ScrollTrigger.min.js"); })
    .then(function () { return load("https://unpkg.com/lenis@1.1.13/dist/lenis.min.js").catch(function () {}); })
    .then(function () { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar(); })
    .catch(function () { /* sem internet para o GSAP: o sistema segue normal, só sem animação */ });
})();
