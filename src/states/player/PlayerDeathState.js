import Animation from "@lib/Animation.js";
import { ImageName, SoundName, StateName } from "@src/enums.js";
import { loadWizardFrames } from "@src/sprites.js";
import PlayerState from "./PlayerState.js";

const FRAME_INTERVAL = 0.1;
const WHITE_SCREEN_HOLD_DURATION = 1;

/**
 * Plays the wizard's death animation, white fade, and final-pose hold, then
 * shows Game Over. Ported from the Zelda PlayerDeathState.
 */
export default class PlayerDeathState extends PlayerState {
	/** @type {number} */
	fadeOpacity = 0;

	/** @type {readonly ActorFrame[]} */
	deathFrames;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Player} player Player that owns this state.
	 */
	constructor(game, player) {
		super(game, player);
		this.deathFrames = loadWizardFrames(game.images.get(ImageName.WizardDeath));
	}

	/**
	 * Stops the music, then fades to white while the wizard falls. Holds the
	 * white screen briefly before changing the game to Game Over.
	 *
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.fadeOpacity = 0;
		this.animation = new Animation(this.deathFrames, FRAME_INTERVAL, 1);

		this.game.music.stop();
		this.game.sounds.play(SoundName.Death);

		// Fade to white while the wizard falls, then hold the white screen.
		const fadeDuration = this.deathFrames.length * FRAME_INTERVAL;

		this.timer.tween(this, { fadeOpacity: 1 }, fadeDuration);
		this.timer.after(fadeDuration + WHITE_SCREEN_HOLD_DURATION, () => {
			this.game.stateMachine.change(StateName.GameOver);
		});
	}

	/**
	 * Draws the white fade over the whole screen, then the wizard on top of
	 * it. PlayState draws a dead wizard after the HUD so the fade covers the
	 * HUD too.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		context.save();
		context.fillStyle = `rgba(255, 255, 255, ${this.fadeOpacity})`;
		context.fillRect(0, 0, context.canvas.width, context.canvas.height);
		context.restore();

		super.render(context);
	}
}
