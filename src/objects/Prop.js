import Sprite from "@lib/Sprite.js";
import { TILE_SIZE } from "@src/config.js";
import { propSprites } from "@src/sprites.js";

/**
 * A tree, bush, barrel, or other decoration standing on the field. Its base
 * blocks movement; the rest is drawn depth-sorted with the actors, so the
 * wizard can walk behind a tree's crown.
 */
export default class Prop {
	/** @type {Room} */
	room;

	/** @type {PropDefinition} */
	definition;

	/** @type {Sprite} */
	sprite;

	/**
	 * @param {Room} room Room the prop stands in.
	 * @param {Sprite} sprite Prop image.
	 * @param {PropDefinition} definition Placement on the tile grid.
	 */
	constructor(room, sprite, definition) {
		this.room = room;
		this.sprite = sprite;
		this.definition = definition;
	}

	/** @returns {PropSpriteDefinition} Where the prop is on its sheet. */
	get spriteDefinition() {
		return propSprites[this.definition.type];
	}

	/** @returns {number} Room-relative bottom of the prop's base, for depth sorting. */
	get sortY() {
		return (this.definition.row + this.spriteDefinition.rows) * TILE_SIZE;
	}

	/**
	 * Draws the prop with its base centred on its footprint.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		const { column, row } = this.definition;
		const { columns, rows } = this.spriteDefinition;
		const baseCentreX = (column + columns / 2) * TILE_SIZE;
		const baseY = (row + rows) * TILE_SIZE;

		this.sprite.render(
			context,
			Math.round(this.room.position.x + baseCentreX - this.sprite.width / 2),
			Math.round(this.room.position.y + baseY - this.sprite.height),
		);
	}
}
