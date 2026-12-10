// Mundo em Peças em pé, formato da Torre Eiffel: a prova de 8 s (teste.tsx, composição MepTeste). O episódio registra a sua
// composição num índice igual a este, com o mesmo Film + Caption (+ Zonas para conferir).
// PROPS='{"zonas":true}' desenha por cima as zonas do aplicativo (título, botões, faixa da legenda).
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Caption, Film, FPS } from "./motor";
import { Zonas } from "./balao";
import { FIM, PALAVRAS, SHOTS } from "./teste";

const Teste: React.FC<{ zonas: boolean }> = ({ zonas }) => (
  <AbsoluteFill>
    <Film shots={SHOTS} />
    <Caption W={PALAVRAS} />
    {zonas ? <Zonas /> : null}
  </AbsoluteFill>
);
registerRoot(() => <Composition id="MepTeste" component={Teste} defaultProps={{ zonas: false }} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1080} height={1920} />);
