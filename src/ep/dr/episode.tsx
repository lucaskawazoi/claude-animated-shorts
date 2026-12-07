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
import { LP, QD, REG, SHW, World } from "./world";

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const HOOK: [V3, V3] = [[-0.5, 1.85, 0.3], [0.55, 1.72, -0.95]]; // do lado do braço direito: a ducha no alto e a mão no registro (crítico 1)
type R = [number, V3, V3, V3, V3, number, string];
const ROWS: R[] = [
  [0, HOOK[0], HOOK[1], add(HOOK[0], [0.05, -0.02, -0.08]), HOOK[1], 44, "gancho: a ducha no alto, a mão chega ao registro em «encosta»; raio e tranco crescendo até o corte"],
  [T.corta, add(QD, [0.6, -0.1, 1.3]), add(QD, [0.36, -0.12, 0.1]), add(QD, [0.58, -0.1, 1.2]), add(QD, [0.36, -0.12, 0.1]), 40, "o DR de perto: em «corta» a alavanca cai com um estalo"],
  [T.quem, add(QD, [0.3, 0.1, 2.9]), add(QD, [0.3, 0, 0]), add(QD, [0.3, 0.1, 2.7]), add(QD, [0.3, 0, 0]), 44, // o DR longe da borda direita, onde o celular põe curtir/comentar (crítico 5)
    "o quadro inteiro: em «essa chave» o DR acende uma moldura amarela"],
  [T.botao, add(QD, [0.62, -0.25, 0.95]), add(QD, [0.42, -0.2, 0.15]), add(QD, [0.6, -0.25, 0.88]), add(QD, [0.42, -0.2, 0.15]), 40, "o botão «T» de perto, pulsando"],
  [T.confere, add(LP, [0, 1.7, 4.2]), add(LP, [0, 0.1, 0]), add(LP, [0, 1.6, 3.9]), add(LP, [0, 0.1, 0]), 46, "o DR por dentro: os dois fios pelo anel, vai e volta"],
  [T.iguais, add(LP, [-1.6, 0.9, 3.2]), add(LP, [0, 0.2, 0]), add(LP, [-1.5, 0.85, 3.0]), add(LP, [0, 0.2, 0]), 44, "de lado: as duas correntes iguais"],
  [T.defeito, [-0.45, 2.35, 0.45], [0.62, 1.05, -0.85], [-0.4, 2.3, 0.38], [0.62, 1.05, -0.85], 48, "o banheiro: a mão no registro; a corrente amarela nasce no registro"],
  [T.pessoa, [-0.75, 0.75, 0.75], [0.62, 0.5, -0.4], [-0.68, 0.75, 0.68], [0.62, 0.5, -0.4], 46, "de perto: a corrente desce pelo corpo até o chão molhado"],
  [T.faltou, add(LP, [0.9, 0.6, 2.7]), add(LP, [0, 0.2, 0]), add(LP, [0.85, 0.6, 2.5]), add(LP, [0, 0.2, 0]), 42, "o anel de perto: o VOLTA desce, o anel acende vermelho"],
  [T.trinta, add(LP, [-0.6, -0.9, 2.2]), add(LP, [0, 0.3, 0]), add(LP, [-0.55, -0.85, 2.05]), add(LP, [0, 0.3, 0]), 42, "de baixo: o anel vermelho pulsando"],
  [T.mil, [SHW[0] - 0.9, SHW[1] + 0.05, SHW[2] + 1.5], add(SHW, [0, 0.12, 0]), [SHW[0] - 0.85, SHW[1] + 0.05, SHW[2] + 1.4], add(SHW, [0, 0.12, 0]), 44, "o chuveiro: 30 A; pro DR, 0,03 A já basta"],
  [T.centesimos, add(QD, [0.6, -0.1, 1.3]), add(QD, [0.36, -0.12, 0.1]), add(QD, [0.58, -0.1, 1.2]), add(QD, [0.36, -0.12, 0.1]), 40, "o DR de perto: a alavanca cai"],
  [T.aperta, add(QD, [0.45, -0.18, 1.1]), add(QD, [0.42, -0.14, 0.1]), add(QD, [0.44, -0.18, 1.04]), add(QD, [0.42, -0.14, 0.1]), 40, "a mão do boneco aperta o «T»: a alavanca cai de novo"],
  [T.tem, add(QD, [-0.1, 0.05, 2.7]), add(QD, [0.3, 0, 0]), add(QD, [-0.05, 0.05, 2.55]), add(QD, [0.3, 0, 0]), 44, "o quadro inteiro: só a alavanca do DR caída (crítico 3: 3 s parados depois do teste)"],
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
    { cut: true, a: T.chave, b: T.confere, label: "ESSA CHAVE:", value: () => "O DR", y: 220, hi: true, tone: "blue" },
    { cut: true, a: T.vai, b: T.defeito, label: "VAI:", value: () => "30 A", y: 220, hi: true, tone: "red" },
    { cut: true, a: T.volta, b: T.defeito, label: "VOLTA:", value: () => "30 A", y: 350, hi: true, tone: "blue" },
    { cut: true, a: T.faltou, b: T.mil, label: "VAI:", value: () => "30 A", y: 220, hi: true, tone: "red" },
    { cut: true, a: T.faltou, b: T.mil, label: "VOLTA:", value: (t) => (t < T.tiquinho ? "30 A" : "29,95 A"), y: 350, hi: true, tone: "blue" },
    { cut: true, a: T.tiquinho, b: T.mil, label: "FALTA:", value: () => "0,05 A = 50 mA", y: 480, hi: true, tone: "red" },
    { cut: true, a: T.trinta, b: T.mil, label: "PRA ELE:", value: () => "30 mA JÁ BASTA", y: 610, hi: true, tone: "red" },
    { cut: true, a: T.mil + 0.05, b: T.centesimos, label: "CHUVEIRO:", value: () => "30 A", y: 220, hi: true, tone: "red" },
    { cut: true, a: T.mil + 0.4, b: T.centesimos, label: "PRO DR:", value: () => "0,03 A JÁ BASTA", y: 350, hi: true, tone: "blue" }, // «FALTOU: 30 mA» repunha o engano que o conferente tirou (leitor isolado, 07/12)
    { cut: true, a: T.seis, b: T.sobe, label: "TESTE:", value: () => "A CADA 6 MESES", y: 220, hi: true, tone: "gold" },
  ],
  titles: [{ a: T.cortaW, text: "CORTA SOZINHA.", size: 92, len: T.quem - T.cortaW - 0.1 }],
  alerts: [], rewinds: [], crosses: [], stamps: [],
  reward: { a: 9999, len: 0, top: "", big: () => "", sub: "" },
};

export const EP: Episode = {
  SHOTS, DYN, WORKER, COSTUME: COSTUMES.mep, HUD: hud, World, SFX, EXPOSURE: [], CUTS,
  CAPY: (t) => (t < T.corta || t >= T.sobe ? 1175 : 1325), // no gancho a legenda subia em cima do registro e do raio (crítico 4)
  ENV: { bg: "#10182e", fog: "#141c36", fogNear: 30, fogFar: 140, hemiSky: "#f4f2ff", hemiGround: "#4a4a5a", hemiI: 1.4, sun: "#fff6e6", sunI: 1.7 },
};
