import { Graphics } from "pixi.js";
import { Vector2 } from "./Vector2";

export class Particle{
    constructor(position, radius, acceleration){
        this.position = position;
        this.radius = radius;
        this.acceleration = acceleration;

        this.velocity = Vector2.zero;
        this.density = 0;

        this.graphics = new Graphics();

        this.graphics.circle(0,0, this.radius);
        this.graphics.fill("#60a5fa")

        this.graphics.x = position.x;
        this.graphics.y = position.y;

        this.viscosityVelocity = Vector2.zero;
    }

    pos(position){
        this.position = position;

        this.graphics.x = position.x;
        this.graphics.y = position.y;
    }
}