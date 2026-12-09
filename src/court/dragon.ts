// Ricks Clips study, shot 0: "He put a bronze ball in a dragon's mouth." (reference 0:00-0:02.4). The inventor beside the
// bronze jar in the throne room; on "ball" the camera whips into a macro of the golden dragon (Azure image card) as the
// ball on a rod slides into its open mouth. Same hall, light and post chain as the court shot. Private study.
import * as THREE from "three";
import { TONE, CHAR, untone, twoTone } from "../bridge/shade";
import { Pool, Actor } from "../bridge/cast";
import { rick } from "./rick";
import type { Pen } from "../bridge/toon";
import { NOINK } from "../bridge/ink";
import { buildHall, updateFlames, Flame, Cards, Models, placeCard } from "./set";
import { Figura } from "./figura";
import words from "./words-dragao.json";

export const FPS = 30, VOICE_AT = 3, DRAGON_TOTAL = 78;
const W = words as { text: string; start: number; end: number }[];
export const dragonWordF = (i: number) => VOICE_AT + Math.round(W[i].start * FPS);
const BALL = dragonWordF(4), MOUTH = dragonWordF(8);

const JAR: [number, number, number] = [0, 0, 2.0];
const DR_H = 0.95; // dragon card height (m)
/** the dragon card: hung on the jar's front-left shoulder, facing the camera axis */
const DR_POS = new THREE.Vector3(JAR[0] - 0.62, 1.6, JAR[2] + 0.82);
/** mouth of the dragon in card space (fraction of width from left, of height from bottom), read off the image */
const MOUTH_UV = [0.37, 0.33];
const mouthWorld = (w: number) => new THREE.Vector3(DR_POS.x - w / 2 + MOUTH_UV[0] * w, DR_POS.y + MOUTH_UV[1] * DR_H, DR_POS.z + 0.05);

type V3 = [number, number, number];
const easeOut = (u: number) => 1 - (1 - Math.min(1, Math.max(0, u))) ** 4;
const glide = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); };
const lerp3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

const INVENTOR = { robe: true, outfit: "robe", top: "#2d5bb0", collar: "#f2efe6", belt: "#e0a33a", trim: "#f2efe6", hat: "scholar" };
const INV: V3 = [-2.0, 0, 3.1];

