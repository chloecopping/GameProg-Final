// Every typedef used by more than one file goes in here, so the whole game
// shares one definition. A typedef only one file uses can stay in that file.

import type RoomObject from "./objects/Room.js";

declare global {
	// Runtime class aliases used by JSDoc across the game.
	type Room = RoomObject;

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
