// Collision against a room's solid tiles. Off-map counts as solid, so actors
// stay on screen.

import { ROOM_COLUMNS, ROOM_ROWS, TILE_SIZE } from "./config.js";

/**
 * Returns whether a rectangle touches only open tiles. Positions can be
 * fractional, so the far edges round up: a rectangle poking even part of a
 * pixel into a tile touches it.
 *
 * @param {Room} room Room to test against.
 * @param {CollisionRectangle} rectangle Room-relative rectangle.
 * @returns {boolean} Whether no solid tile lies under the rectangle.
 */
export function isAreaOpen(room, rectangle) {
	const left = Math.floor(rectangle.x / TILE_SIZE);
	const right = Math.ceil((rectangle.x + rectangle.width) / TILE_SIZE) - 1;
	const top = Math.floor(rectangle.y / TILE_SIZE);
	const bottom = Math.ceil((rectangle.y + rectangle.height) / TILE_SIZE) - 1;

	for (let row = top; row <= bottom; row++) {
		for (let column = left; column <= right; column++) {
			if (isSolidTileAt(room, column, row)) {
				return false;
			}
		}
	}

	return true;
}

/**
 * Returns whether a grid coordinate is solid. Off the map counts as solid.
 *
 * @param {Room} room Room to test against.
 * @param {number} column Zero-based tile column.
 * @param {number} row Zero-based tile row.
 * @returns {boolean} Whether the requested location is solid.
 */
export function isSolidTileAt(room, column, row) {
	if (column < 0 || column >= ROOM_COLUMNS || row < 0 || row >= ROOM_ROWS) {
		return true;
	}

	return room.solid[row * ROOM_COLUMNS + column] === 1;
}

/**
 * Highlights solid tiles for collision debugging.
 *
 * @param {CanvasRenderingContext2D} context Rendering context.
 * @param {Room} room Room to highlight.
 * @returns {void}
 */
export function renderCollisionDebug(context, room) {
	context.save();
	context.fillStyle = "rgba(255, 0, 0, 0.3)";

	for (let row = 0; row < ROOM_ROWS; row++) {
		for (let column = 0; column < ROOM_COLUMNS; column++) {
			if (isSolidTileAt(room, column, row)) {
				context.fillRect(
					room.position.x + column * TILE_SIZE,
					room.position.y + row * TILE_SIZE,
					TILE_SIZE,
					TILE_SIZE,
				);
			}
		}
	}

	context.restore();
}
