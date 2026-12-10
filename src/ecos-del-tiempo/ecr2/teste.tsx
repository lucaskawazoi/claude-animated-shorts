// Teste de fumaça do kit do canal: ilha → mergulho num portal → corredor fatiado com carimbo. Não é do filme.
//   bash edt-still.sh src/ecos-del-tiempo/ecr2/teste.tsx EdtTeste <pasta>/t 45,85,89,91,150
import "./medidas";
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Film, FPS, setFrame } from "../../ponzi/motor";
import type { Shot } from "../../ponzi/motor";
import { BG, BGP, K, T, YELLOW, mergulho, portal } from "../kit";
import { FONT, STAMPL, nitido } from "../camadas";

setFrame(1920, 1080, "edt/ecr2/");
const DS = [40, 26.28, 16.67, 12.11, 6.0]; // 4º número de cada faixa em prof/cen-alcatraz-corredor-prof.json
const s1: Shot = { a: 0, b: 3, focus: 10, atmos: { poeira: 10 },
  layers: [FONT, BG("cen-alcatraz-ilha"), T("ALCATRAZ · 1962", 0, -330, 9, 90, 0.5, YELLOW), portal("cen-alcatraz-corredor", 60, -90, 10, 60)],
  cam: [K(0, [0, 0], 0), K(1.5, [40, -60], 3, 0, "io"), ...mergulho(1.6, 3, [40, -60], 3, [60, -90], 10, 60).slice(1)] };
const s2: Shot = { a: 3, b: 6, fade: 0, focus: 12,
  layers: [FONT, ...nitido(BGP("prof/cen-alcatraz-corredor", DS)), STAMPL("PRUEBA", 0, 0, 12, 500, 4)],
  cam: [K(3, [0, 0], 0), K(6, [100, 60], 5, 0, "io")] };
const Teste: React.FC = () => <AbsoluteFill><Film shots={[s1, s2]} /></AbsoluteFill>;
registerRoot(() => <Composition id="EdtTeste" component={Teste} durationInFrames={180} fps={FPS} width={1920} height={1080} />);
