import Animation from "@lib/Animation.js";
import {} from "@src/config/sprites.js";
import { ImageName, PlayerStateName, SoundName } from "@src/enums.js";
import { loadSprites } from "@src/frames.js";
import PlayerState from "./PlayerState.js";
import Pickup from "@src/objects/Pickup.js";
import { loadWizardFrames } from "@src/sprites.js";

const FRAME_INTERVAL = 0.1;

/** Plays Link's reward animation, then returns to idle. */
export default class PlayerRewardState extends PlayerState {
	/** @type {readonly ActorFrame[]} */
	keyRetrieveFrames;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Player} player Player that owns this state.
	 */
	constructor(game, player) {
		super(game, player);
		const sprites = loadWizardFrames(game.images.get(ImageName.WizardIdle));

		this.keyRetrieveFrames = sprites.map((sprite) => ({
			sprite,
			isMirrored: false,
		}));
	}

	/**
	 * Plays the reward animation, then returns Link to idle.
	 *
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		super.render(context);
		this.player.feet.x -= 8;
		this.player.feet.y -= 70;
		this.animation = new Animation(this.keyRetrieveFrames, FRAME_INTERVAL, 0.6);
		this.game.sounds.play(SoundName.EnemyHit);

		const animationDuration = this.keyRetrieveFrames.length * FRAME_INTERVAL;

		this.timer.after(animationDuration, () => {
			this.player.stateMachine.change(PlayerStateName.Idle);
		});
	}
}
