// Cenários de brinquedo low-poly feitos com primitivas (sem modelo externo): cidade à noite com placa e ônibus,
// fachada da escola com relógio às 3:00, sala de aula com carteiras, luminárias, armários e janelas noturnas, folha da prova.
import React from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, std, StdOpt, NAVY, shape, ell, rrect, G, txt } from "./paint";
import { Char, STUDENTS } from "./chars";

type V3 = [number, number, number];
const rng = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const rbCache = new Map<string, THREE.BufferGeometry>();
const rbg = (w: number, h: number, d: number, r: number) => {
  const k = `${w}|${h}|${d}|${r}`; let g = rbCache.get(k);
  if (!g) { g = new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3)); rbCache.set(k, g); }
  return g;
};
export const RB: React.FC<{ s: V3; p?: V3; c: string; r?: number; rot?: V3; o?: StdOpt; sh?: boolean }> = ({ s, p, c, r = 0.04, rot, o, sh = true }) => (
  <mesh geometry={rbg(s[0], s[1], s[2], r)} material={std(c, o)} position={p} rotation={rot} castShadow={sh} receiveShadow />
);
export const Bx: React.FC<{ s: V3; p?: V3; c: string; rot?: V3; o?: StdOpt; m?: THREE.Material | THREE.Material[]; sh?: boolean }> = ({ s, p, c, rot, o, m, sh = true }) => (
  <mesh position={p} rotation={rot} material={m ?? std(c, o)} castShadow={sh} receiveShadow><boxGeometry args={s} /></mesh>
);
export const Cyl: React.FC<{ r: number; h: number; p?: V3; c: string; rot?: V3; o?: StdOpt; seg?: number; r2?: number }> = ({ r, h, p, c, rot, o, seg = 16, r2 }) => (
  <mesh position={p} rotation={rot} material={std(c, o)} castShadow receiveShadow><cylinderGeometry args={[r2 ?? r, r, h, seg]} /></mesh>
);
const Plane: React.FC<{ w: number; h: number; p?: V3; rot?: V3; m: THREE.Material }> = ({ w, h, p, rot, m }) => (
  <mesh position={p} rotation={rot} material={m} receiveShadow><planeGeometry args={[w, h]} /></mesh>
);

// ---------------- brilho falso (luz rebatida quente) ----------------
// Plano aditivo com degradê radial: poça de luz no chão sob poste/vitrine/luminária e halo da lâmpada. Custa quase nada
// e dá a luz colorida rebatida que o TOI tem (iluminação global) sem cálculo de luz.
const glowTex = () => canvasTex("glow", 1, 1, 128, (g) => {
  const gr = g.createRadialGradient(0, 0, 0, 0, 0, 0.5);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.35, "rgba(255,255,255,0.42)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(-0.5, -0.5, 1, 1);
});
const glowCache = new Map<string, THREE.Material>();
const glowMat = (c: string, o: number, sprite = false) => {
  const k = `${c}|${o}|${sprite}`; let m = glowCache.get(k);
  if (!m) {
    const opt = { map: glowTex(), color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false };
    m = sprite ? new THREE.SpriteMaterial(opt) : new THREE.MeshBasicMaterial(opt);
    glowCache.set(k, m);
  }
  return m;
};
/** poça de luz deitada (no chão/mesa) ou de pé (rot dado) */
export const Glow: React.FC<{ p: V3; s: number | [number, number]; c: string; o?: number; rot?: V3 }> = ({ p, s, c, o = 0.5, rot = [-Math.PI / 2, 0, 0] }) => {
  const [w, h] = typeof s === "number" ? [s, s] : s;
  return <mesh position={p} rotation={rot} material={glowMat(c, o)} renderOrder={2}><planeGeometry args={[w, h]} /></mesh>;
};
/** halo de lâmpada sempre virado para a câmera */
export const Halo: React.FC<{ p: V3; s: number; c: string; o?: number }> = ({ p, s, c, o = 0.8 }) => (
  <sprite position={p} scale={[s, s, s]} material={glowMat(c, o, true) as THREE.SpriteMaterial} renderOrder={3} />
);

// ---------------- céu ----------------
export const Sky: React.FC<{ top: string; mid: string; bottom: string }> = ({ top, mid, bottom }) => {
  const t = canvasTex(`sky-${top}${mid}${bottom}`, 1, 1, 256, (g) => {
    const gr = g.createLinearGradient(0, -0.5, 0, 0.5); gr.addColorStop(0, top); gr.addColorStop(0.45, mid); gr.addColorStop(0.55, bottom); gr.addColorStop(1, bottom);
    g.fillStyle = gr; g.fillRect(-0.5, -0.5, 1, 1);
  });
  const m = React.useMemo(() => { const mm = new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, depthWrite: false }); return mm; }, [t]);
  return <mesh material={m} renderOrder={-10}><sphereGeometry args={[300, 32, 16]} /></mesh>;
};

// ---------------- prédio com janelas acesas ----------------
const facade = (seed: number, w: number, h: number, wall: string, lit: boolean) => canvasTex(`fac-${seed}-${w}-${h}-${wall}-${lit}`, w, h, 40, (g) => {
  const r = rng(seed * 31 + 7);
  if (lit) { g.fillStyle = "#000"; g.fillRect(-w / 2, -h / 2, w, h); } else { g.fillStyle = wall; g.fillRect(-w / 2, -h / 2, w, h); g.fillStyle = "rgba(0,0,0,0.06)"; for (let y = -h / 2; y < h / 2; y += 1.6) g.fillRect(-w / 2, y + 1.45, w, 0.08); }
  const cols = Math.max(2, Math.floor(w / 1.25)), sx = w / cols;
  for (let fl = 0; fl < Math.floor((h - 1.2) / 1.6); fl++) for (let c = 0; c < cols; c++) {
    const x = -w / 2 + sx * (c + 0.5), y = h / 2 - 1.9 - fl * 1.6 - 0.5;
    const on = r() < 0.62, warm = r();
    if (fl === 0) { // térreo: vitrine larga
      if (c % 2 === 0) { g.fillStyle = lit ? (on ? "#ffcf7a" : "#000") : (on ? "#ffd98e" : "#2c3466"); g.fillRect(x - sx * 0.42, h / 2 - 1.85, sx * 0.84, 1.2); }
      continue;
    }
    if (lit) { g.fillStyle = on ? (warm < 0.7 ? "#ffcc70" : "#ffe7b0") : "#000"; g.fillRect(x - 0.3, y - 0.45, 0.6, 0.9); }
    else {
      g.fillStyle = "#6b7fb0"; g.fillRect(x - 0.48, y - 0.47, 0.16, 0.94); g.fillRect(x + 0.32, y - 0.47, 0.16, 0.94); // venezianas
      g.fillStyle = on ? (warm < 0.7 ? "#ffcc70" : "#ffe7b0") : "#2c3466"; g.fillRect(x - 0.3, y - 0.45, 0.6, 0.9);
      g.strokeStyle = "#f4efe4"; g.lineWidth = 0.06; g.strokeRect(x - 0.3, y - 0.45, 0.6, 0.9); g.beginPath(); g.moveTo(x, y - 0.45); g.lineTo(x, y + 0.45); g.stroke();
      g.fillStyle = "#3b3f5c"; g.fillRect(x - 0.36, y + 0.45, 0.72, 0.08);
    }
  }
});
export const Building: React.FC<{ p: V3; w: number; h: number; d: number; seed: number; wall?: string; roof?: string; face?: "nx" | "px" | "pz" }> = ({ p, w, h, d, seed, wall = "#e9dcc2", roof = "#3e4f8f", face = "nx" }) => {
  const fw = face === "pz" ? w : d;
  const mats = React.useMemo(() => {
    const plain = std(wall);
    const fm = new THREE.MeshStandardMaterial({ color: "#ffffff", map: facade(seed, fw, h, wall, false), emissive: "#ffffff", emissiveMap: facade(seed, fw, h, wall, true), emissiveIntensity: 2.4, roughness: 0.85 });
    const arr: THREE.Material[] = [plain, plain, plain, plain, plain, plain];
    arr[face === "px" ? 0 : face === "nx" ? 1 : 4] = fm;
    return arr;
  }, [seed, fw, h, wall, face]);
  return (
    <group position={p}>
      <Bx s={[w, h, d]} p={[0, h / 2, 0]} c={wall} m={mats} />
      <Bx s={[w + 0.3, 0.3, d + 0.3]} p={[0, h + 0.05, 0]} c="#f1ece2" />
      <mesh position={[0, h + 0.85, 0]} material={std(roof, { flat: true })} castShadow><cylinderGeometry args={[Math.min(w, d) * 0.5, Math.min(w, d) * 0.66, 1.5, 4, 1]} /></mesh>
      <Bx s={[0.5, 1.2, 0.5]} p={[w * 0.25, h + 1.2, d * 0.2]} c="#b9785a" />
      {face === "nx" ? <StreetFront w={w} h={h} d={d} seed={seed} /> : null}
    </group>
  );
};

