
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <title>KARACHI – THE OPEN WORLD</title>

  <link rel="stylesheet" href="style.css">

  <script type="importmap">
  {
    "imports": {
      "three": "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"
    }
  }
  </script>
</head>

<body>

  <div id="loading">
    <h1>KARACHI</h1>
    <p>THE OPEN WORLD</p>
    <span>LOADING GAME...</span>
  </div>

  <div id="mainMenu" class="screen">
    <div class="menu-card">
      <div class="menu-kicker">WELCOME TO</div>
      <h1>KARACHI</h1>
      <p>THE OPEN WORLD</p>

      <button id="startButton">START GAME</button>
      <button id="continueButton">CONTINUE GAME</button>

      <div class="menu-note">
        A fictional open-world city experience
      </div>
    </div>
  </div>

  <div id="pauseMenu" class="screen hidden">
    <div class="menu-card">
      <h2>GAME PAUSED</h2>

      <button id="resumeButton">RESUME</button>
      <button id="saveButton">SAVE GAME</button>
      <button id="weatherButton">CHANGE WEATHER</button>
      <button id="customButton">CUSTOMIZE CHARACTER</button>
      <button id="mainMenuButton">MAIN MENU</button>
    </div>
  </div>

  <div id="hud">
    <div class="logo">
      KARACHI <span>THE OPEN WORLD</span>
    </div>

    <div class="mission">
      <span id="missionTitle">FREE ROAM</span>
      <span id="missionDescription">Explore the city</span>
    </div>

    <div class="stats">
      <div>HEALTH <b id="healthText">100</b></div>
      <div class="health-track">
        <div id="healthBar"></div>
      </div>

      <div>CASH <b id="cashText">Rs. 0</b></div>
      <div>WANTED <b id="wantedText">☆☆☆☆☆</b></div>
      <div>VEHICLE <b id="vehicleText">ON FOOT</b></div>
      <div>TIME <b id="timeText">DAY</b></div>
    </div>

    <div class="controls">
      WASD – MOVE / DRIVE<br>
      SHIFT – RUN / ACCELERATE<br>
      SPACE – JUMP / BRAKE<br>
      E – ENTER / EXIT / MISSION<br>
      C – CHANGE OUTFIT<br>
      MOUSE – CAMERA<br>
      ESC – PAUSE
    </div>
  </div>

  <div id="miniMap">
    <canvas id="mapCanvas" width="180" height="180"></canvas>
  </div>

  <div id="message"></div>
  <div id="crosshair">+</div>

  <div id="bottom">
    <span id="districtText">KARACHI CENTRAL</span>
    <span id="speed">WALKING</span>
  </div>

  <div id="error"></div>

  <script type="module" src="game.js"></script>

</body>
</html>
