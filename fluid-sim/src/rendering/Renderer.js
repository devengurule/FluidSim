import { Application, Graphics } from "pixi.js";
import { particles } from "../simulation/ParticleManager";
import { UpdateParticleList } from "../simulation/ParticleManager";
import { ArrangeParticlePositions } from "../simulation/ParticleManager";
import { Simulation } from "../simulation/Simulation";
import { Config } from "../config";
import { Vector2 } from "../simulation/Vector2";

let app = null;
let boundingBox = null;
let generation = 0;

let width = 1280;
let height = 720;

export let boundingBoxWidth = 0;
export let boundingBoxHeight = 0;

export let left = 0;
export let right = 0;

export let top = 0;
export let bottom = 0;

export let deltaTime = 0;

let simulating = false;

function Update(ticker){
    if (!simulating) return;

    deltaTime = ticker.deltaMS / 1000;

    Simulation();
}

export function StartSimulation(){
    simulating = true;
    console.log("Simulating");
}

export function PauseSimulation(){
    simulating = false;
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

    UpdateBoundingBox(200, 200);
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

export function UpdateConfigStagingValues(paddingValue){
    Config.PADDING = paddingValue;

    ArrangeParticlePositions();
}

export function UpdateConfigSimulationValues(restitutionValue, gravityXValue, gravityYValue, pressureConstantValue, targetDensityValue, viscosityValue){
    Config.RESTITUTION = restitutionValue;
    Config.GRAVITY = new Vector2(gravityXValue === "" ? 0 : gravityXValue, gravityYValue === "" ? 0 : gravityYValue);
    Config.PRESSURE_CONSTANT = pressureConstantValue;
    Config.TARGET_DENSITY = targetDensityValue;
    Config.VISCOSITY = viscosityValue;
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
        width: Config.THICKNESS,
        alignment: 0
    });

    left   = boundingBox.x - boundingBoxWidth / 2;
    right  = boundingBox.x + boundingBoxWidth / 2;

    top    = boundingBox.y - boundingBoxHeight / 2;
    bottom = boundingBox.y + boundingBoxHeight / 2;

    ArrangeParticlePositions();
}