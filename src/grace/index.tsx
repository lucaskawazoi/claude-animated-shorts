// Grace longo · ep. 1 «The Two Fires» · amostra (abertura «a espada e o galo»), 1920×1080. Ver amostra.tsx.
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Film, FPS, setFrame } from "../ponzi/motor";
import { FIM, FUMACAS, OFF, SHOTS, T_TIT } from "./amostra";
import { Fontes, FumacaTela, Legenda, Titulo } from "./pecas";
import W from "./palavras.json";

setFrame(1920, 1080, "grace/");
const PALAVRAS = (W as { text: string; start: number; end: number }[]).map((w) => ({ ...w, start: w.start + OFF, end: w.end + OFF }));

const Amostra: React.FC = () => (
  <AbsoluteFill style={{ background: "#050302" }}>
    <Fontes />
    <Film shots={SHOTS} />
    {FUMACAS.map((f, i) => <FumacaTela key={i} {...f} />)}
    <Titulo a={T_TIT} />
    <Legenda W={PALAVRAS} ate={T_TIT} />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="GraceAmostra" component={Amostra} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1920} height={1080} />);
