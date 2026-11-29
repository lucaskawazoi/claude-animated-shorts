// Episódio «cisterna» (MEP26, tema 7 do radar): a cisterna de placas do sertão, peça por peça.
// Molde do apontador: planos de 1,3 s ou mais na mediana, deslocamentos curtos (60%), tremor de mão 0,55.
import type { Shot } from "../../toy/cam";
import { CamState } from "../../toy/cam";
import type { Episode } from "../../toy/episode";
import React from "react";
import { FONT, HudData, pop, stroke, win } from "../../toy/hud";
import { V3, lerp, sstep } from "../../toy/kit";
import type { WorkerState } from "../../toy/story";
import { COSTUMES } from "../../toy/worker";
import { CUTS10, SFX, T } from "./cues";
import { SIDE, World } from "./world";

// [t0, pos0, look0, pos1, look1, fov0, fov1, roll0, roll1, nome] — um corte seco por virada da história
type R = [number, V3, V3, V3, V3, number, number, number, number, string];
const W1: V3 = [SIDE[0], 3.0, SIDE[2]];
const ROWS: R[] = [
  [0, [9, 5.5, 18], [6.5, 1.6, 0], [8.6, 5.4, 17.3], [6.5, 1.6, 0], 48, 46, 0, 0, "gancho: a casa, a família e a cisterna no seco"],
  [T.familia, [9.2, 2.6, 14], [9.2, 0, 2], [9.2, 2.8, 13.4], [9.2, 0, 2], 48, 46, 0, 0, "a família na frente da cisterna"],
  [T.bora, [6, 16, 26], [4.5, 1, -2], [5.4, 16.4, 25.2], [4.5, 1, -2], 50, 48, 0, 0, "o quintal do alto"],
  [T.monta, [2.2, 7.0, 21], [2.2, 3.8, -2], [1.8, 7.0, 20.3], [2.2, 3.8, -2], 48, 46, 0, 0, "montagem: telhado, calha, cano"],
  [T.cisterna, [10.6, 0.5, 12.8], [9.6, -1.0, 0.5], [10.3, 0.5, 12.2], [9.6, -1.0, 0.5], 46, 44, 0, 0, "a cisterna enterrada (vala)"],
  [T.tampa, [11.4, 6.2, 7.4], [9.8, 1.6, 0.5], [11.0, 6.2, 7.0], [9.8, 1.6, 0.5], 46, 44, 0, 0, "a tampa com cadeado"],
  [T.chefe1, [-0.4, 3.1, 11.2], W1, [-0.8, 3.1, 10.6], W1, 46, 44, 1, -1, "operário: Chefe, tem um probleminha"],
  [T.coador, [7.8, 5.6, 3.8], [5.6, 3.9, -1.75], [7.5, 5.6, 3.4], [5.6, 3.9, -1.75], 44, 42, 0, 0, "o coador na boca da calha"],
  [T.z1, [-6.6, 3.0, 10.8], W1, [-6.2, 3.0, 10.2], W1, 44, 42, -1, 1, "Resolveu? (operário)"],
  [T.poeira, [2.2, 8.2, 6.4], [0, 4.6, -3.5], [1.8, 8.2, 6.0], [0, 4.6, -3.5], 46, 44, 0, 0, "a sujeira no telhado"],
  [T.lava, [6.0, 6.4, 13], [6.6, 2.6, -0.5], [5.6, 6.4, 12.5], [6.6, 2.6, -0.5], 46, 44, 0, 0, "a primeira chuva desce suja"],
  [T.emPe, [8.4, 3.4, 7.4], [5.6, 1.8, 0.5], [8.0, 3.4, 7.0], [5.6, 1.8, 0.5], 44, 42, 0, 0, "o cano em pé do descarte"],
  [T.enche, [7.4, 2.6, 5.2], [5.6, 2.0, 0.5], [7.1, 2.7, 4.9], [5.6, 2.1, 0.5], 44, 42, 0, 0, "o descarte enche"],
  [T.bolinha, [7.2, 3.9, 4.6], [5.6, 2.7, 0.5], [7.0, 3.9, 4.3], [5.6, 2.7, 0.5], 44, 42, 0, 0, "a bolinha sobe e ajuda a fechar"],
  [T.daiPraFrente, [12.6, 4.6, 11.4], [8.0, 1.4, 0.5], [12.2, 4.6, 10.9], [8.0, 1.4, 0.5], 46, 44, 0, 0, "a água vai para a cisterna"],
  [T.z2, [3.0, 2.9, 10.6], W1, [2.6, 2.9, 10.1], W1, 44, 42, 1, -1, "Resolveu? (operário, do outro lado)"],
  [T.tirar, [11.8, 5.0, 8.8], [9.4, 1.8, 0.8], [11.4, 5.0, 8.4], [9.4, 1.8, 0.8], 46, 44, 0, 0, "tirar sem abrir a tampa"],
  [T.bomba, [10.6, 3.9, 6.8], [8.6, 2.3, 1.2], [10.3, 3.9, 6.4], [8.6, 2.3, 1.2], 44, 42, 0, 0, "a bomba de mão"],
  [T.agoraSim, [-0.8, 3.6, 12.6], [SIDE[0], 2.5, SIDE[2]], [-1.0, 3.7, 12.0], [SIDE[0], 2.5, SIDE[2]], 50, 48, 0, 0, "Agora sim: o operário comemora"],
  [T.conta, [-3.4, 5.6, 14.6], [-5.4, 1.0, 6], [-3.7, 5.7, 14.0], [-5.4, 1.0, 6], 48, 46, 0, 0, "E a conta? 1 m² × 1 mm = 1 litro"],
  [T.telhado40, [6.5, 9.5, 21], [4, 2.2, -2], [6.0, 9.7, 20.3], [4, 2.2, -2], 50, 48, 0, 0, "o telhado todo enche a cisterna"],
  [T.familia5, [8.8, 3.8, 18.8], [8.8, 1.2, 6.2], [8.6, 3.8, 18.2], [8.8, 1.2, 6.2], 48, 46, 0, 0, "a família de cinco"],
  [T.governo, [0, 70, -40], [0, 0, -120], [0, 74, -44], [0, 0, -120], 55, 53, 0, 0, "o campo de cisternas do alto"],
  [T.voce, [-0.4, 3.1, 11.2], W1, [-2.6, 3.4, 14.5], [-3.5, 1.5, 3.6], 44, 48, 0, 0, "comenta aí: aponta e recua até a casa"],
];
const linCam = (i: number) => (t: number): CamState => {
  const r = ROWS[i], t1 = ROWS[i + 1] ? ROWS[i + 1][0] : T.end, x = Math.min(1, Math.max(0, (t - r[0]) / (t1 - r[0]))), u = 0.6 * (sstep(x) * 0.6 + 0.4 * x); // ponytail: 60% do deslocamento planejado (calma), knob único
  const Lr = (a: V3, b: V3): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
  return { pos: Lr(r[1], r[3]), look: Lr(r[2], r[4]), fov: lerp(r[5], r[6], u), roll: lerp(r[7], r[8], u) };
};
const SHOTS: Shot[] = ROWS.map((r, i): Shot => ({ name: r[9], t0: r[0], keys: [], fn: linCam(i) }));
const DYN = [0.55, 0.55, 0.55, 0.55, 0.55, 0.55, 0.55, 0.55, 0.55, 0.55, 0.5];

