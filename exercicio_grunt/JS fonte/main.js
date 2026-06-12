// js/main.js

var App = (function () {

  // Mensagem de boas-vindas no console
  function init() {
    console.log('Portfólio carregado com sucesso!');
    destacarNavAtivo();
  }

  // Destaca o link de navegação ativo com base no scroll
  function destacarNavAtivo() {
    var links = document.querySelectorAll('nav ul li a');

    window.addEventListener('scroll', function () {
      var scrollPos = window.scrollY;

      links.forEach(function (link) {
        var secao = document.querySelector(link.getAttribute('href'));

        if (secao) {
          var topo  = secao.offsetTop - 80;
          var base  = topo + secao.offsetHeight;

          if (scrollPos >= topo && scrollPos < base) {
            links.forEach(function (l) { l.classList.remove('ativo'); });
            link.classList.add('ativo');
          }
        }
      });
    });
  }

  return { init: init };

})();

document.addEventListener('DOMContentLoaded', App.init);
