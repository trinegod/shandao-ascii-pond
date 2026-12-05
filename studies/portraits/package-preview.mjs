import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import * as esbuild from 'esbuild';
const root=fileURLToPath(new URL('.',import.meta.url)),out=process.env.STUDY_OUTPUT||'preview';
const result=await esbuild.build({entryPoints:[root+'scene.js'],bundle:true,write:false,format:'iife',minify:true,target:['safari16','chrome110'],legalComments:'inline',tsconfigRaw:{compilerOptions:{alwaysStrict:true}}});
let css=await readFile(root+'style.css','utf8');
for(const font of ['SpaceMono-Bold.ttf','NotoSansSC-Rain.ttf'])css=css.replace('./assets/'+font,'data:font/ttf;base64,'+(await readFile(root+'assets/'+font)).toString('base64'));
let script=result.outputFiles[0].text;
for(const name of ['fire-reference.jpg','portrait-reference.jpg'])script=script.replace('./assets/'+name,'data:image/jpeg;base64,'+(await readFile(root+'assets/'+name)).toString('base64'));
const notices=await readFile(root+'assets/OFL.txt','utf8')+'\n\n'+await readFile(root+'assets/NotoSansSC-OFL.txt','utf8');
await mkdir(root+out,{recursive:true});
for(const page of ['index.html','dissolve.html']){
  let html=await readFile(root+page,'utf8');html=html.replace('<link rel="stylesheet" href="./style.css">',()=>`<style>${css}</style>`).replace('<script type="module" src="./scene.js"></script>',()=>`<script>${script.replaceAll('</script','<\\/script')}</script>`).replace('</body>',()=>`<!-- Font notices\n${notices.replaceAll('-->','-- >')}\n--></body>`);
  await writeFile(root+out+'/'+page,html);console.log(`${page}: ${Buffer.byteLength(html)} bytes`);
}
