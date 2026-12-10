// «Nesse mundo» 9 · Elogiou, levou — a amostra inteira (composição NM9Amostra, 1080×1920, 40,4 s, sem som: o som entra no mux).
// Blocos: a-porta.tsx (SHOTS_A), b-fachada.tsx (SHOTS_B), c-sala.tsx (SHOTS_C). PROPS='{"zonas":true}' desenha as zonas.
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Caption, Film, FPS } from "../motor";
import { Zonas, soNarrador } from "../balao";
import PAL from "./words.json";
import { FIM, FIM_VOZ } from "./tempos";
import { SHOTS_A } from "./a-porta";
import { SHOTS_B } from "./b-fachada";
import { SHOTS_C } from "./c-sala";

type Palavra = { w: string; s: number; e: number; quem: string };
export const PALAVRAS = soNarrador((PAL as Palavra[]).filter((p) => p.s < FIM_VOZ)); // personagem fala em balão; legenda só do narrador
const Amostra: React.FC<{ zonas: boolean }> = ({ zonas }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Film shots={[...SHOTS_A, ...SHOTS_B, ...SHOTS_C]} />
    <Caption W={PALAVRAS} />
    {zonas ? <Zonas /> : null}
  </AbsoluteFill>
);
registerRoot(() => <Composition id="NM9Amostra" component={Amostra} defaultProps={{ zonas: false }} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1080} height={1920} />);
