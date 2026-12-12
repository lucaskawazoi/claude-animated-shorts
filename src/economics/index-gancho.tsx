// Composição EconomicsGancho: a amostra «gancho» do «The Economics Of» (12/12/2026), 1920×1080, 30 qps, 1920 quadros
// (64,0 s). Os planos estão em ./gancho; as peças em ./pecas-gancho. PROPS='{"caixas":true}' desenha as caixas dos
// números (vermelho, margem de 60 px tracejada), das palavras de apoio (laranja), da gente (azul) e dos objetos (verde)
// — só para conferir quadros parados.
// Quadro parado: ~/.local/share/my-hub/economics-camadas/gancho/still-gancho.sh <quadros> [escala] [pasta] [props]
import React from "react";
import { Composition, registerRoot } from "remotion";
import { FPS, setFrame } from "./motor";
import { DUR, Gancho } from "./gancho";
import { carregaFonte } from "./pecas-gancho";

setFrame(1920, 1080, "economics/");
carregaFonte();

registerRoot(() => (
  <Composition id="EconomicsGancho" component={Gancho} durationInFrames={DUR} fps={FPS} width={1920} height={1080} defaultProps={{ caixas: false }} />
));
