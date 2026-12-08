import Animation from "@lib/Animation.js";
import State from "@lib/State.js";
import Timer from "@lib/Timer.js";

/**
 * Base state for one enemy behavior. It advances the state's animation and
 * Timer, and cancels the Timer on exit, so subclasses only add what differs.
 *
 * It is also the combat contract shared by every enemy state. PlayState asks
 * the active state for the hitbox that hurts Link and whether the enemy can
 * be hurt, so a state that attacks or exposes a weak point overrides only
 * what applies to it. By default the enemy's body hurts Link on contact and
 * Link can hurt it.
 *
 * @template [Props=unknown] Transition data type.
 * @extends {State<Props>}
 */
export default class EnemyState extends State {
	/** @type {Enemy} */
	enemy;

	/**
	 * This state's animation. Subclasses narrow its frame type.
	 *
	 * @type {Animation<unknown> | undefined}
	 */
	animation;

	/** @type {Timer} */
	timer = new Timer();

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Enemy} enemy Enemy that owns this state.
	 */
	constructor(game, enemy) {
		super(game);
		this.enemy = enemy;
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
	 * Returns the rectangle that hurts Link right now, or undefined when this
	 * state cannot hurt him. By default it is the whole body; Link's damage
	 * cooldown stops repeated contact damage.
	 *
	 * @returns {CollisionRectangle | undefined} Damage rectangle, if any.
	 */
	getHitbox() {
		return this.enemy.getHurtbox();
	}

	/**
	 * Called after this state's hitbox hurts Link, so an attack that hits
	 * once can stop offering its hitbox. Contact damage has nothing to use up.
	 *
	 * @returns {void}
	 */
	confirmHit() {}

	/** @returns {boolean} Whether Link's attacks can hurt the enemy in this state. */
	get isVulnerable() {
		return true;
	}
}
