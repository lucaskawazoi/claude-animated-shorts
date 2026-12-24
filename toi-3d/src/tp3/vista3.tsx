// Vista parada da cidade suspensa (TP3vista): `vistas` = [x,y,z, ax,ay,az, fov, hora, t, 1 = com a cidade sentada (quanto a sola aparece)]. Só para conferir lugar; não entra no filme.
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { TelaCidade } from "../cidade/ar";
import { hora } from "../cidade/horas";
import { V3, dist3 } from "../v4/num";
import { Suspensa } from "./suspensa";
import { Cidade14 } from "./cena14";
export const Vista3: React.FC<{ vistas: number[][]; leve?: boolean }> = ({ vistas, leve }) => { const f = useCurrentFrame(), { width: w, height: h } = useVideoConfig(), v = vistas[f] ?? vistas[0], p = v.slice(0, 3) as V3, l = v.slice(3, 6) as V3, H = v[7] ?? 7.3, t = v[8] ?? 2, D = dist3(p, l);
  return <TelaCidade leve={leve} w={w} h={h} q={{ cam: { p, l, fov: v[6] ?? 45 }, hora: H, t, nos: <><Suspensa cam={p} t={t} hora={H} noite={hora(H).noite} mato={{ em: [p[0] + (l[0] - p[0]) * Math.min(1, 9 / D), p[2] + (l[2] - p[2]) * Math.min(1, 9 / D)] }} />{v[9] ? <Cidade14 t={t} cam={p} ergue={v[9]} /> : null}</>, sombra: { p: l, r: Math.max(12, D * 1.2) } }} />; };
