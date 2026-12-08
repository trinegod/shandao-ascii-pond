import {build} from 'esbuild';import {mkdir,copyFile,rm} from 'node:fs/promises';
await mkdir('dist/assets',{recursive:true});
await build({entryPoints:['app.js'],outfile:'dist/app.js',bundle:true,minify:true,format:'esm',target:['safari16','chrome110'],legalComments:'inline'});
for(const f of ['index.html','style.css'])await copyFile(f,`dist/${f}`);
for(const f of ['stone-head.png','shandao-stone-intact.png','Three-MIT.txt'])await copyFile(`assets/${f}`,`dist/assets/${f}`);
console.log('Built Glass Buddha velocity study.');

await rm('dist/assets/shandao-stone-mark.png',{force:true});
