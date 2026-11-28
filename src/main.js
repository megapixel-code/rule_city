import './style.css'

import * as THREE from 'three';

const scene = new THREE.Scene();

function init_camera(){
   const fov = 75;
   const aspect_ratio = window.innerWidth / window.innerHeight;
   const near = 0.1;
   const far = 1000;
   return new THREE.PerspectiveCamera(fov, aspect_ratio, near, far);
}

const renderer = new THREE.WebGLRenderer({
   canvas: document.querySelector('#bg'),
});
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);

function mk_building(height, color){
   const box_geometry = new THREE.BoxGeometry(1, height, 1);
   const material = new THREE.MeshStandardMaterial({ color: color })
   return new THREE.Mesh(box_geometry, material);
}

const ambient_light = new THREE.AmbientLight(0xAAAAAA);
const directional_light = new THREE.DirectionalLight(0xFFFFFF);
directional_light.target.position.set(-1, -5, -2);
scene.add(ambient_light, directional_light, directional_light.target);

const time = new THREE.Timer();
const rotation_speed = 1;
function game_loop() {
   requestAnimationFrame( game_loop );
   {
      time.update();
      camera.position.setX(10 * Math.cos(time.getElapsed() * rotation_speed));
      camera.position.setY(4);
      camera.position.setZ(10 * Math.sin(time.getElapsed() * rotation_speed));
      camera.lookAt(0, 0, 0);
   }
   renderer.render(scene, camera);
}

const camera = init_camera();
const materials = new Map();
function main() {
   // init_scene();
   const my_box = mk_building(5, 0xFF00AA);
   scene.add(my_box);
   game_loop();
}
main();
