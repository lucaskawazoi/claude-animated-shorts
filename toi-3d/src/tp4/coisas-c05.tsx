// O que só a CENA 5 tem: o canto do Barão (muro, trono, casa da dona), os bichos com ocupação, o chafariz da capivara, o mundo no tamanho da formiga e a transmissão do Teo.
import { arte2 } from "../pecas/arte";
import { Laranja as LaranjaN } from "../pecas/feira/fruta";
import { Chafariz as ChafarizNovo } from "../pecas/praca/chafariz";
export { Queijo, Sardinha, Novelo, Botao } from "../pecas/miudos/miudos";
import { Queijo } from "../pecas/miudos/miudos";
import React from "react";
import { mat } from "../pecas/materia";
import * as THREE from "three";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import { GEO, INK, Seg, TM, Traco, desenho, toonM } from "../v4/malha";
import { Ceu, Cx, chaoM } from "../v4/mundo";
import { Sol } from "../v4/luz";
import { HEROI } from "../elenco/gente";
import { Vivo } from "../v4/palco";
import { Pose, solve } from "../v4/atuar";
import { Fixo } from "../cidade/malhas";
import { M as MT, Obra } from "../cidade/obra";
import { Roupa, VaralR, arbusto, canteiro, vao, vaso } from "../cidade/lugares/casa-coisas";
import { AveDef, Bicho, CAPIVARA, Especie, GATO, POMBO, Pata, RATO, SAPO, lathe } from "./bichos";
import { Cara } from "./rosto-bicho";
import { Quatro, S_REAL } from "./corre";
import { cabeca } from "./cabeca";
import { Bolhas, COR } from "./bolha";
import type { S } from "./util4";

