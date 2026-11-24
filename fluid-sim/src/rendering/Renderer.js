import { Application, Graphics } from "pixi.js";

let app = null;
let boundingBox = null;
let generation = 0;

let simWidth = 800;
let simHeight = 500;

let boxWidth = 100;
let boxHeight = 50;

export async function initializeRenderer(container){
    const currentGeneration = ++generation;
    const newApp = new Application();

    await newApp.init({
        width: simWidth,
        height: simHeight,
        backgroundAlpha: 0
    });

    if (currentGeneration !== generation) {
        newApp.destroy(true);
        return;
    }

    app = newApp;
    container.appendChild(app.canvas);

    boundingBox = new Graphics();
    boundingBox.x = 400;
    boundingBox.y = 250;

    app.stage.addChild(boundingBox);

    UpdateBoundingBox(100, 50);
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

    boundingBox.rect(-width / 2, -height / 2, width, height);

    boundingBox.stroke({
        color: "#ff0000",
        width: 2,
        alignment: 0
    });
}