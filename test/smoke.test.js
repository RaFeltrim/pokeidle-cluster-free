'use strict';
// Smoke mínimo (zero dependências): valida estrutura, sem rodar cluster/HUD.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');

test('package.json parseia e tem scripts', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  assert.ok(pkg.scripts && Object.keys(pkg.scripts).length > 0);
  if (pkg.main) assert.ok(fs.existsSync(path.join(root, pkg.main)), `main ausente: ${pkg.main}`);
});

test('scripts node apontam para arquivos existentes', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  for (const [name, cmd] of Object.entries(pkg.scripts)) {
    const m = cmd.match(/^node\s+(\S+\.js)$/);
    if (m) assert.ok(fs.existsSync(path.join(root, m[1])), `script ${name}: ${m[1]} ausente`);
  }
});

test('JSONs da raiz parseiam', () => {
  const jsons = fs.readdirSync(root).filter((f) => f.endsWith('.json'));
  assert.ok(jsons.includes('package.json'));
  for (const f of jsons) JSON.parse(fs.readFileSync(path.join(root, f), 'utf8'));
});