// ---------------- lugar do Barão: rua de casa, entre o varal e a casa do Teo
export const KX = -145.7, KZ = -62.5, YC = 0.14;
/** coordenadas do canto → cidade */
export const k3 = (x: number, y: number, z: number): V3 => [KX + x, y, KZ + z];
export const PILAR = k3(-1.4, 1.62, 0), MURO = k3(-0.5, 1.1, 0), TRONO = k3(0.1, 0.72, 0.95), PORTA = k3(1.05, 0.16, -3.2);
const canto = (o: Obra) => { const CL = "#fffaf0", TJ = "#f2a27c", [tx, , tz] = TRONO;
  o.cx(k3(-0.5, 0.51, 0), [1.5, 1.02, 0.28], TJ, { m: MT.tijolo, ol: 0.018 }).cx(k3(-0.5, 1.06, 0), [1.56, 0.08, 0.4], CL, { ol: 0.016 });
  o.cx(k3(-1.4, 0.76, 0), [0.4, 1.52, 0.4], TJ, { m: MT.tijolo, ol: 0.018 }).cx(k3(-1.4, 1.57, 0), [0.54, 0.1, 0.54], CL, { ol: 0.016 });
  o.cx(k3(0.4, 0.6, 0), [0.34, 1.2, 0.36], TJ, { m: MT.tijolo, ol: 0.018 }).cx(k3(0.4, 1.24, 0), [0.46, 0.08, 0.48], CL, { ol: 0.016 }); vaso(o, KX + 0.4, 1.28, KZ, 0.5, "#ffd23f", "#4d9bff");
  // trono: caixote de feira
  o.cx([tx, 0.39, tz], [0.66, 0.46, 0.5], "#6a3f22", { ol: 0 }); for (const y of [0.22, 0.39, 0.56]) for (const s of [-1, 1]) o.cx([tx, y, tz + s * 0.27], [0.78, 0.13, 0.04], "#e0a05a", { m: MT.madeira, ol: 0.012 }).cx([tx + s * 0.37, y, tz], [0.04, 0.13, 0.52], "#d18f4a", { m: MT.madeira, ol: 0.012 });
  for (const a of [-1, 1]) for (const b of [-1, 1]) o.cx([tx + a * 0.36, 0.385, tz + b * 0.25], [0.07, 0.5, 0.07], "#c07f3e", { m: MT.madeira, ol: 0.012 });
  // casa lilás da dona
  o.cx(k3(0.18, 1.6, -5.3), [3.1, 3.2, 3.4], "#c9a7f0", { m: MT.reboco, ol: 0.03 }).cx(k3(0.18, 0.14, -5.28), [3.2, 0.28, 3.46], "#8a6fd0", { m: MT.pedra, ol: 0.02 }); o.aguas(k3(0.18, 3.2, -5.3), 3.1, 3.4, 1.35, "#ff8a5c", { ol: 0.035 }, 0.3, "#e6d3fa");
  vao(o, k3(-0.55, 1.05, -3.6), 0, 0.86, 1.05, "#ff8fc0"); vaso(o, KX - 0.8, 1.1, KZ - 3.42, 0.34, "#ffffff", "#ff8fc0"); vaso(o, KX - 0.3, 1.1, KZ - 3.42, 0.34, "#ffd23f", "#4d9bff");
  o.cx(k3(1.05, 1.18, -3.58), [0.96, 2.02, 0.08], "#3a2a5a", { ol: 0 }); for (const s of [-1, 1]) o.cx(k3(1.05 + s * 0.54, 1.2, -3.55), [0.12, 2.1, 0.14], CL, { ol: 0.014 }); o.cx(k3(1.05, 2.28, -3.55), [1.24, 0.14, 0.16], CL, { ol: 0.014 }); o.cx(k3(1.05, 2.55, -3.2), [1.5, 0.06, 0.9], "#ff8fc0", { r: [0.35, 0, 0], m: MT.listra, ol: 0.016 });
  o.cx(k3(1.05, 0.08, -3.15), [1.3, 0.16, 0.7], "#e6d9e6", { m: MT.pedra, ol: 0.016 }); for (let i = 0; i < 5; i++) o.cx(k3(1.05 + 0.08 * (i % 2 ? 1 : -1), 0.1, -2.45 + i * 0.6), [0.86, 0.06, 0.44], "#efe2dc", { m: MT.pedra, r: [0, 0.1 * (i % 2 ? 1 : -1), 0], ol: 0.012 });
  arbusto(o, KX - 1.0, KZ - 2.8, 0.7, "#46b153", "#ff7fae"); arbusto(o, KX + 1.95, KZ - 2.6, 0.62, "#3fa24c", "#ffffff"); canteiro(o, KX - 0.5, KZ - 0.55, 1.4, 0.42); canteiro(o, KX - 0.5, KZ + 0.42, 1.3, 0.3); vaso(o, KX + 1.85, 0, KZ - 3.1, 0.9, "#ff5f8f");
  // bueiro do sapo
  const [bx, , bz] = BUEIRO; o.cil([bx, YC - 0.02, bz], 0.36, 0.36, 0.05, "#4a4470", { m: MT.metal, ol: 0.014 }, 28); o.cil([bx, YC + 0.02, bz], 0.27, 0.27, 0.02, "#15102a", { ol: 0 }, 28); o.cil([bx - 0.62, YC, bz + 0.1], 0.31, 0.31, 0.05, "#6a6496", { m: MT.metal, ol: 0.014 }, 28); for (let i = -2; i <= 2; i++) o.cx([bx - 0.62 + i * 0.1, YC + 0.055, bz + 0.1], [0.045, 0.02, 0.4], "#46416a", { ol: 0 });
  for (const z of [0.42, 0.02]) { o.cil([bx + 0.42, YC, bz + z], 0.05, 0.05, 0.03, "#d99a1f", { m: MT.metal, ol: 0.008 }); o.cil([bx + 0.42, YC, bz + z], 0.014, 0.014, 0.26, "#ffc93c", { m: MT.metal, ol: 0.008 }); o.esf([bx + 0.42, YC + 0.28, bz + z], 0.05, "#ffc93c", { ol: 0.008 }); }
};
export const BUEIRO: V3 = [-146.55, YC, -60.55];
const PECAS: Roupa[] = [{ z: 0.9, k: "toalha", c: "#ffd23f" }, { z: 1.9, k: "camisa", c: "#4dd6ff" }, { z: 3.0, k: "calca", c: "#3d5bd0" }, { z: 4.1, k: "camisa", c: "#ff7fae" }, { z: 5.2, k: "toalha", c: "#7ad66b" }, { z: 6.3, k: "camisa", c: "#ffffff" }, { z: 7.3, k: "toalha", c: "#ff8a3c" }];
/** onde o fio do varal passa em z (a corda de verdade está na cidade) */
export const fio = (z: number): V3 => { const u = (z + 70.6) / 8.8; return [-147.6, 2.25 - 0.5 * u * (1 - u), z]; };
/** o canto inteiro. `porta` 0 fechada .. 1 aberta */
export const Canto: React.FC<{ cam: V3; t: number; porta?: number; sopro?: number }> = ({ cam, t, porta = 0, sopro = 0 }) => <><Fixo nome="tp4-c05-canto" f={canto} cam={cam} /><VaralR a={[-147.6, 2.25, -70.6]} b={[-147.6, 2.25, -61.8]} pecas={PECAS} t={t} sopro={sopro} lado={1} />
  <Traco.Provider value={0.014}><group position={[KX + 0.57, 0.17, KZ - 3.52]} rotation={[0, -1.75 * porta, 0]}><Cx s={[0.94, 2.0, 0.06]} p={[0.48, 1.01, 0]} c="#ff8fc0" rd={0.02} /><Cx s={[0.66, 0.7, 0.03]} p={[0.48, 1.45, 0.03]} c="#ffd6e8" rd={0.02} /><TM geo={GEO.sphM} c="#ffd23f" p={[0.84, 0.95, 0.07]} s={0.09} /></group>
    <group position={[TRONO[0], 0.665, TRONO[2]]}><Cx s={[0.74, 0.12, 0.54]} c="#e23a4e" rd={0.055} mk="body" />{[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <TM key={i} geo={GEO.sphM} c="#ffc93c" p={[a * 0.37, 0, b * 0.27]} s={0.08} ol={0.7} />)}</group></Traco.Provider></>;

