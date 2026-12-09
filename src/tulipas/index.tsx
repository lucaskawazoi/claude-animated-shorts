// Longo «tulipas» (The Economics Of) no visual do Short dos selos, 16:9. Capítulos em capN.tsx; tempos de palavras.json.
import React from "react";
import { AbsoluteFill, Composition, registerRoot, staticFile } from "remotion";
import { Caption, Film, FPS, setFrame } from "../ponzi/motor";
import { SHOTS } from "./planos";
import W from "./palavras.json";

setFrame(1920, 1080, "tulipas/");
const words = W as { text: string; start: number; end: number }[];
export const TOTAL = Math.ceil((words[words.length - 1].end + 1.2) * FPS);
const Tulipas: React.FC = () => (
  <AbsoluteFill>
    {/* a fonte fica carregada o filme todo (antes só vinha com a legenda e as peças caíam em serifa nas pausas) */}
    <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>
    <Film shots={SHOTS} />
    <Caption W={words} top={() => 845} size={96} />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="Tulipas" component={Tulipas} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />);
