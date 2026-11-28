// The Surveyor: very tall, faceless, arms to its knees, carrying a steel tape.
// Posed on a stuttering 12 fps clock so it never moves quite like a living thing.
import * as THREE from 'three';

function tint(geo, color) {
  const n = geo.attributes.position.count;
  const col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) col.set(color, i * 3);
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return geo;
}

const SKIN = [0.028, 0.022, 0.016];
const PALE = [0.085, 0.07, 0.05];

export function buildSurveyor(materials) {
  const skin = materials.get('flat');
  const root = new THREE.Group();

  const joint = (parent, x, y, z) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    parent.add(g);
    return g;
  };
  const add = (parent, geo, color = SKIN, material = skin) => {
    const m = new THREE.Mesh(tint(geo, color), material);
    parent.add(m);
    return m;
  };
  // A tapered limb hanging down from its joint.
  const limb = (parent, length, r0, r1, color = SKIN) => {
    const g = new THREE.CylinderGeometry(r0, r1, length, 7);
    g.translate(0, -length / 2, 0);
    add(parent, g, color);
    add(parent, new THREE.SphereGeometry(r0 * 1.15, 8, 6), color);
  };

  const hips = joint(root, 0, 1.38, 0);
  add(hips, new THREE.SphereGeometry(0.12, 10, 8).scale(1.1, 0.8, 0.75));

  const spine = joint(hips, 0, 0, 0);
  const waist = new THREE.CylinderGeometry(0.075, 0.1, 0.42, 8).translate(0, 0.21, 0);
  add(spine, waist);
  const chest = joint(spine, 0, 0.42, 0);
  add(chest, new THREE.CylinderGeometry(0.19, 0.08, 0.44, 9).translate(0, 0.2, 0).scale(1.1, 1, 0.62));
  for (let i = 0; i < 4; i++) add(chest, new THREE.TorusGeometry(0.095 + i * 0.022, 0.009, 5, 18).rotateX(Math.PI / 2).scale(1.14, 1, 0.68).translate(0, 0.07 + i * 0.085, 0), PALE);

  const neck = joint(chest, 0, 0.42, 0);
  add(neck, new THREE.CylinderGeometry(0.038, 0.05, 0.22, 7).translate(0, 0.1, 0));
  const head = joint(neck, 0, 0.2, 0);
  add(head, new THREE.SphereGeometry(0.125, 18, 14).scale(0.88, 1.32, 0.95).translate(0, 0.11, 0), PALE);
  // Two shallow hollows where a face should be.
  for (const x of [-0.042, 0.042]) add(head, new THREE.SphereGeometry(0.026, 8, 6).scale(1, 1.5, 0.5).translate(x, 0.13, 0.11), [0.001, 0.001, 0.001]);

  const arms = [];
  const legs = [];
  for (const side of [-1, 1]) {
    const shoulder = joint(chest, side * 0.22, 0.36, 0);
    limb(shoulder, 0.68, 0.045, 0.03);
    const elbow = joint(shoulder, 0, -0.68, 0);
    limb(elbow, 0.72, 0.032, 0.019);
    const hand = joint(elbow, 0, -0.72, 0);
    add(hand, new THREE.SphereGeometry(0.036, 8, 6).scale(1, 1.3, 0.6));
    for (let i = 0; i < 4; i++) {
      const finger = joint(hand, (i - 1.5) * 0.019, -0.03, 0);
      finger.rotation.z = (i - 1.5) * 0.12;
      finger.rotation.x = -0.12;
      limb(finger, 0.2 + (i === 1 || i === 2 ? 0.07 : 0), 0.008, 0.002);
    }
    arms.push({ side, shoulder, elbow, hand });

    const hip = joint(hips, side * 0.1, 0, 0);
    limb(hip, 0.68, 0.058, 0.038);
    const knee = joint(hip, 0, -0.68, 0);
    limb(knee, 0.68, 0.04, 0.022);
    const foot = joint(knee, 0, -0.68, 0);
    add(foot, new THREE.BoxGeometry(0.09, 0.04, 0.26).translate(0, 0, 0.08));
    legs.push({ side, hip, knee });
  }

  // Tape case in the right hand, blade trailing.
  const tapeCase = add(arms[1].hand, new THREE.BoxGeometry(0.1, 0.1, 0.05).translate(0, -0.06, 0.035), [0.45, 0.28, 0.02]);
  tapeCase.name = 'case';
  const bladeGeo = new THREE.BoxGeometry(0.028, 1, 0.003).translate(0, -0.5, 0);
  const blade = add(root, bladeGeo, [0.75, 0.55, 0.06]);

  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const dir = new THREE.Vector3();
  const DOWN = new THREE.Vector3(0, -1, 0);

  let stamp = -1;
  const pose = (t, { mode = 'stand', phase = 0, lookPitch = 0 } = {}) => {
    const frame = Math.floor(t * 12);
    if (frame === stamp) return;
    stamp = frame;
    const q = frame / 12;
    const twitch = Math.sin(frame * 12.9898) > 0.965 ? 1 : 0;
    const walk = mode === 'walk' || mode === 'run';
    const amp = mode === 'run' ? 0.75 : 0.42;
    hips.position.y = 1.38 + (walk ? Math.abs(Math.cos(phase)) * 0.05 - 0.04 : Math.sin(q * 0.9) * 0.006);
    spine.rotation.x = mode === 'run' ? 0.42 : walk ? 0.14 : 0.06;
    chest.rotation.x = 0.1;
    chest.rotation.y = walk ? Math.sin(phase) * 0.1 : 0;
    neck.rotation.x = -0.08 - lookPitch * 0.4 + (mode === 'run' ? -0.35 : 0);
    head.rotation.x = -lookPitch * 0.5;
    head.rotation.z = (mode === 'measure' ? -0.34 : Math.sin(q * 0.31) * 0.28) + twitch * 0.5;
    head.rotation.y = twitch * -0.4;

    for (const leg of legs) {
      const s = Math.sin(phase + (leg.side > 0 ? Math.PI : 0));
      leg.hip.rotation.x = walk ? -s * amp : 0;
      leg.hip.rotation.z = leg.side * 0.02;
      leg.knee.rotation.x = walk ? Math.max(0, Math.cos(phase + (leg.side > 0 ? Math.PI : 0))) * amp * 1.5 : 0.02;
    }
    for (const arm of arms) {
      const s = Math.sin(phase + (arm.side > 0 ? 0 : Math.PI));
      let sx = walk ? -s * amp * 0.5 : Math.sin(q * 0.7 + arm.side) * 0.03;
      let sz = arm.side * 0.09;
      let ex = -0.12;
      if (mode === 'measure') {
        // Holds the tape up against you, one eye on the number.
        sx = arm.side > 0 ? -1.15 : -1.45;
        sz = arm.side * -0.06;
        ex = arm.side > 0 ? -0.5 : -0.25;
      } else if (mode === 'run' && arm.side < 0) {
        sx = -1.25 + s * 0.2;
        ex = -0.3;
      }
      arm.shoulder.rotation.set(sx, 0, sz);
      arm.elbow.rotation.x = ex + (twitch && arm.side < 0 ? -0.6 : 0);
    }

    root.updateMatrixWorld(true);
    arms[1].hand.getWorldPosition(a);
    root.worldToLocal(a);
    if (mode === 'measure') {
      arms[0].hand.getWorldPosition(b);
      root.worldToLocal(b);
    } else b.set(a.x + 0.03, 0.01, a.z + 0.06);
    dir.subVectors(b, a);
    const len = dir.length();
    blade.position.copy(a);
    blade.scale.y = len;
    blade.quaternion.setFromUnitVectors(DOWN, dir.divideScalar(len || 1));
  };

  pose(0);
  root.visible = false;
  return { root, pose, head };
}
