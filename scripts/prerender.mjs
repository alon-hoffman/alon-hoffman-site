// Vite's static pre-rendering recipe: build an SSR bundle, render once, inject the HTML.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

await build({ logLevel: 'warn', build: { ssr: 'src/entry-server.tsx', outDir: 'dist-ssr', emptyOutDir: true } });
const { render } = await import(pathToFileURL('dist-ssr/entry-server.js').href);
const html = await readFile('dist/index.html', 'utf8');
await writeFile('dist/index.html', html.replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`));
await rm('dist-ssr', { recursive: true, force: true });
