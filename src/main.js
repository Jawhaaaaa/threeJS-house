import * as THREE from 'three';
import { FlyControls } from 'three/examples/jsm/controls/FlyControls.js';
import TWEEN from '@tweenjs/tween.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color("skyblue");
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

//camera

camera.position.set(200, 400, 130);
camera.rotation.x = Math.PI/2;
camera.rotation.y = Math.PI;
const controls = new FlyControls(camera, renderer.domElement);
controls.movementSpeed = 300;
controls.rollSpeed = Math.PI / 24;
controls.autoForward = false;
controls.dragToLook = true;
controls.rollSpeed = 1;

const sunlight = new THREE.DirectionalLight(0x707070, 2);
sunlight.position.set(0, 100, 0);
sunlight.castShadow = true;

sunlight.shadow.mapSize.width = 2048;
sunlight.shadow.mapSize.height = 2048;
sunlight.shadow.camera.near = 0.5;
sunlight.shadow.camera.far = 500;
sunlight.shadow.camera.left = -200;
sunlight.shadow.camera.right = 200;
sunlight.shadow.camera.top = 200;
sunlight.shadow.camera.bottom = -200;

scene.add(sunlight);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
scene.add(ambientLight);


var groundColor = "#004d1a";
var groundGeometry = new THREE.PlaneGeometry(10000, 10000, 1, 1);
var groundMaterial = new THREE.MeshBasicMaterial({color: groundColor});
var ground = new THREE.Mesh(groundGeometry, groundMaterial);
ground.castShadow = true;
ground.receiveShadow = true;
ground.position.set(0, 0, -40);
scene.add(ground);
const floorColor = "#d9d9d9";
const sdag = new THREE.BoxGeometry(100, 100, 100);
const sdamaterial = new THREE.MeshPhysicalMaterial({color: floorColor});
const sda = new THREE.Mesh(sdag, sdamaterial);
sda.position.set(100, 200, 0);
sda.rotation.x = Math.PI/2;
scene.add(sda);

// ********Өрөөний Гэрэл Үүсгэх Функцүүд ***********
const pointLights = [];

let lightOn = true;

function createPointLight(position, intensity, distance, color) {

  const light = new THREE.PointLight(color, intensity, distance);
  light.position.copy(position);
  light.castShadow = true;
  scene.add(light);

  const helper = new THREE.PointLightHelper(light);
  scene.add(helper);

  const helper1 = new THREE.CameraHelper(light.shadow.camera);
  scene.add(helper);

  pointLights.push({
    light: light,
    intensity: intensity,
    distance: distance,
    color: color,
    helper: helper
  });
}

// Array to store all modern circle lights
const modernCircleLights = [];

function createModernCircleLight(position, radius, segments, height) {
    const baseGeometry = new THREE.CylinderGeometry(radius, radius, height, segments);
    const baseMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
    const base = new THREE.Mesh(baseGeometry, baseMaterial);
    base.rotation.x = Math.PI / 2;
    base.position.copy(position);
    scene.add(base);

    // Store the light in the array
    modernCircleLights.push({
        mesh: base,
        position: position,
        radius: radius,
        segments: segments,
        height: height
    });

    // Return an object with the base mesh and properties
    return {
        mesh: base,
        position: position,
        radius: radius,
        segments: segments,
        height: height,
        setColor: function(color) {
            this.mesh.material.color.set(color);
        }
    };
}

// Function to toggle all lights on and off
function toggleAllLights() {
    if (lightOn) {
        pointLights.forEach(function(pointLight) {
            pointLight.light.intensity = 0;
        });
        modernCircleLights.forEach(function(modernLight) {
            // Dim the modern circle lights by reducing their emissive intensity
            modernLight.mesh.material.emissiveIntensity = 0.1; // Adjust as needed
        });
        lightOn = false;
    } else {
        pointLights.forEach(function(pointLight) {
            pointLight.light.intensity = pointLight.intensity;
        });
        modernCircleLights.forEach(function(modernLight) {
            // Restore the original emissive intensity of the modern circle lights
            modernLight.mesh.material.emissiveIntensity = 1; // Adjust as needed
        });
        lightOn = true;
    }
}

// Add a key listener to toggle all lights on and off
document.addEventListener('keydown', function(event) {
    if (event.key === 'l' || event.key === 'L') {
        toggleAllLights();
    }
});

function createLightBulb(position, radius, height, segments, color) {
  const bulbGeometry = new THREE.SphereGeometry(radius, segments, segments);
  const bulbMaterial = new THREE.MeshStandardMaterial({ color: color });
  const bulb = new THREE.Mesh(bulbGeometry, bulbMaterial);
  bulb.position.copy(position);

  const baseGeometry = new THREE.CylinderGeometry(radius * 0.8, radius * 0.8, height * 0.2, segments);
  const baseMaterial = new THREE.MeshStandardMaterial({ color: color });
  const base = new THREE.Mesh(baseGeometry, baseMaterial);
  base.position.copy(position);
  base.position.y -= height / 2 + height * 0.1;

  const glassGeometry = new THREE.CylinderGeometry(radius * 0.7, radius * 0.7, height * 0.8, segments);
  const glassMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.4,
      side: THREE.DoubleSide
  });
  const glass = new THREE.Mesh(glassGeometry, glassMaterial);
  glass.position.copy(position);
  glass.position.y += height * 0.4;

  const light = new THREE.PointLight(color, 1, 100);
  light.position.copy(position);
  light.position.y += height * 0.4;

  const group = new THREE.Group();
  group.add(bulb);
  group.add(base);
  group.add(glass);
  group.add(light);

  return group;
}
var groundGeometry = new THREE.PlaneGeometry(10000, 10000, 1, 1);
var groundMaterial = new THREE.MeshPhongMaterial({
    color: 0x00ff00,
});
var ground = new THREE.Mesh(groundGeometry, groundMaterial);
ground.position.set(0, 0, -40);
scene.add(ground);

function Room(roomColor){
  const floorgeo = new THREE.BoxGeometry(200, 250, 1);
  const floormat = new THREE.MeshLambertMaterial({color: roomColor});
  const floor = new THREE.Mesh(floorgeo, floormat);
  floor.position.set(0, 0, -33);

  const h1g = new THREE.BoxGeometry(1, 250, 130);
  const h1m = new THREE.MeshLambertMaterial({color: roomColor});
  const h1 = new THREE.Mesh(h1g, h1m);
  const h2 = new THREE.Mesh(h1g, h1m);
  h2.position.set(100, 0, 32);
  h1.position.x = -100;
  h1.position.z = 32;
  
  const h3g = new THREE.BoxGeometry(200, 1, 30);
  const h3m = new THREE.MeshLambertMaterial({color: roomColor});
  const h3 = new THREE.Mesh(h3g, h3m);
  const h31 = new THREE.Mesh(h3g, h3m);
  h3.position.set(0, 125, -18);
  h31.position.set(0, 125, 82);
  const h3hanag = new THREE.BoxGeometry(200, 10, 30);
  const h3hanam = new THREE.MeshPhysicalMaterial({color: roomColor});
  const h3hana = new THREE.Mesh(h3hanag, h3hanam);
  const h3hana1 = new THREE.Mesh(h3hanag, h3hanam);
  h3hana.position.set(0, 120, -18);
  h3hana1.position.set(0, 120, 82);
  const h3Hanag = new THREE.BoxGeometry(200, 5, 30);
  const h3Hana = new THREE.Mesh(h3Hanag, h3hanam);
  const h3Hana1 = new THREE.Mesh(h3Hanag, h3hanam);
  h3Hana.position.set(0, 127.5, -18);
  h3Hana1.position.set(0, 127.5, 82);

  
  const h4g = new THREE.BoxGeometry(30, 1, 70);
  const h4m = new THREE.MeshLambertMaterial({color: roomColor});
  const h4 = new THREE.Mesh(h4g, h4m);
  const h41 = new THREE.Mesh(h4g, h4m);
  const h42 = new THREE.Mesh(h4g, h4m);
  h4.position.set(85, 125, 32);
  h41.position.set(-85, 125, 32);
  h42.position.set(0, 125, 32);

  const h4hanag = new THREE.BoxGeometry(30, 10, 70);
  const h4hanam = new THREE.MeshPhysicalMaterial({color: roomColor});
  const h4hana = new THREE.Mesh(h4hanag, h4hanam);
  const h4hana1 = new THREE.Mesh(h4hanag, h4hanam);
  const h4hana2 = new THREE.Mesh(h4hanag, h4hanam);
  h4hana.position.set(85, 120, 32);
  h4hana1.position.set(-85, 120, 32);
  h4hana2.position.set(0, 120, 32);

  const h4Hanag = new THREE.BoxGeometry(30, 5, 70);
  const h4Hana = new THREE.Mesh(h4Hanag, h4hanam);
  const h4Hana1 = new THREE.Mesh(h4Hanag, h4hanam);
  const h4Hana2 = new THREE.Mesh(h4Hanag, h4hanam);
  h4Hana.position.set(85, 127.5, 32);
  h4Hana1.position.set(-85, 127.5, 32);
  h4Hana2.position.set(0, 127.5, 32);
  
  var frameColor = "#f2f2f2";
  const framexg = new THREE.BoxGeometry(70, 8, 5);
  const framexm = new THREE.MeshPhysicalMaterial({color: frameColor});
  const framex = new THREE.Mesh(framexg, framexm);
  const framex1 = new THREE.Mesh(framexg, framexm);
  const framex2 = new THREE.Mesh(framexg, framexm);
  const framex3 = new THREE.Mesh(framexg, framexm);
  framex.position.set(50, 120, -0.5);
  framex1.position.set(50, 120, 64.5);
  framex2.position.set(-50, 120, -0.5);
  framex3.position.set(-50, 120, 64.5);
  
  const framezg = new THREE.BoxGeometry(5, 8, 60);
  const framezm = new THREE.MeshPhysicalMaterial({color: frameColor});
  const framez = new THREE.Mesh(framezg, framezm);
  const framez1 = new THREE.Mesh(framezg, framezm);
  const framez2 = new THREE.Mesh(framezg, framezm);
  const framez3 = new THREE.Mesh(framezg, framezm);
  framez.position.set(17.5, 120, 32);
  framez1.position.set(-17.5, 120, 32);
  framez2.position.set(67.5, 120, 32);
  framez3.position.set(-67.5, 120, 32);

  const h5g = new THREE.BoxGeometry(200, 1, 50);
  const h5m = new THREE.MeshLambertMaterial({color: roomColor});
  const h5 = new THREE.Mesh(h5g, h5m);
  h5.position.set(0, -125, 72);

  const h6g = new THREE.BoxGeometry(65, 1, 80);
  const h6m = new THREE.MeshPhysicalMaterial({color: roomColor});
  const h6 = new THREE.Mesh(h6g, h6m);
  const h61 = new THREE.Mesh(h6g, h6m);
  h6.position.set(-67, -125, 7.5);
  h61.position.set(67, -125, 7.5);
  const uruu = new THREE.Group();
  uruu.add(floor);
  uruu.add(h1);
  uruu.add(h2);
  uruu.add(h3);
  uruu.add(h3hana);
  uruu.add(h3hana1);
  uruu.add(h3Hana);
  uruu.add(h3Hana1);
  uruu.add(h31);
  uruu.add(h4);
  uruu.add(h4hana)
  uruu.add(h4hana1)
  uruu.add(h4hana2)
  uruu.add(h4Hana)
  uruu.add(h4Hana1)
  uruu.add(h4Hana2)
  uruu.add(h41);
  uruu.add(h42);
  uruu.add(h5);
  uruu.add(h6);
  uruu.add(h61);
  uruu.add(framex);
  uruu.add(framex1);
  uruu.add(framex2);
  uruu.add(framex3);
  uruu.add(framez);
  uruu.add(framez1);
  uruu.add(framez2);
  uruu.add(framez3);
  return uruu;
}
const blackColor = "#666666";
const room1 = Room(blackColor);
const room2 = Room(blackColor);
const room3 = Room(floorColor);
const room4 = Room(floorColor);
room2.position.set(400, 0, 0);
room3.position.set(0, 0, 130);
room4.position.set(400, 0, 130);
scene.add(room1);
scene.add(room2);
scene.add(room3);
scene.add(room4);

