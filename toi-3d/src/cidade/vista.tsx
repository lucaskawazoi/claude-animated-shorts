// VISTA: câmera parada em qualquer ponto da cidade, para conferir um lugar. `ferramentas/ver.sh "x,y,z,ax,ay,az,fov,hora[,t[,arte]]; …" nome`. As deixas tocam todas em t = 1.
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { V3, dist3 } from "../v4/num";
import { ACUSA, Olho, TelaCidade } from "./ar";
import { Cidade } from "./Cidade";
import { hora } from "./horas";
export const Vista: React.FC<{ leve?: boolean; vistas: number[][] }> = ({ leve, vistas }) => { const f = useCurrentFrame(), { width: w, height: h } = useVideoConfig(), v = vistas[f] ?? vistas[0], cam: Olho = { p: v.slice(0, 3) as V3, l: v.slice(3, 6) as V3, fov: v[6] ?? 45 }, H = v[7] ?? 7, t = v[8] ?? 2, D = dist3(cam.p, cam.l); ACUSA.v = v[10] ?? 0;
  return <TelaCidade w={w} h={h} leve={leve} q={{ arte: v[9] === 2 ? 2 : 1, cam, hora: H, t, nos: <Cidade cam={cam.p} t={t} hora={H} noite={hora(H).noite} desde={() => t - 1} />, sombra: { p: cam.l, r: Math.max(12, D * 1.2) }, foco: undefined }} />; };
