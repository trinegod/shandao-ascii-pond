import {readFile,writeFile,mkdir,copyFile,cp} from 'node:fs/promises';import {build} from 'esbuild';import {fileURLToPath} from 'node:url';
const root=new URL('.',import.meta.url),out=process.env.STUDY_OUTPUT||'preview';
const {outputFiles}=await build({entryPoints:[fileURLToPath(new URL('scene.js',root))],bundle:true,write:false,minify:true,format:'iife',target:['safari16','chrome110'],legalComments:'inline',tsconfigRaw:{compilerOptions:{alwaysStrict:false}}});
let html=await readFile(new URL('index.html',root),'utf8'),css=await readFile(new URL('style.css',root),'utf8');
html=html.replace('<link rel="stylesheet" href="./style.css">',()=>`<style>${css}</style>`).replace('<script type="module" src="./scene.js"></script>',()=>`<script>${outputFiles[0].text.replaceAll('</script','<\\/script')}</script>`);
const fontLicense=await readFile(new URL('assets/NotoSansSC-OFL.txt',root),'utf8');html=html.replace('</body>',()=>`<!-- Noto Sans SC glyph contours license\n${fontLicense.replace(/[ \t]+$/gm,'').replaceAll('-->','-- >')} -->\n</body>`);
const license=await readFile(new URL('assets/Three-MIT.txt',root),'utf8');html=html.replace('</body>',()=>`<!-- Three.js license\n${license.replaceAll('-->','-- >')} -->\n</body>`);
await mkdir(new URL(out+'/assets/',root),{recursive:true});await writeFile(new URL(out+'/index.html',root),html);await copyFile(new URL('assets/buddha-illustration.jpg',root),new URL(out+'/assets/buddha-illustration.jpg',root));console.log(`${out}/index.html: ${Buffer.byteLength(html)} bytes + original Buddha JPEG`);
await cp(new URL('preserved/illustrated-v1/',root),new URL(out+'/illustrated-v1/',root),{recursive:true});
