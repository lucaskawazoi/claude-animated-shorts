// Entrada só dos primeiros minutos do TP2 (0 a 188 s), para a placa do notebook: não carrega as cenas em obra. De dentro do toi-3d: ENTRADA=src/tp2b/index.tsx …/ferramentas/placa/pedir.sh tp2 TP2B 0 140.4
import "../limpa-props";
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame, useVideoConfig } from "remotion";
import { useFonts } from "../Beats";
import { fonteVoz, planoEm, type Plano } from "../v4/palco";
import { INICIO } from "./inicio";
import { TelaR, type PlanoR } from "./tela";
import VOZB from "./voz.json";
fonteVoz.v = VOZB as number[];
const FIM = 188, PLANOS = INICIO.flatMap(([, l]) => l);
const Ini: React.FC<{ leve?: boolean; lista?: number[] }> = ({ leve, lista }) => { const fr = useCurrentFrame(), { fps, width, height } = useVideoConfig(), ok = useFonts(), t = lista ? lista[Math.min(fr, lista.length - 1)] : fr / fps, [p, c] = planoEm(PLANOS as Plano[], t, FIM); c.f = Math.round(t * 25);
  return ok ? <TelaR p={p as PlanoR} c={c} leve={leve} fixa={leve || !!lista} w={width} h={height} /> : <AbsoluteFill />; };
registerRoot(() => (<>
  <Composition id="TP2B" component={Ini} defaultProps={{}} durationInFrames={FIM * 25} fps={25} width={1920} height={1080} />
  <Composition id="TP2Blista" component={Ini} defaultProps={{ lista: [0] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, ((props as { lista?: number[] }).lista ?? [0]).length) })} durationInFrames={1} fps={25} width={1920} height={1080} />
</>));
