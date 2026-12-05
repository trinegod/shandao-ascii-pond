// Repackages the already installed, licensed renderer; no package download or installation.
import {readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {build} from '../../node_modules/esbuild/lib/main.js';
const root=fileURLToPath(new URL('.',import.meta.url));
const result=await build({entryPoints:[root+'scene.js'],bundle:true,write:false,format:'iife',minify:true,target:['safari16','chrome110'],legalComments:'inline',tsconfigRaw:{compilerOptions:{alwaysStrict:false}}});
let html=await readFile(root+'index.html','utf8'),css=await readFile(root+'style.css','utf8');
for(const font of ['SpaceMono-Regular.ttf','SpaceMono-Bold.ttf']){
 const data=await readFile(root+'assets/'+font);css=css.replace('./assets/'+font,'data:font/ttf;base64,'+data.toString('base64'));
}
const logo='data:image/svg+xml;base64,'+(await readFile(root+'assets/shandao.svg')).toString('base64');
const notices=await readFile(root+'vendor/THREE-LICENSE.txt','utf8')+'\n\n'+await readFile(root+'assets/OFL.txt','utf8');
html=html.replace(/  <link rel="preload"[^\n]+\n/,'').replace('<link rel="stylesheet" href="./style.css">',()=>`<style>${css}</style>`);
const js=result.outputFiles[0].text.replaceAll('</script','<\\/script');
html=html.replace('<script type="module" src="./scene.js"></script>',()=>`<script>window.__STUDY_ASSETS__=${JSON.stringify({logo})};</script><script>${js}</script>`);
html=html.replace('</body>',()=>`<!-- Third-party notices\n${notices.replaceAll('-->','-- >')}\n-->\n</body>`);
await writeFile(root+'Shandao-Moon-Lotus-Study.html',html);
console.log(`Standalone preview written (${Buffer.byteLength(html)} bytes). No external assets or service required.`);
