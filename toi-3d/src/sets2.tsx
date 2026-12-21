// Ep. 1 do canal novo («E se você pudesse escolher o seu TAMANHO toda manhã?»): cenários e objetos novos, tudo por código.
// Pátio com gol de futebol, o boné do Teo visto de dentro (fios de cabelo como floresta, a 2 cm), a barraca de coisas velhas
// da dona Nora (objetos de homenagem SEM letra), o quarto (teto baixo, janela, porta do corredor) e o despertador de corda
// com o mostrador de tamanhos (só números e ícones). Nenhuma palavra em nenhuma textura: o canal é dublado.
import React from "react";
import * as THREE from "three";
import { canvasTex, std, NAVY, shape, ell, rrect, G } from "./paint";
import { RB, Bx, Cyl, Sky, Tree, Glow } from "./sets";
import { toon, olMat } from "./heroi";

type V3 = [number, number, number];
const rng = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const INK = "#1a1530";

/** malha toon com contorno de casca invertida (o mesmo acabamento do herói V5) */
export const Toon: React.FC<{ geo: THREE.BufferGeometry; c: string; p?: V3; r?: V3; s?: V3 | number; ol?: number; noOl?: boolean }> = ({ geo, c, p, r, s, ol = 1.05, noOl }) => (
  <group position={p} rotation={r} scale={s as any}>
    <mesh geometry={geo} material={toon(c)} castShadow receiveShadow />
    {noOl ? null : <mesh geometry={geo} material={olMat(INK)} scale={ol} />}
  </group>
);
const G2 = {
  sph: new THREE.SphereGeometry(0.5, 32, 20),
  hemi: new THREE.SphereGeometry(0.5, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2),
  cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 28),
  cone: new THREE.ConeGeometry(0.5, 1, 24),
  box: new THREE.BoxGeometry(1, 1, 1),
  torus: new THREE.TorusGeometry(0.5, 0.08, 10, 32),
  cap: new THREE.CapsuleGeometry(0.5, 1, 6, 16),
};

