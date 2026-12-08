// Every typedef used by more than one file goes in here, so the whole game
// shares one definition. A typedef only one file uses can stay in that file.

import type SpriteClass from "@lib/Sprite.js";
import type PlayerEntity from "./entities/Player.js";
import type RoomObject from "./objects/Room.js";

declare global {
	// Runtime class aliases used by JSDoc across the game.
	type Player = PlayerEntity;
	type Room = RoomObject;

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

	type PlayerStates = {
		readonly Idle: "idle";
		readonly Walking: "walking";
		readonly Attacking: "attacking";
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
