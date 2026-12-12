// Ecos del Tiempo · episódio 3 no filme em camadas: «Garbo» (ECR3), o FILME inteiro (o Lucas disse «Sim 1» à abertura v2
// na Ilha ECR3, 12/12/2026 09h52). Onze capítulos (cap0…cap10), tempos ABSOLUTOS da voz em palavras.json (706,81 s de
// voz); aqui só se juntam. Depois da voz, a tela final (cap10, de 692,0 a 710,0 s). Cada capítulo exporta SHOTS e CARDS
// (cartões de prova real). A abertura sozinha continua em index.tsx (EdtEcr3Amostra).
//   quadros parados: bash edt-still.sh src/ecos-del-tiempo/ecr3/filme.tsx EdtEcr3Filme <pasta>/f <quadro,…> 0.4
//   render (um mp4 por capítulo): ENTRY=src/ecos-del-tiempo/ecr3/filme.tsx bash edt-render.sh ecr3 EdtEcr3Filme <ini-fim> <saida.mp4>
import "./medidas";
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { Caption, Film, FPS, setFrame } from "../../ponzi/motor";
import { Evidencias } from "../evidencias";
import type { Card } from "../evidencias";
import * as C0 from "./cap0";
import * as C1 from "./cap1";
import * as C2 from "./cap2";
import * as C3 from "./cap3";
import * as C4 from "./cap4";
import * as C5 from "./cap5";
import * as C6 from "./cap6";
import * as C7 from "./cap7";
import * as C8 from "./cap8";
import * as C9 from "./cap9";
import * as C10 from "./cap10";
import W from "./palavras.json";

setFrame(1920, 1080, "edt/ecr3/");
type Word = { text: string; start: number; end: number };
export const FIM_VOZ = (W as Word[])[W.length - 1].end; // 706,81
export const TOTAL = 710; // s: voz + tela final
// No filme o capítulo 0 acaba em 41,05 (na amostra o plano da porta segurava até 42,30); o capítulo 1 abre no mesmo plano.
const FIM_C0 = 41.05;
const SHOTS0 = (C0.SHOTS as any[]).map((s) => (s.b > FIM_C0 ? { ...s, b: FIM_C0 } : s));
const CARDS0: Card[] = [{ src: "pujol-1941", a: 16.6, b: 19.1, w: 300, titulo: "FOTO REAL · 1941", sub: "Juan Pujol García", rot: 3 }]; // o mesmo de index.tsx
const CAPS = [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10] as { SHOTS: any[]; CARDS?: Card[] }[];
const SHOTS = [...SHOTS0, ...CAPS.flatMap((c) => c.SHOTS)].sort((a, b) => a.a - b.a);
const CARDS = [...CARDS0, ...CAPS.flatMap((c) => c.CARDS ?? [])];
const Filme: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Film shots={SHOTS} />
      <Evidencias cards={CARDS} />
      {/* a legenda segura a palavra 0,5 s depois do fim; a última («aquí») não invade a tela final */}
      {f / FPS < FIM_VOZ + 0.05 && <Caption W={W as Word[]} top={() => 860} />}
    </AbsoluteFill>
  );
};
registerRoot(() => (
  <Composition id="EdtEcr3Filme" component={Filme} durationInFrames={Math.round(TOTAL * FPS)} fps={FPS} width={1920} height={1080} />
));