const S = (p: V3, yaw: number, pose: WorkerState["pose"], o: Partial<WorkerState> = {}): WorkerState => ({ p, yaw, pose, ...o });
const TO_OBJ = 1.0, FRONT = 0.35;
const WORKER: [number, WorkerState][] = [
  [0, S(SIDE, FRONT, "present")],
  [T.monta, S(SIDE, TO_OBJ, "point")],
  [T.chefe1, S(SIDE, FRONT, "alarm")],
  [T.deixa1, S(SIDE, TO_OBJ, "point")],
  [T.z1, S(SIDE, FRONT, "think")],
  [T.poeira, S(SIDE, FRONT, "alarm")],
  [T.deixa2, S(SIDE, TO_OBJ, "point")],
  [T.z2, S(SIDE, FRONT, "think")],
  [T.tirar, S(SIDE, FRONT, "alarm")],
  [T.deixa3, S(SIDE, TO_OBJ, "point")],
  [T.agoraSim, S(SIDE, FRONT, "cheer")],
  [T.conta, S(SIDE, FRONT, "present")],
  [T.voce - 0.35, S(SIDE, 0.15, "present")],
  [T.comenta, S(SIDE, 1.25, "pointHi")],
];

const hud: HudData = {
  // números de e21-cisterna/FONTES.md § 0 (MDS, Anexo IN 70/2026; Agência Gov 10/02/2026)
  pills: [
    { a: T.enterrada + 0.2, b: T.tampa - 0.1, label: "ENTERRADA", value: () => "2/3 DA ALTURA", y: 440, hi: true, tone: "blue" },
    { a: T.tampa + 0.2, b: T.chefe1 - 0.1, label: "TAMPA", value: () => "COM CADEADO", y: 440, hi: true, tone: "dark" },
    { a: T.folha + 0.2, b: T.deixa1 - 0.1, label: "FOLHA", value: () => "DESCE DO TELHADO", y: 440, hi: true, tone: "red" },
    { a: T.coador + 0.3, b: T.z1 - 0.1, label: "COADOR", value: () => "SEGURA A SUJEIRA GROSSA", y: 440, hi: true, tone: "blue" },
    { a: T.coco + 0.1, b: T.deixa2 - 0.1, label: "1ª CHUVA", value: () => "POEIRA E COCÔ DE BICHO", y: 440, hi: true, tone: "red" },
    { a: T.milimetro + 0.2, b: T.enche - 0.1, label: "CANO DE DESCARTE", value: () => "1º MILÍMETRO", y: 440, hi: true, tone: "blue" },
    { a: T.bolinha + 0.3, b: T.daiPraFrente - 0.1, label: "BOLINHA BOIA", value: () => "AJUDA A FECHAR", y: 440, hi: true, tone: "gold" },
    { a: T.bomba + 0.3, b: T.agoraSim - 0.1, label: "BOMBA DE MÃO", value: () => "SEM ABRIR A TAMPA", y: 440, hi: true, tone: "blue" },
    { a: T.litro + 0.1, b: T.telhado40 - 0.1, label: "1 mm × 1 m²", value: () => "= 1 LITRO", y: 440, hi: true, tone: "gold" },
    { a: T.telhado40 + 0.3, b: T.familia5 - 0.1, label: "40 m² × 400 mm", value: () => "= 16.000 L", y: 440, hi: true, tone: "gold" },
    { a: T.telhado40 + 0.6, b: T.familia5 - 0.1, label: "EXEMPLO DE CONTA", y: 560, hi: true, tone: "dark" },
    { a: T.treze, b: T.governo - 0.1, label: "FAMÍLIA DE ATÉ 5", value: () => "13 L/PESSOA/DIA", y: 440, hi: true, tone: "gold" },
    { a: T.treze + 0.3, b: T.governo - 0.1, label: "FONTE: MDS · CISTERNA DE 16 MIL L", y: 560, hi: true, tone: "dark" },
    { a: T.milhao + 0.2, b: T.voce - 0.1, label: "DESDE 2003", value: () => "1,3 MILHÃO ENTREGUES", y: 440, hi: true, tone: "gold" },
    { a: T.milhao + 0.5, b: T.voce - 0.1, label: "CISTERNAS E OUTRAS · AGÊNCIA GOV", y: 560, hi: true, tone: "dark" },
  ],
  titles: ([[-0.4, "ÁGUA NA SECA", 92], [T.monta, "PEÇA POR PEÇA"], [T.conta, "E A CONTA?"]] as [number, string, number?][])
    .map(([a, text, size], i, all) => ({ a, text, size, len: Math.min(3.0, (all[i + 1]?.[0] ?? T.voce) - a - 0.12, a < T.agoraSim ? T.agoraSim + 0.25 - a : 9) })),
  alerts: [T.coco + 0.1],
  rewinds: [],
  crosses: [],
  stamps: [[T.z1, T.a1], [T.z2, T.a2]],
  reward: { a: T.agoraSim + 0.3, len: T.conta - 0.15 - (T.agoraSim + 0.3), top: "AGORA SIM:", big: () => "RESOLVIDO!", sub: "ÁGUA PRA SECA INTEIRA", bounces: [T.resolvido + 0.2] },
  stampQ: "RESOLVEU?", stampA: "AINDA NÃO",
  Extra: ({ t }) => <Pergunta t={t} />,
};

