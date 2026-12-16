import {
	DETECT_RANGE,
	FAIRY_WANDER_SPEED_SCALE,
	TILE_SIZE,
} from "@src/config.js";
import { findPath } from "@src/pathfinding.js";
import MovementStrategy from "./MovementStrategy.js";
import WanderMovementStrategy from "./WanderMovementStrategy.js";

/** Seconds between route re-plans while chasing. */
const REPATH_INTERVAL = 0.4;

/**
 * Once chasing, the player has to get this much further than DETECT_RANGE
 * away to be lost, so the fairy doesn't flicker between chasing and
 * wandering at the edge of the range.
 */
const LOSE_RANGE_MULTIPLIER = 1.3;

/**
 * Chases the player along a route from findPath() in src/pathfinding.js,
 * re-planning every REPATH_INTERVAL seconds or whenever the route runs out.
 * Wanders while the player is out of range.
 */
export default class AStarMovementStrategy extends MovementStrategy {
	/** @type {{ column: number, row: number }[]} Tiles still to walk through. */
	path = [];
	/** @type {string[]} */
	debugClosed = [];
	/** @type {{ column: number, row: number }[]} */
	debugOpen = [];
	/** Seconds until the route is planned again. @type {number} */
	repathTimer = 0;

	/** Used while the player is out of range. @type {WanderMovementStrategy} */
	wander = new WanderMovementStrategy(FAIRY_WANDER_SPEED_SCALE);

	/** Whether the player was in range last frame. @type {boolean} */
	isChasing = false;

	/**
	 * Forgets the route and whether the player was in range.
	 *
	 * @returns {void}
	 */
	reset() {
		this.path = [];
		this.repathTimer = 0;
		this.isChasing = false;
	}

	/**
	 * Checks if the enemy can detect the player. A chasing enemy keeps the
	 * player until they are LOSE_RANGE_MULTIPLIER times further than
	 * DETECT_RANGE.
	 *
	 * @param {Enemy} enemy Enemy looking for the player.
	 * @returns {boolean} True if the player is within detection range, false otherwise.
	 */
	canDetect(enemy) {
		const dx = enemy.player.position.x - enemy.position.x;
		const dy = enemy.player.position.y - enemy.position.y;
		const range = this.isChasing
			? DETECT_RANGE * LOSE_RANGE_MULTIPLIER
			: DETECT_RANGE;

		this.isChasing = Math.hypot(dx, dy) < range;
		return this.isChasing;
	}

	/**
	 * Moves the enemy one step along its A* route to the player, or wanders
	 * while the player is out of range.
	 *
	 * @param {Enemy} enemy Enemy to move.
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(enemy, dt) {
		const wasChasing = this.isChasing;

		if (!this.canDetect(enemy)) {
			if (wasChasing) {
				// Just lost the player: start a fresh wander heading.
				this.wander.reset();
			}

			this.path = [];
			// Re-plan the moment the player is detected again.
			this.repathTimer = 0;
			this.wander.update(enemy, dt);
			return;
		}

		this.repathTimer -= dt;

		// Re-plan on the timer, or straight away if the route has run out.
		if (this.repathTimer <= 0 || this.path.length === 0) {
			this.replan(enemy);
		}

		// Skip every tile centre already reached, so the fairy doesn't lose a
		// frame on each one.
		while (this.path.length > 0 && this.isAt(enemy, this.path[0])) {
			this.path.shift();
		}

		const next = this.path[0];
		if (!next) return;

		const target = this.centerOf(next);
		const here = enemy.getHurtbox();
		const dx = target.x - (here.x + here.width / 2);
		const dy = target.y - (here.y + here.height / 2);

		const direction =
			Math.abs(dx) >= Math.abs(dy)
				? dx < 0
					? "left"
					: "right"
				: dy < 0
					? "up"
					: "down";

		// Stop on the tile centre instead of stepping past it.
		const isHorizontal = direction === "left" || direction === "right";
		const remaining = isHorizontal ? dx : dy;
		const step = enemy.speed * dt;
		const moved = enemy.move(direction, Math.min(step, Math.abs(remaining)));

		enemy.setFacing(direction);

		// Blocked by a corner while off-centre: line up on the other axis first.
		const other = isHorizontal ? dy : dx;

		if (moved === 0 && Math.abs(other) > 0) {
			const sideways = isHorizontal
				? dy < 0
					? "up"
					: "down"
				: dx < 0
					? "left"
					: "right";

			enemy.move(sideways, Math.min(step, Math.abs(other)));
		}
	}

	/**
	 * Plans a fresh route from the enemy's tile to the player's tile.
	 *
	 * @param {Enemy} enemy Enemy that needs a route.
	 * @returns {void}
	 */
	replan(enemy) {
		const start = this.tileOf(enemy);
		const goal = this.tileOf(enemy.player);
		/** @type {{ closed: string[], open: GridCell[] }} */
		const debug = { closed: [], open: [] };

		this.path = findPath(enemy.room, start, goal, debug);
		this.debugClosed = debug.closed;
		this.debugOpen = debug.open;
		this.repathTimer = REPATH_INTERVAL;

		// The first tile is the one the enemy is already on; walking back to
		// its centre would make the enemy jerk backwards after every re-plan.
		if (this.path.length > 1) {
			this.path.shift();
		}
	}

