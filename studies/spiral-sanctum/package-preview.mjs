import {mkdir,copyFile} from 'node:fs/promises';
const root=new URL('.',import.meta.url),out=process.env.STUDY_OUTPUT||'dist';await mkdir(new URL(out+'/',root),{recursive:true});
for(const f of ['index.html','style.css','scene.js','model.js','shaders.js','tap-gesture.js'])await copyFile(new URL(f,root),new URL(out+'/'+f,root));
console.log(`Static scene copied to ${out}/; no dependencies or external requests.`);
