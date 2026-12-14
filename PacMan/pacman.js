class PACMAN{
    constructor(x, y, width, height, spd) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.spd = spd;
        this.direction = 4;
        this.nextdir = 4;
        this.frct = 7;
        this.currf = 1;
        setInterval(() => {
            this.changeani();
        }, 100);
    }

    movepro() {
        this.chdirifposs();
        this.movfor();
        if(this.checkcoll()) {
            this.movbackw();
            return;
        }
    }

    eat() {
        for(let i = 0; i < map.length; i++) {
            for(let j = 0; j < map[0].length; j++) {
                if(map[i][j] == 2 && this.getmapX() == j && this.getmapY == i) {
                    map[i][j] = 3;
                    score++;

                }
            }
        }
    }

    movbackw() {
          switch(this.direction) {
            case DIRECTION_RIGHT:
                this.x -= this.spd;
                break;
            case DIRECTION_UP:
                this.y += this.spd;
                break;

            case DIRECTION_LEFT:
                this.x += this.spd;
                break;  
            case DIRECTION_DOWN:
                this.y -= this.spd;
                break;
        }
    }
    movepro() {
         switch(this.direction) {
            case DIRECTION_RIGHT:
                this.x += this.spd;
                break;
            case DIRECTION_UP:
                this.y -= this.spd;
                break;

            case DIRECTION_LEFT:
                this.x -= this.spd;
                break;  

            case DIRECTION_DOWN:
                this.y += this.spd;
                break;
        }
    }
    checkcoll() {
        iscolld = false;
        if(map[parseInt(this.y / onebsz)][parseInt(this.x / onebsz)] == 1 ||
            map[parseInt(this.y / onebsz + 0.9999)][parseInt(this.x / onebsz)] == 1 ||
            map[parseInt(this.y / onebsz)][parseInt(this.x / onebsz + 0.9999)] == 1 ||
            map[parseInt(this.y / onebsz + 0.9999)][parseInt(this.x / onebsz + 0.9999)] == 1) {
                iscolld = true;
            }
            return iscolld;
    }

    checkghostcoll(ghosts) {
        for(let i = 0; i < ghosts.length; i++) {
            let ghost = ghosts[i];
            if(ghost.getmapX() == this.getmapX() && ghost.getmapY() == this.getmapY()) {
                return true;
            }
        }
        return false;
    }

    chdirifposs() {
        if(this.direction == this.nextdir) return;
        let tempdir = this.direction;
        this.direction = this.nextdir;
        this.movfor();
        if(this.checkcoll()) {
            this.movbackw();
            this.direction = tempdir;
        }
        else {
            this.movbackw();
        }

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
        this.currf = this.currf == this.frct ? 1 : this. frct + 1;
    }

    draw() {
        canvascontext.save();
        canvascontext.translate(
            this.x + onebsz / 2, this.y + onebsz / 2
        );
        canvascontext.rotate((this.direction * 90 * Math.PI) / 180);
        canvascontext.translate(
            -this.x + onebsz / 2, -this.y + onebsz / 2
        );
        canvascontext.drawimg(
            pacmanfr, 
            (this.currf - 1) * onebsz,
            0,
            onebsz,
            onebsz,
            this.x,
            this.y,
            this.width,
            this.height
        );
        canvascontext.restore();
    }

}