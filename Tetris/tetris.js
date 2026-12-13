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

    textali(CENTER);
    fill(255);
    nostroke();
    textsize(14);
    text("Controls:\n← ↑ →\n", 75, 155);
    text("Left and Right:\nmove side to side", 75, 230);
    text("Up:\nrotate", 75, 280);
    text("Down:\nfall faster", 75, 330);
    text("R:\nreset game", 75, 380);


    if(gameover) {
        fill(colordark);
        textsize(54);
        textali(CENTER);
        text("GameOver!!!!", 300, 270);


    }

    strokewg(3);
    stroke('#304550');
    nofill();
    rect(0, 0, innerWidth, height);

    
}

function keypressed() {
    if(keycode === 82) {
        rgame();
    }
    if(!pausegame) {
        if(keycode === LEFT_ARROW) {
            fallingp.input(LEFT_ARROW);
        } else if (keycode === RIGHT_ARROW) {
            fallingp.input(RIGHT_ARROW);

        }
        if(keycode === UP_ARROW) {
            fallingp.input(UP_ARROW);
        }
    }
}

class playp {
    constructor() {
        this.pos = createv(0, 0);
        this.rotation = 0;
        this.nextpt = Math.floor(Math.random() * 7);
        this.nextp = [];
        this.pt = [];
        this.pieces = [];
        this.orientation = [];
        this.fallen = false;

    }

    nextp() {
        this.nextpt = pseudorandom(this.pt);
        this.nextp = [];

        const points = orientp(this.nextpt, 0);
        let xx = 525, yy = 490;

        if (this.nextpt !== 0 && this.nextpt !== 3 && this.nextpt !== 5) {
            xx += (grids * 0.5);

        }

        if (this.nextpt == 5) {
            xx -= (grids * 0.5);

        }

        for(let i = 0; i < 4; i++) {
            this.nextp.push(new sq(xx + points[i][0] * grids, yy + points[i][1] * grids, this.nextpt));
        }
    }

    fall(amt) {
        if(!this.futurecoll(0, amt, this.rotation)) {
            this.addpos(0, amt);
            this.fallen;
        } else {
            if (!this.fallen) {
                pausegame = true;
                gameover = true;

            } else {
                this.commitshape();
            }
        }
    }

    resetp() {
        this.rotation = 0;
        this.fallen = false;
        this.pos.x = 330;
        this.pos.y = -60;

        this.pt = this.nextpt;

        this.nextp();
        this.newpts();
    }

    newpts() {
        const points = orientp(this.pt, this.rotation);
        this.orientation = points;
        this.pieces = [];

        for (let i = 0; i < points.length; i++) {
            this.pieces.push(new sq(this.pos.x + points[i][0] * grids, this.pos.y + points[i][1] * grids, this.pt));
        }
    }

    uptpts() {
        if(this.pieces) {
            const points = orientp(this.pt, this.rotation);
            this.orientation = points;
            for (let i = 0; i < 4; i++) {
                this.pieces[i].pos.x = this.pos.x + points[i][0] * grids;
                this.pieces[i].pos.y = this.pos.y + points[i][1] * grids;
            }
        }
    }

    addpos(x, y){
        this.pos.x += x;
        this.pos.y += y;

        if(this.pieces){
            for(let i = 0; i < 4; i++) {
                this.pieces[i].pos.x += x;
                this.pieces[i].pos.y += y;
            }
        }
    }

    futurecoll(x, y, rotation) {
        let  xx, yy, points = 0;
        if(rotation !== this.rotation) {
            points = orientp(this.pt, rotation);
        }
        for(let i = 0; i < this.pieces.length; i++) {
            if(points) {
                xx = this.pos.x + points[i][0] * grids;
                yy = this.pos.y + points[i][1] * grids;
            } else {
                xx =  this.pieces[i].pos.x + x;
                yy =  this.pieces[i].pos.y + y;

            } 
            if (xx < gameeleft || xx + grids > gameeright || yy + grids > height) {
                return true;
            }
            for(let j = 0; j < gridp.length; j++) {
                if(xx === gridp[j].pos.x) {
                    if(yy >= gridp[j].pos.y && yy < gridp[j].pos.y + gridp) {
                        return true;
                    }
                    if(yy + grids > gridp[j].pos.y && yy + grids <= gridp[j].pos.y + grids) {
                        return true;
                    }
                }
            }
        }
    }

