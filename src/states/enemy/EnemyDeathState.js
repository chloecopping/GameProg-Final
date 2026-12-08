import Animation from "@lib/Animation.js";
import { TILE_SIZE } from "@src/config.js";
import { ImageName } from "@src/enums.js";
import { loadSprites } from "@src/frames.js";
import { itemSprites } from "@src/sprites.js";
import EnemyState from "./EnemyState.js";

const FRAME_INTERVAL = 0.15;

/**
 * Plays the shared death explosion over a defeated enemy's tile. A dying
 * enemy neither hurts Link nor can be hurt.
 */
export default class EnemyDeathState extends EnemyState {
	/** @type {Animation<TileSprite>} */
	animation;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Enemy} enemy Enemy that owns this state.
	 */
	constructor(game, enemy) {
		super(game, enemy);

		const sprites = loadSprites(
			game.images.get(ImageName.Fairy1),
			itemSprites.explode,
		);

		this.animation = new Animation(sprites, FRAME_INTERVAL, 1);
	}

	/**
	 * Starts the explosion from its first frame.
	 *
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.animation.refresh();
	}

	/**
	 * Advances the explosion, then lets the room drop the enemy.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);

		if (this.animation.isDone()) {
			this.enemy.isRemoved = true;
		}
	}

	/** @returns {undefined} A dying enemy cannot hurt Link. */
	getHitbox() {
		return undefined;
	}

	/** @returns {boolean} A dying enemy cannot be hurt again. */
	get isVulnerable() {
		return false;
	}

	/**
	 * Draws the explosion over the enemy's tile. Once it finishes, the room
	 * removes the enemy before the next draw.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		const sprite = this.animation.getCurrentFrame();
		const { position, room } = this.enemy;

		sprite.render(
			context,
			Math.round(room.position.x + position.x + (TILE_SIZE - sprite.width) / 2),
			Math.round(room.position.y + position.y),
		);
	}
}
