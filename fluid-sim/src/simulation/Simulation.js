import { particles } from "./ParticleManager";
import { deltaTime } from "../rendering/Renderer";
import { left, right, top, bottom } from "../rendering/Renderer";
import { Vector2 } from "./Vector2";
import { Config } from "../config";

export function Simulation(){
    if (particles.length <= 0) return;

    // Calculate density for all particles before calculating acceleration
    for (const particle of particles){
        CalculateDensity(particle);
        if (particle === particles[0]) console.log(particle.density);
    }

    for (const particle of particles){
        // Reset acceleration before calculating new acceleration
        ResetParamters(particle);

        // Calculate the acceleration for a particle and add it to that particles total acceleration
        TotalAcceleration(particle);
    }

    // Update positions after all particles have updated their velocites
    for (const particle of particles){
        ResolveVelocity(particle);
        UpdateParticlePositions(particle);
        WallCollision(particle);
    }
}

function TotalAcceleration(particle){
    // Sum all accelerations
    // Gravity + Pressure Acceleration
    particle.acceleration = Gravity(particle).add(PressureAcceleration(particle)).add(BoundaryPressure(particle));
}

function ResolveVelocity(particle){
    // Vi = Vo + viscosity + a * dt
    particle.velocity = particle.velocity.add(particle.viscosityVelocity).add(particle.acceleration.multiply(deltaTime));
}

function Gravity(particle){
    // Adding the gravity constant to the particles acceleration
    return particle.acceleration.add(Config.GRAVITY);
}

function BoundaryPressure(particle) {
    let totalAcceleration = Vector2.zero;

    // leaving left side
    if ((particle.position.x - Config.SMOOTHING_RADIUS) < left) {
        // Apply boundary density
        const phantomParticlePosition = new Vector2(left, particle.position.y);

        // Apply acceleration of phantom particle to the current particle
        totalAcceleration = totalAcceleration.add(IndividualPressureAcceleration(particle, phantomParticlePosition));
    }
    // Leaving right side
    if ((particle.position.x + Config.SMOOTHING_RADIUS) > right) {
        // Apply boundary density
        const phantomParticlePosition = new Vector2(right, particle.position.y);

        // Apply acceleration of phantom particle to the current particle
        totalAcceleration = totalAcceleration.add(IndividualPressureAcceleration(particle, phantomParticlePosition));
    }
    // Leaving top side
    if ((particle.position.y - Config.SMOOTHING_RADIUS) < top) {
        // Apply boundary density
        const phantomParticlePosition = new Vector2(particle.position.x, top);

        // Apply acceleration of phantom particle to the current particle
        totalAcceleration = totalAcceleration.add(IndividualPressureAcceleration(particle, phantomParticlePosition));
    }
    // Leaving bottom side
    if ((particle.position.y + Config.SMOOTHING_RADIUS) > bottom) {
        // Apply boundary density
        const phantomParticlePosition = new Vector2(particle.position.x, bottom);

        // Apply acceleration of phantom particle to the current particle
        totalAcceleration = totalAcceleration.add(IndividualPressureAcceleration(particle, phantomParticlePosition));
    }

    return totalAcceleration;
}

function WallCollision(particle) {
    // Leaving left side
    if (particle.position.x < left + Config.RADIUS) {
        particle.pos(new Vector2(left + Config.RADIUS, particle.position.y));

        const oppositeVelocity = new Vector2(
            particle.velocity.x * -Config.RESTITUTION,
            particle.velocity.y
        );
        particle.velocity = oppositeVelocity;
    }

    // Leaving right side
    if (particle.position.x > right - Config.RADIUS) {
        particle.pos(new Vector2(right - Config.RADIUS, particle.position.y));

        const oppositeVelocity = new Vector2(
            particle.velocity.x * -Config.RESTITUTION,
            particle.velocity.y
        );
        particle.velocity = oppositeVelocity;
    }

    // Leaving top side
    if (particle.position.y < top + Config.RADIUS) {
        particle.pos(new Vector2(particle.position.x, top + Config.RADIUS));

        const oppositeVelocity = new Vector2(
            particle.velocity.x,
            particle.velocity.y * -Config.RESTITUTION
        );
        particle.velocity = oppositeVelocity;
    }

    // Leaving bottom side
    if (particle.position.y > bottom - Config.RADIUS) {
        particle.pos(new Vector2(particle.position.x, bottom - Config.RADIUS));

        const oppositeVelocity = new Vector2(
            particle.velocity.x,
            particle.velocity.y * -Config.RESTITUTION
        );
        particle.velocity = oppositeVelocity;
    }
}

