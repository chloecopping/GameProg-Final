/** Decides how an enemy moves each frame while its Move state is active. */
export default class MovementStrategy {
	/**
	 * Forgets any route or memory so the next reaction starts fresh.
	 *
	 * @returns {void}
	 */
	reset() {}

	/**
	 * Moves an enemy for one frame and sets its facing.
	 *
	 * @param {Enemy} _enemy Enemy to move.
	 * @param {number} _dt Elapsed seconds.
	 * @returns {void}
	 */
	update(_enemy, _dt) {}

	/**
	 * Returns whether this strategy has noticed the player. Strategies that
	 * don't follow the player never notice them.
	 *
	 * @param {Enemy} _enemy Enemy using this strategy.
	 * @returns {boolean} Whether the player has been noticed.
	 */
	canDetect(_enemy) {
		return false;
	}

	/**
	 * Draws strategy-specific collision debugging.
	 *
	 * @param {CanvasRenderingContext2D} _context Rendering context.
	 * @param {Enemy} _enemy Enemy using this strategy.
	 * @returns {void}
	 */
	renderDebug(_context, _enemy) {}
}
