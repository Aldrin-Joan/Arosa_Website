import http from 'http';
import fs from 'fs';
import path from 'path';

const DEMOS_DIR = 'D:\\PROG\\DentistClinic\\demos';
const QA_DIR = path.join(DEMOS_DIR, '_qa');
const server = http.createServer((req, res) => {
  const fp = path.join(DEMOS_DIR, '04-approachable-editorial-ivory.html');
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  fs.createReadStream(fp).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

const { Browser, sleep } = await import('file:///C:/Users/Aldrin%20Joan/.gemini/config/plugins/taste-skill/skills/taste-skill/scripts/lib/cdp.mjs');
const browser = await Browser.launch({ width: 1440, height: 900 });
const page = await browser.newPage({ width: 1440, height: 900 });
await page.goto(`http://127.0.0.1:${port}/`, { settleMs: 600 });

// Desktop header checks
const desktopChecks = await page.eval(() => {
  const navLinks = [...document.querySelectorAll('.nav-links .nav-link')];
  const brand = document.querySelector('.brand');
  const footerLinks = [...document.querySelectorAll('.footer-list a, .footer-list button')];
  return {
    staffInHeader: document.querySelector('header').innerText.toLowerCase().includes('staff'),
    staffInFooter: document.querySelector('footer').innerText.toLowerCase().includes('staff portal'),
    brandHeight: Math.round(brand.getBoundingClientRect().height),
    navHeights: navLinks.map(el => Math.round(el.getBoundingClientRect().height)),
    navFontConsistency: navLinks.map(el => {
      const cs = getComputedStyle(el);
      return `${el.tagName}:${cs.fontFamily.split(',')[0].replace(/"/g,'')}:${cs.fontSize}:${cs.fontWeight}`;
    }),
    footerMinHeight: Math.min(...footerLinks.map(el => Math.round(el.getBoundingClientRect().height))),
  };
});
await page.screenshot({ path: path.join(QA_DIR, '04-fix-desktop-header.png'), format: 'png', clip: { x: 0, y: 0, width: 1440, height: 140 } });

// Mobile checks: Hero (bar hidden), Scrolled past hero (bar visible), Booking (bar hidden)
await page.setViewport({ width: 390, height: 844, mobile: true });
await sleep(250);
const barOnHero = await page.eval(() => getComputedStyle(document.getElementById('mobileBar')).display);
await page.screenshot({ path: path.join(QA_DIR, '04-fix-mobile-hero.png'), format: 'png' });

await page.eval(() => document.getElementById('treatments').scrollIntoView({ behavior: 'instant' }));
await sleep(250);
const barAfterScroll = await page.eval(() => getComputedStyle(document.getElementById('mobileBar')).display);
await page.screenshot({ path: path.join(QA_DIR, '04-fix-mobile-scrolled.png'), format: 'png' });

await page.eval('openBooking()');
await sleep(250);
const barOnBooking = await page.eval(() => getComputedStyle(document.getElementById('mobileBar')).display);
await page.screenshot({ path: path.join(QA_DIR, '04-fix-mobile-booking.png'), format: 'png' });

const consoleErrors = page.consoleErrors;
await browser.close();
server.close();
console.log(JSON.stringify({ desktopChecks, mobileBar: { barOnHero, barAfterScroll, barOnBooking }, consoleErrors }, null, 2));