// Fachada da rua (só a fileira da direita, face −x): sacadas com grade, toldos listrados e letreiros acesos no térreo,
// cornija entre andares e poça de luz quente da vitrine na calçada. As posições batem com as janelas pintadas em `facade`.
const AWN = ["#d8402c", "#2e8a86", "#e08a2b", "#3a63c9", "#8a5cd6"];
const SHOPS = ["PADARIA", "CAFÉ", "FARMÁCIA", "LIVROS", "MERCADO", "HOTEL", "BAR", "FLORES", "CINEMA"];
const awnTex = (c: string) => canvasTex(`awn-${c}`, 1, 1, 64, (g) => {
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#f6f1e4" : c; g.fillRect(-0.5 + i / 8, -0.5, 1 / 8 + 0.002, 1); }
});
const shopTex = (word: string, c: string) => canvasTex(`shop-${word}-${c}`, 2.4, 0.5, 220, (g) => {
  g.fillStyle = c; g.fillRect(-1.2, -0.25, 2.4, 0.5);
  g.fillStyle = "#fff6dc"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "800 0.34px Baloo"; g.fillText(word, 0, 0.03);
});
const StreetFront: React.FC<{ w: number; h: number; d: number; seed: number }> = ({ w, h, d, seed }) => {
  const r = rng(seed * 97 + 3);
  const cols = Math.max(2, Math.floor(d / 1.25)), sx = d / cols, floors = Math.floor((h - 1.2) / 1.6), fx = -w / 2;
  const out: React.ReactNode[] = [];
  for (let fl = 1; fl < floors; fl++) {
    out.push(<Bx key={`cor${fl}`} s={[0.16, 0.1, d + 0.1]} p={[fx - 0.06, 1.95 + fl * 1.6 - 0.62, 0]} c="#f1ece2" sh={false} />);
    for (let c = 0; c < cols; c++) {
      if (r() > 0.32) continue;
      const z = -d / 2 + sx * (c + 0.5), y = 1.9 + fl * 1.6;
      out.push(<group key={`b${fl}-${c}`} position={[fx - 0.2, y, z]}>
        <Bx s={[0.42, 0.07, 0.95]} c="#f1ece2" />
        <Bx s={[0.03, 0.34, 0.95]} p={[-0.2, 0.2, 0]} c="#2d3350" sh={false} />
        {[-1, 1].map((k) => <Bx key={k} s={[0.4, 0.34, 0.03]} p={[0, 0.2, k * 0.46]} c="#2d3350" sh={false} />)}
        {r() < 0.4 ? <mesh position={[-0.1, 0.17, 0.28]} material={std("#3f9a4f", { flat: true })}><icosahedronGeometry args={[0.13, 0]} /></mesh> : null}
      </group>);
    }
  }
  for (let c = 0; c < cols; c += 2) {
    const z = -d / 2 + sx * (c + 0.5), ac = AWN[(seed + c) % AWN.length], word = SHOPS[(seed * 3 + c) % SHOPS.length];
    out.push(<group key={`s${c}`} position={[fx, 0, z]}>
      <mesh position={[-0.42, 2.12, 0]} rotation={[0, 0, -0.42]} material={std("#ffffff", { map: awnTex(ac) })} castShadow><boxGeometry args={[0.95, 0.04, sx * 0.86]} /></mesh>
      <mesh position={[-0.06, 2.75, 0]} rotation={[0, -Math.PI / 2, 0]} material={std("#ffffff", { map: shopTex(word, ac), emap: shopTex(word, ac), e: "#ffffff", ei: 1.1 })}><planeGeometry args={[Math.min(2.4, sx * 0.9), 0.46]} /></mesh>
      <Glow p={[-1.2, 0.17, 0]} s={[2.2, sx * 1.1]} c="#ffb35c" o={0.45} />
    </group>);
  }
  return <>{out}</>;
};

// ---------------- placa PROIBIDO DORMIR ----------------
const signTex = () => canvasTex("sign", 1.2, 1.6, 900, (g) => {
  g.fillStyle = "#1d3fa8"; g.fillRect(-0.6, -0.8, 1.2, 1.6);
  const gr = g.createLinearGradient(0, -0.8, 0, 0.8); gr.addColorStop(0, "#3d67d8"); gr.addColorStop(1, "#2449b4");
  shape(g, () => rrect(g, -0.56, -0.76, 1.12, 1.52, 0.08), gr, 0.035, "#ffffff");
  // cama com alguém dormindo
  g.save(); g.translate(0, -0.26);
  shape(g, () => ell(g, 0, 0, 0.36, 0.36), "#ffffff", 0);
  g.fillStyle = "#1f2440"; g.beginPath(); rrect(g, -0.24, 0.02, 0.48, 0.09, 0.03); g.fill(); g.beginPath(); rrect(g, -0.26, -0.06, 0.05, 0.2, 0.02); g.fill();
  g.beginPath(); ell(g, -0.13, -0.04, 0.065, 0.06); g.fill(); g.beginPath(); rrect(g, -0.07, -0.07, 0.28, 0.09, 0.045); g.fill();
  g.strokeStyle = "#e23b3b"; g.lineWidth = 0.075; g.beginPath(); ell(g, 0, 0, 0.32, 0.32); g.stroke();
  g.beginPath(); g.moveTo(-0.225, -0.225); g.lineTo(0.225, 0.225); g.stroke();
  g.restore();
  g.fillStyle = "#ffffff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "800 0.25px Baloo";
  g.fillText("PROIBIDO", 0, 0.3); g.fillText("DORMIR", 0, 0.56);
});
export const Sign: React.FC<{ p: V3; ry?: number }> = ({ p, ry = 0 }) => {
  const front = React.useMemo(() => new THREE.MeshStandardMaterial({ map: signTex(), emissive: "#ffffff", emissiveMap: signTex(), emissiveIntensity: 0.55, roughness: 0.4 }), []);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <Cyl r={0.045} h={2.6} p={[0, 1.3, -0.06]} c="#8c93a8" />
      <RB s={[1.28, 1.68, 0.07]} p={[0, 1.95, 0]} c="#1a2f80" r={0.03} />
      <Plane w={1.2} h={1.6} p={[0, 1.95, 0.037]} m={front} />
    </group>
  );
};

