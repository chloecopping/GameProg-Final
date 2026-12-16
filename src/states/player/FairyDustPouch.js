import Sprite from "@lib/Sprite.js";
import Pickup from "@src/entities/Pickup.js";
import { ImageName, PlayerStateName } from "@src/enums.js";

/** A pouch of fairy dust a Man Fairy can drop. Each one adds 1 wand damage. */
export default class FairyDustPouch extends Pickup {
	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {number} x The x-coordinate of the pouch's position.
	 * @param {number} y The y-coordinate of the pouch's position.
	 */
	constructor(game, x, y) {
		super(
			new Sprite(game.images.get(ImageName.FairyDustPouch), 0, 0, 16, 16),
			x,
			y,
		);
	}

	/**
	 * Adds one dust to the wizard, tells the dust counter, and plays the
	 * reward animation.
	 *
	 * @param {Player} player The wizard who collected the pouch.
	 * @returns {void}
	 */
	collect(player) {
		player.dust += 1;
		player.notify({ type: "dust", value: player.dust });
		player.stateMachine.change(PlayerStateName.Reward);
	}
}
