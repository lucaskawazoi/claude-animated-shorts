// Vídeo longo do Ecos del Tiempo «Vendió la Torre Eiffel… dos veces» (Lustig), roteiro v2 (aprovado pelo Lucas, 09/12 21h19).
// Dez capítulos (capv1…capv10, tempos absolutos da voz v2 em palavras-v2.json); aqui só se juntam. 496,6 s de voz + tela final.
// Um capítulo sozinho: o modo video do scripts/render.mjs com o intervalo de quadros do capítulo.
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Caption, Film, FPS, setFrame } from "../ponzi/motor";
import { SHOTS as V1 } from "./capv1";
import { SHOTS as V2 } from "./capv2";
import { SHOTS as V3 } from "./capv3";
import { SHOTS as V4 } from "./capv4";
import { SHOTS as V5 } from "./capv5";
import { SHOTS as V6 } from "./capv6";
import { SHOTS as V7 } from "./capv7";
import { SHOTS as V8 } from "./capv8";
import { SHOTS as V9 } from "./capv9";
import { SHOTS as V10 } from "./capv10";
import W from "./palavras-v2.json";
import { Evidencias } from "./evidencias";

setFrame(1920, 1080, "ecos/");
export const TOTAL = Math.round(510 * FPS);
const SHOTS = [...V1, ...V2, ...V3, ...V4, ...V5, ...V6, ...V7, ...V8, ...V9, ...V10].sort((a, b) => a.a - b.a);
type Word = { text: string; start: number; end: number };
const Lustig: React.FC<{ ate: number }> = ({ ate }) => (
  <AbsoluteFill>
    <Film shots={SHOTS} />
    <Evidencias />
    <Caption W={(W as Word[]).filter((w) => w.start < ate)} top={() => 860} />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="EcosLustigV2" component={Lustig} defaultProps={{ ate: 1e9 }} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />);
