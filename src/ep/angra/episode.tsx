// Episódio «angra» (Mundo em Peças, seg 07/12): a água em volta do urânio passa de 300 graus e não ferve; três águas.
// Todos os planos ficam parados no mundo; o último devolve o primeiro quadro (o Short recomeça na mesma imagem).
import type { Shot } from "../../toy/cam";
import { CamState } from "../../toy/cam";
import type { Episode } from "../../toy/episode";
import { HudData, count } from "../../toy/hud";
import { V3, lerp, sstep } from "../../toy/kit";
import type { WorkerState } from "../../toy/story";
import { COSTUMES } from "../../toy/worker";
import { find } from "../../toy/cues";
import { CUTS, SFX, T } from "./cues";
import { MAG, SG, TH, VES, World } from "./world";

type R = [number, V3, V3, V3, V3, number, number, string];
const SEAZ = -8.6;
const HOOK: [V3, V3] = [[0.7, 4.3, 6.0], [0.15, 1.8, -0.9]];
const ROWS: R[] = [
  [0, HOOK[0], HOOK[1], [0.66, 4.2, 5.75], [0.15, 1.8, -0.9], 46, 45, "gancho: o vaso em corte, as varetas acesas na água laranja; o termômetro passa de 100 e para em 320"],
  [T.apertada, [MAG[0], 1.9, 6.2], [MAG[0], 1.9, 0], [MAG[0], 1.9, 5.6], [MAG[0], 1.9, 0], 44, 44, "a lupa: a vareta, as setas apertando, a bolha esmagada, a panela chiando"],
  [T.tubinhos, [SG[0] + 0.15, 1.35, SG[2] + 2.5], [SG[0], 1.25, SG[2]], [SG[0] + 0.2, 1.95, SG[2] + 2.6], [SG[0], 1.75, SG[2]], 42, 42, "o gerador de vapor: a água laranja nos tubinhos; a água azul em volta ferve"],
  [T.vapor, [TH[0] - 0.2, 2.7, TH[2] + 3.6], [TH[0] - 0.1, 1.2, TH[2]], [TH[0] + 0.2, 2.6, TH[2] + 3.3], [TH[0] + 0.3, 1.2, TH[2]], 46, 45, "a turbina girando no vapor; o gerador"],
  [T.depois, [TH[0] - 1.9, 1.45, TH[2] + 2.4], [TH[0] - 0.5, 0.5, TH[2]], [TH[0] - 1.75, 1.35, TH[2] + 2.2], [TH[0] - 0.5, 0.5, TH[2]], 46, 45, "o condensador: o vapor nos tubos gelados do mar vira água e volta"],
  [T.leva, [6.9, 2.3, -6.4], [4.5, 0.1, -10.1], [6.8, 2.2, -6.6], [4.5, 0.1, -10.1], 46, 45, "a água do mar volta mais morna para a baía"],
  [T.tres, [2.0, 7.6, 6.0], [1.8, 0.6, -3.9], [1.95, 7.45, 5.8], [1.8, 0.6, -3.9], 50, 50, "a usina inteira de cima: as três águas acendem uma por vez"],
  [T.nunca, [2.6, 6.2, 4.2], [2.6, 1.2, -4.2], HOOK[0], HOOK[1], 50, 46, "da turbina de volta à cúpula, até o primeiro quadro"],
];
const linCam = (i: number) => (t: number): CamState => {
  const r = ROWS[i], last = i === ROWS.length - 1, t1 = last ? T.end : ROWS[i + 1][0], x = Math.min(1, Math.max(0, (t - r[0]) / (t1 - r[0])));
  const u = last ? sstep(x) : 0.6 * (sstep(x) * 0.6 + 0.4 * x); // ponytail: 60% do deslocamento planejado (calma); o último vai até o fim para emendar
  const Lr = (a: V3, b: V3): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
  return { pos: Lr(r[1], r[3]), look: Lr(r[2], r[4]), fov: lerp(r[5], r[6], u), roll: 0 };
};
// o voo de volta em dois lances (crítico 3): em «reator» a câmera já está parada no vaso, com as varetas no centro
//   (antes o centro era o gerador de vapor e o reator só entrava em 34,7 s); depois desliza até o 1º quadro
const RE: [V3, V3] = [[VES[0] + 0.3, 4.4, VES[2] + 4.9], [VES[0], 1.0, VES[2] - 0.1]];
const tTu = find("a turbina nunca"), tRe = find("pelo reator") + 0.18 - 0.05, tSai = tRe + 0.65; // turbina em «a turbina», gerador em «nunca passou», vaso em «reator»
const voltaCam = (t: number): CamState => {
  const r = ROWS[ROWS.length - 1], L = (a: V3, b: V3, u: number): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
  if (t < tRe) { const u = 0.12 * Math.min(1, (t - r[0]) / (tTu - r[0])) + 0.88 * sstep(Math.max(0, (t - tTu) / (tRe - tTu))); return { pos: L(r[1], RE[0], u), look: L(r[2], RE[1], u), fov: lerp(r[5], 46, u), roll: 0 }; }
  const u = sstep(Math.min(1, Math.max(0, (t - tSai) / (T.end - tSai))));
  return { pos: L(RE[0], HOOK[0], u), look: L(RE[1], HOOK[1], u), fov: 46, roll: 0 };
};
const SHOTS: Shot[] = ROWS.map((r, i): Shot => ({ name: r[7], t0: r[0], keys: [], fn: i === ROWS.length - 1 ? voltaCam : linCam(i) }));
const DYN = [0, 0.08, 0.08, 0.08, 0.08, 0.08, 0.08, 0.08, 0.08, 0.08, 0]; // câmera na mão leve: no gramado cheio de detalhe, 0,2 dobrava a régua de movimento

