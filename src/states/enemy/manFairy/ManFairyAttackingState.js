import Animation from "@lib/Animation.js";
import {
	FAIRY_ATTACK_ACTIVE_END,
	FAIRY_ATTACK_ACTIVE_START,
	FAIRY_ATTACK_DURATION,
	FAIRY_ATTACK_REACH,
} from "@src/config.js";
import { getDirectionToward } from "@src/directions.js";
import { EnemyStateName, ImageName } from "@src/enums.js";
import { loadSprites } from "@src/frames.js";
import { enemySprites } from "@src/sprites.js";
import ManFairyState from "./ManFairyState.js";

/** Performs a brief, movement-locking swing at the wizard. */
export default class ManFairyAttackingState extends ManFairyState {
	/** @type {boolean} */
	isHitboxActive = false;

	/** @type {boolean} */
	hasHit = false;

	/** @type {readonly ActorFrame[]} */
	attackFrames;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {ManFairy} manFairy ManFairy that owns this state.
	 */
	constructor(game, manFairy) {
		super(game, manFairy);
		this.attackFrames = loadSprites(
			game.images.get(ImageName.Fairy1),
			enemySprites.manFairy.attack,
			4,
		).map((sprite) => ({
			sprite,
			anchorX: sprite.width / 2,
			anchorY: sprite.height,
		}));
	}

	/**
	 * Turns toward the wizard, starts the swing and schedules its damage
	 * window and end.
	 *
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.isHitboxActive = false;
		this.hasHit = false;

		const { player, position } = this.manFairy;
		this.manFairy.setFacing(
			getDirectionToward(
				player.position.x - position.x,
				player.position.y - position.y,
			),
		);

		this.animation = new Animation(
			this.attackFrames,
			FAIRY_ATTACK_DURATION / this.attackFrames.length,
			1,
		);

		this.timer.after(FAIRY_ATTACK_ACTIVE_START, () => {
			this.isHitboxActive = true;
		});
		this.timer.after(FAIRY_ATTACK_ACTIVE_END, () => {
			this.isHitboxActive = false;
		});
		this.timer.after(FAIRY_ATTACK_DURATION, () => {
			this.manFairy.stateMachine.change(EnemyStateName.Move);
		});
	}

	/** Puts the swing away, even if it is interrupted. @returns {void} */
	exit() {
		this.isHitboxActive = false;
		super.exit();
	}

	/**
	 * Returns the area in front of the Man Fairy while the swing's damage
	 * window is open and it has not hit yet.
	 *
	 * @returns {CollisionRectangle | undefined} Swing hitbox, if active.
	 */
	getHitbox() {
		return this.isHitboxActive && !this.hasHit
			? this.manFairy.getAreaInFront(FAIRY_ATTACK_REACH, 40)
			: undefined;
	}

	/** Stops the swing from hitting more than once. @returns {void} */
	confirmHit() {
		this.hasHit = true;
	}
}
