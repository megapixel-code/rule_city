import * as THREE from 'three';

import * as init from './init.js'
import * as globals from './globals.js'
import * as builder from './builder.js'

const time = new THREE.Timer();
const rotation_speed = 0.5;
function game_loop() {
   requestAnimationFrame( game_loop );
   {
      time.update();
      globals.camera.position.setX(20 * Math.cos(time.getElapsed() * rotation_speed));
      globals.camera.position.setY(builder.max_height * 1.25);
      globals.camera.position.setZ(20 * Math.sin(time.getElapsed() * rotation_speed));
      globals.camera.lookAt(0, builder.max_height/2, 0);
   }
   globals.renderer.render(globals.scene, globals.camera);
}

function main() {
   init.init_lights(globals.scene);
   init.init_event_listeners();

   let neighborhood = new builder.neighborhood("yes");
   for (var i = 1; i <= 100; i++){
      neighborhood.add( builder.mk_building(i/10, 0xFF00AA) );
   }
   console.log(neighborhood);

   game_loop();
}
main();
