import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { useState } from 'react';
import { initializeRenderer, destroyRenderer, UpdateBoundingBox } from "../rendering/Renderer";

function Simulation(){
    const containerRef = useRef(null);

    const [width, setWidth] = useState(100);
    const [height, setHeight] = useState(50);

    useEffect(initalize, []);

    useEffect(UpdateBoundingBoxDimensions, [width, height]);

    function UpdateBoundingBoxDimensions() {
        UpdateBoundingBox(width, height)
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

            

            <Link to="/" className="button">
                &larr; Go to Home
            </Link>
        </div>
    )
}

export default Simulation;