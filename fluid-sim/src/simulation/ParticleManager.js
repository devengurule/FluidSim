import { Particle } from "./Particle";
import { boundingBoxWidth, boundingBoxHeight } from "../rendering/Renderer";

export let particles = [];

const padding = 2;
export const radius = 5;

export function UpdateParticleList(newParticleCount){

    if (newParticleCount > particles.length) {
        // Add particles to end of array
        for (let i = particles.length; i < newParticleCount; i++){
            const particle = new Particle(0, 0, radius, 0, 1);
            particles.push(particle);
        }
    }
    else{
        // Loop backwards
        // Remove particles at the end of the array
        while (particles.length > newParticleCount) {
            const particle = particles.pop();
            particle.graphics.destroy();
        }
    }

    ArrangeParticlePositions();
}

export function ArrangeParticlePositions(){
    const offsetX = (1280 - boundingBoxWidth) / 2;
    const offsetY = (720 - boundingBoxHeight) / 2;

    let x1 = 0;
    let y1 = 0;
    const d = 2 * radius + padding;
    const rowLength = Math.max(0, Math.floor(((boundingBoxWidth - (2 * padding) - (2 * radius)) / d) + 1));
    
    if (rowLength <= 0 || particles.length == 0) return;
    
    let x = 0;
    let y = 0;

    const rowCount = Math.ceil(particles.length / rowLength);
    y1 = (boundingBoxHeight - d * (rowCount - 1)) / 2;

    for (let i = 0; i < particles.length; i += rowLength){
        const row = particles.slice(i, i + rowLength);

        x1 = (boundingBoxWidth - d * (row.length - 1)) / 2;

        y = y1 + d * (i / rowLength);

        for(let j = 0; j < row.length; j++){
            x = x1 + d * j;

            particles[i + j].pos(x + offsetX, y + offsetY);
        }
    }
}