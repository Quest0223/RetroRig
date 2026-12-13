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
     canvascontext.clrrect(0, 0, canvas.width, canvas.height);
     crtrect(0, 0, canvas.width, canvas.height, "black");
     drawwalls();
     drawfoods();
     drawgho();
     pacman.draw();
     drawscore();
     drawreli();   
};

let drawwalls = () => {
    for(let i = 0; i < map.length; i++) {
        for(let j = 0; j < map[0].length; j++) {
            if(map[i][j] == 1) {
                crtrect(
                    j * onebsz,
                    i * onebsz,
                    onebsz,
                    onebsz,
                    "#342dca"
                );

                if( j > 0 && map[i][j - 1] == 1) {
                    crtrect(
                        j * onebsz,
                        i * onebsz + walloffset,
                        wallswidth + walloffset,
                        wallswidth,
                        wallicolor
                    );
                }
                if( j < map[0].length - 1 && map[i][j + 1] ==1) {
                    crtrect(
                        j * onebsz + walloffset,
                        i * onebsz + walloffset,
                        wallswidth + walloffset,
                        wallswidth,
                        wallicolor
                    );
                }

                  if( i < map.length - 1 && map[i + 1][j] ==1) {
                    crtrect(
                        j * onebsz + walloffset,
                        i * onebsz + walloffset,
                        wallswidth ,
                        wallswidth + walloffset,
                        wallicolor
                    );
                }

                if(i > 0 && map[i -1][j] == 1) {
                     crtrect(
                        j * onebsz + walloffset,
                        i * onebsz + walloffset,
                        wallswidth,
                        wallswidth + walloffset,
                        wallicolor
                    );
                }
            }
        }
    }
};

let creategh = () => {
    ghosts = [];
    for(let i = 0; i < ghcount * 2; i++) {
        let newghs = new GHOST(
            9 * onebsz + (i % 2 == 0 ? 0 : 1) * onebsz,
            10 * onebsz + (i % 2 == 0 ? 0 : 1) * onebsz,
            onebsz,
            onebsz,
            pacman.spd / 2,
            ghostimgloc[ i % 4].x,
            ghostimgloc[ i % 4 ].y,
            124,
            116,
            6 + i
        );
        ghosts.push(newghs);
    }
};

createnewp();
creategh();
gloop();

window.addEventListener("keydown", (event) => {
    let k = event.keyCode;
    setTimeout(() => {
        if(k == 37 || k == 65) {
            pacman.nextdir = DIRECTION_LEFT;
        } else if (k ==38 || k == 87) {
            pacman.nextdir = DIRECTION_UP;
        }
        else if (k == 39 || k == 68) {
            pacman.nextdir = DIRECTION_RIGHT;

        }  else if (k == 40 || k == 83){
           pacman.nextdir = DIRECTION_DOWN;
        }
    }, 1);
});