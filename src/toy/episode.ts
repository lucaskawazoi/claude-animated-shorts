// Contrato de um episódio: tudo o que muda de um vídeo para outro mora em src/ep/<slug>/ e cumpre este tipo.
import type React from "react";
import type { Shot } from "./cam";
import type { HudData } from "./hud";
import type { WorkerState } from "./story";
import type { Costume } from "./worker";

export type Env = { bg: string; fog: string; fogNear: number; fogFar: number; hemiSky: string; hemiGround: string; hemiI: number; sun: string; sunI: number };
export type Episode = {
  SHOTS: Shot[]; // planos: t0 de cada um = um corte duro (CUTS) ou passagem contínua
  DYN: number[]; // dinamismo da câmera nas 11 janelas da régua (WINS)
  WORKER: [number, WorkerState][];
  COSTUME: Costume;
  HUD: HudData;
  World: React.FC<{ t: number }>;
  ENV: Env;
  EXPOSURE: number[]; // curva de exposição por 0,25 s (scripts/exposure_fit.py); vazia = 1
  CAPY?: (t: number) => number; // altura da legenda por instante (omitido = 1325)
  CUTS?: number[]; // cortes secos próprios do episódio (o painel dá um pulo em cada um); omitido = os 7 da régua
  SFX: [string, number, number, number?][]; // efeito, instante (s), ganho (dB), 1 = não abaixa com a voz — lido pela mixagem
  FREEZE?: [number, number][]; // janelas em que o mundo congela no 1º instante e perde a cor (carimbo); o painel segue
};
