/**
 * Base class for an item lying on the field that the wizard collects by
 * walking onto it. Ported from the Zelda Pickup. Each subclass decides what
 * collect() does.
 */
export default class Pickup {
	/** @type {import("@lib/Sprite.js").default} */
	sprite;

	/** @type {number} */
	x;

	/** @type {number} */
	y;

	/**
	 * Seconds left before the pickup can be collected, so one that drops
	 * under the wizard isn't collected the moment it appears.
	 *
	 * @type {number}
	 */
	collectDelay;

	/**
	 * @param {import("@lib/Sprite.js").default} sprite What the pickup looks like on the field.
	 * @param {number} x The x-coordinate of the pickup's position.
	 * @param {number} y The y-coordinate of the pickup's position.
	 * @param {number} [collectDelay=0.5] Seconds before it can be collected.
	 */
	constructor(sprite, x, y, collectDelay = 0.5) {
		this.sprite = sprite;
		this.x = x;
		this.y = y;
		this.collectDelay = collectDelay;
	}

	/**
	 * Counts down the collect delay.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		this.collectDelay = Math.max(0, this.collectDelay - dt);
	}

	/**
	 * Applies the pickup's effect to the wizard. Subclasses override this.
	 *
	 * @param {Player} _player The wizard who collected the pickup.
	 * @returns {void}
	 */
	collect(_player) {
		throw new Error("Each pickup decides what collect() does.");
	}

	/**
	 * Draws the pickup at its position in the room.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {Vector} roomPosition Top-left of the room on the canvas.
	 * @returns {void}
	 */
	render(context, roomPosition) {
		this.sprite.render(
			context,
			Math.round(roomPosition.x + this.x + (16 - this.sprite.width) / 2),
			Math.round(roomPosition.y + this.y),
		);
	}

	/**
	 * Returns the area the wizard has to touch to collect the pickup. It is
	 * a little bigger than the sprite, so it is easy to walk onto.
	 *
	 * @returns {CollisionRectangle} Collect area in room pixels.
	 */
	getHurtbox() {
		return {
			x: this.x - 12,
			y: this.y - 12,
			width: 40,
			height: 40,
		};
	}
}
