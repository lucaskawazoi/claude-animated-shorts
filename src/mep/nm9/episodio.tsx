// «Nesse mundo» 9 · Elogiou, levou — o episódio inteiro (composição NM9Episodio, 1080×1920, FIM_EP = 88,0 s, sem som: o
// som entra no mux, videos/nesse-mundo/ep9-elogiou-levou/mix_episodio.py). O último quadro é o quadro 0 (loop).
// Blocos: a-porta (A) · b-fachada (B) · c-sala (C) · d-sala (D) · e-casa (E) · f-kombi (F).
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Caption, Film, FPS } from "../motor";
import { Zonas, soNarrador } from "../balao";
import PAL from "./words.json";
import { FIM_EP } from "./tempos";
import { SHOTS_A } from "./a-porta";
import { SHOTS_B } from "./b-fachada";
import { SHOTS_C } from "./c-sala";
import { SHOTS_D } from "./d-sala";
import { SHOTS_E } from "./e-casa";
import { SHOTS_F } from "./f-kombi";

type Palavra = { w: string; s: number; e: number; quem: string };
const PALAVRAS = soNarrador(PAL as Palavra[]); // personagem fala em balão; legenda só do narrador
const Episodio: React.FC<{ zonas: boolean }> = ({ zonas }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Film shots={[...SHOTS_A, ...SHOTS_B, ...SHOTS_C, ...SHOTS_D, ...SHOTS_E, ...SHOTS_F]} />
    <Caption W={PALAVRAS} />
    {zonas ? <Zonas /> : null}
  </AbsoluteFill>
);
registerRoot(() => <Composition id="NM9Episodio" component={Episodio} defaultProps={{ zonas: false }} durationInFrames={Math.round(FIM_EP * FPS)} fps={FPS} width={1080} height={1920} />);
