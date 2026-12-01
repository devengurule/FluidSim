import { particles } from "./ParticleManager";
import { deltaTime } from "../rendering/Renderer";
import { left, right, top, bottom } from "../rendering/Renderer";
import { Vector2 } from "./Vector2";
import { Config } from "../config";

export function Simulation(){
    if (particles.length <= 0) return;

    for (const particle of particles){
        CalculateDensity(particle);
    }

    for (const particle of particles){
        ResetAcceleration(particle);

        TotalAcceleration(particle);
    }

    // Update positions after all particles have updated their velocites
    for (const particle of particles){
        UpdateParticlePositions(particle);
        WallCollision(particle);
    }
}

function TotalAcceleration(particle){
    particle.acceleration = Gravity(particle).add(PressureAcceleration(particle));
}

function Gravity(particle){
    return particle.acceleration.add(Config.GRAVITY);
}

function WallCollision(particle) {
    // leaving left side
    if (particle.position.x < left + Config.RADIUS) {
        particle.pos(new Vector2(left + Config.RADIUS, particle.position.y));
        
        const oppositeVelocity = new Vector2(particle.velocity.x * -Config.RESTITUTION, particle.velocity.y);
        particle.velocity = oppositeVelocity;
    }
    // Leaving right side
    if (particle.position.x > right - Config.RADIUS) {
        particle.pos(new Vector2(right - Config.RADIUS, particle.position.y));
        
        const oppositeVelocity = new Vector2(particle.velocity.x * -Config.RESTITUTION, particle.velocity.y);
        particle.velocity = oppositeVelocity;
    }
    // Leaving top side
    if (particle.position.y < top + Config.RADIUS) {
        particle.pos(new Vector2(particle.position.x, top + Config.RADIUS));


        const oppositeVelocity = new Vector2(particle.velocity.x, particle.velocity.y * -Config.RESTITUTION);
        particle.velocity = oppositeVelocity;
    }
    // Leaving bottom side
    if (particle.position.y > bottom - Config.RADIUS) {

        particle.pos(new Vector2(particle.position.x, bottom - Config.RADIUS));

        const oppositeVelocity = new Vector2(particle.velocity.x, particle.velocity.y * -Config.RESTITUTION);
        particle.velocity = oppositeVelocity;
    }
}

function UpdateParticlePositions(particle){
    particle.velocity = particle.velocity.add(particle.acceleration.multiply(deltaTime));

    const position = particle.position.add(particle.velocity.multiply(deltaTime));

    particle.pos(position);
}

function ResetAcceleration(particle){
    particle.acceleration = Vector2.zero;
}

function CalculateDensity(particle){
    particle.density = Density(particle);
}

function PressureAcceleration(particle){
    let totalAcceleration = Vector2.zero;

    for (const other of particles){
        
        if (other === particle) continue;

        let direction = other.position.subtract(particle.position);
        const distance = direction.magnitude;

        if (distance > Config.SMOOTHING_RADIUS) continue;

        const distanceRatio = 1 - (distance / Config.SMOOTHING_RADIUS);

        if (particle.position.equal(other.position)){
            direction = RandomDirection();
        }

        let kernelInfluenceSlope = 0;

        if (distanceRatio > Config.KERNEL_SWITCH_DISTANCE_RATIO){
            kernelInfluenceSlope = SpikyKernelGradient(distance, Config.SMOOTHING_RADIUS, Config.SPIKY_STRENGTH);
        }
        else{
            kernelInfluenceSlope = SmoothingKernelGradient(distance, Config.SMOOTHING_RADIUS);
        }
        
        const density = other.density;

        const forceMagnitude = (DensityToPressure(density) * kernelInfluenceSlope * Config.MASS) / density ** 2;

        const acceleration = direction.normalized.multiply(forceMagnitude);

        totalAcceleration = totalAcceleration.add(acceleration);
    }

    return totalAcceleration;
}

function SmoothingKernelGradient(distance, radius){
    if (distance >= radius) return 0;

    const a = (-24 * distance) / (Math.PI * radius ** 4);
    const b = (1 - (distance ** 2 / radius ** 2)) ** 2

    const slope = a * b;
    
    return slope;
}

function SmoothingKernel(distance, radius){
    if (distance >= radius) return 0;

    const squaredRadius = radius ** 2;

    const a = 4 / (Math.PI * squaredRadius);
    const b = distance ** 2 / squaredRadius;
    const c = (1 - b) ** 3;
    const finalWeight = a * c;

    return finalWeight;
}

function SpikyKernelGradient(distance, radius, strength){
    if (distance >= radius) return 0;
    
    const numerator = -strength * (strength + 1) * (strength + 2);
    const denominator = 2 * Math.PI * radius ** (strength + 2);

    const c = numerator / denominator;

    const a = (radius - distance) ** (strength - 1);

    return c * a;
}

function Density(particle){
    let totalDensity = 0;
    
    for (const other of particles){
        const weight = SmoothingKernel(particle.position.distance(other.position), Config.SMOOTHING_RADIUS);

        const density = Config.MASS * weight;

        totalDensity += density;
    }
    return totalDensity;
}

function DensityToPressure(density){
    const a = density - Config.TARGET_DENSITY;
    const b = Config.PRESSURE_CONSTANT * a;

    return Math.max(0, b);
}

function RandomDirection(){
    const x = RandomRange(-1, 1);
    const y = RandomRange(-1, 1);

    return new Vector2(x, y).normalized;
}

function RandomRange(min, max){
    return Math.random() * (max - min) + min;
}