// ---------------- os bichos daqui
/** ponto do bicho sentado (`Bicho`/`Quatro`, sem inclinação) → mundo, e a volta */
export const noB = (p: V3, ry: number, s: number, v: V3): V3 => { const c = Math.cos(ry), k = Math.sin(ry); return [p[0] + s * (v[0] * c + v[2] * k), p[1] + s * v[1], p[2] + s * (-v[0] * k + v[2] * c)]; };
export const doB = (p: V3, ry: number, s: number, w: V3): V3 => { const x = (w[0] - p[0]) / s, y = (w[1] - p[1]) / s, z = (w[2] - p[2]) / s, c = Math.cos(ry), k = Math.sin(ry); return [x * c - z * k, y, x * k + z * c]; };
/** a gravata-borboleta do Barão é pelo, não pano: mancha escura colada no peito */
const Gravata: React.FC = () => { const c = cabeca(GATO.corpo), M = arte2() ? mat("veludo", "#3a2f6a", { m: 0.1 }) : toonM("#2f2650"); return <group position={[0, 0.47 * GATO.corpo.s[1], 0]}>{([[0.32, 0.62, 0.3, 0.12, 0.42], [0.32, 0.4, 0.3, 0.12, -0.42], [0.36, 0.5, 0.2, 0.2, 0], [-0.32, 0.62, 0.3, 0.12, -0.42], [-0.32, 0.4, 0.3, 0.12, 0.42], [-0.36, 0.5, 0.2, 0.2, 0], [0, 0.5, 0.14, 0.14, 0]] as number[][]).map(([a, e, w, h, r], i) => { const u = c.sup(a, e, 0.004); return <group key={i} position={u.p} quaternion={u.q}><mesh geometry={GEO.sphM} material={M} rotation={[0, 0, r]} scale={[w, h, 0.05]} /></group>; })}</group>; };
export const BARAO: Especie = { ...GATO, costas: <Gravata /> };
const gatoDe = (id: string, cor: string, corE: string, bar: string, iris: [string, string]): Especie => ({ ...GATO, tex: `gato-${id}`, cor, corE, barriga: bar, pata: bar, olho: { ...GATO.olho, iris }, ore: { ...GATO.ore, c: cor }, sob: { ...GATO.sob!, c: corE }, rabo: { ...GATO.rabo!, c: cor }, pinta: ({ mancha, pelo }) => { mancha(0, -0.5, 0.42, 0.32, bar); for (const a of [-0.24, 0, 0.24]) mancha(a, 0.86, 0.045, 0.16, corE); for (const k of [-1, 1]) for (const e of [0.05, -0.18]) mancha(k * 1.3, e, 0.2, 0.035, corE); pelo(700, "rgba(255,255,255,0.2)", 0.045, 0.004); pelo(500, "rgba(60,20,60,0.14)", 0.045, 0.004); } });
export const GATOS: Especie[] = [gatoDe("laranja", "#ff9d3f", "#d9641a", "#fff1d8", ["#2f7d4f", "#8fe06a"]), gatoDe("preto", "#4a4170", "#2f2650", "#ffffff", ["#a86a00", "#ffd84a"]), gatoDe("creme", "#ffe6c4", "#d99a5a", "#ffffff", ["#26408f", "#7fb0ff"])];
/** o Barão sentado; a pata que não é dita descansa no trono */
export const Barao: React.FC<Omit<React.ComponentProps<typeof Bicho>, "e" | "s"> & { sq?: number }> = ({ sq = 0, p = TRONO, ...r }) => <group position={p} scale={[1 + 0.1 * sq, 1 - 0.14 * sq, 1 + 0.1 * sq]}><Bicho e={BARAO} s={S_REAL.gato} rabo={0.35} {...r} p={[0, 0, 0]} /></group>;
const quepeG = lathe([[0.001, 0.3], [0.26, 0.29], [0.3, 0.22], [0.24, 0.1], [0.24, 0], [0.001, 0]], 28);
export const SAPO_P: Especie = { ...SAPO, extra: ({ c }) => { const u = c.sup(0, 1.5, -0.04); return <group position={[u.p[0], u.p[1] + 0.01, u.p[2] + 0.02]} rotation={[-0.12, 0, 0.1]}><TM geo={quepeG} c="#e23a4e" s={[1.25, 1.1, 1.25]} /><TM geo={GEO.cyl} c="#ffc93c" p={[0, 0.06, 0]} s={[0.63, 0.07, 0.63]} ol={0.6} /><TM geo={GEO.sphM} c={INK} p={[0, 0.02, 0.27]} s={[0.46, 0.05, 0.3]} ol={0.5} /><TM geo={GEO.sphM} c="#ffc93c" p={[0, 0.19, 0.33]} s={0.09} ol={0.5} /></group>; } };
export const FOFOQUEIRA: AveDef = { ...POMBO, id: "fofoca", c: "#8fc6b8", d: "#5a9a8c", barriga: "#dcf3ea", asa: "#6fb0a2", crista: "#ff7fae", pescoco: "#ffb3cf", gordo: 1.12 };
export const PARDAL: AveDef = { id: "pardal", c: "#c58a55", d: "#8a5630", barriga: "#f8e4c8", asa: "#9a6238", bico: ["#5a4636", 0.15, 0.17], iris: ["#3a1f10", "#b9743a"], gordo: 1.12, crista: "#8a5630" };
const queijoG = (() => { const f = new THREE.Shape(); f.moveTo(-0.5, -0.32); f.lineTo(0.5, -0.32); f.lineTo(-0.5, 0.36); f.closePath(); const g = new THREE.ExtrudeGeometry(f, { depth: 0.46, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 3 }); g.translate(0, 0, -0.23); return g; })();
/** os dois ratos do queijo, em fila, discutindo. `p` = meio dos dois; `anda` = [fase, força] */
export const SR = 0.24;
export const Ratos: React.FC<{ p: V3; ry: number; t: number; passo?: [number, number]; briga?: number; alto?: number; calado?: number; f?: Cara; reza?: number }> = ({ p, ry, t, passo = [0, 0], briga = 1, alto = 0, calado = 0, f = {}, reza = 0 }) => { const b = briga * (1 - calado), v = t * 1.4, a = Math.sin(v * 5) > 0 ? 1 : 0, m = (q: number) => b * q * (0.25 + 0.7 * Math.abs(Math.sin(t * 19))); return <group position={p} rotation={[0, ry, 0]}>
  <Quatro e={RATO} s={SR} p={[0, 0, 0.19]} t={t} passo={passo} cab={[-0.1 * b + 0.45 * reza, 1.05 * b, 0.1 * a * b]} f={{ abre: m(a), sb: 0.4, si: 0.8 * b, gx: 0.7 * b, palp: 0.55 * reza, ...f }} ore={-0.4 * b * a} rabo={0.8 * (1 - calado)} />
  <Quatro e={RATO} s={SR} p={[0, 0, -0.21]} t={t} seed={3} passo={[passo[0] + 1.3, passo[1]]} cab={[-0.25 * b + 0.45 * reza, 0.4 * b, -0.12 * (1 - a) * b]} f={{ abre: m(1 - a), sb: 0.5, si: 0.9 * b, gy: 0.5 * b, palp: 0.55 * reza, ...f }} ore={-0.4 * b * (1 - a)} rabo={0.8 * (1 - calado)} />
  <Queijo p={[0, 0.27 + alto + 0.008 * Math.sin(t * 14) * passo[1], -0.03]} r={[0.05 * Math.sin(t * 9) * b, -PI / 2, 0.04 * Math.sin(t * 7) * b]} s={0.36} /></group>; };

