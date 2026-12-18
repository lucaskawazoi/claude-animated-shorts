// ECL1 «Pompeya, la última semana» · os blocos 1–4 como UM filme (8826 quadros = 294,2 s): composição EdtEcl1Filme1a4.
// Nada de mídia nova: reusa a IMAGEM das quatro composições prontas (EdtEcl1Real, EdtEcl1Cap1, EdtEcl1Cap2, EdtEcl1Cap3), cada
// uma em modo filme (modo-filme.ts: sem legenda, sem título de capítulo, sem entrar do preto), deslocada no tempo da voz nova
// (~/.local/share/my-hub/ecos-camadas/ecl1-pompeya/filme-1a4/voz.mp3; mapa.json lá). Legenda única em palavras-filme.json (a
// mesma palavras.json de lá, com «En»/«Eran» maiúsculos onde a frase agora começa). Pedido: H/MONTADOR-filme-1a4.md; entrega e
// lista de onde a trilha cala: H/MONTAGEM-filme-1a4.md; efeitos: som/ecl1-filme.json.
// Junções: 1→2 mergulho na porta escura da rua de cinza (sai na cidade de 62 pelo escuro); 2→3 corte seco para a mesma
// taberna, vazia (com rangido); 3→4 mergulho no fogo do forno (sai na rua das fachadas pela luz). Carimbo pequeno, sempre no canto de cima à
// direita, no desenho da etiqueta «AÑO 79 · TODAVÍA EN OBRA» do bloco 2.
import React from "react";
import { AbsoluteFill, Freeze, Sequence, useCurrentFrame } from "remotion";
import { Caption, FPS } from "../../ponzi/motor";
import { Stamp, lin } from "../camadas";
import { outC } from "../kit";
import { ModoFilme } from "./modo-filme";
import { FilmeReal } from "./real";
import { FilmeCap1 } from "./cap1";
import { FilmeCap2 } from "./cap2";
import { FilmeCap3 } from "./cap3";
import Wf from "./palavras-filme.json";

type Word = { text: string; start: number; end: number };
export const QUADROS_FILME = 8826; // 294,2 s (voz até 293,18 s)
export const MEIO = { saida: false }, FIM = { saida: true };

// ---------- trecho: o bloco com tempo antigo = filme − off, visível no filme em [a, b); antes de lo / depois de hi congela ----------
export const Trecho: React.FC<{ a: number; b: number; off: number; lo?: number; hi?: number; children: React.ReactNode }> = ({ a, b, off, lo, hi, children }) => {
  const fa = Math.round(a * FPS), fb = Math.round(b * FPS), s0 = fa - Math.round(off * FPS); // s0 = quadro antigo no início do trecho
  let el = <Sequence from={-s0}>{children}</Sequence>;
  if (hi !== undefined) { const h = Math.round(hi * FPS); el = <Freeze frame={h - s0} active={(g: number) => g + s0 > h}>{el}</Freeze>; }
  if (lo !== undefined) { const l = Math.round(lo * FPS); el = <Freeze frame={l - s0} active={(g: number) => g + s0 < l}>{el}</Freeze>; }
  return <Sequence from={fa} durationInFrames={fb - fa}>{el}</Sequence>;
};

// ---------- mergulho: a cena que sai avança para o ponto (cx, cy) e escurece (ou acende, no fogo); a que entra abre a partir
// do mesmo ponto, com a borda da abertura escura (a fenda) ou quente (a boca do forno) ----------
export type Junta = { z0: number; z1: number; s1: number; i0: number; i1: number; cx: number; cy: number; cor: string; veu: number; luz: boolean };
export const J12: Junta = { z0: 75.0, z1: 76.45, s1: 5.2, i0: 75.75, i1: 76.45, cx: 955, cy: 565, cor: "5,3,2", veu: 0.62, luz: false };
export const J34: Junta = { z0: 224.45, z1: 225.6, s1: 3.4, i0: 225.05, i1: 225.6, cx: 1760, cy: 410, cor: "255,184,104", veu: 0.95, luz: true };
export const sai = (t: number, j: Junta): React.CSSProperties => {
  const p = lin(t, j.z0, j.z1);
  return p <= 0 ? {} : { transformOrigin: `${j.cx}px ${j.cy}px`, transform: `scale(${1 + (j.s1 - 1) * p * p})` };
};
export const VeuSai: React.FC<{ t: number; j: Junta }> = ({ t, j }) => {
  const p = lin(t, j.z0, j.z1);
  if (p <= 0 || t >= j.z1) return null;
  return <AbsoluteFill style={{ background: `radial-gradient(circle at ${j.cx}px ${j.cy}px, rgba(${j.cor},${j.veu * p}) 0%, rgba(${j.cor},${Math.min(1, j.veu * p * 1.3)}) 70%)`,
    mixBlendMode: j.luz ? "screen" : "normal" }} />;
};
const raioMax = (j: Junta) => Math.max(...[[0, 0], [1920, 0], [0, 1080], [1920, 1080]].map(([x, y]) => Math.hypot(x - j.cx, y - j.cy))) + 140;
export const entra = (t: number, j: Junta): React.CSSProperties => {
  const p = lin(t, j.i0, j.i1);
  if (p >= 1) return {};
  const r = Math.max(1, outC(p) * raioMax(j)), m = `radial-gradient(circle ${r}px at ${j.cx}px ${j.cy}px, #000 ${Math.max(0, r - 130)}px, rgba(0,0,0,0) ${r}px)`;
  return { WebkitMaskImage: m, maskImage: m };
};
export const BordaEntra: React.FC<{ t: number; j: Junta }> = ({ t, j }) => {
  const p = lin(t, j.i0, j.i1);
  if (p <= 0 || p >= 1) return null;
  const r = Math.max(1, outC(p) * raioMax(j));
  return <AbsoluteFill style={{ opacity: 1 - p, mixBlendMode: j.luz ? "screen" : "normal",
    background: `radial-gradient(circle ${r}px at ${j.cx}px ${j.cy}px, rgba(${j.cor},0) ${r * 0.35}px, rgba(${j.cor},.95) ${r}px)` }} />;
};

