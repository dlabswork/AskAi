'use strict';
// Regression tests: user configuration and its backups must survive shared file names and files askai cannot parse.
const test = require('node:test');
const assert = require('node:assert/strict');
const h = require('./helpers');
const plugins = require('../lib/plugins');
const mcp = require('../lib/mcp');

const { fs, path } = h;
function sandbox(fn) {
  const home = h.tmpHome();
  const claude = path.join(home, '.claude');
  const opts = { cursorHome: path.join(home, '.cursor'), codexHome: path.join(home, '.codex'), agyHome: path.join(home, '.gemini') };
  try { fn(() => h.makeCtx(claude, opts), claude, opts); } finally { h.rm(home); }
}

test('backups keep same-named files apart and restore never crosses tools', () => sandbox((ctxFor, claude, opts) => {
  const ctx = ctxFor();
  h.write(ctx.paths.settings, '{"mine":"claude"}\n');
  h.write(ctx.agyPaths.cliSettings, '{"mine":"antigravity"}\n');
  ctx.backup(ctx.agyPaths.cliSettings);
  ctx.backup(ctx.paths.settings);
  const [stamp] = fs.readdirSync(ctx.paths.backups);
  const dir = path.join(ctx.paths.backups, stamp);
  assert.equal(h.readJson(path.join(dir, 'settings.json')).mine, 'antigravity');
  assert.equal(h.readJson(path.join(dir, 'settings-2.json')).mine, 'claude');
  h.write(ctx.paths.settings, '{"mine":"changed"}\n');
  const r = h.cli(['restore', stamp, '--claude-home', claude, '--agy-home', opts.agyHome, '--yes']);
  assert.equal(r.code, 0, r.out + r.err);
  assert.equal(h.readJson(ctx.paths.settings).mine, 'claude');
  assert.equal(h.readJson(ctx.agyPaths.cliSettings).mine, 'antigravity');
}));

test('a backup written before sources were recorded still restores by name', () => sandbox((ctxFor, claude) => {
  const ctx = ctxFor();
  h.write(path.join(ctx.paths.backups, '2026-01-01T00-00-00-000Z', 'settings.json'), '{"mine":"old"}\n');
  h.write(ctx.paths.settings, '{"mine":"new"}\n');
  const r = h.cli(['restore', '2026-01-01T00-00-00-000Z', '--claude-home', claude, '--yes']);
  assert.equal(r.code, 0, r.out + r.err);
  assert.equal(h.readJson(ctx.paths.settings).mine, 'old');
}));

test('context7 keeps other servers in a BOM file and refuses to overwrite an unparseable one', () => sandbox(ctxFor => {
  const file = ctxFor().cursorPaths.mcp;
  h.write(file, '\uFEFF{"mcpServers":{"keep":{"command":"x"}}}');
  plugins.install(ctxFor(), 'context7', {}, () => {});
  assert.deepEqual(Object.keys(h.readJson(file).mcpServers).sort(), ['context7', 'keep']);
  const broken = '{"mcpServers":{"keep":{"command":"x"}},}';
  h.write(file, broken);
  assert.throws(() => plugins.install(ctxFor(), 'context7', {}, () => {}), /will not overwrite/);
  assert.equal(fs.readFileSync(file, 'utf8'), broken);
}));

test('mcp on and off leave an unparseable config and park file untouched', () => sandbox(ctxFor => {
  const file = ctxFor().paths.userJson;
  h.write(file, '{"mcpServers":{"pw":{"command":"p"}},"projects":{"a":1}}');
  assert.equal(mcp.setState(ctxFor(), 'claude', 'pw', false), 'parked');
  const broken = '{"projects":{"a":1},}';
  h.write(file, broken);
  assert.throws(() => mcp.setState(ctxFor(), 'claude', 'pw', true), /will not overwrite/);
  assert.equal(fs.readFileSync(file, 'utf8'), broken);
}));

test('a write that fails part way leaves the MCP config and the todo list whole', () => sandbox(ctxFor => {
  const todo = require('../lib/todo');
  const config = ctxFor().paths.userJson;
  h.write(config, '{"mcpServers":{"pw":{"command":"p"}},"projects":{"a":1}}');
  todo.mark(ctxFor(), 'first', true);
  const done = todo.doneFile(ctxFor());
  const real = fs.writeFileSync;
  for (const [file, op] of [[config, () => mcp.setState(ctxFor(), 'claude', 'pw', false)], [done, () => todo.mark(ctxFor(), 'second', true)]]) {
    const before = fs.readFileSync(file, 'utf8');
    fs.writeFileSync = (f, data, o) => {
      if (!String(f).startsWith(file)) return real(f, data, o);
      real(f, String(data).slice(0, 10), o);
      throw Object.assign(new Error('disk full'), { code: 'ENOSPC' });
    };
    try { assert.throws(op, /disk full/); } finally { fs.writeFileSync = real; }
    assert.equal(fs.readFileSync(file, 'utf8'), before);
  }
}));

test('a backup copied with its home folder to another location still restores', () => sandbox((ctxFor, claude) => {
  const ctx = ctxFor();
  h.write(ctx.paths.settings, '{"mine":"claude"}\n');
  ctx.backup(ctx.paths.settings);
  const [stamp] = fs.readdirSync(ctx.paths.backups);
  const moved = h.tmpHome();
  try {
    const copy = path.join(moved, '.claude');
    fs.cpSync(claude, copy, { recursive: true });
    h.write(path.join(copy, 'settings.json'), '{"mine":"changed"}\n');
    const r = h.cli(['restore', stamp, '--claude-home', copy, '--yes']);
    assert.equal(r.code, 0, r.out + r.err);
    assert.equal(h.readJson(path.join(copy, 'settings.json')).mine, 'claude');
  } finally { h.rm(moved); }
}));
