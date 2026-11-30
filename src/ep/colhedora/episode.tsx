// Episódio «colhedora» (MEP28): por que a colhedora de cana joga cana fora junto com a palha.
// Câmera: a maioria dos planos é presa à máquina (que anda devagar); os marcados «abs» ficam parados no mundo.
// Operário calado (escala e reação); painel sem carimbo de bordão e sem recompensa (caminho dos explicadores, alavanca 1).
import type { Shot } from "../../toy/cam";
import { CamState } from "../../toy/cam";
import type { Episode } from "../../toy/episode";
import React from "react";
import { FONT, HudData, pop, stroke, win } from "../../toy/hud";
import { V3, lerp, sstep } from "../../toy/kit";
import type { WorkerState } from "../../toy/story";
import { COSTUMES } from "../../toy/worker";
import { CUTS10, SFX, T } from "./cues";
import { DUART, LAND, MX, S0, World, rpmAt } from "./world";

// [t0, pos0, look0, pos1, look1, fov0, fov1, abs, nome]
type R = [number, V3, V3, V3, V3, number, number, boolean, string];
const XP = MX(T.porIsso) - 9; // onde fica o close da palhada (mundo)
const DZ = DUART[2] + 1.6; // centro do quadro de Duartina (de cima): canteiro de 800 em cima, de 1.100 embaixo
const HOOK_POS: V3 = [-9.4, 7.5, 14], HOOK_LOOK: V3 = [0.1, 0.8, 2.0]; // 1º quadro (o último volta a ele, preso à máquina)
const ROWS: R[] = [
  [0, HOOK_POS, HOOK_LOOK, [-7.9, 6.0, 12.5], [-0.8, 0.2, 3.6], 56, 52, true, "gancho em 3/4: a colhedora no canavial, o capô soltando palha e uma lasca que cai ao lado do operário"],
  [T.segue, [12, 3.8, 9.5], [6.2, 2.0, 0.4], [11.4, 3.7, 9.0], [6.2, 2.0, 0.4], 48, 46, false, "a frente da máquina e o pé destacado no terço do meio"],
  [T.tres, [S0 + 6.2, 2.8, 13.0], [S0 + 1.0, 2.5, 0.6], [S0 + 5.9, 2.8, 12.3], [S0 + 1.0, 2.5, 0.6], 44, 42, true, "o pé de cana ao lado do operário"],
  [T.discos, [8.2, 1.9, 4.4], [4.4, 0.35, 0], [8.0, 1.8, 4.1], [4.4, 0.3, 0], 50, 48, false, "os dois discos girando; em «rente ao chão» o pé tomba e fica o toco"],
  [T.naoCabem, [-7.4, 10.5, -12.5], [-7.6, 0.8, -5.2], [-7.4, 10.2, -12.0], [-7.6, 0.8, -5.2], 50, 48, false, "do outro lado da carreta: a cana inteira não cabe"],
  [T.rolos, [3.2, 3.2, 8.0], [2.4, 1.3, 0], [2.9, 3.2, 7.5], [2.3, 1.3, 0], 46, 44, false, "os rolos puxam o talo"],
  [T.picador, [1.0, 3.0, 6.2], [0.3, 1.9, 0], [0.8, 3.0, 5.8], [0.2, 1.9, 0], 44, 42, false, "o talo passa entre os tambores do picador"],
  [T.palmo, [-0.7, 3.6, 2.4], [-1.15, 1.5, 0.45], [-0.75, 3.4, 2.2], [-1.15, 1.5, 0.45], 44, 42, false, "a mão aberta mede o tolete"],
  [T.toletes, [0.0, 3.0, 6.0], [-0.9, 1.6, 0], [-0.2, 3.0, 5.6], [-1.0, 1.6, 0], 44, 42, false, "os toletes caem na câmara"],
  [T.folhaJunto, [-0.4, 2.8, 3.6], [-1.4, 1.8, 0.3], [-0.6, 2.8, 3.3], [-1.4, 1.8, 0.3], 44, 42, false, "as folhas verdes no meio dos toletes"],
  [T.acucar, [-0.5, 2.2, 1.9], [-1.2, 1.5, 0.5], [-0.55, 2.1, 1.7], [-1.2, 1.5, 0.5], 40, 38, false, "um tolete aberto: o açúcar fica no talo"],
  [T.moagem, [-2.8, 8.8, -8.8], [-7.6, 1.6, -5.8], [-3.0, 8.6, -8.6], [-7.6, 1.6, -5.8], 46, 44, false, "a carga na carreta com folha misturada"],
  [T.ventilador, [0.2, 5.6, 7.8], [-1.5, 4.2, 0], [0.0, 5.7, 7.4], [-1.6, 4.3, 0], 44, 42, false, "o ventilador puxa: a folha sobe"],
  [T.pesado, [-2.6, 3.6, 8.2], [-3.6, 2.4, -0.6], [-3.4, 5.0, 8.6], [-5.4, 3.8, -1.8], 48, 48, false, "o tolete cai no elevador e vai à carreta"],
  [T.extrator, [-9, 7.5, 13], [-1.5, 3.8, 0], [-8.6, 7.4, 12.4], [-1.5, 3.8, 0], 50, 48, false, "a máquina de trás, o extrator aceso"],
  [T.forte, [0.4, 5.6, 7.0], [-1.5, 4.5, 0], [0.2, 5.6, 6.6], [-1.5, 4.5, 0], 42, 40, false, "o ventilador acelera (as pás borram)"],
  [T.limpa, [-2.8, 8.8, -8.8], [-7.6, 1.6, -5.8], [-3.0, 8.6, -8.6], [-7.6, 1.6, -5.8], 46, 44, false, "a mesma carreta, agora com a carga limpa"],
  [T.pedacinhos, [0.8, 3.8, 6.8], [-1.4, 3.2, 0.2], [0.6, 4.2, 6.4], [-1.4, 3.7, 0.3], 46, 44, false, "a lasca do nosso pé sobe junto com a folha"],
  [T.lascas, [1.0, 7.0, 20], [-1.8, 1.0, 3.0], [0.6, 6.7, 19.2], [-2.0, 0.8, 3.2], 52, 50, false, "a lasca sai com a palha e cai no chão"],
  [T.teste, [DUART[0], 21.9, DZ + 0.8], [DUART[0], 0, DZ], [DUART[0], 21.4, DZ + 0.75], [DUART[0], 0, DZ], 50, 50, true, "o ensaio de Duartina, de cima"],
  [T.porIsso, [-16, 2.4, 4.5], [-6, 1.2, 0], [-15.4, 2.3, 4.1], [-6, 1.2, 0], 48, 46, false, "atrás da máquina: a palhada"],
  [T.perto, [XP + 2.6, 2.6, 3.6], [XP - 0.2, 0.1, 0.4], [XP + 2.3, 2.3, 3.3], [XP - 0.2, 0.1, 0.4], 44, 40, true, "rente ao chão: lascas no meio da palha"],
  [T.curtida, [-18, 6.5, 10], [-5, 1.0, 0], [-17, 6.2, 9.4], [-5, 1.0, 0], 50, 48, false, "o canavial colhido atrás da máquina; o coração no lugar do botão"],
  [T.voce, [0.3, 5.8, 8.0], [-1.5, 4.4, 0], [1.0, 7.2, 14], [-1.5, 3.8, 0], 42, 50, false, "a pergunta: mais forte ou mais fraco?"],
  [T.lembra, HOOK_POS, HOOK_LOOK, HOOK_POS, HOOK_LOOK, 56, 56, false, "«Mas lembra:» volta ao 1º quadro (o vídeo recomeça na frase 1)"],
];
const linCam = (i: number) => (t: number): CamState => {
  const r = ROWS[i], t1 = ROWS[i + 1] ? ROWS[i + 1][0] : T.end, x = Math.min(1, Math.max(0, (t - r[0]) / (t1 - r[0]))), u = 0.6 * (sstep(x) * 0.6 + 0.4 * x); // ponytail: 60% do deslocamento planejado (calma), knob único
  const off = r[7] ? 0 : MX(t), Lr = (a: V3, b: V3): V3 => [lerp(a[0], b[0], u) + off, lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
  return { pos: Lr(r[1], r[3]), look: Lr(r[2], r[4]), fov: lerp(r[5], r[6], u), roll: 0 };
};
const SHOTS: Shot[] = ROWS.map((r, i): Shot => ({ name: r[8], t0: r[0], keys: [], fn: linCam(i) }));
const DYN = [0.22, 0.22, 0.22, 0.22, 0.22, 0.22, 0.22, 0.22, 0.22, 0.22, 0.2];

/** ponto do mundo → pixel do quadro 1080×1920 (sem o tremor de câmera, erro de poucos px) */
const toScreen = (c: CamState, p: V3): [number, number] => {
  const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const nrm = (a: V3): V3 => { const l = Math.hypot(...a); return [a[0] / l, a[1] / l, a[2] / l]; };
  const f = nrm(sub(c.look, c.pos)), r = nrm([-f[2], 0, f[0]]), u: V3 = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]];
  const d = sub(p, c.pos), z = dot(d, f), k = 1 / Math.tan((c.fov * Math.PI) / 360);
  return [540 + (dot(d, r) / z) * k * 960, 960 - (dot(d, u) / z) * k * 960];
};
/** seta da pílula do gancho até a lasca no chão */
const Seta: React.FC<{ t: number }> = ({ t }) => {
  const k = win(t, T.olha, T.segue - 0.1, 0.2); if (k <= 0) return null;
  const [x, y] = toScreen(linCam(0)(t), [LAND[0], 0.15, LAND[2]]), x0 = 540, y0 = 560;
  const L = Math.hypot(x - x0, y - y0), ux = (x - x0) / L, uy = (y - y0) / L, x1 = x - ux * 70, y1 = y - uy * 70;
  const head = `${x1},${y1} ${x1 - ux * 46 - uy * 30},${y1 - uy * 46 + ux * 30} ${x1 - ux * 46 + uy * 30},${y1 - uy * 46 - ux * 30}`;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: k }}>
      <line x1={x0} y1={y0} x2={x1 - ux * 30} y2={y1 - uy * 30} stroke="#14202b" strokeWidth={22} strokeLinecap="round" />
      <line x1={x0} y1={y0} x2={x1 - ux * 30} y2={y1 - uy * 30} stroke="#ff2d2d" strokeWidth={12} strokeLinecap="round" />
      <polygon points={head} fill="#ff2d2d" stroke="#14202b" strokeWidth={6} />
    </svg>
  );
};

