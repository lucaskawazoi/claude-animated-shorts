// Quiet Armor ep. 4 «What If You Were Born With Infinite IQ?», a abertura (amostra do formato, 0 → 63,97 s da voz em
// ./tempos.json e ./palavras.json). Três trechos (t1, t2, t3), cada um com os seus planos; aqui só se juntam.
//   NA_VM=1 QUIET_TMP=~/t/q bash quiet-stills.sh src/quiet/e4/index.tsx QuietE4 0,45,90 <prefixo> 0.4
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Film, FPS, setFrame } from "../../ponzi/motor";
import { Fontes, Grao, Real, Titulo } from "../pecas";
import { Dias } from "./dia";
import * as T1 from "./t1";
import * as T2 from "./t2";
import * as T3 from "./t3";
import TEMPOS from "./tempos.json";

setFrame(1920, 1080, "quiet/");
const SHOTS = [...T1.SHOTS, ...T2.SHOTS, ...T3.SHOTS].sort((a, b) => a.a - b.a);
const QuietE4: React.FC = () => (
  <AbsoluteFill>
    <Fontes />
    <Film shots={SHOTS} />
    <Grao />
    <Real cards={[...T1.CARTOES, ...T2.CARTOES, ...T3.CARTOES]} />
    <Dias dias={[...T1.DIAS, ...T2.DIAS, ...T3.DIAS]} />
    {T3.TITULO ? <Titulo {...T3.TITULO} /> : null}
  </AbsoluteFill>
);
registerRoot(() => <Composition id="QuietE4" component={QuietE4} durationInFrames={Math.round(TEMPOS.FIM * FPS)} fps={FPS} width={1920} height={1080} />);
