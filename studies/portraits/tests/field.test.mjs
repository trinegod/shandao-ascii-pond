import test from 'node:test';import assert from 'node:assert/strict';
import {maskAt,maskPixels,composition,phaseAt,HANZI} from '../field.js';
test('fire motion excludes the negative-space figure, eyes and chest',()=>{
  for(const [x,y] of [[.5,.2],[.38,.31],[.61,.31],[.5,.55],[.5,.765],[.18,.92]]){const [motion,protectedRegion]=maskAt('fire',x,y);assert.ok(motion<.01,`${x},${y}`);assert.ok(protectedRegion>.99);}
  assert.ok(maskAt('fire',.04,.30)[0]>.99);assert.ok(maskAt('fire',.94,.40)[0]>.99);
});
test('portrait face and hand anchors survive while exterior lanes remain active',()=>{
  for(const [x,y] of [[.39,.245],[.62,.32],[.61,.405],[.38,.81]]){const [motion,anchor]=maskAt('dissolve',x,y);assert.ok(anchor>.99);assert.ok(motion<.061);}
  assert.ok(maskAt('dissolve',.78,.55)[0]>.8);assert.ok(maskAt('dissolve',.72,.65)[2]>.8);
});
test('restored face stays free of invented relief while melt regions remain active',()=>{
  for(const [x,y] of [[.315,.267],[.471,.389],[.39,.557]]){
    const [motion,anchor,relief]=maskAt('fire',x,y);
    assert.ok(motion<.01);assert.ok(anchor>.99);assert.equal(relief,0);
  }
  for(const [x,y] of [[.4,.10],[.70,.49],[.75,.58]]){
    const [motion,,lanes]=maskAt('dissolve',x,y);assert.ok(motion>.25);assert.ok(lanes>.4);
  }
});
test('all mask channels are bounded and the raster has the intended fixed size',()=>{
  for(const mode of ['fire','dissolve']){const m=maskPixels(mode,64,128);assert.equal(m.pixels.length,64*128*4);for(let y=0;y<128;y++)for(let x=0;x<64;x++)assert.ok(maskAt(mode,x/64,y/128).every(n=>Number.isFinite(n)&&n>=0&&n<=1));}
});
test('complete compositions fit narrow, short, portrait and desktop screens without crop',()=>{
  for(const [w,h] of [[390,844],[320,400],[844,390],[1440,900]])for(const mode of ['fire','dissolve']){const r=composition(mode,w,h);assert.ok(r.x>=0&&r.y>=0&&r.x+r.width<=w+.001&&r.y+r.height<=h+.001);assert.ok(Math.abs(r.width/r.height-(mode==='fire'?.5:716/1280))<1e-9);}
});
test('motion phase closes across each complete 16-second cycle',()=>{
  for(const t of [0,.03,2,7.8,15.9])assert.ok(Math.abs(phaseAt(t)-phaseAt(t+16))<1e-12);
  assert.equal(new Set(HANZI).size,HANZI.length);assert.equal(HANZI.length,54);
});
