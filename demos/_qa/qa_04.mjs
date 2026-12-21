import http from 'http';
import fs from 'fs';
import path from 'path';

const DEMOS_DIR = 'D:\\PROG\\DentistClinic\\demos';
const QA_DIR = path.join(DEMOS_DIR, '_qa');
fs.mkdirSync(QA_DIR, { recursive: true });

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

const report = { demo: '04-approachable-editorial-ivory.html' };

// 1) file:// load check
const pf = await browser.newPage({ width: 1440, height: 900 });
await pf.goto(`file:///${path.join(DEMOS_DIR, '04-approachable-editorial-ivory.html').replace(/\\/g, '/')}`, { settleMs: 400 });
report.fileUrlOk = (await pf.eval('document.title')).includes('Arosa Dental Clinic') && pf.consoleErrors.length === 0;
await pf.close();

// 2) Full QA over http://
const page = await browser.newPage({ width: 1440, height: 900 });
await page.goto(`http://127.0.0.1:${port}/04-approachable-editorial-ivory.html`, { settleMs: 600 });

// Image checks
const imgs = await page.eval(() => [...document.querySelectorAll('img')].map(i => ({ complete: i.complete, nw: i.naturalWidth, nh: i.naturalHeight })));
report.images = { count: imgs.length, minNaturalW: Math.min(...imgs.map(i => i.nw)), allOk: imgs.every(i => i.complete && i.nw >= 400) };

