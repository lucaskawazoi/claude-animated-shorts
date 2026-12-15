// Short do The Economics Of (terça 15/12/2026, a despachante que recusa 12 mil): filme em camadas em pé, 1080 × 1920.
// Cada capítulo (eo1…eo4) exporta SHOTS (mundo, tempos absolutos da narração) e NUMS (números e carimbos POR CIMA do
// filme, em px de tela). Aqui só se juntam, com a legenda, o selo «EXAMPLE NUMBERS» (do 1º ao último quadro) e o clarão.
import React, { useState } from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { PALAVRAS } from "./base";
import { Caption, Film, FPS } from "../quempaga/motor";
import { Carimbo, Clarao, NumG, Selo, carregaFonte } from "./pecas";
import CAPS from "./capitulos";

const SHOTS = CAPS.flatMap((c) => c.SHOTS).sort((a, b) => a.a - b.a);
const NUMS = CAPS.flatMap((c) => c.NUMS);
const CLARAO = CAPS.flatMap((c) => c.CLARAO ?? []);
export const FIM = Math.max(1, ...SHOTS.map((s) => s.b));

const Eo: React.FC = () => {
  useState(carregaFonte);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Film shots={SHOTS} />
      {/* rótulo e número: o mesmo estilo; o NumG dá a janela de tempo (t0 → corte) e a entrada com impacto. O <Rotulo> solto
          não tem tempo: o «SHE SAID NO TO» ficava no filme inteiro (achado do montador do cap. 4, 15/12 01h30) */}
      {NUMS.map((d) => (d.tipo === "carimbo" ? <Carimbo key={d.id} d={d} /> : <NumG key={d.id} d={d} />))}
      <Clarao hits={CLARAO} />
      <Caption W={PALAVRAS} />
      <Selo />
    </AbsoluteFill>
  );
};
registerRoot(() => <Composition id="EoShortQ" component={Eo} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1080} height={1920} />);
