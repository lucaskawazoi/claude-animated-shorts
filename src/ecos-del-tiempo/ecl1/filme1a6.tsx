// ECL1 «Pompeya, la última semana» · os blocos 1–6 como UM filme (13686 quadros = 456,2 s): composição EdtEcl1Filme1a6.
// Os quadros 0–8279 são os do EdtEcl1Filme1a4 (mesma árvore, mesmos trechos, mesmas junções; o render deles é reaproveitado);
// do quadro 8280 em diante: o bloco 4 não escurece mais (MEIO), carimbo maior (≥ 30 px de letra), junção 4→5 e os blocos 5–6
// (cap45.tsx, já no tempo do filme). Voz e legenda: ~/.local/share/my-hub/ecos-camadas/ecl1-pompeya/filme-1a6/ (voz.mp3 455,2 s);
// legenda em palavras-filme-1a6.json (= palavras-filme.json + as palavras dos blocos 5–6, sem as aspas « »). Efeitos:
// som/ecl1-filme1a6.json. Pedido: H/MONTADOR-cap45.md; entrega: H/MONTAGEM-cap45.md.
// Junção 4→5: a lamparina pendurada da taberna balança no tremor; a câmera entra na chama dela (luz quente) e sai da chama da lamparina
// de Plínio adulto, escrevendo (o clipe da abertura). Junção 5→6 (no cap45.tsx): mergulho no Vesúvio do relógio de sol → a mãe aponta.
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
import { FIM45, FilmeCap45 } from "./cap45";
import Wf from "./palavras-filme-1a6.json";

type Word = { text: string; start: number; end: number };
export const QUADROS_FILME_1A6 = Math.round(FIM45 * FPS); // 13686 = 456,2 s (voz até 454,95 s)
export const QUADRO_NOVO = 8280; // do 8280 (276,0 s) em diante a imagem pode diferir do EdtEcl1Filme1a4

// 4→5: sai pela chama da lamparina pendurada no último quadro do k12 (580, 82) e entra pela chama da lamparina de Plínio no 1º quadro
// do r02 (1315, 685); o bloco 4 congela no último quadro do clipe (2087 do bloco) enquanto a câmera avança
const J45: Junta = { z0: 292.75, z1: 294.0, s1: 5.0, i0: 293.5, i1: 294.15, cx: 580, cy: 82, cor: "255,184,104", veu: 0.95, luz: true };
const J45e: Junta = { ...J45, cx: 1315, cy: 685 };

// carimbos: os três primeiros iguais aos do 1a4 (34 px); do «AÑO 79» em diante, maiores (letra 48 px ≈ 33 px de maiúscula)
const CARIMBOS: { txt: string; de: number; ate: number; fs: number }[] = [
  ...CARIMBOS_1A4.filter((c) => c.de < 276).map((c) => ({ ...c, fs: 34 })),
  { txt: "AÑO 79", de: 288.03, ate: 292.7, fs: 48 },              // «diecisiete años después del gran terremoto» (bloco 4)
  { txt: "LOS ÚLTIMOS DÍAS", de: 294.35, ate: 299.3, fs: 48 },     // o relógio do roteiro (§ 3): «AÑO 79» → «LOS ÚLTIMOS DÍAS»
  { txt: "MISENO · AÑO 79", de: 305.4, ate: 307.4, fs: 48 },       // «Vivía al otro lado de la bahía, en Miseno»
  { txt: "2018", de: 363.24, ate: 368.0, fs: 48 },                 // «Y en 2018, en una pared…»
  { txt: "LA ÚLTIMA TARDE", de: 384.95, ate: 389.9, fs: 48 },      // bloco 6 (o roteiro: «LA ÚLTIMA TARDE · HORA SÉPTIMA»; a hora fica no relógio)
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

export const Filme1a6: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {/* blocos 1–3: exatamente como no filme1a4.tsx */}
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
      {/* bloco 4: igual ao 1a4 até 292,75; depois NÃO escurece (MEIO): congela no último quadro do k12 (2087) e mergulha na lamparina */}
      <AbsoluteFill style={{ ...entra(t, J34), ...sai(t, J45) }}>
        <Trecho a={224.95} b={294.15} off={223.82} hi={2087 / FPS}><ModoFilme.Provider value={MEIO}><FilmeCap3 /></ModoFilme.Provider></Trecho>
        <BordaEntra t={t} j={J34} />
        <VeuSai t={t} j={J45} />
      </AbsoluteFill>
      {/* blocos 5–6 (cap45.tsx, no tempo do filme): abrem da chama de Plínio */}
      {t >= J45.i0 ? (
        <AbsoluteFill style={entra(t, J45e)}>
          <FilmeCap45 />
          <BordaEntra t={t} j={J45e} />
        </AbsoluteFill>
      ) : null}
      <Carimbo t={t} />
      <Caption W={Wf as Word[]} top={() => 860} />
    </AbsoluteFill>
  );
};
