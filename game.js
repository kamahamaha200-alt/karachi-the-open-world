
import * as THREE from "three";

// ==========================================
// KARACHI - THE OPEN WORLD
// COMPLETE GAME VERSION 2
// ==========================================

// SCENE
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

scene.add(
  new THREE.HemisphereLight(0xc6e1ff, 0x65513d, 1.4)
);

// MATERIALS
const materials = {
  ground: new THREE.MeshStandardMaterial({ color: 0x77766d }),
  road: new THREE.MeshStandardMaterial({
    color: 0x292d30,
    roughness: 0.95
  }),
  sidewalk: new THREE.MeshStandardMaterial({ color: 0xaaa69b }),
  white: new THREE.MeshStandardMaterial({ color: 0xe6dfcb }),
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

// ROADS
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

// BUILDINGS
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

function createBuilding(x, z, width, depth, height, material) {
  const group = new THREE.Group();

  const main = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, depth),
    material
  );

  main.position.y = height / 2;
  group.add(main);

  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.5, 0.5, depth + 0.5),
    new THREE.MeshStandardMaterial({ color: 0x77736c })
  );

  roof.position.y = height + 0.25;
  group.add(roof);

  const windowGeo = new THREE.BoxGeometry(1.7, 1.5, 0.12);

  for (let y = 3; y < height - 2; y += 3.5) {
    for (let wx = -width / 2 + 2; wx < width / 2 - 1; wx += 3.5) {
      const win = new THREE.Mesh(windowGeo, materials.window);
      win.position.set(wx, y, depth / 2 + 0.07);
      group.add(win);
    }
  }

  const door = new THREE.Mesh(
    new THREE.BoxGeometry(2, 3.2, 0.2),
    new THREE.MeshStandardMaterial({ color: 0x48382e })
  );

  door.position.set(0, 1.6, depth / 2 + 0.12);
  group.add(door);

  group.position.set(x, 0, z);
  scene.add(group);
}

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
const poleMaterial = new THREE.MeshStandardMaterial({ color: 0x34383c });
const lampMaterial = new THREE.MeshBasicMaterial({ color: 0xffe4a5 });

for (let z = -150; z <= 150; z += 35) {
  for (const x of [-12, 12]) {
    box(0.25, 6, 0.25, x, 3, z, poleMaterial);
    box(
      1.5, 0.18, 0.35,
      x + (x < 0 ? 0.5 : -0.5),
      6, z, poleMaterial
    );
    box(
      0.8, 0.15, 0.4,
      x + (x < 0 ? 1 : -1),
      5.9, z, lampMaterial
    );
  }
}

// ==========================================
// PLAYER CHARACTER
// ==========================================

const player = new THREE.Group();

const skin = new THREE.MeshStandardMaterial({ color: 0xb77e5b });
const shirt = new THREE.MeshStandardMaterial({ color: 0x263d58 });
const pants = new THREE.MeshStandardMaterial({ color: 0x252525 });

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

// ==========================================
// NORMAL PARKED CARS
// ==========================================

function createCar(x, z, color) {
  const car = new THREE.Group();

  const carBody = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 0.8, 4.2),
    new THREE.MeshStandardMaterial({
      color,
      metalness: 0.35,
      roughness: 0.4
    })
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

  const wheelMaterial = new THREE.MeshStandardMaterial({
    color: 0x171717
  });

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

  return car;
}

createCar(-5, 30, 0x8c2525);
createCar(5, -35, 0x202d44);
createCar(-5, 75, 0xaaa9a0);

// ==========================================
// GAME HUD
// ==========================================

const hud = document.createElement("div");

hud.style.cssText = `
  position:fixed;
  top:18px;
  left:18px;
  width:225px;
  padding:15px;
  background:rgba(8,12,18,0.88);
  border:1px solid rgba(255,255,255,0.2);
  border-radius:10px;
  color:white;
  font-family:Arial,sans-serif;
  z-index:1000;
  box-sizing:border-box;
  pointer-events:none;
`;

