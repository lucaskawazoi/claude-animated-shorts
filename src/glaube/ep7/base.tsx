// Küster Konrad ep. 7: o que o filme inteiro (index.tsx) e as entradas de um capítulo só (so-capN.tsx) têm em comum:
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
const CHAVE = new Set(["weihnachten", "weihnachtsfeier", "zeugen", "zeuge", "jehovas", "kalender", "umkringelt", "frühjahr", "datum", "heute",
  "streit", "fest", "geburtstag", "geburtstagsfeiern", "kinder", "weihnachtsgeld", "unbedingt", "sechzehn", "landesgesetzen", "spur", "pharao",
  "herodes", "tote", "origenes", "sünder", "rom", "sonnengottes", "donnerstag", "donar", "religiös", "passah", "gedächtnis", "todestag",
  "auftrag", "ursprung", "baum", "ehren", "gedächtnismahl", "mond", "märz", "kalender"]);
const NUM: Record<string, string> = { hundertsechsundsiebzigtausend: "176.000", sechzehn: "16", "fünfundzwanzigster": "25.", "sechsundzwanzigster": "26.",
  "dreihundertvierundfünfzig": "354", "fünfundzwanzigsten": "25.", "zweitausendfünfundzwanzig": "2025", "zweihundertsiebzigtausend": "270.000",
  "zweitausendsiebenundzwanzig": "2027", zweiundzwanzigste: "22.", zwei: "2" };
const { Legenda } = fazLegenda(PALAVRAS as { text: string; start: number; end: number }[], CHAVE, NUM);

const espera = delayRender("fontes Anton + Fraktur");
Promise.all(([["Anton", "fonts/Anton-Regular.ttf"], ["Fraktur", "fonts/UnifrakturMaguntia-Book.ttf"]] as const).map(([nome, arq]) =>
  new FontFace(nome, `url(${staticFile(arq)})`).load().then((f) => { document.fonts.add(f); })))
  .then(() => continueRender(espera)).catch((e) => cancelRender(e));

// registra a composição KonradEp7 com os planos dados (os quadros são sempre os do filme inteiro)
export const registra = (shots: Shot[]) => {
  const Ep7: React.FC = () => (
    <AbsoluteFill style={{ background: "#000" }}>
      <Film shots={shots} />
      <Legenda />
    </AbsoluteFill>
  );
  registerRoot(() => <Composition id="KonradEp7" component={Ep7} durationInFrames={(NIVEIS as number[]).length} fps={FPS} width={1080} height={1920} />);
};
