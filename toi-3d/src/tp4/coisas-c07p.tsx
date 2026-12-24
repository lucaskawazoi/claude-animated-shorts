// O QUE SÓ A CORRIDA NA PONTE USA: o cavalo da Íris (cabresto, manta, seis medalhas), o capacete, a ovelha de óculos, a fita de chegada, a pedrinha, o guarda, o público dos dois lados e os enfeites.
import React from "react";
import * as THREE from "three";
import { Plateia } from "../cidade/lugares/transito-plateia";
import { Fig, Figuras, Pano, Roupa } from "../cidade/lugares/rio-gente";
import { MOTORISTA } from "../cidade/moradores";
import { IRIS } from "../elenco/rivais";
import { Cano, P, geo, superficie } from "../pecas/formas";
import { Baloes, Bandeiras } from "../pecas/festa/festa";
import { Def, Pose, solve, soma } from "../v4/atuar";
import { GEO, Seg, TM } from "../v4/malha";
import { PI, V3, cl, kick, mix, rnd, sm } from "../v4/num";
import { mundo } from "../v4/util-l2";
import { Alguem } from "../cidade/gente";
import { Especie, OVELHA } from "./bichos";
import { CAVALO, Quatro, S_REAL } from "./corre";
import { Cabeca, cabeca } from "./cabeca";
import { Brilho } from "./fogos";
import { chaoAv } from "./util4";

export const Y0 = chaoAv(0), LO = -PI / 2, G = (x: number, y: number, z: number): V3 => [x, Y0 + y, z];
/** a fita da chegada fica no meio da ponte, a dois passos de onde o cavalo empaca */
export const XF = -3.3, ZN = -4.72, ZS = -1.08, YF = 0.3;
const dir = (x: number, y: number, z: number): [number, number] => { const l = Math.hypot(x, y, z); return [Math.atan2(x, z), Math.asin(y / l)]; };
/** corda frouxa entre dois pontos do mundo */
export const Corda: React.FC<{ a: V3; b: V3; cai?: number; r?: number; c: string; n?: number }> = ({ a, b, cai = 0.12, r = 0.009, c, n = 7 }) => { const e = (u: number): V3 => [mix(a[0], b[0], u), mix(a[1], b[1], u) - cai * 4 * u * (1 - u), mix(a[2], b[2], u)]; return <>{Array.from({ length: n }, (_, i) => <Seg key={i} a={e(i / n)} b={e((i + 1) / n)} r={r} c={c} noOl />)}</>; };

// ---------------- o cavalo dela
/** a boca do cabresto: um anel em volta do focinho e a tira que sobe por trás da orelha */
const EL = -0.62, anel = (a: number, h = 0.66): [number, number] => { const c = Math.cos(h), s = Math.sin(h), u = s * Math.cos(a), v = s * Math.sin(a); return dir(v, c * Math.sin(EL) + u * Math.cos(EL), c * Math.cos(EL) - u * Math.sin(EL)); };
const LIMAO = "#b6e12c", ROXO = "#6c39c9", COURO = { gasto: 0.3, sob: "#ffffff" };
const Cabresto: React.FC<{ c: Cabeca }> = ({ c }) => { const pts = React.useMemo(() => Array.from({ length: 28 }, (_, i) => c.sup(...anel((i / 28) * 2 * PI), 0.03).p), [c]), lado = (k: number) => [0, 0.2, 0.4, 0.6, 0.8, 1].map((u) => { const [a, e] = anel((k * PI) / 2); return c.sup(mix(a, k * 1.75, u), mix(e, 0.95, u), 0.03).p; }); return <><Cano pts={pts} d={0.06} fecha m="couro" c={LIMAO} o={COURO} />{[-1, 1].map((k) => <React.Fragment key={k}><Cano pts={lado(k)} d={0.05} m="couro" c={ROXO} o={COURO} /><P geo={GEO.sphM} m="latao" c="#ffca4e" p={c.sup(...anel((k * PI) / 2), 0.05).p} s={0.09} /></React.Fragment>)}</>; };
export const CAVALO_I: Especie = { ...CAVALO, extra: (h) => <>{CAVALO.extra!(h)}<Cabresto c={h.c} /></> };
/** a ovelha enxerga mal, e faz questão dos óculos */
export const OVELHA_O: Especie = { ...OVELHA, extra: (h) => <>{OVELHA.extra!(h)}{[-1, 1].map((k) => { const u = h.c.sup(k * 0.44, 0.16, 0.085), n = h.c.sup(k * 0.14, 0.17, 0.09).p, f = h.c.sup(k * 0.76, 0.2, 0.09).p, o = h.c.sup(k * 1.5, 0.3, 0.05).p; return <React.Fragment key={k}><group position={u.p} quaternion={u.q}><P geo={GEO.torF} m="plasticoBrilho" c="#ff5a4a" s={[0.36, 0.38, 0.9]} /></group><Seg a={n} b={[0, n[1] + 0.015, n[2] + 0.012]} r={0.02} c="#ff5a4a" ol={0.5} /><Seg a={f} b={o} r={0.018} c="#ff5a4a" ol={0.5} /></React.Fragment>; })}</> };

