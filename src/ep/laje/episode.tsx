// Episódio «laje» (MEP29): por que tanta casa tem ferro saindo da laje.
// Todos os planos ficam parados no mundo; o último devolve o primeiro quadro (o Short recomeça na mesma imagem).
// Engenheira de capacete branco só no plano da conferência; no resto, ninguém em cena.
import type { Shot } from "../../toy/cam";
import { CamState } from "../../toy/cam";
import type { Episode } from "../../toy/episode";
import React from "react";
import { FONT, HudData, count, pop, win } from "../../toy/hud";
import { V3, lerp, prog, sstep } from "../../toy/kit";
import type { WorkerState } from "../../toy/story";
import { COSTUMES } from "../../toy/worker";
import { BAND, CUTS10, SFX, STAMP, T } from "./cues";
import { FL, GRID, LAB, PX, PZ, SECT, SY, World } from "./world";

// [t0, pos0, look0, pos1, look1, fov0, fov1, nome]
type R = [number, V3, V3, V3, V3, number, number, string];
const [LX, SX, SZ, GX, GZ] = [LAB[0], SECT[0], SECT[2], GRID[0], GRID[2]];
const HOOK: [V3, V3] = [[-5.4, 1.9, 7.4], [-1.7, 3.0, 2.2]];
const ROWS: R[] = [
  [0, HOOK[0], HOOK[1], [-5.2, 2.0, 7.1], [-1.75, 3.05, 2.25], 52, 50, "gancho: a casa de tijolo na chuva, a água da ferrugem escorrendo pelo pilar"],
  [T.ferro, [-4.3, 4.6, 5.6], [-2.35, 3.55, 2.85], [-4.0, 4.5, 5.2], [-2.35, 3.55, 2.85], 38, 36, "as esperas na chuva"],
  [T.esquecido, [-11.5, 9.0, 15.5], [-0.3, 3.8, 0.5], [-10.8, 8.8, 14.6], [-0.3, 3.8, 0.5], 46, 46, "a casa inteira; o andar fantasma cresce em cima das esperas"],
  [T.pilar, [-5.2, 2.3, 6.6], [-2.35, 2.0, 2.85], [-4.9, 2.4, 6.3], [-2.35, 2.05, 2.85], 54, 52, "o pilar transparente: quatro ferros, um por canto"],
  [T.peso, [LX, 2.5, 11.5], [LX, 2.1, 0], [LX, 2.5, 11.0], [LX, 2.1, 0], 50, 50, "a bancada: o bloco aguenta dez pesos; puxado, racha com um"],
  [T.segura, [LX + 1.45, 2.6, 5.8], [LX + 1.45, 2.4, 0], [LX + 1.45, 2.5, 5.4], [LX + 1.45, 2.3, 0], 46, 46, "com a barra no meio, o bloco racha e o ferro segura"],
  [T.subir, [-4.6, 4.4, 6.2], [-2.45, 3.75, 2.95], [-4.5, 4.4, 6.05], [-2.45, 3.75, 2.95], 44, 43, "uma espera só: a barra branca encosta de topo e a seta a arranca"],
  [T.deita, [-4.5, 5.0, 6.0], [-2.35, 4.1, 2.85], [-4.3, 4.9, 5.7], [-2.35, 4.0, 2.85], 42, 40, "as barras novas deitam ao lado das esperas"],
  [T.metade, [-5.6, 4.4, 7.3], [-2.35, 3.4, 2.85], [-5.45, 4.4, 7.1], [-2.35, 3.4, 2.85], 44, 44, "o pilar de baixo, a emenda e o pilar de cima (fantasma)"],
  [T.enferruja, [-3.1, 4.0, 4.0], [-2.35, 3.55, 2.85], [-3.0, 3.95, 3.85], [-2.35, 3.55, 2.85], 34, 32, "a espera enferruja na chuva"],
  [T.ferrugem, [SX, 4.0, SZ + 2.0], [SX, 0.6, SZ], [SX + 1.4, 9.4, SZ + 5.6], [SX + 0.9, 0.6, SZ + 0.9], 44, 46, "o corte da barra (o aço diminui, a ferrugem cresce); a câmera abre e o concreto do pilar chega em volta, racha e o canto salta"],
  [T.anos, [-2.0, 4.9, 9.4], [-2.0, 3.9, 2.6], [-2.0, 4.85, 9.0], [-2.0, 3.9, 2.6], 44, 43, "a engenheira escova a espera"],
  [T.cem, [GX, 11.5, GZ + 10.5], [GX, 0, GZ + 0.2], [GX, 11.2, GZ + 10.0], [GX, 0, GZ + 0.2], 54, 54, "cem obras: quinze com engenheiro, oitenta e cinco sem"],
  [T.entao, [-10.5, 6.6, 15.5], [-1.0, 3.0, 1.2], HOOK[0], HOOK[1], 50, 52, "a rua com mais esperas, chegando no primeiro quadro"],
];
const linCam = (i: number) => (t: number): CamState => {
  const r = ROWS[i], last = i === ROWS.length - 1, t1 = last ? T.end : ROWS[i + 1][0], x = Math.min(1, Math.max(0, (t - r[0]) / (t1 - r[0])));
  const u = last ? sstep(x) : 0.6 * (sstep(x) * 0.6 + 0.4 * x); // ponytail: 60% do deslocamento planejado (calma); o último vai até o fim para emendar
  const Lr = (a: V3, b: V3): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
  return { pos: Lr(r[1], r[3]), look: Lr(r[2], r[4]), fov: lerp(r[5], r[6], u), roll: 0 };
};
const SHOTS: Shot[] = ROWS.map((r, i): Shot => ({ name: r[7], t0: r[0], keys: [], fn: linCam(i) }));
const DYN = [0, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0]; // sem tremor na 1ª e na última janela: o último quadro é o primeiro

