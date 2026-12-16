import Animation from "@lib/Animation.js";
import { EnemyStateName, ImageName } from "@src/enums.js";
import { loadSprites } from "@src/frames.js";
import { enemySprites } from "@src/sprites.js";
import ManFairyState from "./ManFairyState.js";

/**
 * The Man Fairy floats in place until the wizard comes within range, then
 * starts chasing him.
 */
export default class ManFairyIdleState extends ManFairyState {
	/** @type {readonly ActorFrame[]} */
	idleFrames;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {ManFairy} manFairy State owner.
	 */
	constructor(game, manFairy) {
		super(game, manFairy);
		this.idleFrames = loadSprites(
			game.images.get(ImageName.Fairy1),
			enemySprites.manFairy.idle,
			4,
		).map((sprite) => ({
			sprite,
			anchorX: sprite.width / 2,
			anchorY: sprite.height,
		}));
	}

	/**
	 * Forgets any old route and starts the idle animation.
	 *
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.manFairy.movementStrategy.reset();
		this.animation = new Animation(this.idleFrames, 0.15);
	}

	/**
	 * Starts chasing once the movement strategy notices the wizard.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);

		if (this.manFairy.movementStrategy.canDetect(this.manFairy)) {
			this.manFairy.stateMachine.change(EnemyStateName.Move);
		}
	}

	/**
	 * Floating in place doesn't hurt the wizard; only the swing does.
	 *
	 * @returns {undefined} No hitbox while idle.
	 */
	getHitbox() {
		return undefined;
	}
}
