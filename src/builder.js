import * as THREE from 'three';
import WebGL from 'three/addons/capabilities/WebGL.js'; // NOTE: doubting the usefulness of this

export let max_height = 0;
const materials = new Map();

export function mk_building(height, color){
   if (max_height < height){
      max_height = height;
   }

   const box_geometry = new THREE.BoxGeometry(1, height, 1);
   if (!materials.has(color)){
      materials.set(color, new THREE.MeshStandardMaterial({ color: color }));
   }
   const building = new THREE.Mesh(box_geometry, materials.get(color))
   building.position.setY(height/2);
   return building;
}

export class neighborhood {
   constructor(){
      this.sizeX = 0;
      this.sizeY = 0;
   }
}

const n = new neighborhood();
console.log(n.sizeX);
