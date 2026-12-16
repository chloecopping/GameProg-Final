import { FAIRY_ATTACK_RANGE, FAIRY_ATTACK_COOLDOWN } from "@src/config.js";
import ManFairyState from "./ManFairyState.js";

/** Lets the ManFairy's movement strategy decide how it moves. */
export default class ManFairyMoveState extends ManFairyState {
	/** @type {Record<Facing, readonly ActorFrame[]>} */
	walkingFrames;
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
		this.attackDelay -= 1;
		const facing = this.manFairy.facing;

		this.manFairy.movementStrategy.update(this.manFairy, dt);

		if (this.attackDelay <= 0 && this.isPlayerInAttackRange(this.manFairy)) {
			this.manFairy.stateMachine.change("attacking");
			return;
		}
		if (this.manFairy.facing !== facing) {
			this.restartWalkingAnimation(this.walkingFrames);
		}
	}

	/**
	 * Returns undefined because the Man Fairy doesn't hurt the wizard by walking into them.
	 * @returns
	 */
	getHitbox() {
		return undefined; // Man Fairy doesn't hurt the wizard by walking into them.
	}

	/**
	 * Checks if the player is within the attack range of the enemy.
	 *
	 * @param {ManFairy} enemy The enemy to check.
	 * @returns {boolean} True if the player is in attack range, false otherwise.
	 */
	isPlayerInAttackRange(enemy) {
		const dx = enemy.player.position.x - enemy.position.x;
		const dy = enemy.player.position.y - enemy.position.y;

		return Math.hypot(dx, dy) <= FAIRY_ATTACK_RANGE;
	}
}
