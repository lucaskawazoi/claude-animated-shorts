// Só o capítulo 3 (quadros parados do montador sem depender dos outros). «A 5x2 e a Gol» (16/12) (Quem Paga?, em pé, filme em camadas). Cada capítulo (cinco1…) exporta SHOTS com tempos absolutos da
// narração (cinco-palavras.json); aqui só se juntam. Um trecho sozinho: o modo video do scripts/render.mjs com o intervalo de quadros.
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { PALAVRAS } from "./cinco-base";
import { Caption, Film, FPS } from "./motor";
import { SHOTS as SO } from "./cinco3";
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
registerRoot(() => <Composition id="QuemPagaCinco3" component={Mega} defaultProps={{}} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1080} height={1920} />);
