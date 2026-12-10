// Só os cartões «FOTO REAL» (evidencias.tsx) em fundo transparente, na linha do tempo do filme inteiro: renderiza-se os
// intervalos dos cartões em ProRes 4444 (ALPHA=1 no render.mjs) e sobrepõe-se ao filme pronto com ffmpeg. Os cartões ficam
// no alto da tela, longe da legenda, então ficar por cima dela não muda nada. Feito em 10/12 com a VM em carga 137 e o
// notebook fora: refazer os trechos inteiros levaria horas.
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { FPS } from "../ponzi/motor";
import { Evidencias } from "./evidencias";

registerRoot(() => (
  <Composition id="EcosCartoes" component={() => <AbsoluteFill><Evidencias /></AbsoluteFill>} durationInFrames={Math.round(510 * FPS)}
    fps={FPS} width={1920} height={1080} />
));
