import {Vector2} from './mathutils.js';
import {Structure} from './structure.js'

class Map {
    bodies: Structure[];
    playerSpawn: Vector2;

    constructor(bodies: Structure[], playerSpawn: Vector2) {
        this.bodies = bodies;
        this.playerSpawn = playerSpawn;
    }
}
