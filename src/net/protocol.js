// Shared by the browser and the server.
export const PROTOCOL = 1;
export const DEFAULT_PORT = 7777;
export const MAX_PLAYERS = 6;
export const TICK_HZ = 15;

// vest: linear colour for the avatar. chalk: tint for chalk marks. css: UI colour.
export const COLORS = [
  { name: 'orange', css: '#ff9a3d', vest: [0.85, 0.24, 0.015], chalk: [1, 1, 1] },
  { name: 'blue', css: '#58b7ff', vest: [0.03, 0.27, 0.75], chalk: [0.35, 0.7, 1] },
  { name: 'green', css: '#7be05a', vest: [0.08, 0.55, 0.04], chalk: [0.45, 1, 0.4] },
  { name: 'pink', css: '#ff79c6', vest: [0.75, 0.05, 0.33], chalk: [1, 0.45, 0.75] },
  { name: 'violet', css: '#b894ff', vest: [0.27, 0.1, 0.72], chalk: [0.7, 0.5, 1] },
  { name: 'red', css: '#ff6257', vest: [0.65, 0.025, 0.015], chalk: [1, 0.35, 0.3] },
];

export const CHALK_KINDS = ['cross', 'left', 'right', 'up'];
export const VOTE_CHOICES = ['signed', 'stayed', 'falsified'];
export const CHOICE_LABELS = { signed: 'sign and walk through', stayed: 'stay', falsified: 'falsify' };