hud.innerHTML = `
  <div style="font-size:18px;font-weight:bold;letter-spacing:1px">
    KARACHI
  </div>

  <div style="font-size:11px;color:#b9c4cf;margin-bottom:14px">
    THE OPEN WORLD
  </div>

  <div style="font-size:13px;margin-bottom:7px">
    HEALTH: <span id="healthText">100</span> / 100
  </div>

  <div style="height:12px;background:#414141;border-radius:10px;overflow:hidden">
    <div id="healthBar"
      style="height:100%;width:100%;background:#25c96b;transition:width .2s">
    </div>
  </div>

  <div style="margin-top:14px;font-size:13px">
    POLICE WANTED: <span id="wantedText">0</span> / 5
  </div>

  <div id="wantedStars" style="color:#ffcf45;font-size:19px;margin-top:3px">
    ☆ ☆ ☆ ☆ ☆
  </div>

  <div style="margin-top:12px;font-size:12px;color:#c4d1df">
    STATUS: <span id="playerStatus">NORMAL</span>
  </div>

  <div id="gameMessage"
    style="margin-top:12px;font-size:12px;color:#ffdf83;line-height:1.5">
  </div>
`;

document.body.appendChild(hud);

// ==========================================
// GAME STATE
// ==========================================

let health = 100;
let wantedLevel = 0;
let lastDamageTime = -10;
let wantedTimer = 0;
let isJumping = false;
let verticalVelocity = 0;
let jumpStartHeight = 0;
let gameOver = false;

const clock = new THREE.Clock();

function showMessage(message, duration = 2500) {
  const element = document.getElementById("gameMessage");

  element.textContent = message;

  window.clearTimeout(showMessage.timeout);

  showMessage.timeout = window.setTimeout(() => {
    element.textContent = "";
  }, duration);
}

function updateHUD() {
  document.getElementById("healthText").textContent =
    Math.ceil(health);

  document.getElementById("healthBar").style.width =
    health + "%";

  document.getElementById("healthBar").style.background =
    health > 60 ? "#25c96b" :
    health > 30 ? "#ffb52e" : "#ef3333";

  document.getElementById("wantedText").textContent =
    wantedLevel;

  document.getElementById("wantedStars").textContent =
    "★ ".repeat(wantedLevel) + "☆ ".repeat(5 - wantedLevel);

  document.getElementById("playerStatus").textContent =
    health <= 30 ? "LOW HEALTH" : "NORMAL";
}

// ==========================================
// HEALTH AND DAMAGE
// ==========================================

function damagePlayer(amount) {
  if (gameOver) return;

  const now = clock.elapsedTime;

  if (now - lastDamageTime < 1.2) return;

  lastDamageTime = now;

  health = Math.max(0, health - amount);

  updateHUD();

  if (health <= 0) {
    respawnPlayer();
  }
}

function respawnPlayer() {
  gameOver = true;

  health = 100;
  wantedLevel = 0;
  wantedTimer = 0;

  player.position.set(0, 0, 8);
  player.rotation.set(0, 0, 0);

  verticalVelocity = 0;
  isJumping = false;
  jumpStartHeight = 0;

  policeCars.forEach((police, index) => {
    police.object.position.set(
      index === 0 ? 0 : index * 5,
      0,
      -45 - index * 10
    );
  });

  npcs.forEach(npc => {
    npc.object.position.set(
      npc.startX,
      0,
      npc.startZ
    );
  });

  updateHUD();
  showMessage("PLAYER RESPAWNED - HEALTH RESTORED", 3000);

  window.setTimeout(() => {
    gameOver = false;
  }, 1000);
}

// ==========================================
// JUMP AND FALL DAMAGE
// ==========================================

function handleJump(delta) {
  if (keys[" "] && !isJumping && !gameOver) {
    isJumping = true;
    jumpStartHeight = player.position.y;
    verticalVelocity = 8;
  }

  if (!isJumping) return;

  player.position.y += verticalVelocity * delta;
  verticalVelocity -= 22 * delta;

  if (player.position.y <= 0) {
    player.position.y = 0;
    isJumping = false;
    verticalVelocity = 0;

    const fallHeight = player.position.y - jumpStartHeight;

    // A normal small jump does not cause damage.
    if (Math.abs(fallHeight) > 5) {
      damagePlayer(Math.min(70, Math.round(Math.abs(fallHeight) * 5)));
      showMessage("FALL DAMAGE!");
    }
  }
}

