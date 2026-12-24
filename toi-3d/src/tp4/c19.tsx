// CENA 19 · só luz. A bolha do Gil volta (e você entende); no outro ano novo a cidade inteira está na avenida, com bicho e tudo, e os fogos sobem mudos.
import React from "react";
import { arte2 } from "../pecas/arte";
import { CachecolNovo, CadeiraPraiaNova, PastaNova } from "../pecas/noite/coisas";
import * as THREE from "three";
import { Alguem } from "../cidade/gente";
import { Figuras, Pessoa } from "../cidade/lugares/rio-gente";
import { Repete } from "../cidade/malhas";
import type { Obra } from "../cidade/obra";
import { AVO } from "../elenco/adultos";
import { DUDA, HEROI, LIA, TEO, TURMA } from "../elenco/gente";
import { GIL } from "../elenco/gil";
import { SucoNaMao } from "../elenco/objetos";
import { AvoE, GilE, NoraE } from "../elenco/objetos-adultos";
import { Def, F, M, PoseP, World, seq, soma } from "../v4/atuar";
import { TAB } from "../v4/lugar-sala";
import { GEO, Seg, TM, Traco } from "../v4/malha";
import { Cx } from "../v4/mundo";
import { PI, V3, cl, kick, mix, rnd, sm } from "../v4/num";
import { Cam, Ctx } from "../v4/palco";
import type { Plano4, Saida4 } from "./Ep";
import { Bicho, CAPIVARA, COELHO, GATO, OVELHA, VACA } from "./bichos";
import { Bolhas, COR, falaBolhas } from "./bolha";
import { LE, O } from "./c01";
import { PORTAO, QX, QZ, Y, rua } from "./c02f";
import { AC, Eu as Eu4, HX, HZ, LE as LE4, NAMESA, Turma4, W5, boca, sala } from "./c04";
import { Balsa, VIRALATA } from "./c16";
import { S_REAL } from "./corre";
import { cabB } from "./duplas";
import { CORES_F, Fogo, Fogos, LuzFogo, clarao, salva } from "./fogos";
import { Manada } from "./manada";
import { Pombo } from "./pombos";
import { SENTADO } from "./quarto4";
import { Quase, olhoQ, topoQ } from "./quase";
import { T, Tf, blas } from "./tempo";
import { BALSA, CidadeQuieta, L, LuzCara, S, ZA, chaoAv, naCara, naRua, pl } from "./util4";