export type Pas = { fa: number; A: number; gal: number; freia: number };
export const PARADO: Pas = { fa: 0, A: 0, gal: 0, freia: 0 }, SC = S_REAL.cavalo;
const corpoC = ({ fa, A, gal, freia }: Pas) => { const bal = A * mix(0.045 * Math.abs(Math.sin(fa)), 0.16 * (0.5 + 0.5 * Math.sin(fa + 0.5)), gal), pit = A * gal * 0.17 * Math.sin(fa + 1.9) - 0.2 * freia; return { bal, pit, by: 0.62 + 0.48 + bal * 1.46 - 0.1 * freia }; };
/** ponto do cavalo (unidades dele, s = 1) no mundo */
const noMundo = (p: V3, ry: number, [x, y, z]: V3): V3 => { const c = Math.cos(ry), s = Math.sin(ry); return [p[0] + SC * (x * c + z * s), p[1] + SC * y, p[2] + SC * (z * c - x * s)]; };
const gira = ({ by, pit }: { by: number; pit: number }, [x, y, z]: V3): V3 => { const c = Math.cos(pit), s = Math.sin(pit); return [x, by + (y - by) * c - z * s, (y - by) * s + z * c]; };
export type Cab = { p: V3; ry?: number; m?: Pas; cab?: V3; baixa?: number };
/** ponto da cabeça do cavalo (espaço da cabeça) no mundo */
export const naCabC = ({ p, ry = LO, m = PARADO, cab = [0, 0, 0], baixa = 0 }: Cab, loc: V3): V3 => { const q = corpoC(m), hp = gira(q, [0, 0.62 + 0.96 * 0.62 + 0.6 + q.bal * 0.6 - baixa - 0.12 * m.freia, 0.85 + 0.42 + 0.1 * m.A * m.gal * Math.sin(m.fa + 0.4) + baixa * 0.3]), v = new THREE.Vector3(...loc).multiplyScalar(1.02).applyEuler(new THREE.Euler(cab[0] + q.pit * 0.35, cab[1], cab[2])); return noMundo(p, ry, [hp[0] + v.x, hp[1] + v.y, hp[2] + v.z]); };
const CC = () => cabeca(CAVALO.cab);
/** o meio da orelha (k = 1: a do lado +x do cavalo) */
export const orelhaC = (q: Cab, k: 1 | -1 = 1): V3 => { const u = CC().sup(k * 0.55, 1.05, 0.1).p; return naCabC(q, u); };
/** onde ela se senta */
export const selaC = (p: V3, ry: number, m: Pas, d = -0.06): V3 => noMundo(p, ry, gira(corpoC(m), [0, corpoC(m).by + 0.47 + d, -0.1]));
const CORPO_C = () => cabeca({ id: "c07p-cavalo", s: [0.94, 0.96, 1.7], b: [[0, -0.1, 0.05, 0.7], [PI, 0.0, 0.08, 0.8], [0, -1.35, 0.05, 0.7], [0, 1.4, -0.05, 0.6], [1.1, 0.15, 0.09, 0.45], [-1.1, 0.15, 0.09, 0.45], [2.2, 0.2, 0.12, 0.5], [-2.2, 0.2, 0.12, 0.5]] });
const mantaG = (f: number, z0: number, z1: number, A: number, fora: number) => superficie(`c07p-manta${f}`, (u, v) => { const a = mix(-A, A, u); return CORPO_C().sup(...dir(Math.sin(a), Math.cos(a), mix(z0, z1, v)), fora + 0.012 * Math.sin(u * 30) * Math.abs(u - 0.5)).p; }, 48, 16, 0.02);
const pataG = () => geo("c07p-medalha", () => new THREE.CylinderGeometry(0.5, 0.5, 0.12, 40).rotateX(PI / 2) as THREE.BufferGeometry);
/** medalha de corrida: a pata em relevo. Frente +z, argola em cima; diâmetro = s */
export const Medalha: React.FC<{ p?: V3; r?: V3; s?: number; c?: string }> = ({ p = [0, 0, 0], r, s = 0.12, c = "#ffc93c" }) => <group position={p} rotation={r} scale={s}><P geo={pataG()} m="latao" c={c} o={{ m: 0.12, gasto: 0.2, r: [0.16, 0.36], em: "#e09a22", ei: 0.22 }} /><P geo={GEO.torF} m="latao" c="#fff0b8" p={[0, 0, 0.07]} s={[0.86, 0.86, 0.5]} /><P geo={GEO.sphM} m="latao" c="#fff0b8" p={[0, -0.1, 0.06]} s={[0.36, 0.28, 0.12]} />{[-1.5, -0.5, 0.5, 1.5].map((k) => <P key={k} geo={GEO.sphM} m="latao" c="#fff0b8" p={[k * 0.135, 0.17 - 0.045 * k * k, 0.06]} s={[0.11, 0.15, 0.1]} />)}<P geo={GEO.torF} m="latao" c={c} p={[0, 0.56, 0]} s={[0.18, 0.18, 1]} /></group>;
/** manta limão e roxa, e o peitoral com uma medalha por ano: seis */
const Arreio: React.FC<{ m: Pas; t: number }> = ({ m, t }) => { const q = corpoC(m), B = CORPO_C(), tira = React.useMemo(() => Array.from({ length: 30 }, (_, i) => { const a = mix(-2.0, 2.0, i / 29); return B.sup(a, -0.02 + 0.5 * Math.max(0, Math.abs(a) - 0.9), 0.055).p; }), [B]); return <group position={[0, q.by, 0]} rotation={[q.pit, 0, 0]}><P geo={mantaG(1, -0.5, 0.42, 1.5, 0.055)} m="moletom" c={ROXO} /><P geo={mantaG(2, -0.4, 0.32, 1.42, 0.085)} m="moletom" c={LIMAO} /><Cano pts={tira} d={0.075} m="couro" c={ROXO} o={COURO} />{Array.from({ length: 6 }, (_, i) => { const u = B.sup((i - 2.5) * 0.25, -0.05, 0.1), bal = (0.12 + 0.5 * m.A) * Math.sin(m.fa * 2 + i * 0.9 + t * 2) + 0.9 * m.freia; return <group key={i} position={u.p} quaternion={u.q}><group rotation={[-0.25 * Math.abs(bal) - 0.06, 0, 0.35 * bal]}><Seg a={[0, 0.02, 0]} b={[0, -0.09, 0.01]} r={0.028} c={i % 2 ? "#ff5a4a" : "#4fb4ff"} ol={0.5} /><Medalha p={[0, -0.18, 0.02]} s={0.15} c={["#ffc93c", "#ffb52e", "#ffd45e"][i % 3]} /></group></group>; })}</group>; };
/** o capacete dela (espaço da cabeça): casca limão, frisos roxos, aba curta, fivela no queixo. Cabe por cima da franja e deixa as tranças saírem atrás da orelha */
export const CapaceteIris: React.FC = () => { const R: V3 = [0.655, 0.61, 0.665], C: V3 = [0, 0.05, -0.02], e = (az: number, el: number, k = 1): V3 => [C[0] + k * R[0] * Math.cos(el) * Math.sin(az), C[1] + k * R[1] * Math.sin(el), C[2] + k * R[2] * Math.cos(el) * Math.cos(az)], casca = geo("c07p-casca", () => new THREE.SphereGeometry(1, 56, 28, 0, 2 * PI, 0, 1.33) as THREE.BufferGeometry);
  return <group><P geo={casca} m="plasticoBrilho" c={LIMAO} p={C} s={R} o={{ gasto: 0.12, sob: "#f4ffd0" }} /><Cano pts={Array.from({ length: 40 }, (_, i) => e((i / 40) * 2 * PI, 0.24, 1.012))} d={0.07} fecha m="borracha" c={ROXO} />{[-0.36, 0, 0.36].map((x) => <Cano key={x} pts={Array.from({ length: 13 }, (_, i) => { const a = mix(0.32, PI - 0.32, i / 12), y = Math.sin(a), z = Math.cos(a), r = Math.sqrt(1 - x * x); return [C[0] + R[0] * x * 1.02, C[1] + R[1] * r * y * 1.02, C[2] + R[2] * r * z * 1.02] as V3; })} d={x ? 0.055 : 0.1} m="plasticoBrilho" c={ROXO} />)}
    <P geo={GEO.sphM} m="plasticoBrilho" c={ROXO} p={[0, 0.2, 0.62]} r={[0.2, 0, 0]} s={[0.74, 0.07, 0.4]} />{[-1, 1].map((k) => <Cano key={k} pts={[[k * 0.6, 0.14, 0.04], [k * 0.535, -0.12, 0.1], [k * 0.4, -0.36, 0.14], [k * 0.12, -0.53, 0.12]]} d={0.04} m="couro" c={ROXO} />)}<P geo={GEO.sphM} m="plasticoBrilho" c="#241c3a" p={[0, -0.545, 0.12]} s={[0.2, 0.08, 0.1]} /></group>; };
