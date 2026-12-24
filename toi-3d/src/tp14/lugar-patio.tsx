// O pátio da escola no recreio (TP14, cena 3): a frente da escola, a quadra dos pequenos no gramado da direita (gol de giz na parede) e a mesa de pedra que racha.
// Zero no meio da porta, frente = +z; muro em z 7. A mesa fica em `MESA_P`, com um banco de cada lado (x ±0,62).
import React from "react";
import * as THREE from "three";
import { G } from "../paint";
import { GEO, desenho } from "../v4/malha";
import { Arbusto, Arvore, Casa, Ceu, Morro, NuvemFofa } from "../v4/mundo";
import { Sol } from "../v4/luz";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import { EscolaFora } from "../pecas/cantina/escola-fora";
import { Caixa, Chapa, Copias, P, Torno, geo, superficie } from "../pecas/formas";
import { Ambiente } from "../pecas/luz";

export const MESA_P: V3 = [3.7, 0.02, 4.0];
export const TAMPO_P = 0.72;
/** o meio da quadra, na frente do gol de giz */
export const QUADRA: V3 = [4.0, 0.02, 2.6];
export const LuzPatio: React.FC<{ alvo: V3; r?: number }> = ({ alvo, r = 5 }) => <><Sol alvo={alvo} r={r} dir={[0.55, 1, 0.7]} /><Ambiente a="manha" /></>;

const LG = 0.74, FD = 0.8, Q = 0.066;
/** a beirada da rachadura: a mesma linha torta dos dois lados */
const RACHA: [number, number][] = [[0.02, -0.4], [-0.035, -0.29], [0.03, -0.2], [-0.02, -0.08], [0.045, 0.02], [-0.01, 0.13], [0.035, 0.24], [-0.03, 0.33], [0.01, 0.4]];
const meio = (s: 1 | -1): [number, number][] => { const X = (s * LG) / 2; return s > 0 ? [...RACHA.map(([x, z]) => [x, z] as [number, number]), [X, FD / 2], [X, -FD / 2]] : [...[...RACHA].reverse().map(([x, z]) => [x, z] as [number, number]), [X, -FD / 2], [X, FD / 2]]; };
const riscoT = () => desenho("tp14-risco", 0.2, 0.82, 900, (g: G) => { g.strokeStyle = "rgba(70,52,60,0.95)"; g.lineWidth = 0.007; g.lineJoin = "round"; g.beginPath(); RACHA.forEach(([x, z], i) => (i ? g.lineTo(x, z) : g.moveTo(x, z))); g.stroke(); g.lineWidth = 0.003; for (const [i, dx, dz] of [[2, 0.05, 0.04], [4, 0.055, -0.03], [6, -0.05, 0.03]] as const) { g.beginPath(); g.moveTo(RACHA[i][0], RACHA[i][1]); g.lineTo(RACHA[i][0] + dx, RACHA[i][1] + dz); g.stroke(); } });
/** a mesa de pedra do recreio. `racha` 0..1 = o risco corre pelo tampo · `abre` 0..1 = as duas metades caem para fora, devagar */
export const MesaRacha: React.FC<{ p?: V3; racha?: number; abre?: number; t?: number }> = ({ p = MESA_P, racha = 0, abre = 0 }) => { const casas = (s: number) => Array.from({ length: 64 }, (_, i) => i).filter((i) => (((i % 8) - 3.5) * s > 0) && i !== 23 && i !== 58);
  return (<group position={p}>
    {([-1, 1] as const).map((s) => <group key={s} position={[s * 0.36 * abre, 0, 0]}><group position={[s * (LG / 2) * 0, 0, 0]} rotation={[0, 0, 0]}>
      <group position={[s * 0.16, TAMPO_P - 0.09, 0]} rotation={[0, 0.05 * s * abre, -s * 0.62 * abre]}><group position={[-s * 0.16, 0.09 - 0.0375, 0]}>
        <group rotation={[PI / 2, 0, 0]}><Chapa pts={meio(s)} e={0.075} ch={0.008} rd={0.006} m="concreto" c="#d8cdbd" o={{ gasto: 1, mancha: 1, lasca: 0.2, sem: 2 }} /></group>
        {casas(s).map((i) => { const x = i % 8, z = Math.floor(i / 8); return <P key={i} geo={geo("tp14-casa", () => new THREE.BoxGeometry(Q - 0.004, 0.007, Q - 0.004))} p={[(x - 3.5) * Q, 0.0385 + 0.0012 * rnd(i), (z - 3.5) * Q]} r={[0.012 * (rnd(i * 3) - 0.5), 0.03 * (rnd(i * 5) - 0.5), 0]} m="azulejo" c={(x + z) % 2 ? ["#2f7f86", "#2a747c", "#37898e"][i % 3] : ["#fff3da", "#f6e6c6", "#fbeed2"][i % 3]} o={{ gasto: 0.6 }} sh={false} />; })}
      </group></group>
      {/* o pé também se parte: metade para cada lado */}<group position={[s * 0.02 * abre, 0, 0]} rotation={[0, 0, -s * 0.1 * abre]}><P geo={superficie(`tp14-pe${s}`, (u, v) => { const R: [number, number][] = [[0.3, 0], [0.29, 0.05], [0.17, 0.09], [0.12, 0.2], [0.115, 0.46], [0.2, 0.58], [0.34, 0.645]], k = v * (R.length - 1), i = Math.min(R.length - 2, Math.floor(k)), f = k - i, r = mix(R[i][0], R[i + 1][0], f), y = mix(R[i][1], R[i + 1][1], f), a = -PI / 2 + u * PI; return [s * r * Math.cos(a), y, r * Math.sin(a)]; }, 20, 18)} m="granilite" c="#cdbfae" o={{ gasto: 1, mancha: 1, lado: THREE.DoubleSide }} />{abre > 0.02 ? <Caixa s={[0.012, 0.56, 0.2]} p={[s * 0.008, 0.33, 0]} rd={0.004} m="gesso" c="#b9a796" /> : null}</group>
    </group></group>)}
    {racha > 0 && abre < 0.05 ? <mesh position={[0, TAMPO_P + 0.0065, -FD / 2 + (FD / 2) * racha]} rotation={[-PI / 2, 0, 0]} scale={[0.2, 0.82 * racha, 1]} material={riscoM(racha)} renderOrder={4}><planeGeometry args={[1, 1]} /></mesh> : null}
    {[-1, 1].map((k) => <group key={k} position={[k * 0.62, 0, 0]}><Torno pts={[[0, 0], [0.17, 0], [0.165, 0.03], [0.1, 0.07], [0.085, 0.3], [0.14, 0.38], [0.215, 0.392], [0.222, 0.41], [0.215, 0.436], [0.19, 0.442], [0, 0.434]]} rd={0.012} m="concreto" c={k < 0 ? "#d3c7b6" : "#cdbda8"} o={{ gasto: 1, mancha: 1, sem: k + 3 }} /></group>)}
  </group>); };