// ---------------- 19.1 a 19.5 · a sala
const G19: V3 = [-0.45, TAB, -2.95], SEMF = [2, 7];
const gil = (o: (t: number) => PoseP = () => ({})) => (t: number): S => ({ p: LE4(t, o(t)), w: { pos: G19, ry: 0 } });
const abreG = (t: number): PoseP => { const a = T("19.1", "abre"); return { np: 0.3 - 0.22 * sm(a - 0.3, a, t), mo: 0.5 * sm(a, a + 0.18, t), mw: 0.36, b0: 0.4 * sm(a, a + 0.2, t), b1: 0.4 * sm(a, a + 0.2, t) }; };
const s1 = (c: Ctx) => { const u = sm(0, c.d, c.tt), cam: Cam = { p: [mix(-1.5, -1.15, u), mix(1.95, 1.72, u), mix(2.9, 1.7, u)], l: [-0.55, 1.28, -2.95], fov: 41 }; return sala(c, cam, <><Turma4 c={c} cam={cam} /><Eu4 c={c} cam={cam} f={(k) => ({ p: soma(seq(k, [[0, [F.neutro, NAMESA, { ny: 0.2, np: -0.06, h1: "pinca" }]]]), { nr: 0.05 * Math.sin(k * 2.2) }), w: W5({}, k) })} /><GilE at={gil(abreG)} t={c.t} t0={c.t - c.tt} cam={cam.p} q={900} a={AC()} /></>, { alvo: [-1, 1, -0.5], r: 3.4, cara: [[0.6, 2.4, 0], G19, 0.6] }); };
const falaG = (t: number): PoseP => ({ np: 0.1, mo: 0.08 + 0.55 * boca(t, "19.2"), mw: 0.4, b0: 0.35 + 0.2 * boca(t, "19.2"), b1: 0.35 + 0.2 * boca(t, "19.2"), nr: 0.05 * Math.sin(t * 5), te: 0.2 });
const s2 = (c: Ctx) => { const cam: Cam = { p: [-0.05, 1.5, -1.12 - 0.05 * c.tt], l: [-0.55, 1.44, -2.95], fov: 40 }, g = gil(falaG), bc = (t: number) => naCara(GIL, g(t), [0, -0.29, 0.6]); return sala(c, cam, <><GilE at={g} t={c.t} t0={c.t - c.tt} cam={cam.p} q={1500} a={() => ({ ...AC()(), bigode: [0.5 * boca(c.t, "19.2"), 0.5 * boca(c.t, "19.2")] })} /><Bolhas t={c.t} lista={falaBolhas(c.t, blas("19.2"), bc, COR.gil, { r: 0.14, sobe: 0.2, vive: 9, vai: [-0.42, 0, 0.3], varia: 0.2, seed: 4 })} /></>, { f: { semEsq: false }, cara: [[0.6, 2.2, -0.6], G19, 0.7], raios: 0 }); };
// ele olha para a janela; as bolhas vão atrás do olhar
const s3 = (c: Ctx) => { const o = c.t - c.tt, v = sm(T("19.3", "olha") - o - 0.1, T("19.3", "olha") - o + 0.25, c.tt), cam: Cam = { p: [-1.45 - 0.05 * c.tt, 1.46, -1.15], l: [-0.75, 1.42, -2.95], fov: 40 }, g = gil(() => ({ ny: -0.95 * v, np: 0.12 - 0.08 * v, gx: -0.7 * v, o0: 0.7, o1: 0.7, mo: 0.06 })), bc = naCara(GIL, gil()(c.t), [0, -0.29, 0.6]); return sala(c, cam, <><GilE at={g} t={c.t} t0={o} cam={cam.p} q={1500} a={AC()} /><Bolhas t={c.t} lista={[0, 1, 2].map((i) => ({ p: [bc[0] - 0.45 - 0.42 * i - 0.25 * c.tt, 1.5 + 0.16 * i + 0.05 * Math.sin(c.t * 1.6 + i * 2), -2.15 + 0.2 * i] as V3, r: [0.14, 0.12, 0.15][i], c1: COR.gil[0], c2: COR.gil[1], seed: 4 + i * 3.7 }))} /></>, { cara: [[-1.6, 2.2, -0.6], G19, 0.7], raios: 0 }); };
// os três pombos no peitoril: os três sabem; cada um olha para um lado
const s4 = (c: Ctx) => { const o = c.t - c.tt, a = [T("19.4", "olham"), T("19.4", "tres", 1), T("19.4", "lados")].map((x) => sm(x - o - 0.03, x - o + 0.1, c.tt)), cam: Cam = { p: [-3.42 + 0.05 * c.tt, 1.27, -0.06], l: [-4.92, 1.215, -0.05], fov: 36 }; return sala(c, cam, <>{([0, 1, 2] as const).map((i) => <Pombo key={i} i={i} p={[-4.92, 1.035, [0.36, -0.05, -0.46][i]]} ry={PI / 2} t={c.t} s={0.29} cab={[[0, 1.15 * a[0], 0.05], [-0.65 * a[1], 0, 0.05], [0, -1.2 * a[2], -0.05]][i] as V3} f={{ palp: [0.15, 0.1, 0.35][i], gx: [0.9 * a[0], 0, -0.9 * a[2]][i], gy: [0, 0.9 * a[1], 0.2][i], sb: 0.5 * a[i], sorri: 0.05 }} />)}</>, { alvo: [-4.6, 1.1, -0.05], r: 1.4, cara: [[-2.6, 2, 0.4], [-4.9, 1.1, 0], 0.7], raios: 0 }); };
/** a capa da pasta em cima da prova: `k` 0 aberta .. 1 fechada */
const Pasta1: React.FC<{ k: number }> = ({ k }) => <group position={[HX - 0.2, 0.684, HZ - 0.44]}><mesh position={[0.17, 0.002, 0]} rotation={[-PI / 2, 0, 0]}><planeGeometry args={[0.3, 0.4]} /><meshToonMaterial color="#fffaf0" /></mesh><group rotation={[0, 0, PI * 0.97 * (1 - k)]}><Cx s={[0.36, 0.012, 0.46]} p={[0.18, 0.006, 0]} c="#ff8a5c" rd={0.004} /></group></group>;
const Pasta: React.FC<{ k: number }> = (p) => arte2() ? <PastaNova p={[HX - 0.2, 0.684, HZ - 0.44]} k={p.k} /> : <Pasta1 {...p} />;
const s5 = (c: Ctx) => { const o = c.t - c.tt, f = T("19.5", "entendeu") - o, k = sm(f - 0.28, f + 0.02, c.tt), bt = kick(c.tt - f, 24, 10), cam: Cam = { p: [HX + 0.7, 1.24, HZ - 1.72 + 0.05 * c.tt], l: [HX - 0.02, 1.03, HZ], fov: 37 }; return sala(c, cam, <><Turma4 c={c} cam={cam} sem={[0, 1, 2, 3, 4]} /><Eu4 c={c} cam={cam} seed={3} q={1900} f={(u) => ({ p: seq(u, [[0, [F.sagaz, NAMESA, { ny: 0.55, gx: 0.6, np: 0.02, mc: 0.5, mw: 0.4 }]], [f - 0.1, [F.sorriso, { ny: 0.05, gx: 0, np: 0.06, mc: 0.85, mw: 0.5, b0: 0.45, b1: 0.1, o1: 0.75 }], 0.2]]), w: { ...W5({}, u), w1: [[HX - 0.2 + 0.36 * Math.cos(PI * 0.97 * (1 - k)) + 0.02, 0.74 + 0.36 * Math.sin(PI * 0.97 * (1 - k)), HZ - 0.4], 1] } })} /><Pasta k={k} /></>, { foco: [HX, 1.05, HZ], faixa: 0.7, boke: 2, tremor: [0, 0.004 * bt, 0], cara: [[HX + 0.6, 2, HZ - 2], [HX, 1, HZ], 0.5] }); };

