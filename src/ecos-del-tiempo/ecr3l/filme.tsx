// O filme inteiro do Garbo longo realista (EdtEcr3lFilme): a abertura (caps. 0–1) e, por cima, cada capítulo na sua janela de tempo.
// Cada FilmeCapN desenha só dentro da sua janela (INICIO_CAPn ≤ t < FIM_CAPn, com o fundo opaco) e devolve null fora dela; a abertura
// segura o último plano, então nunca há buraco. Fim: 766,0 s (voz até 753,8 + tela final de 12 s no cap. 10).
import React from "react";
import { AbsoluteFill } from "remotion";
import { FPS } from "../../ponzi/motor";
import { FilmeAbertura } from "./abertura";
import { FilmeCap2 } from "./cap2";
import { FilmeCap3 } from "./cap3";
import { FilmeCap4 } from "./cap4";
import { FilmeCap5 } from "./cap5";
import { FilmeCap6 } from "./cap6";
import { FilmeCap7 } from "./cap7";
import { FilmeCap8 } from "./cap8";
import { FilmeCap9 } from "./cap9";
import { FilmeCap10 } from "./cap10";

export const FIM_FILME = 766.0;
export const QUADROS_FILME = Math.round(FIM_FILME * FPS); // 22980

export const Filme: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <FilmeAbertura />
      <FilmeCap2 />
      <FilmeCap3 />
      <FilmeCap4 />
      <FilmeCap5 />
      <FilmeCap6 />
      <FilmeCap7 />
      <FilmeCap8 />
      <FilmeCap9 />
      <FilmeCap10 />
  </AbsoluteFill>
);