// ---------------- ônibus ----------------
export const Bus: React.FC<{ p: V3; ry?: number }> = ({ p, ry = 0 }) => (
  <group position={p} rotation={[0, ry, 0]}>
    <RB s={[2.5, 2.7, 10]} p={[0, 1.6, 0]} c="#f2efe7" r={0.25} />
    <RB s={[2.54, 0.6, 10.04]} p={[0, 0.75, 0]} c="#d8402c" r={0.2} />
    {[-1, 1].map((s) => <Bx key={s} s={[0.02, 0.9, 8.6]} p={[s * 1.27, 2.1, -0.3]} c="#2a2c4a" o={{ e: "#ffc978", ei: 1.4 }} sh={false} />)}
    <Bx s={[2.2, 1.2, 0.02]} p={[0, 2.05, 5.01]} c="#1f2650" o={{ e: "#3a4a8a", ei: 0.5 }} sh={false} />
    <Bx s={[1.6, 0.28, 0.03]} p={[0, 2.82, 5.0]} c="#222" o={{ e: "#ffb347", ei: 2.5 }} sh={false} />
    {[-0.85, 0.85].map((x) => <Cyl key={x} r={0.16} h={0.06} p={[x, 0.95, 5.03]} rot={[Math.PI / 2, 0, 0]} c="#fff6d8" o={{ e: "#fff1c4", ei: 6 }} />)}
    {[[-1.1, 3.4], [1.1, 3.4], [-1.1, -3.4], [1.1, -3.4]].map(([x, z], i) => <Cyl key={i} r={0.48} h={0.36} p={[x, 0.48, z]} rot={[0, 0, Math.PI / 2]} c="#22223a" />)}
  </group>
);

export const Tree: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={s}>
    <Cyl r={0.12} h={1.8} p={[0, 0.9, 0]} c="#6b4a33" seg={6} />
    <mesh position={[0, 2.3, 0]} material={std("#3f9a4f", { flat: true })} castShadow><icosahedronGeometry args={[1.0, 0]} /></mesh>
    <mesh position={[0.4, 2.9, 0.2]} material={std("#4fb05c", { flat: true })} castShadow><icosahedronGeometry args={[0.65, 0]} /></mesh>
  </group>
);
const Lamp: React.FC<{ p: V3; light?: boolean }> = ({ p, light }) => (
  <group position={p}>
    <Cyl r={0.06} h={3.6} p={[0, 1.8, 0]} c="#2d3350" seg={8} />
    <mesh position={[0, 3.7, 0]} material={std("#fff3c4", { e: "#ffd98a", ei: 5 })}><sphereGeometry args={[0.2, 12, 8]} /></mesh>
    <Halo p={[0, 3.7, 0]} s={1.6} c="#ffc070" o={0.55} />
    <Glow p={[0, 0.03, 0]} s={6} c="#ffb860" o={0.5} />
    {light ? <pointLight position={[0, 3.4, 0]} color="#ffcf80" intensity={9} distance={9} decay={1.6} /> : null}
  </group>
);
export const Car: React.FC<{ p: V3; c: string; ry?: number; lights?: boolean }> = ({ p, c, ry = 0, lights }) => (
  <group position={p} rotation={[0, ry, 0]}>
    <RB s={[1.8, 0.9, 3.8]} p={[0, 0.65, 0]} c={c} r={0.3} />
    <RB s={[1.6, 0.7, 2.0]} p={[0, 1.35, -0.2]} c="#2a3060" r={0.25} o={{ e: "#3a4a8a", ei: 0.3 }} />
    {[[-0.85, 1.3], [0.85, 1.3], [-0.85, -1.3], [0.85, -1.3]].map(([x, z], i) => <Cyl key={i} r={0.34} h={0.24} p={[x, 0.34, z]} rot={[0, 0, Math.PI / 2]} c="#22223a" />)}
    {lights ? <>
      {[-0.6, 0.6].map((x) => <Halo key={x} p={[x, 0.7, 1.95]} s={1.1} c="#fff0c0" o={0.85} />)}
      {[-0.65, 0.65].map((x) => <Halo key={`t${x}`} p={[x, 0.75, -1.95]} s={0.7} c="#ff4030" o={0.8} />)}
      <Glow p={[0, 0.04, 4.2]} s={[2.6, 5]} c="#fff0c8" o={0.35} />
    </> : null}
  </group>
);

// Cidade vista do alto (mergulho do S01): ~1.200 quarteirões instanciados com janelas acesas, pontos de luz nas ruas e estádio.
const blockFacade = (h: number) => canvasTex(`blk-${h}`, 5, h, 24, (g) => {
  g.fillStyle = "#4a4f8a"; g.fillRect(-2.5, -h / 2, 5, h);
  const r = rng(h * 13 + 1);
  for (let y = -h / 2 + 0.9; y < h / 2 - 0.8; y += 1.5) for (let x = -2.1; x < 2.2; x += 1.05) {
    const on = r(); g.fillStyle = on < 0.55 ? (on < 0.4 ? "#ffcf78" : "#ffe9b8") : "#262a5e"; g.fillRect(x, y, 0.5, 0.75);
  }
});
const blockEmit = (h: number) => canvasTex(`blkE-${h}`, 5, h, 24, (g) => {
  g.fillStyle = "#000"; g.fillRect(-2.5, -h / 2, 5, h);
  const r = rng(h * 13 + 1);
  for (let y = -h / 2 + 0.9; y < h / 2 - 0.8; y += 1.5) for (let x = -2.1; x < 2.2; x += 1.05) {
    const on = r(); g.fillStyle = on < 0.55 ? (on < 0.4 ? "#ffcf78" : "#ffe9b8") : "#000"; g.fillRect(x, y, 0.5, 0.75);
  }
});
export const AerialCity: React.FC = () => {
  const objs = React.useMemo(() => {
    const r = rng(77);
    const H = [6, 9, 13, 19];
    const pos: [number, number, number][][] = H.map(() => []);
    const dots: [number, number][] = [];
    const skip = (x: number, z: number) => (x > -68 && x < 15) || (Math.abs(x - 62) < 24 && Math.abs(z + 46) < 20);
    for (let x = -230; x <= 230; x += 8) for (let z = -420; z <= 130; z += 8) {
      const jx = x + (r() - 0.5) * 1.2, jz = z + (r() - 0.5) * 1.2;
      if (!skip(jx, jz)) { const k = r() < 0.12 ? 3 : r() < 0.3 ? 2 : r() < 0.6 ? 1 : 0; pos[k].push([jx, jz, 0.85 + r() * 0.3]); }
      if (!skip(x + 4, z) && r() < 0.7) dots.push([x + 4, z + (r() - 0.5) * 6]);
      if (!skip(x, z + 4) && r() < 0.5) dots.push([x + (r() - 0.5) * 6, z + 4]);
    }
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), v = new THREE.Vector3();
    const meshes = H.map((h, k) => {
      const geo = new THREE.BoxGeometry(5, h, 5); geo.translate(0, h / 2, 0);
      const side = new THREE.MeshStandardMaterial({ map: blockFacade(h), emissive: "#ffffff", emissiveMap: blockEmit(h), emissiveIntensity: 2.2, roughness: 0.9 });
      const roof = std(["#3e4f8f", "#56609e", "#7a5a7e"][k % 3]);
      const im = new THREE.InstancedMesh(geo, [side, side, roof, roof, side, side], pos[k].length);
      pos[k].forEach(([x, z, s], i) => { m.compose(v.set(x, 0, z), q.setFromEuler(new THREE.Euler(0, (i % 4) * 0.02, 0)), sc.set(s, 0.8 + (i % 5) * 0.12, s)); im.setMatrixAt(i, m); });
      im.instanceMatrix.needsUpdate = true; return im;
    });
    const dg = new THREE.SphereGeometry(0.35, 6, 4);
    const dm = new THREE.InstancedMesh(dg, new THREE.MeshBasicMaterial({ color: new THREE.Color("#ffc070").multiplyScalar(4) }), dots.length);
    dots.forEach(([x, z], i) => { m.compose(v.set(x, 0.5, z), q.identity(), sc.set(1, 1, 1)); dm.setMatrixAt(i, m); });
    dm.instanceMatrix.needsUpdate = true;
    return [...meshes, dm];
  }, []);
  return (
    <group>
      {objs.map((o, i) => <primitive key={i} object={o} />)}
      <group position={[62, 0, -46]}>
        <mesh position={[0, 3, 0]} material={std("#c8cde8", { side: THREE.DoubleSide })}><cylinderGeometry args={[19, 21, 6, 40, 1, true]} /></mesh>
        <mesh position={[0, 0.3, 0]} rotation={[-Math.PI / 2, 0, 0]} material={std("#3fbf55", { e: "#3fd35a", ei: 0.9 })}><planeGeometry args={[26, 16]} /></mesh>
        <mesh position={[0, 6, 0]} rotation={[Math.PI / 2, 0, 0]} material={std("#ffffff", { e: "#e8f0ff", ei: 3.5 })}><torusGeometry args={[19, 0.45, 6, 48]} /></mesh>
        <Glow p={[0, 6.5, 0]} s={44} c="#c8ffd0" o={0.25} />
      </group>
    </group>
  );
};