// ---------------- cadeira de praia e quem senta nela
const LISTRA: [string, string][] = [["#e8453b", "#fff6e2"], ["#2f9df0", "#fff6e2"], ["#ffc42e", "#fff6e2"], ["#38b089", "#fff6e2"], ["#ff7ab8", "#fff6e2"], ["#8a5bea", "#ffe27a"]];
const CadeiraPraia1: React.FC<{ p: V3; ry?: number; s?: number; i?: number }> = ({ p, ry = LE, s = 1, i = 0 }) => { const [a, b] = LISTRA[i % 6]; return <group position={p} rotation={[0, ry, 0]} scale={s}>{[-1, 0, 1].map((k) => <React.Fragment key={k}><Cx s={[0.19, 0.035, 0.46]} p={[k * 0.19, 0.235, 0.03]} r={[-0.16, 0, 0]} c={k ? a : b} rd={0.012} /><Cx s={[0.19, 0.66, 0.035]} p={[k * 0.19, 0.5, -0.31]} r={[-0.4, 0, 0]} c={k ? a : b} rd={0.012} /></React.Fragment>)}
  {[-1, 1].map((k) => <React.Fragment key={k}><Seg a={[k * 0.31, 0.02, 0.24]} b={[k * 0.31, 0.86, -0.46]} r={0.02} c="#d99a52" ol={0.8} /><Seg a={[k * 0.31, 0.02, -0.4]} b={[k * 0.31, 0.3, 0.27]} r={0.02} c="#d99a52" ol={0.8} /><Seg a={[k * 0.33, 0.44, 0.2]} b={[k * 0.33, 0.46, -0.16]} r={0.024} c="#b9763a" ol={0.8} /><Seg a={[k * 0.33, 0.44, 0.17]} b={[k * 0.31, 0.29, 0.25]} r={0.016} c="#d99a52" ol={0.8} /></React.Fragment>)}</group>; };
export const CadeiraPraia: React.FC<{ p: V3; ry?: number; s?: number; i?: number }> = (p) => arte2() ? <CadeiraPraiaNova {...p} a={LISTRA[(p.i ?? 0) % 6][0]} b={LISTRA[(p.i ?? 0) % 6][1]} ry={p.ry ?? LE} sem={p.i} /> : <CadeiraPraia1 {...p} />;
/** sentado na cadeira de praia: bacia a 0,34 do chão, calcanhar na frente */
const naPraia = (d: Def, x: number, z: number, ry = LE, t = 0, i = 0): World => { const y0 = chaoAv(x), s = Math.sin(ry), c = Math.cos(ry), f = d.k * d.leg * 0.8, pe = (k: number): V3 => [x + c * k * 0.1 + s * f, y0 + 0.1 + 0.02 * Math.max(0, Math.sin(t * 2.4 + i + k * 1.5)), z - s * k * 0.1 + c * f]; return { pos: [x, y0 + 0.34 - d.k * (d.foot + d.leg * 0.985), z], ry, wf0: [pe(-1), 1], wf1: [pe(1), 1] }; };
const DESCANSO: PoseP = { m0: [-0.05, -0.55, 0.5], m1: [-0.05, -0.55, 0.5], h0: "solta", h1: "solta", cp: -0.16, np: -0.1 };
type Quem = { d: Def; x: number; z: number; i: number; ry?: number; pose: (t: number) => PoseP; E?: React.FC<any>; a?: any; q?: number };
const Sentado: React.FC<{ g: Quem; c: Ctx; cam: Cam; children?: (s: S) => React.ReactNode }> = ({ g, c, cam, children }) => { const at = (t: number): S => ({ p: soma(seq(1, [[0, [F.alegre, DESCANSO, g.pose(t)]]]), { nr: 0.04 * Math.sin(t * 1.3 + g.i), sh: 0.03 * Math.sin(t * 2 + g.i) }), w: naPraia(g.d, g.x, g.z, g.ry ?? LE, t, g.i) }), E = g.E; return <><CadeiraPraia p={[g.x, chaoAv(g.x), g.z]} ry={g.ry ?? LE} i={g.i} />{E ? <E at={at} t={c.t} t0={c.t - c.tt} cam={cam.p} q={g.q ?? 900} a={g.a} /> : <Alguem d={g.d} at={at} t={c.t} cam={cam.p} seed={g.i + 2} q={g.q ?? 900} />}{children?.(at(c.t))}</>; };
/** cachecol da vaca */
const Cachecol1: React.FC<{ p: V3; ry: number; s: number; t: number }> = ({ p, ry, s, t }) => <group position={p} rotation={[0, ry, 0]} scale={s}><TM geo={GEO.tor} c="#e8453b" p={[0, 0.97, 0.03]} r={[PI / 2, 0, 0]} s={[0.94, 0.94, 2.1]} /><TM geo={GEO.tor} c="#ffc42e" p={[0, 1.05, 0.03]} r={[PI / 2, 0, 0]} s={[0.86, 0.86, 1.3]} /><group position={[0.24, 0.95, 0.42]} rotation={[-0.12, 0, 0.12 + 0.08 * Math.sin(t * 2.2)]}>{[0, 1, 2, 3].map((k) => <Cx key={k} s={[0.22, 0.13, 0.06]} p={[0, -0.08 - 0.125 * k, 0]} c={k % 2 ? "#ffc42e" : "#e8453b"} rd={0.03} />)}</group></group>;
const Cachecol: React.FC<{ p: V3; ry: number; s: number; t: number }> = (p) => arte2() ? <CachecolNovo {...p} /> : <Cachecol1 {...p} />;

