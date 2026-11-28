// Turning positions into the way a person would describe them.
const POINTS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
export const COMPASS = Object.fromEntries(POINTS.map((name, i) => [name, (i * Math.PI) / 4]));
Object.assign(COMPASS, { n: 0, ne: COMPASS['north-east'], e: COMPASS.east, se: COMPASS['south-east'], s: COMPASS.south, sw: COMPASS['south-west'], w: COMPASS.west, nw: COMPASS['north-west'] });

// North is -z and east is +x. Bearings run clockwise from north, in radians.
export const bearingOf = (dx, dz) => Math.atan2(dx, -dz);
export const yawFor = (bearing) => -bearing;
export const headingBearing = (yaw) => -yaw;
export const vectorFor = (bearing) => ({ x: Math.sin(bearing), z: -Math.cos(bearing) });
export const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export const compass = (bearing) => POINTS[((Math.round(bearing / (Math.PI / 4)) % 8) + 8) % 8];

export function relative(bearing, yaw) {
  const a = wrap(bearing - headingBearing(yaw));
  const deg = Math.abs(a) * (180 / Math.PI);
  if (deg < 35) return 'ahead';
  if (deg > 145) return 'behind you';
  const side = a > 0 ? 'right' : 'left';
  return deg < 70 ? `ahead-${side}` : deg > 110 ? `behind-${side}` : `to your ${side}`;
}

// "6 m east (ahead-left)" — for things that are seen.
export function whereSeen(from, to) {
  const dx = to.x - from.x;
  const dz = to.z - from.z;
  const d = Math.hypot(dx, dz);
  if (d < 0.8) return 'right beside you';
  const b = bearingOf(dx, dz);
  return `${Math.round(d)} m ${compass(b)} (${relative(b, from.yaw)})`;
}

// For things only heard: direction is roughly right, distance is a guess.
export function whereHeard(from, to) {
  const dx = to.x - from.x;
  const dz = to.z - from.z;
  const d = Math.hypot(dx, dz);
  const far = d < 4 ? 'very close' : d < 10 ? 'close' : d < 22 ? 'some way off' : 'far off';
  const b = bearingOf(dx, dz);
  return `${far}, ${compass(b)} (${relative(b, from.yaw)})`;
}
