import Animation from "@lib/Animation.js";
import Input from "@lib/Input.js";
import State from "@lib/State.js";
import Timer from "@lib/Timer.js";
import { PlayerStateName } from "@src/enums.js";

/**
 * Base state for one mutually exclusive wizard behaviour, its animation,
 * timer, and drawing. Ported from the Zelda PlayerState.
 *
 * @template [Props=unknown] Transition data type.
 * @extends {State<Props>}
 */
export default class PlayerState extends State {
	/** @type {Player} */
	player;

	/** @type {Animation<ActorFrame> | undefined} */
	animation;

	/** @type {Timer} */
	timer = new Timer();

	/**
	 * Enemies this state's attack has already hit, so it hits each only once.
	 *
	 * @type {Set<Enemy>}
	 */
	hitEnemies = new Set();

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Player} player Player that owns this state.
	 */
	constructor(game, player) {
		super(game);
		this.player = player;
	}

	/**
	 * Starts each visit with no enemies hit yet.
	 *
	 * @param {Props} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.hitEnemies.clear();
	}
	/**
	 * Advances this state's animation and scheduled work.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		this.animation?.update(dt);
		this.timer.update(dt);
	}

	/** Cancels scheduled work so it cannot fire after leaving this state. @returns {void} */
	exit() {
		this.timer.cancelAll();
		super.exit();
	}

	/**
	 * Draws this state's current frame at the wizard's feet.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		const frame = this.animation?.getCurrentFrame();

		if (frame) {
			this.player.renderFrame(context, frame);
		}
	}

	/**
	 * Returns whether this state's attack may still damage an enemy.
	 *
	 * @param {Enemy} enemy Enemy the attack touches.
	 * @returns {boolean} Whether the enemy can be hit.
	 */
	canHit(enemy) {
		return !this.hitEnemies.has(enemy);
	}

	/**
	 * Records a hit so this state's attack cannot hit that enemy again.
	 *
	 * @param {Enemy} enemy Enemy that was hit.
	 * @returns {void}
	 */
	confirmHit(enemy) {
		this.hitEnemies.add(enemy);
	}

	/**
	 * Returns this state's active attack hitbox. Most states have none.
	 *
	 * @returns {CollisionRectangle | undefined} Active attack hitbox.
	 */
	getHitbox() {
		return undefined;
	}

	/** @returns {number} Damage this state's attack deals. */
	get attackDamage() {
		return 0;
	}

	/**
	 * Starts the action for a pressed key: Enter or Space swings the wand.
	 * Standing and walking share these controls, so both call this before
	 * handling movement.
	 *
	 * @returns {boolean} Whether an action started and the caller should stop.
	 */
	tryStartAction() {
		const { input } = this.game;

		if (
			input.isKeyPressed(Input.KEYS.ENTER) ||
			input.isKeyPressed(Input.KEYS.SPACE)
		) {
			this.player.stateMachine.change(PlayerStateName.Attacking);
			return true;
		}

		return false;
	}
}
