
const board = document.getElementById("board");
const context = document.getContext("2d");

const boardwidth = 360;
const boardheight = 640;

const birdwidth = 34;
const birdheight = 24;

const bird = {
    x: boardwidth / 8 ,
    y: boardheight / 2 ,
    width: birdwidth,
    height: birdheight
};

const birdimg = new Image();
birdimg.src = "./assets/flappybird.png";

const pipewidth = 64;
const pipeheight = 512;

let parray = [];

const tpipeimg = new Image();
tpipeimg.src = "./assets/toppipe.png";

const bpipeimg = new Image();
bpipeimg.src = "./assets/bottompipe.png";

const gravity = 0.4;
const jumppo = -6;
const pipespd = -2;

let velY = 0;

let gamestrtd = false;
let gameover = false;
let score = 0;
let highsc = Number(localStorage.getItem("fbirdhighsc")) || 0;
let pipetimer = 0;
const pipeinterval = 90;

const startmenu = document.getElementById("strtm");
const gameovermenu = document.getElementById("govermn");
const highscoretext = document.getElementById("highsc");
const finalscoretext = document.getElementById("fscore");
const bestscoretext = document.getElementById("bstscr");

highscoretext.textContent = highsc;


const wingso = new Audio("./assets/sfx_wing.wav");
const hitso = new Audio("./assets/sfx_hit.wav");
const pointso = new Audio("./assets/sfx_point.wav");
const dieso = new Audio("./assets/sfx_die.wav");
const swooso = new Audio("./assets/sfx_swooshing.wav");

function playsound(sound) {
    sound.currti = 0;
    sound.play().catch(() => {});
}

function startgame() {
    bird.y = boardheight / 2;
    velY = 0;

    parray = [];
    pipetimer = 0;
    score = 0;

    gameover = false;
    gamestrtd = true;

    startmenu.classList.add("hidden");
    gameovermenu.classList.add("hidden");

    playsound(swooso);
}

function movebird() {
    if(!gamestrtd || gameover) {
        return;
    }
    velY = jumppo;

    playsound(wingso);
}

function placepipes() {
    const randompY = -pipeheight / 4 - Math.random() * (pipeheight / 2);

    const openingspace = boardheight / 4;

    const toppipe = {
        x: boardwidth,
        y: randompY,
        width: pipewidth,
        height: pipeheight,
        img: tpipeimg,
        passed: false
    };

    const bottompipe = {
        x: boardwidth,
        y: randompY + pipeheight + openingspace,
        width: pipewidth,
        height: pipeheight,
        img: bpipeimg,
        passed: false
    };

    parray.push(toppipe);
    parray.push(bottompipe);
}

function detectcoll(a, b) {

    return(
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

function updatehighscore() {
    if(score > highsc) {
        highsc = score;
        localStorage.setItem("fbirdhighsc", highsc);
        highscoretext.textContent = highsc;
    }
}

function endgame() {
    if(gameover) {
        return;
    }

    gameover = true;
    gamestrtd = false;

    playsound(hitso);
    playsound(dieso);

    updatehighscore();

    finalscoretext.textContent = score;
    bestscoretext.textContent = highsc;

    gameovermenu.classList.remove("hidden");
}

function drawbird() {
    if(birdimg.complete && birdimg.naturalWidth > 0) {
        context.drawimg(
            birdimg,
            bird.x,
            bird.y,
            bird.width,
            bird.height
        );
    }
}

function drawpipes() {
    for(let pipe of parray) {
        context.drawimg(
            pipe.img,
            pipe.x,
            pipe.y,
            pipe.width,
            pipe.height
        );
    }
}

function update() {

    requestAnimationFrame(update);

    context.clearRect(
        0,
        0,
        boardwidth,
        boardheight
    );

    drawbird();

    if(!gamestrtd || gameover) {
        return;
    }

    velY += gravity;
    bird.y += velY;

    if(bird.y < 0) {
        bird.y = 0;
        velY = 0;
    }

    if(bird.y + bird.height > boardheight) {

        endgame();
        return;
    }
    pipetimer++;

    if(pipetimer >= pipeinterval) {
        placepipes();
        pipetimer = 0;
    }

    for(let pipe of parray) {
        pipe.x += pipespd;

        if(
            pipe.img === bpipeimg &&
            !pipe.passed &&
            bird.x > pipe.x + pipe.width
        ) {

            pipe.passed = true;
            score++;

            playsound(pointso);
            updatehighscore();

        }

        if(detectcoll(bird, pipe)) {
            endgame();
            return;
        }
    }

    drawpipes();

    while(
        parray.length > 0 &&
        parray[0].x + pipewidth < 0
    ) {

        parray.shift();

    }

    context.fillstyle = "white";
    context.font = "40px sans-serif";
    context.filltext(score, 10, 45);


}

document.getElementById("stbtn").addEventListener("click", startgame);

document.getElementById("rtsrtbtn").addEventListener("click", startgame);

document.addEventListener("keydown", function(event) {

    if(event.code === "Space" || event.code === "ArrowUp" || event.code === "keyX") {
        event.preventDefault();

        if(event.repeat) {
            return;
        }

        if(!gamestrtd && !gameover) {
            startgame();
            movebird()
        } else {
            movebird();
        }
    }
});

board.addEventListener("pointerdown", function() {
    movebird();
});

update();