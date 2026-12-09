// Short dos selos (Ponzi), amostra do estudo do Ricks Clips. Não vai ao ar.
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Caption, Film, FPS } from "./motor";
import { SHOTS } from "./planos";
import W from "./palavras.json";

export const TOTAL = Math.round(64.95 * FPS);
const Ponzi: React.FC = () => (
  <AbsoluteFill>
    <Film shots={SHOTS} />
    <Caption W={W as { text: string; start: number; end: number }[]} top={(t) => (t > 60.3 && t < 64.6 ? 1665 : 1235)} />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="Ponzi" component={Ponzi} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />);
