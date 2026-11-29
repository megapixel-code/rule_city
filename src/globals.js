import * as THREE from 'three';

import * as init from './init.js'

export const scene = new THREE.Scene();
export const camera = init.init_camera();
export const renderer = init.init_renderer();

