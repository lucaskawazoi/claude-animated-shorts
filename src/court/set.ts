// Throne room for the Ricks Clips study (private, never published): the reference's dense palace interior rebuilt
// by code on top of the bridge engine's look (two-tone world shading, ink pass, lens blur, grade). Every surface the
// reference shows gets a painted texture and 6-10 parts: arcade of columns and pointed arches, stained windows that
// glow, a rose window, red curtains with gold trim, a tufted throne with a crest, a stepped dais, patterned carpet,
// braziers with live flames, banners. Units: metres, floor y = 0, the throne at z = -9, the camera comes from +z.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { ctex, rep, rng, jit, stoneHD } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export const DAIS_Y = 0.84; // three steps of 0.28 m
export const THRONE_Z = -9.0;
/** facing of the AI throne model (radians), set after a look at a still */
export const TRONO_YAW = 0;

const toon = (p: THREE.MeshLambertMaterialParameters) => twoTone(new THREE.MeshLambertMaterial(p));
const GOLD = () => twoTone(new THREE.MeshPhongMaterial({ color: "#b2852e", specular: "#ffe9b0", shininess: 60 }));
const glow = (map: THREE.Texture | null, k: number, transparent = false) => {
  const m = new THREE.MeshBasicMaterial({ map, color: new THREE.Color(k, k, k), transparent, alphaTest: transparent ? 0 : 0, fog: false, side: THREE.DoubleSide });
  m.toneMapped = true;
  return m;
};

