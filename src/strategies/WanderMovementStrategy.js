import { getRandomPositiveNumber, pickRandomElement } from "@lib/Random.js";
import { Direction } from "@src/enums.js";
import MovementStrategy from "./MovementStrategy.js";

/** Ignores the player and walks in random directions, turning when blocked. */
export default class WanderMovementStrategy extends MovementStrategy {
	/** @type {number} Fraction of the enemy's speed used while wandering. */
	speedScale;

	/**
	 * @param {number} [speedScale=1] Fraction of the enemy's speed to wander at.
	 */
	constructor(speedScale = 1) {
		super();
		this.speedScale = speedScale;
	}

	/** @type {Facing | undefined} */
	direction;

	/** @type {number} */
	remaining = 0;

	/**
	 * Forgets the current heading so the next frame picks a new one.
	 *
	 * @returns {void}
	 */
	reset() {
		this.direction = undefined;
		this.remaining = 0;
	}

	/**
	 * Walks the current heading until its time runs out or a wall blocks it.
	 *
	 * @param {Enemy} enemy Enemy to move.
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(enemy, dt) {
		if (!this.direction || this.remaining <= 0) {
			this.direction = pickRandomElement([
				Direction.Up,
				Direction.Down,
				Direction.Left,
				Direction.Right,
			]);
			this.remaining = getRandomPositiveNumber(0.5, 1.5);
		}

		const distance = enemy.speed * this.speedScale * dt;
		const moved = enemy.move(this.direction, distance);

		enemy.setFacing(this.direction);
		this.remaining = moved < distance ? 0 : this.remaining - dt;
	}
}
