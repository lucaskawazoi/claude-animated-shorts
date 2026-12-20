// ECS9 «¿Por qué a Bellas Artes se entra bajando? Antes se subía» — Short em pé do Ecos del Tiempo (1080×1920, 30 fps,
// ≈ 2:55). Composição EdtEcs9: os quatro capítulos (filme-a/b/c/d.tsx, um montador cada) + a frase do gancho escrita grande
// no 1º quadro e de novo no fim (laço) + os rótulos de trecho (a pílula do Empty M) + os cartões de prova real + legenda.
// Não edite este arquivo nem tempos.ts/rotulos.tsx/quadro0.tsx (são do coordenador).
import "./medidas";
import React from "react";
import { AbsoluteFill, Composition, OffthreadVideo, Sequence, registerRoot, staticFile, useCurrentFrame } from "remotion";
import { Caption, Film, FPS } from "./motor";
import { Cartoes } from "./cartoes";
import { Rotulos } from "./rotulos";
import { FIM, FIM_Q, OURO, PALAVRAS } from "./tempos";
import { SHOTS_A, CARTOES_A, ROTULOS_A } from "./filme-a";
import { SHOTS_B, CARTOES_B, ROTULOS_B } from "./filme-b";
import { SHOTS_C, CARTOES_C, ROTULOS_C } from "./filme-c";
import { SHOTS_D, CARTOES_D, ROTULOS_D } from "./filme-d";

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const SAI = 6.8; // a frase do gancho sai depois de «se subía.» (6,29–6,7): daí em diante o alto é dos rótulos

// a frase do gancho, grande, entre 10% e 22% da altura (fora da faixa da legenda): do quadro 0 até SAI e de novo no fim.
const Gancho: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const o = t < 20 ? 1 - clamp((t - SAI) / 0.3) : clamp((t - (FIM - 0.75)) / 0.3);
  if (o <= 0) return null;
  const st = (fs: number, cor: string): React.CSSProperties => ({ fontFamily: "Baloo", fontSize: fs, lineHeight: 1.08, color: cor,
    WebkitTextStroke: `${Math.round(fs * 0.14)}px #000`, paintOrder: "stroke fill", whiteSpace: "nowrap", textShadow: "0 6px 0 rgba(0,0,0,.55)" });
  return (
    <AbsoluteFill style={{ alignItems: "center", top: 196, height: 240, opacity: o }}>
      <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>
      <div style={{ textAlign: "center" }}><span style={st(104, "#ffffff")}>HOY SE BAJA</span></div>
      <div style={{ textAlign: "center" }}><span style={st(100, OURO)}>ANTES SE SUBÍA</span></div>
    </AbsoluteFill>
  );
};

const SHOTS = [...SHOTS_A, ...SHOTS_B, ...SHOTS_C, ...SHOTS_D];
const CARTOES = [...CARTOES_A, ...CARTOES_B, ...CARTOES_C, ...CARTOES_D];
const ROTULOS = [...ROTULOS_A, ...ROTULOS_B, ...ROTULOS_C, ...ROTULOS_D];

// a animação pontual da abertura (marca 9: o gesto mais bem animado nos primeiros 5 s; Kling V3 Pro preso pelos dois lados nos
// quadros 51 e 141 do filme SEM texto, renderizados com PROPS='{"semTexto":true}'): entra por cima do filme e por baixo do gancho
// e da legenda. Clipe: kling-abertura-t1 (20/12, 3,04 s a 24 q/s, ≈ US$ 0,35; prompt em videos/ecos-camadas/ecs9-bellas-artes/kling-abertura.txt).
const KLING = { ini: 51, dur: 90, src: "edt/ecs9/kling-abertura.mp4", ligado: true };

export const Ecs9: React.FC<{ semTexto?: boolean }> = ({ semTexto }) => (
  <AbsoluteFill>
    <Film shots={SHOTS} />
    {KLING.ligado && !semTexto ? (
      <Sequence from={KLING.ini} durationInFrames={KLING.dur}>
        <OffthreadVideo src={staticFile(KLING.src)} muted style={{ width: 1080, height: 1920, objectFit: "cover" }} />
      </Sequence>
    ) : null}
    {semTexto ? null : <><Gancho /><Rotulos itens={ROTULOS} /><Cartoes cards={CARTOES} /><Caption W={PALAVRAS} /></>}
  </AbsoluteFill>
);

registerRoot(() => <Composition id="EdtEcs9" component={Ecs9} durationInFrames={FIM_Q} fps={FPS} width={1080} height={1920}
  defaultProps={{ semTexto: false }} />);