// =====================================================================================================================
// PÁTIO: quadra de cimento com linhas, gol pequeno (3 m × 1,55 m: o boné do Teo bate na trave), muro, árvores, prédio da
// escola ao fundo, banco. Campo ao longo de x; o gol fica em x = +9 virado para −x.
// =====================================================================================================================
export const GOAL_X = 9, GOAL_W = 3, GOAL_H = 1.55;
const courtTex = () => canvasTex("court", 24, 14, 40, (g) => {
  g.fillStyle = "#d9cdb4"; g.fillRect(-12, -7, 24, 14);
  const r = rng(7); for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(120,100,70,${0.04 + r() * 0.06})`; g.beginPath(); ell(g, -12 + r() * 24, -7 + r() * 14, 0.1 + r() * 0.4, 0.06 + r() * 0.2); g.fill(); }
  g.strokeStyle = "#fbf8ef"; g.lineWidth = 0.1;
  g.strokeRect(-10.5, -6, 21, 12); g.beginPath(); g.moveTo(0, -6); g.lineTo(0, 6); g.stroke();
  g.beginPath(); ell(g, 0, 0, 1.8, 1.8); g.stroke();
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 10.5, -3); g.quadraticCurveTo(s * 7, -3, s * 7, 0); g.quadraticCurveTo(s * 7, 3, s * 10.5, 3); g.stroke(); }
});
const netTex = () => canvasTex("net", 2, 2, 200, (g) => {
  g.strokeStyle = "rgba(255,255,255,0.95)"; g.lineWidth = 0.018;
  for (let i = -1; i <= 1.001; i += 0.1) { g.beginPath(); g.moveTo(i, -1); g.lineTo(i, 1); g.stroke(); g.beginPath(); g.moveTo(-1, i); g.lineTo(1, i); g.stroke(); }
});
const netMat = () => { const t = netTex(); t.wrapS = t.wrapT = THREE.RepeatWrapping; return new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide }); };
/** rede de trás do gol, empurrada pela bola (`bulge` 0..1 no ponto `bz`) */
const Net: React.FC<{ bulge: number; bz: number; by: number }> = ({ bulge, bz, by }) => {
  const geo = React.useMemo(() => new THREE.PlaneGeometry(GOAL_W, GOAL_H, 16, 10), []);
  const mat = React.useMemo(netMat, []);
  const p = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = (i % 17) / 16 * GOAL_W - GOAL_W / 2, y = Math.floor(i / 17) / 10 * GOAL_H - GOAL_H / 2;
    const d = Math.hypot(x - bz, y - (by - GOAL_H / 2)); p.setZ(i, bulge * 0.7 * Math.exp(-d * d * 2.5));
  }
  p.needsUpdate = true;
  return <mesh geometry={geo} material={mat} position={[GOAL_X + 0.9, GOAL_H / 2, 0]} rotation={[0, Math.PI / 2, 0]} />;
};
export const Goal: React.FC<{ bulge?: number; bz?: number; by?: number; shake?: number }> = ({ bulge = 0, bz = 0, by = 0.6, shake = 0 }) => {
  const sh = shake * 0.03;
  return (
    <group>
      <group position={[0, sh, 0]}>
        {[-1, 1].map((s) => <Toon key={s} geo={G2.cyl} c="#ffffff" p={[GOAL_X, GOAL_H / 2, s * GOAL_W / 2]} s={[0.1, GOAL_H, 0.1]} ol={1.25} />)}
        <Toon geo={G2.cyl} c="#ffffff" p={[GOAL_X, GOAL_H, 0]} r={[Math.PI / 2, 0, 0]} s={[0.1, GOAL_W + 0.1, 0.1]} ol={1.25} />
        {[-1, 1].map((s) => <Toon key={`b${s}`} geo={G2.cyl} c="#e8e8ee" p={[GOAL_X + 0.45, GOAL_H / 2, s * GOAL_W / 2]} r={[0, 0, -1.03]} s={[0.05, 1.75, 0.05]} noOl />)}
      </group>
      <Net bulge={bulge} bz={bz} by={by} />
      {[-1, 1].map((s) => { const m = netMat(); return <mesh key={`n${s}`} material={m} position={[GOAL_X + 0.45, GOAL_H / 2, s * GOAL_W / 2]}><planeGeometry args={[0.9, GOAL_H]} /></mesh>; })}
    </group>
  );
};
const ballTex = () => canvasTex("ball", 2, 1, 256, (g) => {
  g.fillStyle = "#ffffff"; g.fillRect(-1, -0.5, 2, 1);
  g.fillStyle = "#26223f";
  const hex = (x: number, y: number, r: number) => { g.beginPath(); for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2 - Math.PI / 2; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r * 1.6); } g.closePath(); g.fill(); };
  for (let i = 0; i < 5; i++) { hex(-0.8 + i * 0.4, -0.05, 0.08); hex(-0.6 + i * 0.4, 0.3, 0.06); hex(-0.6 + i * 0.4, -0.35, 0.06); }
});
export const Ball: React.FC<{ p: V3; spin?: number; s?: number }> = ({ p, spin = 0, s = 1 }) => {
  const m = React.useMemo(() => new THREE.MeshToonMaterial({ map: ballTex() }), []);
  return (
    <group position={p} rotation={[spin, spin * 0.6, 0]} scale={s}>
      <mesh material={m} castShadow><sphereGeometry args={[0.11, 24, 16]} /></mesh>
      <mesh material={olMat(INK)} scale={1.07}><sphereGeometry args={[0.11, 24, 16]} /></mesh>
    </group>
  );
};
const brickWallTex = (w: number, h: number) => canvasTex(`bw-${w}-${h}`, w, h, 40, (g) => {
  g.fillStyle = "#e3a77a"; g.fillRect(-w / 2, -h / 2, w, h);
  g.strokeStyle = "rgba(140,70,40,0.35)"; g.lineWidth = 0.03;
  for (let y = -h / 2, row = 0; y < h / 2; y += 0.2, row++) { g.beginPath(); g.moveTo(-w / 2, y); g.lineTo(w / 2, y); g.stroke();
    for (let x = -w / 2 + (row % 2) * 0.22; x < w / 2; x += 0.44) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 0.2); g.stroke(); } }
});
const windowsTex = (w: number, h: number, wall: string) => canvasTex(`win-${w}-${h}-${wall}`, w, h, 30, (g) => {
  g.fillStyle = wall; g.fillRect(-w / 2, -h / 2, w, h);
  for (let y = -h / 2 + 0.8; y < h / 2 - 1.2; y += 2.2) for (let x = -w / 2 + 0.7; x < w / 2 - 1; x += 1.8) {
    shape(g, () => rrect(g, x, y, 1.1, 1.3, 0.1), "#9fd3f5", 0.06, "#4a4f86"); g.fillStyle = "rgba(255,255,255,0.6)"; g.fillRect(x + 0.15, y + 0.15, 0.2, 0.9); }
});
export const DayBuilding: React.FC<{ p: V3; w: number; h: number; d: number; wall?: string; roof?: string; ry?: number }> = ({ p, w, h, d, wall = "#f0dfb8", roof = "#5a6bc4", ry = 0 }) => {
  const m = React.useMemo(() => new THREE.MeshStandardMaterial({ map: windowsTex(w, h, wall), roughness: 0.9 }), [w, h, wall]);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh position={[0, h / 2, 0]} material={[std(wall), std(wall), std(wall), std(wall), m, std(wall)]} castShadow receiveShadow><boxGeometry args={[w, h, d]} /></mesh>
      <Bx s={[w + 0.3, 0.3, d + 0.3]} p={[0, h + 0.05, 0]} c="#f7f2e8" />
      <mesh position={[0, h + 0.9, 0]} material={std(roof, { flat: true })} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[Math.min(w, d) * 0.72, 1.6, 4]} /></mesh>
    </group>
  );
};
export const Patio: React.FC = () => {
  const court = React.useMemo(() => new THREE.MeshStandardMaterial({ map: courtTex(), roughness: 0.95 }), []);
  const bw = React.useMemo(() => new THREE.MeshStandardMaterial({ map: brickWallTex(34, 2.2), roughness: 0.9 }), []);
  return (
    <group>
      <Sky top="#4f9ee8" mid="#9fd0fb" bottom="#e2f3ff" />
      <Bx s={[400, 0.1, 400]} p={[0, -0.05, 0]} c="#86bf6a" />
      <mesh material={court} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow><planeGeometry args={[24, 14]} /></mesh>
      <Goal />
      <mesh material={bw} position={[0, 1.1, -9]} castShadow receiveShadow><boxGeometry args={[34, 2.2, 0.4]} /></mesh>
      <Bx s={[34.2, 0.15, 0.55]} p={[0, 2.25, -9]} c="#f3eee6" />
      <DayBuilding p={[-4, 0, -16]} w={16} h={7.5} d={6} wall="#f0dfb8" />
      <DayBuilding p={[10, 0, -18]} w={9} h={10} d={6} wall="#b9b0e6" roof="#3e4f8f" />
      <DayBuilding p={[-17, 0, -15]} w={8} h={6} d={6} wall="#f5c6a5" roof="#c4553d" />
      {/* torre do relógio da escola ao fundo, de dia (8h) */}
      <group position={[-4, 7.5, -12.9]}>
        <Cyl r={1.1} h={0.12} p={[0, 1.6, 0]} rot={[Math.PI / 2, 0, 0]} c="#fbf6e6" seg={40} />
        <mesh position={[0, 1.6, 0.07]} material={std("#d9a63a")}><torusGeometry args={[1.05, 0.07, 10, 40]} /></mesh>
        <Bx s={[3, 3.4, 0.6]} p={[0, 1.6, -0.4]} c="#f0dfb8" />
      </group>
      {[-12, -7.5, 5.5, 13].map((x, i) => <Tree key={x} p={[x, 0, -10.8 + (i % 2) * 0.5]} s={1.25} />)}
      {[[-13, 6], [14, 5]].map(([x, z]) => <Tree key={x} p={[x, 0, z]} s={1.3} />)}
      {/* banco do professor, na lateral */}
      <group position={[6.5, 0, -7.2]}>
        <RB s={[2.4, 0.1, 0.5]} p={[0, 0.48, 0]} c="#c47a3a" r={0.03} />
        <RB s={[2.4, 0.5, 0.08]} p={[0, 0.8, -0.24]} c="#c47a3a" r={0.03} />
        {[-1, 1].map((s) => <Bx key={s} s={[0.08, 0.48, 0.45]} p={[s * 1.05, 0.24, 0]} c="#4a4f6e" />)}
      </group>
      {/* mochilas no chão junto ao muro */}
      {[[-6, "#3d7be0"], [-5.4, "#e0473d"], [-2, "#2fb5a8"], [0.6, "#f2c23a"]].map(([x, c], i) => <RB key={i} s={[0.35, 0.42, 0.22]} p={[x as number, 0.21, -8.5]} c={c as string} r={0.08} />)}
    </group>
  );
};

// =====================================================================================================================
// O BONÉ DE DENTRO (a 2 cm): couro cabeludo branco-lilás (a cabeça do elenco é branca), fios castanhos grossos como floresta,
// a aba vermelha por cima, e pela fresta da aba o pátio claro e desfocado. Herói em escala normal (k 0,56) no meio dos fios.
// =====================================================================================================================
const strandGeo = (seed: number, len: number, bend: number) => { // fio penteado: sobe e deita para −z (para a aba), com um leve S
  const r = rng(seed), side = (r() - 0.5) * 0.6;
  const pts = [new THREE.Vector3(0, -0.2, 0), new THREE.Vector3(side * 0.2, len * 0.45, -bend * 0.15), new THREE.Vector3(side * 0.5, len * 0.82, -bend * 0.6),
    new THREE.Vector3(side * 0.7, len * 0.95, -bend * 1.2), new THREE.Vector3(side * 0.8, len * 0.88, -bend * 1.7)];
  const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.042, 7, false);
  const p = g.attributes.position as THREE.BufferAttribute; // afina na ponta
  for (let i = 0; i < p.count; i++) { const k = Math.floor(i / 8) / 20, s = 1 - 0.65 * k; const c = new THREE.CatmullRomCurve3(pts).getPoint(Math.min(1, k));
    p.setXYZ(i, c.x + (p.getX(i) - c.x) * s, c.y + (p.getY(i) - c.y) * s, c.z + (p.getZ(i) - c.z) * s); }
  g.computeVertexNormals(); return g;
};
const STRANDS = (() => { const g: THREE.BufferGeometry[] = []; for (let i = 0; i < 8; i++) g.push(strandGeo(i * 31 + 5, 1.9 + (i % 4) * 0.35, 0.6 + (i % 3) * 0.35)); return g; })();
/** fio de cabelo que vai do couro até um ponto (a mão do herói, ou a ponta solta); `sag` = quanto ele curva */
export const Rein: React.FC<{ from: V3; to: V3; sag?: number; c?: string }> = ({ from, to, sag = 0.3, c = "#4a2a14" }) => {
  const geo = React.useMemo(() => {
    const A = new THREE.Vector3(...from), B = new THREE.Vector3(...to), M = A.clone().lerp(B, 0.5); M.y += sag;
    const M2 = A.clone().lerp(B, 0.82); M2.y += sag * 0.4;
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3([A, A.clone().add(new THREE.Vector3(0, 0.6, 0)), M, M2, B]), 24, 0.042, 7, false);
  }, [from.join(), to.join(), sag]);
  return <group><mesh geometry={geo} material={toon(c)} castShadow /><mesh geometry={geo} material={olMat(INK)} scale={1.0} /></group>;
};
const gapTex = () => canvasTex("gap2", 12, 4, 50, (g) => { // o pátio visto pela fresta da aba (vai desfocado): céu, muro, torcida, gol
  const gr = g.createLinearGradient(0, -2, 0, 2); gr.addColorStop(0, "#cfeaff"); gr.addColorStop(0.35, "#f4fbff"); gr.addColorStop(0.5, "#e3a77a"); gr.addColorStop(0.62, "#e3a77a"); gr.addColorStop(0.63, "#9ccf7c"); gr.addColorStop(0.75, "#d9cdb4"); gr.addColorStop(1, "#cfc2a6");
  g.fillStyle = gr; g.fillRect(-6, -2, 12, 4);
  const cs = ["#3d7be0", "#e0473d", "#2fb5a8", "#f08a2b", "#8a5cd6", "#f2c23a"]; const r = rng(3);
  for (let i = 0; i < 20; i++) { const x = -5.8 + i * 0.6 + r() * 0.2, y = 0.5; g.fillStyle = cs[i % 6]; g.beginPath(); ell(g, x, y + 0.25, 0.14, 0.24); g.fill(); g.fillStyle = "#ffffff"; g.beginPath(); ell(g, x, y - 0.08, 0.15, 0.15); g.fill(); }
  g.strokeStyle = "#ffffff"; g.lineWidth = 0.1; g.beginPath(); g.moveTo(3.0, 1.1); g.lineTo(3.0, 0.2); g.lineTo(4.8, 0.2); g.lineTo(4.8, 1.1); g.stroke();
  const sun = g.createRadialGradient(-2, -1.4, 0, -2, -1.4, 2.5); sun.addColorStop(0, "rgba(255,250,220,0.9)"); sun.addColorStop(1, "rgba(255,250,220,0)"); g.fillStyle = sun; g.fillRect(-6, -2, 12, 4);
});
const stitchTex = () => canvasTex("stitch", 24, 14, 30, (g) => { // forro da aba: vermelho com fileiras de costura
  g.fillStyle = "#b02e22"; g.fillRect(-12, -7, 24, 14);
  g.strokeStyle = "#e86a50"; g.lineWidth = 0.06; g.setLineDash([0.25, 0.2]);
  for (let y = -6; y <= 7; y += 1.1) { g.beginPath(); g.moveTo(-12, y); g.quadraticCurveTo(0, y - 1.2, 12, y); g.stroke(); }
  g.setLineDash([]);
});
export const HairField: React.FC<{ seed?: number; brim?: boolean; open?: number; t?: number; wind?: number }> = ({ seed = 1, brim = true, open = 0, t = 0, wind = 0 }) => {
  const scalp = React.useMemo(() => new THREE.MeshToonMaterial({ color: "#f3effc" }), []);
  const gap = React.useMemo(() => new THREE.MeshBasicMaterial({ map: gapTex(), fog: false, toneMapped: false }), []);
  const lining = React.useMemo(() => new THREE.MeshStandardMaterial({ map: stitchTex(), roughness: 0.9, side: THREE.DoubleSide }), []);
  const items = React.useMemo(() => {
    const r = rng(seed * 101 + 7), L: { p: V3; ry: number; g: number; s: number; ph: number }[] = [];
    for (let i = 0; i < 420; i++) {
      const x = -8 + r() * 16, z = -10 + r() * 13;
      if (Math.hypot(x, z + 0.3) < 1.0) continue; // clareira em volta do herói (o rosto nunca coberto)
      if (z > 0.6 && Math.abs(x) < 2.6) continue; // nada colado na lente
      L.push({ p: [x, -(Math.hypot(x, z) ** 2) / 60, z], ry: (r() - 0.5) * 0.6, g: Math.floor(r() * 8), s: 0.85 + r() * 0.45, ph: r() * 6 });
    }
    return L;
  }, [seed]);
  return (
    <group>
      <color attach="background" args={[brim ? "#5a1a14" : "#9fd0fb"]} />
      <mesh material={scalp} position={[0, -30, 0]} receiveShadow><sphereGeometry args={[30, 64, 48]} /></mesh>
      {items.map((it, i) => (
        <group key={i} position={it.p} rotation={[wind * 0.07 * Math.sin(t * 3 + it.ph), it.ry, wind * 0.05 * Math.sin(t * 2.3 + it.ph)]} scale={it.s}>
          <mesh geometry={STRANDS[it.g]} material={toon(i % 6 === 0 ? "#6b4428" : i % 5 === 0 ? "#3a1f0e" : "#4a2a14")} castShadow />
        </group>))}
      {brim ? (<>
        {/* a aba: teto vermelho costurado que desce para a fresta; atrás da câmera, o forro escuro da copa */}
        <mesh material={lining} position={[0, 3.3 + open * 2, -3]} rotation={[-Math.PI / 2 - 0.12, 0, 0]}><planeGeometry args={[24, 15]} /></mesh>
        <mesh material={std("#5a1612", { side: THREE.BackSide })} position={[0, -1, 4]} scale={[12, 6.5, 9]}><sphereGeometry args={[1, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
        <mesh material={gap} position={[0, 1.2, -11]}><planeGeometry args={[36, 12]} /></mesh>
      </>) : <Sky top="#4f9ee8" mid="#9fd0fb" bottom="#e2f3ff" />}
    </group>
  );
};

// =====================================================================================================================
// MERCADO: a barraca de coisas velhas da dona Nora (toldo listrado, mesa com pano) e barracas ao fundo.
// Mesa centrada em x = 0, frente em z = +0,45, tampo a 0,85 m. Objetos de homenagem em `STALL`.
// =====================================================================================================================
const stripeTex = (a: string, b: string) => canvasTex(`stripe-${a}-${b}`, 2, 2, 120, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect(-1 + i * 0.25, -1, 0.25, 2); } });
const scallopTex = (a: string, b: string) => canvasTex(`scal-${a}-${b}`, 4, 0.4, 120, (g) => {
  for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? b : a; g.beginPath(); g.moveTo(-2 + i * 0.25, -0.2); g.lineTo(-2 + (i + 1) * 0.25, -0.2); g.lineTo(-2 + (i + 1) * 0.25, 0.05); g.arc(-2 + (i + 0.5) * 0.25, 0.05, 0.125, 0, Math.PI); g.closePath(); g.fill(); }
});
export const Stall: React.FC<{ p?: V3; ry?: number; a?: string; b?: string; cloth?: string; goods?: boolean; seed?: number }> = ({ p = [0, 0, 0], ry = 0, a = "#d8402c", b = "#fbf3e4", cloth = "#3a63c9", goods = false, seed = 1 }) => {
  const roof = React.useMemo(() => { const t = stripeTex(a, b); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.8, side: THREE.DoubleSide }); }, [a, b]);
  const valance = React.useMemo(() => new THREE.MeshStandardMaterial({ map: scallopTex(a, b), transparent: true, alphaTest: 0.3, roughness: 0.8, side: THREE.DoubleSide }), [a, b]);
  const r = rng(seed);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      {[[-1.25, -0.7], [1.25, -0.7], [-1.25, 0.6], [1.25, 0.6]].map(([x, z], i) => <Cyl key={i} r={0.035} h={2.3} p={[x, 1.15 + (z < 0 ? 0.15 : 0), z]} c="#6b4a33" seg={8} />)}
      <mesh material={roof} position={[0, 2.38, -0.05]} rotation={[-Math.PI / 2 + 0.18, 0, 0]} castShadow receiveShadow><planeGeometry args={[2.9, 1.7]} /></mesh>
      <mesh material={valance} position={[0, 2.18, 0.79]}><planeGeometry args={[2.9, 0.3]} /></mesh>
      <RB s={[2.4, 0.06, 0.9]} p={[0, 0.85, 0]} c="#c49060" r={0.02} />
      <Bx s={[2.42, 0.6, 0.02]} p={[0, 0.55, 0.46]} c={cloth} />
      <Bx s={[2.42, 0.02, 0.92]} p={[0, 0.885, 0]} c={cloth} sh={false} />
      {[-1.1, 1.1].map((x) => <Bx key={x} s={[0.06, 0.82, 0.8]} p={[x, 0.41, 0]} c="#8a6040" />)}
      {goods ? Array.from({ length: 9 }, (_, i) => <RB key={i} s={[0.18 + r() * 0.2, 0.12 + r() * 0.25, 0.18]} p={[-1 + i * 0.25, 0.95 + r() * 0.05, -0.15 + r() * 0.3]} c={["#f2c23a", "#e86aa0", "#2fb5a8", "#ff8a3d", "#8a5cd6", "#86bf6a"][i % 6]} r={0.05} />) : null}
    </group>
  );
};
const cobbleTex = () => canvasTex("cobble", 10, 10, 40, (g) => {
  g.fillStyle = "#cdbfa6"; g.fillRect(-5, -5, 10, 10); const r = rng(11);
  for (let y = -5; y < 5; y += 0.35) for (let x = -5 + (Math.round(y / 0.35) % 2) * 0.2; x < 5; x += 0.42) { g.fillStyle = `rgb(${190 + r() * 30},${175 + r() * 30},${150 + r() * 25})`; g.beginPath(); rrect(g, x, y, 0.38, 0.31, 0.08); g.fill(); }
});
export const Market: React.FC = () => {
  const cob = React.useMemo(() => { const t = cobbleTex(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 6); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }); }, []);
  return (
    <group>
      <Sky top="#4f9ee8" mid="#9fd0fb" bottom="#e2f3ff" />
      <mesh material={cob} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[60, 60]} /></mesh>
      <Stall cloth="#2e5bb8" a="#2e8a86" b="#fbf3e4" />
      <Stall p={[-3.4, 0, -0.6]} ry={0.25} a="#d8402c" cloth="#e0a040" goods seed={3} />
      <Stall p={[3.4, 0, -0.6]} ry={-0.25} a="#e08a2b" cloth="#8a5cd6" goods seed={5} />
      <Stall p={[-2.2, 0, -4.5]} ry={0.1} a="#3a63c9" cloth="#e86aa0" goods seed={7} />
      <Stall p={[2.6, 0, -4.8]} ry={-0.1} a="#8a5cd6" cloth="#2fb5a8" goods seed={9} />
      <DayBuilding p={[-6, 0, -12]} w={9} h={8} d={5} wall="#f5c6a5" roof="#c4553d" />
      <DayBuilding p={[5, 0, -13]} w={10} h={10} d={5} wall="#f0dfb8" />
      <DayBuilding p={[16, 0, -9]} w={8} h={7} d={5} wall="#b9e0c8" roof="#3e4f8f" ry={-0.5} />
      {/* bandeirinhas cruzando a rua */}
      {Array.from({ length: 14 }, (_, i) => <mesh key={i} position={[-5 + i * 0.75, 3.3 - 0.25 * Math.sin((i / 13) * Math.PI), -2.4]} material={std(["#e0473d", "#f2c23a", "#2fb5a8", "#8a5cd6"][i % 4], { side: THREE.DoubleSide })}><coneGeometry args={[0.16, 0.32, 3]} /></mesh>)}
    </group>
  );
};

// ---------- objetos da barraca (homenagens, sem letra) ----------
export const PocketWatch: React.FC<{ p: V3; r?: V3; s?: number; open?: number }> = ({ p, r, s = 1, open = 0 }) => {
  const face = React.useMemo(() => new THREE.MeshToonMaterial({ map: dialTex("pocket") }), []);
  return (
    <group position={p} rotation={r} scale={s}>
      <Toon geo={G2.cyl} c="#e2b23a" s={[0.1, 0.025, 0.1]} />
      <mesh material={face} position={[0, 0.0135, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.042, 32]} /></mesh>
      <Toon geo={G2.cyl} c="#e2b23a" p={[0, 0.0, -0.058]} s={[0.018, 0.02, 0.025]} r={[Math.PI / 2, 0, 0]} />
      <group position={[0, 0.01, -0.07]} rotation={[-open * 1.8, 0, 0]}><Toon geo={G2.cyl} c="#f0c85a" p={[0, 0, 0.05]} s={[0.1, 0.006, 0.1]} /></group>
      {Array.from({ length: 9 }, (_, i) => <Toon key={i} geo={G2.torus} c="#e2b23a" p={[0.02 * Math.sin(i), 0.005, -0.08 - i * 0.016]} r={[0, i % 2 ? Math.PI / 2 : 0, 0]} s={0.012} noOl />)}
    </group>
  );
};
export const BeanJar: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => {
  const glass = React.useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#e9f6ff", transparent: true, opacity: 0.28, roughness: 0.05 }), []);
  const beans = React.useMemo(() => { const r = rng(5), L: V3[] = []; for (let i = 0; i < 70; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 0.05; L.push([Math.cos(a) * d, 0.02 + r() * 0.13, Math.sin(a) * d]); } return L; }, []);
  return (
    <group position={p} scale={s}>
      {beans.map((b, i) => <mesh key={i} position={b} rotation={[i, i * 2, 0]} scale={[0.014, 0.009, 0.009]} material={toon(i % 5 === 0 ? "#e9d9b0" : i % 3 ? "#8a3a2a" : "#5a2a1a")}><sphereGeometry args={[1, 8, 6]} /></mesh>)}
      <mesh material={glass} position={[0, 0.085, 0]}><cylinderGeometry args={[0.065, 0.065, 0.17, 24]} /></mesh>
      <mesh material={olMat(INK)} position={[0, 0.085, 0]} scale={1.04}><cylinderGeometry args={[0.065, 0.065, 0.17, 24, 1, true]} /></mesh>
      <Toon geo={G2.cyl} c="#c4553d" p={[0, 0.18, 0]} s={[0.14, 0.03, 0.14]} />
    </group>
  );
};
export const Hourglass: React.FC<{ p: V3; s?: number; flow?: number }> = ({ p, s = 1, flow = 0.5 }) => {
  const glass = React.useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#eef8ff", transparent: true, opacity: 0.3, roughness: 0.05 }), []);
  return (
    <group position={p} scale={s}>
      {[0, 0.22].map((y) => <Toon key={y} geo={G2.cyl} c="#8a5a33" p={[0, y + 0.008, 0]} s={[0.13, 0.016, 0.13]} />)}
      {[0, 1, 2].map((i) => <Toon key={i} geo={G2.cyl} c="#8a5a33" p={[Math.cos(i * 2.1) * 0.055, 0.115, Math.sin(i * 2.1) * 0.055]} s={[0.012, 0.21, 0.012]} noOl />)}
      <mesh material={glass} position={[0, 0.165, 0]}><coneGeometry args={[0.045, 0.1, 20]} /></mesh>
      <mesh material={glass} position={[0, 0.065, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.045, 0.1, 20]} /></mesh>
      <mesh material={toon("#f2c860")} position={[0, 0.2 - 0.03 * flow, 0]} rotation={[Math.PI, 0, 0]} scale={1 - flow * 0.6}><coneGeometry args={[0.03, 0.05, 16]} /></mesh>
      <mesh material={toon("#f2c860")} position={[0, 0.03, 0]} scale={0.4 + flow * 0.6}><coneGeometry args={[0.04, 0.04, 16]} /></mesh>
      <mesh material={toon("#f2c860")} position={[0, 0.07, 0]}><cylinderGeometry args={[0.002, 0.002, 0.1, 4]} /></mesh>
    </group>
  );
};
const dotsTex = () => canvasTex("dots", 2, 1, 200, (g) => {
  g.fillStyle = "#e0302a"; g.fillRect(-1, -0.5, 2, 1); g.fillStyle = "#ffffff";
  for (const [x, y, r] of [[-0.7, -0.2, 0.09], [-0.3, -0.32, 0.07], [0.1, -0.15, 0.1], [0.5, -0.3, 0.07], [0.8, -0.1, 0.08], [-0.5, 0.05, 0.07], [0.35, 0.05, 0.06], [-0.05, -0.38, 0.05], [-0.9, 0.0, 0.05]]) { g.beginPath(); ell(g, x, y, r, r * 1.6); g.fill(); }
});
export const Mushroom: React.FC<{ p: V3; s?: number; bob?: number }> = ({ p, s = 1, bob = 0 }) => {
  const m = React.useMemo(() => new THREE.MeshToonMaterial({ map: dotsTex() }), []);
  return (
    <group position={p} scale={[s * (1 + bob * 0.06), s * (1 - bob * 0.06), s * (1 + bob * 0.06)]}>
      <Toon geo={G2.cyl} c="#fbf3e4" p={[0, 0.045, 0]} s={[0.07, 0.09, 0.07]} />
      {[-1, 1].map((x) => <group key={x}><mesh position={[x * 0.017, 0.06, 0.035]} material={toon("#1a1530")} scale={[0.006, 0.012, 0.004]}><sphereGeometry args={[1, 8, 6]} /></mesh></group>)}
      <mesh material={m} position={[0, 0.085, 0]} scale={[0.1, 0.075, 0.1]} castShadow><sphereGeometry args={[1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
      <mesh material={olMat(INK)} position={[0, 0.085, 0]} scale={[0.104, 0.079, 0.104]}><sphereGeometry args={[1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
    </group>
  );
};
/** boneco de brinquedo (caubói ou romano): corpo de cilindro, cabeça redonda, chapéu de aba ou elmo com penacho */
export const Toy: React.FC<{ p: V3; kind: "cowboy" | "roman"; s?: number; ry?: number; tip?: number }> = ({ p, kind, s = 1, ry = 0, tip = 0 }) => (
  <group position={p} rotation={[0, ry, tip]} scale={s}>
    <Toon geo={G2.cyl} c="#7a6a50" p={[0, 0.006, 0]} s={[0.07, 0.012, 0.07]} />
    {[-1, 1].map((x) => <Toon key={x} geo={G2.cyl} c={kind === "cowboy" ? "#3a63c9" : "#c99a3a"} p={[x * 0.012, 0.035, 0]} s={[0.018, 0.05, 0.018]} noOl />)}
    <Toon geo={G2.cyl} c={kind === "cowboy" ? "#d8402c" : "#b8302a"} p={[0, 0.08, 0]} s={[0.045, 0.05, 0.035]} />
    {kind === "roman" ? <Toon geo={G2.box} c="#d9a63a" p={[0, 0.083, 0.012]} s={[0.04, 0.035, 0.02]} /> : <Toon geo={G2.box} c="#f2c23a" p={[0.012, 0.09, 0.019]} s={[0.012, 0.012, 0.004]} noOl />}
    {[-1, 1].map((x) => <Toon key={`a${x}`} geo={G2.cyl} c={kind === "cowboy" ? "#d8402c" : "#fbe0c8"} p={[x * 0.03, 0.08, 0]} r={[0, 0, x * 0.4]} s={[0.012, 0.045, 0.012]} noOl />)}
    <Toon geo={G2.sph} c="#fbe0c8" p={[0, 0.125, 0]} s={0.042} />
    {kind === "cowboy" ? (<>
      <Toon geo={G2.cyl} c="#9a6a3a" p={[0, 0.142, 0]} s={[0.075, 0.006, 0.075]} />
      <Toon geo={G2.cyl} c="#9a6a3a" p={[0, 0.155, 0]} s={[0.035, 0.025, 0.035]} />
    </>) : (<>
      <Toon geo={G2.hemi} c="#c9ccd6" p={[0, 0.13, 0]} s={0.05} />
      <Toon geo={G2.box} c="#d8302a" p={[0, 0.163, 0]} s={[0.008, 0.02, 0.05]} />
    </>)}
    <mesh position={[0.008, 0.128, 0.02]} material={toon(INK)} scale={0.0035}><sphereGeometry args={[1, 6, 4]} /></mesh>
    <mesh position={[-0.008, 0.128, 0.02]} material={toon(INK)} scale={0.0035}><sphereGeometry args={[1, 6, 4]} /></mesh>
  </group>
);
/** cofrinho de porquinho; `broken` 0..1 = cacos voando e moedas saindo */
export const Piggy: React.FC<{ p: V3; s?: number; broken?: number }> = ({ p, s = 1, broken = 0 }) => {
  const shards = React.useMemo(() => { const r = rng(9), L: { d: V3; r: V3 }[] = []; for (let i = 0; i < 10; i++) { const a = r() * 6.28; L.push({ d: [Math.cos(a), 0.6 + r(), Math.sin(a)], r: [r() * 6, r() * 6, r() * 6] }); } return L; }, []);
  if (broken > 0.02) return (
    <group position={p} scale={s}>
      {shards.map((sh, i) => { const b = broken; return <mesh key={i} position={[sh.d[0] * 0.25 * b, Math.max(0, sh.d[1] * 0.3 * b - 0.8 * b * b) + 0.02, sh.d[2] * 0.25 * b]} rotation={[sh.r[0] * b, sh.r[1] * b, sh.r[2] * b]} material={toon("#ff9fc0")} castShadow><tetrahedronGeometry args={[0.03 + (i % 3) * 0.01]} /></mesh>; })}
    </group>);
  return (
    <group position={p} scale={s}>
      <Toon geo={G2.sph} c="#ff9fc0" p={[0, 0.09, 0]} s={[0.2, 0.16, 0.15]} />
      <Toon geo={G2.cyl} c="#ff7fa6" p={[0.1, 0.09, 0]} r={[0, 0, Math.PI / 2]} s={[0.05, 0.03, 0.05]} />
      {[-1, 1].map((z) => <Toon key={z} geo={G2.cone} c="#ff7fa6" p={[0.05, 0.17, z * 0.035]} s={[0.04, 0.04, 0.03]} />)}
      {[[-0.05, -0.04], [-0.05, 0.04], [0.05, -0.04], [0.05, 0.04]].map(([x, z], i) => <Toon key={i} geo={G2.cyl} c="#ff7fa6" p={[x, 0.02, z]} s={[0.03, 0.04, 0.03]} />)}
      <Bx s={[0.05, 0.004, 0.008]} p={[0, 0.17, 0]} c={INK} sh={false} />
      {[-1, 1].map((z) => <mesh key={`e${z}`} position={[0.085, 0.12, z * 0.03]} material={toon(INK)} scale={0.008}><sphereGeometry args={[1, 6, 4]} /></mesh>)}
    </group>);
};
export const Coin: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r = [0, 0, 0], s = 1 }) => <Toon geo={G2.cyl} c="#f2c23a" p={p} r={r} s={[0.024 * s, 0.004 * s, 0.024 * s]} ol={1.12} />;

// =====================================================================================================================
// O DESPERTADOR DE CORDA: corpo de lata, dois sinos, martelinho, pés, chave borboleta atrás («a chave do tamanho»),
// botão em cima; mostrador de tamanhos: números e bonequinhos crescendo, NENHUMA letra; ponteiros que brilham verde.
// Tamanho real ≈ 12 cm (raio 0,055). `ring` = tremendo; `key` = ângulo da chave; `btn` 0..1 = botão afundado; `hand` = ângulo.
// =====================================================================================================================
export const SIZES = ["2", "10", "50", "1", "3", "10", "30"]; // de 2 cm a 30 m (sem unidade escrita)
export const sizeAngle = (i: number) => -2.3 + (i / (SIZES.length - 1)) * 4.6; // de −132° a +132° (0 = para cima)
const person = (g: G, x: number, y: number, h: number, c: string) => { // bonequinho: cabeça redonda + corpo
  g.fillStyle = c; g.beginPath(); ell(g, x, y - h * 0.78, h * 0.17, h * 0.17); g.fill();
  g.beginPath(); g.moveTo(x - h * 0.2, y); g.lineTo(x - h * 0.16, y - h * 0.55); g.quadraticCurveTo(x, y - h * 0.65, x + h * 0.16, y - h * 0.55); g.lineTo(x + h * 0.2, y); g.closePath(); g.fill();
};
export const dialTex = (kind: "size" | "pocket") => canvasTex(`dial-${kind}`, 2, 2, 600, (g) => {
  g.fillStyle = kind === "size" ? "#fbf3dc" : "#fbf6e6"; g.beginPath(); ell(g, 0, 0, 1, 1); g.fill();
  if (kind === "pocket") { g.fillStyle = "#2b2060"; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.save(); g.translate(Math.sin(a) * 0.75, -Math.cos(a) * 0.75); g.rotate(a); g.fillRect(-0.025, -0.1, 0.05, 0.2); g.restore(); }
    g.strokeStyle = "#2b2060"; g.lineWidth = 0.07; g.beginPath(); g.moveTo(0, 0); g.lineTo(0.3, -0.35); g.moveTo(0, 0); g.lineTo(-0.05, -0.62); g.stroke(); return; }
  g.strokeStyle = "#c79a3a"; g.lineWidth = 0.05; g.beginPath(); ell(g, 0, 0, 0.93, 0.93); g.stroke();
  // faixa de cor do pequeno (verde-água) ao grande (laranja)
  for (let i = 0; i < 40; i++) { const a0 = -2.3 + (i / 40) * 4.6, a1 = a0 + 4.6 / 40 + 0.01, u = i / 39;
    g.strokeStyle = `rgb(${Math.round(23 + u * 222)},${Math.round(163 - u * 26)},${Math.round(143 - u * 101)})`; g.lineWidth = 0.09;
    g.beginPath(); g.arc(0, 0, 0.84, a0 - Math.PI / 2, a1 - Math.PI / 2); g.stroke(); }
  g.textAlign = "center"; g.textBaseline = "middle";
  SIZES.forEach((n, i) => { const a = sizeAngle(i), x = Math.sin(a) * 0.6, y = -Math.cos(a) * 0.6;
    g.fillStyle = "#2b2060"; g.font = "800 22px Baloo"; g.save(); g.translate(x, y); g.scale(0.01, 0.01); g.fillText(n, 0, 0); g.restore();
    person(g, Math.sin(a) * 0.36, -Math.cos(a) * 0.36 + 0.06 + i * 0.006, 0.05 + i * 0.022, i === 4 ? "#e0473d" : "#3a3070"); });
});
const dialMat = () => new THREE.MeshToonMaterial({ map: dialTex("size") });
export const Despertador: React.FC<{ p: V3; r?: V3; s?: number; ring?: number; keyA?: number; btn?: number; hand?: number; glow?: number; t?: number }> = ({ p, r, s = 1, ring = 0, keyA = 0, btn = 0, hand = -2.3, glow = 0.6, t = 0 }) => {
  const face = React.useMemo(dialMat, []);
  const green = React.useMemo(() => new THREE.MeshBasicMaterial({ color: "#5dff8a", toneMapped: false }), []);
  const sh = ring * 0.006 * Math.sin(t * 90), rz = ring * 0.05 * Math.sin(t * 70);
  const ham = ring * 0.5 * Math.sin(t * 110);
  const R = 0.055, D = 0.035;
  return (
    <group position={p} rotation={r} scale={s}>
      <group position={[sh, 0, 0]} rotation={[0, 0, rz]}>
        {[-1, 1].map((x) => <Toon key={x} geo={G2.cyl} c="#2a2440" p={[x * 0.035, 0.012, 0]} r={[0, 0, x * 0.5]} s={[0.012, 0.03, 0.012]} />)}
        <Toon geo={G2.cyl} c="#2fb5a8" p={[0, 0.075, 0]} r={[Math.PI / 2, 0, 0]} s={[R * 2, D, R * 2]} />
        <Toon geo={G2.cyl} c="#e2b23a" p={[0, 0.075, D / 2 + 0.002]} r={[Math.PI / 2, 0, 0]} s={[R * 2 + 0.006, 0.006, R * 2 + 0.006]} ol={1.02} />
        <mesh material={face} position={[0, 0.075, D / 2 + 0.0055]}><circleGeometry args={[R * 0.9, 40]} /></mesh>
        {/* ponteiros que brilham verde (o grande aponta o tamanho) */}
        <group position={[0, 0.075, D / 2 + 0.008]} rotation={[0, 0, -hand]}>
          <mesh material={green} position={[0, R * 0.33, 0]}><boxGeometry args={[0.006, R * 0.66, 0.002]} /></mesh>
          <mesh material={green} position={[0, R * 0.66, 0]} rotation={[0, 0, Math.PI / 4]}><boxGeometry args={[0.009, 0.009, 0.002]} /></mesh>
        </group>
        <group position={[0, 0.075, D / 2 + 0.0075]} rotation={[0, 0, -hand * 0.3 + 0.9]}><mesh material={green} position={[0, R * 0.22, 0]}><boxGeometry args={[0.006, R * 0.44, 0.002]} /></mesh></group>
        <mesh material={toon("#e2b23a")} position={[0, 0.075, D / 2 + 0.01]}><circleGeometry args={[0.005, 12]} /></mesh>
        {glow > 0.01 ? <Glow p={[0, 0.075, D / 2 + 0.012]} s={0.09 + glow * 0.05} c="#5dff8a" o={0.18 * glow} rot={[0, 0, 0]} /> : null}
        {/* sinos, martelinho, alça, botão */}
        {[-1, 1].map((x) => <Toon key={`b${x}`} geo={G2.hemi} c="#e2b23a" p={[x * 0.04, 0.128, 0]} r={[0, 0, x * 0.45]} s={0.05} />)}
        <group position={[0, 0.135, 0.004]} rotation={[0, 0, ham]}><Toon geo={G2.cyl} c="#2a2440" p={[0, 0.012, 0]} s={[0.004, 0.024, 0.004]} noOl /><Toon geo={G2.sph} c="#e2b23a" p={[0, 0.026, 0]} s={0.009} /></group>
        <Toon geo={G2.torus} c="#2a2440" p={[0, 0.14, -0.002]} s={[0.05, 0.05, 0.05]} />
        <Toon geo={G2.cyl} c="#e0473d" p={[0, 0.132 - btn * 0.006, -0.008]} s={[0.012, 0.01, 0.012]} />
        {/* chave borboleta atrás */}
        <group position={[0, 0.075, -D / 2 - 0.004]} rotation={[0, 0, keyA]}>
          <Toon geo={G2.cyl} c="#e2b23a" p={[0, 0, -0.006]} r={[Math.PI / 2, 0, 0]} s={[0.006, 0.012, 0.006]} />
          {[-1, 1].map((x) => <Toon key={`k${x}`} geo={G2.sph} c="#e2b23a" p={[x * 0.014, 0, -0.013]} s={[0.022, 0.016, 0.004]} />)}
        </group>
      </group>
    </group>
  );
};

// =====================================================================================================================
// O QUARTO: 3,6 m × 3,2 m, teto a 2,4 m. Janela na parede da direita (x = +1,8), porta do corredor na da esquerda
// (x = −1,8), cama na parede do fundo (z = −1,6), criado-mudo com o despertador. A casa vista de fora (a janela do quarto) e o
// corredor (a porta) usam as mesmas coordenadas. `night` 0..1 escurece; `dent` mostra a marca da cabeça no teto.
// =====================================================================================================================
export const ROOM = { w: 2.6, d: 3.2, h: 2.4 }; // 2º passe: quarto mais estreito (o gigante entalado alcança janela e porta)
export const NIGHTSTAND: V3 = [0.95, 0.5, -1.35];
const wallpaperTex = () => canvasTex("wallp", 4, 3, 60, (g) => {
  g.fillStyle = "#bfe3d8"; g.fillRect(-2, -1.5, 4, 3);
  g.fillStyle = "rgba(255,255,255,0.45)"; for (let y = -1.4; y < 1.5; y += 0.3) for (let x = -1.9 + ((y * 10) % 2 ? 0.15 : 0); x < 2; x += 0.3) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2, r = i % 2 ? 0.02 : 0.05; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); g.fill(); }
});
const dentTex = () => canvasTex("dent5", 1.2, 1.2, 400, (g) => {
  // 3º passe (2ª rodada): a marca é a SILHUETA da cabeça do herói — círculo + topete em raio num desenho só, afundada (escura
  // por dentro, borda clara onde a luz bate) e poucas rachaduras curtas embaixo (as compridas liam como patas de inseto)
  // o topete é o mesmo raio do herói (heroi.tsx · bolt), 1,6×, inclinado como no boneco
  const B: [number, number][] = [[-0.05, 0.02], [0.015, -0.15], [-0.035, -0.14], [0.06, -0.33], [0.045, -0.18], [0.1, -0.19], [0.035, 0.02]];
  const sil = () => { g.beginPath(); g.arc(0, 0.08, 0.27, 0, Math.PI * 2); g.moveTo(0, 0); g.save(); g.translate(0.0, -0.13); g.rotate(0.12);
    B.forEach(([x, y], i) => (i ? g.lineTo(x * 1.6, y * 1.6) : g.moveTo(x * 1.6, y * 1.6))); g.closePath(); g.restore(); };
  g.save(); g.translate(0.025, 0.025); sil(); g.fillStyle = "rgba(255,250,225,0.95)"; g.fill(); g.restore();
  sil(); const gr = g.createRadialGradient(-0.04, 0.12, 0.02, 0, 0.08, 0.34); gr.addColorStop(0, "rgba(35,26,64,0.97)"); gr.addColorStop(1, "rgba(80,66,120,0.95)"); g.fillStyle = gr; g.fill();
  g.lineWidth = 0.02; g.strokeStyle = "rgba(15,10,30,0.95)"; g.stroke();
  g.strokeStyle = "rgba(15,10,30,0.9)"; g.lineCap = "round"; g.lineWidth = 0.014;
  for (const [a, l] of [[0.6, 0.1], [1.6, 0.13], [2.5, 0.09]] as [number, number][]) { g.beginPath(); g.moveTo(Math.cos(a) * 0.27, 0.08 + Math.sin(a) * 0.27); g.lineTo(Math.cos(a + 0.08) * (0.27 + l), 0.08 + Math.sin(a + 0.08) * (0.27 + l)); g.stroke(); }
});
const blanketTex = () => canvasTex("blanket", 2, 2, 120, (g) => {
  g.fillStyle = "#f08a2b"; g.fillRect(-1, -1, 2, 2); g.fillStyle = "#ffd166";
  for (let y = -1; y < 1; y += 0.25) for (let x = -1; x < 1; x += 0.25) if ((Math.round(x * 4) + Math.round(y * 4)) % 2 === 0) g.fillRect(x, y, 0.25, 0.25);
});
const winSkyTex = (night: boolean) => canvasTex(`winsky-${night}`, 4, 3, 60, (g) => {
  const gr = g.createLinearGradient(0, -1.5, 0, 1.5);
  if (night) { gr.addColorStop(0, "#10164a"); gr.addColorStop(1, "#3a3d8a"); } else { gr.addColorStop(0, "#7ab8f0"); gr.addColorStop(0.6, "#ffd9a8"); gr.addColorStop(1, "#ffb37a"); }
  g.fillStyle = gr; g.fillRect(-2, -1.5, 4, 3);
  if (night) { g.fillStyle = "#fff6c8"; g.beginPath(); ell(g, 1.1, -0.8, 0.22, 0.22); g.fill(); g.fillStyle = "#ffffff"; const r = rng(2); for (let i = 0; i < 30; i++) { g.beginPath(); ell(g, -2 + r() * 4, -1.5 + r() * 2, 0.015, 0.015); g.fill(); } }
  else { g.fillStyle = "#fff2c0"; g.beginPath(); ell(g, -0.9, 0.6, 0.35, 0.35); g.fill(); }
  g.fillStyle = night ? "#20245a" : "#8fb87a"; g.fillRect(-2, 0.9, 4, 0.6);
  g.fillStyle = night ? "#2a2f6a" : "#e7b98f"; for (let i = 0; i < 5; i++) g.fillRect(-1.9 + i * 0.85, 0.3 - (i % 2) * 0.3, 0.6, 1.2);
});
/** parede com um vão (janela ou porta): quatro caixas em volta do buraco */
const WallHole: React.FC<{ w: number; h: number; hole: [number, number, number, number]; m: THREE.Material; t?: number }> = ({ w, h, hole: [hx, hy, hw, hh], m, t = 0.12 }) => (
  <group>
    <mesh material={m} position={[(-w / 2 + hx - hw / 2) / 2, h / 2, 0]} receiveShadow castShadow><boxGeometry args={[hx - hw / 2 + w / 2, h, t]} /></mesh>
    <mesh material={m} position={[(w / 2 + hx + hw / 2) / 2, h / 2, 0]} receiveShadow castShadow><boxGeometry args={[w / 2 - hx - hw / 2, h, t]} /></mesh>
    <mesh material={m} position={[hx, (hy - hh / 2) / 2, 0]} receiveShadow><boxGeometry args={[hw, hy - hh / 2, t]} /></mesh>
    <mesh material={m} position={[hx, (h + hy + hh / 2) / 2, 0]} receiveShadow><boxGeometry args={[hw, h - hy - hh / 2, t]} /></mesh>
  </group>
);
export const WIN: V3 = [ROOM.w / 2, 1.55, -0.2]; // 2º passe: mais alta (a cara do gigante aparece nela) // centro da janela (na parede da direita)
export const DOOR: V3 = [-ROOM.w / 2, 1.0, 0.6]; // centro da porta (na parede da esquerda)
export const Bedroom: React.FC<{ night?: number; dent?: number; exterior?: boolean; front?: boolean }> = ({ night = 0, dent = 0, exterior = false, front = false }) => {
  const wp = React.useMemo(() => new THREE.MeshStandardMaterial({ map: wallpaperTex(), roughness: 0.95 }), []);
  const outer = React.useMemo(() => std("#f5d6a8"), []);
  const bl = React.useMemo(() => new THREE.MeshStandardMaterial({ map: blanketTex(), roughness: 0.95 }), []);
  const sky = React.useMemo(() => new THREE.MeshBasicMaterial({ map: winSkyTex(night > 0.5), fog: false, toneMapped: false }), [night > 0.5]);
  const dm = React.useMemo(() => new THREE.MeshBasicMaterial({ map: dentTex(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), []);
  const { w, d, h } = ROOM;
  return (
    <group>
      {exterior ? <Sky top="#4f9ee8" mid="#9fd0fb" bottom="#ffe2c0" /> : null}
      {exterior ? <Bx s={[200, 0.1, 200]} p={[0, -0.06, 0]} c="#86bf6a" /> : null}
      <Bx s={[w + 4, 0.06, d + 0.4]} p={[-1.6, -0.03, 0]} c="#c99a6a" />
      {/* chão de tacos + tapete */}
      <RB s={[1.6, 0.012, 1.1]} p={[-0.2, 0.006, 0.35]} c="#8a5cd6" r={0.005} sh={false} />
      {/* parede do fundo e da frente (a da frente só aparece de fora) */}
      <mesh material={wp} position={[0, h / 2, -d / 2]} receiveShadow><boxGeometry args={[w, h, 0.12]} /></mesh>
      {front ? <mesh material={wp} position={[0, h / 2, d / 2]}><boxGeometry args={[w, h, 0.12]} /></mesh> : null}
      {exterior ? <><mesh material={outer} position={[0, h / 2, -d / 2 - 0.07]}><boxGeometry args={[w + 0.14, h, 0.02]} /></mesh>
        <mesh material={outer} position={[0, h / 2, d / 2]} castShadow><boxGeometry args={[w + 0.14, h, 0.12]} /></mesh>
        <mesh material={outer} position={[-w / 2 - 0.07, h / 2, 0]}><boxGeometry args={[0.02, h, d]} /></mesh></> : null}
      <group position={[w / 2, 0, 0]} rotation={[0, -Math.PI / 2, 0]}><WallHole w={d} h={h} hole={[0.2, WIN[1], 0.9, 0.85]} m={exterior ? outer : wp} /></group>
      <group position={[-w / 2, 0, 0]} rotation={[0, Math.PI / 2, 0]}><WallHole w={d} h={h} hole={[-DOOR[2], 1.0, 0.85, 2.0]} m={wp} /> {/* 2º passe: o vão bate com a porta (antes saía em z = −0,6) */}</group>
      {/* teto (baixo) com a marca */}
      <mesh material={std("#f7f2ea")} position={[0, h + 0.06, 0]} receiveShadow><boxGeometry args={[w + 0.2, 0.12, d + 0.2]} /></mesh>
      {dent > 0.01 ? <mesh material={dm} position={[0.2, h - 0.002, -0.55]} rotation={[Math.PI / 2, 0, 0]} scale={dent}><planeGeometry args={[1.2, 1.2]} /></mesh> : null}
      {/* janela: moldura, céu lá fora, cortina */}
      <group position={[w / 2 - 0.02, WIN[1], WIN[2]]}>
        {[[0, 0.45, 0.95, 0.06], [0, -0.45, 1.05, 0.08], [0.46, 0, 0.06, 0.9], [-0.46, 0, 0.06, 0.9], [0, 0, 0.9, 0.04]].map(([z, y, ww, hh], i) => <Bx key={i} s={[0.16, hh, ww]} p={[0, y, z]} c="#ffffff" />)}
        {exterior ? null : <mesh material={sky} position={[0.9, 0, 0]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[3, 2.2]} /></mesh>}
        {[-1, 1].map((s) => <RB key={s} s={[0.05, 1.1, 0.28]} p={[-0.08, 0.05, s * 0.62]} c="#e0473d" r={0.02} />)}
      </group>
      {/* porta aberta (folha girada para dentro do corredor) */}
      <group position={[-w / 2, 0, DOOR[2] - 0.42]} rotation={[0, -1.25, 0]}><RB s={[0.84, 1.98, 0.05]} p={[0.42, 0.99, 0]} c="#c47a3a" r={0.02} /></group>
      {/* corredor lá fora */}
      <group position={[-w / 2 - 1.1, 0, DOOR[2]]}>
        <mesh material={std("#f2e2c2")} position={[-1.1, h / 2, 0]}><boxGeometry args={[0.1, h, 6]} /></mesh>
        <mesh material={std("#f7f2ea")} position={[0, h + 0.05, 0]}><boxGeometry args={[2.4, 0.1, 6]} /></mesh>
        <RB s={[0.5, 0.7, 0.04]} p={[-1.03, 1.5, -1.2]} c="#86bf6a" r={0.02} />
        <RB s={[2.0, 0.01, 0.8]} p={[0, 0.005, 0]} c="#e0473d" r={0.004} sh={false} />
      </group>
      {/* cama: estrado, colchão, coberta xadrez, travesseiro */}
      <group position={[-0.55, 0, -0.75]}>
        <RB s={[1.05, 0.32, 2.0]} p={[0, 0.16, 0]} c="#c47a3a" r={0.04} />
        <RB s={[1.0, 0.18, 1.95]} p={[0, 0.41, 0]} c="#fbf6ee" r={0.07} />
        <mesh material={bl} position={[0, 0.52, 0.3]} castShadow receiveShadow><boxGeometry args={[1.08, 0.07, 1.35]} /></mesh>
        <RB s={[0.6, 0.14, 0.35]} p={[0, 0.56, -0.72]} c="#ffffff" r={0.06} />
        <RB s={[1.05, 0.7, 0.08]} p={[0, 0.55, -0.98]} c="#c47a3a" r={0.03} />
      </group>
      {/* criado-mudo, abajur, estante, pôster sem letra */}
      <RB s={[0.45, 0.5, 0.4]} p={[NIGHTSTAND[0], 0.25, NIGHTSTAND[2]]} c="#e9b330" r={0.03} />
      <Toon geo={G2.cyl} c="#ffffff" p={[NIGHTSTAND[0] + 0.12, 0.62, NIGHTSTAND[2] - 0.08]} s={[0.12, 0.2, 0.12]} />
      <RB s={[0.9, 0.06, 0.25]} p={[-0.2, 1.65, -d / 2 + 0.15]} c="#c47a3a" r={0.01} />
      {[0, 1, 2, 3, 4].map((i) => <RB key={i} s={[0.06, 0.22 + (i % 2) * 0.04, 0.16]} p={[-0.55 + i * 0.08, 1.8, -d / 2 + 0.15]} c={["#e0473d", "#3d7be0", "#f2c23a", "#2fb5a8", "#8a5cd6"][i]} r={0.01} />)}
      <Toon geo={G2.sph} c="#ffffff" p={[0.15, 1.78, -d / 2 + 0.16]} s={0.11} />
      <RB s={[0.6, 0.8, 0.02]} p={[1.0, 1.6, -d / 2 + 0.07]} c="#3a63c9" r={0.01} />
      <mesh position={[1.0, 1.62, -d / 2 + 0.085]} material={toon("#f2c23a")}><circleGeometry args={[0.18, 5]} /></mesh>
      {/* a casa por fora: telhado */}
      {exterior ? <mesh position={[0, h + 0.75, 0]} material={std("#c4553d", { flat: true })} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[3.4, 1.4, 4]} /></mesh> : null}
      {exterior ? <Tree p={[4.2, 0, -1.5]} s={1.1} /> : null}
      {exterior ? <Bx s={[0.12, 0.9, 6]} p={[4.9, 0.45, 0]} c="#ffffff" /> : null}
    </group>
  );
};
/** 3º passe: o corpo do herói deitado DEBAIXO da coberta (volume de corpo, não só a cabeça no travesseiro) e, se `arm`, o
 * braço caído pela beira da cama (manga verde-água, punho, luva) */
export const BedLump: React.FC<{ arm?: boolean; t?: number }> = ({ arm, t = 0 }) => {
  const bl = React.useMemo(() => new THREE.MeshStandardMaterial({ map: blanketTex(), roughness: 0.95 }), []);
  const br = 1 + 0.025 * Math.sin(t * 2.2);
  return (<group>
    <mesh material={bl} position={[-0.55, 0.555, -0.62]} scale={[0.5, 0.2 * br, 0.95]} castShadow receiveShadow><sphereGeometry args={[0.5, 24, 14]} /></mesh>
    <mesh material={bl} position={[-0.55, 0.57, -1.06]} scale={[0.62, 0.12 * br, 0.16]} castShadow><sphereGeometry args={[0.5, 20, 10]} /></mesh>
    {arm ? <group>
      <Toon geo={G2.cap} c="#1fb39c" p={[0.0, 0.4, -0.95]} r={[0, 0, 0.12]} s={[0.075, 0.28, 0.075]} />
      <Toon geo={G2.cyl} c="#138a79" p={[0.015, 0.25, -0.95]} r={[0, 0, 0.12]} s={[0.085, 0.04, 0.085]} />
      <Toon geo={G2.sph} c="#fbf8ff" p={[0.02, 0.19, -0.95]} s={[0.09, 0.1, 0.07]} />
    </group> : null}
  </group>);
};
/** braço gigante (moletom verde-água) saindo de uma janela; pé gigante (tênis branco) pela porta */
export const GiantArm: React.FC<{ p: V3; r?: V3; s?: number; wave?: number }> = ({ p, r, s = 1, wave = 0 }) => (
  <group position={p} rotation={r} scale={s}>
    <Toon geo={G2.cap} c="#17a38f" p={[0, 0.5, 0]} s={[0.24, 0.6, 0.24]} />
    <Toon geo={G2.cyl} c="#0d7466" p={[0, 1.02, 0]} s={[0.27, 0.12, 0.27]} />
    <group position={[0, 1.15, 0]} rotation={[0, 0, wave]}>
      <Toon geo={G2.sph} c="#fbf8ff" p={[0, 0.12, 0]} s={[0.3, 0.34, 0.2]} />
      <Toon geo={G2.sph} c="#fbf8ff" p={[0.14, 0.08, 0.02]} s={[0.1, 0.16, 0.1]} />
      {[-0.09, -0.03, 0.03, 0.09].map((x, i) => <Toon key={i} geo={G2.cap} c="#fbf8ff" p={[x * 1.1 - 0.01, 0.33 - Math.abs(x) * 0.5, 0]} r={[0, 0, -x * 1.5]} s={[0.065, 0.13, 0.065]} />)}
    </group>
  </group>
);
// 3º passe: tênis de perfil que se lê em 1 s no celular — sola vermelha, entressola, cabedal com bico, faixa laranja (o raio do
// herói), língua, cadarço em X e a barra da calça. Bico em +z.
export const GiantFoot: React.FC<{ p: V3; r?: V3; s?: number; shin?: boolean; pant?: string }> = ({ p, r, s = 1, shin = true, pant = "#4a3e7a" }) => (
  <group position={p} rotation={r} scale={s}>
    {shin ? <Toon geo={G2.cap} c={pant} p={[0, 0.65, -0.2]} r={[0.25, 0, 0]} s={[0.26, 0.55, 0.26]} /> : null}
    <Toon geo={G2.box} c="#e0473d" p={[0, 0.035, 0.04]} s={[0.4, 0.07, 0.98]} ol={1.04} />
    <Toon geo={G2.box} c="#f4f1ff" p={[0, 0.1, 0.04]} s={[0.41, 0.07, 0.99]} ol={1.04} />
    <RB s={[0.37, 0.36, 0.4]} p={[0, 0.3, -0.25]} c="#ffffff" r={0.11} />
    <RB s={[0.36, 0.18, 0.52]} p={[0, 0.2, 0.12]} c="#ffffff" r={0.08} />
    <Toon geo={G2.sph} c="#dcd7ee" p={[0, 0.17, 0.36]} s={[0.36, 0.17, 0.28]} ol={1.05} />
    {[-1, 1].map((x) => <Toon key={x} geo={G2.box} c="#ff9a3d" p={[x * 0.186, 0.22, -0.04]} r={[0.42, 0, 0]} s={[0.014, 0.075, 0.46]} ol={1.08} />)}
    <group position={[0, 0.33, 0.02]} rotation={[0.42, 0, 0]}>
      <Toon geo={G2.box} c="#e9e6f5" p={[0, 0, 0]} s={[0.2, 0.025, 0.42]} ol={1.06} />
      {[0, 1, 2, 3].map((i) => [-1, 1].map((d) => <Toon key={`${i}${d}`} geo={G2.box} c="#1a1530" p={[0, 0.02, -0.15 + i * 0.1]} r={[0, d * 0.45, 0]} s={[0.24, 0.025, 0.022]} noOl />))}
    </group>
    <RB s={[0.2, 0.2, 0.07]} p={[0, 0.5, -0.17]} rot={[-0.35, 0, 0]} c="#ffffff" r={0.03} />
    <Toon geo={G2.cyl} c={pant} p={[0, 0.56, -0.28]} s={[0.4, 0.18, 0.4]} ol={1.05} />
  </group>
);
/** pilha de livros (a foto da turma) e o livro mais chato da escola (cinza, grosso, sem título) */
export const Books: React.FC<{ p: V3; n?: number; ry?: number }> = ({ p, n = 6, ry = 0 }) => (
  <group position={p} rotation={[0, ry, 0]}>
    {Array.from({ length: n }, (_, i) => <RB key={i} s={[0.5 - (i % 3) * 0.04, 0.1, 0.36 - (i % 2) * 0.03]} p={[(i % 2 ? 0.02 : -0.02), 0.05 + i * 0.1, 0]} rot={[0, (i % 3 - 1) * 0.12, 0]}
      c={["#e0473d", "#3d7be0", "#f2c23a", "#2fb5a8", "#8a5cd6", "#86bf6a", "#f08a2b"][i % 7]} r={0.015} />)}
  </group>
);
export const BoringBook: React.FC<{ p: V3; r?: V3; s?: number; open?: number }> = ({ p, r, s = 1, open = 1 }) => (
  <group position={p} rotation={r} scale={s}>
    {[-1, 1].map((x) => <group key={x} rotation={[0, x * (Math.PI / 2 - open * 1.3), 0]}>
      <RB s={[0.32, 0.44, 0.05]} p={[x * 0.16, 0, 0]} c="#8e8e9a" r={0.01} />
      <RB s={[0.3, 0.42, 0.04]} p={[x * 0.16, 0, 0.03]} c="#fbf8ef" r={0.005} />
      {Array.from({ length: 7 }, (_, i) => <Bx key={i} s={[0.22, 0.008, 0.002]} p={[x * 0.16, 0.16 - i * 0.05, 0.051]} c="#b0aec0" sh={false} />)}
    </group>)}
  </group>
);