// ---------------- aluguel
const unhaG = lathe([[0.001, 1], [0.16, 0.55], [0.26, 0], [0.001, 0]], 14);
/** as garras de uma pata: `n` unhas em leque na direção `r`; `s` = tamanho da pata */
export const Unhas: React.FC<{ p: V3; r?: V3; s?: number; k?: number }> = ({ p, r = [0, 0, 0], s = 0.083, k = 1 }) => k < 0.02 ? null : <group position={p} rotation={r} scale={s}>{[-0.26, 0, 0.26].map((x) => <TM key={x} geo={unhaG} c="#fffbe8" p={[x * 0.85, -0.12, 0.25]} r={[2.2, 0, -x * 0.5]} s={[0.34, 0.62 * k, 0.34]} ol={0.6} />)}</group>;
/** a pata do Barão aberta para a câmera (+z): `abre` separa os dedos, `u` = 0..1 de cada uma das cinco unhas */
export const PataAberta: React.FC<{ p: V3; r?: V3; s?: number; abre: number; u: number[] }> = ({ p, r = [0, 0, 0], s = 0.2, abre, u }) => <Traco.Provider value={0.012}><group position={p} rotation={r} scale={s}><TM geo={GEO.sphM} c={GATO.pata} s={[1.02, 0.94, 0.62]} /><TM geo={GEO.sphM} c="#ff9fb8" p={[0, -0.09, 0.2]} s={[0.52, 0.4, 0.3]} ol={0.6} />{[-1.18, -0.58, 0, 0.58, 1.18].map((a, i) => { const q = a * mix(0.72, 1, abre), R = mix(0.42, 0.66, abre), x = R * Math.sin(q), y = R * Math.cos(q), d = i === 0 || i === 4 ? 0.88 : 1; return <group key={i} position={[x, y, 0.06]} rotation={[0, 0, -q]} scale={d}>{u[i] > 0.02 ? <TM geo={unhaG} c="#fffbe8" p={[0, 0.14, 0.02]} r={[0.25, 0, 0]} s={[0.4, 0.46 * u[i], 0.4]} ol={0.7} /> : null}<TM geo={GEO.sphM} c={GATO.pata} s={[0.4, 0.46, 0.4]} /><TM geo={GEO.sphM} c="#ff9fb8" p={[0, 0.02, 0.13]} s={[0.22, 0.25, 0.17]} ol={0.5} /></group>; })}</group></Traco.Provider>;

