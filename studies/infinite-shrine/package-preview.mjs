import {readFile,writeFile,mkdir,cp} from 'node:fs/promises';import {build} from 'esbuild';import {fileURLToPath} from 'node:url';
const root=new URL('.',import.meta.url),out=process.env.STUDY_OUTPUT||'preview';
const {outputFiles}=await build({entryPoints:[fileURLToPath(new URL('scene.js',root))],bundle:true,write:false,minify:true,format:'iife',target:['safari16','chrome110'],legalComments:'inline'});
let html=await readFile(new URL('index.html',root),'utf8'),css=await readFile(new URL('style.css',root),'utf8');
html=html.replace('<link rel="stylesheet" href="./style.css">',()=>`<style>${css}</style>`).replace('<script type="module" src="./scene.js"></script>',()=>`<script>${outputFiles[0].text.replaceAll('</script','<\\/script')}</script>`);
for(const name of ['Three-MIT.txt','NotoSansSC-OFL.txt']){const license=await readFile(new URL('assets/'+name,root),'utf8');html=html.replace('</body>',()=>`<!-- ${name}\n${license.replaceAll('-->','-- >')} -->\n</body>`);}
await mkdir(new URL(out+'/',root),{recursive:true});await writeFile(new URL(out+'/index.html',root),html);await cp(new URL('assets/',root),new URL(out+'/assets/',root),{recursive:true});await cp(new URL('credits.html',root),new URL(out+'/credits.html',root));console.log(`${out}/index.html: ${Buffer.byteLength(html)} bytes`);
