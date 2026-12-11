// Küster Konrad ep. 4: o que o filme inteiro (index.tsx) e as entradas de um capítulo só (so-capN.tsx) têm em comum:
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
const CHAVE = new Set(["katholisch", "evangelisch", "orthodox", "unterschied", "lohnabrechnung", "rk", "ev", "wort", "glaubensbekenntnis", "bekenntnis",
  "paulus", "christus", "zertrennt", "streit", "abendmahl", "zweimal", "filioque", "bannbrief", "bann", "ablassbrief", "luther", "thesen", "macht",
  "fürst", "bayern", "augsburg", "erklärung", "papst", "patriarch", "patriarchen", "konzil", "schrift", "nizäa", "herr", "glaube", "taufe", "namen"]);
const NUM: Record<string, string> = { "dreißig": "30", neunzehn: "19", siebzehn: "17", tausend: "1000", "tausendvierundfünfzig": "1054",
  "fünfzehnhundertsiebzehn": "1517", "fünfundneunzig": "95", neunzehnhundertneunundneunzig: "1999", sechzig: "60", "zweitausendfünfundzwanzig": "2025" };
const { Legenda } = fazLegenda(PALAVRAS as { text: string; start: number; end: number }[], CHAVE, NUM);

const espera = delayRender("fontes Anton + Fraktur");
Promise.all(([["Anton", "fonts/Anton-Regular.ttf"], ["Fraktur", "fonts/UnifrakturMaguntia-Book.ttf"]] as const).map(([nome, arq]) =>
  new FontFace(nome, `url(${staticFile(arq)})`).load().then((f) => { document.fonts.add(f); })))
  .then(() => continueRender(espera)).catch((e) => cancelRender(e));

// registra a composição KonradEp4 com os planos dados (os quadros são sempre os do filme inteiro: 5226)
export const registra = (shots: Shot[]) => {
  const Ep4: React.FC = () => (
    <AbsoluteFill style={{ background: "#000" }}>
      <Film shots={shots} />
      <Legenda />
    </AbsoluteFill>
  );
  registerRoot(() => <Composition id="KonradEp4" component={Ep4} durationInFrames={(NIVEIS as number[]).length} fps={FPS} width={1080} height={1920} />);
};
