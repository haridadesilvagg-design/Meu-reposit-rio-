// Monta o HTML de um mapa (ou página de bônus) no padrão Mapas de Aprovação CNH.
const { icone, tabler } = require('./icones');

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// **negrito** e quebras simples nos textos
const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const pad = (n) => String(n).padStart(2, '0');

const VOLANTE = `<svg class="volante" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="#22C55E" stroke-width="11"/><circle cx="50" cy="52" r="11" fill="#22C55E"/><path d="M10 50 L39 52 M90 50 L61 52 M50 63 L50 92" stroke="#22C55E" stroke-width="10" stroke-linecap="round"/></svg>`;

function cabecalho(selo1, selo2) {
  return `<header class="cab">
    <div class="marca">${VOLANTE}<span>MAPAS DE APROVAÇÃO <i>CNH</i></span></div>
    <div class="selo"><svg viewBox="0 0 100 112"><polygon points="50,3 96,29 96,83 50,109 4,83 4,29" fill="#0d3b1f" stroke="#22C55E" stroke-width="4"/></svg><small>${esc(selo1)}</small><b>${esc(selo2)}</b></div>
  </header>`;
}

function rodape(meio, n, total) {
  const barra = n ? `<div class="prog"><i style="width:${(n / total) * 100}%"></i></div>` : '';
  return `<footer class="rod"><div class="l">ESTUDE<br><b>PRA VALER</b></div><div class="m">${meio}${barra}</div><div class="r">FOCO NA<br><b>APROVAÇÃO!</b></div></footer>`;
}

const CORES = ['g', 'y', 'r'];
const ICONE_BOX = { regra: 'bolt', atencao: 'exclamation-mark', pegadinha: 'alert-octagon' };
const TIT_BOX = { regra: 'REGRA RÁPIDA', atencao: 'ATENÇÃO', pegadinha: 'PEGADINHA' };

function bloco(b, i) {
  const cor = CORES[i];
  const linhas = b.itens.map((it) => `
      <div class="linha">
        <div class="ico">${icone(it.i)}</div>
        <div class="txt"><b>${esc(it.t)}</b>${it.d ? ` <span>${rich(it.d)}</span>` : ''}</div>
        ${it.tag ? `<div class="tag">${esc(it.tag)}</div>` : ''}
      </div>`).join('');
  return `<section class="bloco ${cor}">
    <h3><span class="num">${i + 1}</span><span class="bt">${esc(b.titulo)}</span>${b.nota ? `<em>${esc(b.nota)}</em>` : ''}</h3>
    <div class="linhas">${linhas}</div>
  </section>`;
}

const FIG = { regra: 'clipboard-check', atencao: 'placa:adv:exclamation-mark', pegadinha: 'alert-octagon' };
function caixa(tipo, texto, i, fig) {
  return `<aside class="caixa ${CORES[i]}"><h4><span class="ci">${tabler(ICONE_BOX[tipo])}</span>${TIT_BOX[tipo]}</h4><p>${rich(texto)}</p><div class="fig">${icone(fig || FIG[tipo])}</div></aside>`;
}

function questao(q, k) {
  const letras = 'ABCD';
  return `<div class="q${k === 0 ? ' on' : ''}" data-c="${q.c}">
    <p class="enun">${esc(q.q)}</p>
    <div class="alts${q.a.some((x) => x.length > 22) ? ' longas' : ''}">${q.a.map((a, j) => `<button type="button" class="alt${j === q.c ? ' certa' : ''}" data-i="${j}"><span>${letras[j]}</span>${esc(a)}</button>`).join('')}</div>
  </div>`;
}

function miniquestoes(qs) {
  // painel 1 recebe as questões 1, 3, 5; painel 2 recebe 2, 4, 6
  const p = [qs.filter((_, i) => i % 2 === 0), qs.filter((_, i) => i % 2 === 1)];
  return `<section class="minis">${p.map((lista, k) => `
    <div class="mq" data-painel="${k}">
      <div class="mqh"><span class="qi">?</span><div><b>MINIQUESTÃO</b> <small>(para a prova do DETRAN)</small></div><span class="cont">1/${lista.length}</span></div>
      ${lista.map(questao).join('')}
    </div>`).join('<div class="sep"></div>')}
  </section>`;
}