// ---------------- praça: chafariz da capivara
export const CF: V3 = [-66, 0.11, 61.6], AGUA = 0.36, CAPI_P: V3 = [-66.42, 0.2, 62.5], CAPI_RY = 0.42, SC = S_REAL.capi;
const chafariz = (o: Obra) => { const [x, y, z] = CF, P = "#f1e4ee", n = 26, R = 2.2; o.cil([x, y - 0.03, z], R + 0.42, R + 0.42, 0.1, "#ffd9a8", { m: MT.pedra, ol: 0.02 }, 40); o.cil([x, y, z], R - 0.05, R - 0.05, AGUA, "#4fc3ea", { m: MT.agua, ol: 0 }, 40);
  for (let i = 0; i < n; i++) { const a = (i / n) * PI * 2, w = (2 * PI * R) / n + 0.03; o.cx([x + R * Math.sin(a), y + 0.24, z + R * Math.cos(a)], [w, 0.48, 0.24], P, { m: MT.pedra, r: [0, a, 0], ol: 0.014 }); o.cx([x + R * Math.sin(a), y + 0.51, z + R * Math.cos(a)], [w + 0.04, 0.09, 0.36], i % 2 ? "#ff9f7c" : "#ffc93c", { r: [0, a, 0], ol: 0.012 }); }
  o.cil([x, y, z], 0.34, 0.2, 1.0, P, { m: MT.pedra, ol: 0.02 }, 18); o.cil([x, y + 0.95, z], 0.24, 0.82, 0.24, "#ffd9a8", { ol: 0.022 }, 28); o.cil([x, y + 1.17, z], 0.78, 0.78, 0.04, "#7fdcf5", { m: MT.agua, ol: 0 }, 28); o.cil([x, y + 1.15, z], 0.12, 0.08, 0.42, P, { ol: 0.016 }, 14); o.esf([x, y + 1.62, z], 0.24, "#ffc93c", { ol: 0.018 }); };
const degraus = (o: Obra) => { /* três degraus para o Quase velho descer (5.12) */
  o.em(DEG, DEG_RY, () => { for (let i = 0; i < 3; i++) o.cx([0, 0.08 + i * 0.16, -0.36 * i - 0.6], [1.7, 0.16, 1.2], ["#efe0ea", "#e6d3e2", "#dcc6da"][i], { m: MT.pedra, ol: 0.014 }); for (const s of [-1, 1]) { o.cx([s * 1.02, 0.34, -0.7], [0.3, 0.68, 1.5], "#ffb48f", { m: MT.tijolo, ol: 0.016 }); o.cx([s * 1.02, 0.71, -0.7], [0.4, 0.08, 1.58], "#fffaf0", { ol: 0.014 }); vaso(o, s * 1.02, 0.75, -0.25, 0.62, s > 0 ? "#ff5f8f" : "#ffd23f"); } }); };
export const DEG: V3 = [-71.1, 0.11, 61.95], DEG_RY = 0.766;
const gotaM = () => toonM("#7fd3f7");
export const Chafariz: React.FC<{ cam: V3; t: number }> = ({ cam, t }) => { const [x, y, z] = CF; if (arte2()) return <><Fixo nome="tp4-c05-degraus" f={degraus} cam={cam} /><ChafarizNovo p={[x, y - 0.02, z]} t={t} senta={[-0.42]} /></>; return <><Fixo nome="tp4-c05-praca" f={chafariz} cam={cam} /><Fixo nome="tp4-c05-degraus" f={degraus} cam={cam} />
  {Array.from({ length: 7 }, (_, j) => { const a = (j / 7) * PI * 2 + 0.2; return Array.from({ length: 13 }, (_, i) => { const u = ((i / 13 + t * 1.15) % 1 + 1) % 1, r = 0.78 + 0.62 * u, h = 1.24 + 0.42 * u - 1.32 * u * u, s = 0.05 + 0.022 * rnd(i + j * 9); return <mesh key={`${j}${i}`} geometry={GEO.sphL} material={gotaM()} position={[x + r * Math.sin(a), y + h, z + r * Math.cos(a)]} scale={[s * 0.8, s * 1.9, s * 0.8]} />; }); })}
  {Array.from({ length: 7 }, (_, j) => { const a = (j / 7) * PI * 2 + 0.2, u = ((t * 1.15 + j * 0.31) % 1 + 1) % 1; return <mesh key={j} geometry={GEO.torF} material={gotaM()} position={[x + 1.42 * Math.sin(a), y + AGUA + 0.012, z + 1.42 * Math.cos(a)]} rotation={[PI / 2, 0, 0]} scale={[0.16 + 0.5 * u, 0.16 + 0.5 * u, 0.12 * (1 - u)]} />; })}</>; };
