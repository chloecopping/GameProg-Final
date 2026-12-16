import { EnemyStateName } from "@src/enums.js";
import ManFairyState from "./ManFairyState.js";

/**
 * The Man Fairy hasn't seen the wizard yet, so his movement strategy has him
 * wander around slowly. Once he notices the wizard, he starts chasing.
 */
export default class ManFairyIdleState extends ManFairyState {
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
	 * Forgets any old route and starts the walk animation.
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
	 * Starts chasing once the strategy notices the wizard. Until then the
	 * strategy wanders, and the walk animation turns with him.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);

		const { movementStrategy } = this.manFairy;

		if (movementStrategy.canDetect(this.manFairy)) {
			this.manFairy.stateMachine.change(EnemyStateName.Move);
			return;
		}

		const facing = this.manFairy.facing;
		movementStrategy.update(this.manFairy, dt);

		if (this.manFairy.facing !== facing) {
			this.restartWalkingAnimation(this.walkingFrames);
		}
	}

	/**
	 * Wandering into the wizard doesn't hurt him; only the swing does.
	 *
	 * @returns {undefined} No hitbox while idle.
	 */
	getHitbox() {
		return undefined;
	}
}
