const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

function load(file, dependencies = {}) {
  const src = fs.readFileSync(path.resolve(__dirname, '../lib', file), 'utf8');
  const js = ts.transpileModule(src, { compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022,
  }}).outputText;
  const exports = {};
  new Function('exports', 'require', js)(exports, name => dependencies[name] || require(name));
  return exports;
}

const { supportedLocales } = load('i18n/config.ts');
const messages = load('i18n/madeiraGreeting.ts');
const { drawMadeiraGreeting } = load('madeiraGreetingArtwork.ts', { './i18n/madeiraGreeting': messages });

test('every locale has a complete greeting with drawable letters and translated controls', () => {
  for (const layout of ['stacked', 'inline']) {
    const outlines = new Set();
    for (const locale of supportedLocales) {
      const { lines, pause, play } = messages.madeiraGreeting[locale];
      assert.ok(pause && play && pause !== play, locale);
      const outline = drawMadeiraGreeting(locale, layout);
      assert.doesNotMatch(outline, /NaN|undefined|Infinity/, `${locale}:${layout}`);
      const letterCount = lines.join('').replace(/\s+/g, '').length;
      assert.ok(outline.split('M').length - 1 >= letterCount, `${locale}:${layout}`);
      outlines.add(outline);
    }
    assert.equal(outlines.size, supportedLocales.length, layout);
  }
});
