import {readFile,writeFile,mkdir} from 'node:fs/promises';import {build} from 'esbuild';import {fileURLToPath} from 'node:url';
const root=new URL('.',import.meta.url),out=process.env.STUDY_OUTPUT||'preview';
const {outputFiles}=await build({entryPoints:[fileURLToPath(new URL('scene.js',root))],bundle:true,write:false,minify:true,format:'iife',target:['safari16','chrome110'],legalComments:'inline',tsconfigRaw:{compilerOptions:{alwaysStrict:false}}});
let html=await readFile(new URL('index.html',root),'utf8');const css=await readFile(new URL('style.css',root),'utf8');
html=html.replace('<link rel="stylesheet" href="./style.css">',()=>`<style>${css}</style>`).replace('<script type="module" src="./scene.js"></script>',()=>`<script>${outputFiles[0].text.replaceAll('</script','<\\/script')}</script>`);
const notices=(await readFile(new URL('assets/Three-MIT.txt',root),'utf8'))+'\n\n'+await readFile(new URL('assets/NotoSansSC-OFL.txt',root),'utf8');html=html.replace('</body>',()=>`<!-- License notices\n${notices.replaceAll('-->','-- >')}\n--></body>`);
await mkdir(new URL(out+'/',root),{recursive:true});await writeFile(new URL(out+'/index.html',root),html);console.log(`${out}/index.html: ${Buffer.byteLength(html)} bytes`);

await writeFile(new URL(out+'/color-study.html',root),await readFile(new URL('color-study.html',root)));
