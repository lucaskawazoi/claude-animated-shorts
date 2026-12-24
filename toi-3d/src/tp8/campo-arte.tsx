// TP8 · ARTE 2 do que sobrou ao ar livre: a marca de quem sentou ali (17), a água que sobe quando o pé cai (12), o tufo que pega fogo (6.12), o raio solto na pedra (11) e o pé que dobrou a esquina (7.10).
import React from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { G } from "../paint";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import { Seg, Traco, desenho } from "../v4/malha";
import { LIA } from "../elenco/gente";
import { Copias, P, geo, superficie } from "../pecas/formas";
import { mat } from "../pecas/materia";
import { Chama } from "../pecas/parque/lampiao";
import { GotaArte, espumaG, espumaM } from "./agua-arte";
import { RaioA } from "./medos-arte2";
import { copaG } from "./morro-arte";
import { Puf8 } from "./soltas-arte";

type Lote = [V3, V3, V3, string][];
const DUPLO = THREE.DoubleSide;
/** tufo de capim: nove lâminas curvas, raiz junta; altura 1 */
const tufoG = (k: number) => geo(`tp8-capim${k}`, () => mergeGeometries(Array.from({ length: 9 }, (_, i) => { const a = i * 2.4 + k, h = 0.6 + 0.4 * rnd(i * 7 + k), t = 0.18 + 0.34 * rnd(i * 3 + k), w = 0.05 + 0.03 * rnd(i * 5), p: number[] = [], ix: number[] = [], N = 5; for (let j = 0; j <= N; j++) { const u = j / N, r = 0.03 + t * u * u, y = h * (u - 0.18 * u * u * u), e = w * (1 - u * u); for (const s of [-1, 1]) p.push(r * Math.cos(a) - s * e * Math.sin(a), y, r * Math.sin(a) + s * e * Math.cos(a)); if (j < N) { const b = j * 2; ix.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g; })));

// ---------------- a marca no morro (17)
/** capim amassado em redemoinho, com as duas covas de quem sentou; verde de novo na beirada */
const marcaT = () => desenho("tp8-marca", 2.24, 2.24, 460, (g: G) => { g.fillStyle = "#6f9a4a"; g.fillRect(-1.12, -1.12, 2.24, 2.24);
  const q = g.createRadialGradient(0, 0, 0, 0, 0, 1.0); q.addColorStop(0, "#cdb873"); q.addColorStop(0.82, "#c3b269"); q.addColorStop(0.94, "#9aa854"); q.addColorStop(1, "rgba(111,154,74,0)"); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1.0, 0, 2 * PI); g.fill();
  for (let i = 0; i < 5200; i++) { const r = 1.1 * Math.sqrt(rnd(i * 3)), a = 2 * PI * rnd(i * 7), L = 0.04 + 0.05 * rnd(i), dentro = r < 0.9, d = a + PI / 2 + (dentro ? 0.35 : 1.3) + 0.4 * (rnd(i * 11) - 0.5), x = r * Math.cos(a), y = r * Math.sin(a); g.strokeStyle = dentro ? ["rgba(232,214,144,0.5)", "rgba(150,132,66,0.5)", "rgba(178,176,92,0.5)"][i % 3] : ["rgba(134,186,86,0.6)", "rgba(74,116,54,0.6)", "rgba(170,204,96,0.5)"][i % 3]; g.lineWidth = 0.006 + 0.005 * rnd(i * 5); g.beginPath(); g.moveTo(x, y); g.lineTo(x + L * Math.cos(d), y + L * Math.sin(d)); g.stroke(); }
  g.filter = "blur(14px)"; for (const z of [-0.34, 0.34]) { g.fillStyle = "rgba(120,98,48,0.55)"; g.beginPath(); g.ellipse(0.12, z, 0.44, 0.3, 0, 0, 2 * PI); g.fill(); } g.filter = "none"; });
const covaY = (x: number, z: number) => -0.05 * Math.exp(-(((x - 0.12) / 0.36) ** 2) - (((Math.abs(z) - 0.34) / 0.24) ** 2));
export const MarcaArte: React.FC<{ p: V3; r: number }> = React.memo(({ p, r }) => {
  const chao = superficie("tp8-marca-g", (u, v) => { const a = u * 2 * PI, q = v * 1.12, x = q * Math.cos(a), z = q * Math.sin(a); return [x, 0.042 + covaY(x, z) + 0.05 * Math.exp(-(((q - 0.97) / 0.06) ** 2)) * (1 + 0.5 * Math.sin(a * 9 + 1.7 * Math.sin(a * 4))) - 0.1 * sm(1.0, 1.12, q) + 0.004 * Math.sin(a * 23) * v, z]; }, 128, 44);
  const [T, C, F] = React.useMemo(() => { const t: Lote[] = [[], []], c: Lote[] = [[], [], []], f: Lote = []; for (let i = 0; i < 420; i++) { const beira = i < 290, a = i * 2.39996, q = beira ? 0.95 + 0.14 * rnd(i) : 0.84 * Math.sqrt(rnd(i * 3)), h = (beira ? 0.1 : 0.05) * (0.6 + 0.8 * rnd(i * 7)), x = q * Math.cos(a), z = q * Math.sin(a), deita = beira ? 0.2 : 0.7; t[i % 2].push([[x, 0.03 + covaY(x, z) + (beira ? 0.03 : 0), z], [deita * Math.sin(a) * rnd(i), a, -deita * Math.cos(a) * rnd(i * 5)], [h, h, h], (beira ? ["#8fd05a", "#6fbd52", "#a8d862"] : ["#c8c870", "#94c45a", "#d8c878"])[i % 3]]); }
    /* a mata que ficou de fora, em volta */ for (let i = 0; i < 40; i++) { const a = i * 2.39996 + 0.4, q = 1.13 + 0.1 * rnd(i * 3), e = 0.042 + 0.03 * rnd(i * 7); if (Math.cos(a) > 0.62) continue; c[i % 3].push([[q * Math.cos(a), 0.0, q * Math.sin(a)], [0, i, 0], [e * 1.2, e, e * 1.1], rnd(i * 9) > 0.7 ? "#d98a3a" : ["#4f9a56", "#63ad58", "#3f8a58"][i % 3]]); }
    /* florzinha que já nasceu no meio */ for (let i = 0; i < 46; i++) { const a = i * 2.1, q = 0.8 * Math.sqrt(rnd(i * 13)), x = q * Math.cos(a), z = q * Math.sin(a); f.push([[x, 0.075 + covaY(x, z), z], [0.4 * (rnd(i) - 0.5), i, 0], [0.011, 0.006, 0.011], ["#ffffff", "#ffd84a", "#ff9ccb"][i % 3]]); } return [t, c, f]; }, []);
  return <group position={p} scale={r}><P geo={chao} m={mat("grama", "#ffffff", { map: marcaT(), uv: [1, 1], lado: DUPLO, m: 0.12, gasto: 0 })} />{T.map((ms, k) => <Copias key={k} geo={tufoG(k)} ms={ms} m="folha" o={{ lado: DUPLO, m: 0.05 }} />)}{C.map((ms, k) => <Copias key={`c${k}`} geo={copaG(k)} ms={ms} m="folha" o={{ m: 0.05, cf: 0.9, nf: 1.3, vz: [0, 1] }} />)}<Copias geo={geo("tp8-flor-m", () => new THREE.SphereGeometry(0.5, 8, 6))} ms={F} m="papel" /></group>; });

// ---------------- o pé dele cai no lago (12)
export const MergulhoArte: React.FC<{ p: V3; u: number; r?: number; h?: number }> = ({ p, u, r = 9, h = 13 }) => { if (u < 0 || u > 2.6) return null;
  const aro: [V3, V3, V3][] = Array.from({ length: 46 }, (_, i) => { const a = (i / 46) * 2 * PI + 0.2 * rnd(i), w = cl(u / 1.5), R = r * (0.98 + 1.0 * w ** 0.7) + r * 0.16 * (rnd(i * 3) - 0.5), s = r * (0.2 + 0.22 * rnd(i * 7)) * Math.sin(PI * cl(0.12 + 0.88 * (u / 2.6))) * (1 + 0.8 * Math.exp(-u * 3)); return [[R * Math.cos(a), 0.1 * s + r * 0.35 * Math.exp(-u * 4) * rnd(i * 5), R * Math.sin(a)], [0, i * 1.7, 0], [s * 1.5, s * 0.8, s * 1.5]]; });
  return <group position={p}>{Array.from({ length: 72 }, (_, i) => { const k = i % 2, a = (i / 72) * 2 * PI + 0.1 * rnd(i), v = (k ? 0.62 : 1) * (0.75 + 0.5 * rnd(i * 3)), T = 2.2 * Math.sqrt(v), w = (u - 0.05 * rnd(i * 5)) / T; if (w < 0 || w > 1) return null; const y = h * v * 4 * w * (1 - w), R = r * (0.95 + (k ? 0.5 : 0.85) * w), e = (0.7 + 1.2 * rnd(i * 7)) * Math.sin((Math.min(1, w * 6 + 0.2) * PI) / 2) * (1 - 0.5 * w), f = r * (k ? 0.5 : 0.85); return <GotaArte key={i} p={[Math.cos(a) * R, y, Math.sin(a) * R]} s={0.62 * e} v={[(f * Math.cos(a)) / T, (4 * h * v * (1 - 2 * w)) / T, (f * Math.sin(a)) / T]} />; })}
    {[0, 1, 2].map((k) => <Copias key={k} geo={espumaG(k)} ms={aro.filter((_, i) => i % 3 === k)} m={espumaM(u, r * 0.6)} rs={false} />)}</group>; };

// ---------------- o tufo de grama que pega fogo (6.12) e o fiapo que caiu nele
export const TufoFogo: React.FC<{ p: V3; t: number; queimou: boolean; fogo: number }> = ({ p, t, queimou, fogo }) => <group position={p}>{[0, 1].map((k) => <P key={k} geo={tufoG(k)} p={[0.03 * k, 0, 0.03 * k]} s={[0.42, queimou ? 0.24 : 0.36, 0.42]} m="folha" c={queimou ? ["#3a2c36", "#54404a"][k] : ["#5fc24f", "#7ad25e"][k]} o={{ lado: DUPLO, m: 0.2 }} />)}
  {fogo > 0.02 ? ([[0, 0, 0.42, 1], [-0.08, 0.02, 0.28, 2], [0.09, 0.03, 0.25, 3]] as const).map(([x, z, h, s]) => <Chama key={s} p={[x, 0.04, z]} t={t} seed={s} h={h * fogo} l={0.7} b={1.1} />) : null}</group>;
export const FiapoFogo: React.FC<{ p: V3 }> = ({ p }) => <P geo={geo("tp8-fiapo-fogo", () => new THREE.IcosahedronGeometry(0.5, 2))} p={p} s={[0.075, 0.12, 0.075]} m={mat("plasticoBrilho", "#ffe27a", { gasto: 0, mancha: 0, em: "#ffb72e", ei: 1.3 })} />;
export const FumoTufo: React.FC<{ p: V3; v: number; i: number }> = ({ p, v, i }) => <Puf8 p={[p[0] + 0.06 * Math.sin(v * 8 + i), 0.36 + 0.75 * v, p[2]]} s={(0.12 + 0.2 * v) * (1 - sm(0.3, 0.6, v))} i={i} />;

// ---------------- o raio que ficou na pedra (11)
export const RaioSolto: React.FC<{ p: V3; ry: number; s: number }> = ({ p, ry, s }) => <group position={p} rotation={[0, ry, 0]} scale={s}><RaioA p={[-0.06, -0.42, 0]} s={2.8} lz={1} /></group>;

// ---------------- o pé que ficou para trás (7.10): o tênis dela de verdade, com meia e calça
export const PeRosaArte: React.FC<{ P: V3; tz: V3; H: V3; vira: number }> = ({ P: PP, tz, H, vira }) => { const Pe = LIA.pessoa!.Pe!, J: V3 = [mix(tz[0], H[0], 0.5), 0.34, mix(tz[2], H[2], 0.5) - 0.05], M = mat("malha", "#8a78e6", { m: 0.3 }); return <Traco.Provider value={0.011}><Seg a={[tz[0], tz[1] + 0.05, tz[2]]} b={J} r={0.05} r2={0.056} c="#8a78e6" mat={M} /><Seg a={J} b={H} r={0.056} c="#8a78e6" mat={M} /><P geo={geo("tp8-joelho", () => new THREE.SphereGeometry(0.056, 20, 14))} p={J} m={M} /><group position={[PP[0], PP[1] + 0.04, PP[2]]} rotation={[vira, PI, 0]} scale={1.12}><Pe d={LIA} lod={0} i={1} /></group></Traco.Provider>; };
