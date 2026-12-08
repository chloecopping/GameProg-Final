import Graphic from "@lib/Graphic.js";
import Sprite from "@lib/Sprite.js";

/**
 * Loads one row of sprites from a sheet. It throws when the row has fewer
 * frames than the caller needs, so a broken sprite config fails at start-up
 * instead of drawing nothing. Copied from the Zelda frames.js.
 *
 * @param {Graphic} image Sprite sheet.
 * @param {readonly SpriteFrameDefinition[]} config Frame rectangles in the row.
 * @param {number} [count=1] Fewest frames the caller needs.
 * @returns {Sprite[]} The row's sprites, in config order.
 */
export function loadSprites(image, config, count = 1) {
	const sprites = Sprite.loadByConfig(image, { row: config }).row ?? [];

	if (sprites.length < count) {
		throw new Error(
			`Expected ${count} sprites, but the config has ${sprites.length}.`,
		);
	}

	return sprites;
}

/**
 * Builds directional walking frames from four sprites, like the Zelda
 * version. Each frame is anchored at the middle of its bottom edge, which
 * Entity.renderFrame() puts on the entity's feet. Entity mirrors the sprite
 * when facing left, so left and right share frames.
 *
 * @param {Sprite} down Facing-down sprite.
 * @param {Sprite} up Facing-up sprite.
 * @param {Sprite} leftOne First sideways step.
 * @param {Sprite} leftTwo Second sideways step.
 * @returns {Record<Facing, readonly ActorFrame[]>} Frames by direction.
 */
export function createWalkingFrames(down, up, leftOne, leftTwo) {
	/** @param {Sprite} sprite @returns {ActorFrame} */
	const anchored = (sprite) => ({
		sprite,
		anchorX: sprite.width / 2,
		anchorY: sprite.height,
	});

	return {
		down: [anchored(down), anchored(up)],
		up: [anchored(up), anchored(down)],
		left: [anchored(leftOne), anchored(leftTwo)],
		right: [anchored(leftOne), anchored(leftTwo)],
	};
}
