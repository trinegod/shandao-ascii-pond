import {build} from 'esbuild';
import {mkdir,copyFile} from 'node:fs/promises';
await mkdir('dist/assets',{recursive:true});
await build({entryPoints:['app.js'],outfile:'dist/app.js',bundle:true,minify:true,format:'esm',target:['safari16','chrome110'],legalComments:'inline'});
for(const file of ['index.html','style.css'])await copyFile(file,`dist/${file}`);
await copyFile('assets/Three-MIT.txt','dist/assets/Three-MIT.txt');
console.log('Built independent Glass Knot study.');
