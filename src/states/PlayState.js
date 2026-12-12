import State from "@lib/State.js";
import { musicTracks } from "@src/assets.js";
import {
	DEBUG_TOGGLE_KEY,
	PLAYER_SPAWN_COLUMN,
	PLAYER_SPAWN_ROW,
} from "@src/config.js";
import Player from "@src/entities/Player.js";
import Prop from "@src/objects/Prop.js";
import Room from "@src/objects/Room.js";
import { renderCollisionDebug } from "@src/roomCollision.js";
import ManFairy from "@src/objects/ManFairy.js";

/**
 * Runs the game itself: the grass field and the wizard. The field and wizard
 * are rebuilt each time the state is entered, so a new game starts fresh.
 *
 * @extends {State<unknown>}
 */
export default class PlayState extends State {
	/** @type {Room} */
	room;

	/** @type {Player} */
	player;
	/** @type {ManFairy[]} Enemies that are alive in the current field. */
	enemies = [];

	/**
	 * @param {GameServices} game Browser and game services.
	 */
	constructor(game) {
		super(game);
		this.room = new Room(game);
		this.player = this.createPlayer();
	}

	/**
	 * Builds a fresh field and wizard, and starts the music.
	 *
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.room = new Room(this.game);
		this.player = this.createPlayer();
		this.watchDebugValues();
		this.game.music.play(musicTracks.field);

		this.enemies = [
			new ManFairy(this.game, this.room, this.player, {
				tileIndex: 10 * 40 + 34, // row 10, column 34 (40 columns per row)
				type: "manFairy",
				speed: 65,
			}),
		];
	}

	/** Stops the music and this game's debug values. @returns {void} */
	exit() {
		this.game.music.stop();
		this.game.debug.unwatch("Wizard");
		super.exit();
	}

	/** @returns {Player} A wizard at the spawn tile of the current field. */
	createPlayer() {
		return new Player(
			this.game,
			this.room,
			PLAYER_SPAWN_COLUMN,
			PLAYER_SPAWN_ROW,
		);
	}

	/**
	 * Lists the live values the debug panel shows.
	 *
	 * @returns {void}
	 */
	watchDebugValues() {
		const { player } = this;

		this.game.debug.watch("Wizard", {
			state: () => player.state.constructor.name,
			x: () => player.position.x,
			y: () => player.position.y,
			facing: () => player.facing,
		});
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		const { debug, input } = this.game;

		if (input.isKeyPressed(DEBUG_TOGGLE_KEY)) {
			debug.setVisible(!debug.isVisible);
		}

		this.player.update(dt);

		for (const enemy of this.enemies) {
			enemy.update(dt);
		}
	}

	/**
	 * Draws the ground, then the props and wizard from back to front.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		this.room.render(context);

		if (this.game.debug.isVisible) {
			renderCollisionDebug(context, this.room);
		}

		/** @type {(Player | Prop | ManFairy)[]} */
		const drawables = [...this.room.props, ...this.enemies, this.player];

		drawables.sort((first, second) => first.sortY - second.sortY);

		for (const drawable of drawables) {
			drawable.render(context);
		}
	}
}