// ---------------- cidade à noite (S01/S02) ----------------
export const City: React.FC<{ cam?: V3; t?: number; bus?: number }> = ({ cam = [0, 2, 10], t = 0, bus = -8.5 }) => {
  const r = rng(11);
  const right: React.ReactNode[] = [];
  let z = 40;
  for (let i = 0; i < 15; i++) {
    const d = 6.5 + r() * 2.5, h = 8 + r() * 4;
    right.push(<Building key={i} p={[10.6, 0, z - d / 2]} w={6} h={h} d={d} seed={i + 1} wall={["#eadcc0", "#f0e4cc", "#e2cfb0", "#efe2d0"][i % 4]} />);
    z -= d + 0.4;
  }
  const skyline: React.ReactNode[] = [];
  for (let i = 0; i < 26; i++) {
    const h = 6 + r() * 22, x = -34 - r() * 40, zz = 10 - i * 5.5 - r() * 3;
    skyline.push(<Building key={`k${i}`} p={[x, -1, zz]} w={5} h={h} d={4.5} seed={50 + i} wall={["#7d6fa8", "#8f8fc0", "#6b78b0"][i % 3]} roof="#2d3570" face="px" />);
  }
  const parked: [number, number, string][] = [[6.3, 30, "#4a7fe0"], [6.3, 22, "#f2c23a"], [6.3, -14, "#e05a4a"], [6.3, -21, "#4a7fe0"], [6.3, -30, "#f2c23a"], [6.3, -41, "#2fb5a8"], [6.3, -52, "#e05a4a"]];
  const walkers: [number, number, number][] = [[8.6, -2, 0], [9.0, -6.5, 3], [8.4, -12, 5], [8.8, -18, 2], [8.5, -27, 6], [-1.2, -14, 1]];
  return (
    <group>
      <Sky top="#0f1440" mid="#28307a" bottom="#3c3f8c" />
      <mesh position={[40, 40, -160]} material={std("#fff3c8", { e: "#fff1c8", ei: 3.2, fog: false })}><sphereGeometry args={[6, 24, 16]} /></mesh>
      <Halo p={[40, 40, -158]} s={40} c="#c8d0ff" o={0.35} />
      <Bx s={[1400, 0.1, 1400]} p={[0, -0.05, -150]} c="#343a5e" />
      <Bx s={[7.2, 0.02, 240]} p={[3.6, 0.0, -80]} c="#3b4066" sh={false} />
      {Array.from({ length: 40 }, (_, i) => <Bx key={i} s={[0.14, 0.03, 1.6]} p={[3.6, 0.02, 38 - i * 4]} c="#e8e8f0" sh={false} />)}
      <Bx s={[3.0, 0.16, 240]} p={[8.7, 0.08, -80]} c="#8c8aa8" />
      <Bx s={[3.4, 0.16, 240]} p={[-1.7, 0.08, -80]} c="#8c8aa8" />
      <Bx s={[0.4, 0.7, 240]} p={[-3.4, 0.35, -80]} c="#a8a4c0" />
      <Bx s={[64, 0.1, 340]} p={[-36, -0.9, -80]} c="#1c2156" o={{ rough: 0.25 }} />
      {right}
      {skyline}
      <AerialCity />
      <mesh position={[-70, 6, -95]} rotation={[Math.PI / 2.3, 0, 0]} material={std("#ffffff", { e: "#bfe0ff", ei: 4, fog: false })}><torusGeometry args={[9, 1.1, 8, 40]} /></mesh>
      <group position={[-4, 0, -78]}>
        <Building p={[0, 0, 0]} w={22} h={11} d={7} seed={99} face="pz" />
        <Bx s={[4.4, 19, 4.4]} p={[0, 9.5, 0.5]} c="#efe4cc" />
        <mesh position={[0, 21, 0.5]} material={std("#3e4f8f", { flat: true })}><coneGeometry args={[3.3, 4, 4]} /></mesh>
        <mesh position={[0, 16, 2.75]} material={std("#fff7e0", { e: "#ffe9b0", ei: 2.2 })}><circleGeometry args={[1.4, 24]} /></mesh>
      </group>
      {[26, 14, 2, -10, -22, -34, -46, -58].map((zz, i) => <Tree key={i} p={[8.3, 0.1, zz]} s={0.9 + (i % 2) * 0.2} />)}
      {[20, 8, -26, -38].map((zz, i) => <Tree key={`l${i}`} p={[-2.6, 0.1, zz]} s={0.8 + (i % 2) * 0.2} />)}
      {[32, 20, 8, -4, -16, -28, -40, -52].map((zz, i) => <Lamp key={i} p={[7.6, 0.1, zz]} light={i >= 2 && i < 5} />)}
      {[14, -3, -20, -37].map((zz, i) => <Lamp key={`m${i}`} p={[-0.6, 0.1, zz]} light={i === 1} />)}
      {parked.map(([x, zz, c], i) => <Car key={i} p={[x, 0, zz]} c={c} />)}
      <Car p={[5.2, 0, -60 + ((t * 9) % 40)]} c="#e8e8f0" lights />
      <Car p={[2.0, 0, -18 - t * 11]} c="#d8402c" ry={Math.PI} lights />
      {walkers.map(([x, zz, k], i) => (
        <Char key={i} look={STUDENTS[k % STUDENTS.length]} pose={{ arms: "down", look: i % 2 ? 0.4 : -0.4, lids: 0.3 }} pos={[x, 1.42 + Math.abs(Math.sin(t * 7 + i)) * 0.03, zz - t * (i % 2 ? 1.1 : -0.9)]}
          k={0.38} cam={cam} standing facing={1} view="front" q={140} />
      ))}
      <Bus p={[2.1, 0, bus]} />
      <Glow p={[2.1, 0.05, bus + 8]} s={[3.2, 7]} c="#fff0c8" o={0.4} />
      <Sign p={[-1.05, 0.08, 5.3]} ry={0.42} />
    </group>
  );
};

