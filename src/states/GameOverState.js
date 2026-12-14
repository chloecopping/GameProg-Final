import Input from "@lib/Input.js";
import State from "@lib/State.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config.js";
import { StateName } from "@src/enums.js";
import Room from "@src/objects/Room.js";
import { renderMenuBackground } from "./menuBackground.js";

/**
 * Shows the end of the game until the player returns to the title.
 *
 * @extends {State<unknown>}
 */
export default class GameOverState extends State {
	/** @type {Room} Field drawn behind the message. */
	background;

	/**
	 * @param {GameServices} game Browser and game services.
	 */
	constructor(game) {
		super(game);
		this.background = new Room(game);
	}

	/**
	 * @param {number} _dt Elapsed seconds.
	 * @returns {void}
	 */
	update(_dt) {
		if (this.game.input.isKeyPressed(Input.KEYS.ENTER)) {
			this.game.stateMachine.change(StateName.TitleScreen);
		}
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		renderMenuBackground(context, this.background);

		context.fillStyle = "white";
		context.textAlign = "center";
		context.font = "56px sans-serif";
		context.fillText("Game Over", CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2);
		context.font = "22px sans-serif";
		context.fillText(
			"Press Enter to return to the title",
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT - 60,
		);
	}
}
