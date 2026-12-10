// Conferência do montador A+B (composição NM9Corte, 0 → 17,5 s): os planos A + B + o começo do C, para ver o corte
// 502/503 e, na mesma chamada, alguns quadros com as zonas do aplicativo: PROPS='{"zonasEm":[1,111,…]}' desenha as zonas
// só nesses quadros (os outros saem limpos). Não é a amostra (essa é index.tsx); só para quadros parados.
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { Caption, Film, FPS } from "../motor";
import { Zonas, soNarrador } from "../balao";
import PAL from "./words.json";
import { SHOTS_A } from "./a-porta";
import { SHOTS_B } from "./b-fachada";
import { SHOTS_C } from "./c-sala";

const ATE = 17.5;
type Palavra = { w: string; s: number; e: number; quem: string };
const PALAVRAS = soNarrador((PAL as Palavra[]).filter((p) => p.s < ATE));
const Corte: React.FC<{ zonasEm: number[] }> = ({ zonasEm }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Film shots={[...SHOTS_A, ...SHOTS_B, ...SHOTS_C]} />
      <Caption W={PALAVRAS} />
      {zonasEm.includes(f) ? <Zonas /> : null}
    </AbsoluteFill>
  );
};
registerRoot(() => <Composition id="NM9Corte" component={Corte} defaultProps={{ zonasEm: [] as number[] }} durationInFrames={Math.round(ATE * FPS)} fps={FPS} width={1080} height={1920} />);
