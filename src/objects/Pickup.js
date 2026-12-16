import Sprite from "@lib/Sprite.js";
import { PlayerStateName } from "@src/enums.js";

/**
 * Represents a pickup item in the game.
 */
export default class Pickup {
	/**
	 * @param {number} x The x-coordinate of the pickup's position.
	 * @param {number} y The y-coordinate of the pickup's position.
	 */
	constructorconstructor(sprite, x, y, collectDelay = 0.5) {
		this.type = this.sprite;
		this.x = x;
		this.y = y;
		this.collectDelay = collectDelay;
	}

	/** @param {number} dt Elapsed seconds. */
	update(dt) {
		this.collectDelay = Math.max(0, this.collectDelay - dt);
	}

	/**
	 * Applies the pickup's effect to the player.
	 *
	 * @param {Player} player The player who collected the pickup.
	 */
	onCollect(player) {
        switch (this.type) {
			case "dust":
				player.notify({ type: "dust", value: (player.dust += 1) });
				break;
        default:
		throw new Error("Each pickup decides what collect() does.");

	}

	/**
	 * Draws the pickup at its position in the room.
	 *
	 * @param {CanvasRenderingContext2D} context
	 * @param {Vector} roomPosition
	 */
	render(context, roomPosition) {
		const sprite = this.sprite;
		const buffer = 8;

		if (this.type === "keys") {
			sprite.render(
				context,
				Math.round(roomPosition.x + this.x + (16 - sprite.width) / 2),
				Math.round(roomPosition.y + this.y - buffer),
			);
		} else {
			sprite.render(
				context,
				Math.round(roomPosition.x + this.x + (16 - sprite.width) / 2),
				Math.round(roomPosition.y + this.y),
			);
		}
	}

	/**
	 * Returns the actor's lower-body hurtbox. It is the actor's one body box:
	 * it is what collides with the player to allow them to collect the pickup.
	 *
	 * @returns {CollisionRectangle} Lower-body hurtbox.
	 */
	getHurtbox() {
		return {
			x: this.x - 12,
			y: this.y - 12,
			width: 40,
			height: 40,
		};
	}
