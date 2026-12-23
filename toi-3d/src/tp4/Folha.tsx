// Folha do elenco de bichos do TP4 (composição TP4folha): um quadro por vista.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { useFonts } from "../Beats";
import { Cam, Saida, Tela } from "../v4/palco";
import { Luz7 } from "../v4/lugar-rua";
import { V3 } from "../v4/num";
import { Ave, Bicho, CAPIVARA, COELHO, GATO, MICO, OVELHA, PAPAGAIO, PATO, POMBO, RATO, SAPO, VACA } from "./bichos";
import { Quase } from "./quase";

const fundo = (k: string) => <><mesh position={[0, 3, -5]}><planeGeometry args={[40, 20]} /><meshBasicMaterial color={k} toneMapped={false} /></mesh><mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[40, 40]} /><meshToonMaterial color="#ffe2ad" /></mesh></>;
const S = (cam: Cam, nos: React.ReactNode, k = "#8ad8cc"): Saida => ({ cam, luz: <Luz7 hora="manha" alvo={[0, 0.9, 0]} r={4} dir={[-0.4, 0.9, 1]} />, foco: 6, faixa: 20, boke: 0, ao: 0.1, sat: 0.12, contraste: 0.06, vin: 0.1, nos: <>{fundo(k)}{nos}</> });
const fila = (n: number, i: number, d = 1.5): V3 => [(i - (n - 1) / 2) * d, 0, 0];
const V: ((t: number) => Saida)[] = [
  (t) => S({ p: [0, 1.35, 6.4], l: [0, 0.95, 0], fov: 30 }, <><Quase p={[-2.1, 0, 0]} t={t} f={{ sorri: 0.9, palp: 0.12 }} /><Quase p={[0, 0, 0]} ry={0.7} t={t} f={{ sorri: 0.2, gx: -0.8, palp: 0.25, sb: 0.4, si: -0.5 }} ore={[0.2, 0]} /><Quase p={[2.1, 0, 0]} ry={PIx(0.62)} t={t} cab={[0, -1.2, 0]} f={{ bico: 1, gx: -0.7, gy: 0.3, suor: 1, sb: 0.5 }} /></>),
  (t) => S({ p: [0, 1.35, 6.4], l: [0, 0.8, 0], fov: 30 }, <><Quase p={[-2.1, 0, 0]} pose="quatro" ry={0.9} t={t} passo={[1.1, 0.7]} f={{ abre: 0.7, sorri: 1 }} rabo={1} /><Quase p={[0.1, 0, 0]} pose="deita" ry={0.5} t={t} f={{ palp: 0.62, sorri: -0.4, si: -0.8 }} /><Quase p={[2.2, 0, 0]} pose="quatro" ry={-1.5} t={t} f={{ sorri: 0.1 }} /></>),
  (t) => S({ p: [0, 1.35, 3.6], l: [0, 1.2, 0], fov: 26 }, <Quase t={t} f={{ sorri: 0.7, palp: 0.16, sb: 0.2, si: -0.25 }} topete={0.2} />),
  (t) => S({ p: [0, 1.4, 8.2], l: [0, 0.95, 0], fov: 30 }, <>{[GATO, COELHO, CAPIVARA, VACA, RATO].map((e, i) => <Bicho key={i} e={e} p={fila(5, i, 1.62)} t={t} seed={i} f={{ sorri: 0.6 }} />)}</>),
  (t) => S({ p: [0, 1.4, 8.2], l: [0, 0.95, 0], fov: 30 }, <>{[SAPO, MICO, OVELHA].map((e, i) => <Bicho key={i} e={e} p={fila(6, i, 1.4)} t={t} seed={i} f={{ sorri: 0.6 }} />)}{[POMBO, PATO, PAPAGAIO].map((e, i) => <Ave key={i} e={e} p={fila(6, i + 3, 1.4)} t={t} seed={i} f={{}} />)}</>),
  (t) => S({ p: [0, 1.5, 8.2], l: [0, 1.0, 0], fov: 30 }, <>{[GATO, COELHO, CAPIVARA, VACA, RATO, MICO].map((e, i) => <Bicho key={i} e={e} p={fila(6, i, 1.4)} t={t} seed={i} f={{ arreg: 0.8, sb: 1, si: -0.8, gx: i < 3 ? 0.5 : -0.5 }} ore={i % 2 ? -0.7 : 0.3} maos={i % 2 ? ["boca", "boca"] : [null, "boca"]} />)}</>),
  (t) => S({ p: [0, 1.4, 5], l: [0, 1.0, 0], fov: 30 }, <>{[0, 0.7, 1.4].map((r, i) => <Bicho key={i} e={CAPIVARA} p={fila(3, i, 1.6)} ry={r} t={t} f={{ sorri: 0.5, palp: 0.35 }} />)}</>),
];
function PIx(x: number) { return Math.PI * x; }
export const N_FOLHA4 = V.length;
export const Folha4: React.FC = () => { const fr = useCurrentFrame(), { width, height } = useVideoConfig(), ok = useFonts(), i = Math.min(fr, V.length - 1); return ok ? <Tela s={V[i](1.3)} chave={`f4${i}`} w={width} h={height} /> : <AbsoluteFill />; };
