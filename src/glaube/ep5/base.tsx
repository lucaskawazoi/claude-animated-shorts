// Küster Konrad ep. 5: o que o filme inteiro (index.tsx) e as entradas de um capítulo só (so-capN.tsx) têm em comum:
// quadro 1080×1920, boca pela voz do episódio, legenda do canal e fontes prontas antes do 1º quadro.
import React from "react";
import { AbsoluteFill, Composition, cancelRender, continueRender, delayRender, registerRoot, staticFile } from "remotion";
import { Film, FPS, setFrame } from "../../ponzi/motor";
import type { Shot } from "../../ponzi/motor";
import { setNiveis } from "../boneco";
import { fazLegenda } from "../legenda";
import NIVEIS from "./niveis.json";
import PALAVRAS from "./palavras.json";

setFrame(1080, 1920, "glaube/");
setNiveis(NIVEIS as number[]);
const CHAVE = new Set(["adventskranz", "kranz", "kerzen", "kerze", "vier", "vierundzwanzig", "zwanzig", "advent", "bibel", "licht", "finstern", "finsternis",
  "streit", "heidnischer", "brauch", "glaube", "zähler", "versprechen", "wagenrad", "wichern", "hamburg", "rauhe", "haus", "betsaal", "weihnachten", "heiligabend",
  "tannengrün", "stube", "sonntage", "köln", "eisenbahn", "theologe", "rom", "gregor", "mailand", "sechs", "adam", "warten", "bundestag", "plenarsaal", "tisch"]);
const NUM: Record<string, string> = { vierundzwanzig: "24", zwanzig: "20", "achtzehnhundertneununddreißig": "1839", "neunzehnhundertfünfundzwanzig": "1925",
  sechshundert: "600", vierzehnhundert: "1400", tausend: "1000" };
const { Legenda } = fazLegenda(PALAVRAS as { text: string; start: number; end: number }[], CHAVE, NUM);

const espera = delayRender("fontes Anton + Fraktur");
Promise.all(([["Anton", "fonts/Anton-Regular.ttf"], ["Fraktur", "fonts/UnifrakturMaguntia-Book.ttf"]] as const).map(([nome, arq]) =>
  new FontFace(nome, `url(${staticFile(arq)})`).load().then((f) => { document.fonts.add(f); })))
  .then(() => continueRender(espera)).catch((e) => cancelRender(e));

// registra a composição KonradEp5 com os planos dados (os quadros são sempre os do filme inteiro: 5226)
export const registra = (shots: Shot[]) => {
  const Ep5: React.FC = () => (
    <AbsoluteFill style={{ background: "#000" }}>
      <Film shots={shots} />
      <Legenda />
    </AbsoluteFill>
  );
  registerRoot(() => <Composition id="KonradEp5" component={Ep5} durationInFrames={(NIVEIS as number[]).length} fps={FPS} width={1080} height={1920} />);
};
