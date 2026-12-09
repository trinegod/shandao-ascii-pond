import test from 'node:test';import assert from 'node:assert/strict';
import {removeWhiteMatte} from '../logo-texture.js';
test('white background and counters become transparent while opaque rock RGB stays exact',()=>{
 const pixels=new Uint8ClampedArray([255,255,255,255,90,62,48,255,254,254,254,255,100,100,100,255]);
 const out=removeWhiteMatte(pixels,4,1);
 assert.equal(out[3],0);assert.equal(out[11],0);assert.deepEqual([...out.slice(4,8)],[90,62,48,255]);assert.deepEqual([...out.slice(12)],[100,100,100,255]);assert.equal(pixels[3],255);
});
test('partial white-matte edge unmattes to neighboring rock rather than a white halo',()=>{
 const pixels=new Uint8ClampedArray([80,80,80,255,190,190,190,255,255,255,255,255]);
 const out=removeWhiteMatte(pixels,3,1);
 assert.ok(out[7]>0&&out[7]<255);assert.ok(Math.abs(out[4]-80)<2);assert.equal(out[11],0);
});