const S = (p: V3, yaw: number, pose: WorkerState["pose"], o: Partial<WorkerState> = {}): WorkerState => ({ p, yaw, pose, scale: 1.05, ...o });
const AWAY: V3 = [0, 0, 80];
const ENGW: V3 = [-PX + 0.75, SY, PZ - 0.3];
const yawTo = (a: V3, b: V3) => Math.atan2(b[0] - a[0], b[2] - a[2]);
const WORKER: [number, WorkerState][] = [
  [0, S(AWAY, 0, "idle")],
  [T.anos, S(ENGW, yawTo(ENGW, FL), "chisel", { prop: "hammer" })],
  [T.engenheiro, S(ENGW, yawTo(ENGW, FL), "pointLo", { prop: "hammer" })],
  [T.cem, S(AWAY, 0, "idle")],
];

/** X vermelho ao lado da junta que abriu (o X padrão do painel caía em cima da barra e da seta) */
const Xis: React.FC<{ t: number }> = ({ t }) => {
  const a = T.naoSegura + 0.35, k = win(t, a, T.deita - 0.05, 0.12); if (k <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 690, top: 600, width: 200, height: 200, opacity: k, transform: `scale(${pop(t, a, 0.3)}) rotate(${Math.sin((t - a) * 14) * 3}deg)` }}>
      <svg viewBox="0 0 100 100" width="200" height="200"><path d="M18 18 L82 82 M82 18 L18 82" stroke="#14202b" strokeWidth="26" strokeLinecap="round" /><path d="M18 18 L82 82 M82 18 L18 82" stroke="#ff2d2d" strokeWidth="16" strokeLinecap="round" /></svg>
    </div>
  );
};

