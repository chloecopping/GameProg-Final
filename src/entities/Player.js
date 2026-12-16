import Input from "@lib/Input.js";
import {
	PLAYER_BLINK_INTERVAL,
	PLAYER_DAMAGE_COOLDOWN,
	PLAYER_SPEED,
} from "@src/config.js";
import { Direction, PlayerStateName, SoundName } from "@src/enums.js";
import PlayerAttackState from "@src/states/player/PlayerAttackState.js";
import PlayerDeathState from "@src/states/player/PlayerDeathState.js";
import PlayerIdleState from "@src/states/player/PlayerIdleState.js";
import PlayerRewardState from "@src/states/player/PlayerRewardState.js";
import PlayerState from "@src/states/player/PlayerState.js";
import PlayerWalkingState from "@src/states/player/PlayerWalkingState.js";
import Entity from "./Entity.js";

/**
 * The wizard who stole the Man Fairy's wand: walks and swings it. Ported
 * from the Zelda Player (Link).
 */
export default class Player extends Entity {
	/** @type {GameServices} */

	services;

	/** @type {number} */
	speed = PLAYER_SPEED;

	/** @type {Set<WizardObserver>} HUD parts listening for changes. */
	observers = new Set();

	maxHealth = 6;
	health = 6;
	/** Fairy dust pouches collected; each one adds 1 wand damage. */
	dust = 0;

	damageCooldown = 0; // seconds remaining until the wizard can take damage again

	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {Room} room Room the wizard starts in.
	 * @param {number} column Starting tile column.
	 * @param {number} row Starting tile row.
	 */
	constructor(services, room, column, row) {
		super(room, column, row);
		this.services = services;

		this.stateMachine.add(
			PlayerStateName.Idle,
			new PlayerIdleState(services, this),
		);
		this.stateMachine.add(
			PlayerStateName.Walking,
			new PlayerWalkingState(services, this),
		);
		this.stateMachine.add(
			PlayerStateName.Attacking,
			new PlayerAttackState(services, this),
		);
		this.stateMachine.add(
			PlayerStateName.Death,
			new PlayerDeathState(services, this),
		);
		this.stateMachine.add(
			PlayerStateName.Reward,
			new PlayerRewardState(services, this),
		);
		this.setFacing(Direction.Right);
		this.stateMachine.change(PlayerStateName.Idle);
	}

	/**
	 * Updates the wizard's active state.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		// Count down the invulnerability window, so the wizard can be hurt again.
		this.damageCooldown = Math.max(0, this.damageCooldown - dt);
		super.update(dt);
	}

	/**
	 * Takes damage from an attack, unless the wizard is still invincible
	 * from the last hit.
	 *
	 * @param {number} amount The amount of damage to take.
	 * @param {Vector} _sourcePosition The position of the attack's source (unused for now, kept for knockback later).
	 * @returns {void}
	 */
	takeDamage(amount, _sourcePosition) {
		if (this.isDead || this.damageCooldown > 0) return;

		super.takeDamage(amount, _sourcePosition);
		this.damageCooldown = PLAYER_DAMAGE_COOLDOWN; // so one touch isn't 60 hits a second
		this.notify({ type: "health", value: this.health, max: this.maxHealth }); // updates the hearts

		// Like Zelda: the death state plays the animation, then shows Game Over.
		if (this.health === 0) {
			this.stateMachine.change(PlayerStateName.Death);
			return;
		}

		this.services.sounds.play(SoundName.Hurt);
	}

	/**
	 * Returns whether the wizard should draw this frame, blinking while
	 * invincible after a hit, like Link in Zelda.
	 *
	 * @returns {boolean} Whether the wizard is on a visible blink interval.
	 */
	get isVisible() {
		if (this.damageCooldown === 0 || this.isDead) {
			return true;
		}

		const invincibleElapsed = PLAYER_DAMAGE_COOLDOWN - this.damageCooldown;

		return Math.floor(invincibleElapsed / PLAYER_BLINK_INTERVAL) % 2 === 0;
	}

	/**
	 * Subscribes an observer to wizard events.
	 *
	 * @param {WizardObserver} observer A wizard observer to subscribe.
	 * @returns {void}
	 */
	subscribe(observer) {
		this.observers.add(observer);
	}

	/**
	 * Unsubscribes an observer from wizard events.
	 *
	 * @param {WizardObserver} observer A wizard observer to unsubscribe.
	 * @returns {void}
	 */
	unsubscribe(observer) {
		this.observers.delete(observer);
	}

	/**
	 * Notifies all observers of a wizard event, such as a health change.
	 *
	 * @param {WizardNotification} notification What changed, sent to every observer.
	 * @returns {void}
	 */
	notify(notification) {
		for (const observer of this.observers) {
			observer.update(notification);
		}
	}

	/** @returns {PlayerState} The active state, which answers for the wizard's actions. */
	get state() {
		return /** @type {PlayerState} */ (this.stateMachine.currentState);
	}

	/** @returns {Facing | undefined} Held direction (WASD or arrows), if any. */
	getHeldDirection() {
		const { input } = this.services;

		if (input.isKeyHeld(Input.KEYS.W) || input.isKeyHeld(Input.KEYS.ARROW_UP)) {
			return Direction.Up;
		}

		if (
			input.isKeyHeld(Input.KEYS.S) ||
			input.isKeyHeld(Input.KEYS.ARROW_DOWN)
		) {
			return Direction.Down;
		}

		if (
			input.isKeyHeld(Input.KEYS.A) ||
			input.isKeyHeld(Input.KEYS.ARROW_LEFT)
		) {
			return Direction.Left;
		}

		if (
			input.isKeyHeld(Input.KEYS.D) ||
			input.isKeyHeld(Input.KEYS.ARROW_RIGHT)
		) {
			return Direction.Right;
		}

		return undefined;
	}

	/**
	 * Lets the active state draw the wizard, then adds collision overlays.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		if (this.isVisible) {
			super.render(context);
		}

		if (!this.services.debug.isVisible) {
			return;
		}

		this.renderDebugRectangle(
			context,
			this.getHurtbox(),
			"rgba(0, 128, 255, 0.55)",
		);

		const hitbox = this.state.getHitbox();

		if (hitbox) {
			this.renderDebugRectangle(context, hitbox, "rgba(255, 192, 0, 0.55)");
		}
	}
}
