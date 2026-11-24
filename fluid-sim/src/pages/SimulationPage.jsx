import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { useState } from 'react';
import { initializeRenderer, destroyRenderer, UpdateBoundingBox, UpdateParticleCountRenderer, StartSimulation, PauseSimulation } from "../rendering/Renderer";

function SimulationPage(){
    const containerRef = useRef(null);

    const [width, setWidth] = useState(0);
    const [height, setHeight] = useState(0);
    const [particleCount, setParticleCount] = useState(0);

    useEffect(initalize, []);

    useEffect(UpdateBoundingBoxDimensions, [width, height]);

    useEffect(UpdateParticleCount, [particleCount]);

    function UpdateBoundingBoxDimensions() {
        UpdateBoundingBox(width, height);
    }

    function UpdateParticleCount(){
        UpdateParticleCountRenderer(particleCount);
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