// Accumulates quads/boxes into one buffer per material so a chunk is only a few draw calls.
import * as THREE from 'three';

const ROT = [[1, 0], [0, 1], [-1, 0], [0, -1]]; // cos, sin for quarter turns

export class GeoBuilder {
  constructor() {
    this.buckets = new Map();
    this.ox = 0;
    this.oy = 0;
    this.oz = 0;
    this.c = 1;
    this.s = 0;
  }

  // Local frame for building a prop: quarter turns only, so colliders stay axis aligned.
  frame(x = 0, y = 0, z = 0, rot = 0) {
    this.ox = x;
    this.oy = y;
    this.oz = z;
    [this.c, this.s] = ROT[rot & 3];
    return this;
  }

  bucket(mat) {
    let b = this.buckets.get(mat);
    if (!b) {
      b = { pos: [], nor: [], col: [], uv: [], light: [], idx: [], n: 0 };
      this.buckets.set(mat, b);
    }
    return b;
  }

  tp(p) {
    return [this.ox + p[0] * this.c + p[2] * this.s, this.oy + p[1], this.oz - p[0] * this.s + p[2] * this.c];
  }

  tn(n) {
    return [n[0] * this.c + n[2] * this.s, n[1], -n[0] * this.s + n[2] * this.c];
  }

  // Corners in counter-clockwise order seen from the front: bl, br, tr, tl.
  quad(mat, corners, normal, color = [1, 1, 1], uvs = [[0, 0], [1, 0], [1, 1], [0, 1]], light = null) {
    const b = this.bucket(mat);
    const n = this.tn(normal);
    for (let i = 0; i < 4; i++) {
      b.pos.push(...this.tp(corners[i]));
      b.nor.push(...n);
      b.col.push(...color);
      b.uv.push(...uvs[i]);
      if (light) b.light.push(...light);
    }
    const s = b.n;
    b.idx.push(s, s + 1, s + 2, s, s + 2, s + 3);
    b.n += 4;
  }

  // faces: any of 'px nx py ny pz nz' to leave out. mats may override per face.
  box(mat, x0, y0, z0, x1, y1, z1, color = [1, 1, 1], skip = '', mats = null) {
    const m = (k) => (mats && mats[k]) || mat;
    const has = (k) => !skip.includes(k);
    if (has('px')) this.quad(m('px'), [[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], [1, 0, 0], color);
    if (has('nx')) this.quad(m('nx'), [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], [-1, 0, 0], color);
    if (has('pz')) this.quad(m('pz'), [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1], color);
    if (has('nz')) this.quad(m('nz'), [[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], [0, 0, -1], color);
    if (has('py')) this.quad(m('py'), [[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], [0, 1, 0], color);
    if (has('ny')) this.quad(m('ny'), [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0], color);
  }

  // Merge any three.js geometry (cylinders, spheres) through a matrix, then the local frame.
  mesh(mat, geometry, matrix, color = [1, 1, 1]) {
    const g = geometry.clone().applyMatrix4(matrix);
    const b = this.bucket(mat);
    const pos = g.attributes.position;
    const nor = g.attributes.normal;
    const uv = g.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      b.pos.push(...this.tp([pos.getX(i), pos.getY(i), pos.getZ(i)]));
      b.nor.push(...this.tn([nor.getX(i), nor.getY(i), nor.getZ(i)]));
      b.col.push(...color);
      b.uv.push(uv ? uv.getX(i) : 0, uv ? uv.getY(i) : 0);
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) b.idx.push(b.n + g.index.getX(i));
    else for (let i = 0; i < pos.count; i++) b.idx.push(b.n + i);
    b.n += pos.count;
    g.dispose();
  }

  build(materials) {
    const group = new THREE.Group();
    for (const [name, b] of this.buckets) {
      if (!b.n) continue;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(b.nor, 3));
      g.setAttribute('color', new THREE.Float32BufferAttribute(b.col, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(b.uv, 2));
      if (b.light.length) g.setAttribute('aLight', new THREE.Float32BufferAttribute(b.light, 2));
      g.setIndex(b.idx);
      g.computeBoundingSphere();
      const mesh = new THREE.Mesh(g, materials.get(name));
      if (name === 'water') mesh.renderOrder = 2;
      mesh.matrixAutoUpdate = false;
      group.add(mesh);
    }
    return group;
  }
}

export function disposeGroup(group) {
  group.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
  group.removeFromParent();
}
