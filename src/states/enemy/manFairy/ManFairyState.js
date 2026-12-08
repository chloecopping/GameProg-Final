import Animation from "@lib/Animation.js";
import { ImageName } from "@src/enums.js";
import { createWalkingFrames, loadSprites } from "@src/frames.js";
import { enemySprites } from "@src/sprites.js";
import EnemyState from "../EnemyState.js";

/**
 * Base state for one ManFairy behavior and its drawing.
 *
 * @extends {EnemyState<unknown>}
 */
export default class ManFairyState extends EnemyState {
	/** @type {ManFairy} */
	manFairy;

	/** @type {Animation<ActorFrame> | undefined} */
	animation = undefined;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {ManFairy} manFairy State owner.
	 */
	constructor(game, manFairy) {
		super(game, manFairy);
		this.manFairy = manFairy;
	}

	/**
	 * Draws this state's current frame in the ManFairy's room.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		const frame = this.animation?.getCurrentFrame();

		if (frame) {
			this.manFairy.renderFrame(context, frame);
		}
	}

	/**
	 * Builds the ManFairy's directional walking frames.
	 *
	 * @returns {Record<Facing, readonly ActorFrame[]>} Frames by direction.
	 */
	loadWalkingFrames() {
		const [down, up, leftOne, leftTwo] = loadSprites(
			this.game.images.get(ImageName.Fairy1),
			enemySprites.manFairy.walk,

			4,
		);

		return createWalkingFrames(down, up, leftOne, leftTwo);
	}

	/**
	 * Restarts a walking cycle for the ManFairy's current facing direction.
	 *
	 * @param {Record<Facing, readonly ActorFrame[]>} walkingFrames Frames by direction.
	 * @returns {void}
	 */
	restartWalkingAnimation(walkingFrames) {
		this.animation = new Animation(walkingFrames[this.manFairy.facing], 0.2);
	}
}
