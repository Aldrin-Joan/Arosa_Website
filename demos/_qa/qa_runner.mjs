import http from 'http';
import fs from 'fs';
import path from 'path';

const DEMOS_DIR = 'D:\\PROG\\DentistClinic\\demos';
const QA_DIR = path.join(DEMOS_DIR, '_qa');
fs.mkdirSync(QA_DIR, { recursive: true });

const mime = { '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp' };
const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  const fp = path.join(DEMOS_DIR, urlPath === '/' ? 'index.html' : urlPath);
  if (fs.existsSync(fp) && fs.statSync(fp).isFile()) {
    res.writeHead(200, { 'Content-Type': mime[path.extname(fp)] || 'application/octet-stream' });
    fs.createReadStream(fp).pipe(res);
  } else {
    res.writeHead(404); res.end('Not found');
  }
});

await new Promise(r => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

const { Browser, sleep } = await import('file:///C:/Users/Aldrin%20Joan/.gemini/config/plugins/taste-skill/skills/taste-skill/scripts/lib/cdp.mjs');
const browser = await Browser.launch({ width: 1440, height: 900 });

const DEMOS = [
  { id: '01-porcelain', file: '01-architectural-porcelain.html', otpSel: '.otp-box' },
  { id: '02-swiss', file: '02-clinical-daylight-swiss.html', otpSel: '.otp-in' },
  { id: '03-obsidian', file: '03-obsidian-limestone.html', otpSel: '.otp-digit' },
];

const report = [];

for (const demo of DEMOS) {
  const res = {
    demo: demo.file,
    fileUrlOk: false,
    httpOk: false,
    consoleErrors: [],
    imagesOk: false,
    imageCount: 0,
    minNaturalW: 9999,
    overflow: {},
    interactive: {},
    escCloseOk: false,
  };

  // 1) file:// check
  const pFile = await browser.newPage({ width: 1440, height: 900 });
  await pFile.goto(`file:///${path.join(DEMOS_DIR, demo.file).replace(/\\/g, '/')}`, { settleMs: 400 });
  const fTitle = await pFile.eval('document.title');
  res.fileUrlOk = Boolean(fTitle && fTitle.includes('Arosa Dental Clinic')) && pFile.consoleErrors.length === 0;
  res.consoleErrors.push(...pFile.consoleErrors.map(e => 'file: ' + e));
  await pFile.close();

  // 2) Full QA over http://
  const page = await browser.newPage({ width: 1440, height: 900 });
  await page.goto(`http://127.0.0.1:${port}/${demo.file}`, { settleMs: 600 });

  // Images
  const imgCheck = await page.eval(() =>
    [...document.querySelectorAll('img')].map(i => ({ alt: i.alt, complete: i.complete, nw: i.naturalWidth, nh: i.naturalHeight }))
  );
  res.imageCount = imgCheck.length;
  res.minNaturalW = imgCheck.length ? Math.min(...imgCheck.map(i => i.nw)) : 0;
  res.imagesOk = imgCheck.length > 0 && imgCheck.every(i => i.complete && i.nw >= 400);

  // Overflow matrix
  for (const [w, h, mobile, tag] of [[1440, 900, false, 'desktop'], [768, 1024, false, 'tablet'], [390, 844, true, 'mobile']]) {
    await page.setViewport({ width: w, height: h, mobile });
    await sleep(220);
    const ov = await page.eval(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
    res.overflow[tag] = ov.sw <= ov.iw;
    if (!res.overflow[tag]) res.overflow[tag + '_detail'] = `${ov.sw} > ${ov.iw}`;
  }

  // Screenshots: desktop hero, scrolled gallery, mobile hero
  await page.setViewport({ width: 1440, height: 900, mobile: false });
  await sleep(250);
  await page.screenshot({ path: path.join(QA_DIR, `${demo.id}-desktop-hero.png`), format: 'png' });
  await page.eval(() => {
    const el = document.querySelector('#gallery, #cases');
    if (el) el.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo(0, Math.round(document.body.scrollHeight * 0.56));
  });
  await sleep(300);
  await page.screenshot({ path: path.join(QA_DIR, `${demo.id}-desktop-gallery.png`), format: 'png' });
  await page.eval(() => window.scrollTo(0, 0));
  await sleep(150);

  await page.setViewport({ width: 390, height: 844, mobile: true });
  await sleep(250);
  await page.screenshot({ path: path.join(QA_DIR, `${demo.id}-mobile-hero.png`), format: 'png' });

  // Interactive booking flows
  await page.setViewport({ width: 1440, height: 900, mobile: false });
  await sleep(200);
  await page.eval(() => openBooking());
  await sleep(200);
  if (demo.id === '02-swiss') await page.eval('book.step = 3; renderBooking();');
  else if (demo.id === '01-porcelain') await page.eval('book.step = 2; renderBooking();');
  else await page.eval('book.step = 2; renderBook();');
  await sleep(200);

  const slotPicked = await page.eval(() => {
    const b = document.querySelector('.slot-btn, .slot-pill, .slot-chip');
    if (!b) return false;
    b.click();
    return true;
  });
  await sleep(150);
  if (demo.id === '01-porcelain') await page.eval('previewSlotConflict()');
  if (demo.id === '02-swiss') await page.eval('triggerConflict()');
  if (demo.id === '03-obsidian') await page.eval('simConflict()');
  await sleep(200);
  const conflictVisible = await page.eval(() => document.body.innerText.includes('Slot just taken'));
  await page.screenshot({ path: path.join(QA_DIR, `${demo.id}-booking-conflict.png`), format: 'png' });

  // OTP paste test
  if (demo.id === '02-swiss') await page.eval('book.step = 4; renderBooking();');
  else if (demo.id === '01-porcelain') await page.eval('book.step = 3; renderBooking();');
  else await page.eval('book.step = 3; renderBook();');
  await sleep(200);

  const pasteOk = await page.eval((sel) => {
    const first = document.querySelector(sel);
    if (!first) return false;
    const dt = new DataTransfer();
    dt.setData('text/plain', '482910');
    const ev = new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true });
    first.dispatchEvent(ev);
    const boxes = [...document.querySelectorAll(sel)];
    return boxes.map(b => b.value).join('') === '482910';
  }, demo.otpSel);
  await page.screenshot({ path: path.join(QA_DIR, `${demo.id}-otp.png`), format: 'png' });

  // Verify + submit booking
  if (demo.id === '01-porcelain') await page.eval('verifyOtpDemo(); book.patientName="Test Patient"; book.patientPhone="+91 98450 99887"; submitBooking();');
  else if (demo.id === '02-swiss') await page.eval('checkOtp(); book.name="Test Patient"; book.phone="+91 98450 99887"; confirmBooking();');
  else await page.eval('verifyObOtp(); book.name="Test Patient"; book.phone="+91 98450 99887"; submitOb();');
  await sleep(200);
  const confirmedOk = await page.eval(() => document.body.innerText.toLowerCase().includes('confirmed'));

  await page.eval("navigate('appointments')");
  await sleep(200);
  const myApptsOk = await page.eval(() => document.body.innerText.includes('apt-'));

  await page.eval("navigate('dashboard')");
  await sleep(250);
  if (demo.id === '01-porcelain') await page.eval('simulateLiveBooking()');
  if (demo.id === '02-swiss') await page.eval('simulateLiveBooking()');
  if (demo.id === '03-obsidian') await page.eval('simulateLive()');
  await sleep(250);
  const liveOk = await page.eval(() => {
    const t = document.body.innerText.toLowerCase();
    return t.includes('live booking') || t.includes('incoming booking');
  });
  await page.screenshot({ path: path.join(QA_DIR, `${demo.id}-dashboard.png`), format: 'png' });

  // Escape closes availability drawer
  if (demo.id === '01-porcelain') await page.eval('openAvailDrawer()');
  if (demo.id === '02-swiss') await page.eval('openAvailDrawer()');
  if (demo.id === '03-obsidian') await page.eval('openAvail()');
  await sleep(150);
  await page.eval(() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })));
  await sleep(120);
  res.escCloseOk = await page.eval(() => !document.querySelector('.drawer-backdrop.open, .backdrop.open'));

  await page.setViewport({ width: 390, height: 844, mobile: true });
  await sleep(220);
  await page.screenshot({ path: path.join(QA_DIR, `${demo.id}-dashboard-mobile.png`), format: 'png' });

  res.interactive = { slotPicked, conflictVisible, pasteOk, confirmedOk, myApptsOk, liveOk };
  res.consoleErrors.push(...page.consoleErrors);
  res.httpOk = res.consoleErrors.length === 0;
  report.push(res);
  await page.close();
}

// Presenter hub screenshot
const hubPage = await browser.newPage({ width: 1440, height: 900 });
await hubPage.goto(`http://127.0.0.1:${port}/index.html`, { settleMs: 400 });
await hubPage.screenshot({ path: path.join(QA_DIR, 'hub-desktop.png'), format: 'png' });
await hubPage.close();

await browser.close();
server.close();
console.log(JSON.stringify(report, null, 2));
