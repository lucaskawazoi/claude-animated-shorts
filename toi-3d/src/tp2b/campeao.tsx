// TP2 · O CAMPEÃO DE LEVANTAMENTO DE PESO. Enorme e doce: levanta o pote com pedra e tudo, a tampa não abre, e ele leva uma vaia. Volta duas vezes no filme (541 s e 1224 s), até a rua aplaudir.
// Ombro de guarda-roupa, cabeça pequena, olho manso, e o bigode de guidão que ele enrola toda manhã: a ponta sobe quando ele sorri e cai quando ele fica triste. É o bigode que conta como ele está.
// `CAMPEAO` é a ficha (use como qualquer boneco: `<V d={CAMPEAO} …/>`). `Cinto` é o cinto de couro com a estrela de latão, já vestido nele; solto, prende em qualquer tronco (`q` = o Pano do corpo).
import React from "react";
import * as THREE from "three";
import type { Def, Pessoa } from "../v4/atuar";
import { PI, V3, cl, sm } from "../v4/num";
import { GEO, TM } from "../v4/malha";
import { TURMA } from "../v4/elenco";
import { corpoTurma } from "../elenco/turma-corpo";
import { gau } from "../elenco/panos";
import { Forma, Nariz, Orelhas, cabeca } from "../elenco/rosto/volume";
import { Rosto, cara, pesos, proprio, vai } from "../elenco/rosto/traco";
import { Pelos } from "../elenco/rosto/povo/dorry";
import "../elenco/cabelo";
import { Chapa, Parafuso } from "../pecas/formas";
import { mat } from "../pecas/materia";
import type { SobreP } from "../pecas/roupa/Corpo";
import { Corre, Q } from "../pecas/roupa/costurados";
import { Aba, Pano } from "../pecas/roupa/pano";
import { veste } from "../pecas/roupa/tecidos";
import { uniforme } from "../pecas/roupa/time";