// ---------------- a plateia da avenida: gente e bicho, um sim, um não, todos virados para o rio
const PASSO = 2.35, COLS = 7, TOPS = ["#e8453b", "#ffc42e", "#2f9df0", "#38c06a", "#ff7ab8", "#8a5bea", "#ff8a1f", "#19b5a5", "#fff4de"], CABS = ["#25213b", "#5a3018", "#ffcf4a", "#7a4524", "#d6daea"], EST = ["tigela", "coque", "longo", "bone", "touca", "careca"] as const;
const lugar = (n: number, x0: number): V3 => { const r = Math.floor(n / COLS), x = x0 + r * PASSO + 0.3 * (rnd(n * 3) - 0.5); return [x, chaoAv(x), ZA - 4.2 + (n % COLS) * 1.4 + (r % 2) * 0.35 + 0.16 * (rnd(n * 5) - 0.5)]; };
export const Povo: React.FC<{ t: number; cam: V3; x0: number; filas: number; livre?: (x: number, z: number) => boolean; semente?: number }> = ({ t, cam, x0, filas, livre, semente = 0 }) => {
  const N = React.useMemo(() => Array.from({ length: filas * COLS }, (_, n) => n).filter((n) => { const p = lugar(n, x0); return !livre?.(p[0], p[2]); }), [x0, filas, semente]), H = N.filter((n) => (Math.floor(n / COLS) + (n % COLS)) % 2 === 0), B = N.filter((n) => (Math.floor(n / COLS) + (n % COLS)) % 2 === 1);
  const G = React.useMemo<Pessoa[]>(() => H.map((n) => { const h = (k: number) => rnd(n * 2.7 + k + semente); return { r: { top: h(1) < 0.45 ? "#fff8ea" : TOPS[Math.floor(h(2) * 9)], cabelo: CABS[Math.floor(h(3) * 5)], est: EST[Math.floor(h(4) * 6)], chapeu: TOPS[Math.floor(h(5) * 9)], calca: ["#3b3f78", "#5a4a7c", "#27509a", "#f6f1e6"][Math.floor(h(6) * 4)] }, at: (T: number) => { const p = lugar(n, x0), s = 0.82 + 0.3 * h(7), w = Math.sin(T * (0.5 + h(8)) + n); return { p: [p[0], p[1] + 0.27 - 0.47 * s, p[2]], ry: LE + 0.3 * (h(9) - 0.5), s, tomba: [-0.12, 0.03 * w], l: [1.4, 1.4], b: [[0.7 + 0.1 * w, 0.18], h(10) > 0.7 ? [2.5 + 0.2 * w, 0.4] : [0.7 - 0.1 * w, 0.18]], cab: [-0.34 - 0.12 * h(11), 0.3 * w * h(12), 0.08 * w], boca: 0.25 + 0.4 * h(13), ve: false }; } }; }), [H.length, x0, semente]);
  return <><Figuras nome={`povo19-${x0}-${semente}`} gente={G} t={t} cam={cam} ate={90} />
    <Repete nome="cadeira19" n={H.length} f={(o: Obra) => { for (const k of [-1, 0, 1]) { const q = k ? "#e8453b" : "#fff6e2"; o.cx([k * 0.19, 0.235, 0.03], [0.19, 0.035, 0.46], q, { r: [-0.16, 0, 0], ol: 0.012 }); o.cx([k * 0.19, 0.5, -0.31], [0.19, 0.66, 0.035], q, { r: [-0.4, 0, 0], ol: 0.012 }); } for (const k of [-1, 1]) { o.barra([k * 0.31, 0.02, 0.24], [k * 0.31, 0.86, -0.46], 0.02, "#d99a52", { ol: 0.01 }, 6); o.barra([k * 0.31, 0.02, -0.4], [k * 0.31, 0.3, 0.27], 0.02, "#d99a52", { ol: 0.01 }, 6); } }} onde={(i) => ({ p: lugar(H[i], x0), ry: LE + 0.3 * (rnd(H[i] * 2.7 + 9 + semente) - 0.5) })} />
    <Manada n={B.length} t={t} semente={semente + 5} so={[["gato", 14], ["cachorro", 22], ["cavalo", 7], ["vaca", 6], ["capi", 10], ["ovelha", 16], ["coelho", 14], ["mico", 8]]} anda={(i) => { const p = lugar(B[i], x0); return { p, ry: LE + 0.5 * (rnd(i * 7) - 0.5), fase: 0, amp: 0, freia: 0 }; }} /></>; };

