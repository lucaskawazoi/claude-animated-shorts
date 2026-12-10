// «Nesse mundo» 9 · só o plano C (a sala), para os quadros parados do montador C. Composição NM9C, 1080×1920, até FIM
// (antes de T_BC = 17,40 fica preto). PROPS='{"zonas":true}' desenha as zonas do aplicativo.
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { Caption, Film, FPS } from "../motor";
import { Zonas, soNarrador } from "../balao";
import PAL from "./words.json";
import { FIM, FIM_VOZ } from "./tempos";
import { SHOTS_C } from "./c-sala";

type Palavra = { w: string; s: number; e: number; quem: string };
const PALAVRAS = soNarrador((PAL as Palavra[]).filter((p) => p.s < FIM_VOZ)); // a voz e a legenda param em FIM_VOZ; a imagem segue até FIM
// zonasEm: quadros que saem com as zonas desenhadas (assim uma chamada só faz os quadros limpos e os de zonas)
const SoC: React.FC<{ zonas: boolean; zonasEm?: number[] }> = ({ zonas, zonasEm }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Film shots={SHOTS_C} />
      <Caption W={PALAVRAS} />
      {zonas || zonasEm?.includes(f) ? <Zonas /> : null}
    </AbsoluteFill>
  );
};
registerRoot(() => <Composition id="NM9C" component={SoC} defaultProps={{ zonas: false, zonasEm: [] as number[] }} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1080} height={1920} />);
