// ECS10: a menina de tinta. Cada pose é uma sequência de desenhos feita por videos/ecos-camadas/ferramentas/tinta.py; aqui só se
// escolhe o desenho do momento. Estados: t1 contorno · t2 tinta inteira · t3 quase gente (cada um ferve em 3 desenhos) ·
// nace (a tinta corre pelas linhas) · borra (nace ao contrário) · cae (escorre; só jul-manos) · nada.
import "./medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME } from "../vertical/motor";
import type { Layer } from "./motor";
import { useNow } from "../vertical/camadas";
import type { Cena } from "../vertical/camadas";
import { L } from "./pecas";
import TIN from "./tinta.json";

type Reg = { w: number; h: number; pe: number; topo: number; cx: number; nace?: number; cae?: number };
export const T = TIN as Record<string, Reg>;
export type Passo = [number, "t1" | "t2" | "t3" | "nace" | "borra" | "cae" | "nada", number?]; // desde t, estado, duração
const kk = (n: number) => String(n).padStart(2, "0");
export const desenho = (nome: string, ps: Passo[]) => (t: number): string => {
  let p: Passo | undefined;
  for (const x of ps) if (t >= x[0] - 1e-6) p = x;
  if (!p || p[1] === "nada") return "";
  const [t0, e, dur = 1] = p, u = Math.min(0.9999, Math.max(0, (t - t0) / dur)), r = T[nome];
  if (e === "nace") return `tinta/${nome}-nace-${kk(Math.floor(u * r.nace!))}.png`;
  if (e === "borra") return t >= t0 + dur ? "" : `tinta/${nome}-nace-${kk(r.nace! - 1 - Math.floor(u * r.nace!))}.png`;
  if (e === "cae") return `tinta/${nome}-cae-${kk(Math.floor(u * r.cae!))}.png`;
  return `tinta/${nome}-${e}-${Math.floor(t * 7.5) % 3}.png`;
};
// pé em (px, py) da pintura, ph = altura da figura em px da pintura; a imagem tem margem em volta (a poça cabe embaixo)
export const caixa = (nome: string, [px, py]: [number, number], ph: number, flip?: boolean) => {
  const r = T[nome], h = ph / (r.pe - r.topo), w = (h * r.w) / r.h;
  return { h, w, px: px + (0.5 - r.cx) * w * (flip ? -1 : 1), py: py + (1 - r.pe) * h };
};
export const Jul = (c: Cena, nome: string, pe: [number, number], ph: number, d: number, ps: Passo[], extra: Partial<Layer> = {}): Layer => {
  const { flip, ...resto } = extra, b = caixa(nome, pe, ph, flip);
  return L(c, { src: `tinta/${nome}`, px: b.px, py: b.py, ph: b.h, d, base: true, flip }, { life: 0.5, seq: desenho(nome, ps), ...resto });
};
// a mesma, dentro de um portal
export const JulImg: React.FC<{ nome: string; pe: [number, number]; ph: number; ps: Passo[]; flip?: boolean }> = ({ nome, pe, ph, ps, flip }) => {
  const s = desenho(nome, ps)(useNow()), b = caixa(nome, pe, ph, flip);
  return s ? <Img src={staticFile(FRAME.dir + s)} maxRetries={10} style={{ position: "absolute", left: b.px - b.w / 2, top: b.py - b.h, width: b.w, height: b.h, transform: flip ? "scaleX(-1)" : undefined }} /> : null;
};
// ponto (fx, fy) da imagem da pose → px da pintura
export const ptJ = (nome: string, pe: [number, number], ph: number, fx: number, fy: number, flip?: boolean): [number, number] => {
  const b = caixa(nome, pe, ph, flip);
  return [b.px + (flip ? 0.5 - fx : fx - 0.5) * b.w, b.py - b.h + fy * b.h];
};
