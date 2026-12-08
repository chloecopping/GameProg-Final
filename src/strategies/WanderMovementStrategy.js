import { getRandomPositiveNumber, pickRandomElement } from "@lib/Random.js";
import { Direction } from "@src/enums.js";
import MovementStrategy from "./MovementStrategy.js";

/** Ignores Link and walks in random directions, turning when blocked. */
export default class WanderMovementStrategy extends MovementStrategy {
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

		const distance = enemy.speed * dt;
		const moved = enemy.move(this.direction, distance);

		enemy.setFacing(this.direction);
		this.remaining = moved < distance ? 0 : this.remaining - dt;
	}
}
