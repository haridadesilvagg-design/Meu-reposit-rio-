// Gera a área do aluno: mapas (web e impressão), bônus e índice.
// Uso: node build.js   (depois: node render.js para PNG e PDF)
const fs = require('fs');
const path = require('path');
const { paginaMapa, paginaBonus, documento, esc, pad, VOLANTE } = require('./src/modelo');

const DIST = path.join(__dirname, 'dist');
const TOTAL = 50;

const mapas = fs.readdirSync(path.join(__dirname, 'dados'))
  .filter((f) => /^\d\d-.*\.js$/.test(f)).sort()
  .flatMap((f) => require('./dados/' + f))
  .sort((a, b) => a.n - b.n);

// Conferência básica dos dados
const erros = [];
const vistos = new Set();
for (const m of mapas) {
  if (vistos.has(m.n)) erros.push(`mapa ${m.n} repetido`);
  vistos.add(m.n);
  if (m.blocos.length !== 3) erros.push(`mapa ${m.n}: precisa de 3 blocos`);
  if (m.questoes.length !== 6) erros.push(`mapa ${m.n}: precisa de 6 miniquestões (tem ${m.questoes.length})`);
  m.questoes.forEach((q, i) => { if (q.a.length !== 4 || q.c < 0 || q.c > 3) erros.push(`mapa ${m.n} questão ${i + 1} malformada`); });
}
if (erros.length) { console.error(erros.join('\n')); process.exit(1); }

const bonus = require('./dados/bonus.js');

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, 'mapas'), { recursive: true });
fs.mkdirSync(path.join(DIST, 'bonus'), { recursive: true });
fs.mkdirSync(path.join(DIST, 'print'), { recursive: true });
fs.cpSync(path.join(__dirname, 'src', 'assets'), path.join(DIST, 'assets'), { recursive: true });
if (fs.existsSync(path.join(__dirname, 'src', 'img'))) fs.cpSync(path.join(__dirname, 'src', 'img'), path.join(DIST, 'img'), { recursive: true });

const nav = (esq, meio, dir) => `<nav class="nav">${esq}<span class="meio">${meio}</span>${dir}</nav>`;

// Mapas, versão web (celular e computador)
mapas.forEach((m, k) => {
  const ant = mapas[k - 1], prox = mapas[k + 1];
  const html = documento({
    titulo: `Mapa ${pad(m.n)} · ${m.titulo.replace(' — ', ': ')}`,
    modo: 'web', base: '..',
    nav: nav(`<a href="../index.html">← Mapas</a>`, `Mapa ${pad(m.n)} de ${TOTAL}`,
      prox ? `<a href="${pad(prox.n)}.html">Próximo →</a>` : (ant ? `<a href="${pad(ant.n)}.html">← Anterior</a>` : '<span></span>')),
    corpo: paginaMapa(m, TOTAL),
  });
  fs.writeFileSync(path.join(DIST, 'mapas', pad(m.n) + '.html'), html);
});

// Bônus (páginas no mesmo modelo)
for (const b of bonus.paginas) {
  const corpo = b.paginas.map((p, i) => paginaBonus(b, p, i)).join('\n');
  fs.writeFileSync(path.join(DIST, 'bonus', pad(b.n) + '.html'), documento({
    titulo: `Bônus ${pad(b.n)} · ${b.titulo}`, modo: 'web', base: '..',
    nav: nav(`<a href="../index.html">← Início</a>`, `Bônus ${pad(b.n)}`, '<span></span>'), corpo,
  }));
}

// Versões para impressão (fonte do PDF A4 e das imagens)
fs.writeFileSync(path.join(DIST, 'print', 'mapas.html'), documento({
  titulo: 'Mapas de Aprovação CNH · 50 mapas', modo: 'print', base: '..',
  corpo: mapas.map((m) => paginaMapa(m, TOTAL)).join('\n'),
}));
fs.writeFileSync(path.join(DIST, 'print', 'bonus.html'), documento({
  titulo: 'Mapas de Aprovação CNH · bônus', modo: 'print', base: '..',
  corpo: bonus.paginas.flatMap((b) => b.paginas.map((p, i) => paginaBonus(b, p, i))).join('\n'),
}));

