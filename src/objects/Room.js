import Sprite from "@lib/Sprite.js";
import Vector from "@lib/Vector.js";
import { FIELD_TOP, ROOM_COLUMNS, ROOM_ROWS, TILE_SIZE } from "@src/config.js";
import { ImageName } from "@src/enums.js";
import { getGrassSprite, grassTiles, propSprites } from "@src/sprites.js";
import Prop from "./Prop.js";

/**
 * Where the props stand in the starting field. `column` and `row` are the
 * top-left tile of each prop's solid base.
 *
 * @type {readonly PropDefinition[]}
 */
const FIELD_PROPS = [
	// A line of trees along the top edge.
	...Array.from({ length: ROOM_COLUMNS / 4 }, (_, i) => ({
		type: /** @type {PropType} */ ("tree"),
		column: i * 4 + 1,
		row: 0,
	})),
	// A hedge along the bottom edge.
	...Array.from({ length: ROOM_COLUMNS / 2 }, (_, i) => ({
		type: /** @type {PropType} */ ("bush"),
		column: i * 2,
		row: ROOM_ROWS - 1,
	})),
	// Obstacles to path around.
	{ type: "tree", column: 12, row: 6 },
	{ type: "tree", column: 26, row: 5 },
	{ type: "tree", column: 18, row: 13 },
	{ type: "tree", column: 33, row: 6 },
	{ type: "tree", column: 8, row: 13 },
	{ type: "bush", column: 20, row: 9 },
	{ type: "bush", column: 22, row: 9 },
	{ type: "barrel", column: 14, row: 12 },
	{ type: "barrel", column: 15, row: 12 },
	{ type: "sign", column: 7, row: 8 },
	{ type: "fence", column: 24, row: 12 },
	{ type: "fence", column: 26, row: 12 },
	{ type: "fence", column: 28, row: 12 },
	{ type: "post", column: 30, row: 12 },
	// The extra space from zooming the map out.
	{ type: "tree", column: 44, row: 8 },
	{ type: "tree", column: 52, row: 4 },
	{ type: "tree", column: 56, row: 15 },
	{ type: "tree", column: 42, row: 19 },
	{ type: "tree", column: 25, row: 20 },
	{ type: "tree", column: 12, row: 21 },
	{ type: "bush", column: 48, row: 12 },
	{ type: "bush", column: 50, row: 12 },
	{ type: "barrel", column: 38, row: 17 },
	{ type: "barrel", column: 39, row: 17 },
	{ type: "fence", column: 30, row: 22 },
	{ type: "fence", column: 32, row: 22 },
	{ type: "post", column: 34, row: 22 },
	{ type: "sign", column: 47, row: 22 },
	// The extra space from zooming out again, to 80 x 38 tiles.
	{ type: "tree", column: 64, row: 6 },
	{ type: "tree", column: 72, row: 12 },
	{ type: "tree", column: 66, row: 22 },
	{ type: "tree", column: 75, row: 29 },
	{ type: "tree", column: 20, row: 30 },
	{ type: "tree", column: 50, row: 31 },
	{ type: "tree", column: 36, row: 28 },
	{ type: "bush", column: 60, row: 17 },
	{ type: "bush", column: 62, row: 17 },
	{ type: "barrel", column: 70, row: 32 },
	{ type: "barrel", column: 71, row: 32 },
	{ type: "fence", column: 8, row: 30 },
	{ type: "fence", column: 10, row: 30 },
	{ type: "post", column: 12, row: 30 },
	{ type: "sign", column: 58, row: 26 },
];

/**
 * The grass field the wizard and the fairies fight in: a grid of ground
 * tiles, the props standing on it, and which tiles are solid.
 */
export default class Room {
	/**
	 * Canvas position of the room's top-left corner: below the strip the top
	 * trees stick up into, and above the HUD.
	 */
	position = new Vector(0, FIELD_TOP);

	/** @type {Sprite[]} Ground sprite for each tile, row by row. */
	ground = [];

	/** @type {Sprite[]} Grass for the strip above the field, row by row. */
	backdrop = [];

	/** @type {Uint8Array} 1 where a tile blocks movement. */
	solid = new Uint8Array(ROOM_COLUMNS * ROOM_ROWS);

	/** @type {Prop[]} */
	props = [];

	/**
	 * @param {GameServices} game Browser and game services.
	 */
	constructor(game) {
		const grass = game.images.get(ImageName.GrasslandGrass);
		const propSheet = game.images.get(ImageName.GrasslandProps);
		const random = createSeededRandom(22);

		for (let i = 0; i < ROOM_COLUMNS * ROOM_ROWS; i++) {
			const pool = random() < 0.12 ? grassTiles.decorated : grassTiles.plain;
			const index = pool[Math.floor(random() * pool.length)];

			this.ground.push(getGrassSprite(grass, index));
		}

		for (let i = 0; i < ROOM_COLUMNS * (FIELD_TOP / TILE_SIZE); i++) {
			const pool = grassTiles.plain;

			this.backdrop.push(
				getGrassSprite(grass, pool[Math.floor(random() * pool.length)]),
			);
		}

		for (const definition of FIELD_PROPS) {
			const area = propSprites[definition.type];
			const sprite = new Sprite(
				propSheet,
				area.x,
				area.y,
				area.width,
				area.height,
			);

			this.props.push(new Prop(this, sprite, definition));
			this.markSolid(
				definition.column,
				definition.row,
				area.columns,
				area.rows,
			);
		}
	}

	/**
	 * Marks a block of tiles as solid.
	 *
	 * @param {number} column Left tile column.
	 * @param {number} row Top tile row.
	 * @param {number} columns Width in tiles.
	 * @param {number} rows Height in tiles.
	 * @returns {void}
	 */
	markSolid(column, row, columns, rows) {
		for (let y = row; y < row + rows; y++) {
			for (let x = column; x < column + columns; x++) {
				if (x >= 0 && x < ROOM_COLUMNS && y >= 0 && y < ROOM_ROWS) {
					this.solid[y * ROOM_COLUMNS + x] = 1;
				}
			}
		}
	}

	/**
	 * Draws the grass strip above the field, then the ground tiles. Props are
	 * drawn with the actors.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		this.backdrop.forEach((sprite, i) => {
			sprite.render(
				context,
				(i % ROOM_COLUMNS) * TILE_SIZE,
				Math.floor(i / ROOM_COLUMNS) * TILE_SIZE,
			);
		});

		for (let row = 0; row < ROOM_ROWS; row++) {
			for (let column = 0; column < ROOM_COLUMNS; column++) {
				this.ground[row * ROOM_COLUMNS + column].render(
					context,
					this.position.x + column * TILE_SIZE,
					this.position.y + row * TILE_SIZE,
				);
			}
		}
	}

	/**
	 * Draws the ground with every prop on it, back to front, so menu screens
	 * can show the field as their background.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	renderScenery(context) {
		this.render(context);

		const props = [...this.props].sort(
			(first, second) => first.sortY - second.sortY,
		);

		for (const prop of props) {
			prop.render(context);
		}
	}
}

/**
 * Returns a small deterministic random number generator, so the field's
 * grass looks the same every game.
 *
 * @param {number} seed Starting value.
 * @returns {() => number} Generator returning numbers in [0, 1).
 */
function createSeededRandom(seed) {
	let state = seed;

	return () => {
		state = (state * 1664525 + 1013904223) % 4294967296;
		return state / 4294967296;
	};
}
