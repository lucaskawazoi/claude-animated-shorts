// ECS11: o fio vermelho (a fronteira) dentro das cenas ao nível do olho: mesma cor, mesma torção e mesma sombra do da cobija.
// pts(t) devolve os pontos em px da camada; a curva passa por eles (Catmull-Rom). esp = espessura em px (número, ou função de
// 0→1 ao longo do fio para dar perspectiva: grosso perto, fino longe).
import React from "react";
import { useNow } from "../vertical/camadas";
import type { V2 } from "../vertical/camadas";

const suave = (P: V2[], n = 10): V2[] => { const o: V2[] = [];
  for (let i = 0; i < P.length - 1; i++) { const [a, b, c, d] = [P[Math.max(0, i - 1)], P[i], P[i + 1], P[Math.min(P.length - 1, i + 2)]];
    for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u3)) as V2); } }
  o.push(P[P.length - 1]); return o; };
export const Hilo: React.FC<{ w: number; h: number; pts: (t: number) => V2[]; esp?: number | ((u: number) => number); chao?: boolean; de?: number; ate?: number }> = ({ w, h, pts, esp = 9, chao, de = -1e9, ate = 1e9 }) => {
  const t = useNow(); if (t < de || t > ate) return null;
  const P = suave(pts(t)), M = P.length - 1, e = typeof esp === "number" ? () => esp : esp;
  // fita de largura variável: contorno escuro, vermelho, e a torção em riscos claros
  const fita = (k: number) => { const A: string[] = [], B: string[] = [];
    for (let i = 0; i <= M; i++) { const [x0, y0] = P[Math.max(0, i - 1)], [x1, y1] = P[Math.min(M, i + 1)], L = Math.hypot(x1 - x0, y1 - y0) || 1, r = (e(i / M) * k) / 2, nx = (-(y1 - y0) / L) * r, ny = ((x1 - x0) / L) * r;
      A.push(`${(P[i][0] + nx).toFixed(1)} ${(P[i][1] + ny).toFixed(1)}`); B.unshift(`${(P[i][0] - nx).toFixed(1)} ${(P[i][1] - ny).toFixed(1)}`); }
    return "M " + [...A, ...B].join(" L ") + " Z"; };
  let s = 0; const tor: React.ReactNode[] = [];
  for (let i = 1; i <= M; i++) { const [x0, y0] = P[i - 1], [x1, y1] = P[i], r = e(i / M); s += Math.hypot(x1 - x0, y1 - y0); if (s < r * 1.7) continue; s = 0;
    const a = Math.atan2(y1 - y0, x1 - x0) + 0.75; tor.push(<line key={i} x1={x1 - Math.cos(a) * r * 0.32} y1={y1 - Math.sin(a) * r * 0.32} x2={x1 + Math.cos(a) * r * 0.32} y2={y1 + Math.sin(a) * r * 0.32} stroke="#ff8a7c" strokeWidth={Math.max(1, r * 0.17)} strokeLinecap="round" />); }
  return (
    <svg width={w} height={h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      {chao ? <path d={fita(1.5)} fill="rgba(20,8,0,.42)" transform={`translate(0 ${e(0.7) * 0.55})`} style={{ filter: "blur(3px)" }} /> : null}
      <path d={fita(1.25)} fill="#7d0d14" /><path d={fita(0.86)} fill="#d3202a" />{tor}
    </svg>
  );
};
