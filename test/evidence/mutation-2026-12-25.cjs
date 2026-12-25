// Bounded seeded mutation run: node mutate.js <clone> <seed> <perModule>
const fs=require('fs'),path=require('path'),cp=require('child_process');
const [root,seed='1',per='20']=process.argv.slice(2);
const plan={'toml-lite':['v3','v42','validate','command-matrix'],'todo':['todo','todo-cache','data-safety','daily','p0','v53','v501'],'project-registry':['project-registry','cli-prepare','launch-gate']};
const ops=[[/===/g,'!=='],[/!==/g,'==='],[/&&/g,'||'],[/\|\|/g,'&&'],[/ < /g,' <= '],[/ > /g,' >= '],[/\btrue\b/g,'false'],[/\bfalse\b/g,'true'],[/ \+ 1\b/g,' - 1'],[/!(?=[a-zA-Z(])/g,'']];
let state=Number(seed);const rand=()=>(state=(state*1103515245+12345)%2147483648)/2147483648;
const run=files=>cp.spawnSync(process.execPath,['--test','--test-timeout=60000',...files.map(n=>path.join(root,'test',n+'.test.js'))],{cwd:root,stdio:'ignore',timeout:240000}).status;
for(const [mod,tests] of Object.entries(plan)){
 const file=path.join(root,'lib',mod+'.js'),source=fs.readFileSync(file,'utf8');
 const sites=[];ops.forEach(([re,to])=>{for(const m of source.matchAll(re)){const start=source.lastIndexOf('\n',m.index)+1;if(!/^\s*\/\//.test(source.slice(start,m.index)+'x'))sites.push({at:m.index,from:m[0],to});}});
 for(let i=sites.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[sites[i],sites[j]]=[sites[j],sites[i]];}
 const base=run(tests);console.log(`## ${mod}: ${sites.length} sites, sample ${Math.min(sites.length,+per)}, baseline exit ${base}`);
 let killed=0,total=0;
 try{for(const s of sites.slice(0,+per)){
  fs.writeFileSync(file,source.slice(0,s.at)+s.to+source.slice(s.at+s.from.length));total++;
  if(run(tests)!==0)killed++;else{const line=source.slice(0,s.at).split('\n').length;console.log(`survived ${mod}.js:${line} '${s.from}'->'${s.to}' | ${source.split('\n')[line-1].trim().slice(0,150)}`);}
 }}finally{fs.writeFileSync(file,source);}
 console.log(`${mod}: killed ${killed}/${total}`);
}
