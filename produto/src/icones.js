// Ícones (Tabler Icons, licença MIT) e placas de trânsito desenhadas em SVG.
const fs = require('fs');
const path = require('path');
const BASE = path.join(__dirname, '..', 'node_modules', '@tabler', 'icons', 'icons');

const cache = {};
function tabler(nome, tipo = 'outline') {
  const k = tipo + ':' + nome;
  if (cache[k]) return cache[k];
  const f = path.join(BASE, tipo, nome + '.svg');
  if (!fs.existsSync(f)) throw new Error('Ícone não encontrado: ' + k);
  let svg = fs.readFileSync(f, 'utf8').replace(/<!--[\s\S]*?-->/g, '').trim();
  svg = svg.replace(/\s(width|height)="24"/g, '').replace('class="', 'class="ic ');
  return (cache[k] = svg);
}
// miolo do ícone (sem a tag <svg>), para encaixar dentro das placas
function miolo(nome) {
  return tabler(nome).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '').replace(/<path stroke="none" d="M0 0h24v24H0z" fill="none"\s*\/>/, '');
}

const V = '#D32F2F', A = '#F5B800';
// Placas: tipo:conteúdo
function placa(spec) {
  const [tipo, arg = ''] = spec.split(':');
  const g = (s) => `<g transform="translate(26 26) scale(2)" fill="none" stroke="#111" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${miolo(s)}</g>`;
  const txt = (t, size = 34, y = 62) => `<text x="50" y="${y}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="${size}" fill="#111">${t}</text>`;
  const circ = (inner) => `<svg class="placa" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#fff" stroke="${V}" stroke-width="9"/>${inner}</svg>`;
  switch (tipo) {
    case 'proib': return circ(g(arg) + `<line x1="20" y1="20" x2="80" y2="80" stroke="${V}" stroke-width="9"/>`);
    case 'obrig': return circ(g(arg));
    case 'reg': return circ(txt(arg, arg.length > 2 ? 26 : 34));
    case 'vel': return circ(txt(arg, 34, 58) + `<text x="50" y="76" text-anchor="middle" font-family="Arial" font-weight="700" font-size="12" fill="#111">km/h</text>`);
    case 'proibtxt': return circ(txt(arg, 46, 66) + `<line x1="20" y1="20" x2="80" y2="80" stroke="${V}" stroke-width="9"/>`);
    case 'proibx': return circ(txt(arg, 46, 66) + `<line x1="20" y1="20" x2="80" y2="80" stroke="${V}" stroke-width="9"/><line x1="80" y1="20" x2="20" y2="80" stroke="${V}" stroke-width="9"/>`);
    case 'altura': return circ(txt(arg, 20, 57) + `<path d="M50 14 L42 24 H58 Z M50 86 L42 76 H58 Z" fill="#111"/>`);
    case 'largura': return circ(txt(arg, 20, 57) + `<path d="M14 50 L24 42 V58 Z M86 50 L76 42 V58 Z" fill="#111"/>`);
    case 'circ': return `<svg class="placa" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#fff" stroke="${V}" stroke-width="9"/></svg>`;
    case 'adv': return `<svg class="placa" viewBox="0 0 100 100"><rect x="18" y="18" width="64" height="64" rx="5" transform="rotate(45 50 50)" fill="${A}" stroke="#111" stroke-width="4"/>${arg ? `<g transform="translate(29 29) scale(1.75)" fill="none" stroke="#111" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${miolo(arg)}</g>` : ''}</svg>`;
    case 'pare': return `<svg class="placa" viewBox="0 0 100 100"><polygon points="30,4 70,4 96,30 96,70 70,96 30,96 4,70 4,30" fill="${V}" stroke="#fff" stroke-width="4"/><text x="50" y="61" text-anchor="middle" font-family="Arial" font-weight="900" font-size="27" fill="#fff">PARE</text></svg>`;
    case 'pref': return `<svg class="placa" viewBox="0 0 100 100"><polygon points="6,12 94,12 50,90" fill="#fff" stroke="${V}" stroke-width="10" stroke-linejoin="round"/></svg>`;
    case 'ind': return `<svg class="placa" viewBox="0 0 100 100"><rect x="6" y="22" width="88" height="56" rx="7" fill="#1B7F3B" stroke="#fff" stroke-width="3"/><text x="50" y="58" text-anchor="middle" font-family="Arial" font-weight="800" font-size="16" fill="#fff">${arg}</text></svg>`;
    case 'serv': return `<svg class="placa" viewBox="0 0 100 100"><rect x="14" y="8" width="72" height="84" rx="6" fill="#1565C0"/><rect x="24" y="20" width="52" height="52" rx="4" fill="#fff"/><g transform="translate(29 25) scale(1.75)" fill="none" stroke="#111" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${miolo(arg)}</g></svg>`;
    case 'obra': return `<svg class="placa" viewBox="0 0 100 100"><rect x="18" y="18" width="64" height="64" rx="5" transform="rotate(45 50 50)" fill="#F57C00" stroke="#111" stroke-width="4"/><g transform="translate(29 29) scale(1.75)" fill="none" stroke="#111" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${miolo(arg)}</g></svg>`;
    case 'semaforo': {
      const on = arg; // v, a, g
      const c = (cy, cor, k) => `<circle cx="50" cy="${cy}" r="11" fill="${on === k ? cor : '#3a3a3a'}"/>`;
      return `<svg class="placa" viewBox="0 0 100 100"><rect x="32" y="6" width="36" height="88" rx="9" fill="#151515"/>${c(26, '#E53935', 'v')}${c(50, '#FFC107', 'a')}${c(74, '#2E7D32', 'g')}</svg>`;
    }
    case 'triangulo': return `<svg class="placa" viewBox="0 0 100 100"><polygon points="50,8 94,88 6,88" fill="none" stroke="${V}" stroke-width="10" stroke-linejoin="round"/><polygon points="50,34 74,78 26,78" fill="#FFE0B2"/></svg>`;
    default: throw new Error('Placa desconhecida: ' + spec);
  }
}

// "placa:..." vira placa; qualquer outro nome é ícone Tabler; "f:nome" usa a versão preenchida
function icone(spec) {
  if (!spec) return '';
  if (spec.startsWith('placa:')) return placa(spec.slice(6));
  if (spec.startsWith('f:')) return tabler(spec.slice(2), 'filled');
  return tabler(spec);
}

module.exports = { icone, tabler, placa };
