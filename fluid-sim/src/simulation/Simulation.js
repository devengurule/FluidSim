import { particles } from "./ParticleManager";
import { deltaTime } from "../rendering/Renderer";
import { left, right, top, bottom } from "../rendering/Renderer";
import { Vector2 } from "./Vector2";
import { Config } from "../config";

export function Simulation(){
    if (particles.length <= 0) return;

    for (const particle of particles){
        LocalDensities(particle);
    }

    for (const particle of particles){
        LocalPressures(particle);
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
    particle.velocity = particle.velocity.add(particle.acceleration);

    const position = particle.position.add(particle.velocity.multiply(deltaTime));

    particle.pos(position);
}

function ResetAcceleration(particle){
    particle.acceleration = Vector2.zero;
}

function LocalDensities(particle){
    particle.localDensity = Density(particle);
}

function LocalPressures(particle){
    particle.localPressure = Pressure(particle);
}

function PressureAcceleration(particle){
    let totalAcceleration = Vector2.zero;

    for (const other of particles){
        const displacement = other.position.direction(particle.position);

        console.log(displacement.x + ", " + displacement.y);

        const kernelGradient = SmoothingKernelGradient(displacement, Config.SMOOTHING_RADIUS);

        const particleComponent = particle.localPressure / particle.localDensity ** 2;
        const otherComponent = other.localPressure / other.localDensity ** 2;

        const acceleration = kernelGradient.multiply(-Config.MASS * (particleComponent + otherComponent));

        totalAcceleration = totalAcceleration.add(acceleration);
    }

    

    return totalAcceleration;
}

function SmoothingKernelGradient(displacement, radius){
    if (displacement.magnitude >= radius) return Vector2.zero;

    const r = displacement.magnitude;
    const h = radius;

    const a = (-24 * r) / (Math.PI * h ** 4);
    const b = (1 - (r ** 2 / h ** 2)) ** 2

    const slope = a * b;

    return displacement.normalized.multiply(slope);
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

function Density(particle){
    let totalDensity = 0;
    
    for (const other of particles){
        const weight = SmoothingKernel(particle.position.distance(other.position), Config.SMOOTHING_RADIUS);

        const density = Config.MASS * weight;

        totalDensity += density;
    }
    return totalDensity;
}

function Pressure(particle){
    const a = particle.localDensity - Config.TARGET_DENSITY;
    const b = Config.PRESSURE_CONSTANT * a;

    return Math.max(0, b);
}