/** a Íris montada no cavalo dela. `m(T)` = passada, `iris(T)` = pose, `lugar(T)` = onde está a pata do cavalo */
export const Dupla: React.FC<{ t: number; cam: V3; lugar: (T: number) => V3; ry?: number; m: (T: number) => Pas; f?: React.ComponentProps<typeof Quatro>["f"]; cab?: V3; ore?: number; rabo?: number; baixa?: number; maos?: [V3 | null, V3 | null]; iris?: (T: number) => Pose; q?: number; redea?: V3 }> = ({ t, cam, lugar, ry = LO, m, f, cab = [0, 0, 0], ore = 0.3, rabo = 0.5, baixa = 0, maos, iris, q = 1000, redea }) => { const M = m(t), p = lugar(t), at = (T: number) => { const k = m(T); return { p: soma(iris!(T), { pit: corpoC(k).pit * 0.7 }), w: { pos: selaC(lugar(T), ry, k), ry } }; }, boca = ([-1, 1] as const).map((k) => naCabC({ p, ry, m: M, cab, baixa }, CC().sup(...anel((k * PI) / 2), 0.05).p)), j = iris ? solve(IRIS, at(t).p, at(t).w) : null;
  return <><Quatro e={CAVALO_I} s={SC} p={p} ry={ry} t={t} f={f} cab={cab} ore={ore} rabo={rabo} baixa={baixa} maos={maos} passo={[M.fa, M.A]} gal={M.gal} freia={M.freia} seed={4}><Arreio m={M} t={t} /></Quatro>{iris ? <Alguem d={IRIS} at={at} t={t} cam={cam} seed={9} q={q} lod={0} cabeca={<CapaceteIris />} /> : null}{j ? boca.map((b, i) => <Corda key={i} a={b} b={mundo(j, i, -0.02)} cai={0.1} c={LIMAO} r={0.013} />) : redea ? boca.map((b, i) => <Corda key={i} a={b} b={redea} cai={0.16} c={LIMAO} r={0.013} />) : null}</>; };

