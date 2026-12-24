// Os oito cachorros do TP7 com o pelo, o focinho e as patas da matilha do TP13 (`src/pecas/cachorro`). Mesmos pontos do desenho de hoje: pés em `p`, frente em +z, `m` metros andados.
// O bairro inteiro na mesma guia: 0 o caramelo que puxa · 1 o Farofa, que senta · 2 o que carrega a própria coleira · 3 o Algodão, do colo · 4 o Canudo · 5 o Pirata, que late para a sombra · 6 o Pingo, o velho · 7 o filhote
import React from "react";
import { PI, V3, cl } from "../v4/num";
import { P } from "../pecas/formas";
import { Escala, Pelo } from "../pecas/cachorro/pelo";
import { CabecaCao, PataQ, Quase, Raca } from "../pecas/cachorro/quase";
import { RACAS as R13 } from "../pecas/cachorro/racas";
import { Gente } from "../pecas/arte";
import { GEO, Traco } from "../v4/malha";
import type { CaoP } from "./ladeira7";

const ALGODAO: Raca = { ...(R13.poodle as Raca), id: "algodao", mel: "#fffaf2", melE: "#e9dccb", ore: "#ffe9e4", neve: "#ffffff", claro: "#ffffff", coleira: "#ff7fae", foc: 0.8, kOre: 0.8, raiz: "#ffeede" };
const FILHOTE: Raca = { ...(R13.sao as Raca), id: "filhote7", mel: "#e3ad6c", melE: "#b57d45", ore: "#a96c34", neve: "#fff1da", claro: "#fff1da", manchas: [], sobr: null, coleira: "#4fb4ff", foc: 0.78, kOre: 1.1, perna: 0.86, compr: 0.86 };
/** [raça, escala] */
const FICHA: [Raca, number][] = [[R13.caramelo as Raca, 0.52], [R13.farofa as Raca, 0.46], [R13.preto as Raca, 0.55], [ALGODAO, 0.29], [R13.canudo as Raca, 0.36], [R13.pirata as Raca, 0.43], [R13.pingo as Raca, 0.52], [FILHOTE, 0.35]];
const fora = (r: Raca) => ({ dy: (r.perna - 1) * 0.5, dz: (r.compr - 1) * 0.6 });
/** onde a guia prende (mundo) */
export const coleiraNova = (k: number, p: V3, ry: number): V3 => { const [r, s] = FICHA[k], { dy, dz } = fora(r), sen = k === 1, f = s * (sen ? 0.3 : 0.52 + dz), y = s * (sen ? 0.86 : 0.86 + dy); return [p[0] + f * Math.sin(ry), p[1] + y, p[2] + f * Math.cos(ry)]; };
export const CaoNovo: React.FC<CaoP> = ({ k, p = [0, 0, 0], ry = 0, rx = 0, rz = 0, s: e = 1, t, m = 0, a = 0, senta = 0, late = 0, olha = [0, 0], lingua = 0, rabo = 1, dorme, colo, galope, susto = 0, leva, bolso }) => { const [r, s0] = FICHA[k], s = s0 * e, { dy, dz } = fora(r), amp = galope ? 1.7 : cl(a) * 0.95, passo = amp > 0.01 ? (m * 2 * PI) / (1.36 * amp * s) : 0, pula = galope ? 0.16 * Math.max(0, Math.sin(passo)) * cl(a) : 0, pit = galope ? 0.13 * Math.sin(passo + 0.9) * cl(a) : 0, velho = k === 6 && !susto;
  const f = { palp: dorme ? 1 : velho ? 0.62 : k === 1 ? 0.3 : 0, arreg: 0.8 * susto, iris: 1 - 0.3 * susto, abre: Math.max(late, 0.55 * lingua, 0.5 * susto), sorri: susto ? -0.4 : k === 1 ? -0.15 : dorme ? 0.35 : 0.55, sb: k === 5 ? 0.35 : k === 7 ? 0.6 : 0.1, si: k === 5 ? 0.45 : k === 1 ? 0.3 : 0 }, cab: V3 = [-olha[1] - 0.24 * late + 0.05 * Math.sin(passo * 2), olha[0], 0.05 * Math.sin(passo) + (k === 7 ? 0.14 * Math.sin(t * 1.9) : 0)], bate = galope ? 0.5 * Math.sin(passo + 0.6) : 0.1 * Math.sin(t * 2 + k), ore: [number, number] = [bate - 0.9 * susto, bate * 0.8 - 0.9 * susto];
  if (bolso) return (<Gente.Provider value={false}><Escala.Provider value={s}><group position={p} rotation={[rx, ry, rz, "YXZ"]} scale={s}><group position={[0, 1.16 + 0.03 * Math.sin(t * 5), 0.66]} rotation={cab}><CabecaCao R={r} f={f} t={t} ore={ore} balanco={0.2 * Math.sin(t * 6)} /></group><Pelo geo={GEO.esf} c={r.mel} p={[0, 0.62, 0.46]} s={[0.78, 0.82, 0.6]} L={0.1} tufo={13} junta={0.85} cai={[0, -0.8, 0.3]} />{([-1, 1] as const).map((d) => <PataQ key={d} p={[d * 0.36, 0.52 + 0.02 * Math.sin(t * 7 + d), 0.86]} s={0.3} c={r.neve} r={[0.5, d * 0.1, 0]} />)}</group></Escala.Provider></Gente.Provider>);
  const sen = colo || senta > 0.5, maos: [V3 | null, V3 | null] = colo ? [[-0.2, 0.42 + 0.03 * Math.sin(t * 3), 0.74], [0.2, 0.40 + 0.03 * Math.sin(t * 3 + 1), 0.76]] : [null, null], [hy, hz] = sen ? [1.24, 0.13] : [1.08 + dy, 0.66 + dz], cx = Math.cos(cab[0]), sx = Math.sin(cab[0]), by = -0.36, bz = 0.42 * (r.foc ?? 1);
  return (<group position={[p[0], p[1] + pula * s * 1.6, p[2]]} rotation={[rx + pit, ry, rz, "YXZ"]}><Quase raca={r} s={s} t={t} f={f} cab={cab} ore={ore} pose={sen ? "senta" : dorme ? "deita" : "quatro"} passo={[passo, amp]} rabo={rabo} maos={maos} seed={k} gasta={0.4} />{leva ? <Traco.Provider value={0}><group position={[0, (hy + by * cx - bz * sx) * s, (hz + by * sx + bz * cx) * s]} rotation={[cab[0], cab[1], 0.08 * Math.sin(passo)]}><P geo={GEO.torF} m="couro" c="#e2352f" p={[0, -0.05, 0.03]} r={[PI / 2 - 0.5, 0, 0]} s={[0.25, 0.21, 0.5]} /></group></Traco.Provider> : null}</group>); };
