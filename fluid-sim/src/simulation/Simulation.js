import { particles } from "./ParticleManager";
import { deltaTime } from "../rendering/Renderer";
import { left, right, top, bottom } from "../rendering/Renderer";
import { Vector2 } from "./Vector2";
import { Config } from "../config";

export function Simulation(){
    if (particles.length <= 0) return;

    for (const particle of particles){
        ResetAcceleration(particle);

        Gravity(particle);

        WallCollision(particle);
    }

    // Update positions after all particles have updated their velocites
    for (const particle of particles){
        UpdateParticlePositions(particle);
    }
}

function Gravity(particle){
    particle.acceleration = particle.acceleration.add(Config.GRAVITY);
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