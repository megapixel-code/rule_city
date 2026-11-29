import * as THREE from 'three';
import WebGL from 'three/addons/capabilities/WebGL.js'; // NOTE: doubting the usefulness of this

import * as init from './init.js'
import * as globals from './globals.js'
import * as builder from './builder.js'

const time = new THREE.Timer();
const rotation_speed = 1;
function game_loop() {
   requestAnimationFrame( game_loop );
   {
      time.update();
      globals.camera.position.setX(10 * Math.cos(time.getElapsed() * rotation_speed));
      globals.camera.position.setY(builder.max_height * 1.5);
      globals.camera.position.setZ(10 * Math.sin(time.getElapsed() * rotation_speed));
      globals.camera.lookAt(0, builder.max_height/2, 0);
   }
   globals.renderer.render(globals.scene, globals.camera);
}

function main() {
   init.init_lights(globals.scene);
   init.init_event_listeners();

   const my_box = builder.mk_building(5, 0xFF00AA);
   globals.scene.add(my_box);
   const my_box2 = builder.mk_building(4, 0x0044FF);
   my_box2.position.setX(1.25);
   globals.scene.add(my_box2);

   game_loop();
}
main();
