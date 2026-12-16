import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import {
	PLAYER_REWARD_BOB_HEIGHT,
	PLAYER_REWARD_DURATION,
	PLAYER_REWARD_ICON_OFFSET,
	PLAYER_REWARD_RISE_DURATION,
} from "@src/config.js";
import { ImageName, PlayerStateName, SoundName } from "@src/enums.js";
import { loadWizardFrames } from "@src/sprites.js";
import PlayerState from "./PlayerState.js";

/**
 * Plays the wizard's reward animation after he picks up a fairy dust pouch:
 * he raises his wand while the dust icon rises over his head, then he returns
 * to idle. Ported from the Zelda PlayerKeyState.
 */
export default class PlayerRewardState extends PlayerState {
	/** @type {readonly ActorFrame[]} */
	rewardFrames;

	/** @type {Sprite} */
	iconSprite;

	/** @type {number} Seconds since the reward started, for moving the icon. */
	elapsed = 0;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Player} player Player that owns this state.
	 */
	constructor(game, player) {
		super(game, player);
		// The Wizard Pack has no "hold item up" frames, so he raises his wand
		// with his second attack animation instead.
		this.rewardFrames = loadWizardFrames(
			game.images.get(ImageName.WizardAttack2),
		);
		this.iconSprite = new Sprite(
			game.images.get(ImageName.FairyDustIcon),
			0,
			0,
			16,
			16,
		);
	}

	/**
	 * Plays the reward animation, then returns the wizard to idle.
	 *
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.elapsed = 0;
		// Plays the raise once, holding the last frame until the state ends.
		this.animation = new Animation(
			this.rewardFrames,
			PLAYER_REWARD_DURATION / 2 / this.rewardFrames.length,
			1,
		);
		this.game.sounds.play(SoundName.EnemyHit);

		this.timer.after(PLAYER_REWARD_DURATION, () => {
			this.player.stateMachine.change(PlayerStateName.Idle);
		});
	}

	/**
	 * Advances the wand animation and the rising icon.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);
		this.elapsed += dt;
	}

	/**
	 * Returns how far above the wizard's feet the dust icon is: it rises
	 * quickly at first and slows down, then bobs once it is over his head.
	 *
	 * @returns {number} Height in pixels above his feet.
	 */
	getIconHeight() {
		const progress = Math.min(this.elapsed / PLAYER_REWARD_RISE_DURATION, 1);
		const eased = 1 - (1 - progress) ** 2;
		const bob =
			progress < 1
				? 0
				: Math.sin((this.elapsed - PLAYER_REWARD_RISE_DURATION) * 10) *
					PLAYER_REWARD_BOB_HEIGHT;

		return eased * PLAYER_REWARD_ICON_OFFSET + bob;
	}

	/**
	 * Draws the wizard, then the dust icon rising over his head.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		super.render(context);

		const { feet, room } = this.player;
		this.iconSprite.render(
			context,
			Math.round(room.position.x + feet.x - this.iconSprite.width / 2),
			Math.round(room.position.y + feet.y - this.getIconHeight()),
		);
	}
}
