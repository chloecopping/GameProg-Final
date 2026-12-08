import Animation from "@lib/Animation.js";
import { ImageName, PlayerStateName } from "@src/enums.js";
import { loadWizardFrames } from "@src/sprites.js";
import PlayerState from "./PlayerState.js";

/** Moves the wizard from held WASD or arrow input. */
export default class PlayerWalkingState extends PlayerState {
	/** @type {readonly ActorFrame[]} */
	runFrames;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Player} player Player that owns this state.
	 */
	constructor(game, player) {
		super(game, player);
		this.runFrames = loadWizardFrames(game.images.get(ImageName.WizardRun));
	}

	/**
	 * Starts the run cycle.
	 *
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.animation = new Animation(this.runFrames, 0.08);
	}

	/**
	 * Starts an action, or follows held movement input.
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
			this.player.stateMachine.change(PlayerStateName.Idle);
			return;
		}

		this.player.setFacing(direction);
		this.player.move(direction, this.player.speed * dt);
	}
}
