
import * as THREE from "three";

// GAME SCENE
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9bb5c5);
scene.fog = new THREE.Fog(0x9bb5c5, 100, 340);

const camera = new THREE.PerspectiveCamera(
  65,
  window.innerWidth / window.innerHeight,
  0.1,
  600
);

const renderer = new THREE.WebGLRenderer({
  antialias: false,
  powerPreference: "high-performance"
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
renderer.shadowMap.enabled = false;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

document.body.appendChild(renderer.domElement);

// LIGHTING
const sun = new THREE.DirectionalLight(0xffe3bd, 2.2);
sun.position.set(-80, 120, 60);
scene.add(sun);

scene.add(new THREE.HemisphereLight(0xc6e1ff, 0x65513d, 1.4));

// MATERIALS
const materials = {
  ground: new THREE.MeshStandardMaterial({color: 0x77766d}),
  road: new THREE.MeshStandardMaterial({color: 0x292d30, roughness: 0.95}),
  sidewalk: new THREE.MeshStandardMaterial({color: 0xaaa69b}),
  white: new THREE.MeshStandardMaterial({color: 0xe6dfcb}),
  window: new THREE.MeshStandardMaterial({
    color: 0x7898a5,
    roughness: 0.25,
    metalness: 0.2,
    emissive: 0x172b35
  })
};

// OBJECT HELPER
function box(w, h, d, x, y, z, material) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    material
  );

  mesh.position.set(x, y, z);
  scene.add(mesh);
  return mesh;
}

// GROUND
box(500, 1, 500, 0, -0.6, 0, materials.ground);

// MAIN ROADS
box(18, 0.12, 400, 0, 0.02, 0, materials.road);
box(400, 0.12, 18, 0, 0.02, 0, materials.road);

// SIDEWALKS
box(3, 0.3, 400, -10.5, 0.15, 0, materials.sidewalk);
box(3, 0.3, 400, 10.5, 0.15, 0, materials.sidewalk);
box(400, 0.3, 3, 0, 0.15, -10.5, materials.sidewalk);
box(400, 0.3, 3, 0, 0.15, 10.5, materials.sidewalk);

// ROAD MARKINGS
for (let i = -190; i <= 190; i += 12) {
  box(0.18, 0.025, 5, 0, 0.1, i, materials.white);
  box(5, 0.025, 0.18, i, 0.1, 0, materials.white);
}

// BUILDING MATERIALS
const buildingColors = [
  0xb7a48c,
  0xc6b8a3,
  0x9eaaa8,
  0xaaa49a,
  0xc5b6a0,
  0x8e9999
];

const buildingMaterials = buildingColors.map(color =>
  new THREE.MeshStandardMaterial({
    color,
    roughness: 0.9
  })
);

// BUILDING GENERATOR
function createBuilding(x, z, width, depth, height, material) {
  const group = new THREE.Group();

  const main = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, depth),
    material
  );

  main.position.y = height / 2;
  group.add(main);

  // Roof
  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.5, 0.5, depth + 0.5),
    new THREE.MeshStandardMaterial({color: 0x77736c})
  );

  roof.position.y = height + 0.25;
  group.add(roof);

  // Windows on front
  const windowGeo = new THREE.BoxGeometry(1.7, 1.5, 0.12);

  for (let y = 3; y < height - 2; y += 3.5) {
    for (let wx = -width / 2 + 2; wx < width / 2 - 1; wx += 3.5) {
      const win = new THREE.Mesh(windowGeo, materials.window);
      win.position.set(wx, y, depth / 2 + 0.07);
      group.add(win);
    }
  }

  // Entrance
  const door = new THREE.Mesh(
    new THREE.BoxGeometry(2, 3.2, 0.2),
    new THREE.MeshStandardMaterial({color: 0x48382e})
  );

  door.position.set(0, 1.6, depth / 2 + 0.12);
  group.add(door);

  group.position.set(x, 0, z);
  scene.add(group);
}

// CITY BLOCKS
for (let x = -85; x <= 85; x += 27) {
  for (let z = -85; z <= 85; z += 27) {
    if (Math.abs(x) < 17 || Math.abs(z) < 17) continue;

    const height = 12 + Math.random() * 30;
    const width = 17 + Math.random() * 4;
    const depth = 17 + Math.random() * 4;

    const material = buildingMaterials[
      Math.floor(Math.random() * buildingMaterials.length)
    ];

    createBuilding(x, z, width, depth, height, material);
  }
}

// STREET LIGHTS
const poleMaterial = new THREE.MeshStandardMaterial({color: 0x34383c});
const lampMaterial = new THREE.MeshBasicMaterial({color: 0xffe4a5});

for (let z = -150; z <= 150; z += 35) {
  for (const x of [-12, 12]) {
    box(0.25, 6, 0.25, x, 3, z, poleMaterial);
    box(1.5, 0.18, 0.35, x + (x < 0 ? 0.5 : -0.5), 6, z, poleMaterial);
    box(0.8, 0.15, 0.4, x + (x < 0 ? 1 : -1), 5.9, z, lampMaterial);
  }
}

