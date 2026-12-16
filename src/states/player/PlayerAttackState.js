import Animation from "@lib/Animation.js";
import {
	PLAYER_WAND_ACTIVE_END,
	PLAYER_WAND_ACTIVE_START,
	PLAYER_WAND_DAMAGE,
	PLAYER_WAND_DURATION,
	PLAYER_WAND_REACH,
} from "@src/config.js";
import { ImageName, PlayerStateName, SoundName } from "@src/enums.js";
import { loadWizardFrames } from "@src/sprites.js";
import PlayerState from "./PlayerState.js";

/** How tall the wand's hitbox is when swinging sideways. */
const WAND_BODY_HEIGHT = 56;

/**
 * Performs a brief, movement-locking wand swing. Ported from the Zelda
 * PlayerSwordState.
 */
export default class PlayerAttackState extends PlayerState {
	/** @type {boolean} */
	isHitboxActive = false;

	/** @type {readonly ActorFrame[]} */
	swingFrames;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Player} player Player that owns this state.
	 */
	constructor(game, player) {
		super(game, player);
		this.swingFrames = loadWizardFrames(
			game.images.get(ImageName.WizardAttack1),
		);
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
		this.game.sounds.play(SoundName.Wand);
		this.animation = new Animation(
			this.swingFrames,
			PLAYER_WAND_DURATION / this.swingFrames.length,
			1,
		);

		this.timer.after(PLAYER_WAND_ACTIVE_START, () => {
			this.isHitboxActive = true;
		});
		this.timer.after(PLAYER_WAND_ACTIVE_END, () => {
			this.isHitboxActive = false;
		});
		this.timer.after(PLAYER_WAND_DURATION, () => {
			this.player.stateMachine.change(PlayerStateName.Idle);
		});
	}

	/** Puts the wand away, even if the swing is interrupted. @returns {void} */
	exit() {
		this.isHitboxActive = false;
		super.exit();
	}

	/**
	 * Returns the area in front of the wizard while the swing's damage window
	 * is open.
	 *
	 * @returns {CollisionRectangle | undefined} Wand hitbox, if active.
	 */
	getHitbox() {
		return this.isHitboxActive
			? this.player.getAreaInFront(PLAYER_WAND_REACH, WAND_BODY_HEIGHT)
			: undefined;
	}

	/** @returns {number} Damage one swing deals. */
	get attackDamage() {
		return PLAYER_WAND_DAMAGE + this.player.dust;
	}
}
