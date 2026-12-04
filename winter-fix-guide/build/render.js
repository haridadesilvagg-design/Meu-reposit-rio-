// Renders each pages/pNN.html to output/pNN.png at 2400 x 3600 px.
// Inline SVG placeholders: <!--svg:name--> is replaced by assets/illustrations/name.svg
// Usage: node build/render.js [p01 p07 ...]   (no args = every page found)
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const pagesDir = path.join(root, 'pages');
const illDir = path.join(root, 'assets', 'illustrations');
const outDir = path.join(root, 'output');
const tmpDir = path.join(root, 'build', '.tmp');
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(tmpDir, { recursive: true });

function inline(html) {
  return html.replace(/<!--svg:([\w-]+)-->/g, (_, name) => {
    const f = path.join(illDir, name + '.svg');
    if (!fs.existsSync(f)) throw new Error('Missing illustration: ' + name);
    return fs.readFileSync(f, 'utf8').replace(/<\?xml[^>]*>/, '');
  });
}

(async () => {
  let names = process.argv.slice(2);
  if (!names.length) names = fs.readdirSync(pagesDir).filter(f => /^p\d\d\.html$/.test(f)).map(f => f.slice(0, 3)).sort();
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 1800 }, deviceScaleFactor: 2 });
  for (const n of names) {
    const src = fs.readFileSync(path.join(pagesDir, n + '.html'), 'utf8');
    const tmp = path.join(pagesDir, '_' + n + '.built.html');
    fs.writeFileSync(tmp, inline(src));
    await page.goto('file://' + tmp);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    // overflow check: any element extending past the page box
    const over = await page.evaluate(() => {
      const bad = [];
      document.querySelectorAll('[data-fit]').forEach(el => {
        if (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1) bad.push(el.getAttribute('data-fit'));
      });
      return bad;
    });
    if (over.length) console.log(n, 'OVERFLOW in', over.join(', '));
    await page.screenshot({ path: path.join(outDir, n + '.png'), clip: { x: 0, y: 0, width: 1200, height: 1800 } });
    fs.unlinkSync(tmp);
    console.log('rendered', n);
  }
  await browser.close();
})();
