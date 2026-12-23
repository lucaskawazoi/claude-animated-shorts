// Bancada das peças do TP4 (composição TP4of): segundo n = vista n.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Tela } from "../v4/palco";
import { TelaCidade } from "../cidade/ar";
import { Cidade } from "../cidade/Cidade";
import { Luz7, Rua7 } from "../v4/lugar-rua";
import { V3 } from "../v4/num";
import { Ave, CAPIVARA, COELHO, Especie, GATO, MICO, OVELHA, RATO, VACA } from "./bichos";
import { Borboleta, CAVALO, FILHOTE, Formiga, Quatro, S_REAL } from "./corre";
import { Quase } from "./quase";
import { Bolhas, COR, enxame, falaBolhas } from "./bolha";
import { Fogos, LuzFogo, salva } from "./fogos";
import { Manada, correnteza } from "./manada";
import { ENCOSTO, LuzTorre, Ondas, TORRE, Torre } from "./lugar-torre";

const luz = (Z: number, r = 4) => <Luz7 hora="manha" alvo={[0, 0.8, Z]} r={r} dir={[-0.35, 0.85, 1]} />;
const FG = salva(0, 6, 0.28, [0, 95, -40], [120, 40, 60], [0, -2, 30], 3);
const noite = (t: number, cam: { p: V3; l: V3; fov: number }, nos: React.ReactNode) => ({ cam, hora: 23.9, t, nos: <><Cidade cam={cam.p} t={t} hora={23.9} noite={1} sem={cam.p[1] > 16 && cam.p[0] > 100 ? ["escola"] : []} />{nos}</> });
const AV = correnteza({ a: [-232, 0, -2.8], b: [-91, 0, -2.8], larg: 13, comp: 95, n: 400, frente: (t) => 60 + 9 * t });
export const VISTAS_O: ((t: number, w: number, h: number) => React.ReactElement)[] = [
  (t, w, h) => <Tela chave="o0" w={w} h={h} s={{ cam: { p: [0, 1.2, 17], l: [0, 1.2, 12], fov: 30 }, luz: luz(12), nos: <><Rua7 t={t} hora="manha" /><Bolhas t={t} lista={[...falaBolhas(t, [0.2, 0.5, 0.8, 1.1, 1.4], () => [-1.5, 0.9, 12], COR.gil, { r: 0.16, vai: [0.5, 0, 0.2], vive: 9 }), { p: [0.4, 1.3, 12.6], r: 0.42, c1: COR.teo[0], c2: COR.teo[1] }, { p: [1.4, 1.5, 12.2], r: 0.3, c1: COR.lia[0], c2: COR.lia[1] }, { p: [0.3, 0.5, 12.6], r: 0.2, c1: COR.nora[0], c2: COR.nora[1], pop: 0.3 }, { p: [1.0, 0.6, 12.6], r: 0.2, c1: COR.nora[0], c2: COR.nora[1], pop: 0.7 }, ...enxame(t, 30, [[1.5, 0, 9], [4, 2.6, 12]], Object.values(COR))]} /></> }} />,
  ...[0, 1].map((gal) => (t: number, w: number, h: number) => <Tela chave={`o1${gal}`} w={w} h={h} s={{ cam: { p: [0, 1.3, 20.5], l: [0, 0.95, 12], fov: 33 }, luz: luz(12, 5), nos: <><Rua7 t={t} hora="manha" />{([[CAVALO, -3.1, 13, S_REAL.cavalo], [VACA, -0.6, 13, S_REAL.vaca], [CAPIVARA, 1.3, 14.4, S_REAL.capi], [GATO, 2.4, 15.2, S_REAL.gato], [RATO, 0.7, 16.2, S_REAL.rato], [OVELHA, 2.9, 13, S_REAL.ovelha], [COELHO, -1.2, 15.8, S_REAL.coelho], [MICO, -2.1, 15.6, S_REAL.mico]] as [Especie, number, number, number][]).map(([e, x, z, s], i) => <Quatro key={i} e={e} p={[x, 0, z]} s={s} ry={gal ? 1.0 : 0.45} t={t} passo={[t * 7 + i, 1]} gal={gal} f={gal ? { arreg: 0.8, sb: 1, si: -0.6, abre: 0.5 } : {}} />)}<Quase p={[0.4, 0, 15.6]} s={S_REAL.quase} ry={0.9} pose="quatro" passo={[t * 5, 0.8]} t={t} /></> }} />),
  (t, w, h) => <Tela chave="o3" w={w} h={h} s={{ cam: { p: [0, 0.9, 14.4], l: [0, 0.7, 12], fov: 36 }, luz: luz(12, 2.5), nos: <><Rua7 t={t} hora="manha" /><Formiga p={[-0.75, 0, 12.6]} s={0.62} ry={0.3} t={t} senta={1} marmita maos={[[-0.2, 0.62, 0.5], [0.2, 0.62, 0.5]]} f={{ abre: 0.2 }} /><Formiga p={[0.25, 0, 12.2]} s={0.55} ry={0.9} t={t} passo={[t * 12, 1]} f={{ arreg: 0.7 }} /><Borboleta p={[0.0, 1.35, 12.6]} s={0.5} t={t + 0.3} ry={0.4} /><Borboleta p={[0.75, 1.5, 12.6]} s={0.45} t={t} c="#c9b08a" d="#7a5a3a" ry={-0.4} /><Ave e={FILHOTE} p={[0.95, 0, 12.7]} s={0.35} t={t} f={{ abre: 0.9, si: -0.5 }} ry={-0.3} /></> }} />,
  (t, w, h) => <TelaCidade w={w} h={h} q={noite(t, { p: [-108, 16, -2], l: [-160, 0, -3], fov: 46 }, <><Manada n={400} t={t} anda={AV} /><Fogos fs={FG} t={t} /><LuzFogo fs={FG} t={t} /></>)} />,
  (t, w, h) => <TelaCidade w={w} h={h} q={{ ...noite(t, { p: [-152.5, 0.7, -2.2], l: [-170, 1.6, -3], fov: 40 }, <><Manada n={400} t={t} anda={AV} /><Fogos fs={FG} t={t} /><LuzFogo fs={FG} t={t} /></>), foco: 10 }} />,
  (t, w, h) => <TelaCidade w={w} h={h} q={noite(t, { p: [-52, 9, 40], l: [0, 45, -20], fov: 60 }, <><Fogos fs={FG} t={t} /><LuzFogo fs={FG} t={t} /></>)} />,
  ...([[[-1.6, 1.5, -2.7], [0.5, 1.75, 1.4], 62, ""], [[-2.7, 0.8, 1.6], [0.7, 1.0, -0.1], 55, ""], [[0.6, 1.0, -2.9], [0.55, 1.6, 2], 50, ""], [[2.6, 1.6, 2.2], [-2.2, 1.7, -0.6], 60, ""]] as [V3, V3, number, string][]).map(([p, l, fov, sem], i) => (t: number, w: number, h: number) => <TelaCidade key={i} w={w} h={h} q={{ ...noite(t, { p: TORRE.em(p), l: TORRE.em(l), fov }, <><LuzTorre /><group position={TORRE.p}><Torre t={t} bat={[1.0]} h={11.985} sem={sem} /><Ondas t={t} bat={[1.0]} /><Quase p={ENCOSTO} s={0.6} ry={0.35} t={t} f={{ palp: 1, sorri: 1 }} rabo={0.8} cab={[0, -0.15, -0.2]} /></group></>), sombra: { p: TORRE.em([0, 1, 0]), r: 5 }, ao: 0.4 }} />),
];
export const Oficina4: React.FC = () => { const f = useCurrentFrame(), { fps, width, height } = useVideoConfig(), i = Math.min(VISTAS_O.length - 1, Math.floor(f / fps / 2)); return <AbsoluteFill>{VISTAS_O[i](1.2 + (f / fps - i * 2), width, height)}</AbsoluteFill>; };
