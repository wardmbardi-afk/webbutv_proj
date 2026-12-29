/* global createCanvas, background, noStroke, fill, rect, text, textSize, textAlign, keyIsDown, LEFT_ARROW, RIGHT_ARROW, random, width, height, ENTER, keyCode, key, mousePressed, CENTER, TOP, LEFT */
let player={
  x: 133,
  y: 400,
  w: 35,
  h: 60,
  s: 10
};
let enemy={
  x: 100,
  y: -60,
  w: 35,
  h: 60,
  s: 12
};
let worldSpeed=8;
let carColors = ['green', 'purple', 'orange', 'pink', 'cyan', 'white'];
let enemyColor = 'red';
let lineY = -60;
let treeY = -100;
let score = 0;
let highScore = 0; // Sparar ditt bästa resultat
let gameState = 'menu'; // 'menu', 'PLAY', 'gameover'

function setup() {
  createCanvas(300, 500);
}
 
function draw() {
  background(50); // Mörkgrå asfalt 
  noStroke();

  if (gameState === "menu") {
    fill(4, 3, 72); // Ljusblå bakgrund
    rect(0, 0, width, height);
    fill (50)
    rect(0,430,300,100,)
    fill ("green")
    rect(0,450,300,100,)
    fill ("white")
    rect(28,230,250,40,40)
    fill (255, 0, 0)//red car
    rect(100,380,100,40,9)
    rect(120,360,50,40,9)
     fill(0)
    rect(155,405,35,35,100) 
    rect(105,405,35,35,100)
    fill(255)
    textSize(60)
    text("GTA 10", width / 2, height / 2 - 50);
    fill(0)
    textSize(18); 
    textAlign(CENTER, CENTER);
    text("Click or press ENTER to start", width / 2, height / 2);
  } 
  else if (gameState === "PLAY") {
    // Rita gräset
    fill(88,234,66);
    rect(0, 0, 30, height);
    rect(width - 30, 0, 30, height);

    // Rita 
    
    // Flytta och rita vägmarkeringar
    lineY += worldSpeed;
    if (lineY >= 0) {
      lineY = -40;
    }
    fill(255);
    for (let i = lineY; i < height; i += 40) {
      rect(145, i, 10, 20);
    }
    treeY += worldSpeed;
    if (treeY >= 0) {
      treeY = -100;
    }
    fill(34, 139, 34);
    for (let i = treeY; i < height; i += 100) {
      rect(3, i, 16, 40);
      rect(width - 17, i + 50, 16, 40);
    }
    fill(139, 69, 19);
    for (let i = treeY; i < height; i += 100) {
      rect(10, i + 40, 5, 10);
      rect(width - 11, i + 90, 5, 10);
    }

    // Rita spelarens bil
    drawCar(player.x, player.y, player.w, player.h, true);

    // Styr bilen med piltangenterna
    if (keyIsDown(LEFT_ARROW) && player.x > 33) {
      player.x -= player.s;
    }
    if (keyIsDown(RIGHT_ARROW) && player.x < width - player.w - 33) {
      player.x += player.s;
    }   

    // Flytta mötande bil och öka farten vid poäng
    enemy.y = enemy.y + enemy.s;
    if (enemy.y > height) {
      enemy.y = -enemy.h;
      enemy.x = random(40, width - 40 - enemy.w);
      enemyColor = random(carColors);
      score += 1;
      enemy.s += 0.25; // Ökar farten på både bil och vägmarkeringar
    }
    
    // Rita mötande bil 
    drawCar(enemy.x, enemy.y, enemy.w, enemy.h, false, enemyColor);

    // Visa poängen
    fill(255);
    textSize(18);
    textAlign(LEFT, TOP);
    text("Poäng: " + score, 30, 15);

    // Kolla kollision
    if (
      player.x < enemy.x + enemy.w &&
      player.x + player.w > enemy.x &&
      player.y < enemy.y + enemy.h &&
      player.y + player.h > enemy.y
    ) {
      // Uppdatera highscore om nuvarande poäng är högre
      if (score > highScore) {
        highScore = score;
      }
      gameState = "gameover";
    }
  }
  else if (gameState === "gameover") {
    fill(0, 0, 0, 180);
    rect(0, 0, width, height);

    fill(255);
    textSize(32);
    textAlign(CENTER, CENTER);
    text("GAME OVER", width / 2, height / 2 - 50);
    
    textSize(20);
    text("Slutpoäng: " + score, width / 2, height / 2 - 5);

    fill(255, 215, 0); // Guldgul text för highscore
    text("Highscore: " + highScore, width / 2, height / 2 + 25);

    fill(255);
    textSize(13);
    text("Klicka eller tryck ENTER för att spela igen", width / 2, height / 2 + 65);
  }
}

// Startar eller startar om med ENTER eller mellanslag
function keyPressed()  {
  if (keyCode === ENTER || key === ' ' || keyCode === 32) {
    if (gameState === "menu") {
      gameState = "PLAY";
    } else if (gameState === "gameover") {
      resetGame();
    }
  }
}

function mousePressed() {
  if (gameState === "menu") {
    gameState = "PLAY";
  } else if (gameState === "gameover") {
    resetGame();
  }
}

function resetGame() {
  player.x = 133;
  player.y = 400;
  enemy.y = -60;
  enemy.x = random(40, width - 40 - enemy.w);
  enemy.s = 12; // Återställer farten till startvärdet
  score = 0;
  gameState = "PLAY"; 
}

function drawCar(x, y, w, h, isPlayer, colorName = "red") {
  fill(isPlayer ? colorName : colorName);
  rect(x, y, w, h, 5);
  fill(isPlayer ? 200 : 255, isPlayer ? 0 : 255, isPlayer ? 0 : 255);
  rect(x + 2, y + h - 10, 10, 5);
  rect(x + w - 12, y + h - 10, 10, 5);
  fill(0, 0, 255);
  rect(x + 4, y + 22, w - 8, h - 40, 5);
}