// Peças comuns dos capítulos 3 e 4 do «Pix no CPF» (as mesmas contas do pix2.tsx, que tem as suas cópias).
import React from "react";
import { camAt, FRAME } from "./motor";
import type { Key, Layer, Mv } from "./motor";
import { F, outC, clamp } from "./kit";
import { H, useNow, lin, pxc, SIGN } from "./camadas";
import type { V2, Cena } from "./camadas";

export const BALOO: React.CSSProperties = { fontFamily: "Baloo", fontWeight: 800 };
export const pw = (c: Cena, px: number, d: number) => (px * pxc(c) * d) / F; // px da pintura → mundo, na profundidade d
// câmera [cx, cy] para o ponto p (profundidade d) cair na fração (fx, fy) do quadro com a câmera em z
export const mira = (p: V2, d: number, z: number, fx = 0.5, fy = 0.5): V2 =>
  [p[0] - ((fx - 0.5) * 2 * FRAME.W2 * (d - z)) / F, p[1] - ((fy - 0.5) * 2 * FRAME.H2 * (d - z)) / F];
// ponto de mundo, na profundidade d, que a câmera [cx, cy, z] vê na fração (fx, fy) do quadro
export const ponto = (c: [number, number, number], d: number, fx: number, fy: number): V2 =>
  [c[0] + ((fx - 0.5) * 2 * FRAME.W2 * (d - c[2])) / F, c[1] + ((fy - 0.5) * 2 * FRAME.H2 * (d - c[2])) / F];
export const soma = (a: V2, b: V2): V2 => [a[0] + b[0], a[1] + b[1]];
// deslocamento em mundo (dx, dy) → unidades da camada na profundidade d
export const mvW = (d: number, f: (tt: number) => Mv) => (tt: number): Mv => { const m = f(tt); return { ...m, dx: ((m.dx ?? 0) * F) / d, dy: ((m.dy ?? 0) * F) / d }; };
// HTML desenhado em px de projeto (dw × dh) e escalado para a camada
export const Doc: React.FC<{ w: number; h: number; dw: number; dh: number; children?: React.ReactNode }> = ({ w, h, dw, dh, children }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: dw, height: dh, transform: `scale(${w / dw}, ${h / dh})`, transformOrigin: "0 0" }}>{children}</div>
  </div>
);
// camada HTML com centro p e tamanho de mundo ww × hw na profundidade d
export const Hw = (el: React.ReactNode, p: V2, d: number, ww: number, hw: number, dw: number, dh: number, extra: Partial<Layer> = {}): Layer =>
  H((w, h) => <Doc w={w} h={h} dw={dw} dh={dh}>{el}</Doc>, p[0], p[1], d, ww, hw, extra);
// a mesma, em tamanho real (1 px de projeto = 1 px de tela) com a câmera em zRef
export const Hz = (el: React.ReactNode, p: V2, d: number, dw: number, dh: number, zRef: number, extra: Partial<Layer> = {}): Layer =>
  Hw(el, p, d, (dw * (d - zRef)) / F, (dh * (d - zRef)) / F, dw, dh, extra);
// papel nítido até t; depois, a cópia desfocada (mergulho)
export const duas = (L: Layer, t: number): Layer[] => [{ ...L, to: t }, { ...L, from: t, sharp: false }];

// placa pendurada por duas correntes (cai de cima, balança, e pode subir de volta em `sai`); linhas: 1ª grande, 2ª menor
export const Placa: React.FC<{ txt: string; t0: number; sai?: number; sub?: string; fs?: number }> = ({ txt, t0, sai, sub, fs = 82 }) => {
  const NOW = useNow(), a = Math.max(0, NOW - t0);
  const desce = (1 - outC(lin(NOW, t0, t0 + 0.3))) * -420 - (sai ? Math.pow(lin(NOW, sai, sai + 0.3), 2) * 1800 : 0);
  const rot = 11 * Math.exp(-2.6 * a) * Math.sin(8.5 * a);
  return (
    <div style={{ width: 420, height: 300, position: "relative", transform: `translateY(${desce}px) rotate(${rot}deg)`, transformOrigin: "50% 0" }}>
      <svg width={420} height={300} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <line x1={120} y1={-400} x2={140} y2={128} stroke="#9a7a3a" strokeWidth={7} strokeDasharray="12 6" />
        <line x1={300} y1={-400} x2={280} y2={128} stroke="#9a7a3a" strokeWidth={7} strokeDasharray="12 6" />
      </svg>
      <div style={{ position: "absolute", left: -200, right: -200, top: 120, display: "flex", justifyContent: "center" }}>
        <div style={{ ...SIGN, ...BALOO, textAlign: "center", whiteSpace: "nowrap" }}>
          {sub ? <div style={{ fontSize: fs * 0.5, lineHeight: 1.15, paddingTop: 8 }}>{sub}</div> : null}
          <div style={{ fontSize: fs, lineHeight: 1.2 }}>{txt}</div>
        </div>
      </div>
    </div>
  );
};

// foco com borrão leve que cresce no meio do mergulho e some no corte (ver pix2.tsx)
export const borrao = (keys: Key[], d: number, t0: number, t1: number, b: number) => (tt: number) => {
  const z = camAt(keys, tt)[3], dist = Math.max(0.3, d - z), u = lin(tt, t0, t1), bb = (b * Math.sin(Math.PI * u) * dist) / d;
  return z + 1 / Math.max(0.02, 1 / dist - bb / 60);
};
export { clamp, outC, lin, useNow };