// ---------- carimbo de tempo/lugar: sempre no canto de cima à direita, a etiqueta de papel com o carimbo vermelho ----------
export const CARIMBOS: { txt: string; de: number; ate: number }[] = [
  { txt: "AÑO 62 · 17 AÑOS ANTES", de: 76.55, ate: 81.6 },   // «Diecisiete años antes del final» (bloco 2, fala 1)
  { txt: "POMPEYA · UNA TABERNA", de: 153.4, ate: 158.4 },  // o grafite não tem data: só o lugar
  { txt: "POMPEYA · LA CALLE", de: 225.75, ate: 230.6 },    // as fachadas com os avisos (bloco 4, fala 1)
  { txt: "AÑO 79", de: 288.03, ate: 293.0 },                // «diecisiete años después del gran terremoto» (bloco 4, fala 12)
];
const Carimbo: React.FC<{ t: number }> = ({ t }) => {
  const c = CARIMBOS.find((x) => t >= x.de && t < x.ate + 0.4);
  if (!c) return null;
  const fs = 34, p = outC((t - c.de) / 0.12), w = c.txt.length * fs * 0.56 + fs * 1.2, o = p * (1 - lin(t, c.ate, c.ate + 0.4));
  return (
    <div style={{ position: "absolute", right: 56, top: 46, opacity: o }}>
      <div style={{ background: "#efe5cf", padding: `${fs * 0.25}px ${fs * 0.35}px`, transform: `rotate(-2deg) scale(${0.9 + 0.1 * p})`,
        boxShadow: "0 8px 20px rgba(0,0,0,.55)", isolation: "isolate" }}>
        <Stamp txt={c.txt} from={c.de} rot={0} w={w} h={fs / 0.55} />
      </div>
    </div>
  );
};

export const Filme1a4: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {/* bloco 1 (abertura realista): tempo igual; congela no último quadro (2266) enquanto mergulha na porta */}
      <AbsoluteFill style={sai(t, J12)}>
        <Trecho a={0} b={76.45} off={0} hi={2266 / FPS}><ModoFilme.Provider value={MEIO}><FilmeReal /></ModoFilme.Provider></Trecho>
        <VeuSai t={t} j={J12} />
      </AbsoluteFill>
      {/* bloco 2 até o plano 20 (a mão na parede da taberna), 75,95 s depois; o plano 20 perde 0,89 s no FIM (sai «Mientras tanto,») */}
      <AbsoluteFill style={entra(t, J12)}>
        <Trecho a={75.75} b={149.26} off={75.95} lo={0}><ModoFilme.Provider value={MEIO}><FilmeCap1 /></ModoFilme.Provider></Trecho>
        <BordaEntra t={t} j={J12} />
      </AbsoluteFill>
      {/* bloco 2, plano 21 (Iris atravessa a taberna) em diante: 0,89 s mais cedo, junto com a voz («escribía» = 149,26) */}
      <Trecho a={149.26} b={153.06} off={75.06}><ModoFilme.Provider value={MEIO}><FilmeCap1 /></ModoFilme.Provider></Trecho>
      {/* bloco 3: corte seco para a mesma taberna, vazia, em 153,06 (o plano 1 entra no meio do empurrão para a parede da escada;
          dissolução testada e descartada: os dois enquadramentos quase coincidem e a mistura dobrava a escada); tempo antigo
          6,40 = 157,99 no filme; congela no último quadro (2213) durante o mergulho no forno */}
      <AbsoluteFill style={sai(t, J34)}>
        <Trecho a={153.06} b={225.6} off={151.59} hi={2213 / FPS}><ModoFilme.Provider value={MEIO}><FilmeCap2 /></ModoFilme.Provider></Trecho>
        <VeuSai t={t} j={J34} />
      </AbsoluteFill>
      {/* bloco 4: tempo antigo 1,52 = 225,34 no filme; abre da boca do forno; só ele escurece no fim (fim do filme) */}
      <AbsoluteFill style={entra(t, J34)}>
        <Trecho a={224.95} b={QUADROS_FILME / FPS} off={223.82}><ModoFilme.Provider value={FIM}><FilmeCap3 /></ModoFilme.Provider></Trecho>
        <BordaEntra t={t} j={J34} />
      </AbsoluteFill>
      <Carimbo t={t} />
      <Caption W={Wf as Word[]} top={() => 860} />
    </AbsoluteFill>
  );
};