// Índice da área do aluno
const BLOCOS = [
  ['Legislação', 1, 11], ['Sinalização', 12, 19], ['Infrações', 20, 23], ['Condução segura', 24, 32],
  ['Primeiros socorros', 33, 36], ['Meio ambiente', 37, 40], ['O veículo', 41, 47], ['Convívio social', 48, 50],
];
const secoes = BLOCOS.map(([nome, de, ate]) => {
  const lista = mapas.filter((m) => m.n >= de && m.n <= ate);
  if (!lista.length) return '';
  return `<h2>${esc(nome)}</h2><p class="dica">Mapas ${pad(de)} a ${pad(ate)}</p><div class="cards">${lista.map((m) =>
    `<a class="card" data-id="m${pad(m.n)}" href="mapas/${pad(m.n)}.html"><img src="img/thumb-${pad(m.n)}.jpg" alt="" loading="lazy"><div><small>MAPA ${pad(m.n)}</small>${esc(m.titulo.split(' — ')[0])}</div></a>`).join('')}</div>`;
}).join('');
const indice = documento({
  titulo: 'Mapas de Aprovação CNH · área do aluno', modo: 'web', base: '.',
  corpo: `<header class="hero-a">${VOLANTE}<h1>MAPAS DE APROVAÇÃO <i>CNH</i></h1></header>
  <main class="area">
    <h2>Seus bônus</h2>
    <p class="dica">Comece pelo plano de 7 dias e feche com o simulado.</p>
    <div class="botoes">
      <a class="btn" href="simulado/index.html">Bônus 01 · Simulado Estilo Prova Real</a>
      ${bonus.paginas.filter((b) => b.n !== 1).map((b) => `<a class="btn sec" href="bonus/${pad(b.n)}.html">Bônus ${pad(b.n)} · ${esc(b.titulo)}</a>`).join('')}
      <a class="btn sec" id="pdf" href="pdf/mapas-de-aprovacao-cnh.pdf">PDF A4 para imprimir</a>
    </div>
    ${secoes}
  </main>
  <script>try{var f=JSON.parse(localStorage.getItem('mapas-feitos')||'[]');document.querySelectorAll('.card').forEach(function(c){if(f.indexOf(c.dataset.id)>=0)c.classList.add('feito')})}catch(e){}</script>`,
});
fs.writeFileSync(path.join(DIST, 'index.html'), indice);

// Banco do simulado (usado pelo app em dist/simulado)
if (fs.existsSync(path.join(__dirname, 'src', 'simulado'))) {
  fs.cpSync(path.join(__dirname, 'src', 'simulado'), path.join(DIST, 'simulado'), { recursive: true });
  const banco = require('./dados/simulado.js');
  const titulos = Object.fromEntries(mapas.map((m) => [m.n, m.titulo]));
  const faltando = banco.filter((q) => !titulos[q.mapa]).map((q) => q.mapa);
  if (faltando.length) console.warn('Simulado aponta para mapas que ainda não existem:', [...new Set(faltando)].join(', '));
  fs.writeFileSync(path.join(DIST, 'simulado', 'banco.js'),
    'window.BANCO=' + JSON.stringify(banco) + ';window.PROPORCAO=' + JSON.stringify(banco.PROPORCAO) + ';window.TITULOS=' + JSON.stringify(titulos) + ';');
}


// Hospedagem: fora do Google e sem listagem
fs.writeFileSync(path.join(DIST, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
fs.writeFileSync(path.join(DIST, 'vercel.json'), JSON.stringify({ headers: [{ source: '/(.*)', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }] }, null, 2));

console.log(`OK: ${mapas.length} mapas (${mapas.map((m) => m.n).join(', ')}), ${bonus.paginas.length} bônus em páginas.`);
