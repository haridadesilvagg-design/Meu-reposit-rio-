// Miniquestões clicáveis: toca na alternativa, vê se acertou e, 3 segundos depois, vem a próxima.
(function () {
  if (!document.body.classList.contains('web')) return;
  document.querySelectorAll('.mq').forEach(function (painel) {
    var qs = painel.querySelectorAll('.q'), cont = painel.querySelector('.cont'), atual = 0, travado = false;
    function mostra(i) {
      qs.forEach(function (q, k) { q.classList.toggle('on', k === i); });
      qs[i].querySelectorAll('.alt').forEach(function (b) { b.classList.remove('mostra', 'errou'); });
      if (cont) cont.textContent = (i + 1) + '/' + qs.length;
      travado = false;
    }
    painel.addEventListener('click', function (e) {
      var b = e.target.closest('.alt'); if (!b || travado) return;
      travado = true;
      var q = b.closest('.q'), certa = +q.dataset.c;
      if (+b.dataset.i !== certa) b.classList.add('errou');
      q.querySelector('.alt[data-i="' + certa + '"]').classList.add('mostra');
      try {
        var id = document.querySelector('.pagina').id, feitos = JSON.parse(localStorage.getItem('mapas-feitos') || '[]');
        if (feitos.indexOf(id) < 0) { feitos.push(id); localStorage.setItem('mapas-feitos', JSON.stringify(feitos)); }
      } catch (err) {}
      setTimeout(function () { atual = (atual + 1) % qs.length; mostra(atual); }, 3000);
    });
  });
})();