// ---------------- o guarda (o mesmo da prefeitura: `passeio-oeste-prefeitura`)
export const GUARDA: Def = { ...MOTORISTA, id: "guarda-pref", top: "#5a4fb8", topD: "#3b3380", legs: "#2b2840", hair: "topo", capC: "#5a4fb8", capD: "#2f2870", face: { ...MOTORISTA.face, stache: "#5a3018" } };
export const QuepeG: React.FC = () => <><P geo={GEO.cyl} m="brim" c="#4a3fa6" p={[0, 0.36, -0.02]} s={[1.08, 0.2, 1.06]} /><P geo={GEO.sph} m="brim" c="#5a4fb8" p={[0, 0.48, -0.03]} r={[-0.1, 0, 0]} s={[1.3, 0.3, 1.26]} /><P geo={GEO.sph} m="plasticoBrilho" c="#1d1836" p={[0, 0.27, 0.45]} r={[0.28, 0, 0]} s={[0.8, 0.06, 0.46]} /><Medalha p={[0, 0.42, 0.53]} s={0.17} /></>;

// ---------------- a pedrinha
/** pequena e redonda, cor de mel com fogo dentro. `s` = diâmetro; `k` = quanto brilha */
export const Pedrinha: React.FC<{ p: V3; s?: number; t: number; k?: number; r?: V3 }> = ({ p, s = 0.05, t, k = 1, r }) => <><group position={p} rotation={r ?? [0.2, 0.4, 0.1]}><P geo={GEO.sphL} m="ceramica" c="#ff7b2e" s={[s, s * 0.9, s * 0.95]} o={{ gasto: 0, r: [0.04, 0.1], em: "#ff5a12", ei: 0.55 * k }} /><P geo={GEO.torF} m="ceramica" c="#ffe0a0" r={[1.2, 0.3, 0]} s={[s * 0.93, s * 0.86, s * 0.5]} o={{ gasto: 0 }} /></group><Brilho p={p} s={s * (4.2 + 0.7 * Math.sin(t * 9))} c="#ffc36a" k={0.45 * k} /></>;

