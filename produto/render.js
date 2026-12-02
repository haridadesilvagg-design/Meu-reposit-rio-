// Gera PNG de cada página, miniaturas e os PDFs A4. Também acusa texto estourando a página.
// Uso: node render.js  (precisa de dist/ gerado pelo build.js)
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');

const DIST = path.join(__dirname, 'dist');
const url = (f) => 'file://' + path.join(DIST, f);

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 1800 } });
  fs.mkdirSync(path.join(DIST, 'img'), { recursive: true });
  fs.mkdirSync(path.join(DIST, 'pdf'), { recursive: true });
  const problemas = [];

  for (const [arq, prefixo] of [['print/mapas.html', 'mapa'], ['print/bonus.html', 'bonus']]) {
    if (!fs.existsSync(path.join(DIST, arq))) continue;
    await page.goto(url(arq), { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const paginas = await page.$$('.pagina');
    for (let i = 0; i < paginas.length; i++) {
      const p = paginas[i];
      const est = await p.evaluate((el) => {
        const r = [];
        el.querySelectorAll('.bloco, .caixa, .linha, .minis, .corpo').forEach((x) => {
          if (x.scrollHeight > x.clientHeight + 2 || x.scrollWidth > x.clientWidth + 2) r.push(x.className + ' «' + (x.querySelector('b,h3,h4')?.textContent || '').trim().slice(0, 40) + '»');
        });
        el.querySelectorAll('.mq').forEach((mq) => {
          // todas as questões do painel precisam caber no mesmo espaço
          const qs = [...mq.querySelectorAll('.q')];
          const lim = mq.parentElement.clientHeight - 28;
          qs.forEach((q, k) => { qs.forEach((o, j) => o.classList.toggle('on', j === k)); const alt = mq.querySelector('.mqh').offsetHeight + 8 + q.offsetHeight; if (alt > lim) r.push('miniquestão longa (' + alt + '>' + lim + '): ' + q.querySelector('.enun').textContent.slice(0, 40)); });
          qs.forEach((o, j) => o.classList.toggle('on', j === 0));
        });
        const fim = el.querySelector('.rod').getBoundingClientRect().bottom - el.getBoundingClientRect().top;
        if (fim > 1681) r.push('rodapé fora da página: ' + Math.round(fim));
        return r;
      });
      const id = await p.evaluate((el) => el.id || '');
      const nome = prefixo === 'mapa' ? `mapa-${id.slice(1)}` : `bonus-p${String(i + 1).padStart(2, '0')}`;
      if (est.length) problemas.push(nome + ': ' + est.join(' | '));
      await p.screenshot({ path: path.join(DIST, 'img', nome + '.png') });
    }
    const pdfNome = prefixo === 'mapa' ? 'mapas-de-aprovacao-cnh.pdf' : 'bonus-mapas-de-aprovacao-cnh.pdf';
    await page.pdf({ path: path.join(DIST, 'pdf', pdfNome), format: 'A4', printBackground: true, margin: { top: 0, bottom: 0, left: 0, right: 0 } });
  }
  await browser.close();

  execFileSync('python3', ['-I', path.join(__dirname, 'thumbs.py'), path.join(DIST, 'img')], { stdio: 'inherit' });

  if (problemas.length) { console.log('ESTOURO DE TEXTO:\n' + problemas.join('\n')); process.exitCode = 2; }
  else console.log('Sem estouro de texto.');
})();