// ---------------- os fogos mudos
const SOBE = T("19.7", "sobem") - 0.25, ABRE = SOBE + 1.55, LUZ = T("19.8");
const f9 = (t0: number, em: V3, i: number, o: Partial<Fogo> = {}): Fogo => ({ t0, de: [BALSA[0] + ((i * 1.7) % 8) - 4, BALSA[1], BALSA[2] + ((i * 0.9) % 3) - 1.5], em, cor: CORES_F[i % 6], cor2: CORES_F[(i * 5 + 2) % 7], r: 24, tipo: (["dupla", "bola", "palma", "bola"] as const)[i % 4], seed: i * 3.3 + 1, n: 150, sobe: 1.5, ...o });
export const FG19: Fogo[] = [...[-34, 14, -12, 34, -52, 2, -24].map((x, i) => f9(SOBE + 0.13 * i, [x * 0.8, 40 + 9 * rnd(i * 3), -30 + 34 * (rnd(i * 5) - 0.35)], i)),
  ...Array.from({ length: Math.ceil((LUZ + 0.8 - ABRE) / 0.21) }, (_, i) => f9(ABRE + 0.35 + 0.21 * i - 1.2, [-66 + 92 * rnd(i * 3 + 1), 32 + 38 * rnd(i * 5 + 2), -46 + 84 * rnd(i * 7 + 3)], i + 7, { sobe: 1.2, r: 19 + 13 * rnd(i * 11) })),
  // a última salva: chuva de ouro, que fica
  ...Array.from({ length: 11 }, (_, i) => f9(LUZ + 1.05 + 0.11 * i - 1.2, [-62 + 78 * rnd(i * 13 + 4), 40 + 26 * rnd(i * 17), -48 + 88 * ((i * 0.618) % 1)], i, { sobe: 1.2, tipo: "salgueiro", cor: "#ffd27a", cor2: "#fff2c8", r: 30, n: 120, dura: 4.8 }))];
const Ceu19: React.FC<{ c: Ctx; cam: V3; k?: number }> = ({ c, cam, k = 1 }) => <><CidadeQuieta cam={cam} t={c.t} /><Fogos fs={FG19} t={c.t} /><LuzFogo fs={FG19} t={c.t} k={k} /></>;

// 19.5b · «portão», rápido e seco: o bairro inteiro sentado, esperando você
const P5: { d: Def; x: number; z: number; ry: number; o: PoseP; seed: number }[] = [{ d: LIA, x: -1.12, z: 0.1, ry: 0.16, o: { m1: M.altoV, h1: "aberta" }, seed: 2 }, { d: TEO, x: 0.05, z: -0.34, ry: 0, o: { m0: [-0.2, -0.45, 0.6], m1: [-0.2, -0.45, 0.6] }, seed: 3 }, { d: DUDA, x: 0.72, z: 0.02, ry: -0.12, o: { ...F.tedio, mc: 0.35, m0: [-0.2, -0.45, 0.6], m1: [-0.2, -0.45, 0.6] }, seed: 4 }];
const s5b = (c: Ctx) => { const v = sm(0.12, 0.3, c.tt), QP: V3 = [QX, Y, QZ + 0.62], tp = topoQ(QP, 0.08, S_REAL.quase, [0, 0, 0], "senta"), VX: V3 = [QX + 1.95, Y, QZ + 0.0]; return rua({ ...PORTAO, p: [PORTAO.p[0] - 0.5, 0.95, PORTAO.p[2] + 0.2], fov: 35 }, <>
  <CadeiraPraia p={[QX - 1.85, Y, QZ + 0.12]} ry={0.25} i={0} /><AvoE at={() => ({ p: seq(1, [[0, [F.sorriso, DESCANSO, { np: 0.02 }]]]), w: (() => { const w = naPraia(AVO, -110, 0, 0, c.t); const s: World = { ...w, pos: [QX - 1.85, Y + 0.34 - AVO.k * (AVO.foot + AVO.leg * 0.985), QZ + 0.12], ry: 0.25, wf0: [[QX - 1.85 - 0.02, Y + 0.1, QZ + 0.52], 1], wf1: [[QX - 1.85 + 0.2, Y + 0.1, QZ + 0.48], 1] }; return s; })() })} t={c.t} cam={PORTAO.p} />
  {P5.map((g) => <Alguem key={g.seed} d={g.d} at={() => ({ p: seq(1, [[0, [F.alegre, SENTADO, { m0: [-0.12, -0.35, 0.66], m1: [-0.12, -0.35, 0.66], h0: "solta", h1: "solta", ny: 0.55 * (1 - v) * (g.seed % 2 ? 1 : -1), np: 0.05 }, g.o]]]), w: { pos: [QX + g.x, Y - 0.03, QZ + g.z], ry: g.ry } })} t={c.t} cam={PORTAO.p} seed={g.seed} q={900} />)}
  <Quase t={c.t} s={S_REAL.quase} p={QP} ry={0.08} rabo={1} cab={[-0.05, 0.5 * (1 - v), 0.06]} f={{ sorri: 0.9, abre: 0.3 * v }} /><Pombo i={1} p={[tp[0], tp[1] - 0.05, tp[2]]} ry={0.2} t={c.t} s={0.25} cab={[0, 0.6 * (1 - v), 0]} />
  <Bicho e={GATO} p={[QX - 0.62, Y, QZ + 0.72]} ry={0.2} s={0.42} t={c.t} cab={[0, -0.7 * (1 - v), 0]} f={{ sorri: 0.5 }} rabo={0.6} /><Bicho e={CAPIVARA} p={[QX - 1.45, Y, QZ + 1.0]} ry={0.3} s={0.5} t={c.t} f={{ palp: 0.4, sorri: 0.6 }} /><Bicho e={VACA} p={VX} ry={-0.3} s={0.98} t={c.t} cab={[0.05, -0.5 * (1 - v), 0]} f={{ sorri: 0.6, gx: -0.2 }} rabo={0.6} /><Bicho e={COELHO} p={[QX + 0.62, Y, QZ + 0.86]} ry={-0.2} s={0.36} t={c.t} cab={[0, 0.7 * (1 - v), 0]} f={{ sorri: 0.6 }} /></>, c, { alvo: [QX, 0.8, QZ + 0.3], de: [QX + 3, 3, -56], r: 5, k: 0.6, foco: [QX, 0.8, QZ + 0.4], faixa: 2.4, boke: 1.4, hora: 17.1 }); };