const S = (p: V3, yaw: number, pose: WorkerState["pose"], o: Partial<WorkerState> = {}): WorkerState => ({ p, yaw, pose, ...o });
const AWAY: V3 = [0, 0, 80];
const HOOKW: V3 = [LAND[0] + 1.5, 0, LAND[2] - 0.04], STALKW: V3 = [S0 + 3.2, 0, 1.0];
const yawTo = (a: V3, b: V3) => Math.atan2(b[0] - a[0], b[2] - a[2]);
const WORKER: [number, WorkerState][] = [
  [0, S(HOOKW, yawTo(HOOKW, LAND), "think")],
  [T.olha - 0.1, S(HOOKW, yawTo(HOOKW, LAND), "point")], // aponta para a lasca em «Olha ali»
  [T.segue, S(AWAY, 0, "idle")], // sai de cena no corte, sem deslizar
  [T.tres, S(STALKW, -1.3, "pointHi")],
  [T.laEmbaixo, S(STALKW, -1.3, "pointLo")],
  [T.discos, S(AWAY, 0, "idle")], // sai junto com o corte para os discos (crítico, 2ª leitura)
  [T.lembra, S([HOOKW[0] + MX(T.lembra), 0, HOOKW[2]], yawTo(HOOKW, LAND), "think")], // o mesmo lugar do 1º quadro
];

