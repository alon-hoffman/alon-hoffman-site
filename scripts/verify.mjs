// Drives every interaction on the built site, runs axe, and checks outbound links.
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import AxeBuilder from '@axe-core/playwright';
import { chromium } from 'playwright';

const url = process.env.URL ?? 'http://localhost:4173/';
const browser = await chromium.launch({ channel: 'chrome' });
await mkdir('.impeccable/review', { recursive: true });
const sizes = [
  ['desktop', { width: 1440, height: 900 }],
  ['mobile', { width: 390, height: 844 }],
];

for (const [name, viewport] of sizes) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(url, { waitUntil: 'networkidle' });
  const shot = async (selector, file) => {
    const el = page.locator(selector);
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(900);
    await el.screenshot({ path: `.impeccable/review/${name}-${file}.png` });
  };

  const sim = page.locator('.sim');
  await sim.getByRole('button', { name: /send/i }).click();
  await page.waitForTimeout(5000);
  assert(Number(await sim.locator('.station').nth(3).locator('output').textContent()) > 0, 'simulator saves jobs');
  await shot('.sim', 'sim');
  await sim.getByRole('button', { name: 'Pause' }).click();

  const lab = page.locator('.lab');
  await lab.getByRole('button', { name: 'It never gets it right' }).click();
  await lab.getByText('Sent to a person').waitFor();
  await shot('.lab', 'gate');

  const tweak = page.locator('.tweak');
  const gravity = tweak.getByRole('slider', { name: /gravity/i });
  await gravity.fill('1500');
  assert((await tweak.locator('.source').textContent()).includes('GRAVITY = 1500;'), 'slider edits source');
  await tweak.getByRole('button', { name: 'Edit gravity by hand' }).click();
  await gravity.fill('1000');
  await tweak.getByText(/nothing was overwritten/).waitFor();
  await shot('.tweak', 'tweak');

  await page.getByRole('button', { name: /play it here/i }).click();
  await page.frameLocator('iframe[title="Ink Skater, playable"]').locator('#root > *').first().waitFor();
  await page.waitForTimeout(2000);
  await shot('.player', 'game');

  for (const section of ['.files', '.part-rule', '.about', 'footer']) {
    await page.reload({ waitUntil: 'networkidle' });
    await shot(section, section.replace('.', ''));
  }

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload({ waitUntil: 'networkidle' });
  assert.match(await page.locator('.lanes').textContent(), /all done/, 'reduced motion shows the result at once');
  const axe = await new AxeBuilder({ page }).analyze();
  console.log(
    name,
    'axe violations:',
    axe.violations.map((v) => `${v.id} x${v.nodes.length}: ${v.nodes.slice(0, 4).map((n) => n.target.join(' ')).join(' | ')}`),
  );
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement?.textContent), 'Skip to content');
  console.log(name, 'interactions ok; page errors:', errors);

  if (name === 'desktop') {
    const links = await page.locator('a[href]').evaluateAll((as) => [...new Set(as.map((a) => a.href))]);
    for (const link of links.filter((l) => l.startsWith('http'))) {
      const res = await context.request.get(link).catch((e) => ({ status: () => e.message.slice(0, 80) }));
      console.log(res.status(), link);
    }
  }
  await context.close();
}
await browser.close();
