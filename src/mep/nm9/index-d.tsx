// «Nesse mundo» 9 · planos C + D (a sala inteira, 17,40 → T_DE = 68,0), para os quadros parados do montador D. Composição
// NM9D, 1080×1920, duração FIM_EP (antes de T_BC fica preto; depois de T_DE também). O C entra para a emenda C → D (quadros
// 1235 | 1236). PROPS='{"zonas":true}' desenha as zonas do aplicativo; zonasEm = só nesses quadros.
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { Caption, Film, FPS } from "../motor";
import { Zonas, soNarrador } from "../balao";
import PAL from "./words.json";
import { FIM_EP, T_DE } from "./tempos";
import { SHOTS_C } from "./c-sala";
import { SHOTS_D } from "./d-sala";

type Palavra = { w: string; s: number; e: number; quem: string };
const PALAVRAS = soNarrador((PAL as Palavra[]).filter((p) => p.s < T_DE)); // personagem fala em balão; legenda só do narrador
const CD: React.FC<{ zonas: boolean; zonasEm?: number[] }> = ({ zonas, zonasEm }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Film shots={[...SHOTS_C, ...SHOTS_D]} />
      <Caption W={PALAVRAS} />
      {zonas || zonasEm?.includes(f) ? <Zonas /> : null}
    </AbsoluteFill>
  );
};
registerRoot(() => <Composition id="NM9D" component={CD} defaultProps={{ zonas: false, zonasEm: [] as number[] }} durationInFrames={Math.round(FIM_EP * FPS)} fps={FPS} width={1080} height={1920} />);