/** a capivara sem a laranja da ficha: a laranja aqui é objeto e muda de lugar */
export const CAPI_SEM: Especie = { ...CAPIVARA, extra: ({ c }) => <>{([-1, 1] as const).map((k) => { const n = c.sup(k * 0.2, -0.06, 0.002); return <group key={k} position={n.p} quaternion={n.q}><mesh geometry={GEO.sphM} material={toonM("#3a1f1a")} rotation={[0, 0, k * 0.5]} scale={[0.07, 0.12, 0.03]} /></group>; })}</> };
export const Laranja: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r = [0, 0, 0], s = SC }) => arte2() ? <LaranjaN p={p} r={r} s={1.62 * s} sem={0} /> : <group position={p} rotation={r} scale={s}><TM geo={GEO.sphM} c="#ff9a1f" s={[0.34, 0.31, 0.34]} /><TM geo={GEO.sphM} c="#ffd9a0" p={[-0.07, 0.07, 0.12]} s={[0.07, 0.05, 0.03]} noOl /><TM geo={GEO.sphM} c="#4fb548" p={[0.07, 0.18, 0]} r={[0, 0, -0.5]} s={[0.17, 0.05, 0.1]} ol={0.8} /></group>;
/** topo da cabeça dela no mundo, com a cabeça virada por `cab` */
export const topoCapi = (cab: V3 = [0, 0, 0], p = CAPI_P, ry = CAPI_RY): V3 => { const v = new THREE.Vector3(0, 0.63, -0.02).applyEuler(new THREE.Euler(...cab)); return noB(p, ry, SC, [v.x, v.y + 0.36 + 0.95 * 0.62 + 0.34, v.z + 1.65 / 2 + 0.24]); };

// ---------------- o mundo do tamanho da formiga (1 = meia formiga): peça de src/pecas/micro
export { LuzMicro, Micro } from "../pecas/micro/micro";
export type { Tempo5 } from "../pecas/micro/micro";
/** você, gigante, de queixo no chão: só a cabeça aparece atrás dela. `x`, `z` = onde; `K` = quantas vezes maior */
export const Gigante: React.FC<{ t: number; t0: number; cam: V3; f: (u: number) => Pose; x: number; z: number; ry: number; K?: number; diz?: [number, number]; filhos?: (topo: V3) => React.ReactNode }> = ({ t, t0, cam, f, x, z, ry, K = 9, diz, filhos }) => { const k = HEROI.k * K, w0 = { pos: [x, 0, z] as V3, ry, k }, j = solve(HEROI, f(0), w0), h = new THREE.Vector3(0, 0, 0).add(j.head).applyMatrix4(j.root), dy = 0.235 * K - h.y, at = (T: number): S => ({ p: f(T - t0), w: { pos: [x, dy, z], ry, k } }); return <><Vivo d={HEROI} at={at} t={t} t0={t0} cam={cam} q={1600} seed={4} diz={diz} />{filhos?.([h.x, 0.235 * K + 0.32 * K, h.z])}</>; };
/** a bolha do Gil no céu dela: um planeta */
export const Planeta: React.FC<{ p: V3; r: number; t: number; luz?: number }> = ({ p, r, t, luz = 1 }) => <Bolhas t={t} luz={luz} lista={[{ p, r, c1: COR.gil[0], c2: COR.gil[1], cheia: 1, seed: 3 }]} />;