// ---------------- relógio às 3:00 ----------------
export const clockTex = (q = 900, h = 3, m = 0) => canvasTex(`clock-${h}-${m}`, 2, 2, q, (g) => {
  g.fillStyle = "#fbf6e6"; g.beginPath(); ell(g, 0, 0, 1, 1); g.fill();
  g.strokeStyle = "#d7a63a"; g.lineWidth = 0.035; g.beginPath(); ell(g, 0, 0, 0.9, 0.9); g.stroke();
  g.fillStyle = "#2b2060"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "800 0.24px Baloo";
  for (let i = 1; i <= 12; i++) { const a = (i / 12) * Math.PI * 2 - Math.PI / 2; g.fillText(String(i), Math.cos(a) * 0.72, Math.sin(a) * 0.72 + 0.02); }
  for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2; if (i % 5 === 0) continue; g.fillRect(Math.cos(a) * 0.86 - 0.007, Math.sin(a) * 0.86 - 0.007, 0.014, 0.014); }
  g.strokeStyle = "#241a52"; g.lineCap = "round";
  const am = (m / 60) * Math.PI * 2 - Math.PI / 2, ah = ((h % 12 + m / 60) / 12) * Math.PI * 2 - Math.PI / 2;
  g.lineWidth = 0.075; g.beginPath(); g.moveTo(-Math.cos(am) * 0.05, -Math.sin(am) * 0.05); g.lineTo(Math.cos(am) * 0.62, Math.sin(am) * 0.62); g.stroke(); // minutos
  g.lineWidth = 0.1; g.beginPath(); g.moveTo(-Math.cos(ah) * 0.05, -Math.sin(ah) * 0.05); g.lineTo(Math.cos(ah) * 0.45, Math.sin(ah) * 0.45); g.stroke(); // horas
  g.fillStyle = "#d7a63a"; g.beginPath(); ell(g, 0, 0, 0.06, 0.06); g.fill();
});
const bricks = (w: number, h: number) => canvasTex(`bricks-${w}-${h}`, w, h, 60, (g) => {
  g.fillStyle = "#d9c29c"; g.fillRect(-w / 2, -h / 2, w, h);
  g.strokeStyle = "rgba(120,90,60,0.22)"; g.lineWidth = 0.025;
  for (let y = -h / 2, row = 0; y < h / 2; y += 0.22, row++) {
    g.beginPath(); g.moveTo(-w / 2, y); g.lineTo(w / 2, y); g.stroke();
    for (let x = -w / 2 + (row % 2) * 0.25; x < w / 2; x += 0.5) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 0.22); g.stroke(); }
  }
});
const textTex = (txt: string, w: number, h: number, color: string, size: number) => canvasTex(`txt-${txt}-${color}`, w, h, 500, (g) => {
  g.fillStyle = color; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `800 ${size}px Baloo`; g.fillText(txt, 0, h * 0.06);
});
// emblema sem letra (livro aberto com estrela): o canal novo é dublado, então nenhuma palavra no cenário
const emblemTex = () => canvasTex("emblem", 3, 0.8, 500, (g) => {
  const ink = "#4a2fa0";
  shape(g, () => { g.moveTo(-0.02, -0.18); g.quadraticCurveTo(-0.3, -0.3, -0.55, -0.2); g.lineTo(-0.55, 0.28); g.quadraticCurveTo(-0.3, 0.18, -0.02, 0.3); g.closePath(); }, "#ffffff", 0.04, ink);
  shape(g, () => { g.moveTo(0.02, -0.18); g.quadraticCurveTo(0.3, -0.3, 0.55, -0.2); g.lineTo(0.55, 0.28); g.quadraticCurveTo(0.3, 0.18, 0.02, 0.3); g.closePath(); }, "#ffffff", 0.04, ink);
  g.fillStyle = "#f2b632"; g.beginPath(); for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 0.07 : 0.17; g.lineTo(Math.cos(a) * r, Math.sin(a) * r - 0.36); } g.closePath(); g.fill();
  g.strokeStyle = ink; g.lineWidth = 0.03; g.stroke();
  for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { g.fillStyle = "#c9c0ec"; g.fillRect(sx > 0 ? 0.12 : -0.45, -0.1 + i * 0.1, 0.33, 0.025); }
});
export const School: React.FC<{ day?: boolean }> = ({ day = false }) => {
  const wall = React.useMemo(() => new THREE.MeshStandardMaterial({ map: bricks(4.4, 10), roughness: 0.9 }), []);
  const face = React.useMemo(() => new THREE.MeshStandardMaterial(day ? { map: clockTex(900, 8, 0), roughness: 0.5 } : { map: clockTex(), roughness: 0.5, emissive: "#fff3d0", emissiveMap: clockTex(), emissiveIntensity: 0.12 }), [day]);
  const word = React.useMemo(() => new THREE.MeshStandardMaterial({ map: day ? emblemTex() : textTex("ESCOLA", 3, 0.8, "#4a2fa0", 0.62), transparent: true, alphaTest: 0.05, roughness: 0.6 }), [day]);
  return (
    <group>
      {day ? <Sky top="#4f9ee8" mid="#9fd0fb" bottom="#d8efff" /> : <Sky top="#10164a" mid="#262d78" bottom="#3a3d8a" />}
      <Bx s={[400, 0.1, 400]} p={[0, -0.05, 0]} c={day ? "#86bf6a" : "#3a3f63"} />
      {day ? <>
        <Bx s={[60, 0.04, 3.2]} p={[0, 0.02, 2.6]} c="#ddd5c6" />
        <Bx s={[60, 0.04, 5]} p={[0, 0.025, 6.8]} c="#5d6273" />
        {[-14, -10, -6, -2, 2, 6, 10, 14].map((x) => <Bx key={x} s={[1.4, 0.05, 0.18]} p={[x, 0.05, 6.8]} c="#f4efe2" sh={false} />)}
        {[-4.6, 4.6, -7.4, 7.4].map((x, i) => <Tree key={x} p={[x, 0, 1.6 + (i % 2) * 0.4]} s={1.15 - (i > 1 ? 0.1 : 0)} />)}
      </> : null}
      <Bx s={[4.4, 10, 1]} p={[0, 5, -0.5]} c="#d9c29c" m={[wall, wall, wall, wall, wall, wall]} />
      {[-1, 1].map((s) => <Bx key={s} s={[0.55, 10.2, 0.75]} p={[s * 2.45, 5.1, -0.3]} c="#f3eee6" />)}
      <Bx s={[5.8, 0.4, 1.4]} p={[0, 7.4, -0.3]} c="#f3eee6" />
      <Bx s={[5.4, 0.25, 1.2]} p={[0, 1.35, -0.3]} c="#f3eee6" />
      <mesh position={[0, 8.6, -0.4]} material={std("#f3eee6", { flat: true })} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[3.9, 2.2, 4]} /></mesh>
      <Cyl r={1.32} h={0.14} p={[0, 4.15, 0.06]} rot={[Math.PI / 2, 0, 0]} c="#f6f2ea" seg={48} />
      <mesh position={[0, 4.15, 0.13]} material={std("#d9a63a", { rough: 0.35 })}><torusGeometry args={[1.05, 0.075, 12, 48]} /></mesh>
      <mesh position={[0, 4.15, 0.135]} material={face}><circleGeometry args={[1.0, 48]} /></mesh>
      <Plane w={3} h={0.8} p={[0, 2.25, 0.02]} m={word} />
      {/* ala lateral e casario ao fundo */}
      <Building p={[8.6, 0, -2.5]} w={9} h={7} d={5} seed={21} face="pz" />
      <Building p={[-9, 0, -8]} w={8} h={13} d={6} seed={22} face="pz" wall="#8b7fc0" roof="#2d3570" />
      <Building p={[-15, 0, -14]} w={7} h={18} d={6} seed={23} face="pz" wall="#7d74b5" roof="#2d3570" />
      <Bx s={[0.25, 14, 0.25]} p={[-6.2, 7, -20]} c="#e0a040" />
      <Bx s={[7, 0.25, 0.25]} p={[-4, 13.8, -20]} c="#e0a040" />
    </group>
  );
};

