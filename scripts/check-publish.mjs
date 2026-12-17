// Refuses publication while anything still needs Alon's decision.
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(path, 'utf8');
const problems = [];

if (!/CONTENT_APPROVED = true/.test(await read('src/content/site.ts'))) {
  problems.push('Content is not approved: review it, then set CONTENT_APPROVED = true in src/content/site.ts.');
}
if (!/property="og:image" content="https:\/\//.test(await read('index.html'))) {
  problems.push('og:image in index.html needs the absolute https URL of the deployed site.');
}

if (problems.length) {
  console.error(problems.map((p) => `- ${p}`).join('\n'));
  process.exit(1);
}
console.log('Ready to publish.');
