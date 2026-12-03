// Banco do Bônus 01 (Simulado Estilo Prova Real).
// Sai das miniquestões dos 50 mapas. Cada questão leva a disciplina, o mapa para revisar
// e um comentário: o quadro do mapa (regra, atenção ou pegadinha) que mais tem a ver com ela.
const fs = require('fs');
const path = require('path');

const DISC = [
  ['Legislação', 1, 11], ['Sinalização', 12, 19], ['Infrações', 20, 23], ['Direção defensiva', 24, 32],
  ['Primeiros socorros', 33, 36], ['Meio ambiente', 37, 40], ['Mecânica básica', 41, 47], ['Convívio social', 48, 50],
];
const disc = (n) => DISC.find(([, de, ate]) => n >= de && n <= ate)[0];

const limpa = (s) => s.replace(/\*\*/g, '');
const palavras = (s) => new Set(limpa(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  .split(/[^a-z0-9,]+/).filter((w) => w.length > 3));

const mapas = fs.readdirSync(__dirname).filter((f) => /^\d\d-.*\.js$/.test(f)).sort()
  .flatMap((f) => require(path.join(__dirname, f)));

const banco = [];
for (const m of mapas) {
  // candidatos: os três quadros e cada linha dos blocos ("Título: detalhe")
  const cands = [m.regra, m.atencao, m.pegadinha]
    .concat(m.blocos.flatMap((b) => b.itens.map((it) => `${it.t}: ${it.d}${it.tag ? ` (${it.tag})` : ''}.`)));
  for (const q of m.questoes) {
    const alvo = palavras(q.q + ' ' + q.a[q.c]);
    let melhor = cands[0], pontos = -1;
    cands.forEach((t, k) => {
      const p = [...palavras(t)].filter((w) => alvo.has(w)).length + (k < 3 ? 0.5 : 0);
      if (p > pontos) { pontos = p; melhor = t; }
    });
    const exp = `Correta: ${q.a[q.c]}. ${limpa(melhor)}`;
    banco.push({ disc: disc(m.n), q: q.q, a: q.a, c: q.c, exp, mapa: m.n });
  }
}

// Quantas questões de cada disciplina entram nas 30 do simulado
banco.PROPORCAO = { 'Legislação': 9, 'Sinalização': 5, 'Infrações': 3, 'Direção defensiva': 5, 'Primeiros socorros': 2, 'Meio ambiente': 2, 'Mecânica básica': 2, 'Convívio social': 2 };
module.exports = banco;
