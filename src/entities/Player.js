import Input from "@lib/Input.js";
import StateMachine from "@lib/StateMachine.js";
import { PLAYER_SPEED } from "@src/config.js";
import { Direction, PlayerStateName } from "@src/enums.js";
import PlayerAttackState from "@src/states/player/PlayerAttackState.js";
import PlayerIdleState from "@src/states/player/PlayerIdleState.js";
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

	/** @type {StateMachine} */
	stateMachine;

	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {Room} room Room the wizard starts in.
	 * @param {number} column Starting tile column.
	 * @param {number} row Starting tile row.
	 */
	constructor(services, room, column, row) {
		super(room, column, row);
		this.services = services;

		this.stateMachine = new StateMachine();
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
		this.stateMachine.update(dt);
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
		this.stateMachine.render(context);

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
