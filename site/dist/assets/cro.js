/* CRO extra para o build React publicado (não depende do código-fonte).
   - Barra fixa de CTA no celular direto para o checkout (repassa UTMs/fbclid, dispara InitiateCheckout)
   - Selo de preço logo abaixo do CTA do hero
   - ViewContent quando #oferta aparece (1 vez)
   Valores espelham o objeto de config do bundle (assets/index-*.js). */
(function () {
  'use strict';

  var CHECKOUT_URL = 'https://pay.hotmart.com/P108717987A?checkoutMode=10&bid=1795977235983';
  var ATTRIBUTION_KEYS = /^(utm_.+|fbclid|gclid|wbraid|gbraid|ttclid|src|sck)$/i;
  var PRODUCT = 'Atlas de Hallazgos Semiológicos';
  var PRICE = 12.9;
  var SHOW_AFTER_PX = 600;

  // Mesma lógica da função Me() do bundle.
  function checkoutUrl() {
    var out = new URL(CHECKOUT_URL);
    new URL(window.location.href).searchParams.forEach(function (v, k) {
      if (ATTRIBUTION_KEYS.test(k) && v && !out.searchParams.has(k)) out.searchParams.set(k, v);
    });
    return out.toString();
  }

  function trackInitiateCheckout() {
    (window.dataLayer = window.dataLayer || []).push({ event: 'InitiateCheckout', product: PRODUCT, value: PRICE, currency: 'USD', source: 'sticky_bar' });
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'InitiateCheckout', { content_name: PRODUCT, value: PRICE, currency: 'USD' });
    }
  }

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function addPriceSeal() {
    if (document.querySelector('.cro-seal')) return true;
    var heroCta = document.querySelector('.hero > a.cta');
    if (!heroCta) return false;
    var seal = el('p', 'cro-seal',
      '<span class="cro-seal-g"><span>Acceso inmediato</span><i aria-hidden="true">·</i><strong>US$ 12,90</strong></span>' +
      '<i class="cro-seal-sep" aria-hidden="true">·</i>' +
      '<span>Garantía de 7 días</span>');
    heroCta.insertAdjacentElement('afterend', seal);
    return true;
  }

  function addStickyBar() {
    if (document.querySelector('.cro-sticky')) return true;
    var offer = document.getElementById('oferta');
    if (!offer) return false;

    var bar = el('div', 'cro-sticky',
      '<span class="cro-sticky-price"><small>Atlas</small><strong>US$ 12,90</strong></span>' +
      '<a class="cro-sticky-cta" rel="noopener">QUIERO ACCESO</a>');
    bar.setAttribute('aria-hidden', 'true');
    var link = bar.querySelector('a');
    link.href = checkoutUrl();
    link.addEventListener('click', function () {
      link.href = checkoutUrl();
      trackInitiateCheckout();
    });
    document.body.appendChild(bar);

    var offerVisible = false;
    function update() {
      var show = window.scrollY > SHOW_AFTER_PX && !offerVisible;
      bar.classList.toggle('is-visible', show);
      bar.setAttribute('aria-hidden', show ? 'false' : 'true');
      link.tabIndex = show ? 0 : -1;
    }
    new IntersectionObserver(function (entries) {
      offerVisible = entries[0].isIntersecting;
      update();
    }, { threshold: 0 }).observe(offer);
    window.addEventListener('scroll', update, { passive: true });
    update();
    return true;
  }

  function trackViewContent() {
    var offer = document.getElementById('oferta');
    if (!offer) return false;
    var done = false;
    var io = new IntersectionObserver(function (entries) {
      if (done || !entries[0].isIntersecting) return;
      done = true;
      io.disconnect();
      (window.dataLayer = window.dataLayer || []).push({ event: 'ViewContent', product: PRODUCT, value: PRICE, currency: 'USD' });
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'ViewContent', { content_name: PRODUCT, content_type: 'product', value: PRICE, currency: 'USD' });
      }
    }, { threshold: 0.25 });
    io.observe(offer);
    return true;
  }

  // O React monta depois; espera o #root ter conteúdo.
  var tasks = [addPriceSeal, addStickyBar, trackViewContent];
  function run() {
    tasks = tasks.filter(function (t) { return !t(); });
    return tasks.length === 0;
  }
  function start() {
    if (run()) return;
    var root = document.getElementById('root') || document.body;
    var mo = new MutationObserver(function () { if (run()) mo.disconnect(); });
    mo.observe(root, { childList: true, subtree: true });
    setTimeout(function () { mo.disconnect(); }, 15000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
