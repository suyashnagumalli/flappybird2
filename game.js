// Game Canvas & Context
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game States
const GameState = {
    IDLE: 'idle',
    PLAYING: 'playing',
    GAME_OVER: 'gameOver'
};

// Bird Object
const bird = {
    x: 70,
    y: canvas.height / 2,
    width: 30,
    height: 30,
    velocity: 0,
    gravity: 0.4,
    lift: -8,
    maxVelocity: 10,
    color: '#FFD700'
};

// Game Variables
let gameState = GameState.IDLE;
let score = 0;
let highScore = localStorage.getItem('flappybirdHighScore') || 0;
let pipes = [];
let pipeTimer = 0;
const pipeInterval = 90;
const pipeWidth = 60;
const pipeGap = 130;
const pipeSpeed = 3;

// DOM Elements
const scoreDisplay = document.getElementById('score');
const highScoreDisplay = document.getElementById('highScore');
const gameStatusDisplay = document.getElementById('gameStatus');
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');

// Event Listeners
document.addEventListener('keydown', handleKeyPress);
canvas.addEventListener('click', handleCanvasClick);
startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', restartGame);

// Initialize
highScoreDisplay.textContent = highScore;

// Main Game Loop
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

// Update Game State
function update() {
    if (gameState !== GameState.PLAYING) return;

    // Update bird physics
    bird.velocity += bird.gravity;
    bird.velocity = Math.min(bird.velocity, bird.maxVelocity);
    bird.y += bird.velocity;

    // Check collision with canvas boundaries
    if (bird.y + bird.height >= canvas.height || bird.y <= 0) {
        endGame();
        return;
    }

    // Generate pipes
    pipeTimer++;
    if (pipeTimer > pipeInterval) {
        generatePipe();
        pipeTimer = 0;
    }

    // Update pipes and check collisions
    for (let i = pipes.length - 1; i >= 0; i--) {
        pipes[i].x -= pipeSpeed;

        // Check if pipe passed the bird (increase score)
        if (!pipes[i].scored && pipes[i].x + pipeWidth < bird.x) {
            pipes[i].scored = true;
            score++;
            scoreDisplay.textContent = score;
        }

        // Check collision with pipes
        if (checkCollision(bird, pipes[i])) {
            endGame();
            return;
        }

        // Remove pipes that are off screen
        if (pipes[i].x + pipeWidth < 0) {
            pipes.splice(i, 1);
        }
    }
}

// Draw Game
function draw() {
    // Clear canvas
    ctx.fillStyle = 'rgba(135, 206, 235, 0.5)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw ground
    ctx.fillStyle = '#8B7355';
    ctx.fillRect(0, canvas.height - 50, canvas.width, 50);

    // Draw grass pattern
    ctx.strokeStyle = '#90EE90';
    ctx.lineWidth = 2;
    for (let i = 0; i < canvas.width; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, canvas.height - 50);
        ctx.lineTo(i + 20, canvas.height - 40);
        ctx.stroke();
    }

    // Draw bird
    drawBird();

    // Draw pipes
    ctx.fillStyle = '#2ECC71';
    ctx.strokeStyle = '#27AE60';
    ctx.lineWidth = 3;

    for (let pipe of pipes) {
        // Top pipe
        ctx.fillRect(pipe.x, 0, pipeWidth, pipe.topHeight);
        ctx.strokeRect(pipe.x, 0, pipeWidth, pipe.topHeight);

        // Bottom pipe
        ctx.fillRect(pipe.x, pipe.bottomY, pipeWidth, canvas.height - 50 - pipe.bottomY);
        ctx.strokeRect(pipe.x, pipe.bottomY, pipeWidth, canvas.height - 50 - pipe.bottomY);

        // Pipe caps
        ctx.fillRect(pipe.x - 5, pipe.topHeight - 10, pipeWidth + 10, 10);
        ctx.fillRect(pipe.x - 5, pipe.bottomY, pipeWidth + 10, 10);
    }

    // Draw game over screen
    if (gameState === GameState.GAME_OVER) {
        drawGameOverScreen();
    }
}

