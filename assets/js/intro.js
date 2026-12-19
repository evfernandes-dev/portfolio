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
})();
