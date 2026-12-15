// Küster Konrad ep. 8: o que o filme inteiro (index.tsx) e as entradas de um capítulo só (so-capN.tsx) têm em comum:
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
const CHAVE = new Set(["reinkarnation", "bibel", "gutschein", "rückführung", "früheres", "gestrichen", "kirche", "kirchen", "schwester", "elia", "johannes", "streit", "einmal", "gericht", "stück", "vierte", "christen", "religion", "spur", "geburt", "schuld", "skeptiker", "konzil", "justinian", "ketzer", "origenes", "seele", "körper", "umstritten", "verloren", "matthäuskommentars", "fremd", "engel", "geist", "kraft", "tod", "auftrag", "abschrift", "belegt", "immer", "wieder"]);
const NUM: Record<string, string> = { dreihundertsechzig: "360", zweitausendvierundzwanzig: "2024", neunundzwanzig: "29", einundzwanzig: "21", "fünfhundertdreiundfünfzig": "553", zweihundert: "200", drei: "3" };
const { Legenda } = fazLegenda(PALAVRAS as { text: string; start: number; end: number }[], CHAVE, NUM);

const espera = delayRender("fontes Anton + Fraktur");
Promise.all(([["Anton", "fonts/Anton-Regular.ttf"], ["Fraktur", "fonts/UnifrakturMaguntia-Book.ttf"]] as const).map(([nome, arq]) =>
  new FontFace(nome, `url(${staticFile(arq)})`).load().then((f) => { document.fonts.add(f); })))
  .then(() => continueRender(espera)).catch((e) => cancelRender(e));

// registra a composição KonradEp8 com os planos dados (os quadros são sempre os do filme inteiro)
export const registra = (shots: Shot[]) => {
  const Ep8: React.FC = () => (
    <AbsoluteFill style={{ background: "#000" }}>
      <Film shots={shots} />
      <Legenda />
    </AbsoluteFill>
  );
  registerRoot(() => <Composition id="KonradEp8" component={Ep8} durationInFrames={(NIVEIS as number[]).length} fps={FPS} width={1080} height={1920} />);
};
