const bird = document.getElementById("bird");
const game = document.getElementById("game");

let birdTop = 200;
let gravity = 2;
let isGameOver = false;
let score = 0;

// Bird falling logic
function fall() {
  if (isGameOver) return;

  birdTop += gravity;
  bird.style.top = birdTop + "px";

  if (birdTop >= 570) {
    gameOver();
  }
}

// Flap logic
document.addEventListener("keydown", () => {
  if (isGameOver) return;
  birdTop -= 40;
  bird.style.top = birdTop + "px";
});

// Pipe creation and movement
function createPipe() {
  if (isGameOver) return;

  let pipeTopHeight = Math.floor(Math.random() * 200) + 50;
  let gap = 120;
  let pipeBottomHeight = 600 - pipeTopHeight - gap;

  const pipeTop = document.createElement("div");
  pipeTop.classList.add("pipe", "pipe-top");
  pipeTop.style.height = pipeTopHeight + "px";
  pipeTop.style.left = "400px";

  const pipeBottom = document.createElement("div");
  pipeBottom.classList.add("pipe", "pipe-bottom");
  pipeBottom.style.height = pipeBottomHeight + "px";
  pipeBottom.style.left = "400px";

  game.appendChild(pipeTop);
  game.appendChild(pipeBottom);

  let pipeLeft = 400;
  const pipeInterval = setInterval(() => {
    if (isGameOver) {
      clearInterval(pipeInterval);
      return;
    }

    pipeLeft -= 2;
    pipeTop.style.left = pipeLeft + "px";
    pipeBottom.style.left = pipeLeft + "px";

    // Collision detection
    if (
      pipeLeft < 80 &&
      pipeLeft > 20 &&
      (birdTop < pipeTopHeight || birdTop > pipeTopHeight + gap)
    ) {
      gameOver();
    }

    // Remove pipes off-screen
    if (pipeLeft < -60) {
      clearInterval(pipeInterval);
      pipeTop.remove();
      pipeBottom.remove();
      score++;
      console.log("Score:", score);
    }
  }, 20);
}

// Game loop
const gameLoop = setInterval(fall, 20);
const pipeMaker = setInterval(createPipe, 1500);

// Game Over
function gameOver() {
  isGameOver = true;
  alert("Game Over! Score: " + score);
  location.reload(); // Reload to restart the game
}
