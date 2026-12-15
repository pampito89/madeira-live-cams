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

test('every locale has a non-empty unique trip planner slogan', () => {
  const slogans = new Set();
  for (const locale of supportedLocales) {
    const slogan = madeiraGreeting[locale]?.slogan?.trim();
    assert.ok(slogan && slogan.length > 10, locale);
    slogans.add(slogan);
  }
  assert.equal(slogans.size, supportedLocales.length);
});