function paginaMapa(m, total) {
  return `<article class="pagina mapa" id="m${pad(m.n)}">
    ${cabecalho(m.area, pad(m.n))}
    <div class="topo"><h1>${esc(m.titulo)}</h1><p class="sub">${rich(m.sub)}</p></div>
    <div class="grade" style="grid-template-rows:${m.blocos.map((b) => (b.itens.length + 0.9).toFixed(1) + 'fr').join(' ')}">
      ${m.blocos.map((b, i) => bloco(b, i) + caixa(['regra', 'atencao', 'pegadinha'][i], [m.regra, m.atencao, m.pegadinha][i], i, (m.figs || [])[i])).join('')}
    </div>
    ${miniquestoes(m.questoes)}
    ${rodape(`Mapa <i>${pad(m.n)}</i> de ${total}`, m.n, total)}
  </article>`;
}

// Página de bônus: blocos livres (lista com check, comparações de placas, imagem)
function paginaBonus(b, p, idx) {
  const conteudo = (s) => {
    if (s.lista) return `<ul class="chk ${s.marca || 'ok'}">${s.lista.map((l) => `<li>${tabler(s.marca === 'x' ? 'circle-x' : 'circle-check')}<div><b>${rich(l[0])}</b>${l[1] ? `<span>${rich(l[1])}</span>` : ''}</div></li>`).join('')}</ul>`;
    if (s.par) return `<div class="par">${s.par.map((x, j) => `${j ? '<i class="x">×</i>' : ''}<div class="pp">${icone(x.i)}<div><b>${esc(x.t)}</b><span>${esc(x.d)}</span></div></div>`).join('')}</div>`;
    if (s.img) return `<div class="shot"><img src="${s.img}" alt="${esc(s.alt || '')}"></div>`;
    if (s.dias) return `<ol class="dias">${s.dias.map((d) => `<li><span>${d[0]}</span><div><b>${esc(d[1])}</b><small>${esc(d[2])}</small></div></li>`).join('')}</ol>`;
    return '';
  };
  return `<article class="pagina bonus">
    ${cabecalho('BÔNUS', pad(b.n))}
    <div class="topo">${idx === 0 ? `<span class="bselo">BÔNUS <i>${pad(b.n)}</i></span>` : ''}<h1>${esc(p.titulo || b.titulo)}</h1><p class="sub">${rich(p.sub)}</p></div>
    <div class="grade bg">
      ${p.secoes.map((s, i) => `<section class="bloco ${CORES[i]} livre"><h3><span class="bt">${esc(s.titulo)}</span>${s.nota ? `<em>${esc(s.nota)}</em>` : ''}</h3><div class="corpo">${conteudo(s)}</div></section>
      <aside class="caixa ${CORES[i]} clara"><h4><span class="ci">${tabler(['clipboard-check', 'alert-triangle', 'math-not'][i])}</span>${esc(s.lado[0])}</h4><p>${rich(s.lado[1])}</p></aside>`).join('')}
    </div>
    ${rodape(`Bônus <i>${pad(b.n)}</i> · ${esc(b.resumo)}${b.paginas.length > 1 ? ` · pág. ${idx + 1}/${b.paginas.length}` : ''}`, 0, 0)}
  </article>`;
}

function documento({ titulo, corpo, modo, nav = '', base = '.' }) {
  return `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${esc(titulo)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@500;600;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${base}/assets/mapa.css">
</head><body class="${modo}">
${nav}
${corpo}
<script src="${base}/assets/mapa.js"></script>
</body></html>`;
}

module.exports = { paginaMapa, paginaBonus, documento, esc, pad, rich, VOLANTE };