function UpdateParticlePositions(particle){
    const position = particle.position.add(particle.velocity.multiply(deltaTime));

    particle.pos(position);
}

function ResetParamters(particle){
    // Set current accceleration to zero
    particle.acceleration = Vector2.zero;
    particle.viscosityVelocity = Vector2.zero;
}

function CalculateDensity(particle){
    // Set density to calculated density based on the particles around it
    particle.density = Density(particle);
}

function PressureAcceleration(particle){
    let totalAcceleration = Vector2.zero;

    // Loop through all particles in the simulation
    for (const other of particles){

        // Skip particle if it is the same as the current particle
        if (other === particle) continue;

        // Get the direction from the current particle to the other particle
        let direction = other.position.subtract(particle.position);
        const distance = direction.magnitude;

        // Skip particle if it is outside of the smoothing radius
        if (Math.abs(distance) > Config.SMOOTHING_RADIUS) continue;

        // If particles are overlapping, generate a random direction
        if (particle.position.equal(other.position)){
            direction = RandomDirection();
        }

        const kernelInfluenceSlope = SpikyKernelGradient(distance, Config.SMOOTHING_RADIUS, Config.SPIKY_STRENGTH);

        // Calculate the pressure component based on the density of the current particle and the other particle
        // Pressure Component = (P1 / p1^2) + (P2 / p2^2)
        const pressureComponent = DensityToPressure(particle.density) / particle.density ** 2 + DensityToPressure(other.density) / other.density ** 2;

        const forceMagnitude = kernelInfluenceSlope * Config.MASS * pressureComponent;

        const acceleration = direction.normalized.multiply(forceMagnitude);

        totalAcceleration = totalAcceleration.add(acceleration);

        Viscosity(particle, other, distance);
    }

    return totalAcceleration;
}

function IndividualPressureAcceleration(particle, otherPosition){
    // Get the direction from the current particle to the other particle
    let direction = otherPosition.subtract(particle.position);
    const distance = direction.magnitude;

    // If particles are overlapping, generate a random direction
    if (particle.position.equal(otherPosition)){
        direction = RandomDirection();
    }

    const kernelInfluenceSlope = SpikyKernelGradient(distance, Config.SMOOTHING_RADIUS, Config.SPIKY_STRENGTH);

    // Calculate the pressure component based on the density of the current particle and the other particle
    // Pressure Component = (P1 / p1^2) + (P2 / p2^2)
    const pressureComponent = 2 * (DensityToPressure(particle.density) / particle.density ** 2);

    const forceMagnitude = kernelInfluenceSlope * Config.MASS * pressureComponent;

    return direction.normalized.multiply(forceMagnitude);
}

function Viscosity(particle1, particle2, distance){

    const influence = SmoothingKernel(Math.abs(distance), Config.SMOOTHING_RADIUS);
    const velcocityDifference = particle2.velocity.subtract(particle1.velocity);
    const sharedVelocity = velcocityDifference.divide(2).multiply(Config.VISCOSITY * influence);

    particle1.viscosityVelocity = particle1.viscosityVelocity.add(sharedVelocity);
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

    // Phantom Wall Particles

    // leaving left side
    if ((particle.position.x - Config.SMOOTHING_RADIUS) < left) {
        // Apply boundary density
        const phantomParticlePosition = new Vector2(left, particle.position.y);
        const distance = particle.position.distance(phantomParticlePosition);

        totalDensity += IndividualDensity(distance)
    }
    // Leaving right side
    if ((particle.position.x + Config.SMOOTHING_RADIUS) > right) {
        // Apply boundary density
        const phantomParticlePosition = new Vector2(right, particle.position.y);
        const distance = particle.position.distance(phantomParticlePosition);

        totalDensity += IndividualDensity(distance);
    }
    // Leaving top side
    if ((particle.position.y - Config.SMOOTHING_RADIUS) < top) {
        // Apply boundary density
        const phantomParticlePosition = new Vector2(particle.position.x, top);
        const distance = particle.position.distance(phantomParticlePosition);

        totalDensity += IndividualDensity(distance);
    }
    // Leaving bottom side
    if ((particle.position.y + Config.SMOOTHING_RADIUS) > bottom) {
        // Apply boundary density
        const phantomParticlePosition = new Vector2(particle.position.x, bottom);
        const distance = particle.position.distance(phantomParticlePosition);

        totalDensity += IndividualDensity(distance);
    }

    return totalDensity;
}

function IndividualDensity(distance){
    const weight = SmoothingKernel(distance, Config.SMOOTHING_RADIUS);
    const density = Config.MASS * weight;

    return density;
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