// ---------------- painted textures ----------------
const tiles = () => ctex("court_tiles", 1024, 1024, (g, r) => {
  const n = 4, s = 1024 / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    g.fillStyle = jit(r, (i + j) % 2 ? "#cdb999" : "#bba584", 0.06, 4, 0.1); g.fillRect(i * s, j * s, s, s);
    for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(90,70,50,${0.03 + 0.04 * r()})`; g.beginPath(); g.arc(i * s + r() * s, j * s + r() * s, 4 + r() * 18, 0, 7); g.fill(); }
  }
  g.strokeStyle = "rgba(60,44,36,0.85)"; g.lineWidth = 6;
  for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, 1024); g.stroke(); g.beginPath(); g.moveTo(0, i * s); g.lineTo(1024, i * s); g.stroke(); }
});
/** navy runner, red inner border, gold edge stripes, red/gold diamond medallions: one repeat = 3 m x 6 m */
const carpet = () => ctex("court_carpet", 512, 1024, (g) => {
  g.fillStyle = "#26335e"; g.fillRect(0, 0, 512, 1024);
  g.fillStyle = "#d6a23c"; g.fillRect(0, 0, 26, 1024); g.fillRect(486, 0, 26, 1024);
  g.fillStyle = "#a8222b"; g.fillRect(34, 0, 40, 1024); g.fillRect(438, 0, 40, 1024);
  g.fillStyle = "#e7c063"; for (let y = 8; y < 1024; y += 32) { g.fillRect(48, y, 12, 12); g.fillRect(452, y, 12, 12); }
  for (const cy of [256, 768]) {
    g.save(); g.translate(256, cy);
    for (const [s, c] of [[150, "#d6a23c"], [132, "#9c1f26"], [96, "#1e2c5c"], [70, "#d6a23c"], [48, "#9c1f26"]] as const) {
      g.fillStyle = c; g.beginPath(); g.moveTo(0, -s * 1.4); g.lineTo(s, 0); g.lineTo(0, s * 1.4); g.lineTo(-s, 0); g.closePath(); g.fill();
    }
    g.fillStyle = "#f0d58a"; g.beginPath(); g.arc(0, 0, 16, 0, 7); g.fill();
    g.restore();
  }
  g.fillStyle = "#d6a23c"; for (const y of [0, 512]) { g.fillRect(120, y - 4, 272, 8); }
});
/** red velvet quilted in diamonds with gold buttons (throne back and seat) */
const tufted = () => ctex("court_tufted", 512, 512, (g) => {
  g.fillStyle = "#8a2a2c"; g.fillRect(0, 0, 512, 512);
  const s = 128;
  for (let i = -1; i <= 9; i++) for (let j = -1; j <= 9; j++) {
    const x = i * s + (j % 2 ? s / 2 : 0), y = j * s * 0.8;
    const gr = g.createRadialGradient(x, y, 4, x, y, s * 0.62);
    gr.addColorStop(0, "#c45a56"); gr.addColorStop(0.7, "#9a3436"); gr.addColorStop(1, "#5e1c20");
    g.fillStyle = gr; g.beginPath(); g.moveTo(x, y - s * 0.4); g.lineTo(x + s / 2, y); g.lineTo(x, y + s * 0.4); g.lineTo(x - s / 2, y); g.closePath(); g.fill();
    g.fillStyle = "#f0c654"; g.beginPath(); g.arc(x + s / 2, y, 7, 0, 7); g.fill(); g.fillStyle = "#7a5414"; g.beginPath(); g.arc(x + s / 2 + 2, y + 2, 3, 0, 7); g.fill();
  }
});
/** heavy curtain: vertical folds, gold band and fringe at the bottom */
const curtain = () => ctex("court_curtain", 512, 1024, (g) => {
  for (let x = 0; x < 512; x++) {
    const v = 0.5 + 0.5 * Math.sin((x / 512) * Math.PI * 2 * 9);
    g.fillStyle = `rgb(${Math.round(110 + 70 * v)},${Math.round(34 + 26 * v)},${Math.round(36 + 22 * v)})`; g.fillRect(x, 0, 1, 1024);
  }
  g.fillStyle = "#d6a23c"; g.fillRect(0, 930, 512, 30);
  for (let x = 0; x < 512; x += 10) { g.fillStyle = x % 20 ? "#c08a2a" : "#e8c060"; g.fillRect(x, 960, 6, 64); }
});
/** red damask wall with gold fleur-de-lis on a diamond lattice (the reference's wall behind the throne) */
const damask = () => ctex("court_damask", 256, 256, (g) => {
  g.fillStyle = "#8a3c3c"; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = "rgba(90,10,18,0.6)"; g.lineWidth = 3;
  for (let k = -256; k <= 512; k += 64) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + 256, 256); g.stroke(); g.beginPath(); g.moveTo(k, 256); g.lineTo(k + 256, 0); g.stroke(); }
  const fleur = (x: number, y: number, s: number) => {
    g.fillStyle = "#c9a04a"; g.beginPath(); g.ellipse(x, y - 10 * s, 5 * s, 13 * s, 0, 0, 7); g.fill();
    for (const k of [-1, 1]) { g.beginPath(); g.ellipse(x + k * 9 * s, y - 2 * s, 4 * s, 10 * s, k * 0.7, 0, 7); g.fill(); }
    g.fillRect(x - 9 * s, y + 3 * s, 18 * s, 4 * s); g.beginPath(); g.moveTo(x - 4 * s, y + 7 * s); g.lineTo(x + 4 * s, y + 7 * s); g.lineTo(x, y + 15 * s); g.fill();
  };
  for (const [x, y] of [[0, 0], [256, 0], [0, 256], [256, 256], [128, 128], [64, 64], [192, 64], [64, 192], [192, 192]]) fleur(x, y, (x + y) % 128 ? 0.9 : 1.3);
});
/** stained glass in a pointed-arch window, painted to the full texture (alpha outside the arch) */
const stained = (key: string, pal: string[]) => ctex("court_glass_" + key, 256, 640, (g, r) => {
  const arch = () => { g.beginPath(); g.moveTo(8, 632); g.lineTo(8, 200); g.quadraticCurveTo(8, 40, 128, 8); g.quadraticCurveTo(248, 40, 248, 200); g.lineTo(248, 632); g.closePath(); };
  g.save(); arch(); g.clip();
  for (let y = 0; y < 640; y += 48) for (let x = 0; x < 256; x += 42) { g.fillStyle = pal[Math.floor(r() * pal.length)]; g.fillRect(x + (y / 48) % 2 * 21 - 21, y, 42, 48); }
  g.strokeStyle = "#20161c"; g.lineWidth = 5;
  for (let y = 0; y < 640; y += 48) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); }
  for (let x = 0; x < 256; x += 42) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 640); g.stroke(); }
  g.lineWidth = 14; g.beginPath(); g.moveTo(128, 0); g.lineTo(128, 640); g.stroke(); g.beginPath(); g.moveTo(0, 330); g.lineTo(256, 330); g.stroke();
  g.restore();
  g.lineWidth = 16; g.strokeStyle = "#2a1c22"; arch(); g.stroke();
});
/** rose window: radial tracery, alpha outside the circle */
const rose = () => ctex("court_rose", 512, 512, (g) => {
  const c = 256;
  const ring = (r0: number, r1: number, n: number, cols: string[]) => {
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2;
      g.fillStyle = cols[i % cols.length]; g.beginPath(); g.arc(c, c, r1, a0, a1); g.arc(c, c, r0, a1, a0, true); g.closePath(); g.fill();
    }
  };
  ring(150, 248, 16, ["#2f6fd6", "#e0a33a", "#c4303b", "#3aa08e"]);
  ring(70, 150, 12, ["#e8c45a", "#2a58b8", "#d4483e"]);
  g.fillStyle = "#f7e08a"; g.beginPath(); g.arc(c, c, 70, 0, 7); g.fill();
  g.strokeStyle = "#22181e"; g.lineWidth = 10;
  for (const rr of [70, 150, 248]) { g.beginPath(); g.arc(c, c, rr, 0, 7); g.stroke(); }
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; g.beginPath(); g.moveTo(c + 70 * Math.cos(a), c + 70 * Math.sin(a)); g.lineTo(c + 248 * Math.cos(a), c + 248 * Math.sin(a)); g.stroke(); }
  for (let i = 0; i < 16; i++) { const a = ((i + 0.5) / 16) * Math.PI * 2; g.beginPath(); g.arc(c + 200 * Math.cos(a), c + 200 * Math.sin(a), 22, 0, 7); g.stroke(); }
});
/** hanging banner: red, gold border, sun-dragon emblem, swallow-tail cut */
const banner = (col: string) => ctex("court_banner_" + col, 256, 640, (g) => {
  g.beginPath(); g.moveTo(0, 0); g.lineTo(256, 0); g.lineTo(256, 600); g.lineTo(128, 520); g.lineTo(0, 600); g.closePath();
  g.fillStyle = col; g.fill(); g.lineWidth = 18; g.strokeStyle = "#d9a53a"; g.stroke();
  g.fillStyle = "#e9be4f"; g.beginPath(); g.arc(128, 250, 62, 0, 7); g.fill();
  g.fillStyle = col; g.beginPath(); g.arc(128, 250, 44, 0, 7); g.fill();
  g.strokeStyle = "#e9be4f"; g.lineWidth = 12; g.beginPath(); g.moveTo(92, 280); g.bezierCurveTo(110, 200, 150, 300, 166, 214); g.stroke();
  g.fillStyle = "#e9be4f"; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.beginPath(); g.moveTo(128 + 66 * Math.cos(a), 250 + 66 * Math.sin(a)); g.lineTo(128 + 92 * Math.cos(a + 0.12), 250 + 92 * Math.sin(a + 0.12)); g.lineTo(128 + 66 * Math.cos(a + 0.24), 250 + 66 * Math.sin(a + 0.24)); g.fill(); }
});
/** blue heraldic shield with a gold beast, for the throne crest */
const crest = () => ctex("court_crest", 256, 300, (g) => {
  g.beginPath(); g.moveTo(10, 10); g.lineTo(246, 10); g.lineTo(246, 150); g.quadraticCurveTo(246, 250, 128, 292); g.quadraticCurveTo(10, 250, 10, 150); g.closePath();
  g.fillStyle = "#2d58b5"; g.fill(); g.lineWidth = 16; g.strokeStyle = "#e3b23c"; g.stroke();
  g.fillStyle = "#f2c94c"; g.beginPath(); g.moveTo(70, 210); g.bezierCurveTo(60, 120, 120, 150, 120, 90); g.bezierCurveTo(150, 60, 190, 90, 175, 120);
  g.bezierCurveTo(160, 140, 190, 190, 150, 220); g.closePath(); g.fill(); g.lineWidth = 6; g.strokeStyle = "#7a5414"; g.stroke();
});
/** flame card, 3 shapes for flicker; core hot yellow, rim orange, soft alpha */
export const flame = (k: number) => ctex("court_flame" + k, 128, 256, (g) => {
  const R = rng(k * 17 + 3), w = 46 + R() * 10, lean = (R() - 0.5) * 30;
  const shape = (s: number) => { g.beginPath(); g.moveTo(64 - w * s, 230); g.bezierCurveTo(64 - w * s, 150, 64 + lean - 10 * s, 120, 64 + lean, 30 + (1 - s) * 90);
    g.bezierCurveTo(64 + lean + 10 * s, 120, 64 + w * s, 150, 64 + w * s, 230); g.closePath(); };
  shape(1); g.fillStyle = "#ff7a1a"; g.fill();
  shape(0.66); g.fillStyle = "#ffb43a"; g.fill();
  shape(0.36); g.fillStyle = "#fff0a0"; g.fill();
});
const halo = () => ctex("court_halo", 128, 128, (g) => {
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,170,80,0.55)"); gr.addColorStop(0.4, "rgba(255,130,50,0.18)"); gr.addColorStop(1, "rgba(255,120,40,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
});

// ---------------- shapes ----------------
/** pointed (gothic) arch outline: width w, springing at height hs, apex at h (two circular arcs meeting at the apex) */
const archPts = (w: number, hs: number, h: number, n = 14) => {
  const a = w / 2, r = Math.max(h - hs, a * 1.01), c = (r * r - a * a) / (2 * a), R = c + a, ta = Math.atan2(r, -c);
  const pts: THREE.Vector2[] = [new THREE.Vector2(-a, 0), new THREE.Vector2(-a, hs)];
  for (let i = 1; i < n; i++) { const t = Math.PI + ((ta - Math.PI) * i) / n; pts.push(new THREE.Vector2(c + R * Math.cos(t), hs + R * Math.sin(t))); }
  pts.push(new THREE.Vector2(0, hs + r));
  for (let i = n - 1; i >= 1; i--) { const t = Math.PI + ((ta - Math.PI) * i) / n; pts.push(new THREE.Vector2(-(c + R * Math.cos(t)), hs + R * Math.sin(t))); }
  pts.push(new THREE.Vector2(a, hs), new THREE.Vector2(a, 0));
  return pts;
};
const archShape = (w: number, hs: number, h: number) => new THREE.Shape(archPts(w, hs, h));
/** a wall panel of size W x H with a pointed-arch opening (arcade spandrel, window frame) */
const archFrame = (W: number, H: number, w: number, hs: number, h: number, depth: number) => {
  const s = new THREE.Shape([new THREE.Vector2(-W / 2, 0), new THREE.Vector2(W / 2, 0), new THREE.Vector2(W / 2, H), new THREE.Vector2(-W / 2, H)]);
  s.holes.push(new THREE.Path(archPts(w, hs, h).reverse()));
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 12 });
  g.translate(0, 0, -depth / 2);
  return g;
};
/** curtain with real folds: a plane whose z follows a sine (amp metres, n folds across the width) */
const folds = (w: number, h: number, n: number, amp: number) => {
  const g = new THREE.PlaneGeometry(w, h, n * 12, 1), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, amp * Math.sin((p.getX(i) / w) * Math.PI * 2 * n));
  g.computeVertexNormals();
  return g;
};

export type Flame = { mesh: THREE.Mesh; halo: THREE.Sprite; base: THREE.Vector3; s: number; seed: number };

/** AI-generated hero props (Hunyuan3D-2 GLB): re-shaded with the world's two-tone toon look so the ink pass and the grade
 *  treat them like everything else; scaled to a target height, feet on y = 0, facing +z (the camera side). */
export const placeModel = (root: THREE.Group, src: THREE.Object3D, height: number, x: number, y: number, z: number, yaw = 0, spec = "#5a4420") => {
  const o = src.clone(true);
  o.traverse((c) => {
    const m = c as THREE.Mesh;
    if (!m.isMesh) return;
    const old = m.material as THREE.MeshStandardMaterial;
    let g = m.geometry as THREE.BufferGeometry;
    g = mergeVertices(g, 1e-4); g.computeVertexNormals(); m.geometry = g; // smooth normals: fewer noisy crease lines
    m.material = twoTone(new THREE.MeshPhongMaterial({ map: old.map ?? null, color: old.map ? "#ffffff" : old.color, specular: spec, shininess: 45 }));
    m.castShadow = true; m.receiveShadow = true;
  });
  const box = new THREE.Box3().setFromObject(o), size = box.getSize(new THREE.Vector3()), k = height / size.y;
  const pivot = new THREE.Group();
  o.position.set(-(box.min.x + box.max.x) / 2, -box.min.y, -(box.min.z + box.max.z) / 2);
  pivot.add(o); pivot.scale.setScalar(k); pivot.position.set(x, y, z); pivot.rotation.y = yaw;
  root.add(pivot);
  return pivot;
};

export type Models = Partial<Record<"trono" | "dragao", THREE.Object3D>>;
/** AI images (Azure gpt-image via LiteLLM) used as flat lit cards in the 3D world, like the characters */
export type Cards = Partial<Record<"trono" | "dragao" | "fundo" | "tapete" | "piso", THREE.Texture>>;
/** a picture card standing on (x, y, z), height h, facing +z (yaw), shaded with the world's two-tone light, no world ink */
export const placeCard = (root: THREE.Group, tex: THREE.Texture, h: number, x: number, y: number, z: number, yaw = 0) => {
  const img = tex.image as { width: number; height: number };
  const w = (h * img.width) / img.height;
  const g = new THREE.PlaneGeometry(w, h); g.translate(0, h / 2, 0);
  const m = new THREE.Mesh(g, twoTone(new THREE.MeshLambertMaterial({ map: tex, alphaTest: 0.5, side: THREE.DoubleSide })));
  m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5 });
  m.position.set(x, y, z); m.rotation.y = yaw; m.castShadow = true; m.receiveShadow = false; m.layers.set(NOINK);
  root.add(m);
  return m;
};
export const buildHall = (root: THREE.Group, models: Models = {}, cards: Cards = {}) => {
  const flames: Flame[] = [];
  const add = (geo: THREE.BufferGeometry, mat: THREE.Material | THREE.Material[], x: number, y: number, z: number, ry = 0) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; m.receiveShadow = true; root.add(m); return m;
  };
  const wallStone = stoneHD("courtWall", ["#cfc2ae", "#c4b6a1", "#d8ccb9", "#bcae98"], "#8f8170");
  // floor + carpet
  const tiled = (t: THREE.Texture, x: number, y: number) => { const c = rep(t, x, y); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.colorSpace = THREE.SRGBColorSpace; return c; };
  const floor = add(new THREE.PlaneGeometry(20, 44), toon({ map: cards.piso ? tiled(cards.piso, 2.8, 6.1) : rep(tiles(), 5, 11) }), 0, 0, 4); floor.rotation.x = -Math.PI / 2;
  const run = add(new THREE.PlaneGeometry(3, 30), toon({ map: cards.tapete ? tiled(cards.tapete, 1, 6.7) : rep(carpet(), 1, 5) }), 0, 0.012, 10.2); run.rotation.x = -Math.PI / 2;
  // walls + ceiling
  const noCast: THREE.Mesh[] = [];
  noCast.push(add(new THREE.PlaneGeometry(20, 17), toon({ map: rep(wallStone, 6, 5) }), 0, 8.5, -11.5));
  for (const s of [-1, 1]) noCast.push(add(new THREE.PlaneGeometry(44, 17), toon({ map: rep(wallStone, 13, 5) }), s * 10, 8.5, 4, -s * Math.PI / 2));
  const ceil = add(new THREE.PlaneGeometry(20, 44), toon({ color: "#5a3a2a" }), 0, 15.5, 4); ceil.rotation.x = Math.PI / 2; noCast.push(ceil);
  for (let z = -11; z < 26; z += 2.5) noCast.push(add(new THREE.BoxGeometry(20, 0.5, 0.45), toon({ color: "#4a2e22" }), 0, 15.2, z));
  // arcade: columns with base and capital, pointed arches between them, banners hanging in the arches
  const colMat = toon({ map: rep(wallStone, 1, 3) }), capMat = toon({ color: "#e3d6c0" });
  const ZS = [-8, -3, 2, 7, 12, 17, 22];
  for (const s of [-1, 1]) {
    for (const z of ZS) {
      add(new THREE.CylinderGeometry(0.48, 0.52, 9.4, 20), colMat, s * 6, 4.7 + 0.5, z);
      add(new THREE.CylinderGeometry(0.78, 0.84, 0.5, 20), capMat, s * 6, 0.25, z);
      add(new THREE.BoxGeometry(1.5, 0.22, 1.5), capMat, s * 6, 0.6, z);
      add(new THREE.CylinderGeometry(0.85, 0.52, 0.7, 20), capMat, s * 6, 10.25, z);
      add(new THREE.BoxGeometry(1.7, 0.25, 1.7), capMat, s * 6, 10.72, z);
    }
    for (let i = 0; i < ZS.length - 1; i++) {
      const zc = (ZS[i] + ZS[i + 1]) / 2;
      noCast.push(add(archFrame(5, 4.6, 4.0, 0.6, 3.6, 1.0), toon({ map: rep(wallStone, 2, 2) }), s * 6, 10.85, zc, Math.PI / 2));
      if (i % 2 === 0) { const b = add(new THREE.PlaneGeometry(1.3, 3.25), toon({ map: banner(i % 4 ? "#1f3f8a" : "#a51f27"), alphaTest: 0.5, side: THREE.DoubleSide }), s * 5.35, 8.6, zc, -s * Math.PI / 2); b.castShadow = false; }
      // tall stained window in the outer wall behind each arch
      const wdw = add(new THREE.PlaneGeometry(1.8, 4.5), glow(stained("side" + (i % 3), ["#3d6fd1", "#2b4fa6", "#e3a63c", "#5a9fd8", "#c9413b"]), 1.35, true), s * 9.95, 7.2, zc, -s * Math.PI / 2);
      wdw.castShadow = false; wdw.receiveShadow = false; (wdw.material as THREE.MeshBasicMaterial).alphaTest = 0.5;
      add(archFrame(2.4, 5.2, 1.8, 3.4, 4.5, 0.35), toon({ color: "#9c8e7b" }), s * 9.8, 4.9, zc, Math.PI / 2);
    }
  }
  // back wall: rose window, two tall windows, curtains behind the throne under a valance
  const rw = add(new THREE.CircleGeometry(2.3, 48), glow(rose(), 1.5, true), 0, 12.3, -11.45); rw.castShadow = false; (rw.material as THREE.MeshBasicMaterial).alphaTest = 0.5;
  add(new THREE.TorusGeometry(2.45, 0.22, 10, 48), GOLD(), 0, 12.3, -11.3);
  for (const s of [-1, 1]) {
    const w = add(new THREE.PlaneGeometry(2.0, 5.6), glow(stained("back", ["#3d6fd1", "#e3a63c", "#c9413b", "#2b4fa6"]), 1.4, true), s * 4.6, 5.0, -11.45);
    w.castShadow = false; (w.material as THREE.MeshBasicMaterial).alphaTest = 0.5;
    add(archFrame(2.8, 6.4, 2.0, 4.2, 5.6, 0.4), toon({ color: "#9c8e7b" }), s * 4.6, 2.2, -11.3);
    const w2 = add(new THREE.PlaneGeometry(2.0, 5.6), glow(stained("back2", ["#5a9fd8", "#e3a63c", "#2b4fa6"]), 1.3, true), s * 7.6, 5.0, -11.45);
    w2.castShadow = false; (w2.material as THREE.MeshBasicMaterial).alphaTest = 0.5;
    add(archFrame(2.8, 6.4, 2.0, 4.2, 5.6, 0.4), toon({ color: "#9c8e7b" }), s * 7.6, 2.2, -11.3);
  }
  if (cards.fundo) { const b = placeCard(root, cards.fundo, 10.6, 0, 0, -10.95); b.castShadow = false; b.receiveShadow = false; }
  else {
  const cur = toon({ map: curtain(), side: THREE.DoubleSide });
  noCast.push(add(new THREE.PlaneGeometry(5.4, 7.4), toon({ map: rep(damask(), 3, 4) }), 0, 3.7, -11.1));
  for (const s of [-1, 1]) add(folds(1.3, 7.2, 2, 0.18), cur, s * 2.75, 3.6, -10.6);
  add(new THREE.BoxGeometry(6.4, 0.9, 0.5), toon({ color: "#7d1219" }), 0, 7.6, -10.7);
  add(new THREE.BoxGeometry(6.6, 0.16, 0.6), GOLD(), 0, 7.12, -10.65);
  add(new THREE.BoxGeometry(6.6, 0.16, 0.6), GOLD(), 0, 8.1, -10.65);
  for (let x = -3.0; x <= 3.01; x += 0.5) { add(new THREE.SphereGeometry(0.08, 8, 6), GOLD(), x, 6.98, -10.38); const sc = add(new THREE.CircleGeometry(0.25, 16, Math.PI, Math.PI), toon({ color: "#7d1219", side: THREE.DoubleSide }), x + 0.25, 7.06, -10.42); sc.castShadow = false; }
  }
  // dais: three steps, red top, gold nosing
  const red = cards.tapete ? toon({ map: (() => { const c = rep(cards.tapete!, 1, 1); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.colorSpace = THREE.SRGBColorSpace; return c; })() }) : toon({ color: "#7e3236" });
  for (let i = 0; i < 3; i++) {
    const w = 10 - i * 1.4, d = 6.2 - i * 0.9, zc = -8.4 - i * 0.45;
    add(new THREE.BoxGeometry(w, 0.28, d), [toon({ color: "#c9b79a" }), toon({ color: "#c9b79a" }), red, red, toon({ color: "#bda98a" }), toon({ color: "#bda98a" })], 0, 0.14 + i * 0.28, zc);
    add(new THREE.BoxGeometry(w + 0.02, 0.06, 0.08), GOLD(), 0, 0.28 + i * 0.28, zc + d / 2);
  }
  // throne: the AI model when present, else gold base, tufted seat, pointed-arch back in a gold frame with finials and a crest
  const tz = THRONE_Z, ty = DAIS_Y, velvet = toon({ map: tufted() });
  if (models.trono) placeModel(root, models.trono, 3.5, 0, ty, tz + 0.1, TRONO_YAW);
  else if (cards.trono) placeCard(root, cards.trono, 4.3, 0, ty, tz + 0.35);
  else {
  add(new THREE.BoxGeometry(2.0, 0.55, 1.4), [GOLD(), GOLD(), velvet, GOLD(), GOLD(), GOLD()], 0, ty + 0.28, tz + 0.2);
  add(new THREE.BoxGeometry(1.8, 0.22, 1.25), velvet, 0, ty + 0.66, tz + 0.22);
  const back = new THREE.ExtrudeGeometry(archShape(1.7, 1.75, 2.85), { depth: 0.3, bevelEnabled: false, curveSegments: 16 });
  const bk = add(back, [toon({ map: rep(tufted(), 1.2, 2) }), GOLD()], 0, ty + 0.6, tz - 0.55);
  bk.material = [toon({ map: rep(tufted(), 0.6, 1) }), GOLD()];
  const frame = new THREE.ExtrudeGeometry(Object.assign(archShape(2.2, 1.95, 3.3), { holes: [new THREE.Path(archPts(1.7, 1.75, 2.85).reverse())] }), { depth: 0.42, bevelEnabled: false, curveSegments: 16 });
  add(frame, GOLD(), 0, ty + 0.45, tz - 0.6);
  for (const s of [-1, 1]) {
    add(new THREE.BoxGeometry(0.26, 2.4, 0.42), GOLD(), s * 1.02, ty + 1.65, tz - 0.4);
    add(new THREE.ConeGeometry(0.14, 0.5, 12), GOLD(), s * 1.02, ty + 3.1, tz - 0.4);
    add(new THREE.SphereGeometry(0.12, 12, 8), GOLD(), s * 1.02, ty + 3.4, tz - 0.4);
    for (const k of [0.45, 0.8]) { add(new THREE.ConeGeometry(0.08, 0.35, 10), GOLD(), s * 0.55 * k * 1.6, ty + 0.45 + 2.0 + (1 - k) * 1.3, tz - 0.42); }
    add(new THREE.BoxGeometry(0.28, 0.3, 1.2), velvet, s * 0.86, ty + 1.0, tz + 0.2);
    add(new THREE.BoxGeometry(0.32, 0.09, 1.3), GOLD(), s * 0.86, ty + 1.18, tz + 0.2);
  }
  add(new THREE.ConeGeometry(0.17, 0.6, 12), GOLD(), 0, ty + 4.0, tz - 0.4);
  add(new THREE.SphereGeometry(0.16, 12, 8), GOLD(), 0, ty + 4.35, tz - 0.4);
  const cr = add(new THREE.PlaneGeometry(0.6, 0.7), toon({ map: crest(), alphaTest: 0.5 }), 0, ty + 3.05, tz - 0.12); cr.castShadow = false;
  add(new THREE.TorusGeometry(0.42, 0.05, 8, 32, Math.PI), GOLD(), 0, ty + 3.25, tz - 0.14);
  }
  // braziers: tripod stand + bronze bowl + live flame (card, halo sprite)
  const bronze = toon({ color: "#8a5a2b" });
  const bowl = new THREE.LatheGeometry([0, 0.1, 0.3, 0.45, 0.5, 0.48].map((r, i) => new THREE.Vector2(r + (i === 0 ? 0.001 : 0), i * 0.07)), 20);
  const brazier = (x: number, y: number, z: number, s = 1) => {
    for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2; const leg = add(new THREE.CylinderGeometry(0.035 * s, 0.035 * s, 1.15 * s, 6), bronze, x + 0.18 * s * Math.cos(a), y + 0.55 * s, z + 0.18 * s * Math.sin(a)); leg.rotation.z = 0.18 * Math.cos(a); leg.rotation.x = -0.18 * Math.sin(a); }
    const b = add(bowl, GOLD(), x, y + 1.1 * s, z); b.scale.setScalar(s);
    const fm = new THREE.Mesh(new THREE.PlaneGeometry(0.9 * s, 1.5 * s), new THREE.MeshBasicMaterial({ map: flame(0), color: new THREE.Color(2.2, 2.0, 1.8), alphaTest: 0.5, side: THREE.DoubleSide, fog: false }));
    fm.layers.set(NOINK); root.add(fm);
    const hs = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo(), color: new THREE.Color(1.6, 1.2, 0.9), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false }));
    hs.scale.setScalar(3.2 * s); hs.layers.set(NOINK); root.add(hs);
    flames.push({ mesh: fm, halo: hs, base: new THREE.Vector3(x, y + 1.42 * s + 0.6 * s, z), s, seed: flames.length + 1 });
  };
  for (const s of [-1, 1]) {
    brazier(s * 3.6, DAIS_Y, -7.6, 1.15);
    for (const z of [-1, 5, 11, 17]) brazier(s * 3.0, 0, z, 1.0);
  }
  // gold candelabra stands against the columns
  for (const s of [-1, 1]) for (const z of [0.5, 10.5]) {
    add(new THREE.CylinderGeometry(0.05, 0.09, 2.4, 8), GOLD(), s * 5.2, 1.2, z);
    add(new THREE.BoxGeometry(0.9, 0.06, 0.06), GOLD(), s * 5.2, 2.35, z);
    for (const dx of [-0.42, 0, 0.42]) {
      add(new THREE.CylinderGeometry(0.05, 0.05, 0.28, 8), toon({ color: "#f4ead2" }), s * 5.2 + dx, 2.52, z);
      const fm = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.3), new THREE.MeshBasicMaterial({ map: flame(1), color: new THREE.Color(2.2, 2.0, 1.8), alphaTest: 0.5, side: THREE.DoubleSide, fog: false }));
      fm.layers.set(NOINK); root.add(fm);
      const hs = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo(), color: new THREE.Color(1.2, 0.9, 0.7), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false }));
      hs.scale.setScalar(0.9); hs.layers.set(NOINK); root.add(hs);
      flames.push({ mesh: fm, halo: hs, base: new THREE.Vector3(s * 5.2 + dx, 2.8, z), s: 0.2, seed: flames.length + 1 });
    }
  }
  // light shafts from the side windows: soft additive slabs (no ink), the "dust in the beam" read
  const shaftTex = ctex("court_shaft", 64, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "rgba(255,226,170,0.32)"); gr.addColorStop(1, "rgba(255,226,170,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 256); });
  for (const z of [-0.5, 9.5, 19.5]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 11), new THREE.MeshBasicMaterial({ map: shaftTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false }));
    m.position.set(-6.5, 5.5, z); m.rotation.set(0, Math.PI / 2, -0.62); m.layers.set(NOINK); root.add(m);
  }
  for (const m of noCast) m.castShadow = false;
  root.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh && (m.geometry as THREE.BufferGeometry).type === "PlaneGeometry" && Math.abs(m.position.z + 11) < 1) m.castShadow = false; });
  return { flames };
};

/** flicker: card swaps between 3 drawings + height/brightness wobble; halos breathe with it */
export const updateFlames = (flames: Flame[], f: number, cam: THREE.Camera) => {
  for (const fl of flames) {
    const t = f / 30 + fl.seed * 1.7, w = 0.5 + 0.5 * Math.sin(t * 11.3) * Math.sin(t * 6.1 + fl.seed);
    const k = Math.floor((f / 3 + fl.seed) % 3);
    const mat = fl.mesh.material as THREE.MeshBasicMaterial;
    mat.map = flame(k);
    fl.mesh.position.copy(fl.base);
    fl.mesh.scale.set(1 + 0.08 * w, 0.9 + 0.22 * w, 1);
    fl.mesh.position.y += 0.08 * w * fl.s;
    fl.mesh.rotation.set(0, Math.atan2(cam.position.x - fl.base.x, cam.position.z - fl.base.z), 0);
    fl.halo.position.copy(fl.base); fl.halo.position.y -= 0.1 * fl.s;
    (fl.halo.material as THREE.SpriteMaterial).opacity = 0.75 + 0.25 * w;
  }
};