const uruushalg = new THREE.PlaneGeometry(200, 250);
const uruushalm = new THREE.MeshPhysicalMaterial({color: blackColor});
const uruushal = new THREE.Mesh(uruushalg, uruushalm);
const uruushal1 = new THREE.Mesh(uruushalg, uruushalm);
uruushal.position.set(0, 0, 97.6);
uruushal1.position.set(400, 0, 97.6);
uruushal.castShadow = true;
uruushal.receiveShadow = true;
scene.add(uruushal);
scene.add(uruushal1);

var deewerColor = "#ffffff";
var deedshalColor = "#ffdd99";

const deewerg = new THREE.BoxGeometry(210, 220 ,10);
const deewerm = new THREE.MeshPhysicalMaterial({color: deewerColor});
const deewer = new THREE.Mesh(deewerg, deewerm);
const deewer2 = new THREE.Mesh(deewerg, deewerm);
deewer.position.set(0, 30, 232); 
deewer2.position.set(400, 30, 232);
scene.add(deewer);
scene.add(deewer2);

const undurdeewerg = new THREE.BoxGeometry(210, 320, 10);
const undurdeewerm = new THREE.MeshPhysicalMaterial({color: deewerColor});
const undurdeewer = new THREE.Mesh(undurdeewerg, undurdeewerm);
undurdeewer.position.set(200, -200, 294);
scene.add(undurdeewer);


// TSONH
function Conh(frameColor) {
  const fframexg = new THREE.BoxGeometry(45, 6, 4);
  const fframexm = new THREE.MeshPhysicalMaterial({ color: frameColor });
  const fframex = new THREE.Mesh(fframexg, fframexm);
  const fframex1 = new THREE.Mesh(fframexg, fframexm);
  fframex.position.set(42.5, 120, 4);
  fframex1.position.set(42.5, 120, 60.5);

  const fframezg = new THREE.BoxGeometry(4, 6, 53);
  const fframezm = new THREE.MeshPhysicalMaterial({ color: frameColor });
  const fframez = new THREE.Mesh(fframezg, fframezm);
  const fframez1 = new THREE.Mesh(fframezg, fframezm);
  fframez.position.set(21.5, 120, 32.3);
  fframez1.position.set(63, 120, 32.3);

  const shil = new THREE.Mesh(
    new THREE.BoxGeometry(39, 2, 53),
    new THREE.MeshPhysicalMaterial({
      roughness: 0,
      metalness: 0,
      transmission: 1,
      ior: 2.33
    })
  );
  shil.position.set(43, 120, 32.5);

  const Window = new THREE.Group();
  Window.add(fframex);
  Window.add(fframex1);
  Window.add(fframez);
  Window.add(fframez1);
  Window.add(shil);

  let isOpen = false;
  const closedPosition1 = { x: 0, y: 0, z: 0 };
  const closedPosition2 = { x: -85, y: 0, z: 0 };
  const closedPosition3 = { x: -85, y: 0, z: 130 };
  const closedPosition4 = { x: 0, y: 0, z: 130 };
  const closedPosition5 = { x: 315, y: 0, z: 0 };
  const closedPosition6 = { x: 315, y: 0, z: 130 };
  const closedPosition7 = { x: 400, y: 0, z: 0 };
  const closedPosition8 = { x: 400, y: 0, z: 130 };

  // Separate target positions for each window
  const openPosition1 = { x: 35, y: 0, z: 0 }; 
  const openPosition2 = { x: -120, y: 0, z: 0 }; 
  const openPosition3 = { x: -120, y: 0, z: 130 }; 
  const openPosition4 = { x: 35, y: 0, z: 130 }; 
  const openPosition5 = { x: 280, y: 0, z: 0 }; 
  const openPosition6 = { x: 280, y: 0, z: 130 }; 
  const openPosition7 = { x: 435, y: 0, z: 0 }; 
  const openPosition8 = { x: 435, y: 0, z: 130 }; 

  window.addEventListener('keydown', (event) => {
    if (event.key === '1') {
      // Open conh1
      isOpen = !isOpen;
      const windowMovement = new TWEEN.Tween(conh1.position)
        .to(isOpen ? openPosition1 : closedPosition1, 500)
        .easing(TWEEN.Easing.Quadratic.Out)
        .start();
    } else if (event.key === '2') {
      // Open conh2
      isOpen = !isOpen;
      const windowMovement = new TWEEN.Tween(conh2.position)
        .to(isOpen ? openPosition2 : closedPosition2, 500)
        .easing(TWEEN.Easing.Quadratic.Out)
        .start();
    } else if (event.key === '3') {
      // Open conh2
      isOpen = !isOpen;
      const windowMovement = new TWEEN.Tween(conh3.position)
        .to(isOpen ? openPosition3 : closedPosition3, 500)
        .easing(TWEEN.Easing.Quadratic.Out)
        .start();
    }
    else if (event.key === '4') {
      // Open conh2
      isOpen = !isOpen;
      const windowMovement = new TWEEN.Tween(conh4.position)
        .to(isOpen ? openPosition4 : closedPosition4, 500)
        .easing(TWEEN.Easing.Quadratic.Out)
        .start();
    }
    else if (event.key === '5') {
      // Open conh2
      isOpen = !isOpen;
      const windowMovement = new TWEEN.Tween(conh5.position)
        .to(isOpen ? openPosition5 : closedPosition5, 500)
        .easing(TWEEN.Easing.Quadratic.Out)
        .start();
    }
    else if (event.key === '6') {
      // Open conh2
      isOpen = !isOpen;
      const windowMovement = new TWEEN.Tween(conh6.position)
        .to(isOpen ? openPosition6 : closedPosition6, 500)
        .easing(TWEEN.Easing.Quadratic.Out)
        .start();
    }
    else if (event.key === '7') {
      // Open conh2
      isOpen = !isOpen;
      const windowMovement = new TWEEN.Tween(conh7.position)
        .to(isOpen ? openPosition7 : closedPosition7, 500)
        .easing(TWEEN.Easing.Quadratic.Out)
        .start();
    }
    else if (event.key === '8') {
      // Open conh2
      isOpen = !isOpen;
      const windowMovement = new TWEEN.Tween(conh8.position)
        .to(isOpen ? openPosition8 : closedPosition8, 500)
        .easing(TWEEN.Easing.Quadratic.Out)
        .start();
    }
});

  return Window;
}

const frameColor = "#ffffff";
const conh1 = Conh(frameColor);
const conh2 = Conh(frameColor);
const conh3 = Conh(frameColor);
const conh4 = Conh(frameColor);
const conh5 = Conh(frameColor);
const conh6 = Conh(frameColor);
const conh7 = Conh(frameColor);
const conh8 = Conh(frameColor);
conh2.position.set(-85, 0, 0);
conh3.position.set(-85, 0, 130); 
conh4.position.set(0, 0, 130); 
conh5.position.set(315, 0, 0); 
conh6.position.set(315, 0, 130); 
conh7.position.set(400, 0, 0); 
conh8.position.set(400, 0, 130); 

scene.add(conh1);
scene.add(conh2);
scene.add(conh3);
scene.add(conh4);
scene.add(conh5);
scene.add(conh6);
scene.add(conh7);
scene.add(conh8);

const h7g = new THREE.BoxGeometry(57, 5, 120);
const h7m = new THREE.MeshPhysicalMaterial({color: blackColor});
const h7 = new THREE.Mesh(h7g, h7m);
const h71 = new THREE.Mesh(h7g, h7m);
h7.position.set(129, -82 , 20);
h71.position.set(271, -82, 20);
scene.add(h7);
scene.add(h71);

const h8g = new THREE.BoxGeometry(138, 90, 5);
const h8m = new THREE.MeshPhysicalMaterial({color:  blackColor});
const h8 = new THREE.Mesh(h8g, h8m);
const h81 = new THREE.Mesh(h8g, h8m);
h81.position.set(200, -35, -30);
h8.position.set(200, -35, 92);
scene.add(h8);
scene.add(h81);

const h9g = new THREE.BoxGeometry(118, 70, 5);
const h9m = new THREE.MeshPhysicalMaterial({color:  blackColor});
const h9 = new THREE.Mesh(h9g, h9m);
h9.position.set(200, -45, -25);
scene.add(h9);

const bg = new THREE.CylinderGeometry(5, 5, 120, 32);
const bm = new THREE.MeshPhysicalMaterial({color: floorColor});
const b = new THREE.Mesh(bg, bm);
const b1 = new THREE.Mesh(bg, bm);
b.position.set(150, -20, 30);
b.rotation.x = Math.PI/2;
b1.position.set(250, -20, 30);
b1.rotation.x = Math.PI/2;
scene.add(b);
scene.add(b1);

const h10g = new THREE.BoxGeometry(200, 1, 130);
const h10m = new THREE.MeshPhysicalMaterial({color:  blackColor});
const h10 = new THREE.Mesh(h10g, h10m);
const h101 = new THREE.Mesh(h10g, h10m);
h10.position.set(-200, -80, 30);
h101.position.set(600, -80, 30);
scene.add(h10);
scene.add(h101);

const h11g = new THREE.BoxGeometry(1, 100, 125);
const h11m = new THREE.MeshPhysicalMaterial({color:  floorColor});
const h11 = new THREE.Mesh(h11g, h11m);
const h111 = new THREE.Mesh(h11g, h11m);
h11.position.set(100, -175, 27.5);
h111.position.set(300, -175, 27.5);
scene.add(h11);
scene.add(h111);

const h12g = new THREE.BoxGeometry(1, 200, 130);
const h12m = new THREE.MeshPhysicalMaterial({color: floorColor});
const h12 = new THREE.Mesh(h12g, h12m);
const h121 = new THREE.Mesh(h12g, h12m);
h12.position.set(99.5, -395, 29.5);
h121.position.set(300, -395, 29.5);
scene.add(h12);
scene.add(h121);

const h13g = new THREE.BoxGeometry(1, 70, 50);
const h13m = new THREE.MeshPhysicalMaterial({color: floorColor});
const h13 = new THREE.Mesh(h13g, h13m);
const h131 = new THREE.Mesh(h13g, h13m);
h13.position.set(100, -260, 70);
h131.position.set(300, -260, 70);
scene.add(h13);
scene.add(h131);

const h14g = new THREE.BoxGeometry(1, 415, 130);
const h14m = new THREE.MeshPhysicalMaterial({color: floorColor});
const h14 = new THREE.Mesh(h14g, h14m);
const h141 = new THREE.Mesh(h14g, h14m);
h14.position.set(-300, -288, 30);
h141.position.set(700, -288, 30);
scene.add(h14);
scene.add(h141);

const h15g = new THREE.BoxGeometry(400, 1, 130);
const h15m = new THREE.MeshPhysicalMaterial({color: floorColor});
const h15 = new THREE.Mesh(h15g, h15m);
const h151 = new THREE.Mesh(h15g, h15m);
h15.position.set(-100, -495, 30);
h151.position.set(500, -495, 30);
scene.add(h15);
scene.add(h151);

function h16eesh18(Ccolor){
  const h16g = new THREE.BoxGeometry(90, 5, 130);
  const h16m = new THREE.MeshPhysicalMaterial({color: Ccolor});
  const h16 = new THREE.Mesh(h16g, h16m);
  h16.position.set(53, -330, 30);

  const h17g = new THREE.BoxGeometry(50, 5, 50);
  const h17m = new THREE.MeshPhysicalMaterial({color: Ccolor});
  const h17 = new THREE.Mesh(h17g, h17m);
  h17.position.set(-17, -330, 70);

  const h18g = new THREE.BoxGeometry(62, 5, 130);
  const h18m = new THREE.MeshPhysicalMaterial({color: Ccolor});
  const h18 = new THREE.Mesh(h18g, h18m);
  h18.position.set(-70, -330, 30);

  const Hana = new THREE.Group();
  Hana.add(h16);
  Hana.add(h17);
  Hana.add(h18);
  return Hana;
}

