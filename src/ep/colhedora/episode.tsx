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
import { DUART, MX, S0, World, rpmAt } from "./world";

// [t0, pos0, look0, pos1, look1, fov0, fov1, abs, nome]
type R = [number, V3, V3, V3, V3, number, number, boolean, string];
const XP = MX(T.porIsso) - 9; // onde fica o close da palhada (mundo)
const ROWS: R[] = [
  [0, [-1.5, 6.0, 13], [-3.6, 4.2, 0.5], [-4.0, 3.2, 10.5], [-6.6, 1.0, 2.0], 50, 46, true, "gancho: a máquina, a palha e uma lasca saindo do extrator; a lasca cai perto do operário"],
  [T.segue, [13, 6.5, 14], [3.5, 1.8, 0], [12.4, 6.4, 13.3], [3.8, 1.8, 0], 50, 48, false, "a máquina inteira e o pé destacado à frente"],
  [T.tres, [S0 + 5.2, 2.8, 13.0], [S0, 2.5, 0.6], [S0 + 4.9, 2.8, 12.3], [S0, 2.5, 0.6], 44, 42, true, "o pé de cana ao lado do operário"],
  [T.discos, [6.8, 1.2, 2.6], [4.4, 0.15, 0.2], [6.6, 1.15, 2.4], [4.4, 0.15, 0.2], 46, 44, false, "os discos de corte de base"],
  [T.naoCabem, [-3.2, 9.5, 6.0], [-7.6, 2.2, -5.8], [-3.5, 9.2, 5.5], [-7.6, 2.2, -5.8], 46, 44, false, "o talo inteiro não vai à carreta"],
  [T.rolos, [3.2, 3.2, 8.0], [2.4, 1.3, 0], [2.9, 3.2, 7.5], [2.3, 1.3, 0], 46, 44, false, "os rolos puxam o talo"],
  [T.picador, [1.0, 3.0, 6.2], [0.3, 1.9, 0], [0.8, 3.0, 5.8], [0.3, 1.9, 0], 44, 42, false, "o picador"],
  [T.toletes, [0.0, 3.0, 6.0], [-0.9, 1.6, 0], [-0.2, 3.0, 5.6], [-1.0, 1.6, 0], 44, 42, false, "os toletes caem na câmara"],
  [T.folhaJunto, [-0.8, 3.2, 6.2], [-1.4, 1.8, 0], [-1.0, 3.3, 5.8], [-1.4, 1.9, 0], 44, 42, false, "folha e tolete juntos na câmara"],
  [T.ventilador, [0.2, 5.6, 7.8], [-1.5, 4.2, 0], [0.0, 5.7, 7.4], [-1.6, 4.3, 0], 44, 42, false, "o ventilador puxa: a folha sobe"],
  [T.pesado, [-2.0, 3.0, 7.5], [-3.0, 1.6, 0], [-3.6, 6.0, 8.5], [-6.4, 4.4, -2.6], 46, 48, false, "o tolete cai no elevador e vai à carreta"],
  [T.extrator, [-9, 7.5, 13], [-1.5, 3.8, 0], [-8.6, 7.4, 12.4], [-1.5, 3.8, 0], 50, 48, false, "a máquina de trás, o extrator aceso"],
  [T.forte, [0.4, 5.6, 7.0], [-1.5, 4.5, 0], [0.2, 5.6, 6.6], [-1.5, 4.5, 0], 42, 40, false, "o ventilador acelera"],
  [T.lascas, [-2.0, 6.0, 12.5], [-3.8, 4.0, 0.6], [-4.5, 3.2, 10.5], [-7.0, 1.0, 2.2], 50, 46, false, "as lascas saem com a palha"],
  [T.teste, [DUART[0], 15, DUART[2] + 5.0], [DUART[0], 0, DUART[2] - 2.0], [DUART[0], 14, DUART[2] + 4.5], [DUART[0], 0, DUART[2] - 2.0], 50, 48, true, "o ensaio de Duartina"],
  [T.porIsso, [-16, 2.4, 4.5], [-6, 1.2, 0], [-15.4, 2.3, 4.1], [-6, 1.2, 0], 48, 46, false, "atrás da máquina: a palhada"],
  [T.perto, [XP + 0.8, 2.6, 4.4], [XP - 0.3, 0.4, -0.4], [XP + 0.6, 2.2, 3.7], [XP - 0.3, 0.4, -0.4], 44, 42, true, "de perto: lascas no meio da palha"],
  [T.voce, [0.3, 5.8, 8.0], [-1.5, 4.4, 0], [1.0, 7.2, 14], [-1.5, 3.8, 0], 42, 50, false, "a pergunta: mais forte ou mais fraco?"],
];
const linCam = (i: number) => (t: number): CamState => {
  const r = ROWS[i], t1 = ROWS[i + 1] ? ROWS[i + 1][0] : T.end, x = Math.min(1, Math.max(0, (t - r[0]) / (t1 - r[0]))), u = 0.6 * (sstep(x) * 0.6 + 0.4 * x); // ponytail: 60% do deslocamento planejado (calma), knob único
  const off = r[7] ? 0 : MX(t), Lr = (a: V3, b: V3): V3 => [lerp(a[0], b[0], u) + off, lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
  return { pos: Lr(r[1], r[3]), look: Lr(r[2], r[4]), fov: lerp(r[5], r[6], u), roll: 0 };
};
const SHOTS: Shot[] = ROWS.map((r, i): Shot => ({ name: r[8], t0: r[0], keys: [], fn: linCam(i) }));
const DYN = [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.45];

const S = (p: V3, yaw: number, pose: WorkerState["pose"], o: Partial<WorkerState> = {}): WorkerState => ({ p, yaw, pose, ...o });
const AWAY: V3 = [0, 0, 80];
const WORKER: [number, WorkerState][] = [
  [0, S([-7.9, 0, 1.3], 0.75, "think")],
  [2.5, S([-7.9, 0, 1.3], 0.75, "pointHi")],
  [T.segue, S([S0 + 1.5, 0, 1.2], 0.35, "present")],
  [T.tres, S([S0 + 1.5, 0, 1.2], 0.1, "pointHi")],
  [T.discos - 0.6, S([S0 + 2.2, 0, 4.4], 0.5, "alarm")],
  [T.naoCabem, S(AWAY, 0, "idle")],
  [T.perto - 0.05, S([XP - 1.0, 0, -2.6], 0.35, "present")],
  [T.voce, S(AWAY, 0, "idle")],
];

const rpm = (t: number) => Math.round(rpmAt(t)).toLocaleString("pt-BR").replace(/,/g, ".");
const hud: HudData = {
  // números de videos/mep-shorts/e22-colhedora/FONTES.md
  pills: [
    { a: T.olha, b: T.segue - 0.1, label: "PEDAÇO DE", value: () => "CANA", y: 440, hi: true, tone: "red" },
    { a: T.tres + 0.2, b: T.discos - 0.1, label: "PÉ DE CANA", value: () => "≈ 3 METROS", y: 440, hi: true, tone: "gold" },
    { a: T.discos + 0.2, b: T.naoCabem - 0.1, label: "CORTE DE BASE", value: () => "2 DISCOS", y: 440, hi: true, tone: "blue" },
    { a: T.caminhao + 0.1, b: T.rolos - 0.1, label: "CANA INTEIRA?", value: () => "NÃO", y: 440, hi: true, tone: "red" },
    { a: T.rolos + 0.2, b: T.picador - 0.1, label: "ROLOS", value: () => "PUXAM O TALO", y: 440, hi: true, tone: "blue" },
    { a: T.picador + 0.2, b: T.toletes - 0.1, label: "PICADOR", value: () => "CORTA EM PEDAÇOS", y: 440, hi: true, tone: "blue" },
    { a: T.toletes + 0.1, b: T.folhaJunto - 0.1, label: "TOLETE", value: () => "≈ 1 PALMO", y: 440, hi: true, tone: "gold" },
    { a: T.acucar + 0.1, b: T.moagem - 0.1, label: "O AÇÚCAR", value: () => "FICA NO TALO", y: 440, hi: true, tone: "gold" },
    { a: T.moagem + 0.1, b: T.ventilador - 0.1, label: "FOLHA NA CARGA", value: () => "ATRAPALHA A MOAGEM", y: 440, hi: true, tone: "red" },
    { a: T.extrator + 0.2, b: T.forte - 0.1, label: "EXTRATOR", value: () => "PRIMÁRIO", y: 440, hi: true, tone: "blue" },
    { a: T.forte + 0.1, b: T.lascas - 0.1, label: "VENTILADOR", value: (t) => `${rpm(t)} RPM`, y: 440, hi: true, tone: "dark" },
    { a: T.lascas + 0.1, b: T.teste - 0.1, label: "LASCAS", value: () => "SAEM COM A PALHA", y: 440, hi: true, tone: "red" },
    { a: T.trezentos, b: T.porIsso - 0.1, label: "LASCAS · 800 RPM", value: () => "330 KG/HA", y: 440, hi: true, tone: "blue" },
    { a: T.quinhentos, b: T.porIsso - 0.1, label: "LASCAS · 1.100 RPM", value: () => "500 KG/HA", y: 560, hi: true, tone: "red" },
    { a: T.quinhentos + 0.4, b: T.porIsso - 0.1, label: "ENSAIO EM DUARTINA (SP)", y: 680, hi: true, tone: "dark" },
  ],
  titles: [{ a: -0.4, text: "JOGOU CANA FORA?", size: 96, len: Math.min(3.0, T.segue - 0.1) }],
  alerts: [T.folhaJunto + 0.05],
  rewinds: [],
  crosses: [[T.caminhao + 0.05, T.rolos - 0.15]],
  stamps: [],
  reward: { a: 9999, len: 0, top: "", big: () => "", sub: "" },
  Extra: ({ t }) => <Pergunta t={t} />,
};

/** a pergunta do comentário na tela quando ela é dita */
const Pergunta: React.FC<{ t: number }> = ({ t }) => {
  const k = win(t, T.voce, T.end + 1, 0.25); if (k <= 0) return null;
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
