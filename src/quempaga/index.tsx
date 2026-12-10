// «Quem Paga?» em pé, formato da Torre Eiffel: a prova de 9 s (teste.tsx). O episódio de verdade registra a sua
// composição aqui ao lado, com o mesmo Film + Caption.
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Caption, Film, FPS } from "./motor";
import { FIM, PALAVRAS, SHOTS } from "./teste";

const Teste: React.FC = () => (
  <AbsoluteFill>
    <Film shots={SHOTS} />
    <Caption W={PALAVRAS} />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="QuemPagaTeste" component={Teste} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1080} height={1920} />);
