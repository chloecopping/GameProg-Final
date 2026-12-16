import Sprite from "@lib/Sprite.js";
import { CANVAS_HEIGHT, HUD_HEIGHT, HUD_SCALE } from "@src/config.js";
import { FontName, ImageName } from "@src/enums.js";

/** The HUD is the strip at the bottom of the screen, below the room. */
const HUD_Y = CANVAS_HEIGHT - HUD_HEIGHT;

/**
 * Shows how many fairy dust pouches the wizard has, next to the hearts. It
 * subscribes to the wizard like the hearts do, and only changes when told.
 */
export default class DustCounter {
	/** @type {number} */
	dust;

	/** @type {Sprite} */
	iconSprite;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Player} player The wizard whose dust is shown.
	 */
	constructor(game, player) {
		// Copies the starting value once; after that it only hears about changes.
		this.dust = player.dust;
		this.iconSprite = new Sprite(
			game.images.get(ImageName.FairyDustIcon),
			0,
			0,
			16,
			16,
		);
	}

	/**
	 * Called by Player.notify() whenever a value changes.
	 *
	 * @param {{ type: string, value: number }} notification What changed.
	 * @returns {void}
	 */
	update(notification) {
		if (notification.type === "dust") {
			this.dust = notification.value;
		}
	}

	/**
	 * Draws the pouch icon and the dust count, right of the hearts.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		this.iconSprite.render(context, 132, HUD_Y + 8, HUD_SCALE);

		context.save();
		context.fillStyle = "white";
		context.font = `28px ${FontName.FabiolaThomson}`;
		context.textBaseline = "top";
		context.fillText(this.dust.toString(), 172, HUD_Y + 10);
		context.restore();
	}
}
