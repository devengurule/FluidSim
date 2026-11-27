import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { useState } from 'react';
import { initializeRenderer, destroyRenderer, UpdateBoundingBox, UpdateParticleCountRenderer, StartSimulation, PauseSimulation, UpdateConfigValues } from "../rendering/Renderer";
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

    const gravity = new Vector2(gravityX, gravityY);

    useEffect(initalize, []);

    useEffect(UpdateBoundingBoxDimensions, [width, height]);

    useEffect(UpdateParticleCount, [particleCount]);

    useEffect(UpdateConfig, [restitution, padding])

    function UpdateBoundingBoxDimensions() {
        UpdateBoundingBox(width, height);
    }

    function UpdateParticleCount(){
        UpdateParticleCountRenderer(particleCount);
    }

    function UpdateConfig(){
        UpdateConfigValues(restitution, padding, gravity)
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
                        onChange={(e) => setWidth(Number(e.target.value))}
                    />
                </label>

                <label>
                    Height:
                    <input
                        type="number"
                        step="any"
                        min="0"
                        value={height}
                        onChange={(e) => setHeight(Number(e.target.value))}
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
                        onChange={(e) => setParticleCount(Number(e.target.value))}
                    />
                </label>

                <label>
                    Padding:
                    <input
                        type="number"
                        step="any"
                        min="0"
                        value={padding}
                        onChange={(e) => setPadding(Number(e.target.value))}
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
                        onChange={(e) => setRestitution(Number(e.target.value))}
                    />
                </label>
                <label>
                    Gravity X:
                    <input
                        type="number"
                        step="0"
                        value={gravityX}
                        onChange={(e) => setGravityX(Number(e.target.value))}
                    />
                </label>
                <label>
                    Gravity Y:
                    <input
                        type="number"
                        step="0"
                        value={gravityY}
                        onChange={(e) => setGravityY(Number(e.target.value))}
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