const Hana1 = h16eesh18( floorColor);
const Hana2 = h16eesh18( floorColor);
Hana1.position.y = -0.5;
Hana1.position.z = -1;
Hana2.position.set(-202, -660.5, -1);
Hana2.rotation.z = Math.PI;
scene.add(Hana1);
scene.add(Hana2);

const h19g = new THREE.BoxGeometry(1, 165, 130);
const h19m = new THREE.MeshPhysicalMaterial({color: floorColor});
const h19 = new THREE.Mesh(h19g, h19m);
h19.position.set(-100, -412.5, 29);
scene.add(h19);

var shalColor = "#bf8040";
// SHAT*****************************
for(var i = 0; i<7; i++){
  const shatg = new THREE.BoxGeometry(100, 20, 10+i*10);
  const shatm = new THREE.MeshPhysicalMaterial({color: shalColor});
  const shat = new THREE.Mesh(shatg, shatm);
  shat.position.set(150, -330-i*14, -35+i*5);
  scene.add(shat);
}
const h21g = new THREE.BoxGeometry(200, 91, 70);
const h21m = new THREE.MeshPhysicalMaterial({color: shalColor});
const h21 = new THREE.Mesh(h21g, h21m);
h21.position.set(200, -450, 0);
scene.add(h21);

for(var i = 0; i < 6; i++){
  const shat1g = new THREE.BoxGeometry(90, 20, 80+i*10);
  const shat1m = new THREE.MeshPhysicalMaterial({color: shalColor});
  const shat1 = new THREE.Mesh(shat1g, shat1m);
  shat1.position.set(255, -414+i*14, 0+i*5);
  scene.add(shat1);
}
// SHAT****************************
const h23g = new THREE.BoxGeometry(12, 100, 230);
const h23m = new THREE.MeshPhysicalMaterial({color: floorColor});
const h23 = new THREE.Mesh(h23g, h23m);
h23.position.set(205, -380, 60);
scene.add(h23);

const h231g = new THREE.BoxGeometry(100, 12, 90);
const h231m = new THREE.MeshPhysicalMaterial({color: floorColor});
const h231 = new THREE.Mesh(h231g, h231m);
h231.position.set(150, -335, 130);
scene.add(h231);

const shalg = new THREE.BoxGeometry(1010, 420, 10);
const shalm = new THREE.MeshPhysicalMaterial({
   color: shalColor
});
const shal = new THREE.Mesh(shalg, shalm);
shal.position.set(200, -286, -39);
scene.add(shal);

const h25g = new THREE.BoxGeometry(200, 250, 1);
const h25m = new THREE.MeshLambertMaterial({color: floorColor});
const h25 = new THREE.Mesh(h25g, h25m);
const h251 = new THREE.Mesh(h25g, h25m);
h25.position.set(0, 0, 227);
h251.position.set(400, 0, 227);
scene.add(h25);
scene.add(h251);

function Balcon(BColor){
  const h26g = new THREE.BoxGeometry(70, 1, 150);
  const h26m = new THREE.MeshPhysicalMaterial({color: floorColor});
  const h26 = new THREE.Mesh(h26g, h26m);
  const h261 = new THREE.Mesh(h26g, h26m);
  h26.position.set(-135, -80, 170);
  h261.position.set(-265, -80, 170);

  const h27g = new THREE.BoxGeometry(60, 1, 60);
  const h27m = new THREE.MeshPhysicalMaterial({color: floorColor});
  const h27 = new THREE.Mesh(h27g, h27m);
  h27.position.set(-200, -80, 215);

  const h28g = new THREE.BoxGeometry(150, 100, 15);
  const h28m = new THREE.MeshPhysicalMaterial({color: floorColor});
  const h28 = new THREE.Mesh(h28g, h28m);
  h28.position.set(-200, -30, 80);

  const h29g = new THREE.BoxGeometry(10, 100, 50);
  const h29m = new THREE.MeshPhysicalMaterial({color: floorColor});
  const h29 = new THREE.Mesh(h29g, h29m);
  const h291 = new THREE.Mesh(h29g, h29m);
  h29.position.set(-270, -30, 110);
  h291.position.set(-130, -30, 110);

  const h30g = new THREE.BoxGeometry(130, 10, 50);
  const h30m = new THREE.MeshPhysicalMaterial({color: floorColor});
  const h30 = new THREE.Mesh(h30g, h30m);
  h30.position.set(-200, 15, 110);

  const balcon = new THREE.Group();
  balcon.add(h26);
  balcon.add(h261);
  balcon.add(h27);
  balcon.add(h28);
  balcon.add(h29);
  balcon.add(h291);
  balcon.add(h30);
  return balcon;
}

const balcon1 = Balcon(floorColor);
const balcon2 = Balcon(floorColor);
balcon2.position.set(800, 0, 0);
scene.add(balcon1);
scene.add(balcon2);

deedshalmaterial = [
   new THREE.MeshPhysicalMaterial({color: floorColor}),
   new THREE.MeshPhysicalMaterial({color: floorColor}),
   new THREE.MeshPhysicalMaterial({color: floorColor}),
   new THREE.MeshPhysicalMaterial({color: floorColor}),
   new THREE.MeshPhysicalMaterial({color: deedshalColor}),
   new THREE.MeshPhysicalMaterial({color: floorColor}),
];

const h32g = new THREE.BoxGeometry(400, 370, 10);
const h32 = new THREE.Mesh(h32g, deedshalmaterial);

const h321g = new THREE.BoxGeometry(400, 370, 10);
const h321 = new THREE.Mesh(h321g, deedshalmaterial);
h32.position.set(-100, -310, 90);
h321.position.set(500, -310, 90);
scene.add(h32);
scene.add(h321);

//zurag
var textureLoader = new THREE.TextureLoader();

// Load the texture asynchronously
textureLoader.load('hey.jpg', function(texture) {
    // Once the texture is loaded, create the material and mesh
    const material = new THREE.MeshBasicMaterial({ map: texture });
    const geometry = new THREE.BoxGeometry(10, 1, 10);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(-80, 0, 50);
    scene.add(mesh);
});



const h33g = new THREE.BoxGeometry(50, 1, 200);
const h33m = new THREE.MeshPhysicalMaterial({color: floorColor});
const h33 = new THREE.Mesh(h33g, h33m);
const h331 = new THREE.Mesh(h33g, h33m);
h33.position.set(125, -80, 190);
h331.position.set(275, -80, 190);
scene.add(h33);
scene.add(h331);

const h34g = new THREE.BoxGeometry(100, 1, 30);
const h34m = new THREE.MeshPhysicalMaterial({color: floorColor});
const h34 = new THREE.Mesh(h34g, h34m);
const h341 = new THREE.Mesh(h34g, h34m);
h34.position.set(200, -80, 105);
h341.position.set(200, -80, 275);
scene.add(h34);
scene.add(h341);

const h35g = new THREE.BoxGeometry(1, 35, 200);
const h35m = new THREE.MeshPhysicalMaterial({color:  floorColor});
const h35 = new THREE.Mesh(h35g, h35m);
const h351 = new THREE.Mesh(h35g, h35m);

const h352g = new THREE.BoxGeometry(1, 44.5, 200);
const h352m = new THREE.MeshPhysicalMaterial({color: floorColor});
const h352 = new THREE.Mesh(h352g, h352m);
h35.position.set(300, -142.5, 190);
h351.position.set(100, -142.5, 190);
h352.position.set(100.5, -102.8, 190)
scene.add(h35);
scene.add(h351);
scene.add(h352);

const h353g = new THREE.BoxGeometry(1, 44.5, 70);
const h353m = new THREE.MeshPhysicalMaterial({color:  floorColor});
const h353 = new THREE.Mesh(h353g, h353m);
h353.position.set(300, -102.8, 260);
scene.add(h353);

const h36g = new THREE.BoxGeometry(1, 70, 120);
const h36m = new THREE.MeshPhysicalMaterial({color: floorColor});
const h36 = new THREE.Mesh(h36g, h36m);
const h361 = new THREE.Mesh(h36g, h36m);
h36.position.set(300, -195, 230);
h361.position.set(100, -195, 230);
scene.add(h36);
scene.add(h361);

const h37g = new THREE.BoxGeometry(1, 265, 195);
const h37m = new THREE.MeshPhysicalMaterial({color: floorColor});
const h37 = new THREE.Mesh(h37g, h37m);
const h371 = new THREE.Mesh(h37g, h37m);
h37.position.set(100, -362, 192);
h371.position.set(300, -362, 192);
scene.add(h37);
scene.add(h371);

const h38g = new THREE.BoxGeometry(200, 257, 10);
const h38 = new THREE.Mesh(h38g, deedshalmaterial);
h38.position.set(200, -208, 85);
scene.add(h38);

const h39g = new THREE.BoxGeometry(200, 1, 260);
const h39m = new THREE.MeshPhysicalMaterial({color: floorColor});
const h39 = new THREE.Mesh(h39g, h39m);
h39.position.set(200, -495, 160);
scene.add(h39);

function Hana(HColor){
  const h40g = new THREE.BoxGeometry(10, 250, 135);
  const h40m = new THREE.MeshPhysicalMaterial({color: HColor});
  const h40 = new THREE.Mesh(h40g, h40m);
  h40.position.set(-95, -250, 163);

  const h41g = new THREE.BoxGeometry(10, 70, 50);
  const h41m = new THREE.MeshPhysicalMaterial({color: HColor});
  const h41 = new THREE.Mesh(h41g, h41m);
  h41.position.set(-95, -410, 203);

  const h42g = new THREE.BoxGeometry(10, 60, 135);
  const h42m = new THREE.MeshPhysicalMaterial({color: HColor});
  const h42 = new THREE.Mesh(h42g, h42m);
  h42.position.set(-95, -470, 163);

  const hana = new THREE.Group();
  hana.add(h40);
  hana.add(h41);
  hana.add(h42);
  return hana;
}
const h43 = Hana(floorColor);
const h44 = Hana(floorColor);
h44.position.set(590, 0, -2);
scene.add(h43);
scene.add(h44);

const h45g = new THREE.BoxGeometry(1, 415, 150);
const h45m = new THREE.MeshPhysicalMaterial({color: floorColor});
const h45 = new THREE.Mesh(h45g, h45m);
const h451 = new THREE.Mesh(h45g, h45m);
h45.position.set(-300, -287, 170);
h451.position.set(700, -287, 170);
scene.add(h45);
scene.add(h451);

const h46g = new THREE.BoxGeometry(1, 415, 20);
const h46m = new THREE.MeshPhysicalMaterial({color: floorColor});
const h46 = new THREE.Mesh(h46g, h46m);
const h461 = new THREE.Mesh(h46g, h46m);
h46.position.set(-100, -287, 235);
h461.position.set(500, -287, 235);
scene.add(h46);
scene.add(h461);

const h47g = new THREE.BoxGeometry(200, 415, 1);
const h47m = new THREE.MeshPhysicalMaterial({color:floorColor});
const h47 = new THREE.Mesh(h47g, h47m);
const h471 = new THREE.Mesh(h47g, h47m);
h47.position.set(-200, -287, 245);
h471.position.set(600, -287, 245);
scene.add(h47);
scene.add(h471);

const h48g = new THREE.BoxGeometry(202, 1, 150);
const h48m = new THREE.MeshPhysicalMaterial({color: floorColor});
const h48 = new THREE.Mesh(h48g, h48m);
const h481 = new THREE.Mesh(h48g, h48m);
h48.position.set(-200, -495, 170);
h481.position.set(599, -495, 170);
scene.add(h48);
scene.add(h481);

const h49g = new THREE.BoxGeometry(200, 405, 1);
const h49m = new THREE.MeshPhysicalMaterial({color: floorColor});
const h49 = new THREE.Mesh(h49g, h49m);
const h491 = new THREE.Mesh(h49g, h49m);
h49.position.set(0, -298, 228);
h491.position.set(400, -298, 228);
scene.add(h49);
scene.add(h491);

