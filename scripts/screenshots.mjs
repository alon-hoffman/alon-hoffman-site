// Captures the source projects' live deployments ("sources") or this site. Uses the installed Chrome.
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const mode = process.argv[2] ?? 'site';
const browser = await chromium.launch({ channel: 'chrome' });
await mkdir('.impeccable', { recursive: true });

if (mode === 'sources') {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  await page.goto('https://alon-hoffman.github.io/ink-skater/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'public/shots/ink-skater.jpg', quality: 85 });
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('https://alon-hoffman.github.io/learning-portfolio/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'public/shots/learning-portfolio.jpg', quality: 80 });
} else {
  const url = process.env.URL ?? 'http://localhost:4173/';
  const errors = [];
  const sizes = [
    ['desktop', { width: 1440, height: 900 }],
    ['mobile', { width: 390, height: 844 }],
  ];
  for (const [name, viewport] of sizes) {
    const page = await browser.newPage({ viewport });
    page.on('console', (m) => ['error', 'warning'].includes(m.type()) && errors.push(`${name}: ${m.text()}`));
    page.on('pageerror', (e) => errors.push(`${name}: ${e.message}`));
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForTimeout(6500);
    await page.screenshot({ path: `docs/screenshots/${name}-first.png` });
    // The full-page capture uses reduced motion: scroll-linked unrolling has no meaning in a still.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    // Scroll through so lazy images load.
    for (let y = 0; y < (await page.evaluate(() => document.body.scrollHeight)); y += 400) {
      await page.evaluate((to) => window.scrollTo({ top: to, behavior: 'instant' }), y);
      await page.waitForTimeout(150);
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(900);
    await page.screenshot({ path: `docs/screenshots/${name}-full.png`, fullPage: true });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    console.log(name, 'horizontal overflow px:', overflow);
    await page.close();
  }
  // Social sharing card, taken from the hero itself.
  const card = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
  await card.goto(url, { waitUntil: 'networkidle' });
  await card.addStyleTag({ content: '.bar,.lanes,.hero-actions{display:none}.hero h1{font-size:110px}' });
  await card.screenshot({ path: 'public/og.jpg', quality: 88 });
  console.log(errors.length ? errors.join('\n') : 'no console errors or warnings');
}
await browser.close();
