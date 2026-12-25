'use strict';
// Regression tests: user configuration and its backups must survive shared file names and files askai cannot parse.
const test = require('node:test');
const assert = require('node:assert/strict');
const h = require('./helpers');
const plugins = require('../lib/plugins');
const mcp = require('../lib/mcp');
const cp = require('child_process');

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

// Stops the write to `target` (or its temp sibling) half way inside a child process, then kills that process, runs it
// out of heap (capped at 32 MB) or fails the write as a full disk would. HOME and the other config roots point at the throwaway folder.
function faultedWrite(home, target, code, mode) {
  const script = `
    const fs = require('fs'); const real = fs.writeFileSync;
    fs.writeFileSync = (f, d, o) => {
      if (!String(f).startsWith(${JSON.stringify(target)})) return real(f, d, o);
      real(f, String(d).slice(0, Math.floor(String(d).length / 2)), o);
      process.stderr.write('FAULT');
      if (${JSON.stringify(mode)} === 'kill') process.kill(process.pid, 'SIGKILL');
      if (${JSON.stringify(mode)} === 'oom') for (const hog = []; ;) hog.push(new Array(1e5).fill(1.5));
      throw Object.assign(new Error('disk full'), { code: 'ENOSPC' });
    };
    ${code}`;
  const env = { ...process.env, HOME: home, USERPROFILE: home, APPDATA: home, LOCALAPPDATA: home, CODEX_HOME: path.join(home, '.codex') };
  return cp.spawnSync(process.execPath, ['--max-old-space-size=32', '-e', script], { cwd: path.join(__dirname, '..'), env, encoding: 'utf8' });
}

const q = JSON.stringify;
const profileText = '# my own profile\nexport KEEP_ME=1\nalias ll="ls -l"\n';
const loaded = `${profileText}# askai-project-shell:begin\nold loader\n# askai-project-shell:end\n`;
const notes = '# My notes\n\nNever lose these hand-written lines.\n';
const faultCases = {
  'shell profile on install': d => ({ target: path.join(d, '.bashrc'), seed: profileText,
    code: `require('./lib/project-shell').install(${q(path.join(d, 'data'))}, ${q(path.join(d, '.bashrc'))}, 'bash');` }),
  'shell profile records': d => ({ target: path.join(d, 'data', 'shell-profiles.json'), seed: `${q([path.join(d, '.zshrc')])}\n`,
    code: `require('./lib/project-shell').install(${q(path.join(d, 'data'))}, ${q(path.join(d, '.bashrc'))}, 'bash');` }),
  'shell profile on uninstall': d => ({ target: path.join(d, '.bashrc'), seed: loaded,
    also: [[path.join(d, 'data', 'shell-profiles.json'), q([path.join(d, '.bashrc')])]],
    code: `require('./lib/project-shell').uninstall(${q(path.join(d, 'data'))});` }),
  'session ledger compaction': d => ({ target: path.join(d, '.ai-work', 'session.jsonl'), seed: '{"event":"one","note":"first"}\n{"event":"two","note":"second"}\n',
    code: `require('./lib/session').compactLedger(${q(d)});` }),
  'model preferences': d => ({ target: path.join(d, '.claude', 'askai', 'models.json'), seed: '{"codex":{"build":{"model":"mine"}}}\n',
    code: `const h = require('./test/helpers'); require('./lib/models').set(h.makeCtx(${q(path.join(d, '.claude'))}), 'claude.build', 'sonnet');` }),
  'build selection': d => ({ target: path.join(d, '.ai-work', 'build-selection.json'), seed: '{"name":"my-earlier-choice"}\n',
    also: [[path.join(d, 'platformio.ini'), '[env:uno]\n']],
    code: `require('./lib/project-build').select(${q(d)}, 'uno');` }),
  'project profile': d => ({ target: path.join(d, '.ai-work', 'profile.json'), seed: null,
    code: `require('./lib/status').rememberProjectProfile(${q(d)}, 'lean');` }),
  'instruction file on init': d => ({ target: path.join(d, 'AGENTS.md'), seed: notes,
    code: `require('./lib/project').init(${q(d)}, {}, null, () => {});` }),
  'project map': d => ({ target: path.join(d, 'docs', 'ai', 'PROJECT_MAP.md'), seed: notes,
    code: `require('./lib/project').map(${q(d)}, {}, () => {});` }),
  'git exclude on hide-local undo': d => ({ target: path.join(d, '.git', 'info', 'exclude'), seed: 'my-secret-folder/\n# askai hide-local\nAGENTS.md\n',
    init: () => cp.execFileSync('git', ['init', '-q', d]),
    code: `require('./lib/daily').hideLocal(${q(d)}, { undo: true });` }),
  'handoff rewrite': d => ({ target: path.join(d, '.ai-work', 'HANDOFF.md'), seed: notes,
    code: `require('./lib/daily').writeHandoff(${q(d)}, { sentence: 'next thing' });` }),
  'cursor graphify rule': d => ({ target: path.join(d, '.cursor', 'rules', 'graphify.mdc'), seed: '---\nalwaysApply: true\n---\nmy rule text\n',
    code: `require('./lib/cursor').scopeGraphifyRule(${q(path.join(d, '.cursor', 'rules', 'graphify.mdc'))}, false);` }),
};

