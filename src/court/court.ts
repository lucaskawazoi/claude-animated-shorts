// Ricks Clips study, pilot shot "The whole court burst out laughing." (reference 0:05.5-0:07.5 of "The Ancient Jar
// That Warned an Empire"). One continuous camera: a low creep down the carpet, a hard ease-out push through the guard
// rows on "burst", then a drifting medium shot of the emperor and his guards laughing. Private study, never published.
import * as THREE from "three";
import { TONE, CHAR, untone } from "../bridge/shade";
import { Pool, Actor } from "../bridge/cast";
import { bodyFront, Outfit, Expr, FrontOpts } from "../bridge/toon";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";
import { buildHall, updateFlames, Flame, DAIS_Y, Models, Cards } from "./set";
import words from "./words.json";

export const FPS = 30;
export const VOICE_AT = 3; // voice starts on frame 3
export const TOTAL = 108;
const W = words as { text: string; start: number; end: number }[];
export const wordF = (i: number) => VOICE_AT + Math.round(W[i].start * FPS);
const BURST = wordF(3), LAUGHING = wordF(5);

// ---------------- camera: creep -> ease-out burst -> drift ----------------
type V3 = [number, number, number];
type Key = { f: number; pos: V3; look: V3; fov: number; roll: number };
const KEYS: Key[] = [
  { f: 0, pos: [0.35, 1.75, 8.6], look: [0.05, 2.2, -8.0], fov: 38, roll: 0.035 },
  { f: BURST - 2, pos: [0.22, 1.78, 7.4], look: [0.03, 2.2, -8.0], fov: 38, roll: 0.02 },
  { f: BURST + 12, pos: [0.12, 2.45, -3.7], look: [0, 2.45, -7.4], fov: 40, roll: -0.01 },
  { f: TOTAL, pos: [-0.2, 2.6, 1.6], look: [0.02, 2.75, -7.6], fov: 39, roll: -0.04 },
];
const easeOut = (u: number) => 1 - (1 - Math.min(1, Math.max(0, u))) ** 4;
const glide = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); };
const lerp3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const camAt = (f: number) => {
  let i = 0;
  while (i < KEYS.length - 2 && f >= KEYS[i + 1].f) i++;
  const a = KEYS[i], b = KEYS[i + 1], u = (f - a.f) / (b.f - a.f);
  const t = i === 1 ? easeOut(u) : i === 0 ? u : glide(u);
  // tiny handheld drift on top (1-2 px), never a locked frame
  const hx = 0.012 * Math.sin(f * 0.37) + 0.008 * Math.sin(f * 0.91), hy = 0.01 * Math.sin(f * 0.53 + 1);
  const pos = lerp3(a.pos, b.pos, t);
  return { pos: [pos[0] + hx, pos[1] + hy, pos[2]] as V3, look: lerp3(a.look, b.look, t), fov: a.fov + (b.fov - a.fov) * t, roll: a.roll + (b.roll - a.roll) * t };
};
export const dofAt = (f: number) => ({ cInf: f < BURST + 4 ? 7 : 7 + 5 * glide((f - BURST - 4) / 10), focus: [0, DAIS_Y + 1.62, -7.35] as V3 });

// ---------------- cast ----------------
const WHITE = "#ffffff";
const EMPEROR: Outfit = { jacket: "#28326e", pants: "#1d1b22", boots: "#1d1b22", dress: "#232b60", sash: "#d8452f", hat: "emperor", skin: WHITE, build: "stout", moustache: "#2a2228" };
const GUARD: Outfit = { jacket: "#8f98a4", pants: "#6e1f24", boots: "#1d1b22", dress: "#8e2a2e", scales: true, hat: "helmet", skin: WHITE, rifle: true };
const ROBES = ["#2f7d6a", "#c57b2c", "#5b3f8c", "#3a6cb0", "#a33a4a"];
const COURTIER = (v: number): Outfit => ({ jacket: ROBES[v % 5], pants: "#2a2630", boots: "#1d1b22", dress: ROBES[(v + 2) % 5], hat: "scholar", skin: WHITE });
type Who = { o: Outfit; okey: string; x: number; z: number; y: number; s: number; calm: Expr; laughAt: number; i: number };
const CAST: Who[] = [];
const push = (o: Outfit, okey: string, x: number, y: number, z: number, s: number, calm: Expr, delay: number) =>
  CAST.push({ o, okey, x, y, z, s, calm, laughAt: BURST - 2 + delay, i: CAST.length });
push(EMPEROR, "emp", 0, DAIS_Y, -7.35, 1.12, "stern", LAUGHING - BURST);
for (const s of [-1, 1]) push(GUARD, "guard", s * 1.0, DAIS_Y, -7.75, 1.0, "neutral", s < 0 ? 0 : 3);
[-3.5, 0, 3.5, 7, 10.5, 14].forEach((z, k) => { for (const s of [-1, 1]) push(GUARD, "guard", s * 2.05, 0, z, 1.0, "neutral", (k * 2 + (s < 0 ? 1 : 0)) % 6); });
[-4.5, 2.5, 8.5].forEach((z, k) => { for (const s of [-1, 1]) push(COURTIER(k * 2 + (s < 0 ? 0 : 1)), "court" + (k * 2 + (s < 0 ? 0 : 1)), s * 4.2, 0, z, 0.97, "neutral", 1 + k); });

