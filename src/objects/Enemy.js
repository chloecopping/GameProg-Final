import Vector from "@lib/Vector.js";
import {
	ENEMY_HEALTH_BAR_HEIGHT,
	ENEMY_HEALTH_BAR_OFFSET,
	ENEMY_HEALTH_BAR_WIDTH,
	ENEMY_HIT_FLASH_DURATION,
	ENEMY_HIT_FLASH_INTERVAL,
	ENEMY_KNOCKBACK_DISTANCE,
	ENEMY_KNOCKBACK_DURATION,
	ROOM_COLUMNS,
} from "@src/config.js";
import { getDirectionToward } from "@src/directions.js";
import Entity from "@src/entities/Entity.js";
import { EnemyStateName, SoundName } from "@src/enums.js";
import { isAreaOpen } from "@src/roomCollision.js";
import { movementStrategies } from "@src/strategies/movementStrategies.js";
import EnemyDeathState from "../states/enemy/EnemyDeathState.js";
import EnemyState from "../states/enemy/EnemyState.js";

/**
 * Reusable combat and collision contract for all dungeon enemies. Whether an
 * enemy can hurt Link, or be hurt, is answered by its active EnemyState.
 */
export default class Enemy extends Entity {
	/** @type {GameServices} */
	services;

	/** @type {Player} */
	player;

	/** @type {EnemySpawnDefinition} */
	spawn;

	/** @type {MovementStrategy} */
	movementStrategy;

	/** @type {number} */
	speed;

	/** @type {number} */
	contactDamage;

	/**
	 * Set by the death state once its explosion finishes, so the room drops
	 * the enemy.
	 *
	 * @type {boolean}
	 */
	isRemoved = false;

	/** @type {number} */
	knockbackRemaining = 0;

	/** @type {Facing} */
	knockbackDirection = "down";

	/** @type {number} Seconds left of the blink after a hit. */
	hitFlashRemaining = 0;

	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {Room} room Enemy's owning room.
	 * @param {Player} player Link, whom the enemy can hurt.
	 * @param {EnemySpawnDefinition} spawn Spawn data.
	 * @param {EnemyDefinition} definition Type defaults.
	 */
	constructor(services, room, player, spawn, definition) {
		super(
			room,
			spawn.tileIndex % ROOM_COLUMNS,
			Math.floor(spawn.tileIndex / ROOM_COLUMNS),
		);

		// A hurtbox smaller than a tile leaves slack on each side, so being a
		// pixel off-centre doesn't snag on a solid tile next to the path.
		const hurtbox = new Vector(12, 8);

		this.position = new Vector(
			this.position.x + (this.dimensions.x - hurtbox.x) / 2,
			this.position.y + (this.dimensions.y - hurtbox.y) / 2,
		);
		this.dimensions = hurtbox;

		this.services = services;
		this.player = player;
		this.spawn = spawn;
		this.movementStrategy = this.createMovementStrategy(spawn, definition);
		this.health = spawn.health ?? definition.health;
		this.speed = spawn.speed ?? definition.speed;
		this.contactDamage = spawn.contactDamage ?? definition.contactDamage;
		this.stateMachine.add(
			EnemyStateName.Death,
			new EnemyDeathState(services, this),
		);

		this.maxHealth = this.health;

		this.dropChance = definition.dropChance; // 50% chance to drop something
		// this.position.x += (TILE_SIZE - this.getHurtbox().width) / 2; // Center the enemy horizontally in its tile
		// this.position.y += TILE_SIZE - this.getHurtbox().height; // Align the enemy's bottom with the bottom of its tile
	}

	/**
	 * Creates this enemy's own movement strategy, named by the spawn or by its
	 * type's default. An enemy with no strategy name stands still.
	 *
	 * @param {EnemySpawnDefinition} spawn Spawn that may override the strategy.
	 * @param {EnemyDefinition} definition Type defaults.
	 * @returns {MovementStrategy} New strategy instance for this enemy.
	 */
	createMovementStrategy(spawn, definition) {
		const name = spawn.movement ?? definition.movement ?? "stand";

		return new movementStrategies[name]();
	}

