// Curtir + sininho, só desenho (o vídeo é dublado: nenhuma letra). Regra do Lucas de 16/12: curtida nunca na voz, só animação curta, uma vez por vídeo,
// logo depois de um momento forte. Aqui: a cidade inteira olha para cima, pela primeira vez, para ele. A mão é a do herói, com a manga verde.
import React from "react";
import { cl, ease, kick, mix, win } from "./num";
export const CURTIR_T0 = 471.62, CURTIR_D = 2.76;
const LINHA = "#1a1033";
export const Curtir: React.FC<{ t: number; x?: number; y?: number; s?: number }> = ({ t, x = 1430, y = 812, s = 1 }) => {
  if (t < 0 || t > CURTIR_D) return null;
  const a = 0.78, b = 1.62, e = ease("back", cl(t / 0.24)) * (1 - ease("in", cl((t - CURTIR_D + 0.22) / 0.22))), ap = (q: number) => win(t, q - 0.05, q + 0.09, 0.05), azul = t > a, tocou = t > b, B = 330;
  const hx = t < a + 0.3 ? 0 : mix(0, B, ease("io", cl((t - a - 0.3) / 0.34))), hy = mix(330, 118, ease("out", cl((t - 0.3) / 0.3))) - 44 * (ap(a) + ap(b)) + 330 * ease("in", cl((t - b - 0.42) / 0.3)), bal = tocou ? 0.34 * kick(t - b, 26, 4) : 0;
  const pilula = (px: number, ativo: boolean, cor: string, corA: string, q: number, icone: React.ReactNode) => { const k = 1 - 0.1 * ap(q) + 0.07 * kick(t - q - 0.09, 22, 9); return <g transform={`translate(${px} 0) scale(${k})`}><rect x={-142} y={-70} width={284} height={150} rx={75} fill={LINHA} opacity={0.35} /><rect x={-142} y={-80} width={284} height={150} rx={75} fill={ativo ? corA : cor} stroke={LINHA} strokeWidth={12} /><path d="M-92 -52 h150" stroke="#ffffff" strokeWidth={12} strokeLinecap="round" opacity={0.35} />{icone}</g>; };
  const brilho = (px: number, q: number) => { const u = (t - q) / 0.42; return u > 0 && u < 1 ? [...Array(8)].map((_, i) => { const w = (i / 8) * 6.283 + 0.3, r0 = 118 + 60 * u, r1 = r0 + 34 * (1 - u); return <path key={i} d={`M${px + Math.cos(w) * r0 * 1.35} ${-5 + Math.sin(w) * r0 * 0.85} L${px + Math.cos(w) * r1 * 1.35} ${-5 + Math.sin(w) * r1 * 0.85}`} stroke="#ffd93d" strokeWidth={13 * (1 - u)} strokeLinecap="round" />; }) : null; };
  return (<svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}><g transform={`translate(${x - (B / 2) * s} ${y}) scale(${s * Math.max(0, e)})`}>
    {brilho(0, a)}{brilho(B, b)}
    {pilula(0, azul, "#ffffff", "#2f8bff", a, <g transform={`translate(-52 -62) rotate(${azul ? -14 * kick(t - a, 20, 6) : 0} 50 60)`} fill={azul ? "#ffffff" : "#e6ecfb"} stroke={LINHA} strokeWidth={9} strokeLinejoin="round"><path d="M6 48 h20 v52 h-20 z" /><path d="M32 50 L48 12 q16 -4 14 16 l-4 16 h28 q14 2 11 16 l-8 30 q-3 10 -14 10 H32 z" /></g>)}
    {pilula(B, tocou, "#ff2f3d", "#cfd6e6", b, <g transform={`translate(0 -66) rotate(${(bal * 57).toFixed(2)} 0 6)`} fill={tocou ? "#ffd93d" : "#ffffff"} stroke={LINHA} strokeWidth={9} strokeLinejoin="round"><circle cx={0} cy={100} r={12} /><path d="M0 4 q-8 0 -8 9 q-28 8 -28 42 v20 l-14 18 h100 l-14 -18 v-20 q0 -34 -28 -42 q0 -9 -8 -9 z" /></g>)}
    {/* a mão dele, de baixo para cima */}<g transform={`translate(${hx + 14} ${hy}) rotate(-9)`} stroke={LINHA} strokeWidth={11} strokeLinejoin="round"><rect x={-44} y={152} width={104} height={260} rx={26} fill="#17a38f" /><rect x={-54} y={132} width={124} height={52} rx={24} fill="#0d7466" /><path d="M-18 18 a21 21 0 0 1 42 0 v52 q6 -12 20 -9 q12 3 12 15 q14 -3 18 12 q5 34 -14 60 h-88 q-14 -14 -22 -42 q-8 -28 8 -32 q14 -2 24 18 z" fill="#ffffff" /></g>
  </g></svg>);
};