const rpm = (t: number) => Math.round(rpmAt(t)).toLocaleString("pt-BR").replace(/,/g, ".");
const hud: HudData = {
  // números de videos/mep-shorts/e22-colhedora/FONTES.md; o texto da tela usa as palavras da fala (crítico 15)
  pills: [
    { a: T.olha, b: T.segue - 0.1, label: "PEDAÇO DE", value: () => "CANA", y: 440, hi: true, tone: "red" },
    { a: T.tres + 0.2, b: T.discos - 0.1, label: "PÉ DE CANA", value: () => "≈ 3 METROS", y: 440, hi: true, tone: "gold" },
    { a: T.discos + 0.2, b: T.naoCabem - 0.1, label: "DOIS DISCOS", value: () => "RENTE AO CHÃO", y: 440, hi: true, tone: "blue" },
    { a: T.caminhao + 0.1, b: T.rolos - 0.1, label: "CANA INTEIRA?", value: () => "NÃO", y: 440, hi: true, tone: "red" },
    { a: T.rolos + 0.2, b: T.picador - 0.1, label: "ROLOS", value: () => "PUXAM O TALO", y: 440, hi: true, tone: "blue" },
    { a: T.picador + 0.2, b: T.palmo - 0.05, label: "PICADOR", value: () => "CORTA EM PEDAÇOS", y: 440, hi: true, tone: "blue" },
    { a: T.palmo + 0.05, b: T.folhaJunto - 0.1, label: "TOLETE", value: () => "≈ 1 PALMO", y: 440, hi: true, tone: "gold" },
    { a: T.folhaJunto + 0.1, b: T.acucar - 0.1, label: "A FOLHA", value: () => "VEIO JUNTO", y: 440, hi: true, tone: "green" },
    { a: T.acucar + 0.1, b: T.moagem - 0.1, label: "O AÇÚCAR", value: () => "FICA NO TALO", y: 440, hi: true, tone: "gold" },
    { a: T.moagem + 0.1, b: T.ventilador - 0.1, label: "FOLHA NA CARGA", value: () => "ATRAPALHA A MOAGEM", y: 440, hi: true, tone: "red" },
    { a: T.ventilador + 0.2, b: T.leve - 0.1, label: "VENTILADOR", value: () => "PUXA O AR", y: 440, hi: true, tone: "blue" },
    { a: T.leve + 0.1, b: T.pesado - 0.1, label: "A FOLHA É LEVE", value: () => "SOBE", y: 440, hi: true, tone: "green" },
    { a: T.pesado + 0.1, b: T.extrator - 0.1, label: "O TOLETE É PESADO", value: () => "CAI", y: 440, hi: true, tone: "gold" },
    { a: T.extrator + 0.2, b: T.forte - 0.1, label: "ESSE É O", value: () => "EXTRATOR", y: 440, hi: true, tone: "blue" },
    { a: T.forte + 0.1, b: T.limpa - 0.1, label: "VENTILADOR", value: (t) => `${rpm(t)} RPM`, y: 440, hi: true, tone: "dark" },
    { a: T.limpa + 0.1, b: T.pedacinhos - 0.1, label: "CARGA", value: () => "MAIS LIMPA", y: 440, hi: true, tone: "green" },
    { a: T.lascas + 0.05, b: T.teste - 0.1, label: "LASCAS", value: () => "SOBEM COM A FOLHA", y: 240, hi: true, tone: "red" },
    { a: T.teste + 0.1, b: T.porIsso - 0.1, label: "ENSAIO EM", value: () => "DUARTINA (SP)", y: 170, hi: true, tone: "dark" },
    { a: T.oitocentas, b: T.porIsso - 0.1, label: "800 RPM", value: (t) => (t < T.trezentos - 0.05 ? "?" : "330 KG/HA"), y: 300, hi: true, tone: "blue" },
    { a: T.milcem, b: T.porIsso - 0.1, label: "1.100 RPM", value: (t) => (t < T.quinhentos - 0.05 ? "?" : "500 KG/HA"), y: 1195, hi: true, tone: "red" },
  ],
  titles: [{ a: -0.4, text: "JOGOU CANA FORA?", size: 96, len: Math.min(3.0, T.segue - 0.1) }],
  alerts: [T.moagem + 0.05],
  rewinds: [],
  crosses: [[T.caminhao + 0.05, T.rolos - 0.15]],
  stamps: [],
  reward: { a: 9999, len: 0, top: "", big: () => "", sub: "" },
  Extra: ({ t }) => <><Seta t={t} /><Coracao t={t} /><Pergunta t={t} /></>,
};

