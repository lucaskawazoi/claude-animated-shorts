// Contador de dias do ep. 4 («What If You Were Born With Infinite IQ?»): o número amarelo (Anton) no canto de cima à
// esquerda que diz em que dia da vida de «você» estamos. Só aparece em volta de um mergulho de idade: entra seco em `a`,
// gira de `de` até `ate` entre t0 e t1 (o tempo do mergulho), fica até `b` e sai. É a mesma letra do número no canto do olho.
import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS } from "../../ponzi/motor";
import { AMARELO, clamp, outC } from "../kit";

// semEntrada / semSaida: o contador continua de um trecho para o seguinte (costura do filme inteiro, e4c/index.tsx), sem
// o pulo de entrada nem o apagar de saída que piscariam 2–3 quadros na emenda.
export type Dia = { a: number; b: number; de: number; ate: number; t0: number; t1: number; depois?: string; semEntrada?: boolean; semSaida?: boolean };

export const Dias: React.FC<{ dias: Dia[] }> = ({ dias }) => {
  const t = useCurrentFrame() / FPS;
  const d = dias.find((x) => t >= x.a && t < x.b);
  if (!d) return null;
  const p = outC((t - d.t0) / (d.t1 - d.t0)), n = Math.round(d.de + (d.ate - d.de) * p);
  const ent = d.semEntrada ? 1 : outC((t - d.a) / 0.08), girando = t >= d.t0 && t < d.t1;
  return (
    <div style={{ position: "absolute", left: 70, top: 54, fontFamily: "Anton", fontSize: 76, lineHeight: 1, color: AMARELO, letterSpacing: 2,
      WebkitTextStroke: "9px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 #000", whiteSpace: "nowrap",
      transform: `scale(${0.85 + 0.15 * ent})`, transformOrigin: "0 0", opacity: (d.semEntrada ? 1 : clamp((t - d.a) / 0.04)) * (d.semSaida ? 1 : clamp((d.b - t) / 0.08)),
      filter: girando ? "blur(1.2px)" : undefined }}>
      DAY {n.toLocaleString("en-US")}{t >= d.t1 ? d.depois ?? "" : ""}
    </div>
  );
};
