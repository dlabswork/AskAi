#!/usr/bin/env node
'use strict';
// One entry point for every test run: node scripts/ci-test.js [full|release|changed [base]|smoke]
// Full TAP goes to tap.txt; failures and totals are printed so Actions logs show them on every OS.
// test/suite.json pins the expected test files and test count, so a lost or unlisted test fails the run.
const fs=require('fs'),path=require('path'),cp=require('child_process');
const root=path.join(__dirname,'..'),file=path.join(root,'tap.txt'),dir=path.join(root,'test');
const suite=JSON.parse(fs.readFileSync(path.join(dir,'suite.json'),'utf8'));
const mode=process.argv[2]||'full';
const present=fs.readdirSync(dir).filter(n=>n.endsWith('.test.js')).sort();
const stop=message=>{console.error(message);process.exit(1);};
if(!['full','release','changed','smoke'].includes(mode))stop(`unknown mode: ${mode} (full, release, changed, smoke)`);
const missing=suite.files.filter(n=>!present.includes(n)),unlisted=present.filter(n=>!suite.files.includes(n));
if(missing.length||unlisted.length)stop(`test/suite.json does not match test/: missing [${missing}] unlisted [${unlisted}]`);

// Changed mode runs the changed test files plus every test that names a changed lib module.
// Anything it cannot map (askai.js, docs, scripts) runs the whole suite.
function changed(base){
 const git=args=>{const r=cp.spawnSync('git',args,{cwd:root,encoding:'utf8'});if(r.status!==0)stop(`git ${args.join(' ')} failed: ${r.stderr}`);return r.stdout.split(/\r?\n/).filter(Boolean);};
 const paths=[...git(['diff','--name-only',base]),...git(['ls-files','--others','--exclude-standard'])];
 const picked=new Set();
 for(const name of paths){
  const own=/^test\/([^/]+\.test\.js)$/.exec(name),mod=/^lib\/([\w-]+)\.js$/.exec(name);
  const hits=own?[own[1]].filter(n=>present.includes(n)):mod?present.filter(n=>new RegExp(`lib/${mod[1]}(\\.js)?['"]`).test(fs.readFileSync(path.join(dir,n),'utf8'))):[];
  if(!hits.length){console.log(`> ${name} maps to no single test file: running the full suite`);return present;}
  hits.forEach(n=>picked.add(n));
 }
 return [...picked].sort();
}

const files=mode==='smoke'?suite.smoke:mode==='changed'?changed(process.argv[3]||'HEAD'):present;
if(!files.length){console.log('no changed files: nothing to run');process.exit(0);}
const whole=files.length===present.length;
const args=['--test',`--test-timeout=${suite.testTimeoutMs}`,'--test-reporter','tap',...files.map(n=>path.join(dir,n))];
const log=fs.openSync(file,'w');
let result;try{result=cp.spawnSync(process.execPath,args,{cwd:root,stdio:['ignore',log,log],timeout:suite.suiteTimeoutMs});}finally{fs.closeSync(log);}
const lines=fs.readFileSync(file,'utf8').split(/\r?\n/);let failure=false,budget=300,count=null;
for(const line of lines){if(/^\s*not ok\b/.test(line))failure=true;if((failure||/^# (tests|pass|fail|skipped|duration_ms)\b/.test(line))&&budget-->0)console.log(line);if(failure&&/^\s*\.\.\.\s*$/.test(line))failure=false;const total=/^# tests (\d+)/.exec(line);if(total)count=Number(total[1]);}
let status=result.status ?? 1;
if(result.error){console.error(result.error.message);for(const line of lines.slice(-20))console.log(line);status=status||1;}
console.log(`> node --test (${mode}, ${files.length} of ${present.length} files) exit ${status}`);
if(whole&&count!==suite.tests){console.error(`expected ${suite.tests} tests, ran ${count}: update test/suite.json if the change is intended`);status=status||1;}
if(mode==='release')for(const check of [['scripts/gen-docs.js','--check'],['scripts/sums.js','--check']]){
 const code=cp.spawnSync(process.execPath,check,{cwd:root,stdio:'inherit',timeout:suite.suiteTimeoutMs}).status ?? 1;
 console.log(`> node ${check.join(' ')} exit ${code}`);status=status||code;
}
process.exitCode=status;
