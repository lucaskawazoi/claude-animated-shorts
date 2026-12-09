// Vídeo longo do Ecos del Tiempo «Vendió la Torre Eiffel… dos veces» (Lustig), 16:9, no motor em camadas do Short dos selos.
// Cada capítulo exporta seus planos com tempos absolutos da voz (palavras.json); aqui só se juntam.
// A amostra dos 2 primeiros minutos renderiza só os quadros 0–3854 (render.mjs video … 0-3854).
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Caption, Film, FPS, setFrame } from "../ponzi/motor";
import { SHOTS as C1 } from "./cap1";
import { SHOTS as C2 } from "./cap2";
import { SHOTS as C3 } from "./cap3";
import { SHOTS as C4 } from "./cap4";
import { SHOTS as C5 } from "./cap5";
import { SHOTS as C6 } from "./cap6";
import W from "./palavras.json";

setFrame(1920, 1080, "ecos/");
export const TOTAL = Math.round(495 * FPS); // 482 s de voz + tela final
const SHOTS = [...C1, ...C2, ...C3, ...C4, ...C5, ...C6].sort((a, b) => a.a - b.a);
type Word = { text: string; start: number; end: number };
// ate: a legenda para na última palavra falada da amostra (PROPS='{"ate":127.3}'); sem isso aparecia «Sin perder tiempo»
const Lustig: React.FC<{ ate: number }> = ({ ate }) => (
  <AbsoluteFill>
    <Film shots={SHOTS} />
    <Caption W={(W as Word[]).filter((w) => w.start < ate)} top={() => 860} />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="EcosLustig" component={Lustig} defaultProps={{ ate: 1e9 }} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />);
