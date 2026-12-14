import Input from "@lib/Input.js";
import State from "@lib/State.js";
import { musicTracks } from "@src/assets.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config.js";
import { FontName, StateName } from "@src/enums.js";
import Room from "@src/objects/Room.js";
import { renderMenuBackground } from "./menuBackground.js";

/** Lines of the goal, shown above the controls. */
const GOAL_LINES = [
	"You stole the Man Fairy's wand, and now the fairies want it back.",
	"Defeat every Man Fairy without losing all your hearts.",
	"Fairy dust pouches make your wand hit harder.",
];

/** Each control: the keys, then what they do. */
const CONTROLS = [
	["W A S D or arrow keys", "Move"],
	["Enter or Space", "Swing your wand"],
	["Walk over a pouch", "Collect fairy dust"],
	["Escape", "Back to the title"],
];

/**
 * Teaches the controls and the goal before the first game.
 *
 * @extends {State<unknown>}
 */
export default class InstructionsState extends State {
	/** @type {Room} Field drawn behind the instructions. */
	background;

	/**
	 * @param {GameServices} game Browser and game services.
	 */
	constructor(game) {
		super(game);
		this.background = new Room(game);
	}

	/**
	 * Keeps the title theme playing while the instructions are open.
	 *
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.game.music.play(musicTracks.title);
	}

	/**
	 * @param {number} _dt Elapsed seconds.
	 * @returns {void}
	 */
	update(_dt) {
		if (this.game.input.isKeyPressed(Input.KEYS.ESCAPE)) {
			this.game.stateMachine.change(StateName.TitleScreen);
		}
	}

	/**
	 * Draws the goal, then a two-column table of keys and what they do.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		renderMenuBackground(context, this.background);

		const centreX = CANVAS_WIDTH / 2;

		context.fillStyle = "white";
		context.textAlign = "center";
		context.font = `44px ${FontName.Fabela}`;
		context.fillText("How to Play", centreX, 80);

		context.font = `20px ${FontName.FabiolaThomson}`;
		GOAL_LINES.forEach((line, index) => {
			context.fillText(line, centreX, 140 + index * 30);
		});

		context.font = `28px ${FontName.FabiolaThomson}`;
		context.fillText("Controls", centreX, 280);

		context.font = `20px ${FontName.FabiolaThomson}`;
		CONTROLS.forEach(([keys, action], index) => {
			const y = 325 + index * 34;

			context.textAlign = "right";
			context.fillText(keys, centreX - 20, y);
			context.textAlign = "left";
			context.fillText(action, centreX + 20, y);
		});

		context.textAlign = "center";
		context.font = `18px ${FontName.FabiolaThomson}`;
		context.fillText("Press Escape to go back", centreX, CANVAS_HEIGHT - 30);
	}
}
