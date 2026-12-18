// Só o capítulo 7 (quadros parados do montador sem depender dos outros). «O 13º e o governo» (QP1812 v4, 18/12) (Quem Paga?, em pé, filme em camadas). Cada capítulo (cinco1…) exporta SHOTS com tempos absolutos da
// narração (trz-palavras.json); aqui só se juntam. Um trecho sozinho: o modo video do scripts/render.mjs com o intervalo de quadros.
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { PALAVRAS } from "./trz-base";
import { Caption, Film, FPS } from "./motor";
import { SHOTS as SO } from "./trz7";
const CAPS = [SO];

const SHOTS = CAPS.flat().sort((a, b) => a.a - b.a);
export const FIM = Math.max(...SHOTS.map((s) => s.b));
// legAte (PROPS='{"legAte":37.6}'): a legenda para nesse segundo. Serve à amostra, que termina no mergulho depois do p6 com a voz
// cortada ali: sem isso a legenda mostraria as primeiras palavras do p7, que ninguém ouve.
const Mega: React.FC<{ legAte?: number }> = ({ legAte }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Film shots={SHOTS} />
    <Caption W={PALAVRAS.filter((w) => w.start < (legAte ?? FIM))} />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="QuemPagaTrz7" component={Mega} defaultProps={{}} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1080} height={1920} />);
