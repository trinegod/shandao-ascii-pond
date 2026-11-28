import {test} from 'node:test';
import assert from 'node:assert/strict';
import {buddhaPose} from '../src/buddha-model.ts';
import {RAIN_START,matrixRainViewport,rainColumn,rainStrength} from '../src/matrix-model.ts';

const viewports=[[320,400],[390,640],[640,320],[932,430],[1280,500],[1280,800],[1920,1080]];
const near=(a:number,b:number,tolerance=1e-8)=>assert.ok(Math.abs(a-b)<tolerance,`${a} differs from ${b}`);

test('rain enters after formation, grows continuously, and settles at bounded strength',()=>{
  for(const time of [-100,0,RAIN_START-1e-6,RAIN_START])assert.equal(rainStrength(time),0);
  let previous=0;
  for(let time=RAIN_START;time<=RAIN_START+4;time+=.001){
    const strength=rainStrength(time);
    assert(Number.isFinite(strength)&&strength>=0&&strength<=1);
    assert(strength>=previous&&strength-previous<.001);
    previous=strength;
  }
  assert.equal(rainStrength(RAIN_START+3),1);
  assert.equal(rainStrength(100000),1);
  assert(rainStrength(RAIN_START+.001)<1e-6,'The rain should not flash on at the formation boundary');
  assert(1-rainStrength(RAIN_START+3-.001)<1e-6,'The entrance should ease into its sustained state');
});

test('the rain field keeps whole, legible cells across portrait, landscape and desktop sizes',()=>{
  for(const [width,height] of viewports){
    const {columns,rows}=matrixRainViewport(width,height);
    assert(Number.isInteger(columns)&&Number.isInteger(rows)&&columns>0&&rows>0);
    assert(width/columns>=11&&width/columns<15);
    assert(height/rows>=11*1.48&&height/rows<23);
    assert(columns*rows<=10000,'A decorative rain field should remain coarser than the sculpture surface');
  }
  assert.deepEqual(matrixRainViewport(0,0),{columns:1,rows:1});
  assert.deepEqual(matrixRainViewport(1,1),{columns:1,rows:1});
});

test('each visible trail moves down at a persistent positive speed, including Float32 GPU packing',()=>{
  for(const [width,height] of viewports){
    const {columns,rows}=matrixRainViewport(width,height);
    for(let column=0;column<columns;column++){
      const initial=rainColumn(column,rows,0);
      assert(initial.seed>=0&&initial.seed<1);
      assert(initial.speed>=5&&initial.speed<13);
      assert(initial.tail>=10&&initial.tail<28);
      const packed=new Float32Array([initial.seed,initial.speed,initial.tail,initial.period]);
      for(let seconds=0;seconds<=90;seconds+=.25){
        const a=rainColumn(column,rows,seconds),b=rainColumn(column,rows,seconds+.01);
        assert.equal(a.speed,initial.speed);assert.equal(a.tail,initial.tail);assert.equal(a.period,initial.period);
        assert(Number.isFinite(a.head)&&a.head>=-9&&a.head<rows+a.tail+9);
        // A falling glyph is allowed to wrap only when its entire trail has left the screen.
        if(b.head<a.head){assert(a.head-a.tail>rows);assert(b.head<0);}
        else near(b.head-a.head,a.speed*.01,1e-9);
        const gpuHead=((seconds*packed[1]+packed[0]*packed[3])%packed[3])-9;
        // Compare modulo the period so tiny packing error at a fully hidden wrap is harmless.
        const error=Math.abs(gpuHead-a.head);
        assert(Math.min(error,Math.abs(error-a.period))<.001,'The actual texture fields must preserve the model trajectory');
      }
    }
  }
});

test('every column resets completely outside the viewport rather than jumping a visible trail upward',()=>{
  for(const [width,height] of viewports){
    const {columns,rows}=matrixRainViewport(width,height);
    for(let column=0;column<columns;column++){
      const {seed,speed,tail,period}=rainColumn(column,rows,0);
      const firstWrap=(1-seed)*period/speed;
      for(let cycle=0;cycle<3;cycle++){
        const time=firstWrap+cycle*period/speed;
        const before=rainColumn(column,rows,time-1e-5),after=rainColumn(column,rows,time+1e-5);
        assert(before.head-tail>rows+8,'The last visible tail must clear the lower edge before reset');
        assert(after.head<-8,'The replacement head must begin above the upper edge');
      }
    }
  }
});

test('resizing retains each column identity and reduced motion produces a constant complete composition',()=>{
  for(let column=0;column<80;column++){
    const a=rainColumn(column,20,0),b=rainColumn(column,100,100);
    assert.equal(a.seed,b.seed);assert.equal(a.speed,b.speed);assert.equal(a.tail,b.tail);
    near(b.period-a.period,80);
  }
  const snapshot=(time:number)=>{
    const pose=buddhaPose(time,true);
    return {pose,strength:rainStrength(time,true),columns:Array.from({length:35},(_,column)=>rainColumn(column,39,Math.max(0,pose.reveal-RAIN_START)))};
  };
  const still=snapshot(0);
  assert.equal(still.pose.phase,'resting');assert.equal(still.pose.hover,0);
  assert(still.strength>0&&still.strength<1);
  for(const time of [1,6.2,12,24,300])assert.deepEqual(snapshot(time),still);
});
