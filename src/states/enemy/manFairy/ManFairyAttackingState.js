import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import {
	FAIRY_ATTACK_ACTIVE_END,
	FAIRY_ATTACK_ACTIVE_START,
	FAIRY_ATTACK_DURATION,
	FAIRY_ATTACK_REACH,
} from "@src/config.js";
import { linkSprites } from "@src/config/sprites.js";
import { ImageName, PlayerStateName, SoundName } from "@src/enums.js";
import PlayerState from "./PlayerState.js";
import ManFairyState from "./ManFairyState.js";

/** Performs a brief, movement-locking sword attack. */
export default class ManFairyAttackingState extends ManFairyState {
	/** @type {boolean} */
	isHitboxActive = false;

	/** @type {Record<Facing, readonly ActorFrame[]>} */
	swordFrames;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Player} player Player that owns this state.
	 */
	constructor(game, player) {
		super(game, player);
		const swing = Sprite.loadByConfig(
			game.images.get(ImageName.Fairy1),
			linkSprites["sword-swing"],
		);
		const down = swing.down ?? [];
		const up = swing.up ?? [];
		const left = swing.left ?? [];

		if (down.length !== 3 || up.length !== 3 || left.length !== 3) {
			throw new Error("Link needs three sword frames for down, up, and left.");
		}

		// Down and left frames have Link's body at their right edge, so shifting
		// each frame left by its extra width keeps his body still. Mirrored right
		// frames put the body at their left edge and need no shift.
		this.swordFrames = {
			down: down.map((sprite) => ({
				sprite,
				isMirrored: false,
				offsetX: TILE_SIZE - sprite.width,
			})),
			up: up.map((sprite) => ({
				sprite,
				isMirrored: false,
				offsetY: -16,
			})),
			left: left.map((sprite) => ({
				sprite,
				isMirrored: false,
				offsetX: TILE_SIZE - sprite.width,
				offsetY: -16,
			})),
			right: left.map((sprite) => ({
				sprite,
				isMirrored: true,
				offsetY: -16,
			})),
		};
	}

	/**
	 * Starts the swing and schedules its damage window and end.
	 *
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.isHitboxActive = false;
		const frames = this.swordFrames;
		setFacing(getDirectionToward(player.x - fairy.x, player.y - fairy.y));
		this.animation = new Animation(
			frames,
			FAIRY_ATTACK_DURATION / frames.length,
			1,
		);

		this.timer.after(PLAYER_SWORD_ACTIVE_START, () => {
			this.isHitboxActive = true;
		});
		this.timer.after(PLAYER_SWORD_ACTIVE_END, () => {
			this.isHitboxActive = false;
		});
		this.timer.after(PLAYER_SWORD_DURATION, () => {
			this.player.stateMachine.change(PlayerStateName.Move);
		});
	}

	/** Puts the sword away, even if the swing is interrupted.
	 * @returns {void}
	 * **/
	exit() {
		this.isHitboxActive = false;
		super.exit();
	}

	/**
	 * Returns the tile in front of Link while the swing's damage window is open.
	 *
	 * @returns {CollisionRectangle | undefined} Sword hitbox, if active.
	 */
	getHitbox() {
		return this.isHitboxActive
			? this.manFairy.getAreaInFront(FAIRY_ATTACK_REACH, 40)
			: undefined;
	}
}