const h50g = new THREE.BoxGeometry(200 , 1, 140);
const h50m = new THREE.MeshPhysicalMaterial({color: floorColor});
const h50 = new THREE.Mesh(h50g, h50m);
const h501 = new THREE.Mesh(h50g, h50m);
h50.position.set(0, -495, 165);
h501.position.set(399.5, -495, 165);
scene.add(h50);
scene.add(h501);

const h51g = new THREE.BoxGeometry(200, 415, 1);
const h51m = new THREE.MeshPhysicalMaterial({color: floorColor});
const h51 = new THREE.Mesh(h51g, h51m);
h51.position.set(200, -287, 290);
scene.add(h51);


//Haalga

function Haalga(haalgaColor) {
  const h52g = new THREE.BoxGeometry(85, 10, 110);
  const h52m = new THREE.MeshPhysicalMaterial({ color: haalgaColor });
  const h52 = new THREE.Mesh(h52g, h52m);
  h52.position.set(200, 40, 25);

  const h53g = new THREE.CylinderGeometry(3, 3, 5, 32);
  const h53m = new THREE.MeshPhysicalMaterial({ color: floorColor });
  const h53 = new THREE.Mesh(h53g, h53m);
  h53.position.set(170, 47.5, 15);

  const h54g = new THREE.SphereGeometry(5, 32, 16);
  const h54m = new THREE.MeshPhysicalMaterial({ color: floorColor });
  const h54 = new THREE.Mesh(h54g, h54m);
  h54.position.set(170, 52.5, 15);

  const doors = new THREE.Group();
  doors.add(h52);
  doors.add(h53);
  doors.add(h54);

  return doors;
}
const doorColor = "#996633";
const haalga1 = Haalga(doorColor);
haalga1.position.set(0, -120, 0);
scene.add(haalga1);

let isDoorOpen = false;

        function toggleDoor() {
            const door = haalga1.children[0];
            const bariul = haalga1.children[1];
            const bariul1 = haalga1.children[2];
            const angle = Math.PI / 2; 
            const duration = 50;

            if (isDoorOpen) {
                door.position.x -= 35;
                door.rotation.z -= angle; 

                bariul.position.x -= 71;
                bariul.position.y -= 30;
                bariul.rotation.z -= angle;

                bariul1.position.x -= 78;
                bariul1.position.y -= 25;
                bariul1.rotation.z -= angle;
            } else {
                door.position.x +=35 ;
                door.rotation.z += angle; 
                
                bariul.position.x += 71;
                bariul.position.y += 30;
                bariul.rotation.z += angle;

                bariul1.position.x += 78;
                bariul1.position.y += 25;
                bariul1.rotation.z += angle;
            }

            isDoorOpen = !isDoorOpen;

            door.animate({
                rotation: {
                    y: door.rotation.y
                }
            }, duration);
        }

        window.addEventListener("keydown", onKeyDown);

        function onKeyDown(event) {
            if (event.key === "o") {
                toggleDoor();
            }
        }

const h55g = new THREE.BoxGeometry(200, 44, 10);
const h55 = new THREE.Mesh(h55g, deedshalmaterial);
const h551 = new THREE.Mesh(h55g, deedshalmaterial);
h55.position.set(600, -103.5, 90);
h551.position.set(-200, -103.5, 90);

scene.add(h55);
scene.add(h551);
// UGAALGYN URUU 

for(var i = 0; i <= 7; i++){
  for(var j = 0; j <= 9; j++){
    const ugaalgashalg = new THREE.PlaneGeometry(20, 20);
    const ugaalgashalm = new THREE.MeshLambertMaterial({color:  0x000000});
    const ugaalgashal = new THREE.Mesh(ugaalgashalg, ugaalgashalm);
    if(i % 2 == 0){
      ugaalgashal.position.set(88 - j*40, -483 + i*20, -33.1);
    }else{
      ugaalgashal.position.set(68 - j*40, -483 + i*20, -33.1);
    }
    scene.add(ugaalgashal);
  }
}

for(var i = 0; i <= 7; i++){
  for(var j = 0; j <= 9; j++){
    const ugaalgashal1g = new THREE.PlaneGeometry(20, 20);
    const ugaalgashal1m = new THREE.MeshLambertMaterial({color: 0xffffff});
    const ugaalgashal1 = new THREE.Mesh(ugaalgashal1g, ugaalgashal1m);
    if(i % 2 == 0){
      ugaalgashal1.position.set(68 - j*40, -483 + i*20, -33.1);
    }else{
      ugaalgashal1.position.set(88 - j*40, -483 + i*20, -33.1);
    }
    scene.add(ugaalgashal1);
  }
}

//GAL TOGOONY URUU
//PSDA PSDA 
const owjuurg = new THREE.CylinderGeometry(20, 20, 3, 32);
const owjuurm = new THREE.MeshPhysicalMaterial({color: 0xffffff});
const owjuur = new THREE.Mesh(owjuurg, owjuurm);
owjuur.position.set(500, -300, 85);
owjuur.rotation.x = Math.PI/2;
scene.add(owjuur);

const owjuur1 = new THREE.Mesh(owjuurg, owjuurm);
owjuur1.position.set(200, -200, 80);
owjuur1.rotation.x = Math.PI/2;
scene.add(owjuur1);

const owjuur2 = new THREE.Mesh(owjuurg, owjuurm);
owjuur2.position.set(-100, -200, 85);
owjuur2.rotation.x = Math.PI/2;
scene.add(owjuur2);

const owjuur3 = new THREE.Mesh(owjuurg, owjuurm);
owjuur3.position.set(0, -410, 85);
owjuur3.rotation.x = Math.PI/2;
scene.add(owjuur3);

const owjuur4 = new THREE.Mesh(owjuurg, owjuurm);
owjuur4.position.set(200, -490, 245);
scene.add(owjuur4);

const owjuur5 = new THREE.Mesh(owjuurg, owjuurm);
owjuur5.position.set(400, -305, 225);
owjuur5.rotation.x = Math.PI/2;
scene.add(owjuur5);

const owjuur6 = new THREE.Mesh(owjuurg, owjuurm);
owjuur6.position.set(600, -305, 240);
owjuur6.rotation.x = Math.PI/2;
scene.add(owjuur6);

const owjuur7 = new THREE.Mesh(owjuurg, owjuurm);
owjuur7.position.set(-200, -305, 240);
owjuur7.rotation.x = Math.PI/2;
scene.add(owjuur7);

const owjuur8 = new THREE.Mesh(owjuurg, owjuurm);
owjuur8.position.set(0, -305, 225);
owjuur8.rotation.x = Math.PI/2;
scene.add(owjuur8);


const owjuur2g = new THREE.CylinderGeometry(5, 5, 3, 32);
const owjuur9 = new THREE.Mesh(owjuur2g, owjuurm);
owjuur9.position.set(150, -80, 70);
scene.add(owjuur9);


const owjuur10 = new THREE.Mesh(owjuur2g, owjuurm);
owjuur10.position.set(250, -80, 70);
scene.add(owjuur10);

const nemthanag = new THREE.BoxGeometry(60, 5, 80);
const nemthanam = new THREE.MeshPhysicalMaterial({color: floorColor});
const nemthana = new THREE.Mesh(nemthanag, nemthanam);
nemthana.position.set(-190, -330.5, 5);
scene.add(nemthana);



var galtogooshalColor = "#a6a6a6";
const galtogooshalg = new THREE.PlaneGeometry(400, 180);
const galtogooshalm = new THREE.MeshPhysicalMaterial({color: galtogooshalColor,
  transparent: true,
  opacity: 0.5, 
  roughness: 0.7,
  metalness: 0.2});
const galtogooshal = new THREE.Mesh(galtogooshalg, galtogooshalm);
galtogooshal.position.set(500, -405, -33.1);
scene.add(galtogooshal);

const galtogooshiree = new THREE.Group();

const galtogooshireetawtsang = new THREE.CylinderGeometry(40, 40, 2, 32);
const galtogooshireetawtsanm = new THREE.MeshPhysicalMaterial({
    roughness: 0,
    metalness: 0,
    color: 0XFFEA00,
    transmission: 1,
    ior: 2.33
});
const galtogooshireetawsan = new THREE.Mesh(galtogooshireetawtsang, galtogooshireetawtsanm);
galtogooshireetawsan.position.set(530, -250, 10);
galtogooshireetawsan.rotation.x = Math.PI/2;
galtogooshiree.add(galtogooshireetawsan);

const galtogooshireehulg = new THREE.CylinderGeometry(2, 2, 45, 32);
const galtogooshireehulm = new THREE.MeshPhysicalMaterial({color: blackColor});
const galtogooshireehul = new THREE.Mesh(galtogooshireehulg, galtogooshireehulm);
galtogooshireehul.position.set(530, -250, -15);
galtogooshireehul.rotation.x = Math.PI/2;
galtogooshiree.add(galtogooshireehul);

const galtogooshireesuuri1g = new THREE.CylinderGeometry(20, 1, 3, 32);
const galtogooshireesuuri1 = new THREE.Mesh(galtogooshireesuuri1g, galtogooshireehulm);
galtogooshireesuuri1.position.set(530, -250, 7.5);
galtogooshireesuuri1.rotation.x = Math.PI/2;
galtogooshiree.add(galtogooshireesuuri1);

const galtogooshireesuuri2g = new THREE.CylinderGeometry(1, 15, 3, 32);
const galtogooshireesuuri2 = new THREE.Mesh(galtogooshireesuuri2g, galtogooshireehulm);
galtogooshireesuuri2.position.set(530, -250, -33);
galtogooshireesuuri2.rotation.x = Math.PI/2;
galtogooshiree.add(galtogooshireesuuri2);

scene.add(galtogooshiree);

const tektopg = new THREE.BoxGeometry(300, 50, 3);
const tektopm = new THREE.MeshPhysicalMaterial({color: 0xffffff});
const tektop = new THREE.Mesh(tektopg, tektopm);
tektop.position.set(550, -350, 10);
scene.add(tektop);

const tekbotg = new THREE.BoxGeometry(290, 30, 43);
const tekbotm = new THREE.MeshPhysicalMaterial({color: blackColor});
const tekbot = new THREE.Mesh(tekbotg, tekbotm);
tekbot.position.set(554, -350, -14);
scene.add(tekbot);

function whiteChair(c){
    const chairtopg = new THREE.CylinderGeometry(15, 15, 2, 32);
    const chairm = new THREE.MeshPhysicalMaterial({color: 0xffffff});
    const chairtop = new THREE.Mesh(chairtopg, chairm);
    chairtop.rotation.x = Math.PI/2;
    chairtop.position.set(460, -250, -5);

    const chairtoptawtsang = new THREE.CylinderGeometry(10, 1, 3, 32);
    const chairtoptawtsanm = new THREE.MeshPhysicalMaterial({color: c});
    const chairtoptawtsan = new THREE.Mesh(chairtoptawtsang, chairtoptawtsanm);
    chairtoptawtsan.position.set(460, -250, -7.5);
    chairtoptawtsan.rotation.x = Math.PI/2;

    const chairbottawtsang = new THREE.CylinderGeometry(1, 6, 3, 32);
    const chairbottawtsan = new THREE.Mesh(chairbottawtsang, chairtoptawtsanm);
    chairbottawtsan.position.set(460, -250, -33);
    chairbottawtsan.rotation.x = Math.PI/2;

    const chairhulg = new THREE.CylinderGeometry(2, 2, 28, 32);
    const chairhul = new THREE.Mesh(chairhulg, chairtoptawtsanm);
    chairhul.position.set(460, -250, -19);
    chairhul.rotation.x = Math.PI/2;

    const chair = new THREE.Group();
    chair.add(chairtop);
    chair.add(chairtoptawtsan);
    chair.add(chairbottawtsan);
    chair.add(chairhul);
    return chair;
}

const whitechair1 = whiteChair(blackColor);
const whitechair2 = whiteChair(blackColor);
const whitechair3 = whiteChair(blackColor);
const whitechair4 = whiteChair(blackColor);

whitechair2.position.set(140, 0, 0);
whitechair3.position.set(0, -150, 5);
whitechair4.position.set(140, -150, 5);

