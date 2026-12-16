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
	["Enter", "Swing your wand"],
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
	 * Returns to the title when Escape is pressed.
	 *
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

		context.save();

		// A darker panel behind the text, so the field doesn't show through it.
		context.fillStyle = "rgba(0, 0, 0, 0.6)";
		context.fillRect(centreX - 480, 40, 960, CANVAS_HEIGHT - 80);

		// A soft shadow keeps thin letters readable on any background.
		context.shadowColor = "black";
		context.shadowBlur = 4;
		context.shadowOffsetX = 2;
		context.shadowOffsetY = 2;

		context.fillStyle = "white";
		context.textAlign = "center";
		context.font = `64px ${FontName.Fabela}`;
		context.fillText("How to Play", centreX, 120);

		context.font = `30px ${FontName.FabiolaThomson}`;
		GOAL_LINES.forEach((line, index) => {
			context.fillText(line, centreX, 190 + index * 42);
		});

		context.font = `40px ${FontName.Fabela}`;
		context.fillText("Controls", centreX, 370);

		context.font = `30px ${FontName.FabiolaThomson}`;
		CONTROLS.forEach(([keys, action], index) => {
			const y = 430 + index * 46;

			// Keys in gold on the left, what they do in white on the right.
			context.fillStyle = "#ffd54a";
			context.textAlign = "right";
			context.fillText(keys, centreX - 24, y);
			context.fillStyle = "white";
			context.textAlign = "left";
			context.fillText(action, centreX + 24, y);
		});

		context.textAlign = "center";
		context.font = `26px ${FontName.FabiolaThomson}`;
		context.fillText("Press Escape to go back", centreX, CANVAS_HEIGHT - 64);

		context.restore();
	}
}
