import { Graphics } from "pixi.js";

export class Particle{
    constructor(x, y, radius, velocity, mass){
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.velocity = velocity;
        this.mass = mass;

        this.graphics = new Graphics();

        this.graphics.circle(0,0, this.radius);
        this.graphics.fill("#60a5fa")

        this.graphics.x = x;
        this.graphics.y = y;
    }

    pos(x, y){
        this.x = x;
        this.y = y;

        this.graphics.x = this.x;
        this.graphics.y = this.y;
    }
}