// ---------------- 19.6 e 19.7b · a avenida, um ano depois: quem está em volta da vaca
const XV = -104, SV = 0.92;
const Vizinhos: React.FC<{ c: Ctx; cam: Cam; olha?: number }> = ({ c, cam, olha = 0 }) => { const y = chaoAv(XV), t = c.t, ceu: PoseP = { np: -0.1 - 0.22 * olha, gy: 0.8 * olha, mo: 0.12 + 0.3 * olha, o0: 1 + 0.15 * olha, o1: 1 + 0.15 * olha }, VP: V3 = [XV - 0.05, y + 0.3, ZA], h = cabB(VACA);
  const gilG: Quem = { d: GIL, x: XV + 2.3, z: ZA + 1.75, i: 1, ry: LE - 0.1, E: GilE, a: AC(), pose: () => ({ np: 0.28, m0: [-0.1, -0.35, 0.62], m1: [-0.12, -0.3, 0.66], h1: "pinca" }) }, avo: Quem = { d: AVO, x: XV + 1.9, z: ZA - 1.75, i: 2, E: AvoE, pose: () => ({ ...ceu, m0: [-0.25, -0.35, 0.55], m1: [-0.25, -0.35, 0.55] }) }, du: Quem = { d: DUDA, x: XV + 4.9, z: ZA + 2.35, i: 3, ry: LE - 0.15, pose: () => ({ ...F.tedio, mc: 0.4, m1: [-0.24, 0.04, 0.54], h1: "punho", ny: 0.35 * (1 - olha), ...(olha ? ceu : {}) }) }, no: Quem = { d: undefined as any, x: XV + 5.2, z: ZA - 2.3, i: 4, E: NoraE, pose: () => ({ ...ceu }) }, li: Quem = { d: LIA, x: XV + 7.9, z: ZA + 1.95, i: 5, ry: LE - 0.1, pose: (T) => ({ ...ceu, m0: M.altoV, h0: "aberta", m1: [M.altoV[0], M.altoV[1] + 0.06 * Math.sin(T * 7), M.altoV[2]], h1: "aberta" }) }, da: Quem = { d: TURMA[1], x: XV + 7.6, z: ZA - 1.75, i: 0, pose: () => ({ ...ceu, m0: [-0.25, -0.35, 0.55], m1: [-0.25, -0.35, 0.55] }) };
  const sen = (e: any, x: number, z: number, s: number, i: number, o: any = {}) => <><CadeiraPraia p={[x, chaoAv(x), z]} ry={o.ry ?? LE} i={i} s={o.cs ?? 1} /><Bicho e={e} p={[x - 0.03, chaoAv(x) + 0.25 * (o.cs ?? 1), z]} ry={o.ry ?? LE} s={s} t={t} seed={i} cab={o.cab ?? [-0.05 - 0.2 * olha, 0.1 * Math.sin(t * 0.9 + i), 0.06 * Math.sin(t * 1.2 + i)]} f={{ sorri: 0.7, gy: 0.6 * olha, abre: 0.15 * olha, ...o.f }} rabo={0.7} ore={o.ore ?? 0.1} /></>;
  const colo = (g: Quem, e: any, s: number) => <Bicho e={e} p={[g.x + 0.3, chaoAv(g.x) + 0.42, g.z]} ry={LE} s={s} t={t} seed={g.i} cab={[-0.05 - 0.2 * olha, 0.15 * Math.sin(t * 0.8 + g.i), 0]} f={{ palp: 0.25 * (1 - olha), sorri: 0.7, gy: 0.6 * olha }} rabo={0.5} />;
  return <><CadeiraPraia p={[XV, y, ZA]} i={3} s={1.62} /><Bicho e={VACA} p={VP} ry={LE} s={SV} t={t} cab={[-0.04 - 0.22 * olha, 0.12 * Math.sin(t * 0.8), 0.05 * Math.sin(t * 1.1)]} f={{ sorri: 0.75, gy: 0.7 * olha, palp: 0.12 * (1 - olha), abre: 0.2 * olha }} rabo={0.5} ore={0.15} /><Cachecol p={[VP[0], VP[1] - (0.98 - h[1] + 0.36) * SV, VP[2]]} ry={LE} s={SV} t={t} />
    <Sentado g={gilG} c={c} cam={cam} /><Pombo i={2} p={[gilG.x - 0.02, chaoAv(gilG.x) + 1.62, gilG.z]} ry={LE + 0.3} t={t} s={0.24} cab={[-0.2 * olha, 0.2 * Math.sin(t), 0]} />
    <Sentado g={avo} c={c} cam={cam} />{colo(avo, GATO, 0.42)}
    <Sentado g={du} c={c} cam={cam}>{(s) => <SucoNaMao d={DUDA} s={s} />}</Sentado>{sen(VIRALATA, XV + 4.6, ZA + 3.4, 0.6, 2, { cab: [-0.05, 0.6 * Math.sin(t * 1.7) * (olha ? 1 : 0.2), 0.25 * Math.sin(t * 1.7 + 1)], ore: 0.5 })}
    <Sentado g={{ ...no, d: TURMA[0] }} c={c} cam={cam} />{sen(CAPIVARA, XV + 4.8, ZA - 3.45, 0.6, 5, { f: { palp: 0.4 } })}
    <Sentado g={li} c={c} cam={cam} />{sen(OVELHA, XV + 7.6, ZA + 3.1, 0.58, 1)}<Sentado g={da} c={c} cam={cam} />{colo(da, COELHO, 0.36)}</>; };
