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
    }

}