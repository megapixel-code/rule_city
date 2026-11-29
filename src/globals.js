import * as THREE from 'three';
import WebGL from 'three/addons/capabilities/WebGL.js'; // NOTE: doubting the usefulness of this

import * as init from './init.js'

export let max_building_height = 0;
export const scene = new THREE.Scene();
export const camera = init.init_camera();
export const renderer = init.init_renderer();