scene.add(whitechair1);
scene.add(whitechair2);
scene.add(whitechair3);
scene.add(whitechair4);

function Shuugee(b){
  const shuugeetopg = new THREE.BoxGeometry(40, 70, 2);
  const shuugeem = new THREE.MeshPhysicalMaterial({color: b});
  const shuugeetop = new THREE.Mesh(shuugeetopg, shuugeem);
  const shuugeetop1 = new THREE.Mesh(shuugeetopg, shuugeem);
  const shuugeetop2 = new THREE.Mesh(shuugeetopg, shuugeem);
  shuugeetop.position.set(680, -420, 80);
  shuugeetop1.position.set(665, -474, 80);
  shuugeetop1.rotation.z = Math.PI/2;
  shuugeetop2.position.set(595, -474, 80);
  shuugeetop2.rotation.z = Math.PI/2;
  
  const shuugee = new THREE.Group();
  shuugee.add(shuugeetop); 
  shuugee.add(shuugeetop1);
  shuugee.add(shuugeetop2);

  return shuugee;
}

const shuugeetop = Shuugee(blackColor);
const shuugeebot = Shuugee(blackColor);

shuugeebot.position.set(0, 0, -40);
scene.add(shuugeetop);
scene.add(shuugeebot);

const shuugeehajuug = new THREE.BoxGeometry(40, 2, 42);
const shuugeehajuu1g = new THREE.BoxGeometry(41, 2, 42);
const shuugeehajuu = new THREE.Mesh(shuugeehajuug, tekbotm);
const shuugeehajuu1 = new THREE.Mesh(shuugeehajuu1g, tekbotm);
shuugeehajuu.position.set(680, -385, 60);
scene.add(shuugeehajuu);
shuugeehajuu1.position.set(559, -474, 60);
shuugeehajuu1.rotation.z = Math.PI/2;
scene.add(shuugeehajuu1);

const shhaalgag = new THREE.BoxGeometry(30, 2, 40);
const shhaalga = new THREE.Mesh(shhaalgag, tektopm);
shhaalga.position.set(575, -454, 60);
scene.add(shhaalga);
const shhaalga1 = new THREE.Mesh(shhaalgag, tektopm);
shhaalga1.position.set(610, -454, 60);
scene.add(shhaalga1);
const shhaalga2 = new THREE.Mesh(shhaalgag, tektopm);
shhaalga2.position.set(645, -454, 60);
scene.add(shhaalga2);

const shhaalga3g = new THREE.BoxGeometry(2, 67, 40);
const shhaalga3 = new THREE.Mesh(shhaalga3g, tektopm);
shhaalga3.position.set(659, -416, 60);
scene.add(shhaalga3);

const shg = new THREE.BoxGeometry(5, 2, 40);
const sh = new THREE.Mesh(shg, tekbotm);
sh.position.set(592.5, -454, 60);
scene.add(sh);

const sh1 = new THREE.Mesh(shg, tekbotm);
sh1.position.set(627.5, -454, 60);
scene.add(sh1);

const sh2 = new THREE.Mesh(shg, tekbotm);
sh2.position.set(659, -451, 60);
sh2.rotation.z = Math.PI/2;
scene.add(sh2);

const bariul1g = new THREE.BoxGeometry(1.5, 2, 5);
const bariulm = new THREE.MeshStandardMaterial({
  color: 0x808080, 
  roughness: 0.5, 
  metalness: 0.8
});
const bariul1 = new THREE.Mesh(bariul1g, bariulm);
bariul1.position.set(587, -453, 60);
scene.add(bariul1);

const bariul2 = new THREE.Mesh(bariul1g, bariulm);
bariul2.position.set(621, -453, 60);
scene.add(bariul2);

const bariul3 = new THREE.Mesh(bariul1g, bariulm);
bariul3.position.set(655, -453, 60);
scene.add(bariul3);

var whiteColor = "#ffffff";
const hurgugcg = new THREE.BoxGeometry(60, 50, 110);
const hurgugcm = new THREE.MeshPhysicalMaterial({
    color: whiteColor, 
    roughness: 0.3, 
    metalness: 0.99, 
    clearcoat: 0.1, 
    clearcoatRoughness: 0.2
});
const hurgugc = new THREE.Mesh(hurgugcg, hurgugcm);
hurgugc.position.set(335, -468, 20);
scene.add(hurgugc);

const hurgugctophaalgag = new THREE.BoxGeometry(65, 5, 80);
const hurgugctophaalga = new THREE.Mesh(hurgugctophaalgag, hurgugcm);
hurgugctophaalga.position.set(335, -441, 35);
scene.add(hurgugctophaalga);

const hurgugcbothaalgag = new THREE.BoxGeometry(65, 5, 27);
const hurgucbothaalga = new THREE.Mesh(hurgugcbothaalgag, hurgugcm);
hurgucbothaalga.position.set(335, -441, -20);
scene.add(hurgucbothaalga);

const hurgugcbariulg = new THREE.BoxGeometry(3, 1.5, 10);
const hurgugcbariulm = new THREE.MeshPhysicalMaterial({color: whiteColor});
const hurgugcbariul = new THREE.Mesh(hurgugcbariulg, hurgugcbariulm);
hurgugcbariul.position.set(360, -437, 30);
scene.add(hurgugcbariul);

//GEREL

// Uruu2
var shkawColor = "#c68c53";
var tableColor = "#996633";
function Shkaw(c){
    const shkawg = new THREE.BoxGeometry(45, 150, 120);
    const shkawm = new THREE.MeshPhysicalMaterial({color: c});
    const shkaw = new THREE.Mesh(shkawg, shkawm);
    shkaw.position.set(323, -45, 26.5);

    var shkawColor1 = "#86592d";

    const shkawhaalgag = new THREE.BoxGeometry(3, 50, 90);
    const shkawhaalgam = new THREE.MeshPhysicalMaterial({color: shkawColor1});
    const shkawhaalga = new THREE.Mesh(shkawhaalgag, shkawhaalgam);
    shkawhaalga.position.set(347, -45, 41);

    const shkawhaalga1g = new THREE.BoxGeometry(3, 48, 90);
    const shkawhaalga1 = new THREE.Mesh(shkawhaalga1g, shkawhaalgam);
    shkawhaalga1.position.set(347, 6, 41);

    const shkawhaalga2 = new THREE.Mesh(shkawhaalga1g, shkawhaalgam);
    shkawhaalga2.position.set(347, -96, 41);

    const shkawbotg = new THREE.BoxGeometry(3, 50, 28);
    const shkawbot = new THREE.Mesh(shkawbotg, shkawhaalgam);
    shkawbot.position.set(347, -45, -19);

    const shkawbot1g = new THREE.BoxGeometry(3, 48, 28);
    const shkawbot1 = new THREE.Mesh(shkawbot1g, shkawhaalgam);
    shkawbot1.position.set(347, 6, -19);

    const shkawbot2 = new THREE.Mesh(shkawbot1g, shkawhaalgam);
    shkawbot2.position.set(347, -96, -19);

    const shkawbariulg = new THREE.BoxGeometry(2, 2, 15);
    const shkawbariulm = new THREE.MeshPhysicalMaterial({color: whiteColor});
    const shkawbariul = new THREE.Mesh(shkawbariulg, shkawbariulm);
    shkawbariul.position.set(349, -78, 30);

    const shkawbariul1 = new THREE.Mesh(shkawbariulg, shkawbariulm);
    shkawbariul1.position.set(349, -25, 30);

    const shkawbariul2 = new THREE.Mesh(shkawbariulg, shkawbariulm);
    shkawbariul2.position.set(349, 25, 30);

    const shkawbariul3 = new THREE.Mesh(shkawbariulg, shkawbariulm);
    shkawbariul3.position.set(349, -45, -20);
    shkawbariul3.rotation.x = Math.PI/2;

    const shkawbariul4 = new THREE.Mesh(shkawbariulg, shkawbariulm);
    shkawbariul4.position.set(349, -95, -20);
    shkawbariul4.rotation.x = Math.PI/2;

    const shkawbariul5 = new THREE.Mesh(shkawbariulg, shkawbariulm);
    shkawbariul5.position.set(349, 5, -20);
    shkawbariul5.rotation.x = Math.PI/2;

    const shkawgroup = new THREE.Group();
    shkawgroup.add(shkaw);
    shkawgroup.add(shkawhaalga1);
    shkawgroup.add(shkawhaalga);
    shkawgroup.add(shkawhaalga2);
    shkawgroup.add(shkawbot);
    shkawgroup.add(shkawbot1);
    shkawgroup.add(shkawbot2);
    shkawgroup.add(shkawbariul);
    shkawgroup.add(shkawbariul1);
    shkawgroup.add(shkawbariul2);
    shkawgroup.add(shkawbariul3);
    shkawgroup.add(shkawbariul4);
    shkawgroup.add(shkawbariul5);

    return shkawgroup;
}

const shkaw = Shkaw(shkawColor);
scene.add(shkaw);
//PSDA PSDA
const shkaw2 = Shkaw(shkawColor);
shkaw2.position.set(0, 0, 131);
scene.add(shkaw2);

const shkaw3 = Shkaw(shkawColor);
shkaw3.position.set(-595, -150, 125);
scene.add(shkaw3);

const shkaw4 = Shkaw(shkawColor);
shkaw4.position.set(200, -150, 125);
scene.add(shkaw4);

function Table(color) {
  const tablegeo = new THREE.BoxGeometry(50, 50, 1);
  const tablemat = new THREE.MeshPhysicalMaterial({ color: color });
  const table = new THREE.Mesh(tablegeo, tablemat);
  table.position.set(0, 0, -2);
  const table1geo = new THREE.BoxGeometry(2, 2, 30);
  const table1mat = new THREE.MeshLambertMaterial({ color: color });
  const table1 = new THREE.Mesh(table1geo, table1mat);
  const table2 = new THREE.Mesh(table1geo, table1mat);
  const table3 = new THREE.Mesh(table1geo, table1mat);
  const table4 = new THREE.Mesh(table1geo, table1mat);
  table1.position.set(24, 24, -17.5);
  table2.position.set(24, -24, -17.5);
  table3.position.set(-24, -24, -17.5);
  table4.position.set(-24, 24, -17.5);
  const shiree = new THREE.Group();
  shiree.add(table);
  shiree.add(table1);
  shiree.add(table2);
  shiree.add(table3);
  shiree.add(table4);
  return shiree;
}

const Table2 = Table(tableColor);
Table2.position.set(325, 70, 0);
scene.add(Table2);
//Uruu1

const Table1 = Table(tableColor);
scene.add(Table1);

//PSDA PSDA
const Table3 = Table(tableColor);
Table3.position.set(325, 70, 130);
scene.add(Table3);

const Table4 = Table(tableColor);
Table4.position.set(-50, -160, 130);
scene.add(Table4);



// САНДАЛ
function Chair(c){
  const chairgeo = new THREE.BoxGeometry(20, 20, 1);
  const chairmat = new THREE.MeshLambertMaterial({color: c});
  const chair = new THREE.Mesh(chairgeo, chairmat);
  chair.position.set(0, 40, -15);
  const chair1geo = new THREE.BoxGeometry(1, 1, 17);
  const chair1mat = new THREE.MeshLambertMaterial({color: c});
  const chair1 = new THREE.Mesh(chair1geo, chair1mat);
  const chair2 = new THREE.Mesh(chair1geo, chair1mat);
  chair1.position.set(9.5, 30.5, -23.5);
  chair2.position.set(-9.5, 30.5, -23.5);
  const chair2geo = new THREE.BoxGeometry(1, 1, 33);
  const chair2mat = new THREE.MeshLambertMaterial({color: c});
  const chair2mesh = new THREE.Mesh(chair2geo, chair2mat);
  const chair3mesh = new THREE.Mesh(chair2geo, chair2mat);
  chair2mesh.position.set(9.5, 49.5, -14.5);
  chair3mesh.position.set(-9.5, 49.5, -14.5);
  const chairsupgeo = new THREE.BoxGeometry(20, 1, 8);
  const chairsupmat = new THREE.MeshLambertMaterial({color: c});
  const chairsup = new THREE.Mesh(chairsupgeo, chairsupmat);
  chairsup.position.set(0, 49.5, 0);
  const sandal = new THREE.Group();
  sandal.add(chair);
  sandal.add(chair1);
  sandal.add(chair2);
  sandal.add(chair2mesh);
  sandal.add(chair3mesh);
  sandal.add(chairsup);
  return sandal;
}
const Chair1 = Chair(tableColor);
const Chair2 = Chair(tableColor);
Chair2.position.set(0, -5, 0);
Chair2.rotation.z = Math.PI;
scene.add(Chair1);
scene.add(Chair2);