// ---------------- sala de aula ----------------
const chalk = () => canvasTex("chalk", 4.2, 1.5, 300, (g) => {
  g.fillStyle = "#2b5a48"; g.fillRect(-2.1, -0.75, 4.2, 1.5);
  g.strokeStyle = "rgba(240,245,235,0.85)"; g.lineWidth = 0.025; g.fillStyle = "rgba(240,245,235,0.85)";
  g.beginPath(); ell(g, -1.3, 0.05, 0.42, 0.42); g.stroke();
  g.beginPath(); g.moveTo(-1.72, 0.05); g.lineTo(-1.0, -0.28); g.lineTo(-0.95, 0.32); g.closePath(); g.stroke();
  txt(g, "x² − 3x = 30", -0.4, -0.35, 0.2); txt(g, "Δ = b² − 4ac", -0.4, -0.05, 0.2); txt(g, "x = ?", -0.4, 0.25, 0.2);
});
const lockerTex = () => canvasTex("locker", 0.45, 1.8, 300, (g) => {
  g.fillStyle = "#ffffff"; g.fillRect(-0.225, -0.9, 0.45, 1.8);
  g.strokeStyle = "rgba(20,20,60,0.35)"; g.lineWidth = 0.02; g.strokeRect(-0.2, -0.87, 0.4, 1.74);
  g.fillStyle = "rgba(20,20,60,0.35)"; for (let i = 0; i < 4; i++) g.fillRect(-0.1, -0.75 + i * 0.06, 0.2, 0.025);
  g.fillRect(0.12, -0.1, 0.03, 0.16);
});
const paperTex = (q = 1600) => canvasTex("paper", 0.42, 0.56, q, (g) => {
  g.fillStyle = "#fbf9f3"; g.fillRect(-0.21, -0.28, 0.42, 0.56);
  g.fillStyle = "#2b2560"; txt(g, "x² − 3x = ?", -0.18, -0.235, 0.026);
  g.strokeStyle = "#2b2560"; g.lineWidth = 0.003; g.strokeRect(0.11, -0.262, 0.075, 0.05); txt(g, "/10", 0.172, -0.226, 0.014, { align: "right" });
  g.fillStyle = "#b9b6cc"; g.fillRect(-0.18, -0.2, 0.2, 0.003); g.fillStyle = "#2b2560";
  for (let i = 0; i < 4; i++) {
    const y = -0.16 + i * 0.075; txt(g, `${i + 1}.`, -0.18, y, 0.016);
    g.fillStyle = "#b9b6cc"; for (let j = 0; j < 3; j++) g.fillRect(-0.15, y + 0.012 + j * 0.016, 0.3 - j * 0.07, 0.003); g.fillStyle = "#2b2560";
  }
  // traço de caneta azul descendo até o meio
  g.strokeStyle = "#2f5fd0"; g.lineWidth = 0.005; g.beginPath(); g.moveTo(-0.01, -0.17); g.bezierCurveTo(0.05, -0.04, 0.0, 0.08, 0.055, 0.205); g.stroke();
  g.fillStyle = "#3a3566"; txt(g, "1/2", 0.125, 0.237, 0.018, { align: "right" });
  g.beginPath(); g.moveTo(0.133, 0.222); g.lineTo(0.152, 0.2305); g.lineTo(0.133, 0.239); g.closePath(); g.fill();
  // canto dobrado
  g.fillStyle = "#d9d5c8"; g.beginPath(); g.moveTo(0.21, 0.2); g.lineTo(0.21, 0.28); g.lineTo(0.13, 0.28); g.closePath(); g.fill();
  const gr = g.createLinearGradient(0.17, 0.24, 0.2, 0.27); gr.addColorStop(0, "#ffffff"); gr.addColorStop(1, "#e6e2d6");
  g.fillStyle = gr; g.beginPath(); g.moveTo(0.21, 0.2); g.quadraticCurveTo(0.165, 0.215, 0.13, 0.28); g.quadraticCurveTo(0.18, 0.245, 0.21, 0.2); g.fill();
  g.strokeStyle = "rgba(60,50,90,0.35)"; g.lineWidth = 0.0015; g.stroke();
});
const posterTex = () => canvasTex("poster", 1.4, 1.0, 200, (g) => {
  g.fillStyle = "#f6f1e4"; g.fillRect(-0.7, -0.5, 1.4, 1.0); const cs = ["#e0473d", "#f2c23a", "#3d7be0", "#2fb5a8", "#8a5cd6"];
  for (let y = 0; y < 6; y++) for (let x = 0; x < 10; x++) if (!(y < 2 && x > 1 && x < 8)) { g.fillStyle = cs[(x + y * 3) % 5]; g.fillRect(-0.64 + x * 0.128, -0.42 + y * 0.14, 0.11, 0.12); }
});

export const DESK_COLS = [-2.7, -0.95, 0.8, 2.55, 4.3];
export const DESK_ROWS = [-4.3, -2.55, -0.8, 0.95, 2.7];
export const HERO_DESK: V3 = [0.8, 0.72, -0.8];

const paper2Tex = (q = 1600) => canvasTex("paper2", 0.42, 0.56, q, (g) => {
  g.fillStyle = "#fbf9f3"; g.fillRect(-0.21, -0.28, 0.42, 0.56);
  g.fillStyle = "#2b2560";
  for (let i = 0; i < 5; i++) {
    const y = -0.23 + i * 0.09; txt(g, `${i + 5}.`, -0.18, y, 0.016);
    g.fillStyle = "#b9b6cc"; for (let j = 0; j < 4; j++) g.fillRect(-0.15, y + 0.012 + j * 0.016, 0.31 - j * 0.06, 0.003); g.fillStyle = "#2b2560";
  }
  txt(g, "2/2", 0.18, 0.25, 0.014, { align: "right" });
});
// Folha da prova que vira: cada linha do papel é uma curva cujo ângulo cresce da dobradiça (borda esquerda) até a ponta;
// o canto de baixo puxa na frente (é por ele que a mão pega). s = 0 deitada, s = 1 virada por cima da dobradiça.
export const PAGE_W = 0.42, PAGE_H = 0.56;
export const pageRow = (s: number, b: number, n: number): [number, number][] => {
  const pts: [number, number][] = [[0, 0]];
  let X = 0, Z = 0;
  for (let i = 1; i <= n; i++) {
    const u = (i - 0.5) / n, lead = u * (0.72 + 0.28 * b);
    const k = Math.min(1, Math.max(0, s * 1.6 - (1 - lead) * 0.6)), a = Math.PI * k * k * (3 - 2 * k);
    X += (PAGE_W / n) * Math.cos(a); Z += (PAGE_W / n) * Math.sin(a); pts.push([X, Z]);
  }
  return pts;
};
/** canto de baixo à direita da folha, no espaço da folha (x, y, z normal) */
export const pageCorner = (s: number): V3 => { const r = pageRow(s, 1, 28); const [X, Z] = r[r.length - 1]; return [-PAGE_W / 2 + X, -PAGE_H / 2, Z + 0.0015]; };
const PageSheet: React.FC<{ s: number; q: number }> = ({ s, q }) => {
  const NX = 28, NY = 6;
  const geo = React.useMemo(() => new THREE.PlaneGeometry(PAGE_W, PAGE_H, NX, NY), []);
  const front = React.useMemo(() => new THREE.MeshStandardMaterial({ map: paperTex(q), roughness: 0.9, side: THREE.FrontSide }), [q]);
  const back = React.useMemo(() => new THREE.MeshStandardMaterial({ color: "#ebe7dc", roughness: 0.9, side: THREE.BackSide }), []);
  const under = React.useMemo(() => new THREE.MeshStandardMaterial({ map: paper2Tex(q), roughness: 0.9 }), [q]);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let j = 0; j <= NY; j++) {
    const y = PAGE_H / 2 - (j / NY) * PAGE_H, row = pageRow(s, j / NY, NX);
    for (let i = 0; i <= NX; i++) { const [X, Z] = row[i]; pos.setXYZ(j * (NX + 1) + i, -PAGE_W / 2 + X, y, Z + 0.0015); }
  }
  pos.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere();
  return (
    <group>
      <mesh material={under} receiveShadow><planeGeometry args={[PAGE_W, PAGE_H]} /></mesh>
      <mesh geometry={geo} material={front} castShadow receiveShadow />
      <mesh geometry={geo} material={back} />
    </group>
  );
};
export const HERO_PAPER = { p: [0.8, 0.7595, -0.82] as V3, rot: [-Math.PI / 2, 0, 0.04] as V3 };