// ---------------- o rosto ----------------
const base = cabeca({ l: 1.02, cima: 0.97, baixo: 1.04, z: 1, fino: -0.02, de: 0.45, quina: 0.62, boch: [0.03, -0.44, 0.5], queixo: [0.026, -0.94, 0.4], abre: 0.05 });
const forma: Forma = (x, y, z, p, o) => { base(x, y, z, p, o); const e = Math.asin(cl(y, -1, 1)); o[0] *= 1 + 0.025 * gau(e + 0.75, 0.2); };
const PELO = ["#5a2c17", "#743c20"];
const ROSTO: Rosto = {
  olho: { th: 0.335, y: 0.004, w: 0.082, h: 0.092, ci: -0.008, co: -0.004, pico: 0, cheio: 0.95, fundo: 1.12, fcheio: 0.95, irx: 0.068, iry: 0.094, iy: 0.002, ix: -0.02, cor: "#6f4a24", lc: 0.026, lb: 0.006, feliz: [1.1, 0.1], d: { h: 0.095 } },
  sobr: { l: 0.18, g: [0.05, 0.058, 0.02], arco: 0.026, pico: 0.5, y: -0.146, x: 0.008, cai: 0.1, cor: PELO[0], mov: 0.7, d: { y: -0.152, cai: 0.13 } },
  boca: { w: 0.92, lw: 0.027, afina: 0.45, y: 0.1, canto: [0.024, 0], labio: [0.036, 0.03, 0.009], dente: { h: 1.1, n: 7 } },
  linhas: [{ par: true, w: 0.0085, p: [[0.6, 0.03], [0.68, 0.022], [0.75, 0.0]], q: (f) => 0.2 + 0.8 * f.boch }],
  rubor: [0.72, 0.19, 0.12, 0.08, 0.5],
  jeito: (c, w) => { const calma = (1 - w.ri) * (1 - w.su) * (1 - w.ra) * (1 - w.ve) * (1 - w.tr) * (1 - 0.6 * w.te);
    c.mc += 0.5 * calma; c.boch = Math.max(c.boch, 0.3 * calma); c.b0 += 0.12 * calma; c.b1 += 0.16 * calma;
    c.boch = Math.max(c.boch, 0.9 * w.ri); c.mw *= 1 + 0.12 * w.ri;
    // triste: a sobrancelha sobe no meio e a boca fica pequena; nunca faz careta
    vai(c, "mw", 0.36, w.tr); vai(c, "a0", 1, w.tr); vai(c, "a1", 1, w.tr); vai(c, "b0", 0.35, w.tr); vai(c, "b1", 0.35, w.tr); },
};
const jeito = cara(ROSTO);
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az, sx }) => { const c = jeito(p), w = pesos(p), ponta = 0.1 * w.ri + 0.12 * w.su + 0.05 * w.ra - 0.26 * w.tr - 0.14 * w.ve - 0.1 * cl(-p.mc);
  return (<><Nariz lod={lod} az={az} ri={c.boch} fun={0.6 * w.ra} cor="#ffdcd8" n={{ y: -0.092, p: [0.15, 0.125, 0.135], sobe: 0.2, ol: [0.6, 0.88] }} />
    <Orelhas lod={lod} o={{ x: 0.525, y: -0.06, s: [0.085, 0.21, 0.16], abano: 0.5, lobo: 0.08 }} />
    <Pelos forma={forma} p={p} az={az} lod={lod} cor={PELO[0]} sx={sx} ol={0.6} fios={(s) => Array.from({ length: 6 }, (_, j) => { const u = j / 5, X = 0.7 - 0.05 * j, T = -0.235 - 0.03 * j + ponta * (1 - 0.35 * u) + (s > 0 ? 0.02 : 0); return { cor: PELO[j % 2], w: 0.1 - 0.012 * u, th: 0.08, ini: 0.66, pico: 0.3, fim: 0.02, cam: (q) => { const v = sm(0, 1, q), volta = j ? 0 : sm(0.72, 1, q); return [0.024 + (X - 0.024) * (0.55 * q + 0.45 * Math.sin((q * PI) / 2)) - 0.06 * volta, -0.365 - 0.034 * j + (T + 0.365 + 0.034 * j) * v ** 2.2 - (0.13 - 0.02 * u) * Math.sin(Math.min(1, q * 1.02) * PI) ** 0.9 + 0.055 * volta, 0.058 - 0.004 * j + 0.028 * Math.sin(q * PI)] as V3; } }; })} /></>); };

// ---------------- o cinto ----------------
const estrela5 = (R: number, r = 0.5): [number, number][] => Array.from({ length: 10 }, (_, i) => { const a = (i * PI) / 5, k = i % 2 ? R * r : R; return [Math.sin(a) * k, Math.cos(a) * k]; });
const disco = (R: number, n = 28): [number, number][] => Array.from({ length: n }, (_, i) => [Math.cos((i / n) * 2 * PI) * R, Math.sin((i / n) * 2 * PI) * R]);
/** cinto largo de levantador: couro grosso com duas costuras, passadores, e a placa de latão com a estrela gasta de tanto polir. `u` = altura no tronco (0 quadril … 1 pescoço), `h` = largura */
export const Cinto: React.FC<{ q: Pano; u?: number; h?: number; c?: string }> = ({ q, u = 0.2, h = 0.25, c = "#a5562a" }) => { const A = React.useMemo(() => new Aba(72, 8), []), B = React.useMemo(() => new Aba(72, 4), []);
  A.set(q, (a, b) => [a, u + (b - 0.5) * h * (1 + 0.35 * Math.cos((a - 0.5) * 2 * PI) * 0.4)], (_a, b) => 0.03 + 0.006 * Math.sin(PI * b)); B.set(q, (a, b) => [a, u + (b - 0.5) * h * 0.4], () => 0.05);
  const e = q.em(u, 0, 0.074), M = veste("couro", c, { uv: [1.2, 0.12], m: 0.2, gasto: 0.7 }), M2 = veste("couro", "#7c3a1c", { uv: [1.2, 0.06], m: 0.16, gasto: 0.5 }), lat = mat("latao", "#ffc845", { m: 0.2, gasto: 0.6 }), R = 0.135;
  return (<><TM geo={A.g} c={c} mat={M} ol={0.5} pz={-0.8} rs /><TM geo={B.g} c="#7c3a1c" mat={M2} ol={0.3} pz={-1} rs />
    {[-1, 1].map((s) => <Corre key={s} q={q} c="#ffe2a8" off={0.04} r={0.006} pts={Array.from({ length: 13 }, (_, i) => [i / 12, u + s * h * 0.36] as [number, number])} />)}
    {[-0.2, 0.2, 0.36, -0.36].map((x) => { const f = q.em(u, x, 0.056); return <group key={x} position={f.p} quaternion={Q(f)}><Parafuso p={[0, 0, 0]} d={0.05} m="latao" c="#ffcf5a" /></group>; })}
    <group position={e.p} quaternion={Q(e)}><Chapa pts={disco(R)} e={0.026} ch={0.008} rd={0.002} m={lat} traco={0.5} /><Chapa pts={disco(R * 0.82)} p={[0, 0, 0.0165]} e={0.008} ch={0.003} rd={0.002} m="latao" c="#d98f2a" traco={false} /><Chapa pts={estrela5(R * 0.68, 0.5)} p={[0, 0, 0.026]} e={0.02} ch={0.006} rd={0.012} m="latao" c="#fff0a8" traco={0.3} /></group></>); };