var buidanColor1 = "#4da6ff";
var buidanColor2 = "#0066cc";

function Buidan(c){
  const buidanbotg = new THREE.BoxGeometry(40, 120, 10);
  const buidanm = new THREE.MeshPhysicalMaterial({color: c});
  const buidanbot = new THREE.Mesh(buidanbotg, buidanm);
  buidanbot.position.set(-268, -165, -30);
  
  const buidanbot1g = new THREE.BoxGeometry(42, 120, 10);
  const buidan2m = new THREE.MeshPhysicalMaterial({color: buidanColor2});
  const buidanbot1 = new THREE.Mesh(buidanbot1g, buidan2m);
  buidanbot1.position.set(-267, -165, -20);
  
  const buidanarg = new THREE.BoxGeometry(10, 120, 50);
  const buidanar = new THREE.Mesh(buidanarg, buidanm);
  buidanar.position.set(-293, -165, -10);
  
  const buidanhajuug = new THREE.BoxGeometry(50, 10, 40);
  const buidanhajuu = new THREE.Mesh(buidanhajuug, buidanm);
  buidanhajuu.position.set(-273, -100, -15);
  
  const buidanhajuu1 = new THREE.Mesh(buidanhajuug, buidanm);
  buidanhajuu1.position.set(-273, -230, -15);

  const BuidanGroup = new THREE.Group();
  BuidanGroup.add(buidanar);
  BuidanGroup.add(buidanbot);
  BuidanGroup.add(buidanbot1);
  BuidanGroup.add(buidanhajuu);
  BuidanGroup.add(buidanhajuu1);
  return BuidanGroup;
}

const buidan = Buidan(buidanColor1);
buidan.position.set(0, -30, 0);
scene.add(buidan);

//PSDA PSDA
const buidan1 = Buidan(buidanColor1);
buidan1.position.set(600, -200, 130);
scene.add(buidan1);

const buidan2 = Buidan(buidanColor1);
buidan2.position.set(210, -100, 130);
scene.add(buidan2);

var cabinetColor = "#86592d";

function Cabinet(c){
  const cabinetg = new THREE.BoxGeometry(40, 30, 45);
  const cabinetm = new THREE.MeshPhysicalMaterial({color: c});
  const cabinet = new THREE.Mesh(cabinetg, cabinetm);
  cabinet.position.set(-200, -230, -15);
  
  const cabinettopg = new THREE.BoxGeometry(44, 32, 1);
  const cabinet1m = new THREE.MeshPhysicalMaterial({color: shkawColor});
  const cabinettop = new THREE.Mesh(cabinettopg, cabinet1m);
  cabinettop.position.set(-200, -229, 7.5);
  
  const cabinethaalgag = new THREE.BoxGeometry(35, 1, 12);
  const cabinethaalga = new THREE.Mesh(cabinethaalgag, cabinet1m);
  cabinethaalga.position.set(-200, -215, -1);
  
  const cabinethaalga1 = new THREE.Mesh(cabinethaalgag, cabinet1m);
  cabinethaalga1.position.set(-200, -215, -14);
  
  const cabinethaalga2 = new THREE.Mesh(cabinethaalgag, cabinet1m);
  cabinethaalga2.position.set(-200, -215, -27);
  
  const cabinetbariulg = new THREE.BoxGeometry(10, 2, 2);
  const cabinetbariulm = new THREE.MeshPhysicalMaterial({color: whiteColor});
  const cabinetbariul = new THREE.Mesh(cabinetbariulg, cabinetbariulm);
  cabinetbariul.position.set(-200, -214, -1);
  
  const cabinetbariul1 = new THREE.Mesh(cabinetbariulg, cabinetbariulm);
  cabinetbariul1.position.set(-200, -214, -14);
  
  const cabinetbariul2 = new THREE.Mesh(cabinetbariulg, cabinetbariulm);
  cabinetbariul2.position.set(-200, -214, -27);

  const CabinetGroup = new THREE.Group();
  CabinetGroup.add(cabinet);
  CabinetGroup.add(cabinettop);
  CabinetGroup.add(cabinethaalga);
  CabinetGroup.add(cabinethaalga1);
  CabinetGroup.add(cabinethaalga2);
  CabinetGroup.add(cabinetbariul);
  CabinetGroup.add(cabinetbariul1);
  CabinetGroup.add(cabinetbariul2);

  return CabinetGroup;
}

const cabinet = Cabinet(cabinetColor);
cabinet.rotation.z = -Math.PI/2;
cabinet.position.set(-50, -490, 0);
scene.add(cabinet);

const cabinet1 = Cabinet(cabinetColor);
cabinet1.rotation.z = -Math.PI/2;
cabinet1.position.set(-50, -303, 0);
scene.add(cabinet1);

const cabinet2 = Cabinet(cabinetColor);
cabinet2.position.set(125, 120, 0);
scene.add(cabinet2);

const cabinet3 = Cabinet(cabinetColor);
cabinet3.position.set(275, 120, 0);
scene.add(cabinet3);

//PSDA PSDA 
const cabinet4 = Cabinet(cabinetColor);
cabinet4.position.set(275, 120, 135);
scene.add(cabinet4);

const cabinet5 = Cabinet(cabinetColor);
cabinet5.position.set(125, 120, 135);
scene.add(cabinet5);

const cabinet6 = Cabinet(cabinetColor);
cabinet6.rotation.z = -Math.PI/2;
cabinet6.position.set(550, -665, 132);
scene.add(cabinet6);

const cabinet7 = Cabinet(cabinetColor);
cabinet7.rotation.z = -Math.PI/2;
cabinet7.position.set(550, -475, 132);
scene.add(cabinet7);






// SHATAR

var pointColor2 = "#262626";
var pointColor5 = "#808080";
var HologGeo = new THREE.BoxGeometry(18, 18, 1);
    var HologMat = new THREE.MeshLambertMaterial({ color: pointColor5}); 
    var Holog = new THREE.Mesh(HologGeo, HologMat);
    scene.add(Holog);
    for(var i = 0; i < 4; i++){
        for(var j = 0; j < 4; j++){
            var cellGeo = new THREE.PlaneGeometry(2, 2);
            var cellMat = new THREE.MeshLambertMaterial({ color: pointColor2});
            var cell1 = new THREE.Mesh(cellGeo, cellMat);
            cell1.position.set(-7+4*i, -7+4*j, 1);
            Holog.add(cell1);
            var cell2 = new THREE.Mesh(cellGeo, cellMat);
            cell2.position.set(-5+4*i, -5+4*j, 1);
            Holog.add(cell2);
        }
    }

// *********ХАР ТАЛ ************
    const points = [];
    points.push(new THREE.Vector2(0, 2.011));
    points.push(new THREE.Vector2(0.032, 2.009));
    points.push(new THREE.Vector2(0.075, 2.003));
    points.push(new THREE.Vector2(0.106, 1.991));
    points.push(new THREE.Vector2(0.141, 1.98));
    points.push(new THREE.Vector2(0.175, 1.96));
    points.push(new THREE.Vector2(0.21, 1.937));
    points.push(new THREE.Vector2(0.244, 1.905));
    points.push(new THREE.Vector2(0.276, 1.871));
    points.push(new THREE.Vector2(0.305, 1.825));
    points.push(new THREE.Vector2(0.325, 1.767));
    points.push(new THREE.Vector2(0.336, 1.684));
    points.push(new THREE.Vector2(0.33, 1.624));
    points.push(new THREE.Vector2(0.319, 1.563));
    points.push(new THREE.Vector2(0.296, 1.514));
    points.push(new THREE.Vector2(0.27, 1.471));
    points.push(new THREE.Vector2(0.241, 1.445));
    points.push(new THREE.Vector2(0.221, 1.428));
    points.push(new THREE.Vector2(0.239, 1.414));
    points.push(new THREE.Vector2(0.241, 1.391));
    points.push(new THREE.Vector2(0.236, 1.365));
    points.push(new THREE.Vector2(0.221, 1.351));
    points.push(new THREE.Vector2(0.241, 1.336));
    points.push(new THREE.Vector2(0.261, 1.322));
    points.push(new THREE.Vector2(0.284, 1.305));
    points.push(new THREE.Vector2(0.322, 1.29));
    points.push(new THREE.Vector2(0.356, 1.279));
    points.push(new THREE.Vector2(0.379, 1.267));
    points.push(new THREE.Vector2(0.379, 1.239));
    points.push(new THREE.Vector2(0.374, 1.213));
    points.push(new THREE.Vector2(0.319, 1.193));
    points.push(new THREE.Vector2(0.259, 1.178));
    points.push(new THREE.Vector2(0.216, 1.161));
    points.push(new THREE.Vector2(0.195, 1.126));
    points.push(new THREE.Vector2(0.19, 1.06));
    points.push(new THREE.Vector2(0.193, 0.966));
    points.push(new THREE.Vector2(0.207, 0.891));
    points.push(new THREE.Vector2(0.236, 0.813));
    points.push(new THREE.Vector2(0.259, 0.756));
    points.push(new THREE.Vector2(0.293, 0.73));
    points.push(new THREE.Vector2(0.33, 0.69));
    points.push(new THREE.Vector2(0.336, 0.641));
    points.push(new THREE.Vector2(0.356, 0.592));
    points.push(new THREE.Vector2(0.399, 0.555));
    points.push(new THREE.Vector2(0.445, 0.514));
    points.push(new THREE.Vector2(0.54, 0.477));
    points.push(new THREE.Vector2(0.58, 0.44));
    points.push(new THREE.Vector2(0.603, 0.385));
    points.push(new THREE.Vector2(0.595, 0.33));
    points.push(new THREE.Vector2(0.586, 0.293));
    points.push(new THREE.Vector2(0.618, 0.259));
    points.push(new THREE.Vector2(0.647, 0.216));
    points.push(new THREE.Vector2(0.784, 0.184));
    points.push(new THREE.Vector2(0.784, 0.011));
    for(var i = 0; i < 8; i++){
      const pawngeo = new THREE.LatheGeometry(points, 25);
      const pawnmat = new THREE.MeshLambertMaterial( {color: 0x333333, side: THREE.DoubleSide});
      const pawn = new THREE.Mesh(pawngeo, pawnmat);
      pawn.rotation.x = Math.PI/2;
      pawn.position.set(-7+i*2, -4.9, 1);
      Holog.add(pawn);
    }
