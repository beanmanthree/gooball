import {Vector2} from './mathutils.js';
import {Structure} from './structure.js'

class Transition {
    target: Map;
    location: [Vector2, Vector2]; // top left and bottom right of region

    constructor(target: Map, location: [Vector2, Vector2]) {
        this.target = target;
        this.location = location;
    }
}

class Map {
    bodies: Structure[];
    playerSpawn: Vector2;
    transititions: Transition[] = [];
    id: number;

    constructor(bodies: Structure[], playerSpawn: Vector2, transititions: Transition[] = [], id: number) {
        this.bodies = bodies;
        this.playerSpawn = playerSpawn;
        this.transititions = transititions;
        this.id = id;
    }
}