/** «sabe onde apertar»: coração pulsando onde fica o botão de curtir do Shorts (coluna da direita) */
const Coracao: React.FC<{ t: number }> = ({ t }) => {
  const k = win(t, T.curtida + 0.8, T.voce - 0.1, 0.2); if (k <= 0) return null;
  const s = pop(t, T.curtida + 0.8, 0.35) * (1 + 0.08 * Math.sin((t - T.curtida) * 9));
  return (
    <svg width={170} height={160} viewBox="0 0 100 92" style={{ position: "absolute", left: 1080 - 190, top: 1090, opacity: k, transform: `scale(${s})` }}>
      <path d="M50 88 C20 66 4 50 4 28 C4 12 16 4 28 4 C38 4 46 10 50 18 C54 10 62 4 72 4 C84 4 96 12 96 28 C96 50 80 66 50 88 Z" fill="#ff2d55" stroke="#14202b" strokeWidth={6} />
    </svg>
  );
};

/** a pergunta do comentário na tela quando ela é dita */
const Pergunta: React.FC<{ t: number }> = ({ t }) => {
  const k = win(t, T.voce, T.lembra - 0.05, 0.25); if (k <= 0) return null;
  const s = pop(t, T.voce, 0.4);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 280, display: "flex", flexDirection: "column", alignItems: "center", opacity: k, transform: `scale(${s})` }}>
      <span style={{ fontFamily: FONT, fontSize: 84, color: "#ffffff", lineHeight: 1.05, ...stroke(12) }}>O VENTILADOR:</span>
      <span style={{ fontFamily: FONT, fontSize: 112, color: "#ffd400", lineHeight: 1.05, ...stroke(13, "#3a2300") }}>MAIS FORTE</span>
      <span style={{ fontFamily: FONT, fontSize: 84, color: "#ffffff", lineHeight: 1.05, ...stroke(12) }}>OU</span>
      <span style={{ fontFamily: FONT, fontSize: 112, color: "#4ab8ff", lineHeight: 1.05, ...stroke(13, "#062a4a") }}>MAIS FRACO?</span>
      <span style={{ fontFamily: FONT, fontSize: 72, color: "#ffffff", lineHeight: 1.4, ...stroke(11) }}>COMENTA AÍ</span>
    </div>
  );
};

export const EP: Episode = {
  SHOTS, DYN, WORKER, COSTUME: COSTUMES.mep, HUD: hud, World, SFX, EXPOSURE: [], CUTS: CUTS10,
  ENV: { bg: "#8ec9ff", fog: "#f6e3bd", fogNear: 90, fogFar: 420, hemiSky: "#eef6ff", hemiGround: "#b08a4a", hemiI: 1.2, sun: "#ffe7c2", sunI: 2.6 },
};
