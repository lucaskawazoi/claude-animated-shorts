// TP2 · cena 23 (1.298,07 → 1.307,37 s): o quintal da cena 8, agora com sol. O cachorro que sentou para esperar a bola não saiu do lugar: as folhas guardam a forma dele, um passarinho fez ninho na cabeça. A bola cai. Fim.
import React from "react";
import { Cam, Ctx } from "../v4/palco";
import { PI, V3, cl, ease, mix, sm, win } from "../v4/num";
import { Poeira } from "../v4/efeitos";
import { Bola } from "../v4/mundo";
import { Quase } from "../pecas/cachorro/quase";
import { P } from "../pecas/formas";
import { Cidade } from "../cidade/Cidade";
import { FolhasEmVolta, NaCabecaQ, NinhoNaCabeca, folhaG } from "./coisas-21";
import { PlanoR, SaidaR, naRua } from "./tela";

const HF = 16.4, SC = 0.5, CAO: V3 = [-178.8, 0, -68.6], RY = 0.32;
/** o póf: a bola do segundo 467, que finalmente chega */
export const POF = 1302.02;
const PB: V3 = [CAO[0] + 0.34, 0.115, CAO[2] + 0.62], PF: V3 = [CAO[0] + 0.24, 0.115, CAO[2] + 0.5];
const bola = (t: number): { p: V3; g: number } => { const u = t - POF; if (u < 0) return { p: [PB[0], PB[1] - 9.5 * u + 4.9 * u * u, PB[2]], g: u * 3 }; const q = (a: number, d: number, h: number) => (u > a && u < a + d ? 4 * h * ((u - a) / d) * (1 - (u - a) / d) : 0), k = ease("out", cl(u / 1.7)); return { p: [mix(PB[0], PF[0], k), 0.115 + q(0, 0.46, 0.3) + q(0.46, 0.28, 0.1) + q(0.74, 0.16, 0.03), mix(PB[2], PF[2], k)], g: 2.2 * k }; };
type C3 = { cab: V3; f: any; ore?: [number, number]; rabo?: number; ergue?: number; vira?: number; bate?: number; olha?: number };
const Ele: React.FC<{ t: number; e: C3; pula: number }> = ({ t, e, pula }) => <><Quase p={CAO} ry={RY} s={SC} t={t} pose="senta" rabo={e.rabo ?? 0} f={e.f} cab={e.cab} ore={e.ore ?? [0, 0]} topete={-1} /><NaCabecaQ p={CAO} ry={RY} s={SC} t={t} cab={e.cab}><NinhoNaCabeca t={t} cx={e.cab[0]} ergue={e.ergue} vira={e.vira} bate={e.bate} olha={e.olha} /></NaCabecaQ>
  <FolhasEmVolta p={CAO} ry={RY} s={SC} t={t} pula={pula} bola={t > POF ? bola(t).p : undefined} />
  {/* nele também: duas no lombo, uma no focinho não */}{([[-0.2, 0.86, -0.2, 0.7], [0.26, 0.62, -0.12, -0.9], [0.3, 0.42, 0.34, 0.4]] as const).map(([x, y, z, r], i) => <group key={i} position={CAO} rotation={[0, RY, 0]} scale={SC}><P geo={folhaG()} s={0.17} p={[x * 1.25, y, z * 1.25]} r={[0.6 * Math.sign(z), r, -1.0 * Math.sign(x)]} m="folha" c={["#e0a13a", "#c8722f", "#d9b64a"][i]} /></group>)}</>;