//Морь байгуулах
      //Толгой
      const shape = new THREE.Shape();
      shape.moveTo(-0.494, 0.627);
      shape.lineTo(-0.492, 0.645);
      shape.lineTo(-0.47, 0.769);
      shape.lineTo(-0.396, 0.929);
      shape.lineTo(-0.31, 1.04);
      shape.lineTo(-0.186, 1.172);
      shape.lineTo(-0.073, 1.328);
      shape.lineTo(-0.027, 1.43);
      shape.lineTo(-0.008, 1.504);
      shape.lineTo(-0.002, 1.541);
      shape.lineTo(-0.041, 1.498);
      shape.lineTo(-0.111, 1.452);
      shape.lineTo(-0.199, 1.425);
      shape.lineTo(-0.307, 1.417);
      shape.lineTo(-0.361, 1.418);
      shape.lineTo(-0.413, 1.371);
      shape.lineTo(-0.489, 1.282);
      shape.lineTo(-0.554, 1.291);
      shape.lineTo(-0.612, 1.314);
      shape.lineTo(-0.661, 1.366);
      shape.lineTo(-0.689, 1.428);
      shape.lineTo(-0.683, 1.466);
      shape.lineTo(-0.624, 1.56);
      shape.lineTo(-0.499, 1.735);
      shape.lineTo(-0.435, 1.816);
      shape.lineTo(-0.41, 1.938);
      shape.lineTo(-0.283, 2.024);
      shape.lineTo(-0.356, 2.151);
      shape.lineTo(-0.23, 2.208);
      shape.lineTo(-0.229, 2.3);
      shape.lineTo(-0.059, 2.217);
      shape.lineTo(0.067, 2.198);
      shape.lineTo(0.203, 2.157);
      shape.lineTo(0.335, 2.082);
      shape.lineTo(0.45, 1.985);
      shape.lineTo(0.538, 1.874);
      shape.lineTo(0.623, 1.72);
      shape.lineTo(0.675, 1.552);
      shape.lineTo(0.685, 1.41);
      shape.lineTo(0.68, 1.299);
      shape.lineTo(0.658, 1.182);
      shape.lineTo(0.627, 1.066);
      shape.lineTo(0.591, 0.963);
      shape.lineTo(0.532, 0.785);
      shape.lineTo(0.508, 0.694);
      shape.lineTo(0.499, 0.629);
      shape.lineTo(-0.027, 0.629);
      const extrudeSettings = {
  steps : 2,
  depth : 0.5,
  bevelEnabled : true,
  bevelThickness : 0.005,
  bevelSize : 0.005,
  bevelOffset : 0,
  bevelSegments : 1
};
    const tolgoigeo  = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    const tolgoimat = new THREE.MeshLambertMaterial({ color: 0x333333});
    const tolgoi = new THREE.Mesh(tolgoigeo, tolgoimat);
    tolgoi.rotation.x = Math.PI/2;
    tolgoi.rotation.y = -Math.PI/2;
    tolgoi.position.set(-4.75, -7, 1);
    Holog.add(tolgoi);
    const tolgoi1 = new THREE.Mesh(tolgoigeo, tolgoimat);
    tolgoi1.rotation.x = Math.PI/2;
    tolgoi1.rotation.y = -Math.PI/2;
    tolgoi1.position.set(5.25, -7, 1);
    Holog.add(tolgoi1);
// Суурь
const pointsSuuri = [];
pointsSuuri.push(new THREE.Vector2(0.526, 0.624));
pointsSuuri.push(new THREE.Vector2(0.561, 0.604));
pointsSuuri.push(new THREE.Vector2(0.572, 0.567));
pointsSuuri.push(new THREE.Vector2(0.565, 0.488));
pointsSuuri.push(new THREE.Vector2(0.524, 0.461));
pointsSuuri.push(new THREE.Vector2(0.486, 0.459));
pointsSuuri.push(new THREE.Vector2(0.464, 0.413));
pointsSuuri.push(new THREE.Vector2(0.461, 0.376));
pointsSuuri.push(new THREE.Vector2(0.469, 0.349));
pointsSuuri.push(new THREE.Vector2(0.484, 0.318));
pointsSuuri.push(new THREE.Vector2(0.526, 0.292));
pointsSuuri.push(new THREE.Vector2(0.575, 0.257));
pointsSuuri.push(new THREE.Vector2(0.616, 0.221));
pointsSuuri.push(new THREE.Vector2(0.637, 0.186));
pointsSuuri.push(new THREE.Vector2(0.685, 0.176));
pointsSuuri.push(new THREE.Vector2(0.713, 0.143));
pointsSuuri.push(new THREE.Vector2(0.713, 0));
const suurigeo = new THREE.LatheGeometry(pointsSuuri, 25);
const suurimat = new THREE.MeshLambertMaterial( {color: 0x333333, side: THREE.DoubleSide});
const suuri = new THREE.Mesh(suurigeo, suurimat);
suuri.rotation.x = Math.PI/2;
suuri.position.set(-5, -7, 1);
Holog.add(suuri);
const suuri1 = new THREE.Mesh(suurigeo, suurimat);
suuri1.rotation.x = Math.PI/2;
suuri1.position.set(5, -7, 1.1);
Holog.add(suuri1);
const radius1 = 0.6;
const segments1 = 64; 
const circle1Geometry = new THREE.CircleGeometry(radius1, segments1);
const material1 = new THREE.MeshLambertMaterial({ color: 0x333333 });
const circle1Mesh = new THREE.Mesh(circle1Geometry, material1);
const circle1Mesh2 = new THREE.Mesh(circle1Geometry, material1);
circle1Mesh.position.set(-5, -7, 1.55);
circle1Mesh2.position.set(5, -7 , 1.55);
Holog.add(circle1Mesh);
Holog.add(circle1Mesh2);
// Бэрс
const pointsQueen = [];
pointsQueen.push(new THREE.Vector2(0, 2.995));
pointsQueen.push(new THREE.Vector2(0.072, 2.969));
pointsQueen.push(new THREE.Vector2(0.069, 2.897));
pointsQueen.push(new THREE.Vector2(0.113, 2.828));
pointsQueen.push(new THREE.Vector2(0.085, 2.794));
pointsQueen.push(new THREE.Vector2(0.136, 2.774));
pointsQueen.push(new THREE.Vector2(0.198, 2.733));
pointsQueen.push(new THREE.Vector2(0.262, 2.65));
pointsQueen.push(new THREE.Vector2(0.29, 2.578));
pointsQueen.push(new THREE.Vector2(0.301, 2.53));
pointsQueen.push(new THREE.Vector2(0.375, 2.545));
pointsQueen.push(new THREE.Vector2(0.447, 2.53));
pointsQueen.push(new THREE.Vector2(0.478, 2.504));
pointsQueen.push(new THREE.Vector2(0.488, 2.46));
pointsQueen.push(new THREE.Vector2(0.398, 2.357));
pointsQueen.push(new THREE.Vector2(0.321, 2.201));
pointsQueen.push(new THREE.Vector2(0.296, 2.113));
pointsQueen.push(new THREE.Vector2(0.293, 2.069));
pointsQueen.push(new THREE.Vector2(0.344, 2.069));
pointsQueen.push(new THREE.Vector2(0.383, 2.041));
pointsQueen.push(new THREE.Vector2(0.404, 1.982));
pointsQueen.push(new THREE.Vector2(0.388, 1.913));
pointsQueen.push(new THREE.Vector2(0.344, 1.879));
pointsQueen.push(new THREE.Vector2(0.195, 1.877));
pointsQueen.push(new THREE.Vector2(0.183, 1.591));
pointsQueen.push(new THREE.Vector2(0.26, 1.154));
pointsQueen.push(new THREE.Vector2(0.424, 0.774));
pointsQueen.push(new THREE.Vector2(0.514, 0.774));
pointsQueen.push(new THREE.Vector2(0.514, 0.766));
pointsQueen.push(new THREE.Vector2(0.568, 0.71));
pointsQueen.push(new THREE.Vector2(0.568, 0.609));
pointsQueen.push(new THREE.Vector2(0.537, 0.576));
pointsQueen.push(new THREE.Vector2(0.578, 0.486));
pointsQueen.push(new THREE.Vector2(0.594, 0.386));
pointsQueen.push(new THREE.Vector2(0.573, 0.244));
pointsQueen.push(new THREE.Vector2(0.638, 0.183));
pointsQueen.push(new THREE.Vector2(0.653, 0.103));
pointsQueen.push(new THREE.Vector2(0.62, 0.031));
pointsQueen.push(new THREE.Vector2(0.548, -0.005));
const queengeo = new THREE.LatheGeometry(pointsQueen, 25);
const queenmat = new THREE.MeshLambertMaterial({color : 0x333333, side: THREE.DoubleSide});
const queen = new THREE.Mesh(queengeo, queenmat);
queen.rotation.x = Math.PI/2;
queen.position.set(1, -7, 1);
Holog.add(queen);

const pointsTemee = [];
pointsTemee.push(new THREE.Vector2(0.032, 2.7));
pointsTemee.push(new THREE.Vector2(0.064, 2.652));
pointsTemee.push(new THREE.Vector2(0.048, 2.588));
pointsTemee.push(new THREE.Vector2(0.096, 2.555));
pointsTemee.push(new THREE.Vector2(0.145, 2.507));
pointsTemee.push(new THREE.Vector2(0.241, 2.411));
pointsTemee.push(new THREE.Vector2(0.305, 2.282));
pointsTemee.push(new THREE.Vector2(0.305, 2.121));
pointsTemee.push(new THREE.Vector2(0.257, 1.993));
pointsTemee.push(new THREE.Vector2(0.209, 1.864));
pointsTemee.push(new THREE.Vector2(0.193, 1.768));
pointsTemee.push(new THREE.Vector2(0.241, 1.768));
pointsTemee.push(new THREE.Vector2(0.241, 1.704));
pointsTemee.push(new THREE.Vector2(0.37, 1.704));
pointsTemee.push(new THREE.Vector2(0.37, 1.623));
pointsTemee.push(new THREE.Vector2(0.289, 1.607));
pointsTemee.push(new THREE.Vector2(0.225, 1.543));
pointsTemee.push(new THREE.Vector2(0.193, 1.511));
pointsTemee.push(new THREE.Vector2(0.177, 1.43));
pointsTemee.push(new THREE.Vector2(0.209, 1.205));
pointsTemee.push(new THREE.Vector2(0.257, 0.964));
pointsTemee.push(new THREE.Vector2(0.289, 0.804));
pointsTemee.push(new THREE.Vector2(0.37, 0.707));
pointsTemee.push(new THREE.Vector2(0.386, 0.643));
pointsTemee.push(new THREE.Vector2(0.402, 0.579));
pointsTemee.push(new THREE.Vector2(0.514, 0.434));
pointsTemee.push(new THREE.Vector2(0.514, 0.273));
pointsTemee.push(new THREE.Vector2(0.595, 0.161));
pointsTemee.push(new THREE.Vector2(0.595, 0));

const temeegeo = new THREE.LatheGeometry(pointsTemee, 25);
const temeemat = new THREE.MeshLambertMaterial({color: 0x333333, side: THREE.DoubleSide});
const temee = new THREE.Mesh(temeegeo, temeemat);
temee.rotation.x = Math.PI/2;
temee.position.set(-3, -7, 1);
Holog.add(temee)
const temee1 = new THREE.Mesh(temeegeo, temeemat);
temee1.rotation.x = Math.PI/2;
temee1.position.set(3, -7, 1);
Holog.add(temee1);
// Тэрэг
pointsRook = [];
pointsRook.push(new THREE.Vector2(0, 2.3));
pointsRook.push(new THREE.Vector2(0.156, 2.3));
pointsRook.push(new THREE.Vector2(0.156, 2.2));
pointsRook.push(new THREE.Vector2(0.3, 2.2));
pointsRook.push(new THREE.Vector2(0.3, 2.3));
pointsRook.push(new THREE.Vector2(0.489, 2.3));
pointsRook.push(new THREE.Vector2(0.489, 2.067));
pointsRook.push(new THREE.Vector2(0.444, 2.011));
pointsRook.push(new THREE.Vector2(0.4, 2));
pointsRook.push(new THREE.Vector2(0.411, 1.967));
pointsRook.push(new THREE.Vector2(0.4, 1.933));
pointsRook.push(new THREE.Vector2(0.289, 1.933));
pointsRook.push(new THREE.Vector2(0.333, 1.878));
pointsRook.push(new THREE.Vector2(0.322, 1.822));
pointsRook.push(new THREE.Vector2(0.256, 1.778));
pointsRook.push(new THREE.Vector2(0.278, 1.211));
pointsRook.push(new THREE.Vector2(0.311, 0.856));
pointsRook.push(new THREE.Vector2(0.344, 0.7));
pointsRook.push(new THREE.Vector2(0.411, 0.7));
pointsRook.push(new THREE.Vector2(0.433, 0.656));
pointsRook.push(new THREE.Vector2(0.422, 0.622));
pointsRook.push(new THREE.Vector2(0.489, 0.6));
pointsRook.push(new THREE.Vector2(0.522, 0.533));
pointsRook.push(new THREE.Vector2(0.478, 0.467));
pointsRook.push(new THREE.Vector2(0.611, 0.4));
pointsRook.push(new THREE.Vector2(0.667, 0.3));
pointsRook.push(new THREE.Vector2(0.611, 0.2));
pointsRook.push(new THREE.Vector2(0.689, 0.156));
pointsRook.push(new THREE.Vector2(0.711, 0.122));
pointsRook.push(new THREE.Vector2(0.711, 0.033));
pointsRook.push(new THREE.Vector2(0.667, 0.033));
pointsRook.push(new THREE.Vector2(0.667, 0));
 const rookgeo = new THREE.LatheGeometry(pointsRook, 25);
 const rookmat = new THREE.MeshLambertMaterial({color: 0x333333, side: THREE.DoubleSide});
 const rook = new THREE.Mesh(rookgeo, rookmat);
 rook.rotation.x = Math.PI/2;
 rook.position.set(-7, -7, 1);
 Holog.add(rook);
 const rook1 = new THREE.Mesh(rookgeo, rookmat);
 rook1.rotation.x = Math.PI/2;
 rook1.position.set(7, -7, 1);
 Holog.add(rook1);
 //Ноён
 const pointsKing = [];