	/**
	 * Updates knockback feedback, otherwise the active state.
	 *
	 * Knockback is a flag here rather than an enemy state (unlike Link's
	 * PlayerHurtState) because it must pause whatever the enemy was doing,
	 * timers included, and then let it carry on. Changing state would exit
	 * the current state and cancel its timers.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		this.hitFlashRemaining = Math.max(0, this.hitFlashRemaining - dt);

		if (this.knockbackRemaining > 0) {
			this.updateKnockback(dt);
			return;
		}

		super.update(dt);
	}

	/** @returns {EnemyState} The active state, which answers for the enemy's combat. */
	get state() {
		return /** @type {EnemyState} */ (this.stateMachine.currentState);
	}

	/**
	 * Applies sword damage and begins knockback or death feedback.
	 *
	 * @param {number} amount Sword damage.
	 * @param {Vector} sourcePosition Link position.
	 * @returns {void}
	 */
	takeDamage(amount, sourcePosition) {
		if (this.isDead || this.knockbackRemaining > 0) {
			return;
		}

		super.takeDamage(amount, sourcePosition);

		if (this.health === 0) {
			this.services.sounds.play(SoundName.EnemyKill);
			this.stateMachine.change(EnemyStateName.Death);
			return;
		}

		this.services.sounds.play(SoundName.EnemyHit);
		this.knockbackDirection = getDirectionToward(
			this.position.x - sourcePosition.x,
			this.position.y - sourcePosition.y,
		);
		this.knockbackRemaining = ENEMY_KNOCKBACK_DURATION;
		this.hitFlashRemaining = ENEMY_HIT_FLASH_DURATION;
	}

	/**
	 * Returns whether the enemy should draw this frame, blinking for a moment
	 * after a hit, like the wizard does.
	 *
	 * @returns {boolean} Whether the enemy is on a visible blink interval.
	 */
	get isVisible() {
		if (this.hitFlashRemaining === 0) {
			return true;
		}

		const flashElapsed = ENEMY_HIT_FLASH_DURATION - this.hitFlashRemaining;

		return Math.floor(flashElapsed / ENEMY_HIT_FLASH_INTERVAL) % 2 === 0;
	}

	/**
	 * Slides the enemy away from the last hit, stopping at walls.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	updateKnockback(dt) {
		const speed = ENEMY_KNOCKBACK_DISTANCE / ENEMY_KNOCKBACK_DURATION;
		const step = Math.min(dt, this.knockbackRemaining);

		this.move(this.knockbackDirection, speed * step);
		this.knockbackRemaining -= step;
	}

	/**
	 * Returns whether this enemy's hurtbox fits at a position without
	 * touching a solid tile. Exit passages do not count, so enemies stay in
	 * their room.
	 *
	 * @param {Vector} position Candidate top-left position.
	 * @returns {boolean} Whether the enemy can occupy the location.
	 */
	canOccupy(position) {
		return isAreaOpen(this.room, this.getHurtbox(position));
	}

	/**
	 * Lets the active state draw the enemy, then adds its health bar and
	 * collision overlays while it is alive.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		if (this.isVisible) {
			super.render(context);
		}

		if (!this.isDead) {
			this.renderHealthBar(context);
		}

		if (this.services.debug.isVisible && !this.isDead) {
			this.renderDebug(context);
		}
	}

	/**
	 * Draws a small bar above the enemy's head that shrinks with each hit.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	renderHealthBar(context) {
		const { feet } = this;
		const x = Math.round(
			this.room.position.x + feet.x - ENEMY_HEALTH_BAR_WIDTH / 2,
		);
		const y = Math.round(
			this.room.position.y + feet.y - ENEMY_HEALTH_BAR_OFFSET,
		);
		const filledWidth = Math.round(
			(ENEMY_HEALTH_BAR_WIDTH * this.health) / this.maxHealth,
		);

		context.save();
		context.fillStyle = "rgba(0, 0, 0, 0.6)";
		context.fillRect(
			x - 1,
			y - 1,
			ENEMY_HEALTH_BAR_WIDTH + 2,
			ENEMY_HEALTH_BAR_HEIGHT + 2,
		);
		context.fillStyle = "#e03c3c";
		context.fillRect(x, y, filledWidth, ENEMY_HEALTH_BAR_HEIGHT);
		context.restore();
	}

	/**
	 * Draws the hurtbox, any damage hitbox, and the movement strategy's overlay.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	renderDebug(context) {
		this.renderDebugRectangle(
			context,
			this.getHurtbox(),
			"rgba(255, 0, 255, 0.55)",
		);

		const hitbox = this.state.getHitbox();

		if (hitbox) {
			this.renderDebugRectangle(context, hitbox, "rgba(255, 192, 0, 0.55)");
		}

		this.movementStrategy.renderDebug(context, this);
	}
}
