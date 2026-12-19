import React from "react";
import { Composition } from "remotion";
import { Beats, BEATS } from "./Beats";

// ToiBeats: um quadro por batida (quadro N = batida N). Base para o filme da etapa B (25 fps como a referência).
export const Root: React.FC = () => (
  <Composition id="ToiBeats" component={Beats} durationInFrames={BEATS.length} fps={25} width={1280} height={720} />
);
