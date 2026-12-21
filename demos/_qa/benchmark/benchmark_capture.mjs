import http from 'http';
import fs from 'fs';
import path from 'path';

const DEMOS_DIR = 'D:\\PROG\\DentistClinic\\demos';
const BENCH_DIR = path.join(DEMOS_DIR, '_qa', 'benchmark');
const REF_URL = 'https://www.rajkumarsdentistry.in/#utm_source=Google%20My%20Business&utm_medium=GMB&utm_campaign=GMB&utm_term=Location&utm_content=Location';

for (const sub of ['reference', 'demo-01', 'demo-02', 'demo-03', 'demo-04']) {
  fs.mkdirSync(path.join(BENCH_DIR, sub), { recursive: true });
}

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  const fp = path.join(DEMOS_DIR, urlPath === '/' ? 'index.html' : urlPath);
  if (fs.existsSync(fp) && fs.statSync(fp).isFile()) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    fs.createReadStream(fp).pipe(res);
  } else {
    res.writeHead(404); res.end('Not found');
  }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

const { Browser, sleep } = await import('file:///C:/Users/Aldrin%20Joan/.gemini/config/plugins/taste-skill/skills/taste-skill/scripts/lib/cdp.mjs');
const browser = await Browser.launch({ width: 1440, height: 900 });

async function collectMetrics(page) {
  return page.eval(() => {
    const imgs = [...document.querySelectorAll('img')];
    const brokenImgs = imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src.slice(0, 80));
    const h1s = [...document.querySelectorAll('h1')].map(h => h.innerText.trim().slice(0, 80));
    const headings = [...document.querySelectorAll('h1,h2,h3')].slice(0, 18).map(h => `${h.tagName}: ${h.innerText.trim().replace(/\s+/g,' ').slice(0, 65)}`);
    const fontsLoaded = [...document.fonts].filter(f => f.status === 'loaded').map(f => `${f.family} (${f.weight})`);
    const navLinks = [...document.querySelectorAll('header a, header button, nav a, nav button')].map(el => ({
      text: el.innerText.trim().replace(/\s+/g,' ').slice(0, 35),
      href: el.getAttribute('href') || '',
      h: Math.round(el.getBoundingClientRect().height),
    })).filter(x => x.text).slice(0, 20);
    const tels = [...document.querySelectorAll('a[href^="tel:"]')].map(a => a.getAttribute('href'));
    const was = [...document.querySelectorAll('a[href*="whatsapp"], a[href*="wa.me"]')].map(a => a.getAttribute('href'));
    const maps = [...document.querySelectorAll('a[href*="maps"], iframe[src*="maps"]')].length;
    const ldCount = document.querySelectorAll('script[type="application/ld+json"]').length;
    const metaDesc = (document.querySelector('meta[name="description"]') || {}).content || '';
    const canonical = (document.querySelector('link[rel="canonical"]') || {}).href || '';
    const smallTargets = [...document.querySelectorAll('a, button')].filter(el => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && r.height < 24;
    }).length;
    return {
      url: location.href,
      hash: location.hash,
      title: document.title,
      metaDesc: metaDesc.slice(0, 180),
      canonical,
      ldCount,
      scrollH: document.body.scrollHeight,
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
      scrollW: document.documentElement.scrollWidth,
      innerW: window.innerWidth,
      imgCount: imgs.length,
      brokenImgCount: brokenImgs.length,
      brokenImgs: brokenImgs.slice(0, 5),
      h1s,
      headings,
      fontsLoaded: [...new Set(fontsLoaded)].slice(0, 16),
      tels: [...new Set(tels)].slice(0, 5),
      whatsapps: [...new Set(was)].slice(0, 5),
      mapsCount: maps,
      smallTargetsUnder24px: smallTargets,
      navLinks,
      bodyWords: (document.body.innerText || '').trim().split(/\s+/).length,
    };
  });
}

const out = { reference: null, innerPages: [], demos: {} };

// --- 1) LIVE REFERENCE SITE ---
console.log('Capturing reference site...');
const rp = await browser.newPage({ width: 1440, height: 900 });
const t0 = Date.now();
await rp.goto(REF_URL, { timeoutMs: 30000, settleMs: 2500 });
const refLoadMs = Date.now() - t0;

// Let lazy images trigger via scroll
await rp.eval(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 700) {
    window.scrollTo(0, y);
    await new Promise(r => setTimeout(r, 120));
  }
  window.scrollTo(0, 0);
});
await sleep(1200);

out.reference = await collectMetrics(rp);
out.reference.loadMs = refLoadMs;
out.reference.consoleErrors = rp.consoleErrors.slice(0, 10);

// Desktop screenshots
await rp.screenshot({ path: path.join(BENCH_DIR, 'reference', 'desktop-hero.png'), format: 'png' });
await rp.eval(() => window.scrollTo(0, Math.round(document.body.scrollHeight * 0.35)));
await sleep(400);
await rp.screenshot({ path: path.join(BENCH_DIR, 'reference', 'desktop-mid.png'), format: 'png' });
await rp.eval(() => window.scrollTo(0, Math.round(document.body.scrollHeight * 0.72)));
await sleep(400);
await rp.screenshot({ path: path.join(BENCH_DIR, 'reference', 'desktop-lower.png'), format: 'png' });
await rp.eval(() => window.scrollTo(0, document.body.scrollHeight));
await sleep(400);
await rp.screenshot({ path: path.join(BENCH_DIR, 'reference', 'desktop-footer.png'), format: 'png' });

