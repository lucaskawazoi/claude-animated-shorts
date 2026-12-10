// «Nesse mundo» 9 · só os planos A + B (0 → 16,75), para os quadros do montador A+B (composição NM9AB, 1080×1920).
// Mesma forma do index.tsx da amostra inteira. PROPS='{"zonas":true}' desenha as zonas do aplicativo.
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Caption, Film, FPS } from "../motor";
import { Zonas, soNarrador } from "../balao";
import PAL from "./words.json";
import { T_BC } from "./tempos";
import { SHOTS_A } from "./a-porta";
import { SHOTS_B } from "./b-fachada";

type Palavra = { w: string; s: number; e: number; quem: string };
export const PALAVRAS = soNarrador((PAL as Palavra[]).filter((p) => p.s < T_BC)); // personagem fala em balão; legenda só do narrador
const AB: React.FC<{ zonas: boolean }> = ({ zonas }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Film shots={[...SHOTS_A, ...SHOTS_B]} />
    <Caption W={PALAVRAS} />
    {zonas ? <Zonas /> : null}
  </AbsoluteFill>
);
registerRoot(() => <Composition id="NM9AB" component={AB} defaultProps={{ zonas: false }} durationInFrames={Math.round(T_BC * FPS)} fps={FPS} width={1080} height={1920} />);
