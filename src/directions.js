import Vector from "@lib/Vector.js";

/**
 * One-pixel steps for each direction. Multiply by a distance to move that far.
 *
 * @type {Record<Facing, { readonly x: number; readonly y: number }>}
 */
const DIRECTION_STEPS = {
	up: { x: 0, y: -1 },
	down: { x: 0, y: 1 },
	left: { x: -1, y: 0 },
	right: { x: 1, y: 0 },
};

/**
 * Returns a position moved some distance in one direction.
 *
 * @param {Vector} position Starting position.
 * @param {Facing} direction Direction to move.
 * @param {number} distance Pixels to move.
 * @returns {Vector} New position. The original is unchanged.
 */
export function getPositionInDirection(position, direction, distance) {
	const step = DIRECTION_STEPS[direction];

	return new Vector(
		position.x + step.x * distance,
		position.y + step.y * distance,
	);
}

/**
 * Returns the direction along whichever axis covers more distance.
 * Use it to face or move toward something with a single cardinal direction.
 *
 * @param {number} xDistance Horizontal distance to the target.
 * @param {number} yDistance Vertical distance to the target.
 * @returns {Facing} Dominant direction toward the target.
 */
export function getDirectionToward(xDistance, yDistance) {
	if (Math.abs(xDistance) >= Math.abs(yDistance)) {
		return xDistance < 0 ? "left" : "right";
	}

	return yDistance < 0 ? "up" : "down";
}

/**
 * Steps a position one pixel at a time until it has moved `distance` or
 * `canEnter` refuses the next step. Moving in small steps means a fast object
 * or a long frame can never skip through a thin wall.
 *
 * @param {Vector} position Starting position. It is not changed.
 * @param {Facing} direction Direction to move.
 * @param {number} distance Pixels to try to move.
 * @param {(next: Vector) => boolean} canEnter Whether a position is open.
 * @returns {{ position: Vector; moved: number }} Where it stopped and how far it went.
 */
export function stepUntilBlocked(position, direction, distance, canEnter) {
	let current = position;
	let moved = 0;

	while (moved < distance) {
		const step = Math.min(1, distance - moved);
		const next = getPositionInDirection(current, direction, step);

		if (!canEnter(next)) {
			break;
		}

		current = next;
		moved += step;
	}

	return { position: current, moved };
}
