// Episódio «teto» (Mundo em Peças, sáb 05/12): o teto estufado foi empurrado pelo ferro enferrujado lá de dentro.
// Todos os planos ficam parados no mundo; o último devolve o primeiro quadro (o Short recomeça na mesma imagem).
import type { Shot } from "../../toy/cam";
import { CamState } from "../../toy/cam";
import type { Episode } from "../../toy/episode";
import { HudData } from "../../toy/hud";
import { V3, lerp, sstep } from "../../toy/kit";
import type { WorkerState } from "../../toy/story";
import { COSTUMES } from "../../toy/worker";
import { CUTS, SFX, T } from "./cues";
import { LAB, MAG, World } from "./world";

// [t0, pos0, look0, pos1, look1, fov0, fov1, nome]. «ar» e «pintar» começam onde o plano anterior termina (60% do
// deslocamento): continuam sem corte
type R = [number, V3, V3, V3, V3, number, number, string];
const [LX, LZ, MX, MZ] = [LAB[0], LAB[2], MAG[0], MAG[2]];
const HOOK: [V3, V3] = [[0.9, 1.7, 3.6], [0.4, 2.25, -0.2]]; // o banheiro: o teto manchado, a casca pendurada, o ferro com nervuras e o chuveiro (o crítico pediu o chuveiro no 1º quadro)
const ROWS: R[] = [
  [0, HOOK[0], HOOK[1], [0.88, 1.72, 3.45], [0.4, 2.27, -0.2], 50, 49, "gancho: o banheiro, o teto estufado, a casca pendurada, o ferro gordo de ferrugem no corte"],
  [T.dentro, [LX, 3.05, LZ + 8.6], [LX, 3.1, LZ], [LX, 3.1, LZ + 7.9], [LX, 3.1, LZ], 44, 44, "corte grande entre dois tocos de azulejo: a barra limpa no concreto rosado, a aura azul"],
  [T.ar, [LX, 3.08, LZ + 8.18], [LX, 3.1, LZ], [LX - 0.2, 1.55, LZ + 7.4], [LX, 2.6, LZ], 44, 45, "o ar entra por baixo; o cinza sobe e chega na barra; umidade; a barra começa a enferrujar"],
  [T.chegando, [0.75, 1.95, 2.9], [0.25, 2.45, 0.9], [0.72, 1.98, 2.75], [0.25, 2.45, 0.9], 42, 41, "de volta ao teto: a mancha cresce, uma gota se forma na linha do ferro, a ponta do ferro no corte escurece"],
  [T.ferrugem, [LX, 3.35, LZ + 5.2], [LX, 3.15, LZ], [LX + 0.35, 3.3, LZ + 4.5], [LX, 3.15, LZ], 42, 40, "a ferrugem cresce em volta da barra, além do anel branco (o tamanho antigo)"],
  [T.presa, [0.62, 2.25, 2.35], [0.3, 2.62, 1.2], [0.58, 2.28, 2.2], [0.3, 2.62, 1.2], 40, 39, "de volta ao teto: no corte da beira, setas saem do ferro e a casca dá um tranco"],
  [T.basta, [MX + 0.05, 2.55, MZ + 8.5], [MX + 0.05, 2.55, MZ], [MX + 0.05, 2.5, MZ + 8.0], [MX + 0.05, 2.5, MZ], 40, 40, "a lupa: o corte grande em miniatura e a janela ampliada da borda da barra; a camada, o papel ao lado; incha e racha para baixo"],
  [T.reta, [1.2, 1.0, 2.6], [0.3, 2.6, 0.2], [1.15, 1.05, 2.45], [0.3, 2.6, 0.2], 48, 47, "o teto de baixo: a rachadura reta na linha do ferro; a casca estufa e cai"],
  [T.pintar, [1.17, 1.03, 2.51], [0.3, 2.6, 0.2], [1.25, 1.15, 2.55], [0.3, 2.55, 0.3], 47.4, 47, "o rolo pinta por cima; a tinta estufa de novo e racha"],
  [T.certo, [LX + 0.25, 3.15, LZ + 5.0], [LX + 0.1, 3.05, LZ], [LX + 0.2, 3.2, LZ + 4.1], [LX + 0.15, 3.15, LZ], 40, 34, "o conserto no corte grande: a casca solta sai, a ferrugem some, o paquímetro fecha na barra"],
  [T.proxima, [1.6, 1.6, 6.2], [0.1, 2.2, 0], HOOK[0], HOOK[1], 56, 50, "o banheiro de longe, chegando no primeiro quadro"],
];
const linCam = (i: number) => (t: number): CamState => {
  const r = ROWS[i], last = i === ROWS.length - 1, t1 = last ? T.end : ROWS[i + 1][0], x = Math.min(1, Math.max(0, (t - r[0]) / (t1 - r[0])));
  const u = last ? sstep(x) : 0.6 * (sstep(x) * 0.6 + 0.4 * x); // ponytail: 60% do deslocamento planejado (calma); o último vai até o fim para emendar
  const Lr = (a: V3, b: V3): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
  return { pos: Lr(r[1], r[3]), look: Lr(r[2], r[4]), fov: lerp(r[5], r[6], u), roll: 0 };
};
const SHOTS: Shot[] = ROWS.map((r, i): Shot => ({ name: r[7], t0: r[0], keys: [], fn: linCam(i) }));
const DYN = [0, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0]; // uma por janela da régua (WINS, 11): sem tremor na 1ª e na última, o último quadro é o primeiro

const WORKER: [number, WorkerState][] = [[0, { p: [-40, 0, -40], yaw: 0, pose: "idle", scale: 1 }]]; // ninguém em cena

const hud: HudData = {
  // números de videos/mep-shorts/e25-teto/FONTES.md (A1, A11, A22, A18); o texto da tela usa as palavras da fala
  pills: [
    { a: T.quimica, b: T.ar - 0.1, label: "O CONCRETO", value: () => "PROTEGE O FERRO", y: 220, hi: true, tone: "green" },
    { a: T.duas, b: T.presa - 0.1, label: "FERRUGEM:", value: () => "2 A 6× O ESPAÇO", y: 220, hi: true, tone: "red" },
    { a: T.papel + 0.3, b: T.rachar - 0.05, label: "CAMADA", value: () => "MAIS FINA QUE PAPEL", y: 220, hi: true, tone: "gold" },
    { a: T.ver, b: T.proxima - 0.1, label: "VER QUANTO", value: () => "O FERRO PERDEU", y: 220, hi: true, tone: "dark" },
  ],
  titles: [{ a: -0.4, text: "TETO PODRE?", size: 96, len: T.dentro - 0.1 + 0.4 }, { a: T.end - 0.75, text: "TETO PODRE?", size: 96, len: 3 }], // o gancho escrito (quem vê sem som); o último quadro devolve o primeiro
  alerts: [],
  rewinds: [],
  crosses: [],
  stamps: [],
  reward: { a: 9999, len: 0, top: "", big: () => "", sub: "" },
};

export const EP: Episode = {
  SHOTS, DYN, WORKER, COSTUME: COSTUMES.mep, HUD: hud, World, SFX, EXPOSURE: [], CUTS,
  ENV: { bg: "#d6cfc2", fog: "#d6cfc2", fogNear: 60, fogFar: 200, hemiSky: "#f6eee2", hemiGround: "#6b5a4a", hemiI: 1.35, sun: "#fff0d8", sunI: 1.5 },
};
