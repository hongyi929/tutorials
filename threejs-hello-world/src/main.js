import * as THREE from 'three';

const scene = new THREE.Scene();

const cubeGeometry = new THREE.BoxGeometry(1,1,1); // Represents dimensions of the cube
const cubeMaterial = new THREE.MeshBasicMaterial({color: "red"})


const cubeMesh = new THREE.Mesh(
  cubeGeometry, cubeMaterial
);

scene.add(cubeMesh)

console.log(scene)

console.log(window)

const camera = new THREE.PerspectiveCamera(
  75, 
  window.innerWidth / window.innerHeight,
  0.1, 
  1000
 ); // fov, aspect-ratio, keep it consistent to user screen
 // Followed by near and far, anything nearer cannot see, anything further cannot see (in terms of distance)


camera.position.z = 5;
scene.add(camera)
// You can choose to add or not add the camera to the scene.
// Depends. Works either way.

const canvas = document.querySelector("canvas.threejs")
const renderer = new THREE.WebGLRenderer({canvas})
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.render(scene, camera)
