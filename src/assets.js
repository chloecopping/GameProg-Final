// Central manifest passed to Game while it constructs image, font, and sound services.
// Add an entry here for every asset in assets/, using a name from enums.js.
import { FontName, ImageName, SoundName } from "./enums.js";

/**
 * Font assets loaded during game initialization.
 *
 * @type {readonly FontDefinition[]}
 */
export const fontDefinitions = [
	{ name: FontName.Fabela, path: "./assets/fonts/Fabela.ttf" },
	{ name: FontName.FabiolaThomson, path: "./assets/fonts/FabiolaThomson.otf" },
];

/**
 * Image assets loaded during game initialization.
 *
 * @type {readonly ImageDefinition[]}
 */
export const imageDefinitions = [
	// Wizard Pack: one row of 231 x 190 frames per sheet.
	{
		name: ImageName.WizardIdle,
		path: "./assets/images/wizard-idle.png",
		width: 1386,
		height: 190,
	},
	{
		name: ImageName.WizardRun,
		path: "./assets/images/wizard-run.png",
		width: 1848,
		height: 190,
	},
	{
		name: ImageName.Items,
		path: "./assets/images/items.png",
		width: 64,
		height: 80,
	},
	{
		name: ImageName.FairyDustPouch,
		path: "./assets/images/fairy-dust-pouch.png",
		width: 64,
		height: 80,
	},
	{
		name: ImageName.FairyDustIcon,
		path: "./assets/images/fairy-dust-icon.png",
		width: 64,
		height: 80,
	},
	{
		name: ImageName.WizardAttack1,
		path: "./assets/images/wizard-attack1.png",
		width: 1848,
		height: 190,
	},
	{
		name: ImageName.WizardAttack2,
		path: "./assets/images/wizard-attack2.png",
		width: 1848,
		height: 190,
	},
	{
		name: ImageName.WizardHit,
		path: "./assets/images/wizard-hit.png",
		width: 924,
		height: 190,
	},
	{
		name: ImageName.WizardDeath,
		path: "./assets/images/wizard-death.png",
		width: 1617,
		height: 190,
	},

	// FREE_FAIRY, scaled to 15% and packed into 224 x 80 cells: five frames
	// per row, rows are idle, fly, attack, hurt, die.
	{
		name: ImageName.Fairy1,
		path: "./assets/images/fairy-1.png",
		width: 1120,
		height: 400,
	},
	{
		name: ImageName.Fairy2,
		path: "./assets/images/fairy-2.png",
		width: 1120,
		height: 400,
	},
	{
		name: ImageName.Fairy3,
		path: "./assets/images/fairy-3.png",
		width: 1120,
		height: 400,
	},

	// Grasslands - Free.
	{
		name: ImageName.GrasslandGrass,
		path: "./assets/images/grassland-grass.png",
		width: 160,
		height: 160,
	},
	{
		name: ImageName.GrasslandPaths,
		path: "./assets/images/grassland-paths.png",
		width: 364,
		height: 364,
	},
	{
		name: ImageName.GrasslandWater,
		path: "./assets/images/grassland-water.png",
		width: 364,
		height: 223,
	},
	{
		name: ImageName.GrasslandProps,
		path: "./assets/images/grassland-props.png",
		width: 695,
		height: 410,
	},

	// 16 x 16 item icons (hearts, gems, weapons).
	{
		name: ImageName.Items,
		path: "./assets/images/items.png",
		width: 64,
		height: 80,
	},
];

/**
 * Sound assets loaded during game initialization.
 *
 * @type {readonly SoundDefinition[]}
 */
export const soundDefinitions = [
	// Music and sound effects from the Zelda assignment, with Zelda's volumes.
	{
		name: SoundName.ThemeMusic,
		path: "./assets/sounds/theme.mp3",
		size: 1,
		volume: 0.2,
		loop: true,
	},
	{
		name: SoundName.FieldMusic,
		path: "./assets/sounds/tail-cave.mp3",
		size: 1,
		volume: 0.2,
		loop: true,
	},
	{
		name: SoundName.GameOverMusic,
		path: "./assets/sounds/game-over.mp3",
		size: 1,
		volume: 0.2,
		loop: true,
	},
	{
		name: SoundName.Wand,
		path: "./assets/sounds/sword.wav",
		size: 1,
		volume: 0.35,
		loop: false,
	},
	{
		name: SoundName.Hurt,
		path: "./assets/sounds/hurt.wav",
		size: 1,
		volume: 0.35,
		loop: false,
	},
	{
		name: SoundName.Death,
		path: "./assets/sounds/death.wav",
		size: 1,
		volume: 0.35,
		loop: false,
	},
	{
		name: SoundName.EnemyHit,
		path: "./assets/sounds/enemy-hit.wav",
		size: 1,
		volume: 0.35,
		loop: false,
	},
	{
		name: SoundName.EnemyKill,
		path: "./assets/sounds/enemy-kill.wav",
		size: 1,
		volume: 0.35,
		loop: false,
	},
];

/**
 * Music tracks played by the Music service.
 *
 * @type {Readonly<Record<string, MusicTrack>>}
 */
export const musicTracks = {
	title: { sound: SoundName.ThemeMusic },
	field: { sound: SoundName.FieldMusic },
	gameOver: { sound: SoundName.GameOverMusic },
};
