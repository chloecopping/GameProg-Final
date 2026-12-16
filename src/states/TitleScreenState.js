import Input from "@lib/Input.js";
import State from "@lib/State.js";
import { musicTracks } from "@src/assets.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config.js";
import { FontName, StateName } from "@src/enums.js";
import Room from "@src/objects/Room.js";
import { renderMenuBackground } from "./menuBackground.js";

/**
 * Shows the title until the player starts the game or opens the instructions.
 *
 * @extends {State<unknown>}
 */
export default class TitleScreenState extends State {
	/** @type {Room} Field drawn behind the title. */
	background;

	/**
	 * @param {GameServices} game Browser and game services.
	 */
	constructor(game) {
		super(game);
		this.background = new Room(game);
	}

	/**
	 * Starts the theme, like the Zelda title screen.
	 *
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.game.music.play(musicTracks.title);
	}

	/**
	 * Starts the game when Enter is pressed, or opens the instructions when I is
	 * pressed.
	 *
	 * @param {number} _dt Elapsed seconds.
	 * @returns {void}
	 */
	update(_dt) {
		const { input, stateMachine } = this.game;

		if (input.isKeyPressed(Input.KEYS.ENTER)) {
			stateMachine.change(StateName.Play);
		} else if (input.isKeyPressed(Input.KEYS.I)) {
			stateMachine.change(StateName.Instructions);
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
		context.font = `72px ${FontName.Fabela}`;
		context.fillText("Man Fairy", CANVAS_WIDTH / 2, CANVAS_HEIGHT / 3);
		context.font = `30px ${FontName.FabiolaThomson}`;
		context.fillText(
			"Press Enter to play, I for instructions",
			CANVAS_WIDTH / 2,
			(CANVAS_HEIGHT * 2) / 3,
		);
	}
}
