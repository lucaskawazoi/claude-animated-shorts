// Ricks Clips study, pilot shot "The whole court burst out laughing." (reference 0:05.5-0:07.5 of "The Ancient Jar
// That Warned an Empire"). One continuous camera: a low creep down the carpet, a hard ease-out push through the guard
// rows on "burst", then a drifting medium shot of the emperor and his guards laughing. Private study, never published.
import * as THREE from "three";
import { TONE, CHAR, untone } from "../bridge/shade";
import { Pool, Actor } from "../bridge/cast";
import { rick } from "./rick";
import type { Pen } from "../bridge/toon";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";
import { buildHall, updateFlames, Flame, DAIS_Y, Models, Cards } from "./set";
import { Figura } from "./figura";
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

// ---------------- cast (Ricks-matched renderer, src/court/rick.ts) ----------------
type Outfit = Record<string, unknown>;
type Arm = string | { a: string; b: string; t: number };
const EMPEROR: Outfit = { robe: true, outfit: "robe", top: "#27306a", collar: "#d8452f", sashX: "#e0a33a", belt: "#d8452f", trim: "#e0a33a", hat: "emperor", moustache: "#2a2228" };
const GUARD: Outfit = { robe: true, outfit: "armor", top: "#8d97a3", pants: "#9b2d2f", hat: "helmet" };
const ROBES = ["#2f7d6a", "#c57b2c", "#5b3f8c", "#3a6cb0", "#a33a4a"];
const COURTIER = (v: number): Outfit => ({ robe: true, outfit: "robe", top: ROBES[v % 5], collar: "#f2efe6", belt: ROBES[(v + 2) % 5], hat: "scholar" });
/** acting per person: calm face and arms, then the laugh (face, arms, head thrown back or toward the emperor) */
type Act = { calm: string; laugh: string; L0: Arm; R0: Arm; L1: Arm; R1: Arm; tilt: number; propR?: string; pic0?: string; pic1?: string; h?: number };
type Who = { o: Outfit; okey: string; x: number; z: number; y: number; s: number; act: Act; laughAt: number; i: number };
/** AI picture cast (public/court/ia3d/*.png) instead of the code-drawn one */
export const USE_PICS = true;
const CAST: Who[] = [];
const push = (o: Outfit, okey: string, x: number, y: number, z: number, s: number, act: Act, delay: number) =>
  CAST.push({ o, okey, x, y, z, s, act, laughAt: BURST - 2 + delay, i: CAST.length });
push(EMPEROR, "emp", 0, DAIS_Y, -7.35, 1.12, { calm: "stern", laugh: "howl", L0: "hang", R0: "hip", L1: "hold", R1: { a: "hold", b: "chin", t: 0.4 }, tilt: -10, pic0: "imperador-serio", pic1: "imperador-rindo", h: 2.25 }, LAUGHING - BURST);
push(GUARD, "guard", -1.05, DAIS_Y, -7.75, 1.0, { calm: "neutral", laugh: "laughcry", L0: "hang", R0: "staff", L1: "mouth", R1: "staff", tilt: 9, propR: "halberd", pic0: "guarda-calmo", pic1: "guarda-riso-boca" }, 0);
push(GUARD, "guard", 1.05, DAIS_Y, -7.75, 1.0, { calm: "stern", laugh: "howl", L0: "hang", R0: "staff", L1: "hold", R1: "staff", tilt: -7, propR: "halberd", pic0: "guarda-calmo", pic1: "guarda-riso-barriga" }, 3);
const GUARD_LAUGH: Act[] = [
  { calm: "neutral", laugh: "laugh", L0: "hang", R0: "staff", L1: "point", R1: "staff", tilt: 6, propR: "halberd", pic0: "guarda-calmo", pic1: "guarda-riso-aponta" },
  { calm: "stern", laugh: "laughcry", L0: "hang", R0: "staff", L1: "hold", R1: "staff", tilt: -8, propR: "halberd", pic0: "guarda-calmo", pic1: "guarda-riso-barriga" },
  { calm: "neutral", laugh: "howl", L0: "hang", R0: "staff", L1: "mouth", R1: "staff", tilt: 4, propR: "halberd", pic0: "guarda-calmo", pic1: "guarda-riso-boca" },
];
[-3.5, 0, 3.5, 7, 10.5, 14].forEach((z, k) => { for (const s of [-1, 1]) push(GUARD, "guard", s * 2.05, 0, z, 1.0, GUARD_LAUGH[(k * 2 + (s < 0 ? 0 : 1)) % 3], (k * 2 + (s < 0 ? 1 : 0)) % 6); });
[-4.5, 2.5, 8.5].forEach((z, k) => { for (const s of [-1, 1]) { const v = k * 2 + (s < 0 ? 0 : 1); if (USE_PICS) return;
  push(COURTIER(v), "court" + v, s * 4.2, 0, z, 0.97, { calm: "neutral", laugh: v % 2 ? "laugh" : "laughcry", L0: "hang", R0: "hang", L1: v % 2 ? "hold" : "point", R1: v % 2 ? "mouth" : "hold", tilt: v % 2 ? -6 : 7 }, 1 + k); } });