// ---------------- a transmissão do Teo (por cima da imagem; só ícone, nada escrito)
const TIN = "#1a1530";
const Mira: React.FC<{ c?: string }> = ({ c = "#ffffff" }) => <g stroke={c} strokeWidth={9} fill="none" strokeLinecap="round">{[[70, 70, 1, 1], [1850, 70, -1, 1], [70, 1010, 1, -1], [1850, 1010, -1, -1]].map(([x, y, a, b], i) => <path key={i} d={`M${x} ${y + b * 90} V${y} H${x + a * 90}`} />)}</g>;
/** o que o celular dele mostra: cantos, ponto vermelho, bateria e zoom */
export const Visor: React.FC<{ t: number; zoom?: number }> = ({ t, zoom = 0 }) => <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}><Mira />{Math.floor(t * 2.5) % 2 ? null : <circle cx={150} cy={150} r={24} fill="#ff2f3f" stroke="#fff" strokeWidth={6} />}<g transform="translate(212 127)"><rect width={92} height={46} rx={10} fill="none" stroke="#fff" strokeWidth={7} /><rect x={94} y={13} width={10} height={20} fill="#fff" /><rect x={11} y={11} width={20} height={24} fill="#ff2f3f" /></g><g transform="translate(120 330)"><rect x={-7} width={14} height={440} rx={7} fill="#ffffff" opacity={0.55} /><circle cy={440 - 400 * zoom} r={26} fill="#ffc93c" stroke={TIN} strokeWidth={6} /></g></svg>;
/** risco de comentarista que se desenha sozinho: `u` 0..1 */
const Risco: React.FC<{ d: string; u: number; L: number; c?: string; w?: number }> = ({ d, u, L, c = "#ffe14a", w = 15 }) => u <= 0 ? null : <><path d={d} fill="none" stroke={TIN} strokeWidth={w + 11} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={L} strokeDashoffset={L * (1 - cl(u))} /><path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={L} strokeDashoffset={L * (1 - cl(u))} /></>;
/** três bolinhas em pé: as acesas são os pontos (nada escrito na imagem) */
const Pontos: React.FC<{ n: number; x: number }> = ({ n, x }) => <>{[0, 1, 2].map((i) => <circle key={i} cx={x} cy={32 - i * 32} r={i < n ? 13 : 10} fill={i < n ? "#ffe14a" : "none"} stroke="#fff" strokeWidth={i < n ? 5 : 6} />)}</>;
/** placar: topete × cadarço (depois × nada). `pula` 0..1 = acabou de mudar */
export const Placar: React.FC<{ a: number; b: number; u?: number; pula?: number; x?: number }> = ({ a, b, u = 1, pula = 0, x = 150 }) => <g transform={`translate(${x} ${mix(-140, 122, u)}) scale(${1 + 0.16 * pula})`}><rect x={-70} y={-58} width={470} height={116} rx={26} fill="#2a2350" stroke="#fff" strokeWidth={8} /><rect x={-70} y={-58} width={124} height={116} rx={26} fill="#ff4d5e" stroke="#fff" strokeWidth={8} /><rect x={276} y={-58} width={124} height={116} rx={26} fill="#2f9be8" stroke="#fff" strokeWidth={8} />
  <g transform="translate(-8 6)" stroke={TIN} strokeWidth={5} strokeLinejoin="round"><circle cx={0} cy={8} r={29} fill="#fff" /><path d="M4 -20 L-4 -40 L12 -36 L8 -54 L30 -30 L18 -30 L24 -16 Z" fill="#3a3388" /><path d="M-30 8 Q-32 -24 0 -25 Q32 -24 30 8 Q22 -4 12 2 Q4 -6 -6 2 Q-16 -6 -30 8 Z" fill="#3a3388" /><circle cx={-9} cy={16} r={4} fill={TIN} /><circle cx={11} cy={16} r={4} fill={TIN} /></g><g fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round"><path d="M338 8 Q300 -36 300 -2 Q300 22 338 8 Q376 -36 376 -2 Q376 22 338 8" /><path d="M334 12 L318 38 M342 12 L358 38" /></g><Pontos n={a} x={108} /><path d="M150 -14 L180 14 M180 -14 L150 14" stroke="#fff" strokeWidth={9} strokeLinecap="round" /><Pontos n={b} x={222} /></g>;
/** a prancheta do comentarista em cima de você amarrando o tênis: círculo no laço, seta do vento, linha tracejada */
export const Prancheta: React.FC<{ u: number; alvo: [number, number]; r?: number }> = ({ u, alvo: [x, y], r = 150 }) => <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}><Placar a={0} b={0} u={sm(0, 0.18, u)} />
  <Risco d={`M${x + r} ${y - 20} C${x + r} ${y - r * 0.9} ${x - r * 1.05} ${y - r * 0.95} ${x - r} ${y} C${x - r * 0.95} ${y + r * 0.85} ${x + r * 1.1} ${y + r * 0.8} ${x + r * 1.02} ${y - 46}`} u={(u - 0.12) / 0.34} L={r * 6.6} />
  <Risco d={`M${x + r + 380} ${y - 330} Q${x + r + 250} ${y - 130} ${x + r + 46} ${y - 62} M${x + r + 118} ${y - 128} L${x + r + 46} ${y - 62} L${x + r + 140} ${y - 34}`} u={(u - 0.42) / 0.26} L={760} c="#ff5f6d" w={18} />
  <g opacity={sm(0.62, 0.7, u)} stroke="#ffffff" strokeWidth={13} strokeLinecap="round" strokeDasharray="6 34" strokeDashoffset={-u * 160} fill="none"><path d={`M${x - r - 30} ${y + 30} Q${x - r - 260} ${y - 260} ${x - r - 40} ${y - 470}`} /></g></svg>;
/** fim de campeonato: placar que salta e raios de festa nas bordas */
export const Final: React.FC<{ u: number; gol: number }> = ({ u, gol }) => { const k = u > gol ? Math.exp(-(u - gol) * 6) : 0; return <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}><Placar a={u > gol ? 1 : 0} b={0} pula={k} x={1490} />{u > gol ? Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * PI * 2, q = sm(0, 0.35, u - gol), r0 = 760 + 260 * q, r1 = r0 + 170 * (1 - q); return q >= 1 ? null : <path key={i} d={`M${960 + r0 * Math.cos(a)} ${540 + r0 * 0.6 * Math.sin(a)} L${960 + r1 * Math.cos(a)} ${540 + r1 * 0.6 * Math.sin(a)}`} stroke="#ffe14a" strokeWidth={20} strokeLinecap="round" />; }) : null}</svg>; };
export { Pata };

