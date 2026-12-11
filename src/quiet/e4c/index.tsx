// Quiet Armor ep. 4 «What If You Were Born With Infinite IQ?», o filme inteiro (voz-v2 em ./tempos.json e ./palavras.json,
// 0 → 609,16 s com a tela final segurada). Trechos novos t1b, t4 … t11 (um montador por trecho, PLANO.md); a abertura
// 11,733 → 66,70 s NÃO é renderizada aqui: entra como os quadros 270–1918 da amostra v3 aprovada (deslocamento 82 quadros).
// Render por trecho no notebook (faixas de quadro em ferramentas/render-completo.sh); só os trechos mudados se refazem.
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Film, FPS, setFrame } from "../../ponzi/motor";
import { Fontes, Grao, Real } from "../pecas";
import { Dias, Dia } from "../e4/dia";
import * as T1b from "./t1b";
import * as T4 from "./t4";
import * as T5 from "./t5";
import * as T6 from "./t6";
import * as T7 from "./t7";
import * as T8 from "./t8";
import * as T9 from "./t9";
import * as T10 from "./t10";
import * as T11 from "./t11";

setFrame(1920, 1080, "quiet/");
const TS = [T1b, T4, T5, T6, T7, T8, T9, T10, T11];
const SHOTS = TS.flatMap((t) => t.SHOTS).sort((a, b) => a.a - b.a);
const FIM = 609.16;
// Contador de dias na emenda entre trechos: cada montador fez o seu com entrada e saída próprias, e isso piscaria 2–3
// quadros em cada emenda. O último contador vivo de um trecho e o primeiro do seguinte trocam no início do seguinte.
const DIAS = (() => {
  const out: Dia[][] = TS.map((t) => t.DIAS.map((d: Dia) => ({ ...d })));
  for (let i = 0; i + 1 < TS.length; i++) {
    const e = Math.min(...TS[i + 1].SHOTS.map((s: { a: number }) => s.a));
    const ant = out[i].find((d) => d.a < e && d.b > e - 0.02);
    const seg = out[i + 1].find((d) => d.a < e + 0.02 && d.b > e);
    if (ant && seg) Object.assign(ant, { b: e, semSaida: true }), Object.assign(seg, { a: e, semEntrada: true });
  }
  return out.flat();
})();
const QuietE4c: React.FC = () => (
  <AbsoluteFill>
    <Fontes />
    <Film shots={SHOTS} />
    <Grao />
    <Real cards={TS.flatMap((t) => t.CARTOES)} />
    <Dias dias={DIAS} />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="QuietE4c" component={QuietE4c} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1920} height={1080} />);
