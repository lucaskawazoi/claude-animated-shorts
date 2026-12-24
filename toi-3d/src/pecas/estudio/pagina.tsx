// A página do estúdio: desenha um pedido por vez. window.foto(ids, o) devolve quantas fotos há; window.mostra(i) desenha a i-ésima.
import "../../limpa-props";
import React from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { Thumbnail } from "@remotion/player";
import { _roots } from "@react-three/fiber";
import { Saida, Tela } from "../../v4/palco";
import { carregaTexturas, pecasPendentes } from "../materia";
// @ts-ignore: o estúdio troca @alvo pelo módulo do pedido
import * as ALVO from "@alvo";
type Foto = { id: string; s: () => Saida; /** tela própria (a da cidade), no lugar da `Tela` do palco */ tela?: (w: number, h: number, leve: boolean) => React.ReactNode }; let L: Foto[] = [], n = 0; const root = createRoot(document.getElementById("r")!), W = window as any;
const Cena: React.FC<{ i: number; leve: boolean; w: number; h: number }> = ({ i, leve, w, h }) => L[i].tela ? <>{L[i].tela!(w, h, leve)}</> : <Tela s={L[i].s()} chave={W.__filme ? L[i].id.split("@")[0] : `${n}-${L[i].id}`} leve={leve} fixa={!!W.__fixa} w={w} h={h} />;
W.__umaVez ??= 1; /* foto parada: desenha uma vez, não em laço (0 = laço) */ W.__fixa ??= 1; /* a mesma tela para todas as fotos do pedido: o material não recompila (0 = tela nova) */
const quadros = () => { const st = [..._roots.values()].at(-1)?.store.getState() as any; return st ? { gl: st.gl, n: st.gl.info.render.frame as number, falta: st.internal.frames as number } : undefined; };
W.foto = async (ids: string[], o: any) => { await carregaTexturas(); L = (ALVO as any).estudio(ids, o); return L.map((x) => x.id); };
W.mostra = async (i: number, leve: boolean, w: number, h: number) => { n++; const antes = quadros(); const q = (ms: number) => new Promise((r) => setTimeout(r, ms));
  flushSync(() => root.render(<Thumbnail key={W.__fixa && (!L[i].tela || W.__filme) ? "fixa" : n} component={Cena as any} inputProps={{ i, leve, w, h } as any} compositionWidth={w} compositionHeight={h} durationInFrames={1} fps={25} frameToDisplay={0} style={{ width: w, height: h }} />));
  const ate = Date.now() + 400000; for (;;) { if (Date.now() > ate) throw new Error("Timeout 400000ms no desenho: a cena não ficou pronta (não fotografo tela vazia)"); await q(25); const c = document.querySelector("canvas"); if (c && c.clientWidth > 0 && getComputedStyle(c).display !== "none" && pecasPendentes() === 0 && !W.pintando /* a cidade avisa quando a cena já foi desenhada */ && document.fonts.status === "loaded") break; }
  let pede = Date.now() + 700; // plano parado pedido 2 vezes: nada mudou, o motor não pede desenho e a espera ia até os 400 s (achado do TP3); aqui pede 1 vez
  if (W.__umaVez) for (;;) { if (Date.now() > ate) throw new Error("Timeout 400000ms: a tela não foi desenhada"); const d = quadros(); if (d && d.falta === 0) { if (d.n > (d.gl === antes?.gl ? antes!.n : 0)) break; if (Date.now() > pede) { pede = Date.now() + 5000; ([..._roots.values()].at(-1)?.store.getState() as any)?.invalidate(); } } await q(25); }
  for (let k = 0; k < 2; k++) await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 30))); return n; };
W.raizes = _roots; // para o perfil.mjs medir quadro a quadro
W.pronto = true;
