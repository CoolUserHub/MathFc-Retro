// Math FC Retro - Pure JS Version

// Create canvas dynamically
const canvas = document.createElement('canvas');
canvas.width = 400;
canvas.height = 600;
document.body.style.background = 'black';
document.body.style.color = 'lime';
document.body.style.fontFamily = 'monospace';
canvas.style.border = '3px solid lime';
canvas.style.display = 'block';
canvas.style.margin = '20px auto';
document.body.appendChild(canvas);

const ctx = canvas.getContext('2d');

// Player
let player = { x: 180, y: 500, w: 40, h: 40 };

// Ball
let ball = { x: 200, y: 480, w: 20, h: 20, speed: 3 };

// Score & Math Problem
let score = 0;
let currentProblem = {};
let inputAnswer = '';

// Create UI elements
const scoreDiv = document.createElement('div');
scoreDiv.style.fontSize = '20px';
scoreDiv.style.textAlign = 'center';
scoreDiv.style.marginTop = '5px';
scoreDiv.innerText = 'Score: 0';
document.body.appendChild(scoreDiv);

const problemDiv = document.createElement('div');
problemDiv.style.fontSize = '24px';
problemDiv.style.textAlign = 'center';
problemDiv.style.marginTop = '10px';
document.body.appendChild(problemDiv);

// Generate random math problem
function generateProblem() {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    const op = ['+', '-', '*'][Math.floor(Math.random() * 3)];
    let answer;
    if(op === '+') answer = a + b;
    if(op === '-') answer = a - b;
    if(op === '*') answer = a * b;
    currentProblem = { text: `${a} ${op} ${b} = ?`, answer: answer };
    problemDiv.innerText = currentProblem.text;
}

// Draw player
function drawPlayer() {
    ctx.fillStyle = 'lime';
    ctx.fillRect(player.x, player.y, player.w, player.h);
}

// Draw ball
function drawBall() {
    ctx.fillStyle = 'yellow';
    ctx.fillRect(ball.x, ball.y, ball.w, ball.h);
}

// Main game loop
function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawPlayer();
    drawBall();

    // Ball moves
    ball.y -= ball.speed;

    // Ball reaches top -> new math problem
    if(ball.y < 0) {
        generateProblem();
        ball.y = 480;
    }

    requestAnimationFrame(gameLoop);
}

// Player controls
document.addEventListener('keydown', (e) => {
    if(e.key === 'ArrowLeft') player.x -= 20;
    if(e.key === 'ArrowRight') player.x += 20;
    if(e.key === 'Enter') {
        if(parseInt(inputAnswer) === currentProblem.answer){
            score += 1;
            scoreDiv.innerText = `Score: ${score}`;
            generateProblem();
            inputAnswer = '';
        } else {
            alert('Wrong! Try Again!');
            inputAnswer = '';
        }
    }
});

// Capture numeric input
document.addEventListener('keypress', (e) => {
    if(!isNaN(e.key)) inputAnswer += e.key;
});

// Start game
generateProblem();
gameLoop();
