import { FAIRY_ATTACK_COOLDOWN, FAIRY_ATTACK_RANGE } from "@src/config.js";
import { EnemyStateName } from "@src/enums.js";
import ManFairyState from "./ManFairyState.js";

/**
 * The Man Fairy's chasing state: his movement strategy decides how he
 * moves. Goes back to idle when he loses the wizard, and swings when close.
 */
export default class ManFairyMoveState extends ManFairyState {
	/** @type {Record<Facing, readonly ActorFrame[]>} */
	walkingFrames;

	/** Seconds left before the Man Fairy can swing again. */
	attackDelay = 0;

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
		this.attackDelay = FAIRY_ATTACK_COOLDOWN;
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
		this.attackDelay = Math.max(0, this.attackDelay - dt);

		if (!this.manFairy.movementStrategy.canDetect(this.manFairy)) {
			this.manFairy.stateMachine.change(EnemyStateName.Idle);
			return;
		}

		const facing = this.manFairy.facing;

		this.manFairy.movementStrategy.update(this.manFairy, dt);

		if (this.attackDelay <= 0 && this.isPlayerInAttackRange()) {
			this.manFairy.stateMachine.change(EnemyStateName.Attacking);
			return;
		}
		if (this.manFairy.facing !== facing) {
			this.restartWalkingAnimation(this.walkingFrames);
		}
	}

	/**
	 * Walking into the wizard does not hurt them; only the swing does.
	 *
	 * @returns {undefined} No hitbox while moving.
	 */
	getHitbox() {
		return undefined;
	}

	/**
	 * Checks if the wizard is close enough to swing at, like canDetect() in
	 * AStarMovementStrategy.
	 *
	 * @returns {boolean} Whether the wizard is in attack range.
	 */
	isPlayerInAttackRange() {
		const { player, position } = this.manFairy;
		const dx = player.position.x - position.x;
		const dy = player.position.y - position.y;

		return Math.hypot(dx, dy) <= FAIRY_ATTACK_RANGE;
	}
}
