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

test('actual D baseline JPEG fringe is unmatted even when darker than the old165 cutoff',()=>{
 // Three repeated columns from the approved artwork near x697,y382–388.
 const rows=[[13,12,10],[9,8,6],[24,24,24],[161,161,161],[243,243,243],[253,253,253],[255,255,255]];
 const pixels=new Uint8ClampedArray(rows.flatMap(rgb=>Array.from({length:3},()=>[...rgb,255]).flat()));
 const out=removeWhiteMatte(pixels,3,7),edge=(3*3+1)*4;
 assert.ok(out[edge+3]<150,'gray matte fringe must not stay opaque');
 assert.ok(Math.max(...out.slice(edge,edge+3))<40,'white-mixed edge must recover neighboring charcoal');
 assert.deepEqual([...out.slice(16,20)],[9,8,6,255],'interior charcoal remains exact');
});
test('flat detached near-white background specks do not become opaque artifacts',()=>{
 const pixels=new Uint8ClampedArray(Array.from({length:25},()=>[255,255,255,255]).flat());
 pixels.set([243,243,243,255],12*4);
 assert.equal(removeWhiteMatte(pixels,5,5)[12*4+3],0);
});
