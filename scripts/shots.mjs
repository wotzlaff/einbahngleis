// Sichtcheck: Screenshot aller Seiten + Interaktionen mit dem installierten Chromium.
// Aufruf: node scripts/shots.mjs   (Voraussetzung: npm run build && npm run preview)
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const BASE = process.env.BASE_URL ?? 'http://localhost:4321';
const OUT = process.env.SHOT_DIR ?? '/tmp/shots';
fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: process.env.CHROMIUM ?? '/usr/bin/chromium',
  args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 1000, deviceScaleFactor: 1 });

let errors = [];
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
});
page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));

const results = {};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const shot = (name) => page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
const text = (sel) => page.$eval(sel, (e) => e.textContent);
async function goto(path) {
  errors = [];
  await page.goto(BASE + path, { waitUntil: 'networkidle0' });
}
async function clickText(sel, txt) {
  await page.$$eval(
    sel,
    (els, t) => {
      const el = els.find((e) => e.textContent.includes(t));
      if (el) el.click();
    },
    txt,
  );
}
const clickNth = (sel, n) =>
  page.$$eval(sel, (els, i) => els[i].dispatchEvent(new MouseEvent('click', { bubbles: true })), n);

// 1) Statische Seiten
for (const [name, path] of [
  ['index', '/'],
  ['erklaerung', '/erklaerung/'],
  ['saetze', '/saetze/'],
  ['zustandsgraph', '/zustandsgraph/'],
  ['docs', '/docs/'],
  ['doc06', '/docs/06-saetze/'],
  ['doc02', '/docs/02-modell/'],
  ['doc04', '/docs/04-graphentheorie/'],
  ['demo', '/demo/'],
]) {
  await goto(path);
  await sleep(500);
  await shot(name);
  results[name] = { errors: [...errors] };
}

// 2) erklaerung: Weiche umschalten
await goto('/erklaerung/');
await page.click('#sw-btn-c');
await sleep(250);
results.erklC = await text('#sw-status');
await shot('erklaerung-C');
await page.click('#sw-spring');
await sleep(250);
results.erklSpring = await text('#sw-status');
await shot('erklaerung-spring');
results.erklErrors = [...errors];

// 3) zustandsgraph: Knoten anklicken, Stellung wechseln
await goto('/zustandsgraph/');
await sleep(400);
await clickNth('#sg circle.node', 0); // a→
await sleep(250);
results.sgB = await text('#sg-status');
await shot('sg-B');
await page.click('#sg-btn-c');
await sleep(250);
await clickNth('#sg circle.node', 0);
await sleep(250);
results.sgC = await text('#sg-status');
await shot('sg-C');
results.sgErrors = [...errors];

// 4) demo: Ballon starr (B), dann C, dann Feder
await goto('/demo/');
await sleep(500);
await page.click('#btn-run');
await sleep(5200);
results.demoBalloonB = await text('#status');
await shot('demo-balloon-B');
await clickNth('#canvas circle.switch-hit', 0); // Weiche v umstellen -> C
await sleep(250);
await page.click('#btn-run');
await sleep(5200);
results.demoBalloonC = await text('#status');
await shot('demo-balloon-C');
await page.click('#opt-spring');
await sleep(250);
await page.click('#btn-run');
await sleep(5200);
results.demoBalloonSpring = await text('#status');
await shot('demo-balloon-spring');

// 5) demo: Ueberholgleis Mismatch, dann passend (Federweichen wieder AUS)
const springChecked = await page.$eval('#opt-spring', (e) => e.checked);
if (springChecked) {
  await page.click('#opt-spring');
  await sleep(250);
}
await clickText('#layout-btns button', 'Überholgleis');
await sleep(500);
await clickNth('#canvas circle.switch-hit', 1); // v2 umstellen -> Mismatch
await sleep(250);
await page.click('#btn-run');
await sleep(5200);
results.demoPassingMismatch = await text('#status');
await shot('demo-passing-mismatch');
await clickNth('#canvas circle.switch-hit', 1); // v2 zurueck -> passend
await sleep(250);
await page.click('#btn-run');
await sleep(5200);
results.demoPassingOk = await text('#status');
await shot('demo-passing-ok');

// 6) demo: Baum
await clickText('#layout-btns button', 'Baum');
await sleep(500);
await page.click('#btn-run');
await sleep(4000);
results.demoTree = await text('#status');
await shot('demo-tree');
results.demoErrors = [...errors];

console.log(JSON.stringify(results, null, 2));
await browser.close();
