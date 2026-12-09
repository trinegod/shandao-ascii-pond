import {build} from 'esbuild';import {mkdir,copyFile,rm,cp} from 'node:fs/promises';
await mkdir('dist/assets',{recursive:true});
await build({entryPoints:['app.js'],outfile:'dist/app.js',bundle:true,minify:true,format:'esm',target:['safari16','chrome110'],legalComments:'inline'});
for(const f of ['index.html','style.css'])await copyFile(f,`dist/${f}`);
for(const f of ['stone-head.png','shandao-stone-approved.jpg','shandao-stone-before.jpg','Three-MIT.txt'])await copyFile(`assets/${f}`,`dist/assets/${f}`);
console.log('Built Glass Buddha velocity study.');

for(const name of ['shandao-stone-intact.png','shandao-stone-mark.png','shandao-stone-rough-intact.png'])await rm('dist/assets/'+name,{force:true});

await cp('checkpoints/v6','dist/v6',{recursive:true});
