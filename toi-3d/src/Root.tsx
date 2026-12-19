import React from "react";
import { Composition } from "remotion";
import { Beats, BEATS } from "./Beats";
import { Film, FPS, DURATION } from "./Film";
import { BonecosPose, BonecosCena, BorrachaPose } from "./Bonecos";
import { Emocoes, EMO_FPS, EMO_DUR } from "./Emocoes";

// ToiBeats: um quadro por batida (quadro N = batida N), para os quadros parados de conferência.
// V5Emocoes: o herói V5 passando por 6 emoções numa mini cena de 15 s (teste de expressão em movimento).
// V5Borracha: a mesma cena com a opção A de borracha (gargalhada depois da ideia, achata/estica, braços elásticos, queixo caindo).
// ToiFilm: a abertura animada inteira, 1920×1080 a 25 quadros/s (o mesmo ritmo da referência), 515 quadros = 20,6 s.
export const Root: React.FC = () => (
  <>
    <Composition id="ToiBeats" component={Beats} durationInFrames={BEATS.length} fps={25} width={1280} height={720} />
    <Composition id="BonecosPose" component={BonecosPose} durationInFrames={5} fps={25} width={1920} height={1080} />
    <Composition id="BorrachaPose" component={BorrachaPose} durationInFrames={4} fps={25} width={1920} height={1080} />
    <Composition id="BonecosCena" component={BonecosCena} durationInFrames={5} fps={25} width={1920} height={1080} />
    <Composition id="V5Emocoes" component={Emocoes} durationInFrames={EMO_DUR} fps={EMO_FPS} width={1920} height={1080} />
    <Composition id="V5Borracha" component={Emocoes} defaultProps={{ v: "borracha" as const }} durationInFrames={EMO_DUR} fps={EMO_FPS} width={1920} height={1080} />
    <Composition id="ToiFilm" component={Film} durationInFrames={DURATION} fps={FPS} width={1920} height={1080} />
  </>
);
