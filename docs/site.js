(function () {
  var $ = function (s, p) { return Array.prototype.slice.call((p || document).querySelectorAll(s)); };

  // contagem até o lançamento: só quando chega a hora os links de baixar entram na página
  var LINKS = {"baixar":"https://github.com/LordRestier/duel-center/releases/latest/download/Instalar-Duel-Center.exe","repo":"https://github.com/LordRestier/duel-center","versoes":"https://github.com/LordRestier/duel-center/releases/latest","medidor":"https://github.com/LordRestier/ultimate-lifepoint-calculator/releases/latest/download/Instalar-Ultimate-Lifepoint-Calculator.exe"};
  var fim = Date.parse(window.LANCAMENTO);
  function contar() {
    var resta = fim - Date.now();
    if (resta <= 0) { document.documentElement.classList.remove('antes'); $('[data-link]').forEach(function (a) { a.href = LINKS[a.dataset.link]; }); return; }
    var dias = Math.ceil(resta / 864e5);
    var t = dias === 1 ? window.FALTA[0] : window.FALTA[1].replace('{n}', dias);
    $('[data-falta]').forEach(function (x) { x.textContent = t; });
    setTimeout(contar, Math.min(resta, 6e4));
  }
  contar();

  // o idioma escolhido fica guardado só neste navegador
  $('[data-idioma]').forEach(function (a) { a.addEventListener('click', function () { try { localStorage.setItem('idioma', a.dataset.idioma); } catch (x) {} }); });

  // modos: no computador, um quadro grande e a lista ao lado
  var abas = $('[role=tab]');
  function abrir(i, foco) {
    abas.forEach(function (a, k) {
      a.setAttribute('aria-selected', String(k === i)); a.tabIndex = k === i ? 0 : -1;
      document.getElementById(a.getAttribute('aria-controls')).classList.toggle('ativo', k === i);
    });
    if (foco) abas[i].focus();
  }
  abas.forEach(function (a, i) {
    a.addEventListener('click', function () { abrir(i); });
    a.addEventListener('keydown', function (ev) {
      var p = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: abas.length - 1 }[ev.key];
      if (p === undefined) return; ev.preventDefault(); abrir((p + abas.length) % abas.length, true);
    });
  });

  // vídeos: só falam com o YouTube depois do clique
  var cinema = document.getElementById('cinema');
  if (cinema && cinema.showModal) {
    $('[data-video]').forEach(function (a) {
      a.addEventListener('click', function (ev) {
        if (ev.ctrlKey || ev.metaKey || ev.shiftKey) return; ev.preventDefault();
        var q = document.createElement('iframe'); q.src = 'https://www.youtube-nocookie.com/embed/' + a.dataset.video + '?autoplay=1&rel=0';
        q.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture'; q.allowFullscreen = true; q.title = a.dataset.titulo; q.referrerPolicy = 'strict-origin-when-cross-origin';
        cinema.lastElementChild.replaceChildren(q); cinema.setAttribute('aria-label', a.dataset.titulo); cinema.showModal();
      });
    });
    cinema.addEventListener('close', function () { cinema.lastElementChild.replaceChildren(); });
    cinema.addEventListener('click', function (ev) { if (ev.target === cinema) cinema.close(); });
  }
})();
