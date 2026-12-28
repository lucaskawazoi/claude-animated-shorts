// Foto da cidade congelada: ALVO=src/pecas/gelo/estudio.tsx ver.sh "rua:media:7:1,torre:aberta:18.7:1,escola:aberta:7:1:20" saida.jpg
//   ponto de `cidade/pontos.ts` : câmera : hora : quanto gelou [: raio da onda, em volta do alvo da câmera]
import React from "react";
import { V3, dist3 } from "../../v4/num";
import { TelaCidade } from "../../cidade/ar";
import { Cidade } from "../../cidade/Cidade";
import { hora } from "../../cidade/horas";
import { PELE_K } from "../materia";
import { PONTOS } from "../../cidade/pontos";
import { GELO, GELO_DE, Montes, Neve, Pingentes } from ".";
const Foto: React.FC<{ id: string; w: number; h: number; leve: boolean }> = ({ id, w, h, leve }) => { const [nome, qual, H, g, r] = id.split(":"), cam = (PONTOS as any)[nome][qual] as { p: V3; l: V3; fov: number }, hh = +H, t = 7, D = dist3(cam.p, cam.l); GELO.value = +g; PELE_K.value = 0.85 * +g; GELO_DE.value.set(...cam.l, r ? +r : 1e6);
  return <TelaCidade w={w} h={h} leve={leve} q={{ arte: 2, cam, hora: hh, t, nevoa: 1 + 1.2 * +g, nuvens: 1, sat: 0.3 - 0.08 * +g, sombra: { p: cam.l, r: Math.max(12, D * 1.2) }, nos: <><Cidade cam={cam.p} t={t} hora={hh} noite={hora(hh).noite} desde={() => t - 1} />{+g ? <><Pingentes cam={cam.p} /><Montes cam={cam.p} /><Neve cam={cam.p} t={t} /></> : null}</> }} />; };
export const estudio = (ids: string[]) => ids.map((id) => ({ id: id.replace(/[:.]/g, "-"), s: () => { throw new Error("a cidade tem tela própria"); }, tela: (w: number, h: number, leve: boolean) => <Foto id={id} w={w} h={h} leve={leve} /> }));