// ---------------- a fita da chegada
/** presa nos dois postes, na altura do peito do Quase. `x` = até onde ele a levou (null = esticada, ninguém chegou); `solta` = segundos desde que soltou */
export const Chegada: React.FC<{ t: number; x?: number | null; solta?: number; z?: number; postes?: boolean[] }> = ({ t, x = null, solta = -1, z = -1.7, postes = [true, true] }) => { const L = solta > 0, cx = x === null ? XF : x, meia = (lado: 1 | -1) => { const A: V3 = [XF, Y0 + YF, lado > 0 ? ZS : ZN], C: V3 = [cx, Y0 + YF, z + lado * 0.13], comp = Math.hypot(C[0] - A[0], C[2] - A[2]), g = L ? sm(0, 0.55, solta) : 0, E: V3 = L ? [mix(C[0], XF - 0.35 - 0.2 * rnd(lado + 3), g), Y0 + mix(YF, 0.03, Math.min(1, solta * solta * 5)), mix(C[2], A[2] + (C[2] - A[2]) * 0.72, g)] : C; return (u: number, v: number): V3 => { const s = u, onda = L ? 0.09 * (1 - g * 0.7) * s * Math.sin(s * 9 - solta * 16) : x === null ? 0.012 * Math.sin(s * 14 - t * 5) : 0.004 * Math.sin(s * 40 + t * 60), y = mix(A[1], E[1], L ? s ** 1.6 : s) - (x === null ? 0.05 * Math.sin(s * PI) : 0) + onda * 0.6; return [mix(A[0], E[0], s) + onda, Math.max(Y0 + 0.03 + 0.05 * v, y + 0.085 * (v - 0.5)), mix(A[2], E[2], s) + 0.3 * onda * comp]; }; };
  return <><Pano nome="c07p-fita1" c={["#ff3f55", "#fff6ea"]} faixas={14} nu={42} nv={2} f={meia(1)} /><Pano nome="c07p-fita2" c={["#ff3f55", "#fff6ea"]} faixas={36} nu={72} nv={2} f={meia(-1)} />
    {[ZS, ZN].map((pz, i) => postes[i] ? <React.Fragment key={i}>{Array.from({ length: 7 }, (_, k) => <TM key={k} geo={GEO.cyl} c={k % 2 ? "#fff6ea" : "#ff3f55"} p={G(XF, 0.05 + 0.1 * (k + 0.5), pz)} s={[0.055, 0.1, 0.055]} ol={0.6} />)}<TM geo={GEO.cyl} c="#6c39c9" p={G(XF, 0.03, pz)} s={[0.3, 0.06, 0.3]} ol={0.7} /><TM geo={GEO.sphM} c="#ffc93c" p={G(XF, 0.79, pz)} s={0.11} ol={0.7} /></React.Fragment> : null)}<Baloes p={G(XF, 0.8, ZN)} t={t} s={0.3} n={5} /></>; };

