const canvas = document.getElementById("canvas");
const canvascontext = canvas.getContext("2d");
const pacmanfr = document.getElementById("animation");
const ghostfr = document.getElementById("ghosts");

let crtrect = (x, y, width, height, color) => {
    canvascontext.fillstyle = color;
    canvascontext.fillrect(x, y, width, height);
};

const DIRECTION_RIGHT = 4;
const DIRECTION_LEFT = 3;
const DIRECTION_UP = 2;
const DIRECTION_DOWN = 1;
let lives = 5;
let ghcount = 4;
let ghostimgloc = [
    { x: 0, y: 0 },
    { x: 176, y: 0},
    { x: 0, y: 121},
    { x: 176, y: 121},
];

let fps = 30
let pacman;
let onebsz = 20;
let score = 0;
let ghosts = [];
let wallswidth = onebsz / 1.6;
let walloffset = (onebsz - wallswidth) / 2;
let wallicolor = "black";

let map =[
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1],
    [1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1],
    [1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1],
    [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1],
    [1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1],
    [1, 2, 2, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 2, 2, 1],
    [1, 1, 1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1, 1, 1, 1, 1],
    [0, 0, 0, 0, 1, 2, 1, 2, 2, 2, 2, 2, 2, 2, 1, 2, 1, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 2, 1, 2, 1, 1, 2, 1, 1, 2, 1, 2, 1, 1, 1, 1, 1],
    [2, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 2, 2],
    [1, 1, 1, 1, 1, 2, 1, 2, 1, 2, 2, 2, 1, 2, 1, 2, 1, 1, 1, 1, 1],
    [0, 0, 0, 0, 1, 2, 1, 2, 1, 1, 1, 1, 1, 2, 1, 2, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 2, 1, 2, 2, 2, 2, 2, 2, 2, 1, 2, 1, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 1],
    [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1],
    [1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1],
    [1, 2, 2, 2, 1, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 1, 2, 2, 2, 1],
    [1, 1, 2, 2, 1, 2, 1, 2, 1, 1, 1, 1, 1, 2, 1, 2, 1, 2, 2, 1, 1],
    [1, 2, 2, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 2, 2, 1],
    [1, 2, 1, 1, 1, 1, 1, 1, 1, 2, 1, 2, 1, 1, 1, 1, 1, 1, 1, 2, 1],
    [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
];

let randomTFG = [
    { x: 1 * onebsz, y: 1 * onebsz},
    { x: 1 * onebsz, y: (map.length - 2)* onebsz},
    { x: (map[0].length -2) * onebsz, y: onebsz},
    {
        x: (map[0].length - 2) * onebsz,
        y: (map.length - 2) * onebsz,

    },
];

let createnewp = () =>  {
    pacman = new PACMAN(
        onebsz,
        onebsz,
        onebsz,
        onebsz,
        onebsz / 5
    );
};

let gloop = () => {
    update();
    draw();
};

let gameint = setInterval(gloop, 1000 /fps);

let restartPandG = () => {
    createnewp();
    creategh();
};

let onghcoll = () => {
    lives--;
    restartPandG();
    if(lives == 0) {

    }
};

let update = () => {
    pacman.movepro();
    pacman.eat();
    updateghosts();

    if(pacman.checkghcoll(ghosts)) {
        onghcoll();
    }
};

let drawfoods = () => {
    for(let i = 0; i < map.length; i++) {
        for(let j = 0; j < map[0].length; j++) {
            if(map[i][j] == 2) {
                crtrect(
                    j * onebsz + onebsz / 3,
                    i * onebsz + onebsz / 3,
                    onebsz / 3,
                    onebsz / 3,
                    "#feb897"
                );
            }
        }
    }
};

let drawreli = () => {
    canvascontext.font = "20px Emulogic";
    canvascontext.fillstyle = "white";
    canvascontext.filltext("Lives: ", 220, onebsz * (map.length + 1));

    for(let i = 0; i < lives; i++) {
        canvascontext.drawimg(
            pacmanfr,
            2 * onebsz,
            0,
            onebsz,
            onebsz,
            350 * i + onebsz,
            onebsz * map.length + 2,
            onebsz,
            onebsz
        );
    }
};

let drawscore = () => {
      canvascontext.font = "20px Emulogic";
    canvascontext.fillstyle = "white";
    canvascontext.filltext(
        "Score: " + score,
        0,
        onebsz * (map.length + 1)
    );
};

let draw = () => {
    
}