// Draw Bird with eyes and beak
function drawBird() {
    ctx.fillStyle = bird.color;
    ctx.beginPath();
    ctx.arc(bird.x + bird.width / 2, bird.y + bird.height / 2, bird.width / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFA500';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw eyes
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(bird.x + bird.width * 0.65, bird.y + bird.height * 0.4, 5, 0, Math.PI * 2);
    ctx.fill();

    // Draw pupil
    ctx.fillStyle = 'black';
    ctx.beginPath();
    ctx.arc(bird.x + bird.width * 0.65, bird.y + bird.height * 0.4, 3, 0, Math.PI * 2);
    ctx.fill();

    // Draw beak
    ctx.fillStyle = '#FFA500';
    ctx.beginPath();
    ctx.moveTo(bird.x + bird.width, bird.y + bird.height / 2);
    ctx.lineTo(bird.x + bird.width + 10, bird.y + bird.height / 2 - 5);
    ctx.lineTo(bird.x + bird.width + 10, bird.y + bird.height / 2 + 5);
    ctx.closePath();
    ctx.fill();
}

// Generate Pipe
function generatePipe() {
    const minHeight = 50;
    const maxHeight = canvas.height - 50 - pipeGap - 100;
    const topHeight = Math.random() * (maxHeight - minHeight) + minHeight;
    const bottomY = topHeight + pipeGap;

    pipes.push({
        x: canvas.width,
        topHeight: topHeight,
        bottomY: bottomY,
        scored: false
    });
}

// Collision Detection
function checkCollision(bird, pipe) {
    const birdLeft = bird.x;
    const birdRight = bird.x + bird.width;
    const birdTop = bird.y;
    const birdBottom = bird.y + bird.height;

    const pipeLeft = pipe.x;
    const pipeRight = pipe.x + pipeWidth;
    const topPipeBottom = pipe.topHeight;
    const bottomPipeTop = pipe.bottomY;

    // Check if bird overlaps with pipe horizontally
    if (birdRight > pipeLeft && birdLeft < pipeRight) {
        // Check vertical collision
        if (birdTop < topPipeBottom || birdBottom > bottomPipeTop) {
            return true;
        }
    }

    return false;
}

// Draw Game Over Screen
function drawGameOverScreen() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = 'white';
    ctx.font = 'bold 48px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('GAME OVER', canvas.width / 2, canvas.height / 2 - 60);

    ctx.font = '24px Arial';
    ctx.fillText(`Score: ${score}`, canvas.width / 2, canvas.height / 2);
    ctx.fillText(`High Score: ${highScore}`, canvas.width / 2, canvas.height / 2 + 40);

    ctx.font = '16px Arial';
    ctx.fillStyle = '#FFD700';
    ctx.fillText('Press SPACE or click RESTART to play again', canvas.width / 2, canvas.height / 2 + 100);
}

// Start Game
function startGame() {
    gameState = GameState.PLAYING;
    gameStatusDisplay.textContent = 'Game Running - Press SPACE to Flap!';
    startBtn.style.display = 'none';
    restartBtn.style.display = 'none';
}

// End Game
function endGame() {
    gameState = GameState.GAME_OVER;
    gameStatusDisplay.textContent = 'Game Over! Click Restart or Press SPACE';
    restartBtn.style.display = 'inline-block';

    // Update high score
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('flappybirdHighScore', highScore);
        highScoreDisplay.textContent = highScore;
    }
}

// Restart Game
function restartGame() {
    // Reset game variables
    bird.y = canvas.height / 2;
    bird.velocity = 0;
    score = 0;
    scoreDisplay.textContent = score;
    pipes = [];
    pipeTimer = 0;

    // Reset UI
    gameState = GameState.IDLE;
    gameStatusDisplay.textContent = 'Press SPACE or Click to Start';
    restartBtn.style.display = 'none';
    startBtn.style.display = 'inline-block';
}

// Handle Keyboard Input
function handleKeyPress(event) {
    if (event.code === 'Space') {
        event.preventDefault();
        if (gameState === GameState.IDLE) {
            startGame();
        } else if (gameState === GameState.PLAYING) {
            bird.velocity = bird.lift;
        } else if (gameState === GameState.GAME_OVER) {
            restartGame();
        }
    }
}

// Handle Canvas Click
function handleCanvasClick() {
    if (gameState === GameState.IDLE) {
        startGame();
    } else if (gameState === GameState.PLAYING) {
        bird.velocity = bird.lift;
    } else if (gameState === GameState.GAME_OVER) {
        restartGame();
    }
}

// Start the game loop
gameLoop();
