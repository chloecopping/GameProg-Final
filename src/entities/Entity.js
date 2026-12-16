import StateMachine from "@lib/StateMachine.js";
import Vector from "@lib/Vector.js";
import { TILE_SIZE } from "@src/config.js";
import { stepUntilBlocked } from "@src/directions.js";
import { Direction } from "@src/enums.js";
import { isAreaOpen } from "@src/roomCollision.js";

/**
 * Shared physical and visual foundation for the characters, ported from the
 * Zelda Actor class.
 *
 * `position` is the top-left of the entity's hurtbox: a small box at its
 * feet. It is what collides with solid tiles, what attacks hit, and its
 * bottom edge sets the draw order. Sprites are drawn anchored to the middle
 * of the hurtbox's bottom edge.
 */
export default class Entity {
	/** @type {Room} */
	room;

	/** @type {Vector} */
	position;

	/** @type {Vector} Hurtbox width and height. */
	dimensions = new Vector(16, 10);

	/** @type {Facing} */
	facing = Direction.Down;

	/**
	 * The sprites only face left or right, so up and down keep whichever way
	 * the entity last faced sideways.
	 *
	 * @type {boolean}
	 */
	isFacingLeft = false;

	/**
	 * Each subclass registers its own states here.
	 *
	 * @type {StateMachine}
	 */
	stateMachine = new StateMachine();

	/** @type {number} */
	maxHealth = 0;

	/** @type {number} */
	health = 0;

	/** @returns {boolean} Whether the entity has run out of health. */
	get isDead() {
		return this.health === 0;
	}

	/**
	 * Lowers health by an amount, never below 0. Subclasses add their own reactions.
	 *
	 * @param {number} amount Damage to take.
	 * @param {Vector} [_sourcePosition] Where the hit came from.
	 * @returns {void}
	 */
	takeDamage(amount, _sourcePosition) {
		this.health = Math.max(0, this.health - amount);
	}

	/**
	 * Updates the active state.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		this.stateMachine.update(dt);
	}

	/**
	 * Lets the active state draw the entity.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		this.stateMachine.render(context);
	}

	/**
	 * @param {Room} room Room the entity is in.
	 * @param {number} column Starting tile column.
	 * @param {number} row Starting tile row.
	 */
	constructor(room, column, row) {
		this.room = room;
		this.position = new Vector(
			column * TILE_SIZE + (TILE_SIZE - this.dimensions.x) / 2,
			row * TILE_SIZE + (TILE_SIZE - this.dimensions.y) / 2,
		);
	}

	/**
	 * Returns the entity's hurtbox.
	 *
	 * @param {Vector} [position=this.position] Position used to calculate the hurtbox.
	 * @returns {CollisionRectangle} Hurtbox in room pixels.
	 */
	getHurtbox(position = this.position) {
		return {
			x: position.x,
			y: position.y,
			width: this.dimensions.x,
			height: this.dimensions.y,
		};
	}

	/** @returns {Vector} Room-relative point between the entity's feet. */
	get feet() {
		return new Vector(
			this.position.x + this.dimensions.x / 2,
			this.position.y + this.dimensions.y,
		);
	}

	/** @returns {number} Room-relative bottom of the hurtbox, for depth sorting. */
	get sortY() {
		return this.position.y + this.dimensions.y;
	}

	/**
	 * Returns a box in front of the entity, where a wand swing lands, like
	 * the Zelda getTileInFront(). Sideways it reaches out level with the
	 * body; up and down it reaches past the head or feet.
	 *
	 * @param {number} reach How far the box extends from the hurtbox.
	 * @param {number} bodyHeight How tall the box is when swinging sideways.
	 * @returns {CollisionRectangle} Attack area in room pixels.
	 */
	getAreaInFront(reach, bodyHeight) {
		const { x, y, width, height } = this.getHurtbox();

		switch (this.facing) {
			case Direction.Left:
				return {
					x: x - reach,
					y: y + height - bodyHeight,
					width: reach,
					height: bodyHeight,
				};
			case Direction.Right:
				return {
					x: x + width,
					y: y + height - bodyHeight,
					width: reach,
					height: bodyHeight,
				};
			case Direction.Up:
				return {
					x: x - reach / 2 + width / 2,
					y: y - reach,
					width: reach,
					height: reach,
				};
			default:
				return {
					x: x - reach / 2 + width / 2,
					y: y + height,
					width: reach,
					height: reach,
				};
		}
	}

	/**
	 * Returns whether the entity's hurtbox fits at a position in its room.
	 *
	 * @param {Vector} position Candidate top-left position.
	 * @returns {boolean} Whether the entity can stand there.
	 */
	canOccupy(position) {
		return isAreaOpen(this.room, this.getHurtbox(position));
	}

	/**
	 * Moves up to a distance in one direction, one pixel at a time, stopping
	 * flush against anything solid.
	 *
	 * @param {Facing} direction Movement direction.
	 * @param {number} distance Requested pixel distance.
	 * @returns {number} Actual pixel distance moved.
	 */
	move(direction, distance) {
		const { position, moved } = stepUntilBlocked(
			this.position,
			direction,
			distance,
			(next) => this.canOccupy(next),
		);

		this.position = position;

		return moved;
	}

	/**
	 * Changes the entity's facing direction.
	 *
	 * @param {Facing} direction New facing direction.
	 * @returns {boolean} Whether the facing direction changed.
	 */
	setFacing(direction) {
		if (direction === Direction.Left) {
			this.isFacingLeft = true;
		} else if (direction === Direction.Right) {
			this.isFacingLeft = false;
		}

		if (this.facing === direction) {
			return false;
		}

		this.facing = direction;
		return true;
	}

	/**
	 * Draws a frame with its anchor on the entity's feet, mirrored when the
	 * entity faces left.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {ActorFrame} frame Frame to draw.
	 * @returns {void}
	 */
	renderFrame(context, frame) {
		const { feet } = this;
		const { sprite } = frame;
		const footX = Math.round(this.room.position.x + feet.x);
		const y = Math.round(this.room.position.y + feet.y - frame.anchorY);

		if (!this.isFacingLeft) {
			sprite.render(context, footX - frame.anchorX, y);
			return;
		}

		context.save();
		context.translate(footX + frame.anchorX, y);
		context.scale(-1, 1);
		sprite.render(context, 0, 0);
		context.restore();
	}

	/**
	 * Fills a room-relative rectangle for collision debugging.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {CollisionRectangle} rectangle Rectangle to fill.
	 * @param {string} colour Fill colour.
	 * @returns {void}
	 */
	renderDebugRectangle(context, rectangle, colour) {
		context.save();
		context.fillStyle = colour;
		context.fillRect(
			Math.round(this.room.position.x + rectangle.x),
			Math.round(this.room.position.y + rectangle.y),
			rectangle.width,
			rectangle.height,
		);
		context.restore();
	}
}
