// Coisas do TP15 que mais de uma cena usa: a louça de ferro, a bolha de sabão, a espuma, o gato que dorme no braço.
import React from "react";
import * as THREE from "three";
import { GEO, Traco, desenho } from "../v4/malha";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import { Caixa, Cano, P, Torno, geo } from "../pecas/formas";
import type { OpM } from "../pecas/materia";
import { CabecaBicho, GATO, Membro, Pata, Pel } from "../pecas/bichos/bichos";
import type { Cara } from "../pecas/bichos/rosto-bicho";
import { cabeca, planisferio } from "../pecas/bichos/cabeca";

type L = { p?: V3; r?: V3; s?: number; traco?: number };
const FE = "#565c6b", FO: OpM = { gasto: 1, sob: "#c9d2de", mancha: 0.6 };
/** prato de ferro fundido, Ø 0,25. Tudo de ferro é grosso: a borda tem 9 mm */
export const PratoFe: React.FC<L & { c?: string }> = ({ c = FE, traco = 0.6, ...l }) => <Torno pts={[[0, 0], [0.075, 0], [0.082, 0.004], [0.118, 0.022], [0.126, 0.026], [0.126, 0.036], [0.114, 0.034], [0.078, 0.014], [0, 0.012]]} rd={0.003} m="ferro" c={c} o={FO} traco={traco} {...l} />;
/** copo de ferro com alça, 0,11 de altura */
export const CopoFe: React.FC<L & { c?: string }> = ({ p, r, s = 1, c = FE, traco = 0.6 }) => <group position={p} rotation={r} scale={s}><Torno pts={[[0, 0], [0.036, 0], [0.04, 0.006], [0.044, 0.1], [0.047, 0.108], [0.038, 0.108], [0.034, 0.012], [0, 0.011]]} rd={0.003} m="ferro" c={c} o={FO} traco={traco} /><Cano pts={[[0.042, 0.085, 0], [0.072, 0.082, 0], [0.076, 0.05, 0], [0.066, 0.026, 0], [0.041, 0.024, 0]]} d={0.013} m="ferro" c={c} o={FO} traco={traco} /></group>;
/** colher de ferro, 0,24 de comprimento em +y, zero no meio do cabo; a concha em cima, de frente para +z */
export const ColherFe: React.FC<L & { c?: string }> = ({ p, r, s = 1, c = "#6a7080", traco = 0.6 }) => <group position={p} rotation={r} scale={s}><Cano pts={[[0, -0.12, 0], [0, -0.03, 0.003], [0, 0.055, 0]]} d={0.014} m="ferro" c={c} o={FO} traco={traco} /><P geo={geo("tp15-concha", () => { const g = new THREE.SphereGeometry(0.5, 28, 14, 0, PI * 2, 0, PI * 0.5); g.rotateX(-PI / 2); return g; })} p={[0, 0.088, 0.004]} s={[0.052, 0.076, 0.034]} m="ferro" c={c} o={{ ...FO, lado: THREE.DoubleSide }} traco={traco} /></group>;
/** frigideira de ferro, Ø 0,30, cabo em +x; zero no meio do fundo */
export const FrigideiraFe: React.FC<L & { c?: string }> = ({ p, r, s = 1, c = "#3f4452", traco = 0.7 }) => <group position={p} rotation={r} scale={s}><Torno pts={[[0, 0], [0.125, 0], [0.136, 0.006], [0.152, 0.05], [0.142, 0.05], [0.126, 0.014], [0, 0.013]]} rd={0.004} m="ferro" c={c} o={FO} traco={traco} /><Caixa s={[0.19, 0.016, 0.034]} p={[0.235, 0.046, 0]} r={[0, 0, 0.08]} rd={0.007} m="ferro" c={c} o={FO} traco={traco} /></group>;
/** o panelão de casa: Ø 0,46, 0,30 de altura, duas alças. `boca` para +y; zero no fundo */
export const PanelaFe: React.FC<L & { c?: string }> = ({ p, r, s = 1, c = "#464b5a", traco = 0.8 }) => <group position={p} rotation={r} scale={s}><Torno pts={[[0, 0], [0.18, 0], [0.205, 0.012], [0.226, 0.05], [0.23, 0.27], [0.244, 0.284], [0.244, 0.3], [0.222, 0.3], [0.212, 0.06], [0.19, 0.022], [0, 0.018]]} rd={0.006} m="ferro" c={c} o={{ ...FO, lado: THREE.DoubleSide }} traco={traco} />{[-1, 1].map((k) => <Cano key={k} pts={[[k * 0.228, 0.225, -0.05], [k * 0.285, 0.232, -0.044], [k * 0.29, 0.232, 0.044], [k * 0.228, 0.225, 0.05]]} d={0.02} m="ferro" c={c} o={FO} traco={traco} />)}</group>;
/** pilha de louça suja de ferro, `n` peças; `bal` entorta de lado (m no topo). Devolve pela `alturaPilha` onde fica o topo */
const PECA = (i: number) => (i % 7 === 6 ? "panela" : i % 5 === 3 ? "copo" : i % 6 === 4 ? "frigideira" : "prato"), ALT: Record<string, number> = { panela: 0.3, copo: 0.108, frigideira: 0.054, prato: 0.027 };
export const alturaPilha = (n: number) => Array.from({ length: n }, (_, i) => ALT[PECA(i)]).reduce((a, b) => a + b, 0);
export const PilhaFe: React.FC<L & { n?: number; bal?: number; semPanela?: boolean }> = ({ p, r, s = 1, n = 16, bal = 0, traco }) => { let y = 0; const H = alturaPilha(n) || 1; return <group position={p} rotation={r} scale={s}>{Array.from({ length: n }, (_, i) => { const q = PECA(i), y0 = y; y += ALT[q]; const k = (y0 / H) ** 1.6, at: V3 = [bal * k + 0.014 * (rnd(i * 3.1) - 0.5), y0, 0.014 * (rnd(i * 5.3) - 0.5)], ry = rnd(i * 7.7) * 6, rz = -0.5 * bal * k; return <group key={i} position={at} rotation={[0, 0, rz]}><group rotation={[0, ry, 0]}>{q === "panela" ? <PanelaFe s={0.62} traco={traco} /> : q === "copo" ? <CopoFe traco={traco} /> : q === "frigideira" ? <FrigideiraFe s={0.85} traco={traco} /> : <PratoFe c={i % 2 ? FE : "#6a6f7e"} traco={traco} />}</group></group>; })}</group>; };

