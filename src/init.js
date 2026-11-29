import * as THREE from 'three';
import WebGL from 'three/addons/capabilities/WebGL.js'; // NOTE: doubting the usefulness of this

import * as globals from './globals.js'

export function init_camera(){
   const fov = 75;
   const aspect_ratio = window.innerWidth / window.innerHeight;
   const near = 0.1;
   const far = 1000;
   return new THREE.PerspectiveCamera(fov, aspect_ratio, near, far);
}

export function init_renderer(){
   const renderer = new THREE.WebGLRenderer({
      canvas: document.querySelector('#bg'),
   });
   renderer.setPixelRatio(window.devicePixelRatio);
   renderer.setSize(window.innerWidth, window.innerHeight);
   return renderer;
}

export function init_lights(scene){
   const ambient_light = new THREE.AmbientLight(0xAAAAAA);
   const directional_light = new THREE.DirectionalLight(0xFFFFFF);
   directional_light.target.position.set(-1, -5, -2);
   scene.add(ambient_light, directional_light, directional_light.target);
}

export function init_event_listeners(){
   window.addEventListener('resize', () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
   });
}