export class DragonShot {
  root = new THREE.Group();
  private sun = new THREE.DirectionalLight("#ffe2b8", 2.6);
  private fog = new THREE.Fog("#c8a07a", 18, 70);
  private flames: Flame[];
  private pool = new Pool();
  private inv: Actor;
  private fig: Figura;
  private cardsRef: Cards;
  private ball: THREE.Mesh;
  private rod: THREE.Mesh;
  private mouth: THREE.Vector3;
  private keys: { f: number; pos: V3; look: V3; fov: number; roll: number }[];
  constructor(models: Models = {}, cards: Cards = {}) {
    this.flames = buildHall(this.root, models, cards).flames;
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(4096, 4096);
    this.root.add(this.sun, this.sun.target);
    // bronze jar: lathe body, domed lid with a knob, a band of rivets at the shoulder
    const bronze = twoTone(new THREE.MeshPhongMaterial({ color: "#9a927f", specular: "#6a5a3a", shininess: 35 }));
    const prof = [[0.0, 0], [0.78, 0], [0.92, 0.12], [1.02, 0.6], [1.06, 1.3], [0.98, 1.9], [0.72, 2.25], [0.42, 2.42], [0.44, 2.5], [0.4, 2.56], [0.2, 2.8], [0.0, 2.86]]
      .map(([r, y]) => new THREE.Vector2(r, y));
    const jar = new THREE.Mesh(new THREE.LatheGeometry(prof, 48), bronze); jar.position.set(...JAR); jar.castShadow = jar.receiveShadow = true; this.root.add(jar);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), bronze); knob.position.set(JAR[0], 2.95, JAR[2]); this.root.add(knob);
    const band = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.045, 8, 64), bronze); band.rotation.x = Math.PI / 2; band.position.set(JAR[0], 1.95, JAR[2]); this.root.add(band);
    // the eight dragons: the hero card in front, the others around the shoulder (blurred in the macro)
    const tex = cards.dragao;
    let w = 1.15;
    if (tex) {
      const img = tex.image as { width: number; height: number }; w = (DR_H * img.width) / img.height;
      placeCard(this.root, tex, DR_H, DR_POS.x, DR_POS.y, DR_POS.z);
      // the other dragons sit around the back half of the shoulder (never between the lens and the hero)
      for (const a of [1.2, 2.1, 3.1, 4.1, 5.0]) {
        const c = placeCard(this.root, tex, DR_H * 0.9, JAR[0] + 0.98 * Math.sin(a), 1.6, JAR[2] + 0.98 * Math.cos(a) - 0.1, a + Math.PI / 2);
        c.castShadow = false;
      }
    }
    this.mouth = mouthWorld(w);
    // the ball on a black rod (the tongs) held by the inventor
    this.ball = new THREE.Mesh(new THREE.SphereGeometry(0.055, 24, 16), twoTone(new THREE.MeshPhongMaterial({ color: "#a8743a", specular: "#ffd9a0", shininess: 80 })));
    this.rod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1, 8), twoTone(new THREE.MeshLambertMaterial({ color: "#1d1b22" })));
    this.ball.castShadow = this.rod.castShadow = true; this.root.add(this.ball, this.rod);
    this.inv = new Actor(this.root);
    this.fig = new Figura(this.root); this.cardsRef = cards;
    const m = this.mouth;
    this.keys = [
      { f: 0, pos: [-1.55, 1.75, 8.9], look: [-1.15, 1.45, 2.4], fov: 38, roll: 0.03 },
      { f: BALL - 2, pos: [-1.5, 1.75, 8.5], look: [-1.12, 1.46, 2.4], fov: 38, roll: 0.02 },
      { f: BALL + 12, pos: [m.x + 0.5, m.y + 0.18, m.z + 2.0], look: [m.x + 0.15, m.y + 0.06, m.z], fov: 36, roll: -0.03 },
      { f: DRAGON_TOTAL, pos: [m.x + 0.42, m.y + 0.12, m.z + 1.7], look: [m.x + 0.13, m.y + 0.05, m.z], fov: 35, roll: -0.05 },
    ];
  }
  camAt(f: number) {
    const K = this.keys;
    let i = 0;
    while (i < K.length - 2 && f >= K[i + 1].f) i++;
    const a = K[i], b = K[i + 1], u = (f - a.f) / (b.f - a.f), t = i === 1 ? easeOut(u) : i === 0 ? u : glide(u);
    const hx = 0.01 * Math.sin(f * 0.37) + 0.006 * Math.sin(f * 0.91), hy = 0.008 * Math.sin(f * 0.53 + 1);
    const pos = lerp3(a.pos, b.pos, t);
    return { pos: [pos[0] + hx, pos[1] + hy, pos[2]] as V3, look: lerp3(a.look, b.look, t), fov: a.fov + (b.fov - a.fov) * t, roll: a.roll + (b.roll - a.roll) * t };
  }
  dofAt(f: number) {
    const m = this.mouth;
    return f < BALL + 4 ? { cInf: 6, focus: [INV[0], 1.6, INV[2]] as V3 } : { cInf: 6 + 9 * glide((f - BALL - 4) / 10), focus: [m.x, m.y, m.z] as V3 };
  }
  update(f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const c = this.camAt(f);
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.rotateZ(c.roll);
    cam.fov = c.fov; cam.near = 0.05; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    cam.layers.enable(NOINK);
    const focus = new THREE.Vector3(0, 1.5, 0), sunDir = new THREE.Vector3(-0.55, 0.7, 0.42).normalize();
    this.sun.position.copy(focus).addScaledVector(sunDir, 60); this.sun.target.position.copy(focus);
    const sc = this.sun.shadow.camera; sc.left = -18; sc.right = 18; sc.top = 18; sc.bottom = -18; sc.near = 10; sc.far = 140; sc.updateProjectionMatrix();
    this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.04;
    TONE.uLitCol.value.set(1.06, 0.98, 0.88); TONE.uShadeCol.value.set(0.64, 0.56, 0.55); TONE.uShadeLift.value.set(0.04, 0.04, 0.08);
    TONE.uLambert.value = 0.35; TONE.uSideK.value = 0.84; TONE.uTerm.value = 0.2; TONE.uBounce.value.set(0.03, 0.015, 0); TONE.uSat.value = 0.86;
    CHAR.uCharTint.value.set(1, 0.98, 0.96); CHAR.uCharShade.value = 0.92; CHAR.uGrad.value = 0.07; CHAR.uBodyGrad.value = 0.2; CHAR.uSideTint.value.set(0.92, 0.9, 0.97);
    untone("#c8a07a", this.fog.color); scene.fog = this.fog; scene.background = null;
    updateFlames(this.flames, f, cam);
    // ball: from the inventor's raised hand to the mouth between "ball" and "mouth" (ease in-out), then rests there
    const hand = new THREE.Vector3(INV[0] + 0.55, 1.45, INV[2] + 0.02);
    const picNow = this.cardsRef[f >= MOUTH ? "inventor-nervoso" : "inventor-confiante"];
    if (picNow) { const img = picNow.image as { width: number; height: number }, wd = (1.95 * img.width) / img.height; hand.set(INV[0] - wd / 2 + 0.83 * wd, 1.95 * 0.63, INV[2] + 0.03); }
    const start = new THREE.Vector3(hand.x + 0.3, hand.y - 0.1, hand.z + 0.1);
    const u = glide((f - BALL) / Math.max(1, MOUTH - BALL));
    const p = start.clone().lerp(this.mouth.clone().add(new THREE.Vector3(0.02, -0.02, 0.06)), u);
    this.ball.position.copy(p);
    const mid = hand.clone().add(p).multiplyScalar(0.5), len = hand.distanceTo(p);
    this.rod.position.copy(mid); this.rod.scale.set(1, len, 1);
    this.rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p.clone().sub(hand).normalize());
    // inventor: arm raised toward the jar, a small nod; nervous smile after the ball sits
    const pic = this.cardsRef[f >= MOUTH ? "inventor-nervoso" : "inventor-confiante"];
    if (pic) {
      const H = 1.95, img = pic.image as { width: number; height: number }, wd = (H * img.width) / img.height;
      this.fig.set(pic, H, INV[0], INV[2] === undefined ? 0 : INV[1], INV[2], cam.position, 0.6 * Math.sin(f * 0.1) * Math.PI / 180);
      // the picture already holds the tongs: the ball starts at their tip (about 83 % across, 37 % down the picture)
    }
    const opts = { pose: "stand", expr: f >= MOUTH ? "nervous" : f >= BALL ? "think" : "smirk", look: -0.6, L: "hang", R: { a: "holdUp", b: "point", t: Math.round(u * 4) / 4 }, headTilt: Math.round(2 * Math.sin(f * 0.12)) / 2 };
    const d = cam.position.distanceTo(new THREE.Vector3(INV[0], 1.5, INV[2]));
    const [cw, ch, sk] = d < 3.4 ? [1440, 2400, 2.4] : d < 7 ? [960, 1600, 1.6] : [480, 800, 0.8];
    this.inv.r = this.pool.req(`inv|${JSON.stringify(opts)}`, cw, ch, sk, (pp: Pen) => { const g = pp.g; g.save(); g.translate(300, 975); g.scale(1.35, 1.35); rick(g, INVENTOR, opts); g.restore(); });
    this.inv.mesh.visible = !pic; this.inv.mesh.position.set(...INV); this.inv.mesh.scale.setScalar(1.05);
    this.inv.mesh.rotation.set(0, Math.atan2(cam.position.x - INV[0], cam.position.z - INV[2]), 0);
    this.pool.flush(); this.inv.bind();
  }
}
