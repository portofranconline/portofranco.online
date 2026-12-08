/* Animações do painel do sistema (GSAP + ScrollTrigger).
   Só mexe na aparência: não altera dados nem a lógica do sistema. */
(function () {
  "use strict";
  var RED = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- estilos ---------- */
  var css = [
    "#pfoProg{position:fixed;left:0;top:0;height:3px;width:100%;transform-origin:0 50%;transform:scaleX(0);background:linear-gradient(90deg,#0b7285,#12a37a,#7ee0c3);z-index:40;pointer-events:none}",
    "#pfoBar{position:fixed;left:0;right:0;top:0;z-index:30;background:rgba(11,31,58,.92);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);color:#fff;transform:translateY(-110%);box-shadow:0 6px 18px rgba(11,31,58,.25)}",
    "#pfoBar .in{max-width:860px;margin:auto;display:flex;align-items:center;gap:10px;padding:9px 14px calc(9px);padding-top:calc(9px + env(safe-area-inset-top))}",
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
    ".pfo-live i{width:7px;height:7px;border-radius:50%;background:#7ee0c3;box-shadow:0 0 0 0 rgba(126,224,195,.7);animation:pfoPing 2s infinite}",
    "@keyframes pfoPing{70%{box-shadow:0 0 0 7px rgba(126,224,195,0)}100%{box-shadow:0 0 0 0 rgba(126,224,195,0)}}",
    "header{position:relative;overflow:hidden}",
    "header .pfo-grid{position:absolute;inset:0;pointer-events:none;opacity:.18;background-image:linear-gradient(rgba(255,255,255,.35) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.35) 1px,transparent 1px);background-size:26px 26px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 60%);mask-image:linear-gradient(90deg,transparent,#000 60%)}",
    "header .pfo-scan{position:absolute;top:0;bottom:0;width:30%;left:-30%;pointer-events:none;background:linear-gradient(90deg,transparent,rgba(255,255,255,.14),transparent)}",
    "header .row{position:relative}",
    ".bt i{transition:none!important}",
    ".gr{position:relative}",
    ".kv{position:relative;overflow:hidden}",
    ".kv:after{content:'';position:absolute;right:-30px;top:-30px;width:110px;height:110px;border-radius:50%;background:rgba(255,255,255,.12)}",
    "details.dv.ve .ico{position:relative}",
    "details.dv.ve .ico:after{content:'';position:absolute;inset:0;border-radius:12px;box-shadow:0 0 0 0 rgba(255,255,255,.6);animation:pfoAlert 2.4s infinite}",
    "@keyframes pfoAlert{0%{box-shadow:0 0 0 0 rgba(255,255,255,.55)}70%{box-shadow:0 0 0 9px rgba(255,255,255,0)}100%{box-shadow:0 0 0 0 rgba(255,255,255,0)}}",
    ".fe{position:relative}",
    ".fe .pfo-line{position:absolute;left:10%;right:10%;top:50%;height:3px;border-radius:3px;background:linear-gradient(90deg,#0b7285,#12a37a);transform-origin:0 50%;z-index:0;opacity:.35}",
    ".fe div{position:relative;z-index:1}",
    ".card.mu{position:relative;overflow:hidden}",
    ".card.mu:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(11,114,133,.08),transparent);animation:pfoShim 1.2s infinite}",
    "@keyframes pfoShim{from{transform:translateX(-100%)}to{transform:translateX(100%)}}",
    "a.mod,.card{will-change:auto}",
    "a.mod .ic{transition:transform .25s}a.mod:hover .ic{transform:rotate(-6deg) scale(1.06)}",
    "@media(hover:hover){a.mod:hover,.card.vc:hover{box-shadow:0 10px 24px rgba(11,31,58,.12)}}",
    "a.mod,.card.vc{transition:box-shadow .25s,transform .12s}"
  ].join("\n");
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function load(src) {
    return new Promise(function (ok, no) {
      var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s);
    });
  }

  /* ---------- contador (mantém "R$", "em atraso" etc.) ---------- */
  var NUM = /(\d{1,3}(?:\.\d{3})+|\d+)(,\d{2})?/;
  function contar(el, dur, delay) {
    if (!el || el.children.length || el.dataset.pfoN) return;
    var txt = el.textContent, m = txt.match(NUM); if (!m) return;
    el.dataset.pfoN = "1";
    var dec = !!m[2], alvo = parseFloat(m[1].replace(/\./g, "") + (dec ? "." + m[2].slice(1) : ""));
    if (!(alvo > 0)) return;
    var pre = txt.slice(0, m.index), pos = txt.slice(m.index + m[0].length), o = { v: 0 };
    var fmt = function (v) { return pre + v.toLocaleString("pt-BR", { minimumFractionDigits: dec ? 2 : 0, maximumFractionDigits: dec ? 2 : 0 }) + pos; };
    var tn = el.firstChild; if (!tn || tn.nodeType !== 3) return;
    tn.nodeValue = fmt(0);
    gsap.to(o, { v: alvo, duration: dur || 1.1, delay: delay || 0, ease: "power2.out", onUpdate: function () { tn.nodeValue = fmt(dec ? o.v : Math.round(o.v)); }, onComplete: function () { tn.nodeValue = txt; } });
  }

  function marcar(el) { if (el.dataset.pfoA) return false; el.dataset.pfoA = "1"; return true; }

  /* ---------- barra fixa com o resumo ---------- */
  var bar, chips;
  function montarBarra() {
    var prog = document.createElement("div"); prog.id = "pfoProg"; document.body.appendChild(prog);
    bar = document.createElement("div"); bar.id = "pfoBar";
    bar.innerHTML = '<div class="in"><img src="logo.png" alt=""><div class="t">Sistema Porto Franco Online</div><div class="ch"></div><button type="button" title="Voltar ao topo" aria-label="Voltar ao topo">↑</button></div>';
    document.body.appendChild(bar); chips = bar.querySelector(".ch");
    bar.querySelector("button").onclick = function () { window.scrollTo({ top: 0, behavior: RED ? "auto" : "smooth" }); };
    if (RED) return;
    gsap.to(prog, { scaleX: 1, ease: "none", scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: .3 } });
    var hd = document.querySelector("header");
    ScrollTrigger.create({ trigger: hd, start: "bottom top+=10", onEnter: function () { gsap.to(bar, { y: "0%", duration: .35, ease: "power3.out" }); }, onLeaveBack: function () { gsap.to(bar, { y: "-110%", duration: .3, ease: "power2.in" }); } });
  }
  function atualizarChips() {
    if (!chips) return;
    var kv = document.querySelectorAll(".resumo .kv");
    if (kv.length < 2) { chips.innerHTML = ""; return; }
    var n = function (k) { var b = k.querySelector("b"); return b ? (k.dataset.pfoTot || b.textContent) : "0"; };
    chips.innerHTML = '<a class="v" href="#dash"><i></i>' + n(kv[0]) + " vencidos</a>" + '<a class="a" href="#dash">' + n(kv[1]) + " a vencer</a>";
    chips.querySelectorAll("a").forEach(function (a) { a.onclick = function (e) { e.preventDefault(); var d = document.getElementById("dash"); if (d) window.scrollTo({ top: d.getBoundingClientRect().top + scrollY - 70, behavior: RED ? "auto" : "smooth" }); }; });
  }

  /* ---------- cabeçalho ---------- */
  function cabecalho() {
    var hd = document.querySelector("header"); if (!hd) return;
    var g = document.createElement("div"); g.className = "pfo-grid"; hd.insertBefore(g, hd.firstChild);
    var sc = document.createElement("div"); sc.className = "pfo-scan"; hd.insertBefore(sc, hd.firstChild);
    var h1 = hd.querySelector("h1");
    if (h1 && !h1.querySelector(".pfo-live")) { var l = document.createElement("span"); l.className = "pfo-live"; l.innerHTML = "<i></i>online"; h1.appendChild(l); }
    if (RED) return;
    var tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(hd, { yPercent: -30, opacity: 0, duration: .5 })
      .from(hd.querySelector("img"), { scale: .6, rotate: -8, opacity: 0, duration: .5, ease: "back.out(2)" }, "-=.2")
      .from([h1, hd.querySelector("small")], { x: -16, opacity: 0, stagger: .08, duration: .45 }, "-=.3")
      .fromTo(sc, { left: "-30%" }, { left: "110%", duration: 1.4, ease: "power1.inOut" }, "-=.2");
    gsap.to(sc, { left: "110%", startAt: { left: "-30%" }, duration: 1.6, ease: "power1.inOut", repeat: -1, repeatDelay: 5, delay: 3 });
    gsap.to(g, { backgroundPosition: "0 -40px", ease: "none", scrollTrigger: { trigger: hd, start: "top top", end: "bottom top", scrub: true } });
  }

  /* ---------- painel de vencimentos ---------- */
  function painel(box) {
    var res = box.querySelector(".resumo");
    if (res && marcar(res)) {
      var kv = res.querySelectorAll(".kv");
      kv.forEach(function (k) { var b = k.querySelector("b"); if (b) k.dataset.pfoTot = b.textContent; });
      atualizarChips();
      if (!RED) {
        gsap.from(kv, { y: 26, scale: .95, opacity: 0, duration: .6, stagger: .12, ease: "back.out(1.6)", clearProps: "transform,opacity" });
        kv.forEach(function (k, i) { contar(k.querySelector("b"), 1.2, .15 + i * .12); contar(k.querySelector("small"), 1.4, .25 + i * .12); });
      }
    }
    if (RED) return;
    box.querySelectorAll(".card").forEach(function (c) {
      if (!marcar(c)) return;
      var grs = c.querySelectorAll(".gr");
      if (grs.length) { /* gráfico vencidos x a vencer */
        gsap.set(c, { opacity: 0, y: 30 });
        ScrollTrigger.create({ trigger: c, start: "top 88%", once: true, onEnter: function () {
          var tl = gsap.timeline();
          tl.to(c, { opacity: 1, y: 0, duration: .5, ease: "power3.out", clearProps: "transform" });
          grs.forEach(function (gr, gi) {
            tl.from(gr.querySelector(".gt"), { x: -14, opacity: 0, duration: .35 }, .2 + gi * .25);
            gr.querySelectorAll(".bt").forEach(function (bt, bi) {
              var i = bt.querySelector("i"), w = i.style.width;
              tl.fromTo(i, { width: "0%" }, { width: w, duration: .9, ease: "power3.out" }, .3 + gi * .25 + bi * .1);
              tl.from(bt.querySelector("span"), { opacity: 0, x: -8, duration: .3, onStart: function () { contar(bt.querySelector("span"), .9); } }, .45 + gi * .25 + bi * .1);
            });
          });
          tl.from(c.querySelectorAll(".leg span"), { opacity: 0, y: 6, stagger: .08, duration: .3 }, "-=.3");
        } });
        return;
      }
      if (c.classList.contains("vc")) { /* blocos de cada área */
        var ds = c.querySelectorAll("details.dv");
        gsap.set(c, { opacity: 0, y: 30 }); gsap.set(ds, { opacity: 0, y: 14, scale: .97 });
        ScrollTrigger.create({ trigger: c, start: "top 90%", once: true, onEnter: function () {
          gsap.timeline()
            .to(c, { opacity: 1, y: 0, duration: .5, ease: "power3.out", clearProps: "transform" })
            .from(c.querySelector(".vh"), { opacity: 0, x: -12, duration: .35 }, "-=.3")
            .to(ds, { opacity: 1, y: 0, scale: 1, duration: .45, stagger: .1, ease: "back.out(1.7)", clearProps: "transform" }, "-=.2")
            .add(function () { ds.forEach(function (d, i) { contar(d.querySelector(".tx b"), .8, i * .08); contar(d.querySelector(".tx small"), 1, i * .08); }); }, "-=.35");
        } });
      }
    });
  }

  /* abre/fecha a lista de clientes com movimento */
  document.addEventListener("toggle", function (e) {
    var d = e.target; if (RED || !d.matches || !d.matches("details.dv") || !d.open || !window.gsap) return;
    var dl = d.querySelector(".dl"); if (!dl) return;
    gsap.from(dl, { height: 0, opacity: 0, duration: .35, ease: "power2.out", clearProps: "height,opacity" });
    gsap.from(dl.querySelectorAll(".vl"), { opacity: 0, x: -12, duration: .3, stagger: .035, delay: .08, clearProps: "transform,opacity" });
  }, true);

  /* ---------- funil ---------- */
  function funil(box) {
    var fn = box.querySelector(".fn"); if (!fn || !marcar(fn) || RED) return;
    var fe = fn.querySelector(".fe"), its = fe ? fe.children : [];
    var ln = document.createElement("span"); ln.className = "pfo-line"; if (fe) fe.insertBefore(ln, fe.firstChild);
    gsap.set(fn, { opacity: 0, y: 30 }); gsap.set(its, { opacity: 0, y: 16 }); gsap.set(ln, { scaleX: 0 });
    ScrollTrigger.create({ trigger: fn, start: "top 90%", once: true, onEnter: function () {
      gsap.timeline()
        .to(fn, { opacity: 1, y: 0, duration: .5, ease: "power3.out", clearProps: "transform" })
        .to(ln, { scaleX: 1, duration: .8, ease: "power2.inOut" }, "-=.2")
        .to(its, { opacity: 1, y: 0, duration: .4, stagger: .1, ease: "back.out(2)", clearProps: "transform" }, "<")
        .add(function () { Array.prototype.forEach.call(its, function (d) { contar(d.querySelector("b"), .7); }); contar(fn.querySelector(".mu b"), 1); }, "-=.3");
    } });
  }

  /* ---------- demais blocos (módulos, PIX, Excel, configurações...) ---------- */
  function resto(root) {
    if (RED) return;
    var els = Array.prototype.filter.call(root.querySelectorAll(":scope > .card, :scope > a.mod, :scope > .btn, :scope > .lista > a.mod"), marcar);
    if (!els.length) return;
    gsap.set(els, { opacity: 0, y: 22 });
    ScrollTrigger.batch(els, { start: "top bottom-=10", once: true, onEnter: function (b) {
      gsap.to(b, { opacity: 1, y: 0, duration: .5, stagger: .07, ease: "power3.out", clearProps: "transform,opacity" });
      b.forEach(function (el) { var ic = el.querySelector && el.querySelector(".ic"); if (ic) gsap.from(ic, { scale: .5, rotate: -12, duration: .5, delay: .1, ease: "back.out(2.2)", clearProps: "transform" }); });
    } });
  }

  var tm = null;
  function varrer() {
    var app = document.getElementById("app"); if (!app) return;
    var d = document.getElementById("dash"); if (d) painel(d);
    var f = document.getElementById("funilres"); if (f) funil(f);
    resto(app);
    clearTimeout(tm); tm = setTimeout(function () { if (window.ScrollTrigger) ScrollTrigger.refresh(); }, 120);
  }

  function iniciar() {
    if (window.gsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
    montarBarra(); cabecalho();
    var app = document.getElementById("app");
    if (app) new MutationObserver(varrer).observe(app, { childList: true, subtree: true });
    varrer();
  }

  var V = "3.12.5";
  load("https://cdn.jsdelivr.net/npm/gsap@" + V + "/dist/gsap.min.js")
    .then(function () { return load("https://cdn.jsdelivr.net/npm/gsap@" + V + "/dist/ScrollTrigger.min.js"); })
    .then(function () { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar(); })
    .catch(function () { /* sem internet para o GSAP: o sistema segue normal, só sem animação */ });
})();
