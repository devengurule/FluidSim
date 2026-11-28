import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { useState } from 'react';
import { initializeRenderer, destroyRenderer, UpdateBoundingBox, UpdateParticleCountRenderer, StartSimulation, PauseSimulation, UpdateConfigStagingValues, UpdateConfigSimulationValues } from "../rendering/Renderer";
import { Config } from "../config";
import { Vector2 } from "../simulation/Vector2";

function SimulationPage(){
    const containerRef = useRef(null);

    const [width, setWidth] = useState(0);
    const [height, setHeight] = useState(0);
    const [particleCount, setParticleCount] = useState(0);
    const [padding, setPadding] = useState(Config.PADDING);
    const [restitution, setRestitution] = useState(Config.RESTITUTION);
    const [gravityX, setGravityX] = useState(Config.GRAVITY.x);
    const [gravityY, setGravityY] = useState(Config.GRAVITY.y);
    const [pressureConstant, setPressureConstant] = useState(Config.PRESSURE_CONSTANT);
    const [targetDensity, setTargetDensity] = useState(Config.TARGET_DENSITY);

    useEffect(initalize, []);

    useEffect(UpdateBoundingBoxDimensions, [width, height]);

    useEffect(UpdateParticleCount, [particleCount]);

    useEffect(UpdateConfigStaging, [padding]);

    useEffect(UpdateConfigSimulation, [restitution, gravityX, gravityY, pressureConstant, targetDensity]);

    function UpdateBoundingBoxDimensions() {
        UpdateBoundingBox(width, height);
    }

    function UpdateParticleCount(){
        UpdateParticleCountRenderer(particleCount);
    }

    function UpdateConfigStaging(){
        UpdateConfigStagingValues(padding);
    }

    function UpdateConfigSimulation(){
        UpdateConfigSimulationValues(restitution, gravityX, gravityY, pressureConstant, targetDensity);
    }

    function initalize(){
        initializeRenderer(containerRef.current);

        return destroyRenderer;
    }

    return(
        <div className="container">
            <h1>Fluid Simulation</h1>

            <p>Welcome to the simulation!</p>

            <div ref={containerRef}></div>

            <div>
                <label>
                    Width:
                    <input
                        type="number"
                        step="any"
                        min="0"
                        value={width}
                        onChange={(e) => {
                            const val = e.target.value;
                            setWidth(val === "" ? "" : Number(val));
                        }}
                    />
                </label>

                <label>
                    Height:
                    <input
                        type="number"
                        step="any"
                        min="0"
                        value={height}
                        onChange={(e) => {
                            const val = e.target.value;
                            setHeight(val === "" ? "" : Number(val));
                        }}
                    />
                </label>
            </div>
            
            <div>
                <label>
                    Particle Count:
                    <input
                        type="number"
                        step="any"
                        min="0"
                        value={particleCount}
                        onChange={(e) => {
                            const val = e.target.value;
                            setParticleCount(val === "" ? "" : Number(val));
                        }}
                    />
                </label>

                <label>
                    Padding:
                    <input
                        type="number"
                        step="any"
                        min="0"
                        value={padding}
                        onChange={(e) => {
                            const val = e.target.value;
                            setPadding(val === "" ? "" : Number(val));
                        }}
                    />
                </label>
            </div>

            <div>
                <label>
                    Restitution:
                    <input
                        type="number"
                        step="0.1"
                        min="0"
                        max="1"
                        value={restitution}
                        onChange={(e) => {
                            const val = e.target.value;
                            setRestitution(val === "" ? "" : Number(val));
                        }}
                    />
                </label>
                <label>
                    Gravity X:
                    <input
                        type="number"
                        step="any"
                        value={gravityX}
                        onChange={(e) => {
                            const val = e.target.value;
                            setGravityX(val === "" ? "" : Number(val));
                        }}
                    />
                </label>
                <label>
                    Gravity Y:
                    <input
                        type="number"
                        step="any"
                        value={gravityY}
                        onChange={(e) => {
                            const val = e.target.value;
                            setGravityY(val === "" ? "" : Number(val));
                        }}
                    />
                </label>
            </div>
            
            <div>
                <label>
                    Pressure:
                    <input
                        type="number"
                        step="any"
                        value={pressureConstant}
                        onChange={(e) => {
                            const val = e.target.value;
                            setPressureConstant(val === "" ? "" : Number(val));
                        }}
                    />
                </label>
                <label>
                    Target Density:
                    <input
                        type="number"
                        step="any"
                        value={targetDensity}
                        onChange={(e) => {
                            const val = e.target.value;
                            setTargetDensity(val === "" ? "" : Number(val));
                        }}
                    />
                </label>
            </div>
            
            <div>
                <button onClick={StartSimulation} className="button">
                    Start
                </button>
                <button onClick={PauseSimulation} className="button">
                    Pause
                </button>
            </div>
            

            <Link to="/" className="button">
                &larr; Go to Home
            </Link>
        </div>
    )
}

export default SimulationPage;