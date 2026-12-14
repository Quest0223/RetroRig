class GHOST {
    constructor(
        x,
        y,
        width,
        height,
        spd,
        imageX,
        imageY,
        imageWIDTH,
        imageHEIGHT,
        range

    ) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.spd = spd;
        this.direction = DIRECTION_RIGHT;
        this.imageX = imageX;
        this.imageY = imageY;
        this.imageHEIGHT = imageHEIGHT;
        this.imageWIDTH = imageWIDTH;
        this.range = range;
        this.randomTI = parseInt(Math.random() * 4);
        this.tar = randomTFG[this.randomTI];
        setInterval(() => {
            this.changerandomdir();
        }, 10000);
    }

    isinrange() {
        let xdis = Math.abs(pacman.getmapX() - this.getmapX());
        let ydis = Math.abs(pacman.getmapY() - this.getmapY());
        if (
            Math.sqrt(xdis * xdis + ydis * ydis) <=
            this.range
        ) {
            return true;
        }
        return false;
    }

    changerandomdir() {
        let additon = 1;
        this.randomTI += additon;
        this.randomTI = this.randomTI % 4;
    }

    movepro() {
        if (this.isinrange()) {
            this.tar = pacman;
        } else {
            this.tar = randomTFG[this.randomTI];
        }
        this.chdirifposs();
        this.movfor();
        if(this.checkcoll()) {
            this.movbackw();
            return;
        }
    }

    movbackw() {
        switch(this.direction) {
            case 4:
                this.x -= this.spd;
                break;
            case 3:
                this.y += this.spd;
                break;

            case 2:
                this.x += this.spd;
                break;  
            case 1:
                this.y -= this.spd;
                break;
        }
    }

    movfor() {
        switch(this.direction) {
            case 4:
                this.x += this.spd;
                break;
            case 3:
                this.y -= this.spd;
                break;

            case 2:
                this.x -= this.spd;
                break;  
            case 1:
                this.y += this.spd;
                break;
        }
    }
    changerandomdir() {
        let iscolld = false;
        if(
            map[parseInt(this.y / onebsz)][parseInt(this.x / onebsz)] == 1 ||
            map[parseInt(this.y / onebsz + 0.9999)][parseInt(this.x / onebsz)] == 1 ||
            map[parseInt(this.y / onebsz)][parseInt(this.x / onebsz + 0.9999)] == 1 ||
            map[parseInt(this.y / onebsz + 0.9999)][parseInt(this.x / onebsz + 0.9999)] == 1
        ) {
            iscolld = true;

        }
        return iscolld;
    }
    chdirifposs() {
        let tempdir = this.direction;
        this.direction = this.calcndir(
            map,
            parseInt(this.target.x / onebsz),
            parseInt(this.target.y / onebsz)
        );
        if(typeof this.direction == "undefined") {
            this.direction = tempdir;
            return;
        }

        if (
            this.getmapY() != this.getmapYrs() && this.direction == DIRECTION_LEFT ||
            this.direction == DIRECTION_RIGHT
            ) {
                this.direction = DIRECTION_UP;
            }

        if (this.getmapX() != this.getmapXrs() && this.direction == DIRECTION_UP) {
            this.direction = DIRECTION_LEFT;
        }

        this.movfor();
        if(this.checkcoll()) {
            this.movbackw();
            this.direction = tempdir;
        } else{
            this.movbackw();
        }
        console.log(this.direction);
    }

    calcndir(map, destX, destY) {
        let mp = [];
        for(let i = 0; i < map.length; i++) {
            mp[i] = map[i].slice();
        }

        let queue = [
            {
                x: this.getmapX(),
                y: this.getmapY(),
                rX: this.getmapXrs(),
                tY: this.getmapYrs(),
                moves: [],
            },

        ];

        while (queue.length > 0) {
            let popd = queue.shift();
            if(popd.x == destX && popd.y == destY) {
                return popd.moves[0];

            } else {
                mp[popd.y][popd.x] = 1;
                let neilist = this.addnei(popd, mp);
                for(let i = 0; i < neilist.length; i++) {
                    queue.push(neilist[i]);
                }
            }
        }

        return 1;
    }

    addnei(popd, mp) {
        let queue = [];
        let numR = mp.length;
        let numC = mp[0].length;

        if(popd.x - 1 >= 0 && popd.x - 1 < numC && [popd.y][popd.x - 1] != 1) {
            let tempmo = popd.moves.slice();
            tempmo.push(DIRECTION_LEFT);
            queue.push({ x: popd.x - 1, y: popd.y, moves: tempmo }); 
        }
        
        if(popd.x + 1 >= 0 && popd.x + 1 < numR && [popd.y][popd.x + 1] != 1) {
            let tempmo = popd.moves.slice();
            tempmo.push(DIRECTION_RIGHT);
            queue.push({ x: popd.x + 1, y: popd.y, moves: tempmo }); 
        }

        if(popd.y - 1 >= 0 && popd.y - 1 < numC && [popd.y - 1][popd.x] != 1) {
            let tempmo = popd.moves.slice();
            tempmo.push(DIRECTION_UP);
            queue.push({ x: popd.x, y: popd.y - 1, moves: tempmo }); 
        }



         if(popd.y + 1 >= 0 && popd.y + 1 < numC && [popd.y + 1][popd.x] != 1) {
            let tempmo = popd.moves.slice();
            tempmo.push(DIRECTION_DOWN);
            queue.push({ x: popd.x, y: popd.y + 1, moves: tempmo }); 
        }
        return queue;

    }

    getmapX() {
        let mX = parseInt(this.x / onebsz);
        return mX;
    }

    getmapY() {

        let mY = parseInt(this.y / onebsz);
        return mY;
    }

    getmapXrs() {
        let mX = parseInt((this.x * 0.99 + onebsz) / onebsz);
        return mX;
    }

    getmapYrs() {
        let mY = parseInt((this.y * 0.99 + onebsz) / onebsz);
        return mY;
    }

    changeani() {
        this.currf = this.currf == this.frct ? 1 : this.currf + 1;
    }

    draw() {
        canvascontext.save();
        canvascontext.drawimg(
            ghostfr,
            this.imageX,
            this.imageY,
            this.imageWIDTH,
            this.imageHEIGHT,
            this.x,
            this.y,
            this.width,
            this.height

        );

        canvascontext.restore();
        canvascontext.beginp();
        canvascontext.strokestyle = "red";
        canvascontext.arc(this.x + onebsz / 2, this.y + onebsz /2, this.range *onebsz, 0 , Math.PI *2);
        canvascontext.stroke();
    }

}

let updateghosts = () => {
    for(let i = 0; i < ghosts.length; i++) {
        ghosts[i].movepro();
    }

};

let drawgho = () => {
    for(let i = 0; i < ghosts.length; i++) {
        ghosts[i].draw();
    }
};