const olhaCima = (t: number): C3 => ({ cab: [-0.6, 0, 0.04 * Math.sin(t * 0.9)], f: { palp: 0, gy: 0.9, sorri: 0.25 }, ore: [0, 0] });
/** sempre tem uma folha caindo */
const Caindo: React.FC<{ t: number; n?: number }> = ({ t, n = 5 }) => <>{Array.from({ length: n }, (_, i) => { const u = (t * 0.17 + i * 0.37) % 1, x = CAO[0] - 1.4 + ((i * 1.31) % 2.8) + 0.3 * Math.sin(u * 9 + i), z = CAO[2] - 0.9 + ((i * 0.83) % 1.5); return <P key={i} geo={folhaG()} s={0.1} p={[x, 2.6 * (1 - u) + 0.02, z]} r={[0.8 * Math.sin(u * 14 + i), u * 7 + i, 0.8 * Math.cos(u * 11 + i)]} m="folha" c={["#e0a13a", "#c8722f", "#d9b64a", "#8fae4a", "#e8c25a"][i % 5]} />; })}</>;
const quintal = (c: Ctx, cam: Cam, nos: React.ReactNode, o: any = {}): SaidaR => naRua(cam, <><Cidade cam={cam.p} t={c.t} hora={HF} noite={0} semGente={["casa"]} />{nos}</>, { hora: HF, foco: o.foco ?? [CAO[0], 0.5, CAO[2]], faixa: o.faixa ?? 1.2, boke: o.boke ?? 1, ao: 0.6, vin: 0.3, rua: { sombra: { p: CAO, r: o.r ?? 3 }, borra: 0.6, sat: 0.26, con: 0.2, vin: 0.26 } });

/** 1 · o mesmo quintal, o mesmo lugar. Ele olha para cima */
const p1 = (c: Ctx): SaidaR => { const { tt, t } = c, cam: Cam = { p: [mix(-176.7, -177.1, tt / 2.4), 0.78, mix(-64.4, -65.0, tt / 2.4)], l: [-178.75, 0.78, -68.6], fov: 40 };
  return quintal(c, cam, <><Ele t={t} pula={0} e={{ ...olhaCima(t), vira: 0.5 * Math.sin(t * 1.6) }} /><Caindo t={t} /></>, { faixa: 2.4, boke: 0.7, r: 4 }); };
/** 2 · de perto: folha no lombo, ninho na cabeça, e o passarinho procurando o quê ele tanto olha */
const p2 = (c: Ctx): SaidaR => { const { tt, t } = c, cam: Cam = { p: [CAO[0] + 0.72, 0.86, CAO[2] + 1.72 - 0.05 * tt], l: [CAO[0] + 0.02, 0.72, CAO[2]], fov: 36 };
  return quintal(c, cam, <Ele t={t} pula={0} e={{ ...olhaCima(t), ergue: sm(0.15, 0.4, tt), vira: 0.5 * win(tt, 0.2, 0.6, 0.12), olha: -0.5 * sm(0.55, 0.75, tt), ore: [0.1 * win(tt, 0.7, 0.9, 0.06), 0] }} />, { foco: [CAO[0], 0.72, CAO[2] + 0.15], faixa: 0.8, boke: 1.4 }); };
/** 3 · póf. A folha pula, o passarinho pula; ele, não */
const p3 = (c: Ctx): SaidaR => { const { tt, t } = c, u = t - POF, b = bola(t), cam: Cam = { p: [CAO[0] + 1.0, 0.62, CAO[2] + 2.75], l: [CAO[0] + 0.1, 0.56, CAO[2] + 0.1], fov: 40 }, sq = win(u, -0.01, 0.07, 0.03) * 0.35;
  return quintal(c, cam, <><Ele t={t} pula={cl(u / 0.7)} e={{ ...olhaCima(t), ergue: u > 0 ? 1 : 0.4, bate: win(u, 0.02, 0.75, 0.08), vira: u > 0.8 ? 0.5 : 0, olha: u > 0.8 ? 0.45 : -0.4 }} /><group position={b.p} scale={[1 + sq * 0.5, 1 - sq, 1 + sq * 0.5]}><Bola p={[0, 0, 0]} giro={[b.g, 0, 0.4]} r={0.115} /></group>{u > -0.02 && u < 0.8 ? <Poeira p={[PB[0], 0.05, PB[2]]} t={u} s={0.3} n={11} c="#f2d9a8" /> : null}</>, { faixa: 1.4, boke: 0.9, foco: [CAO[0] + 0.15, 0.5, CAO[2] + 0.3] }); void tt; };
