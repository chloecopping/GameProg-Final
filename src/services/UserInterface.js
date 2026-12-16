import Sprite from "@lib/Sprite.js";
import { ImageName } from "@src/enums.js";
import {
	CANVAS_HEIGHT,
	CANVAS_WIDTH,
	HUD_COLOR,
	HUD_HEIGHT,
	HUD_SCALE,
} from "../config.js";
import { itemSprites } from "../sprites.js";

/** The HUD is the strip at the bottom of the screen, below the room. */
const HUD_Y = CANVAS_HEIGHT - HUD_HEIGHT;

/**
 * The HUD bar: shows the wizard's hearts. It subscribes to the wizard and
 * only changes when told, so the wizard doesn't know it exists.
 */
export default class UserInterface {
	/** @type {number} */
	health;

	/** @type {number} */
	maxHealth;

	/** @type {Sprite[]} Empty, half and full heart, by index. */
	heartSprites;

	/**
	 * @param {GameServices} services Access to game services, including images.
	 * @param {Player} player The wizard whose health is shown.
	 */
	constructor(services, player) {
		const sprites = Sprite.loadByConfig(services.images.get(ImageName.Items), {
			hearts: itemSprites.hearts.hud,
		});
		const heartSprites = sprites.hearts;

		if (!heartSprites || heartSprites.length < 3) {
			throw new Error("The HUD needs empty, half, and full heart sprites.");
		}

		// Copies the starting values once; after that it only hears about changes.
		this.health = player.health;
		this.maxHealth = player.maxHealth;
		this.heartSprites = heartSprites;
	}

	/**
	 * Called by Player.notify() whenever a value changes.
	 *
	 * @param {WizardNotification} notification What changed, and its new value.
	 * @returns {void}
	 */
	update(notification) {
		switch (notification.type) {
			case "health":
				this.health = notification.value;
				this.maxHealth = notification.max;
				break;
			// "rupees" and "keys" cases were here too
		}
	}

	/**
	 * Draws the HUD bar and the hearts on it.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		context.save();
		context.fillStyle = HUD_COLOR;
		context.fillRect(0, HUD_Y, CANVAS_WIDTH, HUD_HEIGHT);
		this.renderHearts(context);
		context.restore();
	}

	/**
	 * One heart per 2 health. Each heart shows full (2), half (1) or empty (0),
	 * and that number is also its index in heartSprites.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	renderHearts(context) {
		const heartCount = this.maxHealth / 2;

		for (let index = 0; index < heartCount; index += 1) {
			const healthInThisHeart = this.health - index * 2;
			const fill = Math.max(0, Math.min(2, healthInThisHeart));

			this.heartSprites[fill]?.render(
				context,
				8 + index * 36,
				HUD_Y + 8,
				HUD_SCALE,
			);
		}
	}
}