const WORKER: [number, WorkerState][] = [[0, { p: [-40, 0, -40], yaw: 0, pose: "idle", scale: 1 }]];

// termômetro do gancho: começa em 100 e para em 320; no fim a pílula volta só no último instante, já em 100 (o 1º quadro).
// Nunca mostra a primeira água abaixo de 100: ela não fica abaixo de ~290 °C (conferente, 01/12)
const temp = (t: number) => (t >= T.end - 0.5 ? "100" : count(t, 0, 1.0, 100, 320));
const hud: HudData = {
  pills: [
    { a: -0.4, b: T.apertada - 0.1, label: "ÁGUA:", value: (t) => `${temp(t)} °C`, y: 620, hi: true, tone: "orange" },
    { a: T.end - 0.4, b: T.end + 0.4, label: "ÁGUA:", value: (t) => `${temp(t)} °C`, y: 620, hi: true, tone: "orange" },
    { a: T.cem, b: T.tubinhos - 0.1, label: "PRESSÃO:", value: (t) => `+${count(t, T.cem, T.cem + 0.8, 1, 100)}× A PANELA`, y: 220, hi: true, tone: "gold" },
    { a: T.tres + 0.05, b: T.nunca - 0.1, label: "3 ÁGUAS", value: () => "NÃO SE MISTURAM", y: 220, hi: true, tone: "blue" },
  ],
  titles: [{ a: T.naoFerve - 0.05, text: "E NÃO FERVE.", size: 96, len: T.apertada - T.naoFerve - 0.1 }],
  alerts: [], rewinds: [], crosses: [], stamps: [],
  reward: { a: 9999, len: 0, top: "", big: () => "", sub: "" },
};

export const EP: Episode = {
  SHOTS, DYN, WORKER, COSTUME: COSTUMES.mep, HUD: hud, World, SFX, EXPOSURE: [], CUTS,
  ENV: { bg: "#9fd0ff", fog: "#cfe6f7", fogNear: 40, fogFar: 160, hemiSky: "#f6f2ea", hemiGround: "#5d6b4a", hemiI: 1.3, sun: "#fff3dc", sunI: 1.6 },
};