const livre19 = (x: number, z: number) => x > XV - 1.6 && x < XV + 9 && Math.abs(z - ZA) < 5.4;
const s6 = (c: Ctx) => { const k = c.tt / c.d, u = k * k * (3 - 2 * k), x = mix(XV + 2.05, XV + 12.5, u), cam: Cam = { p: [x, chaoAv(x) + mix(1.05, 3.7, u ** 1.6), ZA + mix(0.25, 0.5, u)], l: [mix(XV, XV + 3.4, u), chaoAv(XV) + mix(1.12, 0.75, u), ZA + mix(0, 0.1, u)], fov: mix(38, 47, u) }; return naRua(cam, <><CidadeQuieta cam={cam.p} t={c.t} /><LuzCara de={[x + 6, 7, ZA + 3]} a={[XV, 1, ZA]} k={1.05} c="#ffe2bd" /><Vizinhos c={c} cam={cam} /><Povo t={c.t} cam={cam.p} x0={-134} filas={18} livre={livre19} /></>, { foco: mix(2.1, 9, u), faixa: mix(1.6, 9, u), boke: 1.5, rua: { sombra: { p: [mix(XV, XV + 5, u), 0.5, ZA], r: mix(3.5, 9, u) } } }); };
// 19.7 · sobem todos, mudos: da água, olhando para cima
const s7 = (c: Ctx) => { const u = sm(0, c.d, c.tt), cam: Cam = { p: [15.5 - 0.6 * c.tt, -1.35, -15.5], l: [mix(-0.5, -3, u), mix(8, 25, sm(0.3, 1.9, c.tt)), -32], fov: 62 }; return naRua(cam, <><Ceu19 c={c} cam={cam.p} k={0.7} /><Balsa t={c.t} u={c.t - SOBE + 0.2} lamp={0} /></>, { faixa: 400, rua: { sombra: { p: [0, -2, -30], r: 9 } } }); };
const hex = (t: number) => `#${clarao(FG19, t).cor.clone().lerp(new THREE.Color("#fff4e4"), 0.55).getHexString()}`;
// ninguém corre, ninguém se encolhe: a fila inteira de boca aberta
const s7b = (c: Ctx) => { const cam: Cam = { p: [XV + 6.4 - 0.12 * c.tt, 1.5, ZA + 0.35], l: [XV, 1.12, ZA + 0.05], fov: 40 }, q = clarao(FG19, c.t); return naRua(cam, <><Ceu19 c={c} cam={cam.p} /><LuzCara de={[XV + 12, 9, ZA + 2]} a={[XV, 1, ZA]} k={0.75 + 0.7 * q.k} c={hex(c.t)} /><Vizinhos c={c} cam={cam} olha={1} /><Povo t={c.t} cam={cam.p} x0={-134} filas={18} livre={livre19} /></>, { foco: 5.2, faixa: 3.2, boke: 1.6, rua: { sombra: { p: [XV + 1, 0.5, ZA], r: 5 } } }); };

