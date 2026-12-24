'use strict';
// Producing script for dlw-agent-2026-12-24.md. Run from the project root: node test/evidence/dlw-agent-2026-12-24-checks.cjs <section>
// Sections: upgrade | faults | fuzz | bench | map. Every run uses throwaway homes under the OS temp dir.
const fs = require('fs'); const os = require('os'); const path = require('path'); const cp = require('child_process'); const crypto = require('crypto');
const ROOT = path.join(__dirname, '..', '..');
const h = require(path.join(ROOT, 'test', 'helpers'));
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex').slice(0, 12);
let failed = 0;
const check = (name, ok, extra = '') => { if (!ok) failed++; console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ` | ${extra}` : ''}`); };
const all = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? all(path.join(dir, e.name)) : [path.join(dir, e.name)]);
const snapshot = dir => new Map(all(dir).map(f => [path.relative(dir, f), sha(f)]));
function release(tag) {
  const dir = h.tmpHome();
  cp.execFileSync('git', ['-C', ROOT, 'archive', '--format=tar', `--output=${path.join(dir, 'r.tar')}`, tag]);
  cp.execFileSync('tar', ['-xf', 'r.tar'], { cwd: dir });
  return dir;
}
const hosts = home => ({ cursorHome: path.join(home, '.cursor'), codexHome: path.join(home, '.codex'), agyHome: path.join(home, '.gemini') });
// ctx built by a given code tree, sandboxed to home.
const ctxOf = (tree, home) => require(path.join(tree, 'askai.js')).buildCtx({ claudeHome: path.join(home, '.claude'), yes: true, ...hosts(home) }, true);

const sections = {
  upgrade() {
    for (const tag of ['v1.2.1', 'v1.3.0']) {
      const old = release(tag); const home = h.tmpHome();
      const L = (tree, m) => require(path.join(tree, 'lib', m));
      const oc = ctxOf(old, home); const claude = path.join(home, '.claude');
      const proj = path.join(home, 'परियोजना-ગુજરાતી'); fs.mkdirSync(proj, { recursive: true });
      const userText = '{"note":"नमस्ते કેમ છો मराठी","mcpServers":{"pw":{"command":"p"}}}';
      h.write(oc.paths.userJson, userText); h.write(oc.paths.settings, '{"mine":"नमस्ते"}\n'); h.write(oc.paths.claudeMd, 'मेरे नियम\n');
      const has = m => fs.existsSync(path.join(old, 'lib', m));
      if (has('project-registry.js')) L(old, 'project-registry').register(path.join(home, '.askai'), 'demo', proj);
      if (has('todo.js')) L(old, 'todo').mark(oc, 'synthetic-item', true);
      oc.backup(oc.paths.settings); oc.backup(oc.paths.claudeMd);
      const parked = has('mcp.js'); if (parked) L(old, 'mcp').setState(oc, 'claude', 'pw', false);
      const before = snapshot(home);
      const nc = ctxOf(ROOT, home);
      for (const a of [['version'], ['todo'], ['restore']]) { const r = h.cli([...a, '--claude-home', claude], { cwd: proj }); check(`${tag} new "${a[0]}" exit 0`, r.code === 0, r.code === 0 ? '' : (r.err || r.out).slice(0, 200)); }
      const after = snapshot(home);
      const lost = [...before].filter(([f, s]) => after.get(f) !== s).map(([f]) => f);
      check(`${tag} upgrade: ${before.size} saved files unchanged after new read commands`, lost.length === 0, lost.join(', '));
      if (has('project-registry.js')) check(`${tag} registry read by new`, L(ROOT, 'project-registry').read(path.join(home, '.askai')).projects.demo === fs.realpathSync.native(proj));
      if (has('todo.js')) check(`${tag} todo done list kept`, JSON.parse(fs.readFileSync(L(ROOT, 'todo').doneFile(nc), 'utf8')).done.includes('synthetic-item'));
      if (parked) { check(`${tag} parked server restored by new`, L(ROOT, 'mcp').setState(nc, 'claude', 'pw', true) === 'restored' && h.readJson(nc.paths.userJson).mcpServers.pw.command === 'p'); }
      const stamp = fs.readdirSync(nc.paths.backups).sort()[0];
      h.write(nc.paths.settings, '{"mine":"changed"}\n'); h.write(nc.paths.claudeMd, 'changed\n');
      const r = h.cli(['restore', stamp, '--claude-home', claude, '--yes']);
      check(`${tag} old-format backup restores in new`, r.code === 0 && h.readJson(nc.paths.settings).mine === 'नमस्ते' && fs.readFileSync(nc.paths.claudeMd, 'utf8') === 'मेरे नियम\n', r.err.slice(0, 200));
      // Rollback: data written by the new code, read by the old release.
      const home2 = h.tmpHome(); const n2 = ctxOf(ROOT, home2);
      h.write(n2.paths.settings, '{"mine":"new"}\n'); n2.backup(n2.paths.settings);
      h.write(n2.paths.settings, '{"mine":"changed"}\n');
      const stamp2 = fs.readdirSync(n2.paths.backups)[0];
      const back = h.cli(['restore', stamp2, '--claude-home', path.join(home2, '.claude'), '--yes'], { script: path.join(old, 'askai.js') });
      check(`${tag} rollback: old release restores a new-format backup`, back.code === 0 && h.readJson(n2.paths.settings).mine === 'new', back.err.slice(0, 200));
      [old, home, home2].forEach(h.rm);
    }
  },
  faults() {
    const lib = m => require(path.join(ROOT, 'lib', m));
    const real = { w: fs.writeFileSync, r: fs.renameSync };
    // Write half the target (or its temp file), then fail as a full disk would. Other writes (backups) go through.
    const full = file => { fs.writeFileSync = (f, data, o) => { if (!(String(f) === file || String(f).startsWith(`${file}.askai-tmp`) || /\.projects-[^\\/]*\.tmp$/.test(f))) return real.w(f, data, o); real.w(f, String(data).slice(0, Math.floor(String(data).length / 2)), o); throw Object.assign(new Error('ENOSPC (injected)'), { code: 'ENOSPC' }); }; };
    const heal = () => { fs.writeFileSync = real.w; fs.renameSync = real.r; };
    const run = (name, file, op) => {
      const before = sha(file); let threw = '';
      full(file); try { op(); } catch (e) { threw = e.code || e.message; } finally { heal(); }
      check(`disk full keeps ${name}`, sha(file) === before, `threw=${threw}`);
    };
    const home = h.tmpHome(); const ctx = ctxOf(ROOT, home);
    h.write(ctx.paths.settings, '{"a":1,"b":"keep this value"}\n');
    run('settings.json (writeJson)', ctx.paths.settings, () => lib('claude-config').writeJson(ctx.paths.settings, { z: 'x'.repeat(200) }));
    const reg = path.join(home, '.askai'); const p = path.join(home, 'p'); fs.mkdirSync(p);
    lib('project-registry').register(reg, 'one', p);
    run('project registry', path.join(reg, 'projects.json'), () => lib('project-registry').register(reg, 'two', home));
    h.write(ctx.paths.userJson, '{"mcpServers":{"pw":{"command":"p"}},"projects":{"a":"keep this value"}}');
    run('.claude.json (mcp off)', ctx.paths.userJson, () => lib('mcp').setState(ctxOf(ROOT, home), 'claude', 'pw', false));
    lib('todo').mark(ctx, 'first', true);
    run('todo done list', lib('todo').doneFile(ctx), () => lib('todo').mark(ctxOf(ROOT, home), 'second', true));
    // Rename failure (locked target / permission revoked).
    const before = sha(ctx.paths.settings); fs.renameSync = () => { throw Object.assign(new Error('EACCES (injected)'), { code: 'EACCES' }); };
    try { lib('claude-config').writeJson(ctx.paths.settings, { z: 1 }); } catch (_) { /* expected */ } finally { heal(); }
    check('denied rename keeps settings.json', sha(ctx.paths.settings) === before);
    for (const [label, text] of [['truncated', '{"version":1,"proj'], ['newer version', '{"version":9,"projects":{}}'], ['relative path', '{"version":1,"projects":{"x":"../y"}}']]) {
      h.write(path.join(reg, 'projects.json'), text); let threw = false;
      try { lib('project-registry').register(reg, 'three', home); } catch (_) { threw = true; }
      check(`${label} registry is refused and left as is`, threw && fs.readFileSync(path.join(reg, 'projects.json'), 'utf8') === text);
    }
    h.rm(home);
    // Concurrent writers.
    const home2 = h.tmpHome(); const reg2 = path.join(home2, '.askai');
    const src = `const r=require(${JSON.stringify(path.join(ROOT, 'lib', 'project-registry'))});r.register(process.argv[1],process.argv[2],process.argv[3])`;
    const dirs = Array.from({ length: 8 }, (_, i) => { const d = path.join(home2, `d${i}`); fs.mkdirSync(d); return d; });
    Promise.all(dirs.map((d, i) => new Promise(res => cp.spawn(process.execPath, ['-e', src, reg2, `n${i}`, d]).on('exit', res)))).then(codes => {
      const n = Object.keys(lib('project-registry').read(reg2).projects).length;
      check('8 concurrent registrations all kept', n === 8 && codes.every(c => c === 0), `kept=${n}`);
      h.rm(home2); console.log(`failed=${failed}`); process.exitCode = failed ? 1 : 0;
    });
  },
  fuzz() {
    const seed = Number(process.argv[3] || 20261224); let s = seed >>> 0;
    const rnd = n => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return Math.floor((s / 4294967296) * n); };
    const cmds = ['help', 'version', 'todo', 'profiles', 'howto', 'tips', 'status', 'plugins', 'mcp', 'restore', 'nosuchcommand', 'help'];
    const words = ['', 'list', 'info', 'all', '--json', '--bogus', '--days', '-1', 'abc', '0', 'नमस्ते', '../..', 'x'.repeat(2000), '"; echo x', '%PATH%', '$(id)', '__proto__', 'constructor', 'toString', '--all', '--quiet'];
    const home = h.tmpHome(); const env = { HOME: home, USERPROFILE: home, APPDATA: path.join(home, 'ad'), LOCALAPPDATA: path.join(home, 'lad'), CODEX_HOME: path.join(home, '.codex') };
    let bad = 0; const codes = {};
    for (let i = 0; i < 60; i++) {
      const args = [cmds[rnd(cmds.length)], ...Array.from({ length: rnd(3) }, () => words[rnd(words.length)])];
      const r = cp.spawnSync(process.execPath, [h.ASKAI, ...args, '--claude-home', path.join(home, '.claude'), '--dry-run'], { encoding: 'utf8', env: { ...process.env, ...env }, input: '', cwd: home, timeout: 60000 });
      codes[r.status] = (codes[r.status] || 0) + 1;
      if (![0, 1, 2].includes(r.status) || /\n\s+at .+:\d+:\d+/.test(r.stdout + r.stderr)) { bad++; console.log(`case ${i} exit=${r.status} args=${JSON.stringify(args).slice(0, 160)} :: ${(r.stderr || r.stdout).slice(0, 300)}`); }
    }
    check(`seed ${seed}: 60 cases, no crash, stack trace or timeout`, bad === 0, `bad=${bad} exits=${JSON.stringify(codes)}`);
    h.rm(home);
  },
  bench() {
    const home = h.tmpHome(); const budgets = JSON.parse(fs.readFileSync(path.join(ROOT, 'test', 'budgets.json'), 'utf8'));
    console.log(`node ${process.version} ${os.platform()} ${os.arch()} cpus=${os.cpus().length} ${os.cpus()[0].model.trim()} freeGB=${(os.freemem() / 2 ** 30).toFixed(1)}`);
    for (const cmd of ['version', 'help']) {
      const t = []; for (let i = 0; i < 21; i++) { const a = process.hrtime.bigint(); h.cli([cmd, '--claude-home', path.join(home, '.claude')]); t.push(Number(process.hrtime.bigint() - a) / 1e6); }
      const [first, ...warm] = t; warm.sort((x, y) => x - y); const q = p => warm[Math.ceil(p * warm.length) - 1].toFixed(0);
      console.log(`${cmd}: first=${first.toFixed(0)}ms warm n=20 p50=${q(0.5)} p95=${q(0.95)} min=${q(0.05)} max=${warm[19].toFixed(0)} budget=${budgets[cmd] ?? 'none'}`);
    }
    cp.spawnSync(process.execPath, ['--cpu-prof', `--cpu-prof-dir=${path.join(home, 'prof')}`, h.ASKAI, 'help', '--claude-home', path.join(home, '.claude')], { encoding: 'utf8' });
    const prof = JSON.parse(fs.readFileSync(all(path.join(home, 'prof'))[0], 'utf8'));
    const self = new Map(); prof.samples.forEach((id, i) => self.set(id, (self.get(id) || 0) + (prof.timeDeltas[i] || 0)));
    const top = prof.nodes.map(n => [self.get(n.id) || 0, `${n.callFrame.functionName || '(anon)'} ${n.callFrame.url.split('/').pop()}`]).sort((a, b) => b[0] - a[0]).slice(0, 6);
    console.log(`cpu profile "help" (profiling on): total=${((prof.endTime - prof.startTime) / 1000).toFixed(0)}ms; top self: ${top.map(([u, n]) => `${n}=${(u / 1000).toFixed(0)}ms`).join('; ')}`);
    h.rm(home);
  },
  map() {
    const files = ['askai.js', ...fs.readdirSync(path.join(ROOT, 'lib')).map(f => `lib/${f}`)];
    const deps = new Map(files.map(f => [f, [...fs.readFileSync(path.join(ROOT, f), 'utf8').matchAll(/require\(['"](\.{1,2}\/[^'"]+)['"]\)/g)].map(m => path.posix.join(path.posix.dirname(f), m[1]).replace(/(\.js)?$/, '.js'))]));
    const changed = cp.execFileSync('git', ['-C', ROOT, 'diff', '--name-only', 'b58cfc4', '--', 'askai.js', 'lib'], { encoding: 'utf8' }).split('\n').filter(Boolean);
    const tests = fs.readdirSync(path.join(ROOT, 'test')).filter(f => f.endsWith('.test.js'));
    for (const c of changed) {
      const users = files.filter(f => deps.get(f).includes(c));
      const base = path.basename(c, '.js');
      const covering = tests.filter(t => new RegExp(`lib/${base}['"]|/${base}['"]`).test(fs.readFileSync(path.join(ROOT, 'test', t), 'utf8')) || (c === 'askai.js' && /helpers/.test(fs.readFileSync(path.join(ROOT, 'test', t), 'utf8'))));
      console.log(`${c}\n  consumers(${users.length}): ${users.join(' ')}\n  covering tests(${covering.length}): ${covering.join(' ')}`);
    }
    console.log(`modules=${files.length} edges=${[...deps.values()].reduce((n, d) => n + d.length, 0)}`);
  }
};
// A bare `node --test` also executes files under test/, so no section means do nothing.
if (sections[process.argv[2]]) sections[process.argv[2]]();
if (process.argv[2] !== 'faults') { console.log(`failed=${failed}`); process.exitCode = failed ? 1 : 0; }
