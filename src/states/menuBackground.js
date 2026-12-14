import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config.js";

/**
 * Draws the field as a menu screen's background instead of plain black, then
 * darkens it so white text on top stays easy to read.
 *
 * @param {CanvasRenderingContext2D} context Rendering context.
 * @param {Room} room Field to draw behind the menu.
 * @returns {void}
 */
export function renderMenuBackground(context, room) {
	room.renderScenery(context);

	context.save();
	context.fillStyle = "rgba(0, 0, 0, 0.55)";
	context.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
	context.restore();
}
