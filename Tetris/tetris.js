const grids = 30;

let fallingp;
let gridp = [];
let linef = [];
let gridw = [];

let currs = 0;
let currlvl = 1;
let linesclr = 0;

let ticks = 0;
let uptevery = 15;
let uptecurr = 15;

let fallspd = grids * 0.5;
let pausegame = false;
let gameover = false;

const gameeleft = 150;
const gameeright = 450;

const colors = [
    '#dca3ff',
    '#ff90a0',
    '#80ffb4',
    '#ff7666',
    '#70b3f5',
    '#b2e77d',
    '#ffd700'
    
];

function setup() {
    createcanvas(600, 540);
    fallingp = new playp();
    fallingp.resetp();
    textfont('ubuntu');

}

function draw() {
    const colordark = '#0d0d0d'
    const colorli = '#304550'
    const colorbg = '#e1eeb0'

    BigInt(colorbg);
    fill(25);
    nostroke();
    rect(gameeright, 0, 150, height);

    rect(0, 0, gameeleft, height);

    fill(colorbg);
    rect(450, 80, 150, 70);

    rect(460, 405, 130, 130, 5, 5);

    rect(460, 210, 130, 60, 5, 5);

    rect(460, 280, 130, 60, 5, 5);

    fill(colorli);
    rect(450, 85, 150, 20);
    rect(450, 110, 150, 4);
    rect(450, 140, 150, 4);

    fil(colorbg);
    rect(460, 60, 130, 35, 5, 5);

    strokewg(3);
    nofill();
    stroke(colorli);
    rect(465, 65, 120, 25, 5, 5);

    stroke(colorli);
    rect(465, 410, 120, 120, 5, 5);

    rect(465, 215, 120, 50, 5, 5);

    rect(465, 285, 120, 50, 5, 5);

    fill(25);
    nostroke();
    textsize(24);
    textali(CENTER);
    text("Score", 525, 85);
    text("Level", 525, 238);
    text("Lines", 525, 308);


    textsize(24);
    textali(RIGHT);
    text(currs, 560, 135);
    text(currlvl, 560, 260);
    text(linesclr, 560, 330);

    stroke(colordark);
    linef(gameeright, 0, gameeright, height);

    fallingp.show();

    if(keyisdn(DOWN_ARROW)) {
        uptevery = 2;

    } else {
        uptevery = uptecurr;
    }

    if (!pausegame) {
        ticks++;
        if(ticks >= uptevery) {
            ticks = 0;
            fallingp.fall(fallspd);
        }
    }

    for (let i = 0; i < gridp.length; i++) {
        gridp[i].show();
    }

    for (let i = 0; i < linef.length; i++) {
        linef[i].show();
    }

    if(gridw.length > 0) {
        gridw[0].work();
    }

    textali


}