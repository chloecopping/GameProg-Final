import ManFairyState from "./ManFairyState.js";

/** Lets the ManFairy's movement strategy decide how it moves. */
export default class ManFairyMoveState extends ManFairyState {
	/** @type {Record<Facing, readonly ActorFrame[]>} */
	walkingFrames;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {ManFairy} manFairy State owner.
	 */
	constructor(game, manFairy) {
		super(game, manFairy);
		this.walkingFrames = this.loadWalkingFrames();
	}

	/**
	 * Resets the movement strategy and starts the directional walk animation.
	 *
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.manFairy.movementStrategy.reset();
		this.restartWalkingAnimation(this.walkingFrames);
	}

	/**
	 * Delegates how to move to the strategy, then turns the walk animation
	 * if the facing changed.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);

		const facing = this.manFairy.facing;

		this.manFairy.movementStrategy.update(this.manFairy, dt);

		if (this.manFairy.facing !== facing) {
			this.restartWalkingAnimation(this.walkingFrames);
		}
	}
}