// PLAYER
const player = new THREE.Group();

const skin = new THREE.MeshStandardMaterial({color: 0xb77e5b});
const shirt = new THREE.MeshStandardMaterial({color: 0x263d58});
const pants = new THREE.MeshStandardMaterial({color: 0x252525});

const torso = new THREE.Mesh(
  new THREE.BoxGeometry(0.8, 1.2, 0.45),
  shirt
);
torso.position.y = 1.65;
player.add(torso);

const head = new THREE.Mesh(
  new THREE.SphereGeometry(0.28, 16, 12),
  skin
);
head.position.y = 2.45;
player.add(head);

const limbs = [];

for (let i = -1; i <= 1; i += 2) {
  const leg = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.85, 0.32),
    pants
  );
  leg.position.set(i * 0.2, 0.45, 0);
  player.add(leg);
  limbs.push(leg);

  const arm = new THREE.Mesh(
    new THREE.BoxGeometry(0.23, 0.85, 0.25),
    shirt
  );
  arm.position.set(i * 0.53, 1.7, 0);
  player.add(arm);
  limbs.push(arm);
}

scene.add(player);
player.position.set(0, 0, 8);

// PARKED CARS
function createCar(x, z, color) {
  const car = new THREE.Group();

  const carBody = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 0.8, 4.2),
    new THREE.MeshStandardMaterial({color, metalness: 0.35, roughness: 0.4})
  );

  carBody.position.y = 0.9;
  car.add(carBody);

  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 0.8, 2),
    new THREE.MeshStandardMaterial({
      color: 0x536a78,
      metalness: 0.4,
      roughness: 0.25
    })
  );

  cabin.position.y = 1.65;
  car.add(cabin);

  const wheelMaterial = new THREE.MeshStandardMaterial({color: 0x171717});

  for (const wx of [-1.1, 1.1]) {
    for (const wz of [-1.3, 1.3]) {
      const wheel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.42, 0.25, 12),
        wheelMaterial
      );

      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(wx, 0.45, wz);
      car.add(wheel);
    }
  }

  car.position.set(x, 0, z);
  scene.add(car);
}

createCar(-5, 30, 0x8c2525);
createCar(5, -35, 0x202d44);
createCar(-5, 75, 0xaaa9a0);

// PLAYER CONTROLS
const keys = {};

let yaw = 0;
let cameraYaw = 0;
let dragging = false;
let lastX = 0;

window.addEventListener("keydown", e => {
  keys[e.key.toLowerCase()] = true;
});

window.addEventListener("keyup", e => {
  keys[e.key.toLowerCase()] = false;
});

renderer.domElement.addEventListener("pointerdown", e => {
  dragging = true;
  lastX = e.clientX;
  renderer.domElement.setPointerCapture(e.pointerId);
});

renderer.domElement.addEventListener("pointerup", () => {
  dragging = false;
});

renderer.domElement.addEventListener("pointermove", e => {
  if (!dragging) return;

  cameraYaw -= (e.clientX - lastX) * 0.004;
  lastX = e.clientX;
});

// CAMERA INITIAL POSITION
camera.position.set(0, 6, 16);

// GAME LOOP
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const delta = Math.min(clock.getDelta(), 0.05);
  const running = keys["shift"];
  const speed = running ? 11 : 5;

  let forward = 0;
  let sideways = 0;

  if (keys["w"]) forward += 1;
  if (keys["s"]) forward -= 1;
  if (keys["a"]) sideways -= 1;
  if (keys["d"]) sideways += 1;

  const moving = forward !== 0 || sideways !== 0;

  if (moving) {
    const direction = Math.atan2(sideways, forward) + cameraYaw;

    player.position.x -= Math.sin(direction) * speed * delta;
    player.position.z -= Math.cos(direction) * speed * delta;

    yaw = direction;
    player.rotation.y = yaw;

    limbs.forEach((limb, i) => {
      limb.rotation.x = Math.sin(clock.elapsedTime * 10 + i * Math.PI) * 0.5;
    });
  } else {
    limbs.forEach(limb => limb.rotation.x = 0);
  }

  // Keep player within initial city area
  player.position.x = THREE.MathUtils.clamp(player.position.x, -185, 185);
  player.position.z = THREE.MathUtils.clamp(player.position.z, -185, 185);

  // Follow camera
  const distance = 9;
  const desiredCamera = new THREE.Vector3(
    player.position.x + Math.sin(cameraYaw) * distance,
    player.position.y + 5,
    player.position.z + Math.cos(cameraYaw) * distance
  );

  camera.position.lerp(desiredCamera, 1 - Math.exp(-5 * delta));

  camera.lookAt(
    player.position.x,
    player.position.y + 1.4,
    player.position.z
  );

  document.getElementById("speed").textContent =
    moving ? (running ? "RUNNING" : "WALKING") : "STANDING";

  renderer.render(scene, camera);
}

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();

document.getElementById("loading").style.display = "none";