pointsKing.push(new THREE.Vector2(0, 3.531));
pointsKing.push(new THREE.Vector2(0.053, 3.507));
pointsKing.push(new THREE.Vector2(0.126, 3.459));
pointsKing.push(new THREE.Vector2(0.106, 3.386));
pointsKing.push(new THREE.Vector2(0.126, 3.367));
pointsKing.push(new THREE.Vector2(0.237, 3.367));
pointsKing.push(new THREE.Vector2(0.237, 3.184));
pointsKing.push(new THREE.Vector2(0.208, 3.159));
pointsKing.push(new THREE.Vector2(0.135, 3.159));
pointsKing.push(new THREE.Vector2(0.126, 3.145));
pointsKing.push(new THREE.Vector2(0.135, 3.13));
pointsKing.push(new THREE.Vector2(0.174, 3.063));
pointsKing.push(new THREE.Vector2(0.15, 3.014));
pointsKing.push(new THREE.Vector2(0.198, 3));
pointsKing.push(new THREE.Vector2(0.217, 2.947));
pointsKing.push(new THREE.Vector2(0.314, 2.937));
pointsKing.push(new THREE.Vector2(0.401, 2.928));
pointsKing.push(new THREE.Vector2(0.43, 2.884));
pointsKing.push(new THREE.Vector2(0.42, 2.816));
pointsKing.push(new THREE.Vector2(0.391, 2.744));
pointsKing.push(new THREE.Vector2(0.261, 2.43));
pointsKing.push(new THREE.Vector2(0.295, 2.406));
pointsKing.push(new THREE.Vector2(0.304, 2.377));
pointsKing.push(new THREE.Vector2(0.295, 2.343));
pointsKing.push(new THREE.Vector2(0.256, 2.314));
pointsKing.push(new THREE.Vector2(0.256, 2.232));
pointsKing.push(new THREE.Vector2(0.329, 2.217));
pointsKing.push(new THREE.Vector2(0.377, 2.184));
pointsKing.push(new THREE.Vector2(0.367, 2.15));
pointsKing.push(new THREE.Vector2(0.415, 2.126));
pointsKing.push(new THREE.Vector2(0.459, 2.106));
pointsKing.push(new THREE.Vector2(0.493, 2.072));
pointsKing.push(new THREE.Vector2(0.469, 2.034));
pointsKing.push(new THREE.Vector2(0.406, 2));
pointsKing.push(new THREE.Vector2(0.333, 1.981));
pointsKing.push(new THREE.Vector2(0.261, 1.971));
pointsKing.push(new THREE.Vector2(0.188, 1.957));
pointsKing.push(new THREE.Vector2(0.198, 1.618));
pointsKing.push(new THREE.Vector2(0.208, 1.478));
pointsKing.push(new THREE.Vector2(0.217, 1.382));
pointsKing.push(new THREE.Vector2(0.227, 1.3));
pointsKing.push(new THREE.Vector2(0.242, 1.203));
pointsKing.push(new THREE.Vector2(0.285, 1.039));
pointsKing.push(new THREE.Vector2(0.314, 0.942));
pointsKing.push(new THREE.Vector2(0.425, 0.836));
pointsKing.push(new THREE.Vector2(0.42, 0.773));
pointsKing.push(new THREE.Vector2(0.411, 0.725));
pointsKing.push(new THREE.Vector2(0.42, 0.667));
pointsKing.push(new THREE.Vector2(0.633, 0.401));
pointsKing.push(new THREE.Vector2(0.671, 0.348));
pointsKing.push(new THREE.Vector2(0.686, 0.309));
pointsKing.push(new THREE.Vector2(0.667, 0.266));
pointsKing.push(new THREE.Vector2(0.643, 0.237));
pointsKing.push(new THREE.Vector2(0.686, 0.184));
pointsKing.push(new THREE.Vector2(0.691, 0.145));
pointsKing.push(new THREE.Vector2(0.691, 0.053));
pointsKing.push(new THREE.Vector2(0.676, 0));

const kinggeo = new THREE.LatheGeometry(pointsKing, 25);
const kingmat = new THREE.MeshLambertMaterial({color : 0x333333, side: THREE.DoubleSide});
const king = new THREE.Mesh(kinggeo, kingmat);
king.rotation.x = Math.PI/2;
king.position.set(-1, -7, 1);
Holog.add(king);

// *********ЦАГААН ТАЛ ************
    var pointColor4 = "#b3b3b3";
    for(var i = 0; i < 8; i++){
      const pawn1geo = new THREE.LatheGeometry(points, 25);
      const pawn1mat = new THREE.MeshLambertMaterial( {color: pointColor4, side: THREE.DoubleSide});
      const pawn1 = new THREE.Mesh(pawn1geo, pawn1mat);
      pawn1.rotation.x = Math.PI/2;
      pawn1.position.set(-6.8+i*2, 5.1, 1);
      pawn1.castShadow = true;
      Holog.add(pawn1);
    }
    const queen1mat = new THREE.MeshLambertMaterial({color: pointColor4, side: THREE.DoubleSide});
    const queen1 = new THREE.Mesh(queengeo, queen1mat);
    queen1.rotation.x = Math.PI/2;
    queen1.position.set(1, 7.1, 1);
    Holog.add(queen1);
    const temee2mat = new THREE.MeshLambertMaterial({color: pointColor4, side: THREE.DoubleSide});
    const temee2 = new THREE.Mesh(temeegeo, temee2mat);
    temee2.rotation.x = Math.PI/2;
    temee2.position.set(-3, 7.1, 1.1);
    Holog.add(temee2);
    const temee3 = new THREE.Mesh(temeegeo, temee2mat);
    temee3.rotation.x = Math.PI/2;
    temee3.position.set(3, 7.1, 1);
    Holog.add(temee3);
    const tolgoi2mat = new THREE.MeshLambertMaterial({color: pointColor4, side: THREE.DoubleSide});
    const tolgoi2 = new THREE.Mesh(tolgoigeo, tolgoi2mat);
    tolgoi2.rotation.x = Math.PI/2;
    tolgoi2.rotation.y = Math.PI/2;
    tolgoi2.position.set(-5.25, 7.1, 1);
    Holog.add(tolgoi2);
    const suuri2mat = new THREE.MeshLambertMaterial({color: pointColor4, side: THREE.DoubleSide});
    const suuri2 = new THREE.Mesh(suurigeo, suuri2mat);
    suuri2.rotation.x = Math.PI/2;
    suuri2.position.set(5, 7.1, 1);
    Holog.add(suuri2);
    const tolgoi3 = new THREE.Mesh(tolgoigeo, tolgoi2mat);
    tolgoi3.rotation.x = Math.PI/2;
    tolgoi3.rotation.y = Math.PI/2;
    tolgoi3.position.set(4.75, 7.1, 1);
    Holog.add(tolgoi3);
    const suuri3 = new THREE.Mesh(suurigeo, suuri2mat);
    suuri3.rotation.x = Math.PI/2;
    suuri3.position.set(-5, 7.1, 1);
    Holog.add(suuri3);
    const rook2mat = new THREE.MeshLambertMaterial({color: pointColor4, side: THREE.DoubleSide});
    const rook2 = new THREE.Mesh(rookgeo, rook2mat);
    rook2.rotation.x = Math.PI/2;
    rook2.position.set(-7, 7.1, 1);
    Holog.add(rook2);
    const rook3 = new THREE.Mesh(rookgeo, rook2mat);
    rook3.rotation.x = Math.PI/2;
    rook3.position.set(7, 7,1, 1);
    Holog.add(rook3);
    const king2mat = new THREE.MeshLambertMaterial({color: pointColor4, side: THREE.DoubleSide});
    const king2 = new THREE.Mesh(kinggeo, king2mat);
    king2.rotation.x = Math.PI/2;
    king2.position.set(-1, 7.1, 1);
    Holog.add(king2);
    const radius = 0.6;
    const segments = 64; 
    const circleGeometry = new THREE.CircleGeometry(radius, segments);
    const material = new THREE.MeshLambertMaterial({ color: pointColor4 });
    const circleMesh = new THREE.Mesh(circleGeometry, material);
    const circleMesh2 = new THREE.Mesh(circleGeometry, material);
    Holog.add(circleMesh);
    Holog.add(circleMesh2);
    circleMesh.position.set(-5, 7.1, 1.55);
    circleMesh2.position.set(5, 7.1 , 1.55);

const tomconh = new THREE.Mesh(
  new THREE.BoxGeometry(100,  1, 140),
  new THREE.MeshPhysicalMaterial({
    roughness: 0,
    metalness: 0,
    color: 0XFFEA00,
    transmission: 1,
    ior: 2.33
  })
);
tomconh.position.set(200, -80, 190);
scene.add(tomconh);

// ********Өрөөнүүдийн Гэрэл ***********
const outside1Light = createPointLight(new THREE.Vector3(150, -75, 70), 5000, 1000, 0xffffff);
const outside2Light = createPointLight(new THREE.Vector3(250, -75, 70), 5000, 1000, 0xffffff);
const room1Light = createPointLight(new THREE.Vector3(0, 0, 70), 5000, 1000, 0xffffff);
const room1exLight = createPointLight(new THREE.Vector3(-100, -200, 70), 8000, 1000, 0xffffff);
const room1ex1Light = createPointLight(new THREE.Vector3(-200, -400, 70), 3000, 1000, 0xffffff);
const room1ex2Light = createPointLight(new THREE.Vector3(0, -400, 70), 3000, 1000, 0xffffff);
const room2Light = createPointLight(new THREE.Vector3(400, 0, 70), 5000, 1000, 0xffffff);
const room2exLight = createPointLight(new THREE.Vector3(500, -300, 70), 8000, 1000, 0xffffff);
const room3Light = createPointLight(new THREE.Vector3(0, 0, 200), 5000, 1000, 0xffffff);
const room3exLight = createPointLight(new THREE.Vector3(400, 0, 200), 5000, 1000, 0xffffff);
const room4Light = createPointLight(new THREE.Vector3(400, 0, 200), 5000, 1000, 0xffffff);
const room4exLight = createPointLight(new THREE.Vector3(400, -300, 200), 5000, 1000, 0xffffff);
const balcon1Light = createPointLight(new THREE.Vector3(600, -300, 200), 5000, 1000, 0xffffff);
const balcon2Light = createPointLight(new THREE.Vector3(-200, -300, 200), 5000, 1000, 0xffffff);
const shat1Light = createPointLight(new THREE.Vector3(200, -200, 70), 5000, 1000, 0xffffff);
const shat2Light = createPointLight(new THREE.Vector3(200, -475, 250), 5000, 1000, 0xffffff);
const shat3Light = createPointLight(new THREE.Vector3(200, -200, 70), 5000, 1000, 0xffffff);

function animate() {
    requestAnimationFrame(animate);
    TWEEN.update();
    renderer.render(scene, camera);
    controls.update(0.01);
}
animate();

