// Episódio «sauva» (Mundo em Peças, qua 09/12): a saúva corta folha e não come; o formigueiro é uma horta de fungo;
// a tanajura leva na boca uma muda da horta da mãe. Um ângulo novo a cada corte seco; o último plano devolve o primeiro.
import type { Shot } from "../../toy/cam";
import { CamState } from "../../toy/cam";
import type { Episode } from "../../toy/episode";
import { HudData, count } from "../../toy/hud";
import { V3, lerp, prog } from "../../toy/kit";
import type { WorkerState } from "../../toy/story";
import { COSTUMES } from "../../toy/worker";
import { CUTS, SFX, T } from "./cues";
import { HL, LC, NS, QH, QUEEN_FLY, World, tCut } from "./world";

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const HOOK: [V3, V3] = [add(HL, [-0.1, 0.2, 2.45]), add(HL, [-0.1, 0.03, -0.05])]; // a formiga no meio do quadro: a legenda fica abaixo dela
const MOUNT: V3 = [-0.6, 0, -0.45];
type R = [number, V3, V3, V3, V3, number, string];
// [início, pos de, olha de, pos até, olha até, fov, o que se vê]
const ROWS: R[] = [
  [0, HOOK[0], HOOK[1], add(HOOK[0], [0, -0.01, -0.08]), HOOK[1], 42, "gancho: de noite, a saúva serrando a ponta da folha; o pedaço solta e sobe feito vela"],
  [T.leva, [1.35, 1.25, 3.1], [-0.1, -0.15, -0.3], [1.2, 1.1, 2.8], [-0.1, -0.15, -0.3], 46, "o carreiro: folhas descendo o caule, pelo chão até o monte e, na face em corte, túnel abaixo"],
  [T.la, add(LC, [0.1, 1.45, 1.8]), add(LC, [0.1, 0.08, 0]), add(LC, [0.1, 1.35, 1.65]), add(LC, [0.1, 0.08, 0]), 44, "a câmara de perto: três formigas mastigam o pedaço, que encolhe e vira pasta"],
  [T.plantam, add(LC, [0.75, 1.25, 1.2]), add(LC, [0.15, -0.12, 0.1]), add(LC, [0.7, 1.15, 1.1]), add(LC, [0.15, -0.12, 0.1]), 44, "de cima: a formiga traz a bolinha branca, e os tufos do fungo brotam em cima da pasta"],
  [T.horta, [0.15, -1.6, 9.6], [0.15, -1.75, 0], [0.15, -1.6, 9.2], [0.15, -1.75, 0], 46, "o formigueiro inteiro em corte, monte abaixo das pílulas: câmaras com a horta branca"],
  [T.adubo, [1.05, -1.72, 1.55], [0.95, -2.0, 0], [1.0, -1.74, 1.4], [0.95, -2.0, 0], 44, "uma câmara de perto: folha verde por baixo, fungo branco por cima, formiga comendo"],
  [T.sem, [0.15, -1.6, 9.4], [0.15, -1.75, 0], [0.15, -1.6, 9.0], [0.15, -1.75, 0], 46, "o formigueiro inteiro de novo: com fome, as hortas ficam cinza e tudo para"],
  [T.porIsso, add(MOUNT, [0.95, 0.6, 1.9]), add(MOUNT, [0.05, 0.5, 0]), add(MOUNT, [0.85, 0.6, 1.75]), add(MOUNT, [0.05, 0.55, 0]), 44, "o monte de terra: a tanajura sai do buraco, de asas"],
  [T.voando, add(MOUNT, [0.6, 0.15, 2.4]), add(MOUNT, [0.3, 1.8, 0]), add(MOUNT, [0.6, 0.15, 2.4]), add(MOUNT, [0.3, 1.8, 0]), 44, "de baixo: a tanajura voa contra a lua"],
  [T.boca, add(QH, [2.0, 0.95, 3.3]), add(QH, [0.8, 0.42, 0]), add(QH, [1.9, 0.9, 3.05]), add(QH, [0.8, 0.42, 0]), 40, "a cabeça da tanajura de perto: a bolinha branca na boca"],
  [T.cava, add(NS, [0.25, -0.35, 2.9]), add(NS, [0.2, -0.55, 0]), add(NS, [0.2, -0.38, 2.7]), add(NS, [0.15, -0.6, 0]), 46, "o chão novo em corte: ela pousa, perde as asas e cava"],
  [T.cospe, add(NS, [-0.1, -1.3, 2.5]), add(NS, [-0.1, -1.5, 0]), add(NS, [-0.1, -1.3, 2.35]), add(NS, [-0.1, -1.5, 0]), 44, "a câmara nova: ela cospe a muda, que cresce; os ovos; a entrada se fecha"],
  [T.filha, add(NS, [0.6, -1.2, 1.8]), add(NS, [0.15, -1.5, 0]), add(NS, [0.55, -1.2, 1.65]), add(NS, [0.15, -1.5, 0]), 44, "nasce a primeira filha, do lado da horta"],
  [T.sobe, add(HOOK[0], [0.02, 0.08, 0.3]), add(HOOK[1], [0, 0.04, 0]), add(HOOK[0], [0.01, 0.04, 0.12]), add(HOOK[1], [0, 0.02, 0]), 42, "a filha sobe o caule da erva até a folha"],
  [tCut, HOOK[0], HOOK[1], HOOK[0], HOOK[1], 42, "corte seco: ela já serrando, o primeiro quadro"],
];
const outQuad = (u: number) => 1 - (1 - u) * (1 - u);
const linCam = (i: number) => (t: number): CamState => {
  const r = ROWS[i], last = i === ROWS.length - 1, t1 = last ? T.end : ROWS[i + 1][0], x = prog(t, r[0], t1);
  const u = last ? x : outQuad(x); // um empurrão curto e seco no começo do plano; o último chega ao 1º quadro no fim
  const L = (a: V3, b: V3): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
  if (r[0] === T.voando) { const q = QUEEN_FLY(t); return { pos: r[1], look: [lerp(r[2][0], q[0], 0.7), q[1], lerp(r[2][2], q[2], 0.7)], fov: r[5], roll: 0 }; } // segue a tanajura
  return { pos: L(r[1], r[3]), look: L(r[2], r[4]), fov: r[5], roll: 0 };
};
const SHOTS: Shot[] = ROWS.map((r, i): Shot => ({ name: r[6], t0: r[0], keys: [], fn: linCam(i) }));
const DYN = [0, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0];

