// A página do estúdio: desenha um pedido por vez. window.foto(ids, o) devolve quantas fotos há; window.mostra(i) desenha a i-ésima.
import "../../limpa-props";
import React from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { Thumbnail } from "@remotion/player";
import { Saida, Tela } from "../../v4/palco";
import { carregaTexturas, pecasPendentes } from "../materia";
// @ts-ignore: o estúdio troca @alvo pelo módulo do pedido
import * as ALVO from "@alvo";
type Foto = { id: string; s: () => Saida }; let L: Foto[] = [], n = 0; const root = createRoot(document.getElementById("r")!), W = window as any;
const Cena: React.FC<{ i: number; leve: boolean; w: number; h: number }> = ({ i, leve, w, h }) => <Tela s={L[i].s()} chave={`${n}-${L[i].id}`} leve={leve} w={w} h={h} />;
W.foto = async (ids: string[], o: any) => { await carregaTexturas(); L = (ALVO as any).estudio(ids, o); return L.map((x) => x.id); };
W.mostra = async (i: number, leve: boolean, w: number, h: number) => { n++; const q = (ms: number) => new Promise((r) => setTimeout(r, ms));
  flushSync(() => root.render(<Thumbnail key={n} component={Cena as any} inputProps={{ i, leve, w, h } as any} compositionWidth={w} compositionHeight={h} durationInFrames={1} fps={25} frameToDisplay={0} style={{ width: w, height: h }} />));
  for (let k = 0; k < 1600; k++) { await q(25); const c = document.querySelector("canvas"); if (c && c.clientWidth > 0 && getComputedStyle(c).display !== "none" && pecasPendentes() === 0 && document.fonts.status === "loaded") break; }
  for (let k = 0; k < 2; k++) await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 30))); return n; };
W.pronto = true;
