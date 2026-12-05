import Input from "@lib/Input.js";
import State from "@lib/State.js";
import { DEBUG_TOGGLE_KEY } from "@src/config.js";
import { StateName } from "@src/enums.js";
import Room from "@src/objects/Room.js";
import { renderCollisionDebug } from "@src/roomCollision.js";

/**
 * Runs the game itself. For now it only draws the grass field.
 *
 * @extends {State<unknown>}
 */
export default class PlayState extends State {
	/** @type {Room} */
	room;

	/**
	 * @param {GameServices} game Browser and game services.
	 */
	constructor(game) {
		super(game);
		this.room = new Room(game);
	}

	/**
	 * @param {number} _dt Elapsed seconds.
	 * @returns {void}
	 */
	update(_dt) {
		const { debug, input, stateMachine } = this.game;

		if (input.isKeyPressed(DEBUG_TOGGLE_KEY)) {
			debug.setVisible(!debug.isVisible);
		}

		// Placeholder until the game has a real way to end.
		if (input.isKeyPressed(Input.KEYS.ENTER)) {
			stateMachine.change(StateName.GameOver);
		}
	}

	/**
	 * Draws the ground, then the props from back to front.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		this.room.render(context);

		const props = [...this.room.props].sort(
			(first, second) => first.sortY - second.sortY,
		);

		for (const prop of props) {
			prop.render(context);
		}

		if (this.game.debug.isVisible) {
			renderCollisionDebug(context, this.room);
		}
	}
}
