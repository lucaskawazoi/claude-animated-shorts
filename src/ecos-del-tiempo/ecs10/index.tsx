// ECS10 «La carta de 1910 que hoy le llega a tu mamá» — Short em pé do Ecos del Tiempo (1080×1920, 30 fps, 2:53).
// Composição EdtEcs10: quatro capítulos (filme-a..d) + a frase do gancho (abertura e laço) + rótulos + cartões + legenda.
import "./medidas";
import React from "react";
import { AbsoluteFill, Composition, Freeze, registerRoot, useCurrentFrame } from "remotion";
import { Caption, Film, FPS } from "./motor";
import { Cartoes } from "./cartoes";
import { Rotulos } from "./rotulos";
import { cena, FIM, FIM_Q, OURO, PALAVRAS } from "./tempos";
import { SHOTS_A, CARTOES_A, ROTULOS_A } from "./filme-a";
import { SHOTS_B, CARTOES_B, ROTULOS_B } from "./filme-b";
import { SHOTS_C, CARTOES_C, ROTULOS_C } from "./filme-c";
import { SHOTS_D, CARTOES_D, ROTULOS_D } from "./filme-d";

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const SAI = 2.72, VIR = 2.86, FICA = 4.6; // «esta niña no existe» → «hoy le llega a tu mamá» (a promessa do título) → rótulos

// nos 3,5 s do gancho só a frase grande: a legenda palavra a palavra brigava com ela (dois leitores, 22/12)
// some no gancho e enquanto a mesma palavra está gigante na tela (49, FELICIDADES, 238, NO)
const MUDA = [[0, 3.5], [133.9, 134.6], [137, 138.1], [143.76, 144.84], [146.8, 147.4]];
const Legenda: React.FC = () => { const t = useCurrentFrame() / FPS; return MUDA.some(([a, b]) => t >= a && t < b) ? null : <Caption W={PALAVRAS} />; };
const Gancho: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const o = t < 20 ? 1 - clamp((t - SAI) / 0.25) : clamp((t - (FIM - 0.75)) / 0.3);
  const p = clamp((t - VIR) / 0.12) * (1 - clamp((t - FICA) / 0.2));
  if (o <= 0 && p <= 0) return null;
  const st = (fs: number, cor: string): React.CSSProperties => ({ fontFamily: "Baloo", fontSize: fs, lineHeight: 1.0, color: cor,
    WebkitTextStroke: `${Math.round(fs * 0.14)}px #000`, paintOrder: "stroke fill", whiteSpace: "nowrap", textShadow: "0 6px 0 rgba(0,0,0,.55)" });
  return (
    <AbsoluteFill style={{ alignItems: "center", top: 190, height: 280, opacity: p > 0 ? p : o }}>
      <div style={st(112, "#fff")}>{p > 0 ? "HOY LE LLEGA" : "ESTA NIÑA"}</div>
      <div style={st(136, OURO)}>{p > 0 ? "A TU MAMÁ" : "NO EXISTE"}</div>
    </AbsoluteFill>
  );
};

export const SHOTS = [...SHOTS_A, ...SHOTS_B, ...SHOTS_C, ...SHOTS_D];
const CARTOES = [...CARTOES_A, ...CARTOES_B, ...CARTOES_C, ...CARTOES_D];
const ROTULOS = [...ROTULOS_A, ...ROTULOS_B, ...ROTULOS_C, ...ROTULOS_D];

export const Ecs10: React.FC<{ semTexto?: boolean }> = ({ semTexto }) => (
  <Freeze frame={Math.round(cena(useCurrentFrame() / FPS) * FPS * 1000) / 1000}>
    <Film shots={SHOTS} />
    {semTexto ? null : <><Gancho /><Rotulos itens={ROTULOS} /><Cartoes cards={CARTOES} /><Legenda /></>}
  </Freeze>
);

// A duração aqui é a da CENA (o Remotion prende o relógio do <Freeze> em durationInFrames − 1; mais curta, o fim congela).
// O filme são os quadros 0 a FIM_Q + PAUSA.mais·FPS − CORTE.tira·FPS − 1 = 5071: renderize sempre a faixa 0-5071.
registerRoot(() => <Composition id="EdtEcs10" component={Ecs10} durationInFrames={FIM_Q + 60} fps={FPS} width={1080} height={1920}
  defaultProps={{ semTexto: false }} />);