// ---------------- a bolha de sabão ----------------
let bolhaM: THREE.Material[] | undefined;
const brilhoT = () => desenho("tp15-bolha", 1, 1, 256, (g) => { const d = g.createRadialGradient(0, 0, 0.3, 0, 0, 0.5); d.addColorStop(0, "rgba(255,255,255,0)"); d.addColorStop(0.62, "rgba(190,232,255,0.16)"); d.addColorStop(0.8, "rgba(255,170,225,0.42)"); d.addColorStop(0.9, "rgba(150,240,235,0.62)"); d.addColorStop(0.97, "rgba(255,255,255,0.95)"); d.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = d; g.beginPath(); g.arc(0, 0, 0.5, 0, 7); g.fill(); g.strokeStyle = "rgba(255,255,255,.95)"; g.lineCap = "round"; g.lineWidth = 0.05; g.beginPath(); g.arc(0, 0, 0.36, 3.5, 4.5); g.stroke(); g.lineWidth = 0.035; g.beginPath(); g.arc(0, 0, 0.36, 0.5, 0.95); g.stroke(); g.fillStyle = "#ffffff"; g.beginPath(); g.arc(-0.2, -0.2, 0.035, 0, 7); g.fill(); });
/** bolha de raio `s`/2 virada para a câmera. `poc` 0..1 estoura (some em anel e gotinhas); `treme` 0..1 ondula */
export const Bolha: React.FC<{ p: V3; s?: number; t: number; cam: V3; poc?: number; treme?: number; seed?: number }> = ({ p, s = 0.09, t, cam, poc = 0, treme = 0, seed = 0 }) => { bolhaM ??= [new THREE.MeshBasicMaterial({ map: brilhoT(), transparent: true, depthWrite: false, toneMapped: false })]; if (poc >= 1) return null;
  const w = 0.04 * Math.sin(t * 5 + seed) + 0.16 * treme * Math.sin(t * 27), olha = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(new THREE.Vector3(...cam), new THREE.Vector3(...p), new THREE.Vector3(0, 1, 0)));
  return <group position={p} quaternion={olha}>{poc <= 0 ? <mesh geometry={geo("tp15-quad", () => new THREE.PlaneGeometry(1, 1))} material={bolhaM[0]} scale={[s * 1.06 * (1 + w), s * 1.06 * (1 - w), 1]} renderOrder={12} /> : Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * 2 * PI, d = s * (0.5 + 0.9 * poc); return <mesh key={i} geometry={GEO.sphL} position={[d * Math.cos(a), d * Math.sin(a) - 0.3 * s * poc * poc, 0]} scale={s * 0.12 * (1 - poc)}><meshBasicMaterial color="#e8fbff" toneMapped={false} /></mesh>; })}</group>; };
