import { Application, Graphics } from "pixi.js";
import { particles } from "../simulation/ParticleManager";
import { UpdateParticleList } from "../simulation/ParticleManager";
import { ArrangeParticlePositions } from "../simulation/ParticleManager";

let app = null;
let boundingBox = null;
let generation = 0;

let width = 1280;
let height = 720;

export let boundingBoxWidth = 0;
export let boundingBoxHeight = 0;

function Update(ticker){
    const deltaTime = ticker.deltaMS / 1000;
}

export function UpdateParticleCountRenderer(newParticleCount){
    if (app === null) return;

    UpdateParticleList(newParticleCount);

    for (const particle of particles) {
        if (particle.graphics.parent === null) {
            app.stage.addChild(particle.graphics);
        }
    }
}

export async function initializeRenderer(container){
    const currentGeneration = ++generation;
    const newApp = new Application();

    await newApp.init({
        width: width,
        height: height,
        backgroundAlpha: 0
    });

    if (currentGeneration !== generation) {
        newApp.destroy(true);
        return;
    }

    app = newApp;
    container.appendChild(app.canvas);

    boundingBox = new Graphics();
    boundingBox.x = width / 2;
    boundingBox.y = height / 2;

    app.stage.addChild(boundingBox);

    app.ticker.add(Update);

    UpdateBoundingBox(0, 0);
}

export function destroyRenderer() {
    generation++;

    if (app !== null) {
        app.destroy(true);
        app = null;
    }

    boundingBox = null;
}

export function UpdateBoundingBox(width, height){
    if (boundingBox == null) return;

    boundingBox.clear();

    boundingBoxWidth = width;
    boundingBoxHeight = height;

    boundingBox.rect(-width / 2, -height / 2, width, height);

    boundingBox.stroke({
        color: "#ff0000",
        width: 2,
        alignment: 0
    });

    ArrangeParticlePositions();
}