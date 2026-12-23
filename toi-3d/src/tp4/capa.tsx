// Capas do TP4 «falar com os animais e o cachorro que guarda um segredo» (composição TP4capa, um conceito por quadro). Régua: as capas do TOI lidas a 168 px. Sem letra.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { useFonts } from "../Beats";
import { Cam, Ctx, Saida, Tela, Vivo } from "../v4/palco";
import { F, naCabeca, solve } from "../v4/cena-util";
import { V3, add3 } from "../v4/num";
import { P0, both } from "../v4/util-l2";
import { Ceu7, Luz7, Predio, Rua7 } from "../v4/lugar-rua";
import { GEO, INK, TM } from "../v4/malha";
import { HEROI } from "../elenco/gente";
import { Ave, Bicho, BichoP, CAPIVARA, COELHO, GATO, MICO, OVELHA, PAPAGAIO, PATO, POMBO, RATO, SAPO, VACA } from "./bichos";
import { Quase } from "./quase";
void Predio; void Ceu7; void TM; void GEO;

const SUSTO = { arreg: 0.9, sb: 1, si: -0.7, palp: 0 };
const Risquinhos: React.FC<{ p: number[][] }> = ({ p }) => <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>{["#1a1033", "#ffe23d"].map((c, i) => p.map((q, k) => <path key={`${i}${k}`} d={`M${q[0]} ${q[1]} L${q[2]} ${q[3]}`} stroke={c} strokeWidth={i ? 17 : 31} strokeLinecap="round" />))}</svg>;
/** nota de assobio: ele disfarça */
const Nota: React.FC<{ x: number; y: number; s: number; r: number }> = ({ x, y, s, r }) => <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}><g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{[["#1a1033", 26], ["#ffffff", 0]].map(([c, w], i) => <g key={i} stroke={c as string} strokeWidth={w as number} fill={i ? "#ffe23d" : (c as string)} strokeLinejoin="round" strokeLinecap="round"><path d="M-6 0 L-6 -118 Q40 -104 46 -58 Q24 -82 8 -80 L8 0 Z" /><ellipse cx={-20} cy={4} rx={30} ry={22} transform="rotate(-18 -20 4)" /></g>)}</g></svg>;

// 1 · você pergunta, ele assobia, e a rua inteira tapa a boca
const segredo = (c: Ctx): Saida => {
  const Z = 12.4, cam: Cam = { p: [0, 1.2, Z + 6.0], l: [0, 1.2, Z], fov: 28.4 };
  const h = { p: P0(F.desconfia, both([0.3, -0.62, 0.14], "punho"), { m1: [0.44, -0.6, 0.5], h1: "aberta", ny: 0.42, np: 0.05, nr: 0.1, gx: 0.8, gy: -0.05, cp: 0.14, cy: 0.25, sh: 0.1, tu: 0.3 }), w: { pos: [-1.2, -0.12, 1.0] as V3, ry: 0.36, k: 1.02 } };
  const B: [BichoP["e"], V3, number, number, BichoP["maos"]?][] = [
    [VACA, [0.1, 0.12, -1.7], 1.36, -0.04], [CAPIVARA, [-2.62, 0.1, -1.7], 1.16, 0.3], [OVELHA, [2.7, 0.1, -1.9], 1.15, -0.4],
    [COELHO, [-0.4, 0, 0.02], 0.76, 0.05], [MICO, [0.45, 0, 0.05], 0.7, -0.12], [GATO, [-2.45, 0, 0.2], 0.72, 0.45], [SAPO, [2.55, 0, 0.3], 0.62, -0.5] ];
  return { cam, luz: <Luz7 hora="manha" alvo={[0, 0.9, Z + 0.2]} r={3.6} k={1.0} dir={[-0.35, 0.85, 1]} />, foco: 5, faixa: 5, boke: 1.3, ao: 0.12, sat: 0.18, contraste: 0.1, vin: 0.06,
    nos: (<><Rua7 t={c.t} hora="manha" /><group position={[0, 0, Z]}>
      {B.map(([e, p, s, ry, m = ["boca", "boca"]], i) => <Bicho key={i} e={e} p={p} s={s} ry={ry} t={c.t} seed={i * 2} f={{ ...SUSTO, gx: p[0] > -0.7 ? -0.5 : 0.5 }} ore={e === COELHO ? -2.35 : -0.5} maos={m} cab={[0.02, 0, 0.05 * (i % 3 - 1)]} />)}
      <Vivo d={HEROI} at={() => h} t={c.t} t0={0} cam={[0, 1.2, 6]} q={2048} seed={1} semMola vida={0} ol={0.95} />
      <Ave e={POMBO} p={[0.5, 1.13, -0.02]} s={0.42} ry={-0.1} t={c.t} tapa={1} f={{ ...SUSTO, gx: -0.5 }} />
      <Quase p={[1.2, -0.12, 0.95]} ry={1.95} s={1.0} t={1.4} cab={[-0.12, -1.62, 0.1]} f={{ bico: 1.35, gx: -1.9, gy: 0.25, suor: 1.1, sb: 0.7, si: -0.8, palp: 0.06 }} ore={[0.05, 0.05]} topete={0.3} /></group></>),
    dom: <><Nota x={1790} y={300} s={1.2} r={14} /></> };
};
const CAPAS = [segredo];
export const N_CAPA4 = CAPAS.length;
export const Capa4: React.FC = () => { const fr = useCurrentFrame(), { width, height } = useVideoConfig(), ok = useFonts(), i = Math.min(fr, CAPAS.length - 1); return ok ? <Tela s={CAPAS[i]({ t: 3, tt: 3, d: 6, f: 75 })} chave={`tp4c${i}`} w={width} h={height} /> : <AbsoluteFill />; };
void naCabeca; void solve; void add3; void INK; void Ave; void PAPAGAIO; void PATO; void POMBO; void Risquinhos;
