import { particles } from "./ParticleManager";
import { deltaTime } from "../rendering/Renderer";
import { left, right, top, bottom } from "../rendering/Renderer";
import { radius } from "./ParticleManager";

export function Simulation(){
    if (particles.length <= 0) return;

    for (let i = 0; i < particles.length; i++){
        Gravity(particles[i]);
        Collision(particles[i]);
    }
}

function Gravity(particle){
    const gravity = 9.81;

    const velocity = particle.velocity + gravity * deltaTime;
    particle.velocity = velocity;

    particle.pos(particle.x, particle.y + velocity);
}

function Collision(particle) {
    if (particle.x < left + radius) {
        particle.pos(particle.x, left + radius);
    }

    if (particle.y > right - radius) {
        particle.pos(particle.x, right - radius);
    }

    if (particle.y < top + radius) {
        particle.pos(particle.x, top + radius);
    }

    if (particle.y > bottom - radius) {
        particle.pos(particle.x, bottom - radius);
    }
}