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
const { madeiraGreeting } = load('i18n/madeiraGreeting.ts');

test('every locale has a concise SEO H1 and all five quick-jump utility labels', () => {
  const headings = new Set();
  for (const locale of supportedLocales) {
    const entry = madeiraGreeting[locale];
    for (const key of ['h1', 'cams', 'map', 'packing', 'airport', 'trails']) {
      assert.ok(entry?.[key]?.trim().length > 0, `${locale}:${key}`);
    }
    assert.ok(entry.h1.length <= 42, `${locale}:h1 too long`);
    headings.add(entry.h1);
  }
  assert.equal(headings.size, supportedLocales.length);
});
