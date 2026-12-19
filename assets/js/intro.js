/*
 * Intro de inicialização (~26 s) — terminal → editor → gato em ASCII → página montada por código, do topo ao rodapé.
 * Roda sobre a página, sem alterar a estrutura: no fim o overlay é removido
 * e o portfólio fica exatamente como antes.
 * Pular: clique, Esc, Enter ou espaço. Desativado com prefers-reduced-motion.
 */
(function () {
  "use strict";

  var DURATION = 21.3; // linha do tempo interna (fases em segundos internos)
  // Tempo real -> tempo interno. Cada fase roda no ritmo natural (sem limite de 8 s):
  // terminal 1,6 s · código 4 s · gato ASCII 4,6 s · montagem da página inteira 14,5 s · volta ao topo 1,8 s
  var WARP = [[0, 0], [1.6, 1.0], [5.6, 3.0], [10.2, 5.0], [24.7, 19.5], [26.5, 21.3]];
  function warp(tr) {
    for (var i = 1; i < WARP.length; i++) {
      if (tr <= WARP[i][0]) {
        var a = WARP[i - 1], b = WARP[i];
        return a[1] + (b[1] - a[1]) * (tr - a[0]) / (b[0] - a[0]);
      }
    }
    return DURATION;
  }
  function unwarp(ti) {
    for (var i = 1; i < WARP.length; i++) {
      if (ti <= WARP[i][1]) {
        var a = WARP[i - 1], b = WARP[i];
        return a[0] + (b[0] - a[0]) * (ti - a[1]) / (b[1] - a[1]);
      }
    }
    return WARP[WARP.length - 1][0];
  }
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || /[?&]nointro\b/.test(location.search)) return;

  var root = document.documentElement;
  var prevOverflow = root.style.overflow;
  root.style.overflow = "hidden";
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  // ---------- overlay ----------
  var style = document.createElement("style");
  style.textContent =
    "#evIntro{position:fixed;inset:0;z-index:2147483000;background:#000;cursor:pointer}" +
    "#evIntro canvas{position:absolute;inset:0;width:100%;height:100%;display:block}" +
    "#evIntroSkip{position:absolute;right:18px;bottom:16px;z-index:1;font:500 11px/1 'IBM Plex Mono',ui-monospace,Consolas,monospace;" +
    "letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.55);background:none;border:1px solid rgba(255,255,255,.18);" +
    "padding:8px 10px;border-radius:4px;cursor:pointer;transition:color .2s,border-color .2s,opacity .4s}" +
    "#evIntroSkip:hover,#evIntroSkip:focus-visible{color:#fff;border-color:rgba(255,255,255,.5);outline:none}";
  root.appendChild(style);

  var overlay = document.createElement("div");
  overlay.id = "evIntro";
  overlay.setAttribute("aria-hidden", "true");
  var cv = document.createElement("canvas");
  overlay.appendChild(cv);
  var skipBtn = document.createElement("button");
  skipBtn.id = "evIntroSkip";
  skipBtn.type = "button";
  skipBtn.textContent = "pular intro ›";
  overlay.appendChild(skipBtn);
  root.appendChild(overlay);

  var ctx = cv.getContext("2d");
  var W = 0, H = 0, DPR = 1;
  var MONO = "'IBM Plex Mono', ui-monospace, Consolas, monospace";

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    cv.width = Math.round(W * DPR);
    cv.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    buildPortrait();
    if (pieces) collectPieces();
  }

  // ---------- helpers ----------
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function seg(t, a, b) { return clamp((t - a) / (b - a), 0, 1); }
  function easeOut(x) { return 1 - Math.pow(1 - x, 3); }
  function easeIn(x) { return x * x * x; }
  function easeInOut(x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function rnd(a, b) { return a + Math.random() * (b - a); }

  // ---------- conteúdo ----------
  var PROMPT = "emanuel@recife:~$ ";
  var CMD = "./init --portfolio";
  var CODE = [
    "package dev.emanuel.portfolio;",
    "",
    "import org.springframework.web.bind.annotation.*;",
    "import dev.emanuel.portfolio.service.ProjetoService;",
    "",
    "@RestController",
    "@RequestMapping(\"/api/portfolio\")",
    "public class PortfolioController {",
    "",
    "    private final ProjetoService service;",
    "",
    "    @GetMapping(\"/projetos\")",
    "    public List<Projeto> listar() {",
    "        //",
    "        return service.listarTodos();",
    "    }",
    "}"
  ];
  var TYPE_LINE = 13;
  var TYPED = " eu construo as coisas que eu quero usar.";
  var PATH = "~/projetos/portfolio/src/main/java/dev/emanuel/PortfolioController.java";

  // ---------- retrato ASCII (avatar do GitHub) ----------
  var RAMP = " .,:;-=+*x#%@";
  var particles = [];
  var faceBox = { x: 0, y: 0, s: 0 };
  var fs = 9, charW = 5.6, lineH = 9.5;
  var avatar = new Image();
  var avatarReady = false;
  avatar.crossOrigin = "anonymous";
  avatar.onload = function () { avatarReady = true; buildPortrait(); };
  avatar.src = "https://avatars.githubusercontent.com/evfernandes-dev?s=240";

  function sampleField(cols, rows) {
    // devolve valores 0..1 por célula: borda (Sobel) + brilho com contraste esticado
    var out = new Float32Array(cols * rows);
    var lum = new Float32Array(cols * rows);
    var ok = false;
    if (avatarReady) {
      try {
        var oc = document.createElement("canvas");
        oc.width = cols; oc.height = rows;
        var o = oc.getContext("2d", { willReadFrequently: true });
        o.drawImage(avatar, 0, 0, cols, rows);
        var d = o.getImageData(0, 0, cols, rows).data;
        var mn = 1, mx = 0;
        for (var i = 0; i < cols * rows; i++) {
          var r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2];
          var l = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          lum[i] = l;
          if (l < mn) mn = l;
          if (l > mx) mx = l;
        }
        var span = Math.max(0.05, mx - mn);
        for (i = 0; i < lum.length; i++) lum[i] = (lum[i] - mn) / span;
        ok = true;
      } catch (e) { ok = false; }
    }
    if (!ok) {
      // fallback procedural: esfera sombreada com olhos
      for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) {
        var nx = x / cols - 0.5, ny = y / rows - 0.5;
        var rr = Math.sqrt(nx * nx + ny * ny * 1.1);
        var v = rr < 0.36 ? 0.35 + 0.6 * (1 - rr / 0.36) * (0.6 - nx) : 0;
        var e1 = Math.hypot(nx + 0.12, ny + 0.04), e2 = Math.hypot(nx - 0.12, ny + 0.04);
        if (e1 < 0.05 || e2 < 0.05) v = 1;
        lum[y * cols + x] = clamp(v, 0, 1);
      }
    }
    for (y = 1; y < rows - 1; y++) for (x = 1; x < cols - 1; x++) {
      var k = y * cols + x;
      var gx = lum[k - cols + 1] + 2 * lum[k + 1] + lum[k + cols + 1] - lum[k - cols - 1] - 2 * lum[k - 1] - lum[k + cols - 1];
      var gy = lum[k + cols - 1] + 2 * lum[k + cols] + lum[k + cols + 1] - lum[k - cols - 1] - 2 * lum[k - cols] - lum[k - cols + 1];
      var edge = clamp(Math.sqrt(gx * gx + gy * gy) * 0.9, 0, 1);
      var nx2 = x / cols - 0.5, ny2 = y / rows - 0.5;
      var mask = clamp((0.47 - Math.sqrt(nx2 * nx2 + ny2 * ny2)) / 0.08, 0, 1);
      out[k] = clamp((0.62 * edge + 0.5 * Math.pow(lum[k], 1.4)) * mask, 0, 1);
    }
    return out;
  }

  function buildPortrait() {
    if (!W) return;
    var m = Math.min(W, H);
    fs = clamp(m / 62, 6.5, 11);
    charW = fs * 0.62;
    lineH = fs * 1.02;
    var S = m * (W < 700 ? 0.78 : 0.62);
    var cols = Math.floor(S / charW), rows = Math.floor(S / lineH);
    faceBox.s = S;
    faceBox.x = W / 2 - S / 2 + (W > 900 ? W * 0.08 : 0);
    faceBox.y = H / 2 - S / 2;
    var field = sampleField(cols, rows);
    particles = [];
    var cx = faceBox.x + S / 2, cy = faceBox.y + S / 2;
    for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) {
      var v = field[y * cols + x];
      if (v < 0.12) continue;
      var tx = faceBox.x + x * charW, ty = faceBox.y + y * lineH;
      particles.push({
        tx: tx, ty: ty,
        sx: rnd(-0.1, 1.1) * W, sy: rnd(-0.1, 1.1) * H,
        bx: cx, by: cy, bt: BUILD_START,
        v: v,
        ch: RAMP[Math.min(RAMP.length - 1, 1 + Math.floor(v * (RAMP.length - 1)))],
        d: Math.random() * 0.5
      });
    }
  }

  // ---------- montagem do site (peças reais da página, do topo ao rodapé) ----------
  var BUILD_START = 5.45, BUILD_END = 19.5, PIECE = 0.6, FRAME_HOLD = 1.4;
  var END = BUILD_END + 1.8;
  var pieces = null, stream = [], logs = [], cssRules = null;
  var cam = 0, camEnd = null, maxScroll = 0, panelW = 0, panelMode = "side";
  var FRAMES = ["section.hero", "section.section", "#halftoneFooter"];
  var SELECTORS = [
    ".brand", ".nav a", ".header-tools .tool", ".map-caption", ".hero-map",
    ".hero-profile .avatar", ".hero-id h1", ".hero-role", ".hero-tagline", ".hero-status",
    ".hero-cta", ".hero-cv", ".chip-link", ".meta-row",
    ".section-head h2", ".section-sub", ".about-text p", ".learning h3", ".learning li",
    ".stack-row h3", ".stack-tech li",
    ".filter", ".project-card .project-top", ".project-card .project-desc", ".project-card .project-tags",
    ".project-card .project-links", ".projects-list > *", ".projects-more a",
    ".ai-chat-bar", ".ai-messages", ".ai-chips", ".ai-form", ".ai-panel h3", ".ai-note", ".telemetry li",
    ".contact-copy h2", ".contact-copy p", ".contact-email-row", ".contact-links > *", ".contact-cv",
    ".hwf-brand", ".hwf-col", ".hwf-rule", ".hwf-canvas"
  ];

  function tagLabel(el) {
    var tag = el.tagName.toLowerCase();
    var cls = (el.getAttribute("class") || "").split(/\s+/)[0];
    if (FRAMES.some(function (f) { return el.matches(f); })) {
      return "<" + tag + (el.id ? " id=\"" + el.id + "\"" : "") + (cls ? " class=\"" + cls + "\"" : "") + ">";
    }
    var open = "<" + tag + (cls ? " class=\"" + cls + "\"" : "") + ">";
    var txt = (el.textContent || "").replace(/\s+/g, " ").trim();
    if (tag === "img") return "<img class=\"" + cls + "\" src=\"avatar.png\">";
    if (tag === "canvas") return "<canvas class=\"" + cls + "\">  // halftone";
    if (el.querySelector && el.querySelector("svg.map-svg")) return "<svg class=\"map-svg\" viewBox=\"0 0 720 300\">";
    if (txt.length > 28) txt = txt.slice(0, 26) + "…";
    return txt ? open + txt + "</" + tag + ">" : open;
  }

  function loadCss() {
    cssRules = [];
    for (var i = 0; i < document.styleSheets.length; i++) {
      var rules;
      try { rules = document.styleSheets[i].cssRules; } catch (e) { continue; }
      if (!rules) continue;
      for (var j = 0; j < rules.length; j++) {
        if (rules[j].selectorText) cssRules.push(rules[j]);
      }
    }
  }

  function cssFor(el) {
    var classes = (el.getAttribute("class") || "").split(/\s+/).filter(Boolean);
    var tag = el.tagName.toLowerCase();
    for (var c = 0; c < classes.length; c++) {
      var re = new RegExp("\\." + classes[c].replace(/[-]/g, "\\-") + "(?![\\w-])");
      for (var i = 0; i < cssRules.length; i++) {
        if (re.test(cssRules[i].selectorText)) return cssRules[i];
      }
    }
    var parent = el.parentElement;
    if (parent && parent.getAttribute("class")) {
      var pc = parent.getAttribute("class").split(/\s+/)[0];
      var re2 = new RegExp("\\." + pc + "\\s+" + tag + "(?![\\w-])");
      for (i = 0; i < cssRules.length; i++) if (re2.test(cssRules[i].selectorText)) return cssRules[i];
    }
    return null;
  }

  function snippet(el, frame) {
    var lines = [];
    var html = el.outerHTML.split(">")[0] + ">";
    html = html.replace(/\s+/g, " ").replace(/ (aria-[\w-]+|data-i18n[\w-]*|rel|target|loading|width|height|translate)="[^"]*"/g, "");
    lines.push(html);
    if (frame) return lines;
    var txt = (el.children.length === 0 ? el.textContent : "").replace(/\s+/g, " ").trim();
    if (txt) lines.push("  " + (txt.length > 44 ? txt.slice(0, 42) + "…" : txt));
    var rule = cssFor(el);
    if (rule) {
      var body = rule.cssText.slice(rule.cssText.indexOf("{") + 1, rule.cssText.lastIndexOf("}"));
      var decls = body.split(";").map(function (d) { return d.trim(); }).filter(Boolean).slice(0, 4);
      lines.push(rule.selectorText.split(",")[0].trim() + " {");
      for (var i = 0; i < decls.length; i++) lines.push("  " + decls[i] + ";");
      lines.push("}");
    }
    return lines;
  }

  function collectPieces() {
    if (!cssRules) loadCss();
    var sy = window.scrollY || 0;
    pieces = [];
    var seen = [];
    function add(el, frame) {
      if (seen.indexOf(el) !== -1) return;
      var r = el.getBoundingClientRect();
      if (r.width < 4 || r.height < 4) return;
      var cs = getComputedStyle(el);
      if (cs.visibility === "hidden" || cs.display === "none") return;
      if (r.right < 0 || r.left > W) return;
      seen.push(el);
      var fixed = !!el.closest(".site-header");
      var x = Math.max(0, r.left - 3), w = Math.min(W, r.right + 3) - x;
      var dy = r.top - 3 + (fixed ? 0 : sy);
      var tag = el.tagName.toLowerCase();
      pieces.push({
        x: x, w: w, dy: dy, h: r.height + 6, fixed: fixed, frame: frame,
        sortY: tag === "canvas" ? dy + r.height : dy + (frame ? -1 : 0),
        label: tagLabel(el),
        code: snippet(el, frame),
        name: tag + ((el.getAttribute("class") || "").split(/\s+/)[0] ? "." + el.getAttribute("class").split(/\s+/)[0] : "")
      });
    }
    FRAMES.forEach(function (f) { document.querySelectorAll(f).forEach(function (el) { add(el, true); }); });
    SELECTORS.forEach(function (s) { document.querySelectorAll(s).forEach(function (el) { add(el, false); }); });
    pieces.sort(function (a, b) { return (a.sortY - b.sortY) || (a.x - b.x); });

    var n = pieces.length || 1;
    var step = (BUILD_END - BUILD_START - PIECE - 0.4) / Math.max(1, n - 1);
    stream = []; logs = [];
    for (var k = 0; k < pieces.length; k++) {
      var p = pieces[k];
      p.t0 = BUILD_START + k * step;
      for (var j = 0; j < p.code.length; j++) stream.push({ t: p.t0 + j * Math.min(0.05, step / p.code.length), s: p.code[j] });
      if (!p.frame) logs.push({ t: p.t0 + PIECE, s: "✓ " + p.name, ms: (2 + Math.random() * 14).toFixed(1) + "ms" });
      else logs.push({ t: p.t0, s: "▸ mount " + p.label.replace(/ class="[^"]*"/, ""), ms: "" });
    }
    stream.sort(function (a, b) { return a.t - b.t; });

    maxScroll = Math.max(0, document.documentElement.scrollHeight - H);
    var shell = document.querySelector(".shell");
    var shellW = shell ? shell.getBoundingClientRect().width : 768;
    panelW = Math.min(400, (W - shellW) / 2 - 24);
    panelMode = panelW >= 210 ? "side" : "bottom";

    // cada caractere do retrato voa para uma peça visível na primeira tela
    var first = pieces.filter(function (p) { return !p.frame && (p.fixed || p.dy < H); });
    var area = 0;
    first.forEach(function (p) { area += p.w * p.h; p.acc = area; });
    for (var q = 0; q < particles.length; q++) {
      var pick = Math.random() * area, i2 = 0;
      while (i2 < first.length - 1 && first[i2].acc < pick) i2++;
      var pc = first[i2];
      particles[q].bx = pc ? pc.x + Math.random() * pc.w : W / 2;
      particles[q].by = pc ? pc.dy + Math.random() * pc.h : H / 2;
      particles[q].bt = pc ? pc.t0 : BUILD_START;
    }
  }

  // ---------- desenho ----------
  function chrome(t, alpha) {
    // cabeçalho HUD discreto (marca + relógio), como na referência
    ctx.globalAlpha = alpha;
    ctx.font = "500 " + 11 + "px " + MONO;
    ctx.fillStyle = "#fff";
    ctx.textBaseline = "top";
    ctx.fillRect(18, 18, 14, 14);
    ctx.fillStyle = "#000";
    ctx.font = "700 8px " + MONO;
    ctx.fillText("EV", 19.5, 21.5);
    ctx.fillStyle = "rgba(255,255,255,.8)";
    ctx.font = "500 11px " + MONO;
    ctx.fillText("emanuel.dev", 40, 20);
    ctx.textAlign = "right";
    ctx.fillStyle = "rgba(255,255,255,.45)";
    ctx.fillText("github", W - 18, 20);
    ctx.textAlign = "left";
    ctx.globalAlpha = 1;
  }

  function drawTerminal(t) {
    var a = 1 - seg(t, 0.85, 1.0);
    if (a <= 0) return;
    var x = Math.max(24, W * 0.1), y = Math.max(70, H * 0.16);
    ctx.globalAlpha = a;
    ctx.font = "400 " + clamp(W / 70, 12, 15) + "px " + MONO;
    ctx.textBaseline = "top";
    var n = Math.floor(seg(t, 0.25, 0.8) * CMD.length);
    var line = PROMPT + CMD.slice(0, n);
    ctx.fillStyle = "rgba(255,255,255,.55)";
    ctx.fillText(PROMPT, x, y);
    ctx.fillStyle = "#fff";
    ctx.fillText(CMD.slice(0, n), x + ctx.measureText(PROMPT).width, y);
    if (Math.floor(t * 3.2) % 2 === 0 || (t > 0.25 && t < 0.8)) {
      ctx.fillRect(x + ctx.measureText(line).width + 2, y, 8, clamp(W / 70, 12, 15) * 1.1);
    }
    if (t > 0.82) {
      ctx.fillStyle = "rgba(255,255,255,.4)";
      ctx.fillText("> carregando módulos...", x, y + 24);
    }
    ctx.globalAlpha = 1;
  }

  function drawEditor(t, dim) {
    var a = seg(t, 1.0, 1.2) * (1 - seg(t, 5.0, 5.7));
    if (a <= 0) return;
    var size = clamp(Math.min(W, H) / 42, 10, 14);
    var lh = size * 1.55;
    var x = Math.max(20, W * 0.08), y = Math.max(64, H * 0.12);
    ctx.font = "400 " + size + "px " + MONO;
    ctx.textBaseline = "top";
    var gutter = ctx.measureText("00 ").width + 8;
    var cw = ctx.measureText("m").width;
    var shown = Math.floor(seg(t, 1.0, 1.9) * CODE.length + 0.001);
    var typed = Math.floor(seg(t, 2.0, 3.0) * TYPED.length);
    var inserting = t > 1.95 && t < 3.05;

    for (var i = 0; i < CODE.length; i++) {
      if (i >= shown) break;
      var ly = y + i * lh;
      var cur = i === TYPE_LINE && t > 1.9;
      ctx.globalAlpha = a * dim * (cur ? 1 : 0.78);
      ctx.fillStyle = cur ? "#fff" : "rgba(255,255,255,.32)";
      var num = cur ? String(i + 1) : String(Math.abs(i - (t > 1.9 ? TYPE_LINE : shown - 1)));
      ctx.textAlign = "right";
      ctx.fillText(num, x + gutter - 10, ly);
      ctx.textAlign = "left";
      var txt = CODE[i];
      var col;
      if (/^\s*\/\//.test(txt)) col = "rgba(255,255,255,.95)";
      else if (/^\s*@/.test(txt)) col = "rgba(255,255,255,.62)";
      else if (/^(package|import)/.test(txt)) col = "rgba(255,255,255,.5)";
      else col = "rgba(255,255,255,.82)";
      ctx.fillStyle = col;
      if (i === TYPE_LINE) txt = txt + TYPED.slice(0, typed);
      ctx.fillText(txt, x + gutter, ly);
      if (i === TYPE_LINE && t > 1.9 && t < 5.0) {
        var blink = inserting || Math.floor(t * 3) % 2 === 0;
        if (blink) {
          ctx.fillStyle = "#fff";
          ctx.fillRect(x + gutter + ctx.measureText(txt).width + 1, ly, inserting ? 2 : cw, size * 1.15);
        }
      }
    }

    // barra de status estilo vim
    var by = y + CODE.length * lh + lh * 0.6;
    ctx.globalAlpha = a * dim;
    var mode = inserting ? "INSERT" : "NORMAL";
    ctx.font = "600 " + (size - 1) + "px " + MONO;
    var mw = ctx.measureText(" " + mode + " ").width;
    ctx.fillStyle = inserting ? "#e8e6a8" : "#d9d6cc";
    ctx.fillRect(x, by, mw, size * 1.35);
    ctx.fillStyle = "#000";
    ctx.fillText(" " + mode + " ", x, by + size * 0.12);
    ctx.font = "400 " + (size - 1) + "px " + MONO;
    ctx.fillStyle = "rgba(255,255,255,.7)";
    var p = PATH;
    var maxW = W - x - mw - 30;
    while (ctx.measureText(p).width > maxW && p.length > 12) p = "…" + p.slice(4);
    ctx.fillText(" " + p, x + mw + 6, by + size * 0.12);
    ctx.fillStyle = "rgba(255,255,255,.5)";
    ctx.fillText(t < 3.4 ? ":set number relativenumber" : ":!./face --track", x, by + size * 1.8);
    ctx.globalAlpha = 1;
  }

  function drawPortrait(t) {
    if (t < 3.0 || t > BUILD_START + 2 || !particles.length) return;
    var form = easeOut(seg(t, 3.0, 3.9));
    ctx.font = "500 " + fs + "px " + MONO;
    ctx.textBaseline = "top";
    var jitter = t > 3.9 && t < 5.0;
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      var f = easeOut(clamp((form * 1.5) - p.d, 0, 1));
      var x = p.sx + (p.tx - p.sx) * f;
      var y = p.sy + (p.ty - p.sy) * f;
      var by = p.by - Math.round(cam);
      // retrato se desfaz e os caracteres voam para as peças do site
      var col = easeInOut(seg(t, 4.95 + p.d * 0.3, p.bt + 0.1));
      if (col > 0) { x += (p.bx - x) * col; y += (by - y) * col; }
      var fade = 1 - seg(t, p.bt + 0.1, p.bt + 0.45);
      if (fade <= 0) continue;
      var ch = p.ch;
      if ((jitter || col > 0) && Math.random() < (col > 0 ? 0.15 : 0.03)) ch = RAMP[1 + ((Math.random() * (RAMP.length - 1)) | 0)];
      ctx.globalAlpha = clamp((0.25 + p.v * 0.85) * (0.3 + 0.7 * f) * fade, 0, 1);
      ctx.fillStyle = p.v > 0.75 ? "#fff" : "rgba(235,235,235,1)";
      ctx.fillText(ch, x, y);
    }
    ctx.globalAlpha = 1;

    // HUD de rastreamento facial
    var hud = seg(t, 3.7, 4.0) * (1 - seg(t, 4.9, 5.2));
    if (hud > 0) {
      var s = faceBox.s, bx = faceBox.x + s * 0.24, byy = faceBox.y + s * 0.22, bw = s * 0.52, bh = s * 0.5;
      var wob = Math.sin(t * 9) * 2;
      ctx.globalAlpha = hud;
      ctx.strokeStyle = "rgba(255,255,255,.85)";
      ctx.lineWidth = 1;
      var c = 12;
      ctx.beginPath();
      ctx.moveTo(bx + wob, byy + c); ctx.lineTo(bx + wob, byy); ctx.lineTo(bx + c + wob, byy);
      ctx.moveTo(bx + bw - c, byy); ctx.lineTo(bx + bw, byy); ctx.lineTo(bx + bw, byy + c);
      ctx.moveTo(bx + bw, byy + bh - c); ctx.lineTo(bx + bw, byy + bh); ctx.lineTo(bx + bw - c, byy + bh);
      ctx.moveTo(bx + c + wob, byy + bh); ctx.lineTo(bx + wob, byy + bh); ctx.lineTo(bx + wob, byy + bh - c);
      ctx.stroke();
      // linhas de ligação até o "olho" no canto
      var ex = Math.min(W - 60, faceBox.x + s * 1.05), ey = Math.max(70, faceBox.y - 10);
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.moveTo(bx + bw, byy); ctx.lineTo(ex, ey);
      ctx.moveTo(bx + bw * 0.5, byy + bh * 0.42); ctx.lineTo(ex, ey);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(ex, ey, 14, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(ex, ey, 4 + Math.sin(t * 6), 0, Math.PI * 2); ctx.fillStyle = "#fff"; ctx.fill();
      ctx.font = "400 10px " + MONO;
      ctx.fillStyle = "rgba(255,255,255,.8)";
      var conf = (0.93 + 0.05 * Math.sin(t * 4)).toFixed(4);
      ctx.fillText("[\"face\"] " + conf, bx, byy - 16);
      ctx.fillText("track " + Math.round(seg(t, 3.7, 4.8) * 100) + "%", bx + bw - 56, byy + bh + 6);
      ctx.globalAlpha = 1;
    }
  }

  function updateCamera(t) {
    if (!pieces || t < BUILD_START) return;
    if (t < BUILD_END) {
      var target = cam;
      for (var i = pieces.length - 1; i >= 0; i--) {
        var p = pieces[i];
        if (p.t0 <= t && !p.fixed && !p.frame) { target = clamp(p.dy + p.h / 2 - H * 0.5, 0, maxScroll); break; }
      }
      cam += (target - cam) * 0.06;
    } else {
      if (camEnd === null) camEnd = cam;
      cam = camEnd * (1 - easeInOut(seg(t, BUILD_END + 0.15, BUILD_END + 1.6)));
    }
    window.scrollTo({ top: Math.round(cam), left: 0, behavior: "instant" });
  }

  function pieceY(p) { return p.fixed ? p.dy : p.dy - Math.round(cam); }

  function drawBuild(t) {
    if (t < BUILD_START - 0.6) return;
    if (!pieces) collectPieces();
    var size = clamp(Math.min(W, H) / 70, 9, 11);
    var i, p, y;

    // 1) recorta do preto a área já renderizada de cada peça (varredura de cima para baixo)
    ctx.globalCompositeOperation = "destination-out";
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#000"; // precisa ser opaco para apagar 100% do preto
    for (i = 0; i < pieces.length; i++) {
      p = pieces[i];
      if (p.frame) continue;
      var r = easeInOut(seg(t, p.t0 + PIECE * 0.45, p.t0 + PIECE));
      y = pieceY(p);
      if (r > 0 && y < H && y + p.h > 0) ctx.fillRect(p.x, y, p.w, p.h * r);
    }
    ctx.globalCompositeOperation = "source-over";

    // 2) wireframe + tag digitada + linha de scan
    ctx.textBaseline = "bottom";
    ctx.font = "500 " + size + "px " + MONO;
    for (i = 0; i < pieces.length; i++) {
      p = pieces[i];
      var k = seg(t, p.t0, p.t0 + PIECE * 0.45);
      if (k <= 0) continue;
      var r2 = p.frame ? 0 : easeInOut(seg(t, p.t0 + PIECE * 0.45, p.t0 + PIECE));
      var hold = p.frame ? FRAME_HOLD : PIECE;
      var out = 1 - seg(t, p.t0 + hold, p.t0 + hold + 0.35);
      if (out <= 0) continue;
      y = pieceY(p);
      if (y > H || y + p.h < 0) continue;
      var per = 2 * (p.w + p.h), len = per * easeOut(k);
      ctx.globalAlpha = (p.frame ? 0.5 : 0.9) * out;
      ctx.strokeStyle = p.frame ? "#8bbcff" : "#fff";
      ctx.lineWidth = 1;
      ctx.setLineDash(p.frame ? [8, 6] : [4, 3]);
      ctx.beginPath();
      ctx.moveTo(p.x, y);
      var segs = [[p.w, 0], [0, p.h], [-p.w, 0], [0, -p.h]], cx = p.x, cy = y, left = len;
      for (var s = 0; s < 4 && left > 0; s++) {
        var L = Math.abs(segs[s][0] + segs[s][1]), u = Math.min(1, left / L);
        cx += segs[s][0] * u; cy += segs[s][1] * u;
        ctx.lineTo(cx, cy);
        left -= L;
      }
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = out;
      ctx.fillStyle = p.frame ? "#8bbcff" : "#fff";
      ctx.fillRect(p.x - 2, y - 2, 4, 4);
      if (k > 0.6) ctx.fillRect(p.x + p.w - 2, y + p.h - 2, 4, 4);
      var n = Math.floor(easeOut(k) * p.label.length);
      var txt = p.label.slice(0, n);
      var ly = y > size + 6 ? y - 3 : y + size + 4;
      var tw = ctx.measureText(txt).width;
      ctx.globalAlpha = 0.88 * out;
      ctx.fillStyle = "#000";
      ctx.fillRect(p.x, ly - size - 2, tw + 8, size + 4);
      ctx.fillStyle = p.frame ? "#8bbcff" : "#e8e6a8";
      ctx.fillText(txt, p.x + 2, ly);
      if (k < 1) { ctx.fillStyle = "#fff"; ctx.fillRect(p.x + 3 + tw, ly - size, 2, size); }
      if (r2 > 0 && r2 < 1) {
        var sy = y + p.h * r2;
        ctx.globalAlpha = 0.9;
        ctx.fillStyle = "#fff";
        ctx.fillRect(p.x, sy - 1, p.w, 2);
        var g = ctx.createLinearGradient(0, sy - 18, 0, sy);
        g.addColorStop(0, "rgba(255,255,255,0)");
        g.addColorStop(1, "rgba(255,255,255,.25)");
        ctx.fillStyle = g;
        ctx.fillRect(p.x, sy - 18, p.w, 18);
      }
    }
    ctx.globalAlpha = 1;
    ctx.textBaseline = "top";

    drawPanels(t);
  }

  function codeColor(s) {
    var x = s.trim();
    if (x.charAt(0) === "<") return "#e8e6a8";
    if (/\{$/.test(x)) return "#8bbcff";
    if (x === "}") return "rgba(255,255,255,.45)";
    if (/^[\w-]+:/.test(x)) return "rgba(255,255,255,.72)";
    return "rgba(255,255,255,.92)";
  }

  function drawPanels(t) {
    var a = seg(t, BUILD_START - 0.2, BUILD_START + 0.3) * (1 - seg(t, BUILD_END, BUILD_END + 0.4));
    if (a <= 0) return;
    var fsz = 11, lh = 15, i, s, ch;
    ctx.font = "400 " + fsz + "px " + MONO;
    ctx.textBaseline = "top";
    var cwid = ctx.measureText("m").width;

    // código fonte da peça atual (HTML + regra CSS real do style.css)
    var px, py, pw, ph;
    if (panelMode === "side") { px = 14; py = 58; pw = panelW; ph = H - 58 - 52; }
    else { px = 10; pw = W - 20; ph = lh * 5 + 30; py = H - ph - 44; }
    var maxLines = Math.floor((ph - 30) / lh);
    var maxChars = Math.floor((pw - 40) / cwid);
    var last = -1;
    for (i = 0; i < stream.length; i++) { if (stream[i].t <= t) last = i; else break; }
    ctx.globalAlpha = a * 0.82;
    ctx.fillStyle = "#000";
    ctx.fillRect(px, py, pw, ph);
    ctx.globalAlpha = a;
    ctx.strokeStyle = "rgba(255,255,255,.18)";
    ctx.lineWidth = 1;
    ctx.strokeRect(px + 0.5, py + 0.5, pw - 1, ph - 1);
    ctx.fillStyle = "rgba(255,255,255,.08)";
    ctx.fillRect(px, py, pw, 20);
    ctx.fillStyle = "#fff";
    ctx.fillText(" index.html", px + 6, py + 4);
    var tabw = ctx.measureText(" index.html ").width;
    ctx.fillStyle = "rgba(255,255,255,.45)";
    ctx.fillText(" style.css   app.js", px + 6 + tabw + 6, py + 4);
    var from = Math.max(0, last - maxLines + 1);
    for (i = from; i <= last; i++) {
      var row = i - from, ly = py + 26 + row * lh;
      s = stream[i].s;
      if (s.length > maxChars) s = s.slice(0, maxChars - 1) + "…";
      if (i === last) {
        ch = Math.floor((t - stream[i].t) / 0.012);
        s = s.slice(0, ch);
      }
      ctx.fillStyle = "rgba(255,255,255,.28)";
      ctx.textAlign = "right";
      ctx.fillText(String(i + 1), px + 30, ly);
      ctx.textAlign = "left";
      ctx.fillStyle = codeColor(s);
      ctx.fillText(s, px + 38, ly);
      if (i === last) { ctx.fillStyle = "#fff"; ctx.fillRect(px + 39 + ctx.measureText(s).width, ly, 2, fsz + 2); }
    }

    // log de renderização
    if (panelMode === "side") {
      var lx = W - panelW - 14, lw = panelW, lhgt = H - 58 - 52;
      var lmax = Math.floor((lhgt - 30) / lh);
      var lastL = -1;
      for (i = 0; i < logs.length; i++) if (logs[i].t <= t) lastL = i;
      ctx.globalAlpha = a * 0.82;
      ctx.fillStyle = "#000";
      ctx.fillRect(lx, 58, lw, lhgt);
      ctx.globalAlpha = a;
      ctx.strokeStyle = "rgba(255,255,255,.18)";
      ctx.strokeRect(lx + 0.5, 58.5, lw - 1, lhgt - 1);
      ctx.fillStyle = "rgba(255,255,255,.08)";
      ctx.fillRect(lx, 58, lw, 20);
      ctx.fillStyle = "#fff";
      ctx.fillText(" render.log", lx + 6, 62);
      ctx.fillStyle = "#6ee7a8";
      ctx.textAlign = "right";
      ctx.fillText("● live ", lx + lw - 6, 62);
      ctx.textAlign = "left";
      var lfrom = Math.max(0, lastL - lmax + 1);
      var lchars = Math.floor((lw - 70) / cwid);
      for (i = lfrom; i <= lastL; i++) {
        var lr = i - lfrom, yy = 58 + 26 + lr * lh;
        var L = logs[i];
        var str = L.s.length > lchars ? L.s.slice(0, lchars - 1) + "…" : L.s;
        ctx.fillStyle = L.ms ? "rgba(255,255,255,.82)" : "#8bbcff";
        if (L.ms) { ctx.fillStyle = "#6ee7a8"; ctx.fillText("✓", lx + 10, yy); ctx.fillStyle = "rgba(255,255,255,.82)"; ctx.fillText(str.slice(1), lx + 10, yy); }
        else ctx.fillText(str, lx + 10, yy);
        if (L.ms) {
          ctx.textAlign = "right";
          ctx.fillStyle = "rgba(255,255,255,.4)";
          ctx.fillText(L.ms, lx + lw - 10, yy);
          ctx.textAlign = "left";
        }
      }
    }

    // barra de progresso
    var prog = seg(t, BUILD_START, BUILD_END - 0.4);
    var done = 0;
    for (i = 0; i < pieces.length; i++) if (pieces[i].t0 + PIECE <= t) done++;
    var bars = Math.round(prog * 24);
    var msg = "> build [" + "■".repeat(bars) + "·".repeat(24 - bars) + "] " + done + "/" + pieces.length + "  " + Math.round(prog * 100) + "%";
    ctx.font = "500 11px " + MONO;
    var mw = ctx.measureText(msg).width;
    ctx.globalAlpha = a;
    ctx.fillStyle = "#000";
    ctx.fillRect(14, H - 38, mw + 14, 22);
    ctx.strokeStyle = "rgba(255,255,255,.18)";
    ctx.strokeRect(14.5, H - 37.5, mw + 13, 21);
    ctx.fillStyle = "#fff";
    ctx.fillText(msg, 21, H - 33);
    ctx.globalAlpha = 1;
  }

  // ---------- loop ----------
  var start = performance.now();
  var offset = 0;
  var done = false;
  var raf = 0;

  function frame(now) {
    if (done) return;
    var t = warp((now - start) / 1000 + offset);
    if (t >= DURATION) { finish(); return; }

    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#000";
    // no fim da montagem a página volta ao topo enquanto o preto some
    var bgFade = 1 - easeInOut(seg(t, BUILD_END + 0.2, END - 0.1));
    ctx.clearRect(0, 0, W, H);
    ctx.globalAlpha = bgFade;
    ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = 1;

    var dim = 1 - 0.62 * seg(t, 3.1, 3.7);
    chrome(t, seg(t, 0.05, 0.4) * (1 - seg(t, 4.9, 5.3)));
    drawTerminal(t);
    drawEditor(t, dim);
    updateCamera(t);
    drawPortrait(t);
    drawBuild(t);

    if (overlay.style.background !== "transparent") overlay.style.background = "transparent";
    skipBtn.style.opacity = t > BUILD_END ? "0" : "1";
    raf = requestAnimationFrame(frame);
  }

  function finish() {
    if (done) return;
    done = true;
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);
    window.removeEventListener("keydown", onKey);
    overlay.remove();
    style.remove();
    root.style.overflow = prevOverflow;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }

  function skip() {
    // pula direto para o fim da montagem (revelação curta, sem corte seco)
    var tr = (performance.now() - start) / 1000 + offset, target = unwarp(BUILD_END - 0.1);
    if (tr < target) offset += target - tr;
  }
  function onKey(e) {
    if (e.key === "Escape" || e.key === "Enter" || e.key === " ") { e.preventDefault(); skip(); }
  }

  overlay.addEventListener("click", skip);
  window.addEventListener("keydown", onKey);
  window.addEventListener("resize", resize);
  resize();
  raf = requestAnimationFrame(frame);
})();
