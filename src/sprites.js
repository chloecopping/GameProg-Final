// Where the wizard's frames and the field's tiles and props sit on their
// sprite sheets.

import Graphic from "@lib/Graphic.js";
import Sprite from "@lib/Sprite.js";
import { TILE_SIZE } from "./config.js";

/** Width and height of one Wizard Pack frame. */
const WIZARD_FRAME_WIDTH = 231;
const WIZARD_FRAME_HEIGHT = 190;

/** Point inside a wizard frame that sits between his feet. */
const WIZARD_ANCHOR_X = 110;
const WIZARD_ANCHOR_Y = 141;

/**
 * Builds feet-anchored frames from a single-row Wizard Pack sheet.
 *
 * @param {Graphic} sheet Wizard sheet.
 * @returns {ActorFrame[]} One frame per 231 pixel column.
 */
export function loadWizardFrames(sheet) {
	const count = Math.round(sheet.width / WIZARD_FRAME_WIDTH);
	const frames = [];

	for (let i = 0; i < count; i++) {
		frames.push({
			sprite: new Sprite(
				sheet,
				i * WIZARD_FRAME_WIDTH,
				0,
				WIZARD_FRAME_WIDTH,
				WIZARD_FRAME_HEIGHT,
			),
			anchorX: WIZARD_ANCHOR_X,
			anchorY: WIZARD_ANCHOR_Y,
		});
	}

	return frames;
}

/**
 * Plain grass tiles on the grassland sheet (10 x 10 grid of 16 pixel tiles),
 * and a few decorated ones sprinkled among them.
 */
export const grassTiles = {
	plain: [4, 5, 14, 15, 24, 34, 44, 54, 64],
	decorated: [0, 1, 10, 11, 20, 21, 27, 39, 47, 51],
};

/**
 * Returns the sprite for a tile on the 10 x 10 grassland grass sheet.
 *
 * @param {Graphic} sheet Grass sheet.
 * @param {number} index Tile index, counted left to right, top to bottom.
 * @returns {Sprite} The tile's sprite.
 */
export function getGrassSprite(sheet, index) {
	return new Sprite(
		sheet,
		(index % 10) * TILE_SIZE,
		Math.floor(index / 10) * TILE_SIZE,
		TILE_SIZE,
		TILE_SIZE,
	);
}

/**
 * Props on the grassland props sheet. `columns` x `rows` is the solid
 * footprint in tiles, centred under the prop's base.
 *
 * @type {Record<PropType, PropSpriteDefinition>}
 */
export const propSprites = {
	tree: { x: 5, y: 6, width: 70, height: 88, columns: 2, rows: 1 },
	bush: { x: 136, y: 68, width: 30, height: 26, columns: 2, rows: 1 },
	barrel: { x: 88, y: 4, width: 19, height: 24, columns: 1, rows: 1 },
	fence: { x: 129, y: 7, width: 31, height: 19, columns: 2, rows: 1 },
	sign: { x: 89, y: 40, width: 24, height: 51, columns: 1, rows: 1 },
	post: { x: 139, y: 41, width: 8, height: 19, columns: 1, rows: 1 },
};

/** One fairy cell on the packed fairy sheets: 224 x 80, five per row. */
const FAIRY_CELL_WIDTH = 224;
const FAIRY_CELL_HEIGHT = 80;

/**
 * Returns the frame rectangles of one row of a packed fairy sheet.
 *
 * @param {number} row Row index: 0 idle, 1 fly, 2 attack, 3 hurt, 4 die.
 * @param {number} count How many frames to take from the row.
 * @returns {SpriteFrameDefinition[]} Frame rectangles, left to right.
 */
function fairyRow(row, count) {
	return Array.from({ length: count }, (_, i) => ({
		x: i * FAIRY_CELL_WIDTH,
		y: row * FAIRY_CELL_HEIGHT,
		width: FAIRY_CELL_WIDTH,
		height: FAIRY_CELL_HEIGHT,
	}));
}

/**
 * Enemy frames, used by the Zelda enemy code. The ManFairy entries point at
 * the fairy sheet's fly row as a placeholder.
 */
export const enemySprites = {
	manFairy: {
		idle: fairyRow(0, 4),
		walk: fairyRow(1, 4),
		fly: fairyRow(1, 4),
		attack: fairyRow(2, 4),
		hurt: fairyRow(3, 4),
		die: fairyRow(4, 5),
	},
};

/**
 * Item frames used by the Zelda enemy code. `explode` is the death
 * animation; it points at the fairy sheet's die row as a placeholder.
 */
export const itemSprites = {
	explode: fairyRow(4, 5),
	hearts: {
		hud: [
			{ x: 48, y: 0, width: 16, height: 16 }, // empty
			{ x: 32, y: 0, width: 16, height: 16 }, // half
			{ x: 16, y: 0, width: 16, height: 16 }, // full
		],
	},
};
