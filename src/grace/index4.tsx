// Grace longo · ep. 1 «The Two Fires» · v4 da abertura: a edição do Lumiverb na nossa arte pintada. Ver amostra4.tsx.
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { Film, FPS, setFrame } from "../ponzi/motor";
import { FIM, IMPACTOS, OFF, ROTULOS4, SHOTS4, T_TIT } from "./amostra4";
import { Fontes, Titulo } from "./pecas";
import { FonteLumi, ImpactoLumi, LegendaLumi, Rotulos, impactoFase } from "./pecas4";
import W from "./palavras.json";

setFrame(1920, 1080, "grace/");
const PALAVRAS = (W as { text: string; start: number; end: number }[]).map((w) => ({ ...w, start: w.start + OFF, end: w.end + OFF }));

const Amostra4: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const pb = impactoFase(t, IMPACTOS) === "pb";
  return (
    <AbsoluteFill style={{ background: "#050302" }}>
      <Fontes /><FonteLumi />
      <AbsoluteFill style={{ filter: pb ? "grayscale(1) contrast(1.8) brightness(1.1)" : undefined }}>
        <Film shots={SHOTS4} />
      </AbsoluteFill>
      <ImpactoLumi hits={IMPACTOS} />
      <Rotulos R={ROTULOS4} />
      <Titulo a={T_TIT} />
      <LegendaLumi W={PALAVRAS} ate={T_TIT} />
    </AbsoluteFill>
  );
};
registerRoot(() => <Composition id="GraceAmostra4" component={Amostra4} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1920} height={1080} />);