const Desk: React.FC<{ x: number; z: number; lamp: boolean; light: boolean; hero?: boolean; page?: number; i?: number }> = ({ x, z, lamp, light, hero, page = 0, i = 0 }) => {
  const paper = React.useMemo(() => new THREE.MeshStandardMaterial({ map: paperTex(hero ? 1600 : 300), roughness: 0.9 }), [hero]);
  return (
    <group position={[x, 0, z]}>
      <RB s={[1.1, 0.06, 0.66]} p={[0, 0.72, 0]} c="#e7a85a" r={0.02} />
      {[[-0.48, -0.26], [0.48, -0.26], [-0.48, 0.26], [0.48, 0.26]].map(([a, b], i) => <Bx key={i} s={[0.05, 0.7, 0.05]} p={[a, 0.35, b]} c="#3a63c9" />)}
      <RB s={[0.46, 0.05, 0.42]} p={[0, 0.45, 0.62]} c="#3a63c9" r={0.02} />
      <RB s={[0.46, 0.4, 0.04]} p={[0, 0.75, 0.84]} c="#3a63c9" r={0.02} />
      {[[-0.2, 0.45], [0.2, 0.45], [-0.2, 0.8], [0.2, 0.8]].map(([a, b], i) => <Bx key={i} s={[0.035, 0.45, 0.035]} p={[a, 0.22, b]} c="#2b4aa0" />)}
      {hero ? <RB s={[0.5, 0.012, 0.64]} p={[0, 0.752, -0.02]} c="#b8783c" r={0.005} rot={[0, -0.04, 0]} /> : null}
      {hero ? <group position={[0, 0.7595, -0.02]} rotation={[-Math.PI / 2, 0, 0.04]}><PageSheet s={page} q={1600} /></group>
        : <Plane w={0.42} h={0.56} p={[0.08, 0.7515, 0.02]} rot={[-Math.PI / 2, 0, -0.15]} m={paper} />}
      {/* objetos na mesa: estojo, garrafa, livro (variam por carteira) */}
      {hero || i % 3 !== 1 ? <RB s={[0.3, 0.07, 0.1]} p={hero ? [0.36, 0.785, -0.18] : [0.36, 0.785, 0.2]} rot={[0, hero ? 0.3 : -0.2, 0]} c={["#2f5fd0", "#e0473d", "#2fb5a8", "#8a5cd6"][i % 4]} r={0.035} /> : null}
      {hero ? <RB s={[0.06, 0.03, 0.04]} p={[0.18, 0.765, -0.24]} c="#e86a5a" r={0.01} /> : null}
      {!hero && i % 2 === 0 ? <Cyl r={0.04} h={0.24} p={[0.42, 0.87, -0.12]} c={["#3fae6a", "#2fb5a8", "#e8742a"][i % 3]} o={{ rough: 0.3 }} /> : null}
      {!hero && i % 4 === 3 ? <RB s={[0.24, 0.04, 0.32]} p={[-0.18, 0.77, 0.1]} rot={[0, 0.2, 0]} c={["#d8402c", "#3a63c9"][i % 2]} r={0.01} /> : null}
      {lamp ? (
        <group position={[-0.42, 0.75, -0.2]}>
          <Cyl r={0.07} h={0.03} p={[0, 0.015, 0]} c="#3a63c9" />
          <Cyl r={0.012} h={0.3} p={[0.03, 0.15, 0]} rot={[0, 0, -0.25]} c="#3a63c9" seg={6} />
          <mesh position={[0.09, 0.3, 0]} rotation={[0, 0, -0.9]} material={std("#3a63c9")}><coneGeometry args={[0.07, 0.1, 12, 1, true]} /></mesh>
          <mesh position={[0.1, 0.28, 0]} material={std("#fff3c4", { e: "#ffd27a", ei: 5 })}><sphereGeometry args={[0.03, 8, 6]} /></mesh>
          <Halo p={[0.1, 0.27, 0]} s={0.32} c="#ffc060" o={0.7} />
          <Glow p={[0.2, 0.004, 0.08]} s={0.95} c="#ffb050" o={0.42} />
          {light ? <pointLight position={[0.14, 0.22, 0]} color="#ffc870" intensity={0.7} distance={2.2} decay={1.5} /> : null}
        </group>
      ) : null}
    </group>
  );
};

