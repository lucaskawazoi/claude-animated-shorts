// ECL1 «Pompeya, la última semana» · o filme inteiro, blocos 1–11 + a tela final (24690 quadros = 823,0 s): composição EdtEcl1Filme1a11.
// É o EdtEcl1Filme1a8 (a mesma árvore, os mesmos carimbos) com três diferenças, todas depois do quadro 18843 (628,1 s):
//   · o bloco 8 não escurece no fim (FilmeCap8 fim=false): o abraço do e8-07 segue sob a luz cinza da junção 8→9;
//   · por cima, de 633,2 s em diante, os blocos 9–11 e a tela final (cap911.tsx);
//   · a legenda é a do filme inteiro (palavras-filme-1a11.json = palavras-filme-1a8.json + as palavras dos blocos 9–11, sem « »).
// Os quadros 0–18843 saem idênticos aos do EdtEcl1Filme1a8 (o render deles é reaproveitado; conferido em 0, 13240 e 18843).
// Voz: ~/.local/share/my-hub/ecos-camadas/ecl1-pompeya/filme-1a11/voz.mp3 (811,7 s). Efeitos: som/ecl1-filme1a11.json.
// Pedido: H/MONTADOR-cap911.md; entrega: H/MONTAGEM-cap911.md.
import React from "react";
import { FPS } from "../../ponzi/motor";
import { Filme1a8 } from "./filme1a8";
import { FIM911, FilmeCap911 } from "./cap911";
import Wf from "./palavras-filme-1a11.json";

type Word = { text: string; start: number; end: number };
export const FIM_FILME_1A11 = FIM911; // 823,0 s
export const QUADROS_FILME_1A11 = Math.round(FIM_FILME_1A11 * FPS); // 24690
export const QUADRO_NOVO_1A11 = 18844; // do 18844 (628,13 s) em diante a imagem pode diferir do EdtEcl1Filme1a8

export const Filme1a11: React.FC = () => <Filme1a8 fim8={false} W={Wf as Word[]} extra={<FilmeCap911 />} />;
