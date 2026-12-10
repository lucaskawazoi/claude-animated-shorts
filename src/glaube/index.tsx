// Küster Konrad no filme em camadas: amostra de 40 s (abertura do ep. 3), 1080×1920, 30 fps, 1200 quadros.
// Planos: planos1.tsx (0 → 17,45 s) e planos2.tsx (17,45 → 40 s); legenda do canal por cima. Render: bash render-glaube.sh …
import React from "react";
import { AbsoluteFill, Composition, cancelRender, continueRender, delayRender, registerRoot, staticFile } from "remotion";
import { Film, FPS, setFrame } from "../ponzi/motor";
import { Legenda } from "./legenda";
import { SHOTS1 } from "./planos1";
import { SHOTS2 } from "./planos2";

setFrame(1080, 1920, "glaube/");

// fontes carregadas ANTES do primeiro quadro (um @font-face solto deixa o 1º quadro com a fonte de reserva)
const espera = delayRender("fontes Anton + Fraktur");
Promise.all(([["Anton", "fonts/Anton-Regular.ttf"], ["Fraktur", "fonts/UnifrakturMaguntia-Book.ttf"]] as const).map(([nome, arq]) =>
  new FontFace(nome, `url(${staticFile(arq)})`).load().then((f) => { document.fonts.add(f); })))
  .then(() => continueRender(espera)).catch((e) => cancelRender(e));

export const SHOTS = [...SHOTS1, ...SHOTS2];
const Amostra: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Film shots={SHOTS} />
    <Legenda />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="KonradAmostra" component={Amostra} durationInFrames={1200} fps={FPS} width={1080} height={1920} />);