// ---------------- o corpo ----------------
const corpo: Def = { ...TURMA[7], id: "campeao", k: 0.84, leg: 0.74, foot: 0.12, torso: 1.08, sh: 0.55, hip: 0.22, arm: 1.06, aR: 0.15, lR: 0.165, girth: 1.2, depth: 0.8, neck: 0.02, headK: 0.69, hand: 1.3,
  prof: [0.4, 0.43, 0.43, 0.435, 0.45, 0.475, 0.495, 0.5, 0.485, 0.43, 0.34, 0.24, 0.13], shoe: "#ffffff", shoeD: "#e8453b", hair: "topo", hairC: "#4a2412", hairD: "#743c20", band: undefined, glasses: undefined, pessoa: { ...corpoTurma("campeao"), forma, Extras },
  face: { ...TURMA[7].face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, gap: false, blush: 0, proprio: proprio(ROSTO) } } as Def;
const treino = uniforme(corpo, { c1: "#ff5a48", c2: "#2f3f9e", listra: "lado", calcao: 0.42, meiao: 0.74 }, "treino"), R2 = treino.pessoa!.roupa2!, SobreBase = R2.Sobre;
const X = new THREE.Vector3(0, 1, 0);
/** por cima da malha: o cinto e a fita branca nos dois punhos (a do lado esquerdo tem a ponta solta) */
const Sobre: React.FC<SobreP> = (s) => (<>{SobreBase ? <SobreBase {...s} /> : null}<Cinto q={s.tronco} />{s.lod > 1 ? null : [0, 1].map((i) => { const a = s.j.elb[i], b = s.j.wri[i], T = b.clone().sub(a).normalize(), qt = new THREE.Quaternion().setFromUnitVectors(X, T), p = a.clone().lerp(b, 0.8).toArray() as V3; return <React.Fragment key={i}>{[-0.055, 0, 0.055].map((d, k) => <TM key={k} geo={GEO.cyl} c="#fff6e6" mat={veste("algodao", "#fff6e6", { uv: [0.6, 0.06], m: 0.06 })} p={[p[0] + T.x * d, p[1] + T.y * d, p[2] + T.z * d]} q={qt} s={[s.d.aR * (2.24 + 0.05 * k), 0.066, s.d.aR * (2.24 + 0.05 * k)]} ol={0.35} />)}</React.Fragment>; })}</>);
/** 2,2 m de campeão: no chão da cantina a cabeça dele passa dos adultos e a criança bate no cinto */
export const CAMPEAO: Def = { ...treino, id: "campeao", pessoa: { ...treino.pessoa!, roupa2: { ...R2, folga: [1.1, 1], g: 0.3, Sobre } } };