/** 4 · nem se espanta: pisca uma vez, devagar */
const p4 = (c: Ctx): SaidaR => { const { tt, t } = c, pis = win(tt, 0.42, 0.72, 0.1), cam: Cam = { p: [CAO[0] + 0.52, 0.98, CAO[2] + 1.28 - 0.04 * tt], l: [CAO[0] + 0.02, 0.8, CAO[2] + 0.02], fov: 34 };
  return quintal(c, cam, <><Ele t={t} pula={0} e={{ cab: [-0.6 + 0.5 * ease("io", cl((tt - 0.75) / 0.5)), 0, 0.05], f: { palp: pis, gy: mix(0.9, -0.5, sm(0.72, 0.95, tt)), sorri: 0.25 + 0.3 * sm(0.9, 1.2, tt) }, ergue: 0.6, vira: 0.3, olha: 0.4 }} /><Bola p={bola(t).p} giro={[bola(t).g, 0, 0.4]} r={0.115} /></>, { foco: [CAO[0], 0.78, CAO[2] + 0.2], faixa: 0.7, boke: 1.4 }); };
/** 5 · o último: ele olha para nós, uma vez; volta para a bola; o rabo bate uma vez; uma folha pousa em cima da bola */
const ULT = 1304.25, YB = 0.232;
const p5 = (c: Ctx): SaidaR => { const { tt, t } = c, nos = ease("io", cl((tt - 0.62) / 0.35)) * (1 - ease("io", cl((tt - 1.75) / 0.4))), cam: Cam = { p: [CAO[0] + 0.78 - 0.02 * tt, 0.5, CAO[2] + 2.5 - 0.06 * tt], l: [CAO[0] + 0.12, 0.53, CAO[2] + 0.12], fov: 38 }, B = bola(t).p, ca = ease("sm", cl((tt - 1.3) / 1.3)), pousou = ca >= 1;
  return quintal(c, cam, <><Ele t={t} pula={0} e={{ cab: [mix(-0.05, 0.04, nos) + 0.1 * (1 - nos), mix(0.12, 0.02, nos), 0.05 * nos], f: { /* 0 = olho aberto, 1 = fechado */ palp: 0.1 * nos + 0.9 * win(tt, 1.38, 1.54, 0.06), gy: mix(-0.65, 0, nos), gx: mix(0.35, 0.05, nos), sorri: mix(0.35, 0.8, nos) }, rabo: 0.8 * win(tt, 2.0, 2.45, 0.1), ergue: 0.7, vira: mix(0.25, 0, nos), olha: mix(0.35, 0, nos), ore: [0.12 * nos, 0] }} /><Bola p={B} giro={[bola(t).g, 0, 0.4]} r={0.115} />
    <P geo={folhaG()} s={0.105} p={[B[0] + 0.05 + 0.34 * (1 - ca) * Math.sin(ca * 8 + 0.6), mix(1.35, YB, ca), B[2] + 0.02 + 0.12 * (1 - ca)]} r={pousou ? [0.12, 0.9, 0.16] : [0.12 + 0.7 * (1 - ca) * Math.sin(ca * 11), 0.9 + 2 * (1 - ca), 0.16 + 0.8 * (1 - ca) * Math.cos(ca * 9)]} m="folha" c="#e8a42e" /></>, { foco: [CAO[0] + 0.1, 0.5, CAO[2] + 0.3], faixa: 1.2, boke: 1.0 }); };
export const C23: PlanoR[] = [{ id: "b23.1", t0: 1298.07, f: p1 }, { id: "b23.2", t0: 1300.3, f: p2 }, { id: "b23.3", t0: 1301.5, f: p3 }, { id: "b23.4", t0: 1302.95, f: p4 }, { id: "b23.5", t0: ULT, f: p5 }];
void PI;
