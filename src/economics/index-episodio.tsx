// Episódio inteiro da lavanderia («The Economics Of», filme em camadas, 10/12/2026): composição EconomicsEpisodio = os planos
// dos oito capítulos (cap1…cap8, cada um de um montador, costurados por mergulho em tempos fixos) + o que cada capítulo põe na
// tela fora do mundo (export TELA, opcional) + o aviso «Fictional characters · real numbers» + a legenda colorida por quem fala.
// Duração: 396 s (a voz acaba em 389,1 s; o resto é a tela final do YouTube).
// Quadros parados: TMPDIR=… NA_VM=1 PROPS='{}' ENTRY=src/economics/index-episodio.tsx COMP=EconomicsEpisodio CONC=2
//   node scripts/render.mjs still <pasta>/f <quadro,…> 0.5
import React from "react";
import { AbsoluteFill, Composition, registerRoot, staticFile, useCurrentFrame } from "remotion";
import { Caption, Film, FPS, setFrame } from "./motor";
import type { Shot } from "./motor";
import { AvisoFiccao, COR, Estouro } from "./pecas";
import PAL from "./palavras-episodio.json";
import * as C1 from "./cap1";
import * as C2 from "./cap2";
import * as C3 from "./cap3";
import * as C4 from "./cap4";
import * as C5 from "./cap5";
import * as C6 from "./cap6";
import * as C7 from "./cap7";
import * as C8 from "./cap8";

setFrame(1920, 1080, "economics/");
type Wd = { text: string; start: number; end: number; quem?: string; trecho?: string };
const WS = PAL as Wd[];
export const FIM = 396;
const CAPS = [C1, C2, C3, C4, C5, C6, C7, C8] as { SHOTS: Shot[]; TELA?: React.FC }[];
const SHOTS = CAPS.flatMap((c) => c.SHOTS).sort((a, b) => a.a - b.a);
const fala = (txt: string) => WS.find((x) => x.text.replace(/[^A-Za-z]/g, "") === txt)!.start;
// Aviso FIXO (regra de monetização da âncora: «aviso fixo Fictional character · real numbers»): depois do grande da abertura,
// fica pequeno no canto de cima até a tela final (lá o canto é do cartão da pergunta).
const AvisoFixo: React.FC<{ de: number; ate: number }> = ({ de, ate }) => {
  const t = useCurrentFrame() / FPS, o = Math.min(1, Math.max(0, (t - de) / 0.4), Math.max(0, (ate - t) / 0.4));
  return o <= 0 ? null : (
    <div style={{ position: "absolute", left: 30, top: 24, opacity: 0.8 * o, fontFamily: "Baloo", fontWeight: 800, fontSize: 24,
      color: "#f3ead2", background: "rgba(8,46,45,.6)", borderRadius: 18, padding: "3px 14px 0", letterSpacing: 0.5 }}>
      Fictional characters · real numbers
    </div>
  );
};

const Episodio: React.FC = () => (
  <AbsoluteFill>
    <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }
      @font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`}</style>
    <Film shots={SHOTS} fundo="#0e2223" vinheta="rgba(6,28,30,.42)" />
    <AbsoluteFill><Estouro w={1920} h={1080} t={fala("case")} cx={0.5} cy={0.3} /></AbsoluteFill>
    {CAPS.map((c, i) => (c.TELA ? <c.TELA key={i} /> : null))}
    <AvisoFiccao de={fala("Brody")} ate={fala("Brody") + 4.2} />
    <AvisoFixo de={fala("Brody") + 4.2} ate={379.5} />
    <Caption W={WS} top={() => 860} cor={(x) => COR[x.quem ?? ""] ?? "#fff"} />
  </AbsoluteFill>
);
registerRoot(() => <Composition id="EconomicsEpisodio" component={Episodio} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1920} height={1080} />);
