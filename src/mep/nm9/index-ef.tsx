// «Nesse mundo» 9 · só os blocos E e F, para os quadros parados do montador E+F. Composição NM9EF, 1080×1920, até FIM_EP
// (antes de T_DE = 68,0 fica preto). Props: zonasEm = quadros com as zonas do aplicativo; semLegenda = quadros sem a legenda
// (a prova do laço compara só a imagem); comA = o plano A também (o quadro 0 dele sai no quadro 0 desta composição).
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { Caption, Film, FPS } from "../motor";
import { Zonas, soNarrador } from "../balao";
import PAL from "./words.json";
import { FIM_EP } from "./tempos";
import { SHOTS_A } from "./a-porta";
import { SHOTS_E } from "./e-casa";
import { SHOTS_F } from "./f-kombi";

type Palavra = { w: string; s: number; e: number; quem: string };
const PALAVRAS = soNarrador(PAL as Palavra[]);
type Props = { zonasEm: number[]; semLegenda: number[]; comA: boolean };
const SoEF: React.FC<Props> = ({ zonasEm, semLegenda, comA }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Film shots={comA ? [...SHOTS_A, ...SHOTS_E, ...SHOTS_F] : [...SHOTS_E, ...SHOTS_F]} />
      {semLegenda.includes(f) ? null : <Caption W={PALAVRAS} />}
      {zonasEm.includes(f) ? <Zonas /> : null}
    </AbsoluteFill>
  );
};
registerRoot(() => <Composition id="NM9EF" component={SoEF} defaultProps={{ zonasEm: [] as number[], semLegenda: [] as number[], comA: false }}
  durationInFrames={Math.round(FIM_EP * FPS)} fps={FPS} width={1080} height={1920} />);