// ==========================================
// NPC SYSTEM
// ==========================================

const npcs = [];

function createNPC(x, z) {
  const npc = new THREE.Group();

  const npcMaterial = new THREE.MeshStandardMaterial({
    color: [
      0x9b593c,
      0x354e65,
      0x77704a,
      0x555555
    ][Math.floor(Math.random() * 4)]
  });

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.65, 1.2, 0.4),
    npcMaterial
  );

  body.position.y = 1.3;
  npc.add(body);

  const npcHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.23, 12, 10),
    skin
  );

  npcHead.position.y = 2.05;
  npc.add(npcHead);

  npc.position.set(x, 0, z);
  scene.add(npc);

  npcs.push({
    object: npc,
    startX: x,
    startZ: z,
    direction: Math.random() * Math.PI * 2,
    speed: 1 + Math.random() * 1.2,
    hitCooldown: 0
  });
}

for (let i = 0; i < 12; i++) {
  createNPC(
    -25 + Math.random() * 50,
    -60 + Math.random() * 120
  );
}

function updateNPCs(delta) {
  npcs.forEach(npc => {
    const obj = npc.object;

    npc.hitCooldown = Math.max(0, npc.hitCooldown - delta);

    obj.position.x +=
      Math.sin(npc.direction) * npc.speed * delta;

    obj.position.z +=
      Math.cos(npc.direction) * npc.speed * delta;

    if (Math.random() < 0.005) {
      npc.direction = Math.random() * Math.PI * 2;
    }

    const distance = obj.position.distanceTo(player.position);

    // Fictional NPC contact interaction
    if (distance < 1.1 && npc.hitCooldown <= 0) {
      damagePlayer(5);
      npc.hitCooldown = 2;

      wantedLevel = Math.min(5, wantedLevel + 1);
      wantedTimer = 30;

      updateHUD();
      showMessage("POLICE ALERT!");
    }
  });
}

// ==========================================
// POLICE VEHICLES
// ==========================================

const policeCars = [];

function createPoliceCar(x, z) {
  const police = new THREE.Group();

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(2.3, 0.8, 4.4),
    new THREE.MeshStandardMaterial({
      color: 0xe8e8e8,
      metalness: 0.3,
      roughness: 0.45
    })
  );

  body.position.y = 0.9;
  police.add(body);

  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(1.85, 0.8, 2.1),
    new THREE.MeshStandardMaterial({
      color: 0x182d43,
      roughness: 0.3
    })
  );

  cabin.position.y = 1.55;
  police.add(cabin);

  const wheelMaterial = new THREE.MeshStandardMaterial({
    color: 0x111111
  });

  for (const wx of [-1.15, 1.15]) {
    for (const wz of [-1.35, 1.35]) {
      const wheel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.4, 0.4, 0.25, 12),
        wheelMaterial
      );

      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(wx, 0.45, wz);
      police.add(wheel);
    }
  }

  const redLight = new THREE.Mesh(
    new THREE.BoxGeometry(0.65, 0.18, 0.3),
    new THREE.MeshBasicMaterial({ color: 0xff0000 })
  );

  redLight.position.set(-0.4, 2.05, 0);
  police.add(redLight);

  const blueLight = new THREE.Mesh(
    new THREE.BoxGeometry(0.65, 0.18, 0.3),
    new THREE.MeshBasicMaterial({ color: 0x0066ff })
  );

  blueLight.position.set(0.4, 2.05, 0);
  police.add(blueLight);

  police.position.set(x, 0, z);
  scene.add(police);

  policeCars.push({
    object: police,
    red: redLight,
    blue: blueLight,
    speed: 9
  });
}

createPoliceCar(0, -45);
createPoliceCar(-25, 0);