const RM = new Map<number, THREE.MeshBasicMaterial>();
/** o risco aparece de trás para a frente: a textura é cortada junto */
const riscoM = (k: number) => { const q = Math.round(k * 20) / 20; let m = RM.get(q); if (!m) { const t = riscoT().clone(); t.repeat.set(1, q); t.offset.set(0, 1 - q); t.needsUpdate = true; m = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -3 }); RM.set(q, m); } return m; };

const linhaT = () => desenho("tp14-quadra", 5.6, 4.6, 260, (g: G) => { g.strokeStyle = "rgba(255,253,240,0.9)"; g.lineCap = "round"; const L = (P: [number, number][]) => { for (let i = 1; i < P.length; i++) for (let k = 0; k < 40; k++) { const u = k / 40, x = mix(P[i - 1][0], P[i][0], u), y = mix(P[i - 1][1], P[i][1], u); if (rnd(i * 53 + k) < 0.12) continue; g.globalAlpha = 0.55 + 0.4 * rnd(k * 3 + i); g.lineWidth = 0.05 + 0.02 * rnd(k + i); g.beginPath(); g.moveTo(x, y); g.lineTo(mix(P[i - 1][0], P[i][0], u + 0.03), mix(P[i - 1][1], P[i][1], u + 0.03)); g.stroke(); } }; L([[-2.6, -2.1], [-2.6, 2.1], [2.6, 2.1], [2.6, -2.1]]); L([[-1.3, -2.1], [-1.3, -1.1], [1.3, -1.1], [1.3, -2.1]]); L(Array.from({ length: 17 }, (_, i): [number, number] => [0.7 * Math.cos((i / 16) * 2 * PI), 0.7 + 0.7 * Math.sin((i / 16) * 2 * PI)])); g.globalAlpha = 1; });
const linhaM = (() => { let m: THREE.Material | null = null; return () => (m ??= new THREE.MeshStandardMaterial({ map: linhaT(), transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -4 })); })();
/** a cerca de ripas do fundo do pátio (x 8,1): cada ripa pende para um lado, e uma foi trocada */
const ripaG = () => geo("tp14-ripa", () => { const f = new THREE.Shape([[-0.045, 0], [0.045, 0], [0.045, 0.66], [0, 0.74], [-0.045, 0.66]].map(([x, y]) => new THREE.Vector2(x, y))); return new THREE.ExtrudeGeometry(f, { depth: 0.022, bevelEnabled: true, bevelSize: 0.005, bevelThickness: 0.005, bevelSegments: 1 }); });
const CercaPatio: React.FC = () => <group position={[8.1, 0, 0]} rotation={[0, -PI / 2, 0]}><Copias geo={ripaG()} ms={Array.from({ length: 104 }, (_, i) => [[-7.9 + i * 0.152, 0.02 + 0.02 * rnd(i), 0], [0, 0, 0.05 * (rnd(i * 3) - 0.5)], [1, 0.96 + 0.08 * rnd(i * 5), 1]] as [V3, V3, V3])} m="madeiraPintada" c="#fff6e8" o={{ gasto: 1, lasca: 0.6, varia: 1 }} />{[0.2, 0.52].map((y) => <Caixa key={y} s={[15.9, 0.07, 0.03]} p={[0, y, -0.03]} rd={0.008} m="madeiraPintada" c="#f4e6d2" o={{ gasto: 1 }} />)}</group>;
/** o pátio inteiro. `mesa` = estado da mesa de pedra; null = sem mesa */
export const Patio14: React.FC<{ t: number; mesa?: { racha?: number; abre?: number } | null }> = ({ t, mesa = {} }) => (<>
  <Ceu t={t} nuvens={false} /><NuvemFofa p={[-9 + 0.05 * t, 13, -26]} s={2.6} n={1} /><NuvemFofa p={[12, 16, -32]} s={3.4} n={2} />
  <mesh rotation={[-PI / 2, 0, 0]} position={[0, -0.16, 0]} receiveShadow><planeGeometry args={[80, 80, 16, 16]} /><meshLambertMaterial color="#8fcf74" /></mesh>
  <EscolaFora t={t} abre={0.8} />
  <mesh position={[QUADRA[0] + 0.1, 0.014, QUADRA[2] - 0.1]} rotation={[-PI / 2, 0, 0]} material={linhaM()} renderOrder={2} receiveShadow><planeGeometry args={[5.6, 4.6]} /></mesh>
  {/* o fim do pátio à direita: as árvores e a sebe que fecham o horizonte */}{[[9.6, -1.2, 1.35], [11.4, 1.6, 1.6], [12.6, -4.6, 1.75], [10.4, 4.6, 1.3], [15.2, -0.6, 1.9], [9.2, -6.2, 1.5]].map(([x, z, k], i) => <Arvore key={i} p={[x, -0.1, z]} s={k} n={i + 3} t={t} />)}{[[8.8, 0.4, 1.2], [8.9, 2.6, 1.05], [8.8, -2.6, 1.3], [9.6, 6.2, 1.2], [8.9, -4.8, 1.15], [9.4, 3.6, 0.9]].map(([x, z, k], i) => <Arbusto key={i} p={[x, -0.12, z]} s={k} flor={["#ff8fb4", "#ffd23f", "#ffffff", "#ff8a5c"][i % 4]} />)}
  <CercaPatio />{[[17.4, -9.5, 1.5, "#ffd9a0", "#e8694a"], [18.6, -3.6, 1.7, "#bfe3ff", "#c9553c"], [17.6, 2.2, 1.45, "#ffc7dc", "#e8694a"], [18.8, 7.8, 1.6, "#ffe98f", "#5a86c9"]].map(([x, z, k, c, tel], i) => <Casa key={i} p={[x as number, -0.15, z as number]} s={k as number} c={c as string} tel={tel as string} ry={-PI / 2 + 0.1 * (i - 1.5)} />)}
  <group position={[50, -5, -8]} rotation={[0, -PI / 2, 0]}><Morro p={[0, 0, 0]} s={0.55} casas={14} seed={3} /></group>
  {mesa ? <MesaRacha {...mesa} t={t} /> : null}</>);

const gomosT = () => desenho("tp14-bola", 1, 0.5, 300, (g: G) => { ["#ff4f3f", "#fff6e6", "#2f7df0", "#ffc42e", "#fff6e6", "#38b86a"].forEach((c, i) => { g.fillStyle = c; g.fillRect(-0.5 + i / 6, -0.25, 1 / 6 + 0.002, 0.5); }); g.fillStyle = "#fff6e6"; g.fillRect(-0.5, -0.25, 1, 0.035); g.fillRect(-0.5, 0.215, 1, 0.035); });
/** a bola dos pequenos (diâmetro 0,24), a mesma que a árvore não devolveu */
export const Bola14: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r = [0.4, 0.3, 0.2], s = 0.24 }) => <P geo={geo("tp14-bola", () => new THREE.SphereGeometry(0.5, 30, 20))} p={p} r={r} s={s} m="borracha" c="#ffffff" o={{ map: gomosT(), r: [0.35, 0.6], cf: 0.1 }} />;
void GEO; void cl; void sm;
