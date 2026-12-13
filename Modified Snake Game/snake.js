const canvas = document.getElementById('gcanvas');
const context = canvas.getContext('2d');
const goverscrn = document.getElementById('gover');
const rstbtn = document.getElementById('restartbtn');

const GRIDSI = 20;
const SNAKESI = GRIDSI;
const FOODSI = GRIDSI;

let snake, food, dx, dy, blinkco;
let gpaused = false;
let score = 0;
let highs = localStorage.getItem('highs') || 0;

let currscelem = document.getElementById('currscore');
let highscelem = document.getElementById('highsccore');

function initializeg() {
    snake = [
        { x: Math.floor(canvas.width / 2 / GRIDSI) * GRIDSI, y: Math.floor(canvas.width / 2 / GRIDSI) * GRIDSI},
        { x: Math.floor(canvas.width / 2 / GRIDSI) * GRIDSI, y: (Math.floor(canvas.width / 2 / GRIDSI) + 1) * GRIDSI},
    ];

    food = {
        ...generatefpos(),
        dx: (Math.random() < 0.5 ? 1 : -1) * GRIDSI,
        dy: (Math.random() < 0.5 ? 1 : -1) * GRIDSI
     

    };

    dx = 0;
    dy = -GRIDSI;
    blinkco = 0;
    score = 0;
    currscelem.textContent = score;
    highscelem.textContent = highs;
}

initializeg();

document.addEventListener('keydown', function (event) {
    switch(event.key) {
        case 'ArrowUp':
            if(dy === 0) {
                dx = 0;
                dy = -GRIDSI;
            }
            break;
        case 'ArrowDown':
            if(dy === 0) {
                dx = 0;
                dy = GRIDSI;
            }
            break;
        case 'ArrowLeft':
            if(dx === 0) {
                dx = -GRIDSI;
                dy = 0;
            }
            break;
        case 'ArrowRight':
            if(dx === 0) {
                dx = GRIDSI;
                dy = 0;
            }
            break;
            
    }
});

function generatefpos() {
    while(true) {
        let newfpos = {
            x: Math.floor(Math.random() * canvas.width / GRIDSI) * GRIDSI,
            y: Math.floor(Math.random() * canvas.width / GRIDSI) * GRIDSI

        };

        let collwithsnake = false;
        for(let segment of snake) {
            if(segment.x === newfpos.x && segment.y === newfpos.y) {
                collwithsnake = true;
                break;
            }
        }

        if (!collwithsnake) {
            return newfpos;
        }
    }
}


function checkcoll() {
    if(snake[0].x < 0 || snake[0].x >= canvas.width ||snake[0].y < 0 || snake[0].y >= canvas.height) {
        return true;
    }

    for(let i = 1; i < snake.length; i++) {
        if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) {
            return true;

        }
    }

    return false;
}

function update() {
    if(gpaused) return;

    const head = { x: snake[0].x + dx , y: snake[0 ].y + dy };
    snake.unshift(head);

    if (checkcoll()) {
        if (score > highs) {
            highs = score;
            localStorage.setItem('highs', highs);
            highscelem.textContent = highs;

        }
        gameover();
        return;
    }

    if(head.x === food.x && head.y === food.y) {
        score++;
        currscelem.textContent = score;
        food = {
            ...generatefpos(),
             dx: (Math.random() < 0.5 ? 1 : -1) * GRIDSI,
             dy: (Math.random() < 0.5 ? 1 : -1) * GRIDSI
     

        };
        if(snake.length === (canvas.width / GRIDSI) * (canvas.height / GRIDSI)) {
            gamewin();
            return;
        }
    } else {
        snake.pop();
    }

    if(blinkco % 4 === 0) {
        food.x += food.dx;
        food.y += food.dy;

        if(food.x < 0) {
          food.dx = -food.dx;
          food.x = 0;
        }
        if(food.x >= canvas.width) {
            food.dx = -food.dx;
            food.x = canvas.width - GRIDSI;
        }
        if(food.y < 0) {
            food.dy = -food.dy;
            food.y = 0;
        }

        if (food.y >= canvas.height) {
            food.dy = -food.dy;
            food.y = canvas.height - GRIDSI;
        }
    }

    blinkco++;
    draw();
}

function drawgrid() {
    context.strokestyle = "#aaa";
    for(let i = 0; i < canvas.width; i += GRIDSI) {
        context.beginpath();
        context.moveto(0, j);
        context.lineto(canvas.width, j);
        context.stroke();
    }
}

function draw() {
    context.clearrect(0, 0, canvas.width, canvas.height);
    drawgrid();
    for(const segment of snake) {
        context.fillstyle = 'lightgreen';
        context.fillrect(segment.x, segment.y, SNAKESI, SNAKESI);
    }

    context.fillstyle = 'red';
    context.fillrect(food.x, food.y, FOODSI, FOODSI);
}

function gameover() {
    gpaused = true;
    goverscrn.style.display = 'flex';
}

function gamewin() {
    gpaused = true;
    alert("CONGRATS!YOU ARE THE WINNNER!!!");
    initializeg();
}


rstbtn.addEventListener('click', function() {
    goverscrn.style.display = 'none';
    gpaused = false;
    initializeg();
    update();
});

setInterval(update, 100);

window.addEventListener('blur', function() {
    gpaused = true;
});


window.addEventListener('focus', function() {
    gpaused = false;
    update();
});