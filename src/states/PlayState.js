import { isAABBCollision } from "@lib/Collision.js";
import { getRandomPositiveInteger } from "@lib/Random.js";
import State from "@lib/State.js";
import { musicTracks } from "@src/assets.js";
import {
	DEBUG_TOGGLE_KEY,
	FAIRY_SPAWN_MIN_DISTANCE,
	FAIRY_TOTAL,
	PLAYER_SPAWN_COLUMN,
	PLAYER_SPAWN_ROW,
	ROOM_COLUMNS,
	ROOM_ROWS,
	TILE_SIZE,
} from "@src/config.js";
import Pickup from "@src/entities/Pickup.js";
import Player from "@src/entities/Player.js";
import { StateName } from "@src/enums.js";
import ManFairy from "@src/objects/ManFairy.js";
import Prop from "@src/objects/Prop.js";
import Room from "@src/objects/Room.js";
import { isSolidTileAt, renderCollisionDebug } from "@src/roomCollision.js";
import DustCounter from "@src/services/DustCounter.js";
import UserInterface from "@src/services/UserInterface.js";
import FairyDustPouch from "@src/states/player/FairyDustPouch.js";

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

	/** @type {Pickup[]} Pickups lying on the field. */
	pickups = [];

	/** @type {number} Fairies killed so far this game. */
	fairiesDefeated = 0;

	/** @type {UserInterface} */
	userInterface;

	/** @type {DustCounter} */
	dustCounter;

	/**
	 * @param {GameServices} game Browser and game services.
	 */
	constructor(game) {
		super(game);
		this.room = new Room(game);
		this.player = this.createPlayer();
		this.userInterface = new UserInterface(game, this.player);
		this.dustCounter = new DustCounter(game, this.player);
	}

	/**
	 * Checks if the wizard is colliding with any enemies, and if so, damages the wizard and confirms the hit on the enemy.
	 *
	 * @returns {void}
	 */
	checkEnemyCollisions() {
		const playerState = this.player.state;
		const playerHitbox = playerState.getHitbox();

		for (const enemy of this.enemies) {
			if (
				playerHitbox &&
				playerState.canHit(enemy) &&
				enemy.state.isVulnerable &&
				isAABBCollision(playerHitbox, enemy.getHurtbox())
			) {
				enemy.takeDamage(playerState.attackDamage, this.player.position);
				playerState.confirmHit(enemy);
			}

			const enemyHitbox = enemy.state.getHitbox();

			if (
				enemyHitbox &&
				isAABBCollision(enemyHitbox, this.player.getHurtbox())
			) {
				this.player.takeDamage(enemy.contactDamage, enemy.position);
				enemy.state.confirmHit();
			}
		}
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
		this.userInterface = new UserInterface(this.game, this.player);
		this.player.subscribe(this.userInterface);
		this.dustCounter = new DustCounter(this.game, this.player);
		this.player.subscribe(this.dustCounter);
		this.pickups = [];
		this.watchDebugValues();
		this.game.music.play(musicTracks.field);

		this.fairiesDefeated = 0;
		this.enemies = [this.spawnFairy()];
	}

	/**
	 * Creates the next Man Fairy on a random open tile.
	 *
	 * @returns {ManFairy} The new fairy.
	 */
	spawnFairy() {
		return new ManFairy(this.game, this.room, this.player, {
			tileIndex: this.pickFairySpawnTile(),
			type: "manFairy",
			// Scaled with the zoomed-out map, so he still looks as fast as before.
			speed: 127,
		});
	}

	/**
	 * Picks a random tile for the next fairy: open, with open tiles all around
	 * it so he isn't stuck in a prop, and far enough from the wizard. Falls back
	 * to the old fixed spawn tile if no tile is found.
	 *
	 * @returns {number} Tile index, row by row.
	 */
	pickFairySpawnTile() {
		const { feet } = this.player;

		for (let attempt = 0; attempt < 200; attempt++) {
			const column = getRandomPositiveInteger(2, ROOM_COLUMNS - 3);
			const row = getRandomPositiveInteger(2, ROOM_ROWS - 3);
			const distance = Math.hypot(
				(column + 0.5) * TILE_SIZE - feet.x,
				(row + 0.5) * TILE_SIZE - feet.y,
			);

			if (
				distance >= FAIRY_SPAWN_MIN_DISTANCE &&
				this.isTileAreaOpen(column, row)
			) {
				return row * ROOM_COLUMNS + column;
			}
		}

		return 10 * ROOM_COLUMNS + 34;
	}

	/**
	 * Returns whether a tile and the 8 tiles around it are all open.
	 *
	 * @param {number} column Tile column.
	 * @param {number} row Tile row.
	 * @returns {boolean} Whether the 3 x 3 block has no solid tile.
	 */
	isTileAreaOpen(column, row) {
		for (let y = row - 1; y <= row + 1; y++) {
			for (let x = column - 1; x <= column + 1; x++) {
				if (isSolidTileAt(this.room, x, y)) {
					return false;
				}
			}
		}

		return true;
	}

	/** Stops the music and this game's debug values. @returns {void} */
	exit() {
		this.game.music.stop();
		this.game.debug.unwatch("Wizard");
		this.game.debug.unwatch("Man Fairy");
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

		// Reads this.enemies each time, since dead fairies are filtered out.
		this.game.debug.watch("Man Fairy", {
			health: () => {
				const [fairy] = this.enemies;

				return fairy ? `${fairy.health} / ${fairy.maxHealth}` : "none";
			},
			state: () => this.enemies[0]?.state.constructor.name ?? "none",
			defeated: () => `${this.fairiesDefeated} / ${FAIRY_TOTAL}`,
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

		this.checkEnemyCollisions();
		this.updatePickups(dt);
		this.dropPouches();
		this.replaceDefeatedFairies();
	}

	/**
	 * Removes fairies whose death animation has finished, then spawns the next
	 * one, or wins the game once all of them are defeated.
	 *
	 * @returns {void}
	 */
	replaceDefeatedFairies() {
		// The death state sets isRemoved once its animation finishes.
		const remaining = this.enemies.filter((enemy) => !enemy.isRemoved);
		this.fairiesDefeated += this.enemies.length - remaining.length;
		this.enemies = remaining;

		if (this.enemies.length > 0) {
			return;
		}

		if (this.fairiesDefeated >= FAIRY_TOTAL) {
			this.game.stateMachine.change(StateName.Victory);
			return;
		}

		this.enemies.push(this.spawnFairy());
	}

	/**
	 * Gives each fairy that just finished dying a chance to drop a fairy dust
	 * pouch where he fell. Like the Zelda Room.removeFinishedEnemies().
	 *
	 * @returns {void}
	 */
	dropPouches() {
		for (const enemy of this.enemies) {
			if (enemy.isRemoved && Math.random() < enemy.dropChance) {
				this.pickups.push(
					new FairyDustPouch(this.game, enemy.position.x, enemy.position.y),
				);
			}
		}
	}

	/**
	 * Counts down each pickup's collect delay, and collects the ones the
	 * wizard touches. Ported from the Zelda PlayState.updatePickups().
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	updatePickups(dt) {
		this.pickups = this.pickups.filter((pickup) => {
			pickup.update(dt);

			if (
				this.player.isDead ||
				pickup.collectDelay > 0 ||
				!isAABBCollision(this.player.getHurtbox(), pickup.getHurtbox())
			) {
				return true;
			}

			pickup.collect(this.player);
			return false;
		});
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

		// Pickups lie flat on the ground, so they are drawn under everything.
		for (const pickup of this.pickups) {
			pickup.render(context, this.room.position);
		}

		/** @type {(Player | Prop | ManFairy)[]} */
		const drawables = [...this.room.props, ...this.enemies];

		// A dead wizard is drawn last, after the HUD, so the death state's
		// white fade covers everything else.
		if (!this.player.isDead) {
			drawables.push(this.player);
		}

		drawables.sort((first, second) => first.sortY - second.sortY);

		for (const drawable of drawables) {
			drawable.render(context);
		}

		this.userInterface.render(context);
		this.dustCounter.render(context);

		if (this.player.isDead) {
			this.player.render(context);
		}
	}
}