// céu de dia visto pela janela: degradê, nuvens e telhados ao longe (sem letra)
const daySkyTex = () => canvasTex("daysky", 1.84, 1.34, 300, (g) => {
  const gr = g.createLinearGradient(0, -0.67, 0, 0.67); gr.addColorStop(0, "#58a6ee"); gr.addColorStop(1, "#cfeaff"); g.fillStyle = gr; g.fillRect(-0.92, -0.67, 1.84, 1.34);
  g.fillStyle = "rgba(255,255,255,0.95)"; for (const [x, y, r] of [[-0.5, -0.35, 0.12], [-0.36, -0.38, 0.15], [-0.22, -0.34, 0.1], [0.35, -0.15, 0.09], [0.47, -0.18, 0.12]] as [number, number, number][]) { g.beginPath(); ell(g, x, y, r * 1.3, r); g.fill(); }
  g.fillStyle = "#8fb3d9"; for (let i = 0; i < 9; i++) { const x = -0.92 + i * 0.22, h = 0.18 + ((i * 37) % 5) * 0.05; g.fillRect(x, 0.67 - h, 0.2, h); }
  g.fillStyle = "#6f9a5a"; g.beginPath(); ell(g, -0.6, 0.67, 0.35, 0.16); ell(g, 0.5, 0.67, 0.45, 0.2); g.fill();
});
export const Classroom: React.FC<{ lights?: [number, number][]; heroLamp?: boolean; page?: number; day?: boolean }> = ({ lights = [], heroLamp = true, page = 0, day = false }) => {
  const W = 12, X0 = -6, X1 = 6, Z0 = -8, Z1 = 6.5, H = 3.6;
  const chalkM = React.useMemo(() => new THREE.MeshStandardMaterial({ map: chalk(), roughness: 0.95 }), []);
  const lockT = lockerTex();
  const clockM = React.useMemo(() => new THREE.MeshStandardMaterial({ map: day ? clockTex(300, 8, 10) : clockTex(300), roughness: 0.5 }), [day]);
  const posterM = React.useMemo(() => new THREE.MeshStandardMaterial({ map: posterTex(), roughness: 0.9 }), []);
  const lockCols = ["#3d7be0", "#f08a2b", "#8a5cd6", "#e0473d", "#2fb5a8", "#f2c23a"];
  const lockers = (x0: number, n: number, at: (i: number) => { p: V3; ry: number }) => Array.from({ length: n }, (_, i) => {
    const { p, ry } = at(i);
    return (
      <group key={`${x0}-${i}`} position={p} rotation={[0, ry, 0]}>
        <Bx s={[0.44, 1.8, 0.44]} p={[0, 0.9, 0]} c={lockCols[(i + Math.round(x0)) % 6]} />
        <mesh position={[0, 0.9, 0.222]} material={std(lockCols[(i + Math.round(x0)) % 6], { map: lockT })}><planeGeometry args={[0.44, 1.8]} /></mesh>
      </group>
    );
  });
  const windowM = day ? std("#ffffff", { map: daySkyTex(), emap: daySkyTex(), e: "#ffffff", ei: 1.0, rough: 0.2 }) : std("#1c2766", { e: "#2a3a8f", ei: 0.9, rough: 0.2 });
  return (
    <group>
      <Plane w={W} h={Z1 - Z0} p={[0, 0, (Z0 + Z1) / 2]} rot={[-Math.PI / 2, 0, 0]} m={std("#b9bfcc")} />
      <Plane w={W} h={Z1 - Z0} p={[0, H, (Z0 + Z1) / 2]} rot={[Math.PI / 2, 0, 0]} m={std("#efe8da")} />
      <Plane w={W} h={H} p={[0, H / 2, Z0]} m={std("#f0c062")} />
      <Plane w={W} h={H} p={[0, H / 2, Z1]} rot={[0, Math.PI, 0]} m={std("#f0c062")} />
      <Plane w={Z1 - Z0} h={H} p={[X0, H / 2, (Z0 + Z1) / 2]} rot={[0, Math.PI / 2, 0]} m={std("#f0c062")} />
      <Plane w={Z1 - Z0} h={H} p={[X1, H / 2, (Z0 + Z1) / 2]} rot={[0, -Math.PI / 2, 0]} m={std("#f0c062")} />
      {/* rodapé verde-azulado */}
      <Bx s={[W, 1.0, 0.04]} p={[0, 0.5, Z0 + 0.02]} c="#2e8a86" />
      <Bx s={[W, 1.0, 0.04]} p={[0, 0.5, Z1 - 0.02]} c="#2e8a86" />
      <Bx s={[0.04, 1.0, Z1 - Z0]} p={[X0 + 0.02, 0.5, (Z0 + Z1) / 2]} c="#2e8a86" />
      <Bx s={[0.04, 1.0, Z1 - Z0]} p={[X1 - 0.02, 0.5, (Z0 + Z1) / 2]} c="#2e8a86" />
      {/* lousa, porta, relógio de parede, cartaz */}
      <Bx s={[4.4, 1.7, 0.05]} p={[-3.0, 1.95, Z0 + 0.03]} c="#b98b4a" />
      <Plane w={4.2} h={1.5} p={[-3.0, 1.95, Z0 + 0.06]} m={chalkM} />
      <Bx s={[1.15, 2.25, 0.06]} p={[1.0, 1.12, Z0 + 0.03]} c="#f4efe6" />
      <Bx s={[1.0, 2.1, 0.08]} p={[1.0, 1.05, Z0 + 0.05]} c="#ea7a2c" />
      <Bx s={[0.4, 0.5, 0.02]} p={[1.0, 1.6, Z0 + 0.1]} c="#1c2766" o={{ e: "#2a3a8f", ei: 0.6 }} />
      <Cyl r={0.3} h={0.06} p={[-0.3, 2.95, Z0 + 0.04]} rot={[Math.PI / 2, 0, 0]} c="#d8402c" seg={32} />
      <mesh position={[-0.3, 2.95, Z0 + 0.075]} material={clockM}><circleGeometry args={[0.25, 32]} /></mesh>
      <Plane w={1.4} h={1.0} p={[X0 + 0.03, 2.1, -3.5]} rot={[0, Math.PI / 2, 0]} m={posterM} />
      {lockers(2, 8, (i) => ({ p: [2.2 + i * 0.46, 0, Z0 + 0.25], ry: 0 }))}
      {lockers(4, 24, (i) => ({ p: [-5.4 + i * 0.46, 0, Z1 - 0.25], ry: Math.PI }))}
      {lockers(1, 10, (i) => ({ p: [X1 - 0.25, 0, 1.6 + i * 0.46], ry: -Math.PI / 2 }))}
      {/* janelas noturnas na parede da direita */}
      {[-6, -3.6, -1.2].map((z, i) => (
        <group key={i} position={[X1 - 0.03, 2.25, z]} rotation={[0, -Math.PI / 2, 0]}>
          <Bx s={[2.0, 1.5, 0.06]} p={[0, 0, 0]} c="#f4efe6" />
          <mesh position={[0, 0, 0.04]} material={windowM}><planeGeometry args={[1.84, 1.34]} /></mesh>
          <Bx s={[0.05, 1.34, 0.03]} p={[0, 0, 0.06]} c="#f4efe6" />
          <Bx s={[1.84, 0.05, 0.03]} p={[0, 0.1, 0.06]} c="#f4efe6" />
        </group>
      ))}
      {/* luminárias do teto */}
      {[-5, -2, 1, 4].map((z) => [-3, 0, 3].map((x) => (
        <group key={`${x}${z}`} position={[x, H - 0.04, z]}>
          <Bx s={[0.5, 0.06, 1.8]} p={[0, 0, 0]} c="#f4f1ea" sh={false} />
          <Bx s={[0.36, 0.02, 1.66]} p={[0, -0.035, 0]} c="#ffffff" o={{ e: "#fff6e0", ei: 2.6 }} sh={false} />
        </group>
      )))}
      {DESK_ROWS.map((z, zi) => DESK_COLS.map((x, xi) => (
        <Desk key={`${x}|${z}`} x={x} z={z} i={zi * 5 + xi} page={page} lamp={!day && (heroLamp || !(x === HERO_DESK[0] && z === HERO_DESK[2]))} light={lights.some(([a, b]) => a === x && b === z)} hero={x === HERO_DESK[0] && z === HERO_DESK[2]} />
      )))}
      {/* luz rebatida quente: poças no chão sob as luminárias do teto e nos armários */}
      {[-5, -2, 1, 4].map((z) => [-3, 0, 3].map((x) => <Glow key={`g${x}${z}`} p={[x, 0.01, z]} s={[2.4, 3.4]} c="#ffe0a8" o={0.18} />))}
      <Glow p={[0, 1.1, Z1 - 0.48]} s={[11, 2.6]} c="#ffb070" o={0.16} rot={[0, Math.PI, 0]} />
      {/* de dia: sol entrando pelas janelas da direita (manchas no chão e nas carteiras, halo nas vidraças) */}
      {day ? [-6, -3.6, -1.2].map((z) => <group key={`sun${z}`}>
        <Glow p={[3.6, 0.012, z + 0.9]} s={[3.2, 1.7]} c="#fff0b8" o={0.55} />
        <Glow p={[X1 - 0.08, 2.25, z]} s={[2.6, 2.0]} c="#fffbe8" o={0.5} rot={[0, -Math.PI / 2, 0]} />
      </group>) : null}
    </group>
  );
};
export { paperTex };