/** o nome carimbado no quadro congelado */
const Carimbo: React.FC<{ t: number }> = ({ t }) => {
  const a = STAMP, k = win(t, a, T.enferruja, 0.06); if (k <= 0) return null;
  const s = pop(t, a, 0.22), shake = Math.sin((t - a) * 34) * 7 * (1 - prog(t, a, a + 0.45));
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 250, display: "flex", justifyContent: "center", opacity: k, transform: `rotate(${-6 + shake * 0.3}deg) scale(${s * 1.04})` }}>
      <div style={{ padding: "6px 46px 14px", border: "12px solid #e0262b", borderRadius: 22, background: "#fffffff2", boxShadow: "0 8px 0 #00000055" }}>
        <span style={{ fontFamily: FONT, fontSize: 150, color: "#e0262b", lineHeight: 1, letterSpacing: 4 }}>ESPERA</span>
      </div>
    </div>
  );
};

const hud: HudData = {
  // números de videos/mep-shorts/e23-laje/FONTES.md; o texto da tela usa as palavras da fala
  pills: [
    { a: T.canto, b: T.peso - 0.1, label: "UM FERRO", value: () => "EM CADA CANTO", y: 1150, hi: true, tone: "blue" },
    { a: T.peso + 0.15, b: T.segura - 0.1, label: "PESO", value: (t) => `AGUENTA ${count(t, T.peso + 0.15, T.peso + 1.15, 1, 10)}`, y: 240, hi: true, tone: "green" },
    { a: T.rachou + 0.3, b: T.segura - 0.1, label: "PUXADO", value: () => "RACHA COM 1", y: 360, hi: true, tone: "red" },
    { a: T.segura + 0.1, b: T.subir - 0.1, label: "O FERRO", value: () => "SEGURA", y: 240, hi: true, tone: "gold" },
    { a: BAND, b: T.aEspera - 0.1, label: "LADO A LADO", value: () => "≈ 40 CM", y: 300, hi: true, tone: "gold" },
    { a: T.ferrugem + 0.1, b: T.duas - 0.05, label: "O FERRO", value: () => "CORTADO", y: 240, hi: true, tone: "dark" },
    { a: T.duas, b: T.dentro - 0.1, label: "FERRUGEM", value: (t) => `×${count(t, T.duas + 0.1, T.seis + 0.1, 2, 6)}`, y: 240, hi: true, tone: "red" },
    { a: T.racha, b: T.anos - 0.1, label: "O CONCRETO", value: () => "RACHA", y: 240, hi: true, tone: "red" },
    { a: T.engenheiro, b: T.cem - 0.1, label: "QUEM DECIDE:", value: () => "O ENGENHEIRO", y: 170, hi: true, tone: "blue" },
    { a: T.oitenta - 1.0, b: T.entao - 0.1, label: "SEM ENGENHEIRO", value: (t) => `${count(t, T.oitenta - 1.0, T.oitenta + 0.45, 0, 85)} DE 100`, y: 200, hi: true, tone: "red" },
    { a: T.oitenta, b: T.entao - 0.1, label: "CAU/DATAFOLHA", value: () => "2015", y: 1170, tone: "dark" },
  ],
  titles: [{ a: -0.4, text: "FERRO ESQUECIDO?", size: 96, len: T.esquecido - 0.1 + 0.4 }, { a: T.end - 0.7, text: "FERRO ESQUECIDO?", size: 96, len: 3 }], // o último quadro devolve o primeiro
  alerts: [],
  rewinds: [],
  crosses: [],
  stamps: [],
  reward: { a: 9999, len: 0, top: "", big: () => "", sub: "" },
  Extra: ({ t }) => <><Carimbo t={t} /><Xis t={t} /></>,
};

export const EP: Episode = {
  SHOTS, DYN, WORKER, COSTUME: { ...COSTUMES.mep, hatC: "#ffffff", top: "#2f6fb0" }, HUD: hud, World, SFX, EXPOSURE: [], CUTS: CUTS10,
  FREEZE: [[T.aEspera + 0.03, T.enferruja]], // até o corte: sem quadro colorido antes dele
  ENV: { bg: "#a7bccd", fog: "#c3ced6", fogNear: 70, fogFar: 260, hemiSky: "#eef3f8", hemiGround: "#8a7a5a", hemiI: 1.35, sun: "#fff1dc", sunI: 1.7 },
};