/** punhado de espuma: bolinhas que cobrem uma elipse `s` [larg, alt, prof]; `n` bolhas */
export const EspumaL: React.FC<{ p: V3; s?: V3; n?: number; t: number; seed?: number }> = ({ p, s = [0.4, 0.08, 0.2], n = 46, t, seed = 0 }) => <group position={p}>{Array.from({ length: n }, (_, i) => { const a = rnd(i * 2.3 + seed) * 2 * PI, r = Math.sqrt(rnd(i * 5.9 + seed)), k = 1 - 0.6 * r, d = mix(0.022, 0.058, rnd(i * 9.1 + seed)) * (1 + 0.04 * Math.sin(t * 2 + i)); return <mesh key={i} geometry={GEO.sphL} position={[0.5 * s[0] * r * Math.cos(a), s[1] * k * rnd(i * 4.4 + seed), 0.5 * s[2] * r * Math.sin(a)]} scale={d} castShadow receiveShadow><meshStandardMaterial color={i % 4 ? "#ffffff" : "#e6f4ff"} roughness={0.35} /></mesh>; })}</group>;

// ---------------- o gato ----------------
/** o gato da casa largado de barriga, feito pano, em cima de um braço. Zero = o ponto da barriga que encosta; a cabeça vai para +x. `s` 0,2 = 0,42 m de ponta a ponta. `f` = cara (padrão: dormindo) */
export const GatoDorme: React.FC<{ p: V3; ry?: number; r?: V3; s?: number; t: number; f?: Cara; ergue?: number; /** cabeça para o lado (rad) */ vira?: number }> = ({ p, ry = 0, r, s = 0.2, t, f, ergue = 0, vira = 0 }) => { const e = GATO, C = cabeca(e.cab), resp = 0.045 * Math.sin(t * 2.1), tCo = planisferio(`${e.tex}-corpo`, e.cor, ({ mancha, pelo }: any) => { mancha(0, -0.15, 0.62, 1.0, e.barriga); pelo(500, "rgba(255,255,255,0.22)", 0.03, 0.004); pelo(300, "rgba(60,20,60,0.13)", 0.03, 0.004); }), tCab = planisferio(e.tex, e.cor, e.pinta), cara: Cara = f ?? { palp: 1, sorri: 0.6 };
  return <Traco.Provider value={0.017 * s}><group position={p} rotation={r ?? [0, ry, 0]} scale={s}><group rotation={[0, PI / 2, 0]}>
    <Pel e={e} geo={GEO.sphM} c="#ffffff" map={tCo} p={[0, 0.36 + 0.3 * resp, -0.12]} s={[0.88, 0.7 + resp, 1.34]} />
    {[-1, 1].map((k) => <React.Fragment key={k}><Pel e={e} geo={GEO.sphM} c={e.cor} p={[k * 0.34, 0.24, -0.5]} s={[0.36, 0.48, 0.62]} /><Pata p={[k * 0.42, 0.02, -0.26]} r={[0.2, k * 0.2, 0]} s={0.25} c={e.pata} e={e} />
      <Membro a={[k * 0.3, 0.36, 0.34]} b={[k * 0.38, -0.02, 0.62]} polo={[k * 0.1, 0.05, 0.1]} r={0.1} r2={0.085} c={e.cor} e={e} L={0.8} /><Pata p={[k * 0.38, -0.06, 0.64]} r={[0.7, 0, 0]} s={0.23} c={e.pata} e={e} /></React.Fragment>)}
    <Membro a={[0, 0.2, -0.74]} b={[0.62, 0.02 + 0.05 * Math.sin(t * 1.3), -0.62]} polo={[0.1, 0, -0.5]} r={0.075} r2={0.06} c={e.corE} e={e} />
    <group position={[0, 0.42 + 0.35 * ergue + 0.4 * resp, 0.56]} rotation={[0.12 - 0.2 * ergue, vira, 0.12 * (1 - ergue)]} scale={0.94}><CabecaBicho e={e} C={C} tex={tCab} f={cara} ore={0.1 * Math.max(0, Math.sin(t * 0.9) - 0.93) * 14} t={t} /></group>
  </group></group></Traco.Provider>; };
void cl; void sm;
