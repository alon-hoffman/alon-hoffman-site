// Downloads the public CV (a Google Doc) as a PDF into public/cv/.
// The Doc is the source of truth; keep it free of private details (phone, employer internals).
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { assertPdf, exportUrl } from './cv-source.mjs';

const { docId } = JSON.parse(await readFile('cv/source.json', 'utf8'));
const response = await fetch(exportUrl(docId), { redirect: 'follow' });
if (!response.ok) throw new Error(`Google answered ${response.status} for the CV export.`);
const bytes = new Uint8Array(await response.arrayBuffer());
assertPdf(bytes);

await mkdir('public/cv', { recursive: true });
const target = 'public/cv/Alon-Hoffman-CV.pdf';
await writeFile(`${target}.tmp`, bytes);
await rename(`${target}.tmp`, target); // a failed download never clobbers the last good CV
console.log(`CV updated (${bytes.length} bytes).`);
