import './style.css'

import * as THREE from 'three';
import WebGL from 'three/addons/capabilities/WebGL.js'; // NOTE: doubting the usefulness of this

function init_camera(){
   const fov = 75;
   const aspect_ratio = window.innerWidth / window.innerHeight;
   const near = 0.1;
   const far = 1000;
   return new THREE.PerspectiveCamera(fov, aspect_ratio, near, far);
}

function init_renderer(){
   const renderer = new THREE.WebGLRenderer({
      canvas: document.querySelector('#bg'),
   });
   renderer.setPixelRatio(window.devicePixelRatio);
   renderer.setSize(window.innerWidth, window.innerHeight);
   return renderer;
}

function init_lights(scene){
   const ambient_light = new THREE.AmbientLight(0xAAAAAA);
   const directional_light = new THREE.DirectionalLight(0xFFFFFF);
   directional_light.target.position.set(-1, -5, -2);
   scene.add(ambient_light, directional_light, directional_light.target);
}

function init_event_listeners(){
   window.addEventListener('resize', on_screen_resize);
}

function on_screen_resize(){
   renderer.setSize(window.innerWidth, window.innerHeight);
   camera.aspect = window.innerWidth / window.innerHeight;
   camera.updateProjectionMatrix();
}

var max_building_height = 0;
const materials = new Map();
function mk_building(height, color){
   if (max_building_height < height){
      max_building_height = height;
   }

   const box_geometry = new THREE.BoxGeometry(1, height, 1);
   if (!materials.has(color)){
      materials.set(color, new THREE.MeshStandardMaterial({ color: color }));
   }
   const building = new THREE.Mesh(box_geometry, materials.get(color))
   building.position.setY(height/2);
   return building;
}

const time = new THREE.Timer();
const rotation_speed = 1;
function game_loop() {
   requestAnimationFrame( game_loop );
   {
      time.update();
      camera.position.setX(10 * Math.cos(time.getElapsed() * rotation_speed));
      camera.position.setY(max_building_height * 1.5);
      camera.position.setZ(10 * Math.sin(time.getElapsed() * rotation_speed));
      camera.lookAt(0, max_building_height/2, 0);
   }
   renderer.render(scene, camera);
}

const scene = new THREE.Scene();
const camera = init_camera();
const renderer = init_renderer();
function main() {
   init_lights(scene);
   init_event_listeners();

   const my_box = mk_building(5, 0xFF00AA);
   scene.add(my_box);
   const my_box2 = mk_building(4, 0x0044FF);
   my_box2.position.setX(1.25);
   scene.add(my_box2);

   game_loop();
}
main();