    input(key) {
        switch(key) {
            case LEFT_ARROW:
                if(!this.futurecoll(-grids, 0, this.rotation)) {
                    this.addpos(-grids, 0);
                }
                break;
                case RIGHT_ARROW:
                    if(!this.futurecoll(grids, 0, this.rotation)) {
                        this.addpos(grids, 0);
                    }
                    break;
                    case UP_ARROW:
                        let newrotaion = this.rotation + 1;
                        if(newrotaion > 3) {
                            newrotaion = 0;
                        }
                        if(!this.futurecoll(0, 0, newrotaion)) {
                            this.rotation = newrotaion;
                            this.uptpts();
                        }
                        break;
        }
    }

    rotate() {
        this.rotation += 1;
        if(this.rotation > 3) {
            this.rotation = 0;
        }
        this.uptpts();
    }

    show() {
        for(let i = 0; i < this.pieces.length; i++) {
            this.pieces[i].show();
        }
        for(let i = 0; i < this.nextp.length; i++) {
            this.pieces[i].show();
        }
    }

    commitshape() {
        for(let i = 0; i < this.pieces.length; i++) {
            gridp.push(this.pieces[i]);

        }
        this.resetp();
        analyzeg();
    }
}

class sq{
    constructor(x, y, type) {
        this.pos = createv(x, y);
        this.type = type;
    }

    show() {
        strokewg(2);
        const colordark = '#083721'
        const colormid = colors[this.type];

        fill(colormid);
        stroke(25);
        rect(this.pos.x, this.pos.y, grids - 1, grids - 1);

        nostroke();
        fill(255);
        rect(this.pos.x + 6, this.pos.y + 6, 18, 2);
        rect(this.pos.x + 6, this.pos.y + 6, 2, 16);
        fill(25);
        rect(this.pos.x + 6, this.pos.y + 20, 18, 2);
        rect(this.pos.x + 22, this.pos.y + 6, 2, 16);
    }
}

function pseudorandom(previous) {
    let roll = Math.floor(Math.random() * 8);
    if(roll === previous || roll === 7) {
        roll = Math.floor(Math.random() * 7);
    }
    return roll;
}

function analyzeg() {
    let score = 0;
    while(chlines()) {
        score += 100;
        linesclr += 1;
        if(linesclr % 10 === 0) {
            currlvl += 1;
            if (uptecurr > 2) {
                uptecurr -= 10;
            }
        }
    }
    if(score > 100) {
        score *= 2;
    }
    currs += score;
}

function chlines() {
    for(let y = 0; y < height; y += grids) {
        let count = 0;
        for(let i = 0; i < gridp.length; i++) {
            if(gridp[i].pos.y === y) {
                count ++;
            }
        }
        if (count === 10) {
            gridp = gridp.filter(piece => piece.pos.y !== y);

            for(let i = 0; i < gridp.length; i++) {
                if(gridp[i].pos.y < y) {
                    gridp[i].pos.y += grids;
                }
            }
            return true;
        }
    }
    return false;
}


class worker{
    constructor(y, amt) {
        this.amtacl = 0;
        this.amttotal = amt;
        this.yval = y;
    }

    work() {
        if(this.amtacl < this.amttotal) {
            for(let j = 0; j < gridp.length; j++) {
                if(gridp[j].pos.y < y) {
                    gridp[j].pos.y += 5;
                }
            }
            this.amtacl += 5;
        } else {
            gridw.shift();
        }
    }
}


function rgame() {
    fallingp = new playp();
    fallingp.resetp();
    gridp = [];
    linef = [];
    gridw = [];
    currs = 0;
    currlvl = 1;
    linesclr = 0;
    ticks = 0;
    uptevery = 15;
    uptecurr = 15;
    fallspd = grids * 0.5;
    pausegame = false;
    gameover = false;
}