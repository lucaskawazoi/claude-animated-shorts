// Gancho v2 (0–18,6 s) sozinho, para comparar lado a lado com o v1 (cap1.tsx). Ver gancho2.tsx.
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Caption, Film, FPS, setFrame } from "../ponzi/motor";
import { SHOTS } from "./gancho2";
import W from "./palavras.json";

setFrame(1920, 1080, "ecos/");
const PALAVRAS = (W as { text: string; start: number; end: number }[]).filter((w) => w.start < 18.6);
const Gancho2: React.FC = () => (
  <AbsoluteFill>
    <Film shots={SHOTS} />
    <Caption W={PALAVRAS} top={() => 860} />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="EcosGancho2" component={Gancho2} durationInFrames={558} fps={FPS} width={1920} height={1080} />);