for (const [name, make] of Object.entries(faultCases)) {
  test(`a killed or failed write leaves the ${name} whole`, () => {
    for (const mode of ['kill', 'oom', 'enospc']) {
      const d = h.tmpHome();
      try {
        const c = make(d);
        if (c.init) c.init();
        if (c.seed !== null) h.write(c.target, c.seed);
        for (const [f, text] of c.also || []) h.write(f, text);
        const r = faultedWrite(d, c.target, c.code, mode);
        assert.match(r.stderr, /FAULT/, `${mode}: the write was never reached\n${r.stderr}`);
        const after = fs.existsSync(c.target) ? fs.readFileSync(c.target, 'utf8') : null;
        assert.equal(after, c.seed, `${mode}: ${name} was damaged`);
      } finally { h.rm(d); }
    }
  });
}

test('an atomic rewrite keeps a symlinked file a link and keeps its permissions', t => {
  const d = h.tmpHome();
  try {
    const real = path.join(d, 'dotfiles', 'bashrc');
    const link = path.join(d, '.bashrc');
    h.write(real, profileText);
    fs.chmodSync(real, 0o600);
    try { fs.symlinkSync(real, link, 'file'); } catch (e) { if (e.code === 'EPERM') return t.skip('symlinks need Developer Mode here'); throw e; }
    require('../lib/project-shell').install(path.join(d, 'data'), link, 'bash');
    assert.equal(fs.lstatSync(link).isSymbolicLink(), true);
    assert.match(fs.readFileSync(real, 'utf8'), /KEEP_ME=1[\s\S]*askai-project-shell:begin/);
    if (!h.WIN) assert.equal(fs.statSync(real).mode & 0o777, 0o600);
  } finally { h.rm(d); }
});

test('an event recorded after a torn ledger append is still readable', () => {
  const d = h.tmpHome();
  try {
    const session = require('../lib/session');
    const ledger = path.join(d, session.DIR, 'session.jsonl');
    h.write(ledger, '{"ts":"1","event":"kept"}\n{"ts":"2","ev');
    session.run('pause', { repo: d, _: [] }, () => {});
    const events = session.tailEvents(d, 5);
    assert.match(events, /kept/);
    assert.match(events, /PAUSE/);
    assert.match(fs.readFileSync(ledger, 'utf8'), /\{"ts":"2","ev\n/, 'the torn line is kept as evidence');
  } finally { h.rm(d); }
});

test('an interrupted write leaves the last good file in place', () => {
  const cfg = require('../lib/claude-config');
  const fs = require('fs'), path = require('path'), os = require('os');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'askai-atomic-'));
  const file = path.join(dir, 'settings.json'), rename = fs.renameSync;
  try {
    cfg.writeAtomic(file, 'old');
    fs.renameSync = () => { throw new Error('interrupted'); };
    assert.throws(() => cfg.writeAtomic(file, 'new'), /interrupted/);
    assert.equal(fs.readFileSync(file, 'utf8'), 'old');
  } finally { fs.renameSync = rename; fs.rmSync(dir, { recursive: true, force: true }); }
});