// ---------------- os inquilinos do Barão: a toca é o caixote, debaixo do trono
const ARCOS = new Map<string, THREE.BufferGeometry>();
/** porta de rato: fundo reto, topo redondo */
const superficieArco = (l: number, h: number) => { const k = `${l}|${h}`; let g = ARCOS.get(k); if (!g) { const f = new THREE.Shape(); f.moveTo(-l, 0); f.lineTo(-l, h - l * 0.4); f.absarc(0, h - l * 0.4, l, PI, 0, true); f.lineTo(l, 0); g = new THREE.ExtrudeGeometry(f, { depth: 0.014, bevelEnabled: false, curveSegments: 28 }); ARCOS.set(k, g); } return g; };
/** a toca: vão com luz de vela, batente, capacho e cortina. `abre` 0 cortina fechada .. 1 aberta; `casa` 1 = tem varalzinho e cortina (depois do sussurro) */
export const Toca: React.FC<{ t: number; abre?: number; casa?: number }> = ({ t, abre = 1, casa = 0 }) => { const z = TRONO[2] + 0.297, x = TRONO[0], W = mat("algodao", "#ff8fc0", { m: 0.1, lado: 2 } as any), pr = [0, 1, 2, 3, 4];
  return <group position={[x, YC, z]}><mesh geometry={superficieArco(0.13, 0.22)} material={mat("liso", casa ? "#ffb347" : "#2a1838")} scale={[1.18, 1.1, 0.8]} position={[0, 0, -0.004]} /><mesh geometry={superficieArco(0.13, 0.22)} position={[0, 0, 0.004]}><meshBasicMaterial color={casa ? "#ffcf7a" : "#1c1028"} toneMapped={false} /></mesh>
    <mesh geometry={GEO.sphM} material={mat("palha", "#d99a4a", { m: 0.06 })} position={[0, 0.006, 0.12]} scale={[0.3, 0.014, 0.15]} receiveShadow />
    {casa ? <>{pr.map((i) => { const l = i < 2.5 ? -1 : 1, u = (i - 2) / 2; return <mesh key={i} geometry={GEO.sphM} material={W} position={[l * mix(Math.abs(u) * 0.11 + 0.012, 0.1 + 0.016 * Math.abs(u), abre), 0.115, 0.03 + 0.006 * (i % 2)]} scale={[mix(0.07, 0.034, abre), 0.24, 0.03]} rotation={[0, 0, 0.03 * Math.sin(t * 2 + i)]} castShadow />; })}<mesh geometry={GEO.sphM} material={mat("madeira", "#c07f3e")} position={[0, 0.236, 0.032]} scale={[0.34, 0.016, 0.016]} /><pointLight position={[0, 0.14, 0.12]} color="#ffb454" intensity={0.35} distance={0.9} decay={1.4} />
      <Seg a={[-0.36, 0.44, 0.02]} b={[-0.15, 0.4, 0.05]} r={0.004} c="#f4e6d0" /><Seg a={[0.15, 0.4, 0.05]} b={[0.36, 0.44, 0.02]} r={0.004} c="#f4e6d0" />{([[-0.31, "#ffd23f"], [-0.255, "#4dd6ff"], [-0.2, "#ff7fae"], [0.2, "#7ad66b"], [0.255, "#ffffff"], [0.31, "#ff8a3c"]] as [number, string][]).map(([q, c], i) => <mesh key={i} geometry={GEO.sphM} material={mat("algodao", c, { m: 0.06 })} position={[q, 0.385 + 0.12 * (Math.abs(q) - 0.2) , 0.045]} rotation={[0.1 * Math.sin(t * 2.4 + i), 0, 0.12 * Math.sin(t * 1.9 + i * 1.7)]} scale={[0.044, 0.07, 0.012]} castShadow />)}</> : null}</group>; };
/** trouxa de pano nas costas de um ratinho (metros do rato em pé, s = 1) */
export const Trouxa: React.FC<{ p: V3; c: string; s?: number }> = ({ p, c, s = 1 }) => { const m = mat("algodao", c, { m: 0.12 }); return <group position={p} scale={s}><mesh geometry={GEO.sphM} material={m} scale={[0.72, 0.62, 0.7]} castShadow receiveShadow />{[-1, 1].map((k) => <mesh key={k} geometry={GEO.sphM} material={m} position={[0.1 * k, 0.36, 0]} rotation={[0, 0, -0.7 * k]} scale={[0.1, 0.26, 0.12]} castShadow />)}<mesh geometry={GEO.sphM} material={m} position={[0, 0.29, 0]} scale={[0.17, 0.12, 0.17]} /></group>; };
