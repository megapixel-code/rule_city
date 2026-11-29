import * as THREE from 'three';

import * as globals from './globals.js'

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
   constructor(name){
      this.name = name
      this.inter_building_offset = 0.25;
      this.center = {x: 0, z: 0};
      this.buildings = [];
   }
   compute_offset(){
      let x = 0;
      let z = 0;
      let axis = true;
      let first_time = true;
      for (let i = 0; i < this.buildings.length; i++){
         if (axis){
            if (first_time){
               x = 0;
               first_time = false;
            }
            else { x += 1; }

            if (x == z){
               x += 1;
               axis = !axis;
               first_time = true;
            }
         } else {
            if (first_time){
               z = 0;
               first_time = false;
            }
            else { z += 1; }

            if (x - 1 == z){
               z += 1;
               axis = !axis;
               first_time = true;
            }
         }
      }
      return {x: x, z: z};
   }
   update_all_pos(){
      // TODO: add hard update, re-computing offset of buildings (when removing elmt for example)
      this.buildings.forEach((elmt) => {
         elmt.building.position.setX(
            (-this.center.x) +
            elmt.offset.x +
            this.inter_building_offset * elmt.offset.x
         );
         elmt.building.position.setZ(
            (-this.center.z) +
            elmt.offset.z +
            this.inter_building_offset * elmt.offset.z
         );
      })
   }
   update_center(){
      const offset = this.compute_offset();
      const max_offset = Math.max(offset.x, offset.z);
      const center_offset = ( max_offset + this.inter_building_offset * max_offset ) / 2;
      this.center = {x: center_offset, z: center_offset};
   }
   add(building){
      this.buildings.push({ building: building, offset: this.compute_offset() });
      globals.scene.add(building);
      this.update_all_pos();
      this.update_center();
   }
}
