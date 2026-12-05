import {Vector3} from 'three';
export const FACE_SIZE=2.02,CORE_HALF=.75,JEWEL_UV=Object.freeze([.5,.607]);
export function alignedCoreOffset(camera,facePosition,faceQuaternion){
 const jewel=new Vector3((JEWEL_UV[0]-.5)*FACE_SIZE,(JEWEL_UV[1]-.5)*FACE_SIZE,0).applyQuaternion(faceQuaternion).add(facePosition);
 const difference=jewel.clone().sub(new Vector3(CORE_HALF,CORE_HALF,CORE_HALF));
 const right=new Vector3(1,0,0).applyQuaternion(camera.quaternion),up=new Vector3(0,1,0).applyQuaternion(camera.quaternion);
 return right.multiplyScalar(difference.dot(right)).add(up.multiplyScalar(difference.dot(up)));
}
