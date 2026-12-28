// Bundles the React app and renders it into index.html, so the page works before JavaScript loads.
import { readFileSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';

const shared = { bundle: true, jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' } };
await build({ ...shared, entryPoints: ['src/main.jsx'], outfile: 'assets/app.js', minify: true, target: 'es2021' });
await build({ ...shared, entryPoints: ['src/App.jsx'], outfile: 'node_modules/.cache/App.mjs', format: 'esm', packages: 'external' });

process.env.NODE_ENV = 'production';
const { createElement } = await import('react');
const { renderToString } = await import('react-dom/server');
const { default: App } = await import('./node_modules/.cache/App.mjs');

const template = readFileSync('src/template.html', 'utf8');
if (!template.includes('<!--app-->')) throw new Error('src/template.html is missing its <!--app--> placeholder');
const page = template
  .replace(/^<!doctype html>/i, '$&\n<!-- Built file: edit src/ and run "npm run build" -->')
  .replace('<!--app-->', () => renderToString(createElement(App)));
writeFileSync('index.html', page);
