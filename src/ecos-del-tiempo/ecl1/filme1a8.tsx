// ECL1 «Pompeya, la última semana» · os blocos 1–8 como UM filme (19050 quadros = 635,0 s): composição EdtEcl1Filme1a8.
// Os quadros 0–13240 são os do EdtEcl1Filme1a6 (mesma árvore, mesmos trechos, mesmas junções, mesmos carimbos e a mesma legenda até
// 454,95 s; o render deles é reaproveitado). Do 13241 (441,37 s) em diante: o bloco 6 não escurece mais (FilmeCap45 fim=false); na
// junção 6→7 (455,3–456,3) a câmera sobe da lamparina da família pelo teto e sai sobre os telhados à noite (cap7.tsx: `subida`);
// depois o bloco 7 (cap7.tsx) e, por cima a partir de 552,6 s, o bloco 8 (cap8.tsx, do montador B). Voz e legenda:
// ~/.local/share/my-hub/ecos-camadas/ecl1-pompeya/filme-1a8/ (voz.mp3 633,1 s); legenda em palavras-filme-1a8.json
// (= palavras-filme-1a6.json + as palavras dos blocos 7–8, sem « »). Efeitos: som/ecl1-filme1a8.json (A junta o do B: som/ecl1-cap8.json).
// Pedido: H/MONTADOR-cap78.md; entregas: H/MONTAGEM-cap7.md (A) e H/MONTAGEM-cap8.md (B).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Caption, FPS } from "../../ponzi/motor";
import { Stamp, lin } from "../camadas";
import { outC } from "../kit";
import { ModoFilme } from "./modo-filme";
import { FilmeReal } from "./real";
import { FilmeCap1 } from "./cap1";
import { FilmeCap2 } from "./cap2";
import { FilmeCap3 } from "./cap3";
import { BordaEntra, CARIMBOS as CARIMBOS_1A4, J12, J34, MEIO, Trecho, VeuSai, entra, sai } from "./filme1a4";
import type { Junta } from "./filme1a4";
import { FilmeCap45 } from "./cap45";
import { FilmeCap7, J67, subida } from "./cap7";
import { FilmeCap8 } from "./cap8";
import Wf from "./palavras-filme-1a8.json";

type Word = { text: string; start: number; end: number };
export const FIM_FILME_1A8 = 635.0;
export const QUADROS_FILME_1A8 = Math.round(FIM_FILME_1A8 * FPS); // 19050
export const QUADRO_NOVO_1A8 = 13241; // do 13241 (441,37 s) em diante a imagem pode diferir do EdtEcl1Filme1a6
export const INICIO_CAP8 = 552.6;

// a junção 4→5, igual à do filme1a6.tsx
const J45: Junta = { z0: 292.75, z1: 294.0, s1: 5.0, i0: 293.5, i1: 294.15, cx: 580, cy: 82, cor: "255,184,104", veu: 0.95, luz: true };
const J45e: Junta = { ...J45, cx: 1315, cy: 685 };

// carimbos: os do filme1a6.tsx (mesmos tempos e tamanhos) + os do bloco 7
const CARIMBOS: { txt: string; de: number; ate: number; fs: number }[] = [
  ...CARIMBOS_1A4.filter((c) => c.de < 276).map((c) => ({ ...c, fs: 34 })),
  { txt: "AÑO 79", de: 288.03, ate: 292.7, fs: 48 },
  { txt: "LOS ÚLTIMOS DÍAS", de: 294.35, ate: 299.3, fs: 48 },
  { txt: "MISENO · AÑO 79", de: 305.4, ate: 307.4, fs: 48 },
  { txt: "2018", de: 363.24, ate: 368.0, fs: 48 },
  { txt: "LA ÚLTIMA TARDE", de: 384.95, ate: 389.9, fs: 48 },
  { txt: "LA NOCHE", de: 456.75, ate: 461.2, fs: 48 },          // bloco 7: os telhados sob a pedra, «…toda la tarde y toda la noche»
  { txt: "MISENO", de: 511.45, ate: 515.6, fs: 48 },            // «Esa misma noche, en Miseno, la tierra tembló…»
  { txt: "ESTABIA", de: 528.3, ate: 532.6, fs: 48 },            // «En Estabia, el patio se llenaba de ceniza y piedra»
];
const Carimbo: React.FC<{ t: number }> = ({ t }) => {
  const c = CARIMBOS.find((x) => t >= x.de && t < x.ate + 0.4);
  if (!c) return null;
  const fs = c.fs, p = outC((t - c.de) / 0.12), w = c.txt.length * fs * 0.56 + fs * 1.2, o = p * (1 - lin(t, c.ate, c.ate + 0.4));
  return (
    <div style={{ position: "absolute", right: 56, top: 46, opacity: o }}>
      <div style={{ background: "#efe5cf", padding: `${fs * 0.25}px ${fs * 0.35}px`, transform: `rotate(-2deg) scale(${0.9 + 0.1 * p})`,
        boxShadow: "0 8px 20px rgba(0,0,0,.55)", isolation: "isolate" }}>
        <Stamp txt={c.txt} from={c.de} rot={0} w={w} h={fs / 0.55} />
      </div>
    </div>
  );
};

