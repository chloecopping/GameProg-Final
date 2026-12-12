import Animation from "@lib/Animation.js";
import { ImageName, PlayerStateName } from "@src/enums.js";
import { loadWizardFrames } from "@src/sprites.js";
import PlayerState from "./PlayerState.js";

/** Waits for movement or attack input while the wizard stands still. */
export default class PlayerIdleState extends PlayerState {
	/** @type {readonly ActorFrame[]} */
	idleFrames;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Player} player Player that owns this state.
	 */
	constructor(game, player) {
		super(game, player);
		this.idleFrames = loadWizardFrames(game.images.get(ImageName.WizardIdle));
	}

	/**
	 * Starts the idle loop.
	 *
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.animation = new Animation(this.idleFrames, 0.12);
	}

	/**
	 * Swings the wand, or starts walking from held input.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);

		if (this.tryStartAction()) {
			return;
		}

		const direction = this.player.getHeldDirection();

		if (!direction) {
			return;
		}

		this.player.setFacing(direction);
		this.player.stateMachine.change(PlayerStateName.Walking);
	}
}
