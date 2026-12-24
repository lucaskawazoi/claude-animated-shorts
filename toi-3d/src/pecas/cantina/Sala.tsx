// A SALA inteira, com gente, hoje e nova, nas mesmas câmeras. `sala.sh <câmeras> <saida.jpg>` (0-7; vazio = todas)
import React from "react";
import { Composition } from "remotion";
import { Cam, Ctx, Filme, Plano, Saida } from "../../v4/palco";
import { V3 } from "../../v4/num";
import { Cantina, LuzCantina } from "../../tp2b/lugar-cantina";
type Q = { cam: Cam; alvo: V3; r: number; faixa: number; hora?: "manha" | "recreio" };
/** 0 aberta (a de sempre) · 1 da mesa, na altura de quem come · 2 o balcão da Nora · 3 todo mundo olha para o teto · 4 a porta vaivém · 5 a janela e a mesa do Gil · 6 colado na bandeja · 7 do canto do balcão, a sala toda */
const CAMS: Q[] = [
  { cam: { p: [0.4, 1.9, 4.6], l: [-0.1, 1.0, -2], fov: 46 }, alvo: [0, 0.7, -1.4], r: 5.5, faixa: 5 },
  { cam: { p: [-1.5, 1.0, 0.6], l: [-3.4, 0.75, -1.9], fov: 40 }, alvo: [-3, 0.6, -1.4], r: 2.6, faixa: 1.8 },
  { cam: { p: [-1.6, 1.45, -0.6], l: [-3.1, 1.15, -3.8], fov: 42 }, alvo: [-3, 1, -3.4], r: 3, faixa: 2.4 },
  { cam: { p: [-0.6, 0.5, 2.6], l: [0.2, 3.0, -2.2], fov: 58 }, alvo: [0, 2, -1.5], r: 6, faixa: 6 },
  { cam: { p: [-0.6, 1.4, -1.4], l: [0.5, 1.35, 4.9], fov: 44 }, alvo: [0.3, 1.2, 4.2], r: 3.5, faixa: 3 },
  { cam: { p: [1.0, 1.35, 2.4], l: [2.2, 1.1, -2.4], fov: 42 }, alvo: [2, 0.9, -1], r: 3.4, faixa: 3 },
  { cam: { p: [-2.75, 0.98, -0.62], l: [-3.02, 0.68, -1.25], fov: 34 }, alvo: [-3, 0.7, -1.2], r: 1.1, faixa: 0.35 },
  { cam: { p: [-5.0, 2.0, -3.9], l: [1.0, 0.7, 1.2], fov: 56 }, alvo: [0, 0.8, 0], r: 6, faixa: 6, hora: "recreio" },
];
const plano = (q: Q, v: 1 | 2, c: Ctx): Saida => ({ arte: v, cam: q.cam, foco: q.alvo, faixa: q.faixa, boke: 1.6, luz: <LuzCantina alvo={q.alvo} r={q.r} hora={q.hora} facho={0} />, nos: <Cantina c={c} cam={q.cam} hora={q.hora} q={512} /> });
/** segundo k = câmera k hoje; 100 + k = nova */
export const PLANOS: Plano[] = [1, 2].flatMap((v) => CAMS.map((q, k) => ({ id: `cam${k}-${v}`, t0: (v - 1) * 100 + k, f: (c: Ctx) => plano(q, v as 1 | 2, { ...c, tt: 1.3 }) })));
const Ep: React.FC<{ lista?: number[] }> = ({ lista }) => <Filme planos={PLANOS} fim={200} lista={lista} />;
const conta = ({ props }: { props: any }) => ({ durationInFrames: Math.max(1, props.lista?.length ?? 6) });
export const RaizSala = () => <><Composition id="SALA" component={Ep as any} durationInFrames={5000} fps={25} width={1920} height={1080} /><Composition id="SALAlista" component={Ep as any} calculateMetadata={conta} durationInFrames={6} fps={25} width={1920} height={1080} /></>;
