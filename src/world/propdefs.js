// Footprints: w (local x), d (local z), h. `wall` props hug a wall. `solid` ones collide.
const DEFS = {
  chair: { w: 0.55, d: 0.55, h: 0.95, solid: true },
  chairstack: { w: 0.6, d: 0.6, h: 2.0, solid: true },
  box: { w: 0.75, d: 0.65, h: 0.9, solid: true },
  locker: { w: 0.9, d: 0.62, h: 2.05, solid: true, wall: true },
  vending: { w: 1.0, d: 0.75, h: 1.95, solid: true, wall: true },
  cabinet: { w: 0.55, d: 0.65, h: 1.35, solid: true, wall: true },
  desk: { w: 1.5, d: 0.75, h: 0.76, solid: true, wall: true },
  wetsign: { w: 0.32, d: 0.4, h: 0.65, solid: false },
  lonedoor: { w: 1.15, d: 0.22, h: 2.2, solid: true },
  tv: { w: 0.75, d: 0.55, h: 1.15, solid: true },
  phone: { w: 0.6, d: 0.5, h: 0.8, solid: true, wall: true },
  plant: { w: 0.42, d: 0.42, h: 1.3, solid: true, wall: true },
  bucket: { w: 0.38, d: 0.38, h: 0.34, solid: false },
  mattress: { w: 0.95, d: 1.9, h: 0.2, solid: false },
  puddle: { w: 1.6, d: 1.4, h: 0.01, solid: false },
  barrel: { w: 0.62, d: 0.62, h: 0.95, solid: true },
};

export const propFootprint = (type) => DEFS[type];