const hh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
const blinkAt = (f: number, i: number) => {
  let s = Math.round(-40 * hh(i, 9));
  for (let n = 0; s <= f && n < 60; n++) { const k = f - s; if (k >= 0 && k < 4) return [0.5, 1, 1, 0.5][k]; s += Math.round(15 + 54 * hh(i * 31 + n, 13)); }
  return 0;
};
const q = (v: number, n = 2) => Math.round(v * n) / n;
const tier = (d: number): [number, number, number] => (d < 3.4 ? [1440, 2400, 2.4] : d < 7 ? [960, 1600, 1.6] : d < 16 ? [480, 800, 0.8] : [240, 400, 0.4]);
const BODY = (() => { const g = new THREE.PlaneGeometry(600 * 0.00216, 1000 * 0.00216); g.translate(0, (975 - 500) * 0.00216, 0); return g; })();
const contactTex = () => ctex("court_contact", 128, 64, (g) => { const gr = g.createRadialGradient(64, 32, 0, 64, 32, 64); gr.addColorStop(0, "rgba(30,18,40,0.55)"); gr.addColorStop(1, "rgba(30,18,40,0)"); g.save(); g.scale(1, 0.5); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); g.restore(); });

export class Court {
  root = new THREE.Group();
  private sun = new THREE.DirectionalLight("#ffe2b8", 2.6);
  private fog = new THREE.Fog("#c8a07a", 18, 70);
  private flames: Flame[];
  private pool = new Pool();
  private actors: Actor[] = [];
  private blobs: THREE.Mesh[] = [];
  constructor(models: Models = {}, cards: Cards = {}) {
    this.flames = buildHall(this.root, models, cards).flames;
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(4096, 4096);
    this.root.add(this.sun, this.sun.target);
    for (const w of CAST) {
      const a = new Actor(this.root, BODY); this.actors.push(a);
      const b = new THREE.Mesh(new THREE.PlaneGeometry(1.1 * w.s, 0.55 * w.s), new THREE.MeshBasicMaterial({ map: contactTex(), transparent: true, depthWrite: false, fog: false }));
      b.rotation.x = -Math.PI / 2; b.position.set(w.x, w.y + 0.02, w.z + 0.05); b.layers.set(NOINK); b.renderOrder = 0.5; this.root.add(b); this.blobs.push(b);
    }
  }
  update(f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const c = camAt(f);
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.rotateZ(c.roll);
    cam.fov = c.fov; cam.near = 0.1; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    cam.layers.enable(NOINK);
    // light: high warm key from the left-side windows, toward the camera a little; two-tone + card uniforms
    const focus = new THREE.Vector3(0, 1.5, -4), sunDir = new THREE.Vector3(-0.55, 0.7, 0.42).normalize();
    this.sun.position.copy(focus).addScaledVector(sunDir, 60); this.sun.target.position.copy(focus);
    const sc = this.sun.shadow.camera; sc.left = -18; sc.right = 18; sc.top = 18; sc.bottom = -18; sc.near = 10; sc.far = 140; sc.updateProjectionMatrix();
    this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.04;
    TONE.uLitCol.value.set(1.06, 0.98, 0.88); TONE.uShadeCol.value.set(0.64, 0.56, 0.55); TONE.uShadeLift.value.set(0.04, 0.04, 0.08);
    TONE.uLambert.value = 0.35; TONE.uSideK.value = 0.84; TONE.uTerm.value = 0.2; TONE.uBounce.value.set(0.03, 0.015, 0); TONE.uSat.value = 0.86;
    CHAR.uCharTint.value.set(1, 0.98, 0.96); CHAR.uCharShade.value = 0.92; CHAR.uGrad.value = 0.07; CHAR.uBodyGrad.value = 0.2; CHAR.uSideTint.value.set(0.92, 0.9, 0.97);
    untone("#c8a07a", this.fog.color); scene.fog = this.fog; scene.background = null;
    updateFlames(this.flames, f, cam);
    // characters: calm -> laugh (staggered reactors), laughing = head back + shaking tilt
    CAST.forEach((w, k) => {
      const a = this.actors[k], laughing = f >= w.laughAt, lt = (f - w.laughAt) / FPS;
      const d = cam.position.distanceTo(new THREE.Vector3(w.x, w.y + 1.5, w.z)) / w.s, [cw, ch, sk] = tier(d);
      const shake = laughing ? 4 * Math.sin(lt * 2 * Math.PI * 5.5 + k) * Math.min(1, lt * 6) : 0.8 * Math.sin(f * 0.11 + k);
      const opts: FrontOpts = { mode: "stand", expr: laughing ? "laugh" : w.calm, blink: laughing ? 0 : blinkAt(f, k), tilt: q(shake, 2), headTilt: laughing ? q(-5 + 2 * Math.sin(lt * 9 + k), 2) : 0, seed: (k % 7) + 1, facing: 0 };
      const key = `${w.okey}|${JSON.stringify(opts)}`;
      a.r = this.pool.req(key, cw, ch, sk, (p) => bodyFront(p, w.o, opts));
      a.mesh.visible = true;
      a.mesh.position.set(w.x, w.y + (laughing ? 0.015 * Math.abs(Math.sin(lt * 17 + k)) : 0), w.z);
      a.mesh.scale.setScalar(w.s);
      a.mesh.rotation.set(0, Math.atan2(cam.position.x - w.x, cam.position.z - w.z), 0);
    });
    this.pool.flush();
    for (const a of this.actors) a.bind();
    return new THREE.Vector3(...c.look);
  }
}
