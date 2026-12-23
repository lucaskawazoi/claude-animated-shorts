// Medida: quanto custa um quadro da cidade em blocos, com a câmera correndo na avenida e no alto. `node src/cidade/ferramentas/render.mjs MEDIDA …`
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { TelaCidade, Olho } from "./ar";
import { Base } from "./Cidade";
export const Medida: React.FC<{ leve?: boolean; lista?: number[] }> = ({ leve, lista }) => { const f = useCurrentFrame(), { width: w, height: h, fps } = useVideoConfig(), t = lista ? lista[f] : f / fps;
  const cam = (t: number): Olho => (t < 4 ? { p: [-226 + 34 * t, 2.4 + 0.3 * Math.sin(t * 3), -2.8], l: [-180 + 34 * t, 3.4, -2.8], fov: 58 } : { p: [-160 + 60 * (t - 4), 60, 150], l: [-20, 20, -120], fov: 45 });
  return <TelaCidade w={w} h={h} leve={leve} q={{ cam: cam(t), antes: cam(t - 0.02), hora: 6.95, t, nos: <Base cam={cam(t).p} />, sombra: t < 4 ? { p: [cam(t).p[0] + 30, 0, -2.8], r: 48 } : { p: [-20, 0, -20], r: 240 } }} />; };