// o mesmo lugar da cena 1
const XF = -112, YF = chaoAv(XF), QF: V3 = [XF + 0.02, YF, ZA - 0.4], EUF: V3 = [XF - 0.04, YF - 0.03, ZA + 0.3];
/** os fogos dentro do olho: os mesmos, do tamanho de uma íris */
const FO: Fogo[] = Array.from({ length: 9 }, (_, i) => ({ t0: ABRE + 0.55 + 0.17 * i, de: [0, -20, 0], em: [-26 + 52 * ((i * 0.618) % 1), -14 + 34 * rnd(i * 3 + 2), 0] as V3, cor: CORES_F[i % 6], cor2: CORES_F[(i + 3) % 7], r: 26, tipo: (["bola", "dupla", "palma"] as const)[i % 3], sobe: 0.04, n: 90, seed: i * 5.1 }));
const s7c = (c: Ctx) => { const e = olhoQ(QF, LE, S_REAL.quase, 1), k = mix(0.62, 0.4, sm(0, c.d, c.tt)), cam: Cam = { p: [e.p[0] + e.n[0] * k, e.p[1] + e.n[1] * k + 0.015, e.p[2] + e.n[2] * k], l: [e.p[0], e.p[1] + 0.006, e.p[2]], fov: 24 }, ry = Math.atan2(e.n[0], e.n[2]); return naRua(cam, <><Ceu19 c={c} cam={cam.p} /><LuzCara de={[XF + 5, 4, ZA - 1]} a={QF} k={0.8} c={hex(c.t)} /><Quase t={c.t} s={S_REAL.quase} p={QF} ry={LE} f={{ arreg: 0.35, sb: 0.5, sorri: 0.6, iris: 1.12 }} /><group position={[e.p[0] + e.n[0] * 0.006, e.p[1] + e.n[1] * 0.006, e.p[2] + e.n[2] * 0.006]} rotation={[0, ry, 0]} scale={[0.00075, 0.00075, 0.00006]}><Fogos fs={FO} t={c.t} g={1.7} brilho={1.1} seco /></group></>, { foco: e.p, faixa: 0.14, boke: 2, rua: { sombra: { p: QF, r: 1.5 } } }); };
// 19.8 · «Só luz.» Você e ele, de costas. As suas mãos não estão nos ouvidos de ninguém
const s8 = (c: Ctx) => { const u = sm(0, c.d, c.tt), enc = sm(1.9, 2.7, c.tt), q = clarao(FG19, c.t), cam: Cam = { p: [mix(XF - 1.75, XF - 3.1, u), YF + mix(0.6, 0.98, u), ZA + 0.02], l: [XF + 8, mix(2.7, 4.1, u), ZA - 0.05], fov: 42 };
  return naRua(cam, <><Ceu19 c={c} cam={cam.p} k={1.1} /><LuzCara de={[XF - 6, 3.4, ZA + 2.5]} a={[XF, 0.6, ZA]} k={0.4 + 0.25 * q.k} c={hex(c.t)} />
    <Alguem d={HEROI} at={L(c, (x) => ({ p: soma(seq(x, [[0, [F.esperanca, SENTADO, { np: -0.2, cp: 0.04, m0: [0.28, -0.72, 0.1], h0: "aberta", m1: [0.3, -0.5, -0.1], h1: "aberta", mo: 0.1 }]]]), { nr: 0.03 * Math.sin(x * 1.2) - 0.16 * enc, cr: -0.05 * enc }), w: { pos: EUF, ry: LE, w1: [[QF[0] - 0.24, YF + 0.36, QF[2] + 0.02], 1] } }))} t={c.t} cam={cam.p} seed={7} q={1400} />
    <Quase t={c.t} s={S_REAL.quase} p={QF} ry={LE} rabo={0.85 * (1 - 0.55 * enc)} cab={[-0.22, 0.06, 0.26 * enc]} cabP={[0.16 * enc, -0.02 * enc, 0]} f={{ sorri: 0.8 }} />
    <Povo t={c.t} cam={cam.p} x0={XF + 3.1} filas={20} semente={3} /></>, { foco: 2.6, faixa: 60, boke: 0.8, rua: { sombra: { p: [XF + 3, 0.4, ZA], r: 7 } } }); };

export const C19: Plano4[] = [pl("19.1", T("19.1") - 0.14, s1), pl("19.2", T("19.2") - 0.12, s2), pl("19.3", T("19.3") - 0.1, s3), pl("19.4", T("19.4") - 0.12, s4), pl("19.5", T("19.5") - 0.12, s5), pl("19.5b", Tf("19.5") + 0.14, s5b),
  pl("19.6", T("19.6") - 0.1, s6), pl("19.7", SOBE - 0.35, s7), pl("19.7b", ABRE + 0.5, s7b), pl("19.7c", LUZ - 1.35, s7c), pl("19.8", LUZ - 0.12, s8)];
void O; void salva; void cl; void Traco; void SEMF; void ((_: Saida4) => _);
