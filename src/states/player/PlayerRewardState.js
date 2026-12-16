import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import {
	PLAYER_REWARD_DURATION,
	PLAYER_REWARD_ICON_OFFSET,
} from "@src/config.js";
import { ImageName, PlayerStateName, SoundName } from "@src/enums.js";
import { loadWizardFrames } from "@src/sprites.js";
import PlayerState from "./PlayerState.js";

const FRAME_INTERVAL = 0.1;

/**
 * Holds the fairy dust pouch up over the wizard's head for a moment, then
 * returns to idle. Ported from the Zelda PlayerKeyState.
 */
export default class PlayerRewardState extends PlayerState {
	/** @type {readonly ActorFrame[]} */
	rewardFrames;

	/** @type {Sprite} */
	iconSprite;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Player} player Player that owns this state.
	 */
	constructor(game, player) {
		super(game, player);
		// The wizard has no "hold item up" frames, so he stands still.
		this.rewardFrames = loadWizardFrames(game.images.get(ImageName.WizardIdle));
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
		this.animation = new Animation(this.rewardFrames, FRAME_INTERVAL);
		this.game.sounds.play(SoundName.EnemyHit);

		this.timer.after(PLAYER_REWARD_DURATION, () => {
			this.player.stateMachine.change(PlayerStateName.Idle);
		});
	}

	/**
	 * Draws the wizard, then the pouch icon above his head.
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
			Math.round(room.position.y + feet.y - PLAYER_REWARD_ICON_OFFSET),
		);
	}
}
