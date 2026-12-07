import {mkdir,cp,rm,readFile,writeFile} from 'node:fs/promises';
const root=new URL('../',import.meta.url),out=new URL('../dist/',import.meta.url);
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
for(const f of ['index.html','style.css','src','assets','fonts'])await cp(new URL(f,root),new URL(f,out),{recursive:true});
try{await cp(new URL('library',root),new URL('library',out),{recursive:true});}catch(e){if(e.code!=='ENOENT')throw e;}
console.log('Built static Spiritual UI Lab in dist/.');

const third=new URL('third-eye/',out);await mkdir(third,{recursive:true});
let thirdHtml=await readFile(new URL('index.html',root),'utf8');
thirdHtml=thirdHtml.replace('<head>','<head><base href="../">').replace('Still Form — Shandao Spiritual UI Lab','Third Eye — Shandao Spiritual UI Lab').replace('data-default-study="jade"','data-default-study="third"').replace('original jade Buddha portrait is shown','original third-eye mask is shown').replace('src="assets/buddha-jade-concept.png"','src="assets/shandao-third-eye-concept.png"').replace('A jade Buddha with STILL HERE on the crown, worn gold, a black forehead jewel and SHANDAO under its viewer-right eye.','A single gray stone face with swept hair, a diamond-framed third eye and SHANDAO under its viewer-right eye.');
await writeFile(new URL('index.html',third),thirdHtml);
