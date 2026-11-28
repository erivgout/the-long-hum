// World dimensions, in metres unless noted.
export const CELL = 3.0;
export const HEIGHT = 3.0;
export const WALL_T = 0.2;
export const CHUNK = 8; // cells per chunk side
export const CHUNK_M = CELL * CHUNK;
export const DOOR_W = 1.3;
export const DOOR_H = 2.3;
export const LIGHT_EVERY = 2; // one ceiling panel every N cells
export const LIGHT_SPACING = CELL * LIGHT_EVERY;
export const LIGHT_RADIUS = 8.9; // must stay under 1.5 * LIGHT_SPACING

// Toroidal GPU lookup textures. Both must cover far more than the loaded area.
export const WALL_TEX = 128; // cells
export const LIGHT_TEX = 64; // lights

export const VIEW_CHUNKS = 2;

export const PLAYER = {
  radius: 0.3,
  eye: 1.65,
  crouchEye: 0.95,
  walk: 2.3,
  sprint: 4.3,
  crouch: 1.15,
};

export const EDGE = { OPEN: 0, WALL: 1, DOOR: 2 };

export const STORY_PAGES = 10;
export const MAX_MEASUREMENTS = 5;
export const MEASUREMENT_NAMES = ['HEIGHT', 'REACH', 'STRIDE', 'BREATH', 'NAME'];
