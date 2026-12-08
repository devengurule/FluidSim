import { useEffect, useRef } from "react";
import { useState } from 'react';
import { initializeRenderer, destroyRenderer, UpdateBoundingBox, UpdateParticleCountRenderer, StartSimulation, PauseSimulation, UpdateConfigStagingValues, UpdateConfigSimulationValues } from "../rendering/Renderer";
import { Config } from "../config";
import '../pages/SimulationStyling.css';

function ParameterSlider({label, value, onChange, min, max, step}){
    return(
        <div className="parameter-slider">
            <div className="parameter-header">
                <label>{label}</label>

                <input className="number-input"
                    type="number "
                    step={step}
                    min={min}
                    max={max}
                    value={value}
                    onChange={(e) => {
                        const val = e.target.value;
                        onChange(val === "" ? "" : Number(val));
                    }}
                />
            </div>
            
            <input className="slider-input"
                type="range"
                step={step}
                min={min}
                max={max}
                value={value}
                onChange={(e) => {
                    const val = e.target.value;
                    onChange(val === "" ? "" : Number(val));
                }}
            />
        </div>
    );
}

function SimulationPage(){
    const containerRef = useRef(null);

    const [width, setWidth] = useState(200);
    const [height, setHeight] = useState(200);
    const [particleCount, setParticleCount] = useState(0);
    const [padding, setPadding] = useState(Config.PADDING);
    const [restitution, setRestitution] = useState(Config.RESTITUTION);
    const [gravityX, setGravityX] = useState(Config.GRAVITY.x);
    const [gravityY, setGravityY] = useState(Config.GRAVITY.y);
    const [pressureConstant, setPressureConstant] = useState(Config.PRESSURE_CONSTANT);
    const [targetDensity, setTargetDensity] = useState(Config.TARGET_DENSITY);
    const [viscosity, setViscosity] = useState(Config.VISCOSITY);
    
    useEffect(initalize, []);

    useEffect(UpdateBoundingBoxDimensions, [width, height]);

    useEffect(UpdateParticleCount, [particleCount]);

    useEffect(UpdateConfigStaging, [padding]);

    useEffect(UpdateConfigSimulation, [restitution, gravityX, gravityY, pressureConstant, targetDensity, viscosity]);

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
        UpdateConfigSimulationValues(restitution, gravityX, gravityY, pressureConstant, targetDensity, viscosity);
    }

    function initalize(){
        initializeRenderer(containerRef.current);

        return destroyRenderer;
    }

    return(
        <div className="container">
            <h1>Fluid Simulation</h1>

            <div ref={containerRef}></div>

            <div className="paramter-container">
                <div className="parameter-group">
                    <ParameterSlider label="Width" value={width} onChange={setWidth} min={0} max={1200} step={1}/>
                    <ParameterSlider label="Height" value={height} onChange={setHeight} min={0} max={720} step={1}/>
                </div>
                <div className="parameter-group">
                    <ParameterSlider label="Particle Count" value={particleCount} onChange={setParticleCount} min={0} max={1000} step={1}/>
                    <ParameterSlider label="Padding" value={padding} onChange={setPadding} min={0} max={100} step={1}/>
                </div>
                <div className="parameter-group">
                    <ParameterSlider label="X" value={gravityX} onChange={setGravityX} min={-1000} max={1000} step={1}/>
                    <ParameterSlider label="Y" value={gravityY} onChange={setGravityY} min={-1000} max={1000} step={1}/>
                </div>
                <div className="parameter-group">
                    <ParameterSlider label="Target Density" value={targetDensity} onChange={setTargetDensity} min={-1} max={1} step={0.001}/>
                    <ParameterSlider label="Pressure Constant" value={pressureConstant} onChange={setPressureConstant} min={0} max={100000} step={1}/>
                </div>
                <div className="parameter-group">
                    <ParameterSlider label="Viscosity" value={viscosity} onChange={setViscosity} min={0} max={500} step={1}/>
                    <ParameterSlider label="Restitution" value={restitution} onChange={setRestitution} min={0} max={1} step={0.1}/>
                </div>
                <div className="button-group">
                    <button onClick={StartSimulation} className="button">
                        Start
                    </button>
                    <button onClick={PauseSimulation} className="button">
                        Pause
                    </button>
                </div>
            </div>
        </div>
        
    )
}

export default SimulationPage;