const WORKER: [number, WorkerState][] = [[0, { p: [-40, -80, -40], yaw: 0, pose: "idle", scale: 1 }]];

const hud: HudData = {
  pills: [
    { a: T.adubo, b: T.sem - 0.1, label: "FOLHA:", value: () => "ADUBO", y: 220, hi: true, tone: "green" },
    { a: T.comida, b: T.sem - 0.1, label: "FUNGO:", value: () => "COMIDA", y: 330, hi: true, tone: "gold" },
    { a: T.fome, b: T.porIsso - 0.1, label: "SEM HORTA:", value: () => "FOME", y: 220, hi: true, tone: "red" },
    { a: T.mae - 0.1, b: T.cava - 0.1, label: "NA BOCA:", value: () => "A HORTA DA MÃE", y: 220, hi: true, tone: "gold" },
    { a: T.fechada, b: T.filha - 0.05, label: "SOZINHA:", value: (t) => `DIA ${count(t, T.fechada + 0.1, T.filha - 0.1, 1, 60)}`, y: 1180, hi: true, tone: "orange" }, // na terra abaixo da câmara (em cima, tampava o túnel)
  ],
  titles: [{ a: T.naoCome - 0.05, text: "E NÃO COME A FOLHA.", size: 84, len: T.leva - T.naoCome - 0.1 }], // a fala diz «nenhum pedaço»: ela bebe a seiva (FONTES.md)
  alerts: [], rewinds: [], crosses: [], stamps: [],
  reward: { a: 9999, len: 0, top: "", big: () => "", sub: "" },
};

export const EP: Episode = {
  SHOTS, DYN, WORKER, COSTUME: COSTUMES.mep, HUD: hud, World, SFX, EXPOSURE: [], CUTS,
  ENV: { bg: "#0b1430", fog: "#101b40", fogNear: 30, fogFar: 140, hemiSky: "#cdd8ff", hemiGround: "#6b4326", hemiI: 1.35, sun: "#f1f4ff", sunI: 1.75 },
};
