// A capa na arte de hoje: a gente da capa na avenida da cidade, à noite. Foto: ALVO=src/tp10/estudio.ts CHEIO=1 W=1920 H=1080 … capa@0.5,capaB@0.5
import React from "react";
import type { Ctx } from "../v4/palco";
import type { PlanoC, SaidaC } from "../cidade/cena";
import { AV1, NA_AV, avenida1 } from "./cena01";
import { GenteCapa } from "./capa";
/** `h` = hora da cidade (22,6 = noite do filme; 19,4 = fim de tarde roxo, mais claro) */
const capa = (lum: number, exp: number, fov: number) => (c: Ctx): SaidaC => { const cam = { p: [0, 1.34, 4.5] as [number, number, number], l: [0, 1.38, 0] as [number, number, number], fov };
  return avenida1(cam, <><GenteCapa c={c} cam={cam} /><pointLight position={[0.2, 1.9, 3.6]} color="#ffe3d0" intensity={2.6} distance={6} /><pointLight position={[0, 4.2, -3.2]} color="#8fb0ff" intensity={16} distance={8} /></>, { lum, exp, sat: 0.2, contraste: 0.08, vin: 0.05, rastro: 0 }); };
export const CAPAS2: PlanoC[] = [{ id: "capa", t0: 0, ...NA_AV, lugar: AV1, f: capa(1.4, 1.08, 39) }, { id: "capaB", t0: 6, ...NA_AV, lugar: AV1, hora: 19.3, f: capa(1.2, 1.02, 39) }];