// Police patrol and chase
function updatePolice(delta) {
  policeCars.forEach((police, index) => {
    const car = police.object;

    const distance = car.position.distanceTo(player.position);
    const active = wantedLevel > 0;

    police.red.visible =
      active && Math.sin(clock.elapsedTime * 12) > 0;

    police.blue.visible =
      active && Math.sin(clock.elapsedTime * 12) <= 0;

    if (active && distance > 4) {
      const direction = new THREE.Vector3(
        player.position.x - car.position.x,
        0,
        player.position.z - car.position.z
      ).normalize();

      car.position.addScaledVector(
        direction,
        police.speed * delta
      );

      car.rotation.y = Math.atan2(
        -direction.x,
        -direction.z
      );
    } else if (!active) {
      // Simple patrol movement
      car.position.x += Math.sin(clock.elapsedTime * 0.3 + index) * delta;
    }

    if (active && distance < 2.8) {
      damagePlayer(5);
    }
  });

  if (wantedLevel > 0) {
    wantedTimer -= delta;

    if (wantedTimer <= 0) {
      wantedLevel = 0;
      updateHUD();
      showMessage("POLICE SEARCH ENDED");
    }
  }
}

// ==========================================
// PLAYER CONTROLS
// ==========================================

const keys = {};

let yaw = 0;
let cameraYaw = 0;
let dragging = false;
let lastX = 0;

window.addEventListener("keydown", e => {
  keys[e.key.toLowerCase()] = true;

  if (
    e.code === "Space" ||
    e.key.startsWith("Arrow")
  ) {
    e.preventDefault();
  }
});

window.addEventListener("keyup", e => {
  keys[e.key.toLowerCase()] = false;
});

window.addEventListener("blur", () => {
  Object.keys(keys).forEach(key => {
    keys[key] = false;
  });

  dragging = false;
});

renderer.domElement.addEventListener("pointerdown", e => {
  dragging = true;
  lastX = e.clientX;
  renderer.domElement.setPointerCapture(e.pointerId);
});

renderer.domElement.addEventListener("pointerup", () => {
  dragging = false;
});

renderer.domElement.addEventListener("pointercancel", () => {
  dragging = false;
});

renderer.domElement.addEventListener("pointermove", e => {
  if (!dragging) return;

  cameraYaw -= (e.clientX - lastX) * 0.004;
  lastX = e.clientX;
});

// ==========================================
// CAMERA
// ==========================================

camera.position.set(0, 6, 16);

// ==========================================
// MAIN GAME LOOP
// ==========================================

function animate() {
  requestAnimationFrame(animate);

  const delta = Math.min(clock.getDelta(), 0.05);

  if (!gameOver) {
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
      const direction =
        Math.atan2(sideways, forward) + cameraYaw;

      player.position.x -=
        Math.sin(direction) * speed * delta;

      player.position.z -=
        Math.cos(direction) * speed * delta;

      yaw = direction;
      player.rotation.y = yaw;

      limbs.forEach((limb, i) => {
        limb.rotation.x =
          Math.sin(clock.elapsedTime * 10 + i * Math.PI) * 0.5;
      });
    } else {
      limbs.forEach(limb => {
        limb.rotation.x = 0;
      });
    }

    // Jumping
    handleJump(delta);

    // City boundaries
    player.position.x = THREE.MathUtils.clamp(
      player.position.x,
      -185,
      185
    );

    player.position.z = THREE.MathUtils.clamp(
      player.position.z,
      -185,
      185
    );

    // NPCs
    updateNPCs(delta);

    // Police
    updatePolice(delta);

    // Speed display
    const speedElement = document.getElementById("speed");

    if (speedElement) {
      speedElement.textContent =
        moving ? (running ? "RUNNING" : "WALKING") : "STANDING";
    }
  }

  // Camera follow
  const distance = 9;

  const desiredCamera = new THREE.Vector3(
    player.position.x + Math.sin(cameraYaw) * distance,
    player.position.y + 5,
    player.position.z + Math.cos(cameraYaw) * distance
  );

  camera.position.lerp(
    desiredCamera,
    1 - Math.exp(-5 * delta)
  );

  camera.lookAt(
    player.position.x,
    player.position.y + 1.4,
    player.position.z
  );

  renderer.render(scene, camera);
}

// ==========================================
// WINDOW RESIZE
// ==========================================

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  );

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 1.5)
  );
});

// ==========================================
// START GAME
// ==========================================

updateHUD();
animate();

const loading = document.getElementById("loading");

if (loading) {
  loading.style.display = "none";
}

showMessage("WELCOME TO KARACHI", 4000);
