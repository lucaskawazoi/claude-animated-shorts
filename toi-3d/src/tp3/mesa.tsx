// Mesa de prova dos objetos do TP3 (composição TP3mesa): cada quadro é uma bandeja. Não entra no filme.
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Cam, Saida, Tela, Vivo } from "../v4/palco";
import { F } from "../v4/cena-util";
import { Ceu7, Luz7 } from "../v4/lugar-rua";
import { P0 } from "../v4/util-l2";
import { V3 } from "../v4/num";
import { DUDA, HEROI, TEO } from "../tp2b/gente";
import { Prado, Tapete } from "./prado";
import { PeNu } from "./pe";
import { Carta, CarteiraFio, Chinelo, Dentadura, EscadaCorda, Galinha, MeiaPe, MeiaSolta, SinoMeia, TenisCasa } from "./coisas";
const Chao: React.FC = () => <><Ceu7 hora="manha" t={2} nuvens={false} /><mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[60, 60]} /><meshToonMaterial color="#5cb85a" /></mesh></>;
const em = (cam: Cam, nos: React.ReactNode, luz: V3 = [-0.4, 0.8, 1]): Saida => ({ cam, luz: <Luz7 hora="manha" alvo={[0, 0.5, 0]} r={3} k={1.05} dir={luz} />, foco: 2.4, faixa: 8, boke: 0.2, ao: 0.16, sat: 0.15, nos: <><Chao />{nos}</> });
const M4: [string, string][] = [["#ffffff", "#ff4f7b"], ["#3f86c9", "#ffd23f"], ["#38c06a", "#ffffff"], ["#ffd23f", "#ff8a1f"]];
const B: ((t: number) => Saida)[] = [
  (t) => em({ p: [0, 0.75, 2.3], l: [0, 0.32, 0], fov: 36 }, <><Galinha p={[-0.75, 0, 0]} ry={0.7} t={t} passo={1.1} anda={1} /><Galinha p={[-0.05, 0, 0.1]} ry={-0.5} t={t} brava={1} asa={0.8} bico={1} cab={[0.3, 0.1, 0.2]} /><Galinha p={[0.65, 0, 0]} ry={-1.3} t={t} choca cab={[-0.5, 0.2, 0.3]} /></>),
  (t) => em({ p: [0, 0.6, 1.5], l: [0, 0.16, 0], fov: 38 }, <><TenisCasa d={TEO} p={[-0.52, 0.16, 0]} ry={0.9} s={1.5} /><Carta p={[0, 0.2, 0]} r={[-0.3, 0.2, 0.1]} /><Dentadura p={[0.42, 0.1, 0.05]} r={[0.1, -0.5, 0]} abre={0.6} /><Chinelo p={[0.2, 0.06, 0.45]} r={[0, 0.8, 0]} /><MeiaSolta p={[-0.12, 0.62, 0.2]} f={1} q={[0, 0.8, 0.3]} /></>),
  (t) => em({ p: [0, 1.5, 5], l: [0, 1.4, 0], fov: 40 }, <><EscadaCorda a={[-1.6, 3.2, 0]} b={[-1.6, 0.25, 0]} t={t} /><EscadaCorda a={[-0.7, 3.2, 0]} b={[-0.7, 0.2, 0]} solta={0.55} t={t} /><CarteiraFio p={[0.5, 2.5, 0]} ry={0.6} i={1} bal={[0.1, 0.12]} /><SinoMeia p={[1.75, 2.9, 0]} s={1.5} a={0.08} t={t} /></>),
  (t) => em({ p: [0, 0.75, 2.6], l: [0, 0.62, 0], fov: 36 }, <>{[HEROI, HEROI, DUDA].map((d, i) => <Vivo key={i} d={d} at={() => ({ p: P0(F.nervoso, { gy: -0.5 }), w: { pos: [-0.75 + i * 0.75, 0, 0], ry: 0.2 } })} t={t} t0={0} cam={[0, 0.75, 2.6]} q={900} seed={i} vida={0} semMola pes={i === 0 ? [<MeiaPe key={0} d={d} i={0} cores={M4.slice(0, 1)} />, <MeiaPe key={1} d={d} i={1} cores={M4.slice(0, 1)} furo={1} />] : i === 1 ? [<MeiaPe key={0} d={d} i={0} cores={M4.slice(0, 1)} />, <MeiaPe key={1} d={d} i={1} cores={M4} />] : [<PeNu key={0} d={d} i={0} />, <PeNu key={1} d={d} i={1} sola={1} />]} />)}</>),
  (t) => em({ p: [0, 0.9, 4], l: [0, 0.6, 0], fov: 44 }, <><Tapete p={[0, 0.005, -4]} s={[40, 24]} /><Prado t={t} c={{ x: [-7, 7], z: [-9, 2], flores: 1900, capim: 4200, alt: [0.35, 0.95], altCapim: [0.2, 0.55], seed: 4, clareira: [[0, 0.8, 0.6]] }} /><Galinha p={[0, 0, 0.8]} ry={0.5} t={t} s={1.1} /></>),
  (t) => em({ p: [0, 7, 7], l: [0, 0, -1], fov: 44 }, <><Tapete p={[0, 0.005, -4]} s={[60, 50]} /><Prado t={t} c={{ x: [-10, 10], z: [-12, 4], flores: 3200, capim: 6000, alt: [0.35, 0.95], altCapim: [0.2, 0.55], seed: 4 }} abre={[2.5, 0, 1.3, 1]} onda={[-2.5, 0, 2.2, 1]} /></>),
];
export const N_MESA = B.length;
export const Mesa3: React.FC = () => { const fr = useCurrentFrame(), { width, height } = useVideoConfig(), i = Math.min(fr, N_MESA - 1); return <Tela key={i} s={B[i](2.3)} chave={`mesa${i}`} w={width} h={height} />; };
