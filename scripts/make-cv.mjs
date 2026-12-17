// Renders the public CV. It is written for publication: no phone number, no employer internals.
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage();
await page.goto(pathToFileURL(resolve('cv/cv.html')).href);
await page.pdf({ path: 'public/cv/Alon-Hoffman-CV.pdf', preferCSSPageSize: true, printBackground: true });
await browser.close();