// props só para o EdtEcl1Filme1a11 (filme1a11.tsx): fim8=false (o bloco 8 não escurece), W = legenda do filme inteiro, extra = blocos 9–11.
// Sem props (EdtEcl1Filme1a8) fica exatamente como era.
export const Filme1a8: React.FC<{ fim8?: boolean; W?: Word[]; extra?: React.ReactNode }> = ({ fim8 = true, W, extra }) => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {/* blocos 1–3: exatamente como no filme1a6.tsx */}
      <AbsoluteFill style={sai(t, J12)}>
        <Trecho a={0} b={76.45} off={0} hi={2266 / FPS}><ModoFilme.Provider value={MEIO}><FilmeReal /></ModoFilme.Provider></Trecho>
        <VeuSai t={t} j={J12} />
      </AbsoluteFill>
      <AbsoluteFill style={entra(t, J12)}>
        <Trecho a={75.75} b={149.26} off={75.95} lo={0}><ModoFilme.Provider value={MEIO}><FilmeCap1 /></ModoFilme.Provider></Trecho>
        <BordaEntra t={t} j={J12} />
      </AbsoluteFill>
      <Trecho a={149.26} b={153.06} off={75.06}><ModoFilme.Provider value={MEIO}><FilmeCap1 /></ModoFilme.Provider></Trecho>
      <AbsoluteFill style={sai(t, J34)}>
        <Trecho a={153.06} b={225.6} off={151.59} hi={2213 / FPS}><ModoFilme.Provider value={MEIO}><FilmeCap2 /></ModoFilme.Provider></Trecho>
        <VeuSai t={t} j={J34} />
      </AbsoluteFill>
      {/* bloco 4: como no filme1a6.tsx */}
      <AbsoluteFill style={{ ...entra(t, J34), ...sai(t, J45) }}>
        <Trecho a={224.95} b={294.15} off={223.82} hi={2087 / FPS}><ModoFilme.Provider value={MEIO}><FilmeCap3 /></ModoFilme.Provider></Trecho>
        <BordaEntra t={t} j={J34} />
        <VeuSai t={t} j={J45} />
      </AbsoluteFill>
      {/* blocos 5–6: como no filme1a6.tsx até 455,3; não escurecem (fim=false) e, na junção 6→7, descem (a câmera sobe pelo teto) */}
      {t >= J45.i0 && t < J67.b + 0.1 ? (
        <AbsoluteFill style={{ ...entra(t, J45e), ...subida(t) }}>
          <FilmeCap45 fim={false} />
          <BordaEntra t={t} j={J45e} />
        </AbsoluteFill>
      ) : null}
      {/* bloco 7 (cap7.tsx, no tempo do filme): desce de cima na junção 6→7 */}
      {t >= J67.a ? <FilmeCap7 /> : null}
      {/* bloco 8 (cap8.tsx, do montador B): por cima do fim do bloco 7, de 552,6 s em diante */}
      {t >= INICIO_CAP8 && (fim8 || t < 635.3) ? <FilmeCap8 fim={fim8} /> : null}
      {extra}
      <Carimbo t={t} />
      <Caption W={W ?? (Wf as Word[])} top={() => 860} />
    </AbsoluteFill>
  );
};
