// Stable keys shared by states, asset manifests, and game services.

export const StateName = {
	TitleScreen: "title-screen",
	Instructions: "instructions",
	Play: "play",
	GameOver: "game-over",
	Victory: "victory",
};

export const FontName = {
	Fabela: "Fabela",
	FabiolaThomson: "FabiolaThomson",
};

export const ImageName = {
	WizardIdle: "wizard-idle",
	WizardRun: "wizard-run",
	WizardAttack1: "wizard-attack1",
	WizardAttack2: "wizard-attack2",
	WizardHit: "wizard-hit",
	WizardDeath: "wizard-death",
	Fairy1: "fairy-1",
	Fairy2: "fairy-2",
	Fairy3: "fairy-3",
	GrasslandGrass: "grassland-grass",
	GrasslandPaths: "grassland-paths",
	GrasslandWater: "grassland-water",
	GrasslandProps: "grassland-props",
	Items: "items",
	FairyDustPouch: "fairy-dust-pouch",
	FairyDustIcon: "fairy-dust-icon",
};

export const SoundName = {
	ThemeMusic: "theme-music",
	FieldMusic: "field-music",
	GameOverMusic: "game-over-music",
	Wand: "wand",
	Hurt: "hurt",
	Death: "death",
	EnemyHit: "enemy-hit",
	EnemyKill: "enemy-kill",
};

/** @type {EnemyStates} */
export const EnemyStateName = {
	Move: "move",
	Attacking: "attacking",
	Death: "death",
};

/** @type {Directions} */
export const Direction = {
	Up: "up",
	Down: "down",
	Left: "left",
	Right: "right",
};

/** @type {PlayerStates} */
export const PlayerStateName = {
	Idle: "idle",
	Walking: "walking",
	Attacking: "attacking",
	Death: "death",
	Reward: "reward",
	GameOver: "game-over",
};
