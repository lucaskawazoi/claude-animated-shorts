// ECS11 «Se acostaron mexicanos y la frontera les cambió de lado» — Short em pé do Ecos del Tiempo (1080×1920, 30 fps).
// Composição EdtEcs11: a cama (filme-cama, a assinatura) + quatro capítulos ao nível do olho (filme-a..d) + rótulos + cartões + legenda.
import "./medidas";
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { Caption, Film, FPS } from "./motor";
import { Cartoes } from "./cartoes";
import { Rotulos } from "./rotulos";
import { FIM_VOZ, PALAVRAS } from "./tempos";
import { SHOTS_K, CARTOES_K, ROTULOS_K, MUDA_K, CENTRO_K, FIM_Q } from "./filme-cama";
import { SHOTS_A, CARTOES_A, ROTULOS_A } from "./filme-a";
import { SHOTS_B, CARTOES_B, ROTULOS_B } from "./filme-b";
import { SHOTS_C, CARTOES_C, ROTULOS_C } from "./filme-c";
import { SHOTS_D, CARTOES_D, ROTULOS_D } from "./filme-d";

export const SHOTS = [...SHOTS_K, ...SHOTS_A, ...SHOTS_B, ...SHOTS_C, ...SHOTS_D].sort((p, q) => p.a - q.a);
const CARTOES = [...CARTOES_K, ...CARTOES_A, ...CARTOES_B, ...CARTOES_C, ...CARTOES_D];
const ROTULOS = [...ROTULOS_K, ...ROTULOS_A, ...ROTULOS_B, ...ROTULOS_C, ...ROTULOS_D];
// a legenda some enquanto a mesma frase está bordada grande na cobija
const Legenda: React.FC = () => { const t = useCurrentFrame() / FPS; return t > FIM_VOZ + 0.3 || MUDA_K.some(([a, b]) => t >= a && t < b) ? null : <Caption W={PALAVRAS} centro={CENTRO_K} />; };

export const Ecs11: React.FC<{ semTexto?: boolean }> = ({ semTexto }) => (
  <AbsoluteFill>
    <Film shots={SHOTS} />
    {semTexto ? null : <><Rotulos itens={ROTULOS} /><Cartoes cards={CARTOES} /><Legenda /></>}
  </AbsoluteFill>
);
registerRoot(() => <Composition id="EdtEcs11" component={Ecs11} durationInFrames={FIM_Q} fps={FPS} width={1080} height={1920} defaultProps={{ semTexto: false }} />);
