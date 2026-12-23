// ECS11: as três bandeiras, desenhadas por código (o número de estrelas tem de estar certo), paradas como remendo bordado
// ou ao vento num mastro. MX = a tricolor com a águia; US = 31 estrelas (1851–1858); CS = a primeira nacional confederada de
// 1861 («Stars and Bars», três faixas e sete estrelas em roda), nunca a de batalha.
import React from "react";
import { staticFile } from "remotion";
import { useNow } from "../vertical/camadas";

export type Pais = "MX" | "US" | "CS";
export const FW = 300, FH = 180;
const estrela = (cx: number, cy: number, r: number) => "M " + Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.4 : r; return `${(cx + q * Math.cos(a)).toFixed(2)} ${(cy + q * Math.sin(a)).toFixed(2)}`; }).join(" L ") + " Z";
const Dibujo: React.FC<{ p: Pais }> = ({ p }) => {
  if (p === "MX") return <><rect width={100} height={FH} fill="#1f6b43" /><rect x={100} width={100} height={FH} fill="#f3ead6" /><rect x={200} width={100} height={FH} fill="#b8323a" />
    <image href={staticFile("edt/ecs11/obj-aguila.png")} x={104} y={42} width={92} height={96} preserveAspectRatio="xMidYMid meet" /></>;
  if (p === "US") { const L = [7, 6, 6, 6, 6]; // 31 estrelas em cinco fileiras (arranjo comum de 1851)
    return <>{Array.from({ length: 13 }, (_, i) => <rect key={i} y={(i * FH) / 13} width={FW} height={FH / 13 + 0.5} fill={i % 2 ? "#f3ead6" : "#b8323a"} />)}<rect width={126} height={(FH * 7) / 13} fill="#27457f" />
      {L.flatMap((n, r) => Array.from({ length: n }, (_, k) => <path key={`${r}-${k}`} d={estrela(126 * ((k + 0.5) / n), 11 + r * 18.6, 6.4)} fill="#f3ead6" />))}</>; }
  return <>{["#b8323a", "#f3ead6", "#b8323a"].map((c, i) => <rect key={i} y={(i * FH) / 3} width={FW} height={FH / 3 + 0.5} fill={c} />)}<rect width={118} height={(FH * 2) / 3} fill="#27457f" />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={estrela(59 + 36 * Math.sin((i * 2 * Math.PI) / 7), 60 - 36 * Math.cos((i * 2 * Math.PI) / 7), 11)} fill="#f3ead6" />)}</>;
};
// remendo bordado: borda creme com pontos, textura de linha
export const Parche: React.FC<{ p: Pais; w: number }> = ({ p, w }) => (
  <svg width={w} height={(w * (FH + 24)) / (FW + 24)} viewBox={`-12 -12 ${FW + 24} ${FH + 24}`} style={{ overflow: "visible", filter: `drop-shadow(0 ${w * 0.02}px ${w * 0.018}px rgba(30,10,0,.6))` }}>
    <defs><pattern id={`hilo-${p}`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(62)"><rect width="5" height="1.7" fill="rgba(0,0,0,.17)" /><rect y="2.6" width="5" height="1.1" fill="rgba(255,255,255,.2)" /></pattern></defs>
    <rect x={-10} y={-10} width={FW + 20} height={FH + 20} rx={6} fill="#e8d6ac" /><Dibujo p={p} /><rect width={FW} height={FH} fill={`url(#hilo-${p})`} />
    <rect x={-5} y={-5} width={FW + 10} height={FH + 10} rx={4} fill="none" stroke="#8a6a3a" strokeWidth={2.4} strokeDasharray="9 6" />
  </svg>
);
// ao vento: N tiras verticais que sobem e descem numa onda que corre para fora do mastro (mastro à esquerda); caida 0→1 = sem vento
export const Bandera: React.FC<{ p: Pais; w: number; caida?: number; fase?: number; vel?: number }> = ({ p, w, caida = 0, fase = 0, vel = 1 }) => {
  const t = useNow() * vel + fase, N = 40, h = (w * FH) / FW, s = w / N, id = `b${p}${Math.round(fase * 100)}`;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible", filter: `drop-shadow(0 ${w * 0.012}px ${w * 0.014}px rgba(20,10,5,.45))` }}>
      <defs><symbol id={id} viewBox={`0 0 ${FW} ${FH}`} preserveAspectRatio="none"><Dibujo p={p} /></symbol></defs>
      {Array.from({ length: N }, (_, i) => {
        const u = i / N, am = u * (1 - caida), y = am * h * (0.1 * Math.sin(u * 7 - t * 6.5) + 0.05 * Math.sin(u * 13 - t * 9.7)) + caida * u * h * 0.85, x = i * s * (1 - 0.62 * caida) , luz = Math.cos(u * 7 - t * 6.5) * am;
        return <g key={i} transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}><svg x={0} y={0} width={s * (1 - 0.62 * caida) + 0.9} height={h} viewBox={`${i * s} 0 ${s * 1.02} ${h}`} preserveAspectRatio="none"><use href={`#${id}`} width={w} height={h} /></svg>
          <rect width={s * (1 - 0.62 * caida) + 0.9} height={h} fill={luz > 0 ? "#fff" : "#1a0d05"} opacity={Math.abs(luz) * (luz > 0 ? 0.2 : 0.34)} /></g>;
      })}
    </svg>
  );
};
