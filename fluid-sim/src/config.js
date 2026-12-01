import { Vector2 } from "./simulation/Vector2";

export const Config = {
    GRAVITY: new Vector2(0, 0),
    RESTITUTION: 0.5,
    MASS: 1,
    PADDING: 2,
    RADIUS: 5,
    SMOOTHING_RADIUS: 75 ,
    THICKNESS: 7,
    PRESSURE_CONSTANT: 10000,
    TARGET_DENSITY: 0.0002,
    SPIKY_STRENGTH: 3,
    KERNEL_SWITCH_DISTANCE_RATIO: 0.7
}