// ---------------- a ponte enfeitada
export const Enfeites: React.FC<{ t: number; cam: V3 }> = ({ t, cam }) => <>
  <Bandeiras t={t} cam={cam} s={0.3} L={[...Array.from({ length: 10 }, (_, i) => ({ a: [-27 + 6 * i, Y0 + 3.05, -0.56] as V3, b: [-24 + 6 * i, Y0 + 3.05, -5.0] as V3, n: 11, barriga: 0.42 })), ...Array.from({ length: 9 }, (_, i) => ({ a: [-24 + 6 * i, Y0 + 3.05, -5.0] as V3, b: [-21 + 6 * i, Y0 + 3.05, -0.56] as V3, n: 11, barriga: 0.42 })), ...Array.from({ length: 10 }, (_, i) => ({ a: [-30 + 6 * i, Y0 + 1.32, -4.98] as V3, b: [-24 + 6 * i, Y0 + 1.32, -4.98] as V3, n: 14, barriga: 0.24 }))]} />
  {Array.from({ length: 12 }, (_, i) => { const x = -16.5 + 3 * i, L = 1.1 + 0.5 * rnd(i); return Math.abs(x - cam[0]) > 22 ? null : <Pano key={i} nome={`c07p-tira${i}`} c={[["#ff5f6d", "#ffd23f", "#4fb4ff", "#5fd06a", "#ff9a3c", "#b06be0"][i % 6]]} nu={2} nv={12} f={(u, v) => { const w = v * v; return [x + 0.14 * (u - 0.5) + 0.22 * w * Math.sin(t * 2.2 + i + v * 3), Y0 + 2.95 - L * v, -4.98 + 0.2 * w * (1 + Math.sin(t * 3.1 + i * 2 + v * 4))]; }} />; })}</>;