/** a pergunta do comentário na tela quando ela é dita */
const Pergunta: React.FC<{ t: number }> = ({ t }) => {
  const k = win(t, T.voce, T.end + 1, 0.25); if (k <= 0) return null;
  const s = pop(t, T.voce, 0.4);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 300, display: "flex", flexDirection: "column", alignItems: "center", opacity: k, transform: `scale(${s})` }}>
      <span style={{ fontFamily: FONT, fontSize: 84, color: "#ffffff", lineHeight: 1.05, ...stroke(12) }}>13 LITROS POR DIA.</span>
      <span style={{ fontFamily: FONT, fontSize: 104, color: "#ffd400", lineHeight: 1.05, ...stroke(13, "#3a2300") }}>QUANTO VOCÊ</span>
      <span style={{ fontFamily: FONT, fontSize: 104, color: "#ffd400", lineHeight: 1.05, ...stroke(13, "#3a2300") }}>GASTA NO BANHO?</span>
      <span style={{ fontFamily: FONT, fontSize: 78, color: "#ffffff", lineHeight: 1.3, ...stroke(11) }}>COMENTA AÍ</span>
    </div>
  );
};

export const EP: Episode = {
  SHOTS, DYN, WORKER, COSTUME: COSTUMES.mep, HUD: hud, World, SFX, EXPOSURE: [], CUTS: CUTS10,
  ENV: { bg: "#9fd0ff", fog: "#f3e6c8", fogNear: 120, fogFar: 520, hemiSky: "#eef6ff", hemiGround: "#c9a06a", hemiI: 1.25, sun: "#fff3dc", sunI: 2.5 },
};
