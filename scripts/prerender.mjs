import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const root = process.cwd();
const htmlPath = resolve(root, 'dist/index.html');
const serverEntry = pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href;

const { render } = await import(serverEntry);
const markup = render();
const template = await readFile(htmlPath, 'utf8');

const marker = '<div id="root"></div>';
if (!template.includes(marker)) {
  throw new Error(`Prerender failed: could not find ${marker} in dist/index.html`);
}

const output = template.replace(marker, `<div id="root">${markup}</div>`);
await writeFile(htmlPath, output, 'utf8');

console.log(`Prerendered ${markup.length} characters of HTML into dist/index.html`);