const TOPS = ["#e8453b", "#ffc42e", "#2f9df0", "#38c06a", "#ff7ab8", "#8a5bea", "#ff8a1f", "#19b5a5", "#fff4de"], CABS = ["#25213b", "#5a3018", "#ffcf4a", "#7a4524", "#d6daea", "#f0762a"], EST = ["tigela", "coque", "longo", "bone", "palha", "touca", "tigela", "longo"] as const;
const roupa = (i: number): Roupa => ({ top: TOPS[Math.floor(rnd(i * 3.1) * 9)], cabelo: CABS[Math.floor(rnd(i * 5.3) * 6)], est: EST[Math.floor(rnd(i * 7.7) * 8)], chapeu: TOPS[Math.floor(rnd(i * 2.3) * 9)], saia: rnd(i * 9.1) > 0.7 ? TOPS[Math.floor(rnd(i * 4.1) * 9)] : undefined, bigode: rnd(i * 6.1) > 0.86 ? "#5a3018" : undefined });
const FILAS = 78, SX = (i: number) => -28.4 + 0.735 * i + 0.16 * (rnd(i * 1.3) - 0.5);
/** o público: passarela do norte (`Plateia`) e uma fila encostada no meio-fio do sul. `festa` 0..1, `t` parado = ponte muda. `sul` = trechos de x com gente */
export const Publico: React.FC<{ t: number; vivo: number; cam: V3; alvo: V3; festa: number; passa?: ((t: number) => number) | null; sul?: [number, number][]; nome?: string }> = ({ t, vivo, cam, alvo, festa, passa = null, sul = [[-29, 29]], nome = "" }) => { const at = (i: number) => (): Fig => { const x = SX(i); if (!sul.some(([a, b]) => x > a && x < b)) return null; const j = i % 4, s = rnd(i * 2.9) < 0.3 ? 0.62 + 0.12 * rnd(i) : 0.84 + 0.16 * rnd(i * 3), w = Math.sin(t * 10 + i * 1.7), al = Math.atan2(alvo[0] - x, alvo[2] + 0.84), ry = PI + cl(((al - PI + 3 * PI) % (2 * PI)) - PI, -0.7, 0.7) * 0.6, vira = cl(((al - ry + 5 * PI) % (2 * PI)) - PI, -1.1, 1.1), e = festa, q: [number, number] = [0.05 + 0.03 * Math.sin(vivo * 1.3 + i), 0.24], z = ([[[2.7, 0.5 + 0.22 * w], [2.7, 0.5 - 0.22 * w]], [[0.1, 0.28], [2.7, 0.45 + 0.35 * w]], [[1.5, -0.26 + 0.12 * w], [1.5, -0.26 + 0.12 * w]], [[2.4, 0.85 + 0.2 * w], [2.4, 0.85 - 0.2 * w]]] as [[number, number], [number, number]][])[j]; return { p: [x, Y0 + [0.15, 0.03, 0, 0.1][j] * e * Math.abs(Math.sin(t * 8.5 + i)), -0.86], ry, s, b: [[mix(q[0], z[0][0], e), mix(q[1], z[0][1], e)], [mix(q[0], z[1][0], e), mix(q[1], z[1][1], e)]], cab: [mix(0.1, -0.05, e), vira, 0.06 * Math.sin(vivo * 0.9 + i * 2)], l: [0.05, -0.05], boca: 0.08 + 0.75 * e * (j === 2 ? 0.4 : 1), ve: false }; };
  const gente = React.useMemo(() => Array.from({ length: FILAS }, (_, i) => ({ r: roupa(i), at: (() => null) as (t: number) => Fig })), []); gente.forEach((g, i) => (g.at = at(i)));
  const pl = { t, cam, rua: "Avenida", lado: undefined, passa, olha: (passa ? "pista" : alvo) as any };
  return <><Figuras nome={`c07p-sul${nome}`} gente={gente} t={t} cam={cam} /><Plateia {...pl} de={-60} ate={12.1} /><Plateia {...pl} de={14.9} ate={70} /></>; };
void kick; void TM;
