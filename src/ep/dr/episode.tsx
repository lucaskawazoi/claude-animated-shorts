// Episódio «dr» (Mundo em Peças, dom 13/12): o DR confere a corrente que vai e a que volta; o que falta é você.
// Um ângulo novo a cada corte seco; o último plano devolve o primeiro (a mão chegando ao registro).
import type { Shot } from "../../toy/cam";
import { CamState } from "../../toy/cam";
import type { Episode } from "../../toy/episode";
import { HudData } from "../../toy/hud";
import { V3, lerp, prog } from "../../toy/kit";
import type { WorkerState } from "../../toy/story";
import { COSTUMES } from "../../toy/worker";
import { CUTS, SFX, T } from "./cues";
import { LP, QD, REG, World } from "./world";

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const HOOK: [V3, V3] = [[-0.4, 1.55, -0.05], [0.55, 1.22, -0.95]]; // do lado do braço direito: a mão no registro, o corpo atrás
type R = [number, V3, V3, V3, V3, number, string];
const ROWS: R[] = [
  [0, HOOK[0], HOOK[1], add(HOOK[0], [-0.05, 0, -0.08]), HOOK[1], 44, "gancho: a mão molhada chega ao registro de metal; o raio; o tranco"],
  [T.corta, add(QD, [0.6, 0.05, 1.3]), add(QD, [0.36, 0, 0.1]), add(QD, [0.58, 0.05, 1.2]), add(QD, [0.36, 0, 0.1]), 40, "o quadro de perto: a alavanca do DR cai com um estalo"],
  [T.quem, add(QD, [0.15, 0.1, 2.5]), add(QD, [0.1, 0, 0]), add(QD, [0.15, 0.1, 2.3]), add(QD, [0.1, 0, 0]), 44, "o quadro inteiro: a fileira de chaves e o DR, o único com botão «T», caído"],
  [T.confere, add(LP, [0, 1.7, 4.2]), add(LP, [0, 0.1, 0]), add(LP, [0, 1.6, 3.9]), add(LP, [0, 0.1, 0]), 46, "o DR por dentro: os dois fios pelo anel, a corrente indo por um e voltando pelo outro"],
  [T.defeito, [-1.7, 1.45, 1.4], [0.65, 0.95, -0.7], [-1.6, 1.4, 1.3], [0.65, 0.95, -0.7], 46, "o banheiro: o boneco no registro, a corrente amarela achando outro caminho"],
  [T.pessoa, [-0.75, 0.85, 0.75], [0.62, 0.7, -0.4], [-0.68, 0.85, 0.68], [0.62, 0.7, -0.4], 46, "de perto: a corrente desce pelo corpo até o chão molhado"],
  [T.faltou, add(LP, [0.9, 0.6, 2.7]), add(LP, [0, 0.2, 0]), add(LP, [0.85, 0.6, 2.5]), add(LP, [0, 0.2, 0]), 42, "o anel de perto: falta na volta, ele acende vermelho"],
  [T.centesimos, add(QD, [0.6, 0.05, 1.3]), add(QD, [0.36, 0, 0.1]), add(QD, [0.58, 0.05, 1.2]), add(QD, [0.36, 0, 0.1]), 40, "o DR de perto: a alavanca cai"],
  [T.aperta, add(QD, [0.8, -0.1, 1.3]), add(QD, [0.4, -0.06, 0.15]), add(QD, [0.77, -0.1, 1.22]), add(QD, [0.4, -0.06, 0.15]), 40, "o dedo aperta o «T»: a alavanca cai de novo"],
  [T.sobe, add(HOOK[0], [0.05, 0, 0.08]), HOOK[1], HOOK[0], HOOK[1], 44, "de volta ao começo: a mão chegando ao registro"],
];
const outQuad = (u: number) => 1 - (1 - u) * (1 - u);
const linCam = (i: number) => (t: number): CamState => {
  const r = ROWS[i], last = i === ROWS.length - 1, t1 = last ? T.end : ROWS[i + 1][0], x = prog(t, r[0], t1);
  const u = last ? x : outQuad(x);
  const L = (a: V3, b: V3): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
  return { pos: L(r[1], r[3]), look: L(r[2], r[4]), fov: r[5], roll: 0 };
};
const SHOTS: Shot[] = ROWS.map((r, i): Shot => ({ name: r[6], t0: r[0], keys: [], fn: linCam(i) }));
const DYN = [0, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0];
const WORKER: [number, WorkerState][] = [[0, { p: [-40, -80, -40], yaw: 0, pose: "idle", scale: 1 }]];

const hud: HudData = {
  pills: [
    { a: T.dr, b: T.confere - 0.1, label: "ESSA CHAVE:", value: () => "O DR", y: 220, hi: true, tone: "blue" },
    { a: T.vai, b: T.defeito - 0.1, label: "VAI:", value: () => "30 A", y: 220, hi: true, tone: "red" },
    { a: T.volta, b: T.defeito - 0.1, label: "VOLTA:", value: () => "30 A", y: 350, hi: true, tone: "blue" },
    { a: T.faltou, b: T.centesimos - 0.1, label: "VOLTA:", value: () => "29,98 A", y: 220, hi: true, tone: "blue" }, // falta ≈ 20 mA: o DR desliga entre 15 e 30 mA (FONTES.md)
    { a: T.trinta, b: T.centesimos - 0.1, label: "PRA ELE:", value: () => "30 mA JÁ BASTA", y: 330, hi: true, tone: "red" }, // «FALTOU: 30 mA» repunha o engano que o conferente tirou (leitor isolado, 07/12)
    { a: T.seis, b: T.sobe - 0.1, label: "TESTE:", value: () => "A CADA 6 MESES", y: 220, hi: true, tone: "gold" },
  ],
  titles: [{ a: T.corta, text: "CORTA SOZINHA.", size: 92, len: T.quem - T.corta - 0.1 }],
  alerts: [], rewinds: [], crosses: [], stamps: [],
  reward: { a: 9999, len: 0, top: "", big: () => "", sub: "" },
};

export const EP: Episode = {
  SHOTS, DYN, WORKER, COSTUME: COSTUMES.mep, HUD: hud, World, SFX, EXPOSURE: [], CUTS,
  ENV: { bg: "#10182e", fog: "#141c36", fogNear: 30, fogFar: 140, hemiSky: "#f4f2ff", hemiGround: "#4a4a5a", hemiI: 1.4, sun: "#fff6e6", sunI: 1.7 },
};
