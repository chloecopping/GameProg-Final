// The fixed logical resolution of the game. The browser scales the canvas to
// fit the window, so a bigger resolution zooms the map out: the sprites look
// smaller and more of the field fits on screen. 1280 x 720 fits an 80 x 37
// tile field between the tree strip and a 48 pixel HUD bar.
export const CANVAS_WIDTH = 1280;
export const CANVAS_HEIGHT = 720;

// Set to true for pixel-art games so sprites stay crisp when the canvas scales.
export const PIXEL_ART = true;

// Press this key in game to show or hide the debug panel.
export const DEBUG_TOGGLE_KEY = "Q";

// Field layout.
export const TILE_SIZE = 16;
export const HUD_HEIGHT = 48;
// HUD icons are drawn at this scale, so the 16 x 16 hearts and dust pouch
// are easy to see on the zoomed-out canvas.
export const HUD_SCALE = 2;
// Dark green, to match the grass field.
export const HUD_COLOR = "#1e4d2b";
// Grass strip above the field, so the 88 pixel tall trees on the top row
// fit on screen instead of being cut off.
export const FIELD_TOP = 80;
export const ROOM_COLUMNS = CANVAS_WIDTH / TILE_SIZE;
export const ROOM_ROWS = Math.floor(
	(CANVAS_HEIGHT - HUD_HEIGHT - FIELD_TOP) / TILE_SIZE,
);

// Player (the wizard). Playtesters found him slow and hard to get away from
// the fairy, so he is a little faster than before, even with the map zoomed out.
export const PLAYER_SPEED = 200;
export const PLAYER_WAND_DAMAGE = 1;
export const PLAYER_WAND_DURATION = 0.56;
export const PLAYER_WAND_ACTIVE_START = 0.21;
export const PLAYER_WAND_ACTIVE_END = 0.49;
export const PLAYER_WAND_REACH = 44;
export const PLAYER_SPAWN_COLUMN = 5;
export const PLAYER_SPAWN_ROW = 10;
// Invincibility after a hit: playtesters said contact damage hit again right
// away, so the wizard flashes and can't be hurt for this long.
export const PLAYER_DAMAGE_COOLDOWN = 1;
export const PLAYER_BLINK_INTERVAL = 0.1;

// Enemies.
export const ENEMY_KNOCKBACK_DISTANCE = 16;
export const ENEMY_KNOCKBACK_DURATION = 0.2;
// A hit fairy blinks for this long, so a hit that doesn't kill still shows.
export const ENEMY_HIT_FLASH_DURATION = 0.3;
export const ENEMY_HIT_FLASH_INTERVAL = 0.05;
// The fairy's health bar floats just above his head, about 70 px above his feet.
export const ENEMY_HEALTH_BAR_WIDTH = 30;
export const ENEMY_HEALTH_BAR_HEIGHT = 4;
export const ENEMY_HEALTH_BAR_OFFSET = 76;
// How close the wizard has to be before the fairy notices him and chases. Kept
// small enough that the wizard can outrun him and get away on this map.
export const DETECT_RANGE = 250;
// While he hasn't seen the wizard, the fairy wanders at this fraction of his
// chase speed, so wandering and chasing are easy to tell apart.
export const FAIRY_WANDER_SPEED_SCALE = 0.5;

// Man Fairy attack. Copied from the PLAYER_WAND_* values.
export const FAIRY_ATTACK_RANGE = 32;
export const FAIRY_ATTACK_REACH = 36;
export const FAIRY_ATTACK_DURATION = 0.8;
export const FAIRY_ATTACK_ACTIVE_START = 0.4;
export const FAIRY_ATTACK_ACTIVE_END = 0.6;
export const FAIRY_ATTACK_COOLDOWN = 1;

// The contract says there are 8 Man Fairies in total. A new one appears
// each time one dies, and killing the last one wins the game.
export const FAIRY_TOTAL = 8;
// A new fairy spawns on a random open tile at least this far from the wizard,
// so he never appears right on top of him.
export const FAIRY_SPAWN_MIN_DISTANCE = 300;

// Fairy dust reward: how long the wizard holds the pouch up, and how far
// above his feet the pouch icon is drawn.
export const PLAYER_REWARD_DURATION = 1;
export const PLAYER_REWARD_ICON_OFFSET = 60;
// Seconds the dust icon takes to rise from the wizard's feet to over his head.
export const PLAYER_REWARD_RISE_DURATION = 0.35;
// How many pixels the dust icon bobs up and down once it is over his head.
export const PLAYER_REWARD_BOB_HEIGHT = 3;
