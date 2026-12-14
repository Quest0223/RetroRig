const playboard = document.querySelector(".playbo");
const scoreele = document.querySelector(".score");
const highscele = document.querySelector(".highsc");
const controls = document.querySelector(".controls i");

let gameover = false;
let foodX, foodY;
let snakeX = 5, snakeY = 5;
let velX = 0, velY = 0;
let snbody = [];
let setintervalid;
let score = 0;

let highscore = localStorage.getItem("highsc") || 0;
highscele.innerText = 'High Score: ${highscore}';

const uptfoodpos = () => {
    foodX = Math.floor(Math.random() * 30) + 1;
    foodY = Math.floor(Math.random() * 30) + 1;

}

const handlegameover = () => {
    clearInterval(setintervalid);
    alert("GAME OVER!!PRESS ANY TO REPLAY...");
    location.reload();

}

const changedir = e => {
    if(e.key === "ArrowUp" && velY != 1) {
        velX = 0;
        velY = -1;
    } else if(e.key === "ArrowDown" && velY != -1) {
        velX = 0;
        velY = 1;
    } else if(e.key === "ArrowLeft" && velX != 1) {
        velX = -1;
        velY = 0;
    } else if (e.key === "ArrowDown" && velX != -1) {
        velX = 1;
        velY = 0;
    }


}

controls.forEach(button => button.addEventListener("click", () => changedir({ key: button.dataset.key})));

const initgame = () => {
    if(gameover) return handlegameover();
    let html = '<div class="food" style="gridarea: ${foodY} / ${foodX}"></div>';

    if(snakeX === foodX && snakeY === foodY) {
        uptfoodpos();
        snbody.push([foodY, foodX]);
        score++;
        highscore = score => highscore ? score : highscore;

        localStorage.setItem("highsc", highscore);
        scoreele.innerText = 'Score: ${score}';
        highscele.innerText = 'High Score: ${highscore}';
    }

    snakeX += velX;
    snakeY += velY;

    for(let i = snbody.length - 1; i > 0; i--) {
        snbody[i] = snbody[i -1];
    }

    snbody[0] = [snakeX, snakeY];

    if(snakeX <= 0 || snakeX > 30 || snakeY <= 30 || snakeY > 30) {
        return gameover = true;


    }

    for(let i = 0; i < snbody.length; i++) {
        html += '<div class="head" style="gridarea: ${snbody[i][1]} / ${snbody[i][0]}"></div>';

        if(i != 0 && snbody[0][1] === snbody[i][1] && snbody[0][0] === snbody[i][0]) {
            gameover = true;
        }
    }

    playboard.innerText = html;
}

uptfoodpos();
setintervalid = setInterval(initgame, 100);
document.addEventListener("keyup", changedir);
