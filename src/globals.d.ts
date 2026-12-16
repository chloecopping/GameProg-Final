// Every typedef used by more than one file goes in here, so the whole game
// shares one definition. A typedef only one file uses can stay in that file.

import type SpriteClass from "@lib/Sprite.js";
import type VectorValue from "@lib/Vector.js";
import type EntityClass from "./entities/Entity.js";
import type PlayerEntity from "./entities/Player.js";
import type EnemyEntity from "./objects/Enemy.js";
import type ManFairyEntity from "./objects/ManFairy.js";
import type RoomObject from "./objects/Room.js";
import type MovementStrategyEntity from "./strategies/MovementStrategy.js";

declare global {
	// Runtime class aliases used by JSDoc across the game.
	type Entity = EntityClass;
	type Player = PlayerEntity;
	type Room = RoomObject;
	type Enemy = EnemyEntity;
	type ManFairy = ManFairyEntity;
	type MovementStrategy = MovementStrategyEntity;
	type Vector = VectorValue;
	type TileSprite = SpriteClass;

	/** What the wizard tells its observers (the HUD) when a value changes. */
	type WizardNotification =
		| { type: "health"; value: number; max: number }
		| { type: "dust"; value: number };

	/** Anything that subscribes to the wizard, like the hearts and dust counter. */
	type WizardObserver = {
		update(notification: WizardNotification): void;
	};

	type EnemyStates = {
		readonly Idle: "idle";
		readonly Move: "move";
		readonly Attacking: "attacking";
		readonly Death: "death";
	};

	/** Every movement strategy name the strategy dictionary knows. */
	type MovementStrategyName = "stand" | "wander" | "aStar";

	/** Every enemy type that can be spawned. */
	type EnemyType = "manFairy";

	type EnemySpawnDefinition = {
		readonly tileIndex: number;
		readonly type: EnemyType;
		readonly health?: number;
		readonly speed?: number;
		readonly contactDamage?: number;
		readonly movement?: MovementStrategyName;
	};

	type EnemyDefinition = {
		readonly health: number;
		readonly speed: number;
		readonly contactDamage: number;
		/** Default movement strategy. Without one, the enemy stands still. */
		readonly movement?: MovementStrategyName;
		/** Chance to drop a pickup when defeated, from 0 to 1. */
		readonly dropChance: number;
	};

	type ManFairyDefinition = EnemyDefinition & {
		readonly movement: MovementStrategyName;
	};

	/**
	 * One animation frame, with the point inside it (anchorX, anchorY) that
	 * is drawn on the entity's feet.
	 */
	type ActorFrame = {
		readonly sprite: SpriteClass;
		readonly anchorX: number;
		readonly anchorY: number;
	};

	// Direction values shared by movement and attacks.
	type Directions = {
		readonly Up: "up";
		readonly Down: "down";
		readonly Left: "left";
		readonly Right: "right";
	};

	/** One of the four directions an entity can face or move. */
	type Facing = Directions[keyof Directions];

	/** A tile on the room grid. */
	type GridCell = {
		readonly column: number;
		readonly row: number;
	};

	type PlayerStates = {
		readonly Idle: "idle";
		readonly Walking: "walking";
		readonly Attacking: "attacking";
		readonly Death: "death";
		readonly Reward: "reward";
	};

	/** One frame's rectangle on a sprite sheet, used by Sprite.loadByConfig(). */
	type SpriteFrameDefinition = {
		x: number;
		y: number;
		width: number;
		height: number;
	};

	/** Every kind of prop the props sheet has. */
	type PropType = "tree" | "bush" | "barrel" | "fence" | "sign" | "post";

	/** A prop's rectangle on its sheet and its solid footprint in tiles. */
	type PropSpriteDefinition = SpriteFrameDefinition & {
		readonly columns: number;
		readonly rows: number;
	};

	/** Where a prop stands: the top-left tile of its solid base. */
	type PropDefinition = {
		readonly type: PropType;
		readonly column: number;
		readonly row: number;
	};

	// Uncomment if you load lib/Matter.js in index.html.
	// // biome-ignore lint/suspicious/noExplicitAny: this copy of Matter ships without types.
	// const Matter: any;
}
