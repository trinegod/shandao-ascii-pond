import test from 'node:test';
import assert from 'node:assert/strict';
import {bindSceneGestures} from '../src/gestures.js';
import {defaultState} from '../src/model.js';
class Surface extends EventTarget {
 captures=new Set();
 getBoundingClientRect(){return {left:0,top:0};}
 setPointerCapture(id){this.captures.add(id);}
 hasPointerCapture(id){return this.captures.has(id);}
 releasePointerCapture(id){this.captures.delete(id);}
}
function setup(id='third'){
 const canvas=new Surface(),state=defaultState(id),center={x:200,y:200};
 const cancel=bindSceneGestures(canvas,{getState:()=>state,getCenter:()=>center,getRadius:()=>50,getSize:()=>320,onPose:p=>Object.assign(state,p),onLens:p=>Object.assign(center,p)});
 function send(type,id,x,y){const e=new Event(type,{cancelable:true});Object.assign(e,{pointerId:id,clientX:x,clientY:y,pointerType:'touch',button:0});canvas.dispatchEvent(e);return e;}
 return {canvas,state,center,cancel,send};
}
test('scene touchmove cancels browser default; other surfaces retain it',()=>{
 const {canvas}=setup(),panel=new Surface(),drag=new Event('touchmove',{cancelable:true});canvas.dispatchEvent(drag);assert.equal(drag.defaultPrevented,true);
 const scroll=new Event('touchmove',{cancelable:true});panel.dispatchEvent(scroll);assert.equal(scroll.defaultPrevented,false);
 assert.doesNotThrow(()=>canvas.dispatchEvent(new Event('touchmove',{cancelable:false})));
});
test('touch glass drag changes lens without changing the head',()=>{
 const {send,state,center}=setup('jade');send('pointerdown',1,200,200);send('pointermove',1,200,380);assert.equal(center.y,380);assert.equal(state.panY,0);assert.equal(state.tiltX,0);
 send('pointerup',1,200,380);send('pointermove',1,20,20);assert.equal(center.y,380);
});
test('portrait tilt flattens, remains bounded, and can be reversed',()=>{
 const {send,state}=setup();send('pointerdown',1,100,100);send('pointermove',1,100,220);assert.equal(state.tiltX,-60);assert.equal(state.panY,0);
 send('pointermove',1,900,900);assert.equal(state.tiltX,-72);assert.equal(state.tiltY,65);
 send('pointermove',1,100,100);assert.equal(state.tiltX,0);assert.equal(state.tiltY,0);
});
test('two fingers pan without jumping or falling back to tilt on lift',()=>{
 const {send,state}=setup();send('pointerdown',1,100,100);send('pointermove',1,120,110);const tilt=state.tiltY;
 send('pointerdown',2,220,110);assert.equal(state.panX,0);
 send('pointermove',1,140,130);send('pointermove',2,240,130);assert.equal(state.panX,20/320);assert.equal(state.panY,20/320);assert.equal(state.tiltY,tilt);
 send('pointerup',2,240,130);send('pointermove',1,300,300);assert.equal(state.tiltY,tilt);assert.equal(state.panX,20/320);
});
test('third finger, cancellation, reset and lost capture leave no stale drag',()=>{
 const {send,state,cancel,canvas}=setup();send('pointerdown',1,100,100);send('pointerdown',2,200,100);send('pointerdown',3,250,100);send('pointermove',1,160,200);assert.equal(state.panX,0);
 cancel();assert.equal(canvas.captures.size,0);send('pointermove',1,300,300);assert.equal(state.tiltX,0);
 send('pointerdown',4,100,100);send('pointercancel',4,100,100);send('pointermove',4,250,300);assert.equal(state.tiltX,0);
 send('pointerdown',5,100,100);send('lostpointercapture',5,100,100);send('pointermove',5,250,300);assert.equal(state.tiltX,0);
});
test('inside glass stays lens, outside glass tilts, and paused lens never tilts',()=>{
 const {send,state,center}=setup();state.lens=true;send('pointerdown',1,200,200);send('pointermove',1,100,100);assert.equal(state.tiltX,0);assert.equal(center.x,100);send('pointerup',1,100,100);
 send('pointerdown',2,300,300);send('pointermove',2,320,340);assert.equal(state.tiltX,-20);assert.equal(center.x,100);send('pointerup',2,320,340);
 state.paused=true;send('pointerdown',3,100,100);send('pointermove',3,300,300);assert.equal(state.tiltX,-20);assert.equal(center.x,100);
});
