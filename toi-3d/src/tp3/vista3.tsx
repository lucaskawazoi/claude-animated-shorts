// Vista parada da cidade suspensa (TP3vista): `vistas` = [x,y,z, ax,ay,az, fov, hora, t]. Só para conferir lugar; não entra no filme.
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { TelaCidade } from "../cidade/ar";
import { hora } from "../cidade/horas";
import { V3, dist3 } from "../v4/num";
import { Prado } from "./prado";
import { Suspensa } from "./suspensa";
export const Vista3: React.FC<{ vistas: number[][] }> = ({ vistas }) => { const f = useCurrentFrame(), { width: w, height: h } = useVideoConfig(), v = vistas[f] ?? vistas[0], p = v.slice(0, 3) as V3, l = v.slice(3, 6) as V3, H = v[7] ?? 7.3, t = v[8] ?? 2, D = dist3(p, l), perto = p[1] < 14;
  return <TelaCidade w={w} h={h} q={{ cam: { p, l, fov: v[6] ?? 45 }, hora: H, t, nos: <><Suspensa cam={p} t={t} hora={H} noite={hora(H).noite} />{perto ? <Prado key={f} t={t} c={{ x: [l[0] - 9, l[0] + 9], z: [l[2] - 9, l[2] + 9], flores: 2600, capim: 5200, alt: [0.35, 0.9], altCapim: [0.2, 0.5], y: 0.1, seed: 5 }} /> : null}</>, sombra: { p: l, r: Math.max(12, D * 1.2) } }} />; };