	/**
	 * Returns whether the enemy's hurtbox is centred on a tile.
	 *
	 * @param {Enemy} enemy Enemy to check.
	 * @param {{ column: number, row: number }} tile Tile to check.
	 * @returns {boolean} Whether the enemy has reached the tile's centre.
	 */
	isAt(enemy, tile) {
		const target = this.centerOf(tile);
		const here = enemy.getHurtbox();

		return (
			Math.abs(target.x - (here.x + here.width / 2)) < 1 &&
			Math.abs(target.y - (here.y + here.height / 2)) < 1
		);
	}

	/**
	 * Returns the tile under the middle of an actor's hurtbox.
	 *
	 * @param {Entity} actor Actor to locate.
	 * @returns {{ column: number, row: number }} The tile it stands on.
	 */
	tileOf(actor) {
		const box = actor.getHurtbox();
		return {
			column: Math.floor((box.x + box.width / 2) / TILE_SIZE),
			row: Math.floor((box.y + box.height / 2) / TILE_SIZE),
		};
	}

	/**
	 * Returns the center pixel position of a tile.
	 *
	 * @param {{ column: number, row: number }} tile Tile to find the centre of.
	 * @returns {{ x: number, y: number }} Centre of the tile in room pixels.
	 */
	centerOf({ column, row }) {
		return {
			x: column * TILE_SIZE + TILE_SIZE / 2,
			y: row * TILE_SIZE + TILE_SIZE / 2,
		};
	}

	/**
	 * Draws the tiles A* checked and the route it chose, for debugging.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {Enemy} enemy Enemy using this strategy.
	 * @returns {void}
	 */
	renderDebug(context, enemy) {
		/**
		 * @param {number} column Tile column.
		 * @param {number} row Tile row.
		 * @param {string} colour Fill colour.
		 * @returns {void}
		 */
		const tile = (column, row, colour) =>
			enemy.renderDebugRectangle(
				context,
				{
					x: column * TILE_SIZE,
					y: row * TILE_SIZE,
					width: TILE_SIZE,
					height: TILE_SIZE,
				},
				colour,
			);

		// Tiles A* has finished with: faint red
		for (const key of this.debugClosed) {
			const [column, row] = key.split(",").map(Number);
			tile(column, row, "rgba(255, 0, 0, 0.25)");
		}

		// Tiles still waiting to be looked at: faint yellow
		for (const { column, row } of this.debugOpen) {
			tile(column, row, "rgba(255, 220, 0, 0.35)");
		}

		// The route it plans to walk: teal dots in the middle of each tile
		const size = 4;
		for (const step of this.path) {
			const c = this.centerOf(step);
			enemy.renderDebugRectangle(
				context,
				{ x: c.x - size / 2, y: c.y - size / 2, width: size, height: size },
				"rgba(0, 200, 180, 0.9)",
			);
		}
	}
}
