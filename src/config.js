// The fixed logical resolution of the game. The grass tiles are 16 x 16 and
// the wizard is about 85 pixels tall, so 640 x 360 fits a 40 x 21 tile field
// under a 24 pixel HUD bar.
export const CANVAS_WIDTH = 640;
export const CANVAS_HEIGHT = 360;

// Set to true for pixel-art games so sprites stay crisp when the canvas scales.
export const PIXEL_ART = true;

// Press this key in game to show or hide the debug panel.
export const DEBUG_TOGGLE_KEY = "Q";

// Field layout.
export const TILE_SIZE = 16;
export const HUD_HEIGHT = 24;
// Grass strip above the field, so the 88 pixel tall trees on the top row
// fit on screen instead of being cut off.
export const FIELD_TOP = 80;
export const ROOM_COLUMNS = CANVAS_WIDTH / TILE_SIZE;
export const ROOM_ROWS = Math.floor(
	(CANVAS_HEIGHT - HUD_HEIGHT - FIELD_TOP) / TILE_SIZE,
);

// Player (the wizard). Playtesters found him slow and hard to get away from
// the fairy, so he is a little faster than before, even with the map zoomed out.
export const PLAYER_SPEED = 150;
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
export const DETECT_RANGE = 200;
