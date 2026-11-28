// First-person controller: movement, collision, head motion, torch and hiding.
import * as THREE from 'three';
import { PLAYER } from './config.js';

export class Input {
  constructor(target) {
    this.keys = new Set();
    this.pressed = new Set();
    this.mouseX = 0;
    this.mouseY = 0;
    addEventListener('keydown', (e) => {
      if (e.target instanceof HTMLInputElement && e.target.type === 'text') return;
      if (['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code) && target.isCapturing()) e.preventDefault();
      if (!e.repeat) this.pressed.add(e.code);
      this.keys.add(e.code);
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => this.keys.clear());
    addEventListener('mousemove', (e) => {
      if (!document.pointerLockElement) return;
      // Chrome occasionally reports a huge spike on lock; ignore it.
      if (Math.abs(e.movementX) > 400 || Math.abs(e.movementY) > 400) return;
      this.mouseX += e.movementX;
      this.mouseY += e.movementY;
    });
    addEventListener('mousedown', (e) => {
      if (document.pointerLockElement) this.pressed.add(`Mouse${e.button}`);
    });
    addEventListener('contextmenu', (e) => e.preventDefault());
  }

  down(...codes) {
    return codes.some((c) => this.keys.has(c));
  }

  hit(...codes) {
    return codes.some((c) => this.pressed.has(c));
  }

  endFrame() {
    this.pressed.clear();
    this.mouseX = 0;
    this.mouseY = 0;
  }
}

export class Player {
  constructor(camera) {
    this.camera = camera;
    this.pos = new THREE.Vector3(10.5, 0, 10.5);
    this.vel = new THREE.Vector2();
    this.yaw = -Math.PI / 2;
    this.pitch = 0;
    this.eye = PLAYER.eye;
    this.bob = 0;
    this.bobAmount = 0;
    this.strideLeft = 0.5;
    this.stamina = 1;
    this.exhausted = false;
    this.battery = 1;
    this.flashOn = false;
    this.crouching = false;
    this.sprinting = false;
    this.speed = 0;
    this.hidden = null;
    this.shake = 0;
    this.lag = new THREE.Vector2();
    this.forward = new THREE.Vector3(0, 0, -1);
    this.onStep = null;
  }

  teleport(x, z, yaw = this.yaw) {
    this.pos.set(x, 0, z);
    this.vel.set(0, 0);
    this.yaw = yaw;
    this.pitch = 0;
    this.hidden = null;
  }

  look(input, sensitivity, invertY) {
    const s = 0.0022 * sensitivity;
    this.yaw -= input.mouseX * s;
    this.pitch -= input.mouseY * s * (invertY ? -1 : 1);
    this.pitch = Math.max(-1.45, Math.min(1.45, this.pitch));
    if (this.hidden) {
      // Peering through vent slats: limited neck room.
      let d = Math.atan2(Math.sin(this.yaw - this.hidden.yaw), Math.cos(this.yaw - this.hidden.yaw));
      d = Math.max(-0.7, Math.min(0.7, d));
      this.yaw = this.hidden.yaw + d;
      this.pitch = Math.max(-0.45, Math.min(0.35, this.pitch));
    }
  }

  hide(locker) {
    const face = [[0, 1], [1, 0], [0, -1], [-1, 0]][locker.rot & 3];
    const yaw = Math.atan2(-face[0], -face[1]);
    this.hidden = {
      yaw,
      x: locker.x + face[0] * 0.12,
      z: locker.z + face[1] * 0.12,
      exitX: locker.x + face[0] * 0.68,
      exitZ: locker.z + face[1] * 0.68,
      prop: locker,
    };
    this.yaw = yaw;
    this.pitch = 0;
    this.vel.set(0, 0);
    this.speed = 0;
  }

  unhide() {
    if (!this.hidden) return;
    this.pos.set(this.hidden.exitX, 0, this.hidden.exitZ);
    this.hidden = null;
  }

  update(dt, input, colliders, surface) {
    let ix = 0;
    let iz = 0;
    if (input && !this.hidden) {
      if (input.down('KeyW', 'ArrowUp')) iz += 1;
      if (input.down('KeyS', 'ArrowDown')) iz -= 1;
      if (input.down('KeyA', 'ArrowLeft')) ix -= 1;
      if (input.down('KeyD', 'ArrowRight')) ix += 1;
    }
    const moving = ix !== 0 || iz !== 0;
    this.crouching = !!input && !this.hidden && input.down('KeyC');
    this.sprinting = moving && !!input && input.down('ShiftLeft', 'ShiftRight') && iz > 0 && !this.crouching && !this.exhausted;

    if (this.sprinting) {
      this.stamina = Math.max(0, this.stamina - dt / 7.5);
      if (this.stamina === 0) this.exhausted = true;
    } else {
      this.stamina = Math.min(1, this.stamina + dt / (moving ? 15 : 8));
      if (this.exhausted && this.stamina > 0.4) this.exhausted = false;
    }

    let target = this.crouching ? PLAYER.crouch : this.sprinting ? PLAYER.sprint : PLAYER.walk;
    if (surface === 'water') target *= 0.85;
    const len = Math.hypot(ix, iz) || 1;
    const sin = Math.sin(this.yaw);
    const cos = Math.cos(this.yaw);
    const wx = ((ix * cos - iz * sin) / len) * target;
    const wz = ((-ix * sin - iz * cos) / len) * target;
    const k = 1 - Math.exp(-dt * 9);
    this.vel.x += ((moving ? wx : 0) - this.vel.x) * k;
    this.vel.y += ((moving ? wz : 0) - this.vel.y) * k;

    const before = { x: this.pos.x, z: this.pos.z };
    if (!this.hidden) {
      const dist = this.vel.length() * dt;
      const steps = Math.max(1, Math.ceil(dist / 0.12));
      for (let i = 0; i < steps; i++) {
        this.pos.x += (this.vel.x * dt) / steps;
        this.pos.z += (this.vel.y * dt) / steps;
        this.resolve(colliders);
      }
    }
    const moved = Math.hypot(this.pos.x - before.x, this.pos.z - before.z);
    this.speed = moved / Math.max(dt, 1e-4);

    if (this.speed > 0.35) {
      const stride = this.crouching ? 0.62 : this.sprinting ? 1.05 : 0.78;
      this.strideLeft -= moved / stride;
      this.bob += (moved / stride) * Math.PI;
      if (this.strideLeft <= 0) {
        this.strideLeft += 1;
        this.onStep?.(surface, this.crouching ? 0.4 : this.sprinting ? 1.35 : 0.85);
      }
    } else this.strideLeft = 0.45;
    this.bobAmount += (Math.min(1, this.speed / PLAYER.walk) - this.bobAmount) * (1 - Math.exp(-dt * 6));

    const eyeTarget = this.hidden ? 1.55 : this.crouching ? PLAYER.crouchEye : PLAYER.eye;
    this.eye += (eyeTarget - this.eye) * (1 - Math.exp(-dt * 10));
  }

  resolve(colliders) {
    const r = PLAYER.radius;
    for (let pass = 0; pass < 2; pass++) {
      for (const b of colliders) {
        const cx = Math.max(b.minX, Math.min(this.pos.x, b.maxX));
        const cz = Math.max(b.minZ, Math.min(this.pos.z, b.maxZ));
        const dx = this.pos.x - cx;
        const dz = this.pos.z - cz;
        const d2 = dx * dx + dz * dz;
        if (d2 >= r * r) continue;
        if (d2 > 1e-8) {
          const d = Math.sqrt(d2);
          this.pos.x = cx + (dx / d) * r;
          this.pos.z = cz + (dz / d) * r;
        } else {
          const exits = [
            [this.pos.x - b.minX, b.minX - r, null],
            [b.maxX - this.pos.x, b.maxX + r, null],
            [this.pos.z - b.minZ, null, b.minZ - r],
            [b.maxZ - this.pos.z, null, b.maxZ + r],
          ].sort((a, c) => a[0] - c[0])[0];
          if (exits[1] !== null) this.pos.x = exits[1];
          else this.pos.z = exits[2];
        }
      }
    }
  }

  applyCamera(dt, t, { headBob, fear, roll = 0, eyeOverride = null }) {
    this.shake = Math.max(0, this.shake - dt * 1.4);
    const bobK = headBob ? this.bobAmount * (this.sprinting ? 1.5 : 1) : 0;
    const by = Math.abs(Math.sin(this.bob)) * 0.05 * bobK;
    const bx = Math.sin(this.bob) * 0.028 * bobK;
    const breathe = Math.sin(t * (1.5 + fear * 2.2 + (1 - this.stamina) * 3)) * (0.006 + (1 - this.stamina) * 0.014);
    const px = this.hidden ? this.hidden.x : this.pos.x;
    const pz = this.hidden ? this.hidden.z : this.pos.z;
    const eye = eyeOverride ?? this.eye;
    this.camera.position.set(px + Math.cos(this.yaw) * bx, eye + by + breathe, pz - Math.sin(this.yaw) * bx);
    const sway = 0.0025 + fear * 0.006 + this.shake * 0.02;
    this.camera.rotation.set(
      this.pitch + Math.sin(t * 0.83) * sway + (Math.random() - 0.5) * this.shake * 0.03,
      this.yaw + Math.sin(t * 0.61) * sway + (Math.random() - 0.5) * this.shake * 0.03,
      roll + Math.sin(this.bob) * 0.004 * bobK + Math.sin(t * 0.37) * sway * 0.5,
      'YXZ',
    );
    this.camera.updateMatrixWorld();
    this.camera.getWorldDirection(this.forward);
  }

  // Heading on the floor plane.
  heading() {
    return { x: -Math.sin(this.yaw), z: -Math.cos(this.yaw) };
  }

  updateTorch(dt, t, uniforms) {
    if (this.flashOn) {
      this.battery = Math.max(0, this.battery - dt / 420);
      if (this.battery === 0) this.flashOn = false;
    }
    let power = this.flashOn ? 1.05 : 0;
    if (this.flashOn && this.battery < 0.18) {
      const sputter = Math.sin(t * 31) * Math.sin(t * 7.7) > 0.55 ? 0.15 : 1;
      power *= (0.4 + this.battery * 3.2) * sputter;
    }
    uniforms.uFlashPower.value = power;
    // The beam trails the view slightly, like a hand-held torch.
    const k = 1 - Math.exp(-dt * 14);
    uniforms.uFlashDir.value.lerp(this.forward, k).normalize();
    const right = new THREE.Vector3().setFromMatrixColumn(this.camera.matrixWorld, 0);
    uniforms.uFlashPos.value.copy(this.camera.position).addScaledVector(right, 0.16);
    uniforms.uFlashPos.value.y -= 0.2;
  }
}
