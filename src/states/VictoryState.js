import Input from "@lib/Input.js";
import State from "@lib/State.js";
import { musicTracks } from "@src/assets.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH, FAIRY_TOTAL } from "@src/config.js";
import { FontName, StateName } from "@src/enums.js";
import Room from "@src/objects/Room.js";
import { renderMenuBackground } from "./menuBackground.js";

/**
 * Shows the win screen after the last Man Fairy dies, until the player
 * returns to the title.
 *
 * @extends {State<unknown>}
 */
export default class VictoryState extends State {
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
	 * Plays the title music again, since the fight is over.
	 *
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.game.music.play(musicTracks.title);
	}

	/**
	 * Returns to the title when Enter is pressed.
	 *
	 * @param {number} _dt Elapsed seconds.
	 * @returns {void}
	 */
	update(_dt) {
		if (this.game.input.isKeyPressed(Input.KEYS.ENTER)) {
			this.game.stateMachine.change(StateName.TitleScreen);
		}
	}

	/**
	 * Draws the field background and the win message.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		renderMenuBackground(context, this.background);

		context.fillStyle = "white";
		context.textAlign = "center";
		context.font = `72px ${FontName.Fabela}`;
		context.fillText("You Win!", CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2);
		context.font = `30px ${FontName.FabiolaThomson}`;
		context.fillText(
			`You defeated all ${FAIRY_TOTAL} Man Fairies`,
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT / 2 + 40,
		);
		context.fillText(
			"Press Enter to return to the title",
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT - 60,
		);
	}
}