// Overflow checks
report.overflow = {};
for (const [w, h, mobile, tag] of [[1440, 900, false, 'desktop'], [768, 1024, false, 'tablet'], [390, 844, true, 'mobile']]) {
  await page.setViewport({ width: w, height: h, mobile });
  await sleep(220);
  const ov = await page.eval(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
  report.overflow[tag] = ov.sw <= ov.iw;
}

// Reset desktop
await page.setViewport({ width: 1440, height: 900, mobile: false });
await sleep(200);

// Live WCAG contrast measurement from computed styles
report.liveContrast = await page.eval(() => {
  const parseRgb = s => {
    const m = s.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    return m ? [+m[1], +m[2], +m[3]] : [255, 255, 255];
  };
  const lum = ([r, g, b]) => {
    const c = [r, g, b].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const cr = (c1, c2) => {
    const [l1, l2] = [lum(c1), lum(c2)].sort((a, b) => b - a);
    return Math.round(((l1 + 0.05) / (l2 + 0.05)) * 100) / 100;
  };
  const cs = sel => getComputedStyle(document.querySelector(sel));
  return {
    inkOnIvory: cr(parseRgb(cs('h1').color), parseRgb(cs('body').backgroundColor)),
    mutedOnIvory: cr(parseRgb(cs('.hero-lead').color), parseRgb(cs('body').backgroundColor)),
    mutedOnSand: cr(parseRgb(cs('.tx-card p').color), parseRgb(cs('.band-sand').backgroundColor)),
    ivoryOnMoss: cr(parseRgb(cs('.btn-primary').color), parseRgb(cs('.btn-primary').backgroundColor)),
    mossOnWhite: cr(parseRgb(cs('.tx-link').color), parseRgb(cs('.tx-card').backgroundColor)),
    clayOnIvory: cr(parseRgb(cs('.doc-spec').color), parseRgb(cs('body').backgroundColor)),
    clayOnWhite: cr(parseRgb(cs('.results-vary').color), parseRgb(cs('.case-card').backgroundColor)),
    fieldBorderOnWhite: cr(parseRgb(cs('.btn-secondary').borderTopColor), [255, 255, 255]),
  };
});

// Typography floor check (>=14px on all visible text elements)
report.minFontSizePx = await page.eval(() => {
  let min = 999;
  const offenders = [];
  for (const el of document.querySelectorAll('body *')) {
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;
    const text = [...el.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()).map(n => n.textContent.trim()).join('');
    if (!text) continue;
    const fs = parseFloat(getComputedStyle(el).fontSize);
    if (fs < min) min = fs;
    if (fs < 14) offenders.push({ tag: el.tagName, text: text.slice(0, 24), fs });
  }
  return { min, offenders };
});

// Policy checks
report.policy = await page.eval(() => ({
  noPricesOnTxCards: !document.getElementById('txGrid').innerText.includes('₹'),
  resultsVaryCount: [...document.querySelectorAll('.case-card')].filter(c => c.innerText.includes('Results vary')).length,
  blobCount: document.querySelectorAll('.organic-blob').length,
}));

// Screenshots: Hero, Treatments, Team, Gallery, Mobile Hero
await page.screenshot({ path: path.join(QA_DIR, '04-desktop-hero.png'), format: 'png' });
await page.eval(() => document.getElementById('team').scrollIntoView({ behavior: 'instant' }));
await sleep(250);
await page.screenshot({ path: path.join(QA_DIR, '04-desktop-team.png'), format: 'png' });
await page.eval(() => document.getElementById('gallery').scrollIntoView({ behavior: 'instant' }));
await sleep(250);
await page.screenshot({ path: path.join(QA_DIR, '04-desktop-gallery.png'), format: 'png' });
await page.eval(() => window.scrollTo(0, 0));
await sleep(150);

await page.setViewport({ width: 390, height: 844, mobile: true });
await sleep(220);
await page.screenshot({ path: path.join(QA_DIR, '04-mobile-hero.png'), format: 'png' });
await page.setViewport({ width: 1440, height: 900, mobile: false });
await sleep(200);

// 6-step Booking Flow QA
await page.eval('openBooking()');
await sleep(200);
const zeroBlobsInBooking = await page.eval(() => {
  const bv = document.getElementById('view-book');
  return bv.querySelectorAll('.organic-blob').length === 0 && bv.querySelectorAll('img').length === 0;
});

// Step 3: Date & Slot + Conflict Preview
await page.eval('book.step = 3; renderBooking();');
await sleep(200);
await page.eval("document.querySelector('.slot-btn:not([disabled])').click()");
await sleep(150);
const selectedHasTextAndHeight = await page.eval(() => {
  const b = document.querySelector('.slot-btn[aria-pressed="true"]');
  if (!b) return false;
  return b.innerText.includes('Selected') && b.getBoundingClientRect().height >= 44;
});
await page.eval('previewConflict()');
await sleep(150);
const conflictOk = await page.eval(() => document.body.innerText.includes('Slot just taken'));
await page.screenshot({ path: path.join(QA_DIR, '04-booking-slots.png'), format: 'png' });

// Step 4 -> Step 5 (Single-field OTP + paste + timer)
await page.eval('book.name="Ananya Test"; book.phone="+91 98450 11223"; book.email="test@example.com"; proceedToOtp();');
await sleep(200);
const otpCheck = await page.eval(() => {
  const inp = document.getElementById('otpSingleField');
  const resendBtn = document.getElementById('resendTimerBtn');
  if (!inp || !resendBtn) return null;
  inp.value = '482910';
  inp.dispatchEvent(new Event('input', { bubbles: true }));
  return {
    singleField: document.querySelectorAll('input[autocomplete="one-time-code"]').length === 1,
    value: inp.value,
    resendText: resendBtn.textContent,
    resendDisabled: resendBtn.disabled
  };
});
await page.screenshot({ path: path.join(QA_DIR, '04-booking-otp.png'), format: 'png' });

// Confirm -> Step 6 (.ics button + My Appointments)
await page.eval('verifySingleOtp()');
await sleep(200);
const confirmOk = await page.eval(() => document.body.innerText.includes('Add to calendar (.ics)'));
await page.screenshot({ path: path.join(QA_DIR, '04-booking-confirm.png'), format: 'png' });

// My Appointments check
await page.eval("navigate('appointments')");
await sleep(200);
const myApptsOk = await page.eval(() => document.body.innerText.includes('apt-'));

// Staff Portal check + live sim + Esc drawer
await page.eval("navigate('dashboard')");
await sleep(200);
await page.eval('simulateLiveBooking()');
await sleep(200);
const liveOk = await page.eval(() => document.body.innerText.includes('Live booking received'));
await page.screenshot({ path: path.join(QA_DIR, '04-dashboard.png'), format: 'png' });

await page.eval('openAvailDrawer()');
await sleep(120);
await page.eval("document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))");
await sleep(100);
const escOk = await page.eval(() => !document.querySelector('.backdrop.open'));

report.interactive = { zeroBlobsInBooking, selectedHasTextAndHeight, conflictOk, otpCheck, confirmOk, myApptsOk, liveOk, escOk };
report.consoleErrors = page.consoleErrors;

await page.close();

// Hub screenshot with 4 cards
const hp = await browser.newPage({ width: 1440, height: 900 });
await hp.goto(`http://127.0.0.1:${port}/index.html`, { settleMs: 400 });
await hp.screenshot({ path: path.join(QA_DIR, 'hub-4-cards.png'), format: 'png' });
await hp.close();

await browser.close();
server.close();
console.log(JSON.stringify(report, null, 2));
