// Bancada do TP8 (composição TP8of): quadro n = vista n. Peças novas sozinhas, para olhar antes de pôr em cena.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { useFonts } from "../Beats";
import { Ctx, Tela } from "../v4/palco";
import type { SaidaC } from "../cidade/cena";
import { FilmeCidade } from "../cidade/cena";
import { F } from "../v4/cena-util";
import { P0, both } from "../v4/util-l2";
import { Ceu7, Luz7 } from "../v4/lugar-rua";
import { V3 } from "../v4/num";
import { Cabide, Escuro } from "./medos";
import { Altura, Botao, Fila, Ganso, Medinho, Pao, TIPOS } from "./medos2";
import { Banho8, Chinelos, Corredor8, Quarto8, Z } from "./lugar-casa";
import { Morro8 } from "./gigante";
import { Eu, Lia, deDia, deNoite } from "./util8";

const Chao = () => <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[90, 60, 18, 12]} /><meshToonMaterial color="#8fb4f2" /></mesh>;
const bancada = (cam: { p: V3; l: V3; fov: number }, nos: React.ReactNode, r = 4): SaidaC => ({ cam, luz: <Luz7 hora="manha" alvo={cam.l} r={r} k={1} dir={[-0.4, 0.8, 1]} />, foco: 9, faixa: 20, boke: 0, ao: 0.16, nos: <><Ceu7 hora="manha" t={2} nuvens={false} /><Chao />{nos}</> });
export const VISTAS: ((c: Ctx) => SaidaC)[] = [
  (c) => bancada({ p: [0, 1.4, 13], l: [0, 1.1, 0], fov: 26 }, <>{TIPOS.map((k, i) => <Medinho key={k} tipo={k} p={[-4.6 + (i % 8) * 1.32, 0, i < 8 ? -1.2 : 1.4]} t={c.t} seed={i} />)}</>, 7),
  (c) => bancada({ p: [0, 1.5, 8.5], l: [0, 1.15, 0], fov: 32 }, <><Altura p={[-2.5, 2.2, 0]} h={2.2} t={c.t} ry={0.2} /><Ganso p={[-0.9, 0, 0.6]} t={c.t} ry={0.7} /><Ganso p={[0.4, 0, 0.6]} t={c.t} ry={0.5} asa={1} bico={1} cab={[0, 0.8, 0.62]} /><Pao p={[1.5, 0, 1.2]} s={2.4} t={c.t} ry={-0.1} /><Botao p={[2.4, 0, 1.6]} s={7} t={c.t} /><Botao p={[2.4, 0.9, 1.4]} s={5} t={c.t} dorme={1} /><Cabide p={[3.5, 0, -0.6]} t={c.t} s={0.8} ry={-0.3} /></>, 4),
  (c) => bancada({ p: [0, 1.6, 9], l: [0, 1.3, 0], fov: 34 }, <><Escuro p={[-2.6, 0, 0]} t={c.t} enc={1} manga={0} /><Escuro p={[-0.4, 0, 0]} t={c.t} manga={3} /><Escuro p={[2.0, 0, 0]} t={c.t} manga={6} m0={[-1.0, 0.4, 0.4]} m1={[1.0, 0.4, 0.4]} /></>, 4),
  (c) => bancada({ p: [0, 2.4, 15], l: [0, 1.2, 0], fov: 34 }, <Fila t={c.t} quem={undefined} some={(i) => i > 11} onde={(i) => ({ p: [-8 + i * 1.75, 0, -0.5 + 0.8 * Math.sin(i * 0.5)], ry: 0 })} />, 9),
  (c) => deNoite({ p: [0, 1.1, 9.0], l: [0, 0.82, 2.2], fov: 36 }, <><Quarto8 t={c.t} corpo={0} /><Corredor8 t={c.t} sem="fundo" brilho={(i) => (i === 4 ? 1 : 0)} /></>, { alvo: [0, 0.6, 5], r: 3.2, banho: 0.4, foco: [0, 0.8, 5], faixa: 6 }),
  (c) => deNoite({ p: [0.2, 1.25, 1.2], l: [0.1, 1.0, 7], fov: 40 }, <><Corredor8 t={c.t} portaB={0.2} /></>, { alvo: [0, 0.6, 5], r: 3.2, foco: [0.6, 1, 7], faixa: 6 }),
  (c) => deNoite({ p: [8.6, 1.25, 7.9], l: [0, 1.05, 7.9], fov: 28 }, <><Corredor8 t={c.t} corte portaB={0} /><Banho8 t={c.t} corte cam={[8.6, 1.25, 7.9]} /><Lia c={c} cam={{ p: [8.6, 1.25, 7.9], l: [0, 1, 7.9], fov: 28 }} f={() => ({ p: P0(F.sorriso, both([0.2, -0.8, 0.2])), w: { pos: [0.3, 0, 7.1], ry: 1.2 } })} /><Eu c={c} cam={{ p: [8.6, 1.25, 7.9], l: [0, 1, 7.9], fov: 28 }} f={() => ({ p: P0(F.nervoso, both([0.2, -0.8, 0.2])), w: { pos: [0.3, 0, 8.6], ry: 1.5 } })} /></>, { alvo: [0, 0.8, 7.9], r: 3, banho: 1, foco: 8.6, faixa: 4 }),
  (c) => deNoite({ p: [-1.6, 1.15, 2.0], l: [1.0, 0.75, 0.4], fov: 40 }, <><Quarto8 t={c.t} corpo={0} /><Lia c={c} cam={{ p: [-1.6, 1.15, 2.0], l: [1, 0.75, 0.4], fov: 40 }} f={() => ({ p: P0(F.dormindo, { ag: 0.9, f0: [0.06, 0.1, 0.7], f1: [0.06, 0.1, 0.7], m0: [0.1, 0.0, 0.9], h0: "aberta" }), w: { pos: [1.3, 0.42, 0.7], ry: -1.57 } })} /><Chinelos p={[0.7, 0, 0.7]} ry={-1.57} /></>, { alvo: [0.9, 0.6, 0.6], r: 2.2, foco: [1.2, 0.9, 0.7], faixa: 1.6 }),
  (c) => deDia({ p: [0.2, 1.25, 1.2], l: [0.1, 1.0, 7], fov: 40 }, <Corredor8 t={c.t} tom="#ffffff" portaB={0.2} />, { alvo: [0, 0.6, 5], r: 3.2, foco: 5, faixa: 6 }),
];
const rua = (cres: number, p: V3, l: V3, fov: number) => (c: Ctx): SaidaC => ({ cam: { p, l, fov }, nos: <Morro8 c={c} cam={p} cres={cres} /> });
/** o morro visto da cidade: hora, câmera, tamanho */
const RUAS8: { f: (c: Ctx) => SaidaC; hora: number }[] = [{ f: rua(1, [-120, 14, -2.8], [-318, 34, -14], 40), hora: 17 }, { f: rua(1, [-150, 2.2, -2.8], [-318, 36, -14], 46), hora: 3 }, { f: rua(0.35, [100, 26, 10], [-318, 20, -14], 30), hora: 9 }];
export const N_OF8 = VISTAS.length + RUAS8.length;
export const Oficina8: React.FC = () => { const i = useCurrentFrame(), { width: w, height: h } = useVideoConfig(), ok = useFonts(); if (!ok) return <AbsoluteFill />; if (i < VISTAS.length) return <Tela key={i} s={VISTAS[i]({ t: 3, tt: 3, d: 6, f: 75 })} chave={`of${i}`} w={w} h={h} />; const r = RUAS8[Math.min(RUAS8.length - 1, i - VISTAS.length)]; return <FilmeCidade planos={[{ id: `of${i}`, t0: 0, f: r.f, hora: r.hora }]} fim={6} lista={[3]} />; };
export { Z };
