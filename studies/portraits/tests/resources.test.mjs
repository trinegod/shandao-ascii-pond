import test from 'node:test';import assert from 'node:assert/strict';import {compileProgram} from '../gl-program.js';import {createTapGesture} from '../tap-gesture.js';
test('failed vertex, fragment and link paths release every allocated shader and partial program',()=>{
  for(const failure of ['vertex','fragment','link','none']){
    const created=[],deleted=[],programs=[];
    const gl={VERTEX_SHADER:1,FRAGMENT_SHADER:2,COMPILE_STATUS:3,LINK_STATUS:4,
      createShader:type=>{const s={type};created.push(s);return s;},shaderSource(){},compileShader(){},
      getShaderParameter:s=>!(failure==='vertex'&&s.type===1||failure==='fragment'&&s.type===2),getShaderInfoLog:()=>failure,
      createProgram:()=>({program:true}),attachShader(){},linkProgram(){},getProgramParameter:()=>failure!=='link',getProgramInfoLog:()=>failure,
      deleteShader:s=>deleted.push(s),deleteProgram:p=>programs.push(p)};
    if(failure==='none')assert.ok(compileProgram(gl,'vertex','fragment'));else assert.throws(()=>compileProgram(gl,'vertex','fragment'));
    assert.deepEqual(deleted,created);assert.equal(programs.length,failure==='link'?1:0);
  }
});
test('hold, drag and multiple pointers never toggle the scene',()=>{
  const g=createTapGesture(),e=(id,x,t,primary=true)=>({pointerId:id,clientX:x,clientY:0,timeStamp:t,button:0,isPrimary:primary});
  g.down(e(1,0,0));assert.equal(g.up(e(1,0,700)),null);
  g.down(e(1,0,1000));g.move(e(1,40,1100));assert.equal(g.up(e(1,40,1200)),null);
  g.down(e(1,0,2000));g.down(e(2,40,2050,false));assert.equal(g.up(e(1,0,2100)),null);
  g.cancel();g.down(e(1,0,3000));assert.deepEqual(g.up(e(1,0,3100)),{x:0,y:0});
});
