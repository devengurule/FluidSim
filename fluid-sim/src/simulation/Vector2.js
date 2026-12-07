export class Vector2{
    constructor(x, y){
        this.x = x;
        this.y = y;
    }

    static get zero(){
        return new Vector2(0, 0);
    }
    
    static get up(){
        return new Vector2(0, -1);
    }

    static get down(){
        return new Vector2(0, 1);
    }

    static get left(){
        return new Vector2(-1, 0);
    }

    static get right(){
        return new Vector2(1, 0);
    }

    static get identity(){
        return new Vector2(1, 1);
    }

    dot(other){
        return (this.x * other.x) + (this.y * other.y);
    }

    add(other){
        return new Vector2(this.x + other.x, this.y + other.y);
    }

    subtract(other){
        return new Vector2(this.x - other.x, this.y - other.y);
    }

    multiply(scalar){
        return new Vector2(this.x * scalar, this.y * scalar);
    }

    divide(scalar){
        if (scalar === 0) throw new Error("Cannot divide by zero");

        return new Vector2(this.x / scalar, this.y / scalar);
    }

    distance(other){
        const distance = Math.hypot(other.x - this.x, other.y - this.y);
        return distance;
    }

    equal(other){
        if (this.x === other.x && this.y === other.y) return true;
        return false;
    }

    get magnitude(){
        const xSqr = Math.pow(this.x, 2);
        const ySqr = Math.pow(this.y, 2);

        const magnitude = Math.sqrt(xSqr + ySqr);

        return magnitude;
    }

    get normalized(){
        const magnitude = this.magnitude;

        if (magnitude === 0) return new Vector2(0, 0);

        const normX = this.x / magnitude;
        const normY = this.y / magnitude;

        return new Vector2(normX, normY);
    }
}