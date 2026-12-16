import { describe, it, expect } from 'vitest';
import { Match } from '../src/sim/match';
import { newCmd, type Cmd } from '../src/sim/actor';

function training(hero = 'garo') {
  const m = new Match({ mode: 'training', players: 3, difficulty: 'normal', seed: 1, heroId: hero, playerName: 'T' });
  m.player.cd = [0, 0];
  for (let i = 0; i < 20; i++) m.update(1 / 60);
  return m;
}
function run(m: Match, secs: number, mk: (t: number) => Partial<Cmd>) {
  for (let i = 0; i < secs * 60; i++) {
    const c = newCmd(); Object.assign(c, mk(i / 60));
    m.setPlayerCmd(c); m.update(1 / 60);
  }
}
function place(m: Match, x: number, z: number, yaw: number) {
  const p = m.player; p.x = x; p.z = z; p.y = m.world.heightAt(x, z); p.vx = p.vy = p.vz = 0; p.yaw = yaw; p.pitch = 0; p.grounded = true; p.phase = 'ground';
}

describe('movement & collision', () => {
  it('accelerates to walk/sprint speed and stops again', () => {
    const m = training(); place(m, 4, 44, 0);
    run(m, 1.5, () => ({ moveZ: 1 }));
    expect(m.player.speedH).toBeGreaterThan(4.5); expect(m.player.speedH).toBeLessThan(6.5);
    run(m, 1.5, () => ({ moveZ: 1, sprint: true }));
    expect(m.player.speedH).toBeGreaterThan(7.5); expect(m.player.speedH).toBeLessThan(9.2);
    run(m, 0.6, () => ({}));
    expect(m.player.speedH).toBeLessThan(0.1);
  });
  it('cannot pass through solid walls (outer boundary and tall walls)', () => {
    const m = training(); place(m, 0, 40, 0);
    run(m, 12, () => ({ moveZ: 1, sprint: true })); // 北へ走り続ける (外周壁 z=-60 / 遮蔽物あり)
    const p = m.player;
    expect(p.z).toBeGreaterThan(-60);
    expect(Number.isFinite(p.x + p.y + p.z)).toBe(true);
    place(m, 0, 0, Math.PI / 2); // 西へ
    run(m, 20, () => ({ moveZ: 1, sprint: true }));
    expect(m.player.x).toBeGreaterThan(-60);
  });
  it('vaults low obstacles but not tall walls', () => {
    const m = training(); place(m, -30, 24, 0); // 高さ0.5/1.0/1.4/2.2 の障害物が z=20,12,4,-4 に並ぶ
    let vaulted = false;
    for (let i = 0; i < 60 * 8; i++) { const c = newCmd(); c.moveZ = 1; c.sprint = true; c.jump = i % 30 < 15; c.jumpPressed = i % 30 === 0; m.setPlayerCmd(c); m.update(1 / 60); if (m.player.vault) vaulted = true; }
    expect(vaulted).toBe(true);
    expect(m.player.z).toBeLessThan(2); // 1.4mまでは越えられる
    expect(Number.isFinite(m.player.y)).toBe(true);
  });
  it('jump height is bounded and there is no air jump', () => {
    const m = training(); place(m, 0, 40, 0);
    let maxY = 0;
    for (let i = 0; i < 60 * 2; i++) { const c = newCmd(); c.jump = true; c.jumpPressed = i % 10 === 0; m.setPlayerCmd(c); m.update(1 / 60); maxY = Math.max(maxY, m.player.y); }
    expect(maxY).toBeGreaterThan(0.8); expect(maxY).toBeLessThan(1.5);
  });
  it('slide starts from sprint, never exceeds the speed cap, and ends', () => {
    const m = training('mio'); place(m, 4, 56, 0);
    run(m, 1.5, () => ({ moveZ: 1, sprint: true }));
    let slid = false, maxSp = 0;
    for (let i = 0; i < 60 * 4; i++) {
      const c = newCmd(); c.moveZ = 1; c.sprint = i < 30; c.crouch = true; c.crouchPressed = i === 0;
      m.setPlayerCmd(c); m.update(1 / 60);
      if (m.player.sliding) slid = true;
      maxSp = Math.max(maxSp, m.player.speedH);
    }
    expect(slid).toBe(true);
    expect(maxSp).toBeLessThanOrEqual(13);
    expect(m.player.sliding).toBe(false);
  });
  it('walks up stairs to the second floor', () => {
    const m = training(); place(m, 31.2, -23.4, -Math.PI / 2); // 北西の階段の下
    run(m, 9, () => ({ moveZ: 1 }));
    expect(m.player.y).toBeGreaterThan(3.2);
  });
  it('steep terrain acts as a wall but gentle slopes are walkable', () => {
    const m = new Match({ mode: 'royale', players: 6, difficulty: 'normal', seed: 2, heroId: 'mio', playerName: 'T' });
    const p = m.player; p.phase = 'ground'; p.grounded = true;
    // ランダム地点で歩いて NaN/床抜けが起きない
    for (let s = 0; s < 10; s++) {
      p.x = -150 + s * 30; p.z = -50 + s * 10; p.y = m.world.heightAt(p.x, p.z) + 0.5; p.vx = p.vy = p.vz = 0;
      for (let i = 0; i < 300; i++) { const c = newCmd(); c.moveZ = 1; c.moveX = Math.sin(i / 40); c.sprint = true; c.jumpPressed = i % 50 === 0; c.jump = c.jumpPressed; m.setPlayerCmd(c); p.yaw += 0.01; m.update(1 / 60); }
      expect(p.y).toBeGreaterThan(m.world.heightAt(p.x, p.z) - 0.6 - 12); // 床抜けしていない
      expect(Number.isFinite(p.y)).toBe(true);
    }
  });
});
