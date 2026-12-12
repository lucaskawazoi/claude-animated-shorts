// Amostra adulta do «The Economics Of», versão B («Mesa e documentos», 11/12/2026): composição EconomicsAdultoB =
// os planos de ./adulto-b + o aviso «Fictional characters · real numbers» (o tempo todo) + a legenda em frases.
// 1920×1080, 30 qps, duração = fim da última palavra + 0,8 s. Sem áudio (a mistura junta a voz e som/adulto-b.json).
// Quadro parado (motor): flock /tmp/economics-still.lock env TMPDIR=… NA_VM=1 PROPS='{}' ENTRY=src/economics/index-adulto-b.tsx
//   COMP=EconomicsAdultoB CONC=2 node scripts/render.mjs still <pasta>/f <quadro,…> 0.5
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { FPS, setFrame } from "./motor";
import { SHOTS, WS, FIM, FRASES, ETIQUETAS, OCULTAS } from "./adulto-b";
import { Aviso, EtiquetaTela, FONTES, Film, Legenda } from "./pecas-adulto-b";

setFrame(1920, 1080, "economics/adulto-b/");

const AdultoB: React.FC = () => (
  <AbsoluteFill>
    <style>{FONTES}</style>
    <Film shots={SHOTS} fundo="#0d0c0b" />
    <Aviso />
    {ETIQUETAS.map((e) => <EtiquetaTela key={e.nome} {...e} />)}
    <Legenda W={WS} frases={FRASES} ocultas={OCULTAS} />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="EconomicsAdultoB" component={AdultoB} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1920} height={1080} />);