// Tablet screenshot
await rp.eval(() => window.scrollTo(0, 0));
await rp.setViewport({ width: 768, height: 1024, mobile: false });
await sleep(400);
out.reference.tabletOverflow = await rp.eval(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
await rp.screenshot({ path: path.join(BENCH_DIR, 'reference', 'tablet-hero.png'), format: 'png' });

// Mobile screenshots
await rp.setViewport({ width: 390, height: 844, mobile: true });
await sleep(450);
out.reference.mobileOverflow = await rp.eval(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
await rp.screenshot({ path: path.join(BENCH_DIR, 'reference', 'mobile-hero.png'), format: 'png' });
await rp.eval(() => window.scrollTo(0, Math.round(document.body.scrollHeight * 0.45)));
await sleep(350);
await rp.screenshot({ path: path.join(BENCH_DIR, 'reference', 'mobile-mid.png'), format: 'png' });
await rp.eval(() => window.scrollTo(0, document.body.scrollHeight));
await sleep(350);
await rp.screenshot({ path: path.join(BENCH_DIR, 'reference', 'mobile-footer.png'), format: 'png' });

// Capture up to 2 key internal pages discovered from nav (e.g. Doctors/About, Contact/Book)
await rp.setViewport({ width: 1440, height: 900, mobile: false });
const candidateLinks = await rp.eval(() => {
  const seen = new Set();
  const out = [];
  for (const a of document.querySelectorAll('a[href]')) {
    const h = a.href || '';
    const txt = (a.innerText || '').trim().toLowerCase();
    if (!h.startsWith('https://www.rajkumarsdentistry.in/') || h.includes('#') || h === 'https://www.rajkumarsdentistry.in/') continue;
    if (seen.has(h)) continue;
    if (/about|doctor|team|contact|appointment|book|smile|gallery|review|service|treatment/.test(txt + ' ' + h)) {
      seen.add(h);
      out.push({ txt: (a.innerText || '').trim().slice(0, 30), href: h });
    }
  }
  return out.slice(0, 3);
});
for (let i = 0; i < Math.min(2, candidateLinks.length); i++) {
  const lk = candidateLinks[i];
  console.log('Capturing inner page:', lk.href);
  await rp.goto(lk.href, { timeoutMs: 25000, settleMs: 1200 });
  const m = await collectMetrics(rp);
  out.innerPages.push({ label: lk.txt, href: lk.href, title: m.title, h1s: m.h1s, brokenImgCount: m.brokenImgCount, bodyWords: m.bodyWords });
  await rp.screenshot({ path: path.join(BENCH_DIR, 'reference', `inner-${i+1}.png`), format: 'png' });
}
await rp.close();

// --- 2) OUR 4 LOCAL DEMOS ---
const demoSpecs = [
  { sub: 'demo-01', file: '01-architectural-porcelain.html' },
  { sub: 'demo-02', file: '02-clinical-daylight-swiss.html' },
  { sub: 'demo-03', file: '03-obsidian-limestone.html' },
  { sub: 'demo-04', file: '04-approachable-editorial-ivory.html' },
];

for (const d of demoSpecs) {
  console.log('Capturing', d.file);
  const dp = await browser.newPage({ width: 1440, height: 900 });
  await dp.goto(`http://127.0.0.1:${port}/${d.file}`, { settleMs: 700 });
  const dm = await collectMetrics(dp);
  dm.consoleErrors = dp.consoleErrors.slice(0, 5);
  await dp.screenshot({ path: path.join(BENCH_DIR, d.sub, 'desktop-hero.png'), format: 'png' });

  await dp.eval(() => {
    const t = document.querySelector('#team, #doctors, #team-treatments');
    if (t) t.scrollIntoView({ behavior: 'instant' });
  });
  await sleep(250);
  await dp.screenshot({ path: path.join(BENCH_DIR, d.sub, 'desktop-team.png'), format: 'png' });

  await dp.eval(() => window.scrollTo(0, document.body.scrollHeight));
  await sleep(250);
  await dp.screenshot({ path: path.join(BENCH_DIR, d.sub, 'desktop-footer.png'), format: 'png' });

  await dp.setViewport({ width: 390, height: 844, mobile: true });
  await dp.eval(() => window.scrollTo(0, 0));
  await sleep(250);
  dm.mobileOverflow = await dp.eval(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
  await dp.screenshot({ path: path.join(BENCH_DIR, d.sub, 'mobile-hero.png'), format: 'png' });

  out.demos[d.sub] = dm;
  await dp.close();
}

await browser.close();
server.close();
fs.writeFileSync(path.join(BENCH_DIR, 'metrics.json'), JSON.stringify(out, null, 2));
console.log('Benchmark capture complete! Saved metrics.json');
