#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..', '_site'));
const JS_TYPES = /^(|text\/javascript|application\/javascript|module)$/i;

const stats = { html: 0, css: 0, js: 0, failed: [] };

function looksMinified(code) {
  const lines = code.split('\n').length;
  return code.length > 2000 && code.length / lines > 300;
}

function transform(code, loader) {
  return esbuild.transformSync(code, {
    loader, legalComments: 'none', charset: 'utf8', minify: looksMinified(code)
  }).code;
}

function stripCss(code, file) {
  try { return transform(code, 'css'); } catch (e) { stats.failed.push(`${file} (css)`); return code; }
}

function stripJs(code, file) {
  try { return transform(code, 'js'); } catch (e) { stats.failed.push(`${file} (js)`); return code; }
}

const HTML_TOKENS = /(<(script|style|pre|textarea)\b([^>]*)>)([\s\S]*?)(<\/\2\s*>)|<!--(?!\[if|<!|>)[\s\S]*?-->/gi;

function stripHtml(html, file) {
  return html.replace(HTML_TOKENS, (match, open, tag, attrs, body, close) => {
    if (!open) return '';
    tag = tag.toLowerCase();
    if (tag === 'style' && body.trim()) return open + '\n' + stripCss(body, file) + close;
    if (tag === 'script' && body.trim()) {
      const type = (/\btype\s*=\s*["']?([^"'\s>]+)/i.exec(attrs) || [])[1] || '';
      if (JS_TYPES.test(type)) return open + '\n' + stripJs(body, file) + close;
    }
    return match;
  });
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) { walk(full); continue; }
    const ext = path.extname(entry.name).toLowerCase();
    if (!['.html', '.css', '.js'].includes(ext)) continue;
    const rel = path.relative(SITE, full);
    const src = fs.readFileSync(full, 'utf8');
    let out = src;
    if (ext === '.html') { out = stripHtml(src, rel); stats.html++; }
    else if (ext === '.css') { out = stripCss(src, rel); stats.css++; }
    else { out = stripJs(src, rel); stats.js++; }
    if (out !== src) fs.writeFileSync(full, out);
  }
}

if (!fs.existsSync(SITE)) {
  console.error('✗ strip-comments: _site not found, run the build first');
  process.exit(1);
}
walk(SITE);
console.log(`✓ Comments stripped: ${stats.html} HTML, ${stats.css} CSS, ${stats.js} JS files`);
if (stats.failed.length) {
  console.warn(`! Left unchanged (could not parse): ${stats.failed.join(', ')}`);
}