/** draw one person on the 600 x 1000 card: feet at (300, 975), renderer units x 1.35 */
const drawRick = (o: Outfit, opts: Record<string, unknown>) => (p: Pen) => { const g = p.g; g.save(); g.translate(300, 975); g.scale(1.35, 1.35); rick(g, o, opts); g.restore(); };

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
  private figs: Figura[] = [];
  private cards: Cards;
  private blobs: THREE.Mesh[] = [];
  constructor(models: Models = {}, cards: Cards = {}) {
    this.cards = cards;
    this.flames = buildHall(this.root, models, cards).flames;
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(4096, 4096);
    this.root.add(this.sun, this.sun.target);
    for (const w of CAST) {
      const a = new Actor(this.root, BODY); this.actors.push(a); this.figs.push(new Figura(this.root));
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
      const a = this.actors[k], laughing = f >= w.laughAt, lt = (f - w.laughAt) / FPS, A = w.act;
      const d = cam.position.distanceTo(new THREE.Vector3(w.x, w.y + 1.5, w.z)) / w.s, [cw, ch, sk] = tier(d);
      // laugh: arms move into the laughing pose over 6 frames, the head goes back or toward the emperor, the body shakes
      const u = laughing ? Math.min(1, lt * 5) : 0, mix = (p0: Arm, p1: Arm): Arm => (u <= 0 ? p0 : u >= 1 ? p1 : typeof p0 === "string" && typeof p1 === "string" ? { a: p0, b: p1, t: q(u, 4) } : p1);
      const shake = laughing ? Math.sin(lt * 2 * Math.PI * 5.5 + k) : 0;
      const opts = {
        pose: "stand", expr: laughing ? A.laugh : A.calm, look: laughing ? 0 : q(0.4 * Math.sin(f * 0.07 + k), 2),
        L: mix(A.L0, A.L1), R: mix(A.R0, A.R1), propR: A.propR ?? null,
        headTilt: laughing ? q(A.tilt * u + 3 * shake, 1) : q(1.5 * Math.sin(f * 0.09 + k), 1),
        blink: !laughing && blinkAt(f, k) > 0.6, squash: laughing ? q(0.025 * shake, 100) : 0,
      };
      const pic = this.cards[(laughing ? A.pic1 : A.pic0) ?? ""];
      if (pic) { // AI picture card: swap on the word, shake and lean while laughing
        a.mesh.visible = false;
        const lean = laughing ? (A.tilt * u * 0.25 + 2.2 * shake) * Math.PI / 180 : 0.6 * Math.sin(f * 0.09 + k) * Math.PI / 180;
        this.figs[k].set(pic, (A.h ?? 2.05) * w.s, w.x, w.y, w.z, cam.position, lean, laughing ? 0.02 * Math.abs(shake) : 0);
        return;
      }
      this.figs[k].mesh.visible = false;
      const key = `${w.okey}|${JSON.stringify(opts)}`;
      a.r = this.pool.req(key, cw, ch, sk, drawRick(w.o, opts));
      a.mesh.visible = true;
      a.mesh.position.set(w.x, w.y + (laughing ? 0.02 * Math.abs(shake) : 0), w.z);
      a.mesh.scale.setScalar(w.s);
      a.mesh.rotation.set(0, Math.atan2(cam.position.x - w.x, cam.position.z - w.z), 0);
    });
    this.pool.flush();
    for (const a of this.actors) a.bind();
    return new THREE.Vector3(...c.look);
  }
}
