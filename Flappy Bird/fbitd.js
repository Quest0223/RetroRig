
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

const startmenu = document.getElementById("");
const 