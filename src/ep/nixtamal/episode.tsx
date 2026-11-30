// E24 — Nixtamal (ecos-del-tiempo, Shorts). Câmera, o painel e a luz deste episódio. ESTRUTURA NOVA: abre numa pessoa agindo (a pedra branca já
// caindo na panela, painel «+1 PIEDRA QUEMADA ?»), 4–17 s sem lugar/ano/nome próprio na tela, fecho que EMENDA no quadro zero (mesma câmera,
// mesma pose, a pedra um quadro antes) + pergunta na tela que sai no último quadro. Tempo = palavras (find/endOf), nunca segundo literal.
import React from "react";
import { CamState, K, Key, Shot, keyed } from "../../toy/cam";
import { WINS } from "../../toy/cues";
import type { Episode } from "../../toy/episode";
import { FONT, HudData, pop, stroke, win } from "../../toy/hud";
import { V3, ease, lerp, prog } from "../../toy/kit";
import type { WorkerState } from "../../toy/story";
import { C1, C2, C3, C4, C5, C6, C7, SFX, T } from "./cues";
import { CAM0, DOCK, DT, FIELD, FZ_CAM, LAST_T, ST, World } from "./world";
import { EXPOSURE } from "./exposure";

// DYN[0] e DYN[10] = 0: nenhuma câmera na mão no quadro zero nem no último plano (a emenda precisa de câmera EXATA)
const DYN = [0, 2.4, 4.6, 3.0, 2.0, 2.2, 3.2, 3.4, 2.2, 2.6, 0];
const dynAt = (t: number) => { let d = DYN[0]; WINS.forEach((w, i) => { if (t >= w) d = DYN[i]; }); return d; };
const steady = (c: CamState, t: number): CamState => {
  const dist = Math.hypot(c.pos[0] - c.look[0], c.pos[1] - c.look[1], c.pos[2] - c.look[2]);
  const d = dynAt(t) * Math.min(1, dist / 18);
  return { ...c, pos: [c.pos[0] - d * 0.7 * Math.sin(t * 0.9 + 9), c.pos[1] - d * 0.2 * Math.sin(t * 1.3 + 4), c.pos[2]], look: [c.look[0] - d * 0.3 * Math.sin(t * 1.1 + 3), c.look[1], c.look[2]] };
};
const shot = (name: string, t0: number, keys: Key[]): Shot => ({ name, t0, keys, fn: (t) => steady(keyed(keys, t), t) });
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const O: V3 = [0, 0, 0];
const KS = (st: V3, t: number, pos: V3, look: V3, fov = 46, roll = 0) => K(t, add(st, pos), add(st, look), fov, roll);

const STAMP_A = T.cal + 1.5; // o carimbo «¿PIEDRA + MAÍZ?» entra depois de «CAL» ter plateau
/** a câmera do quadro zero e do último plano: UMA constante, sem tremor */
const FZC: CamState = { pos: add(FIELD, FZ_CAM.pos), look: add(FIELD, FZ_CAM.look), fov: FZ_CAM.fov, roll: 0 };
const SHOTS: Shot[] = [
  { name: "quadro zero: o camponês come a papa, a colher a meio caminho, olhos em espiral", t0: 0, keys: [], fn: () => FZC },
  shot("«y México lo come todos los días»: corte seco para a cozinheira comendo um taco", T.mexico, [K(T.mexico, [-4.6, 2.9, 4.8], [-0.4, 2.0, -1.1], 34, 0), K(T.dif - 0.05, [-4.1, 2.8, 4.3], [-0.4, 2.0, -1.1], 30, 0)]),
  shot("«¿la diferencia? esta mujer le echa piedra quemada»: fechado na mão, a pedra cai na panela (corte da régua em «campesinos»)", T.dif, [K(T.dif, CAM0.pos, CAM0.look, CAM0.fov, 0), K(C1 - 0.02, [0, 3.6, 3.5], [0, 1.95, -0.3], 41, 0)]),
  shot("«los campesinos más pobres»: o camponês com a tigela de papa amarela (corte da régua)", C1, [K(C1, add(FIELD, [3.8, 3.2, 8.4]), add(FIELD, [0.7, 2.0, 0.6]), 48, 1), K(T.piel1 - 0.05, add(FIELD, [3.2, 3.0, 7.4]), add(FIELD, [0.5, 2.1, 0.6]), 46, 0)]),
  shot("«la piel quemada, la mente perdida»: o camponês de perto, as barras caindo", T.piel1, [K(T.piel1, add(FIELD, [1.8, 3.2, 6.4]), add(FIELD, [0.2, 2.4, 0.3]), 42, -1), K(T.europa - 0.05, add(FIELD, [1.6, 3.0, 6.0]), add(FIELD, [0.2, 2.4, 0.3]), 40, 0)]),
  shot("«Europa se había llevado el maíz»: a panela com o rótulo CAL no primeiro plano, o navio parte e a câmera FICA na panela", T.europa, [K(T.europa, add(DOCK, [-1.5, 3.6, 15.4]), add(DOCK, [-0.5, 3.0, -14]), 58, 1), K(T.piedra, add(DOCK, [-1.5, 3.4, 15.2]), add(DOCK, [1.5, 3.2, -16]), 58, 0), K(C2 - 0.02, add(DOCK, [-1.5, 3.4, 15.2]), add(DOCK, [1.5, 3.2, -16]), 58, 0)]),
  shot("«la piedra tiene nombre: cal»: o grão e a pedra branca; a casca se solta (corte da régua)", C2, [K(C2, add(ST.A, [0, 3.2, 11.6]), add(ST.A, [0, 2.0, 0]), 46, -1), K(T.ques - 0.05, add(ST.A, [0, 3.0, 10.6]), add(ST.A, [0, 2.0, 0]), 44, 0)]),
  shot("«¿y qué le hace una piedra al maíz?»: o grão e a pedra frente a frente", T.ques, [K(T.ques, add(ST.A, [2.4, 4.0, 11.8]), add(ST.A, [0, 1.9, 0.5]), 50, 1.2), K(T.c1 - 0.05, add(ST.A, [1.6, 3.6, 10.8]), add(ST.A, [0, 1.9, 0.5]), 48, 0)]),
  shot("«con ingenio»: a cozinheira comemora", T.c1, [K(T.c1, [1.6, 3.6, 7.2], [-0.6, 2.4, -1.3], 50, -1.2), K(T.suelta - 0.05, [1.2, 3.4, 6.4], [-0.6, 2.5, -1.3], 48, 0)]),
  shot("«le suelta la piel»: a casca sai do grão", T.suelta, [K(T.suelta, add(ST.B, [-1.3, 3.0, 8.4]), add(ST.B, [-1.3, 1.9, 0]), 42, 1.2), K(T.duro - 0.05, add(ST.B, [-1.1, 2.8, 7.4]), add(ST.B, [-1.3, 1.9, 0]), 40, 0)]),
  shot("«el grano seco es duro como roca»: o martelo quica no grão ao lado da rocha", T.duro, [K(T.duro, add(ST.B, [0.5, 4.4, 12]), add(ST.B, [0.4, 2.2, 0]), 52, -1.2), K(C3 - 0.02, add(ST.B, [0.4, 4.2, 11.4]), add(ST.B, [0.4, 2.2, 0]), 52, 0)]),
  shot("«una noche en agua con cal»: a panela de noite, a lua cruza (corte da régua)", C3, [K(C3, add(ST.C, [3.0, 3.0, 7.4]), add(ST.C, [0, 3.8, 0]), 58, 1.2), K(T.cascara - 0.03, add(ST.C, [2.0, 3.4, 6.8]), add(ST.C, [0, 4.0, 0]), 58, 0)]),
  shot("«la cáscara se despega sola»: de dia, as cascas saem dos grãos", T.cascara, [K(T.cascara, add(ST.C, [-1.0, 5.2, 6.4]), add(ST.C, [0, 2.7, 0]), 44, -1.2), K(T.este - 0.05, add(ST.C, [-0.6, 5.0, 5.6]), add(ST.C, [0, 2.9, 0]), 42, 0)]),
  shot("«este es el nixtamal»: título e brilho sobre o caldeirão de grãos", T.este, [K(T.este, add(ST.C, [3.4, 3.2, 7]), add(ST.C, [0, 3.0, 0]), 46, 1.2), K(T.antes - 0.05, add(ST.C, [1.6, 3.8, 7.6]), add(ST.C, [0, 3.0, 0]), 44, 0)]),
  shot("«antes de echarlo, las cocineras»: a cozinheira apresenta, a panela de fundo", T.antes, [K(T.antes, [3.6, 2.8, 5.4], [-0.5, 1.8, -0.9], 50, 1), K(T.soplaban - 0.05, [2.6, 2.8, 4.8], [-0.5, 1.8, -0.9], 48, 0)]),
  shot("«le soplaban al grano»: ela sopra o punhado, o fogo vira", T.soplaban, [K(T.soplaban, add(ST.D, [1.8, 3.0, 6.4]), add(ST.D, [1.0, 2.1, 0.3]), 42, -1), K(T.miedo - 0.2, add(ST.D, [1.8, 3.0, 6.0]), add(ST.D, [1.3, 2.1, 0.3]), 42, 0), K(T.miedo + 0.25, add(ST.D, [0.9, 3.2, 9.6]), add(ST.D, [0.9, 2.2, 0.4]), 48, 0), K(C4 - 0.02, add(ST.D, [0.9, 3.2, 9.2]), add(ST.D, [0.9, 2.2, 0.4]), 48, 0)]),
  shot("«pero con maíz crudo»: a tortilla de milho cru dobra e quebra (corte da régua)", C4, [K(C4, add(ST.E, [0, 4.4, 11.4]), add(ST.E, [0, 1.8, 0]), 44, 1.2), K(T.como - 0.05, add(ST.E, [0, 3.6, 10]), add(ST.E, [0, 1.9, 0]), 42, 0)]),
  shot("«¿cómo haces una tortilla que se doble?»: as metades quebradas", T.como, [K(T.como, add(ST.E, [-4, 5.8, 10.8]), add(ST.E, [0, 1.6, 0]), 48, -1.2), K(T.c2 - 0.05, add(ST.E, [-2.4, 5.4, 10.2]), add(ST.E, [0, 1.6, 0]), 46, 0)]),
  shot("«con ingenio: la cal cambia el grano»: a pedra toca o grão", T.c2, [K(T.c2, add(ST.F, [-1.2, 3.6, 10.4]), add(ST.F, [-0.6, 2.4, 0.2]), 44, 1.2), K(C5 - 0.02, add(ST.F, [-0.8, 3.4, 9.4]), add(ST.F, [-0.4, 2.4, 0.2]), 42, 0)]),
  shot("«por dentro»: o grão aberto e macio por dentro (corte da régua)", C5, [K(C5, add(ST.F, [1.6, 3.0, 8.4]), add(ST.F, [0, 2.1, 0.5]), 42, -1.2), K(T.metate - 0.05, add(ST.F, [0.6, 2.8, 7.2]), add(ST.F, [0, 2.1, 0.5]), 40, 0)]),
  shot("«en el metate»: a mano moe o grão: pó primeiro, depois massa", T.metate, [K(T.metate, add(ST.G, [3.4, 5.4, 8.8]), add(ST.G, [-0.6, 1.5, 0.6]), 48, 1.2), K(T.comal - 0.05, add(ST.G, [2.4, 5.0, 8.2]), add(ST.G, [-0.8, 1.7, 0.8]), 46, 0)]),
  shot("«en el comal, tortilla»: o comal de barro sobre três pedras", T.comal, [K(T.comal, add(ST.H, [-3, 3.4, 8.6]), add(ST.H, [0, 1.5, 0]), 48, -1.2), K(T.plato - 0.05, add(ST.H, [-2, 3.2, 7.8]), add(ST.H, [0, 1.6, 0]), 46, 0)]),
  shot("«plato, cuchara y comida»: a tortilla dobra em concha e leva o feijão", T.plato, [K(T.plato, add(ST.H, [2.4, 4.6, 7.4]), add(ST.H, [0, 1.8, 0]), 42, 1.2), K(T.frijol - 0.05, add(ST.H, [1.6, 3.8, 6.2]), add(ST.H, [0, 1.8, 0]), 40, 0)]),
  shot("«con frijol y chile»: o prato completo, a mesa", T.frijol, [K(T.frijol, add(ST.I, [0, 6, 11]), add(ST.I, [0, 1.2, 0]), 50, -1.2), K(T.giro - 0.05, add(ST.I, [1.4, 5.2, 9.6]), add(ST.I, [0, 1.4, 0]), 48, 0)]),
  shot("«y aquí viene el giro»: o grão com cadeado, a câmera gira", T.giro, [K(T.giro, add(ST.J, [-7.4, 3.6, 7]), add(ST.J, [0, 2.5, 0.6]), 56, -8), K(T.giro + 0.5, add(ST.J, [4.4, 4, 10.6]), add(ST.J, [0, 2.5, 0.6]), 50, 5), K(T.libera - 0.05, add(ST.J, [2.0, 3.6, 10]), add(ST.J, [0, 2.5, 0.8]), 46, 0)]),
  shot("«la cal libera una vitamina»: a cal toca e o cadeado abre", T.libera, [K(T.libera, add(ST.J, [-1.4, 3.8, 10.6]), add(ST.J, [0, 2.5, 1.0]), 42, 1.2), K(C6 - 0.02, add(ST.J, [-0.4, 3.4, 9.4]), add(ST.J, [0, 2.5, 1.2]), 40, 0)]),
  shot("«Europa lo molió en seco»: a mó europeia, o cadeado continua fechado (corte da régua)", C6, [K(C6, add(ST.K, [3.6, 6.0, 14]), add(ST.K, [3.0, 1.4, 0.8]), 52, -1.5), K(T.m1735 - 0.05, add(ST.K, [3.6, 5.2, 13]), add(ST.K, [3.2, 1.6, 0.8]), 50, 0)]),
  shot("«en 1735, un médico de Asturias»: o médico ao lado do camponês", T.m1735, [K(T.m1735, add(ST.L, [0.4, 3.4, 9.6]), add(ST.L, [0.1, 2.0, 0.2]), 50, 1.2), K(C7 - 0.02, add(ST.L, [0.2, 3.2, 8.2]), add(ST.L, [0.1, 2.1, 0.2]), 46, 0)]),
  shot("«describió la enfermedad»: a mesa, a pena escreve (corte da régua)", C7, [K(C7, add(ST.M, [0.8, 3.8, -6.4]), add(ST.M, [-0.2, 1.9, 1.0]), 46, -1.2), K(T.m1937 - 0.05, add(ST.M, [0.2, 3.4, -5.2]), add(ST.M, [-0.2, 1.9, 1.2]), 44, 0)]),
  shot("«la vitamina que faltaba»: o frasco no laboratório", T.m1937, [K(T.m1937, add(ST.N, [-1.4, 4.4, 8]), add(ST.N, [0, 3.2, -1]), 42, 1.2), K(T.resp - 0.05, add(ST.N, [0.6, 4.2, 7]), add(ST.N, [0, 3.4, -1]), 40, 0)]),
  shot("«la respuesta llevaba más de tres mil años en una olla»: a panela da cozinheira, fumegando", T.resp, [K(T.resp, [0.6, 4.6, 6.4], [0, 2.0, 0], 48, -1), K(T.aun - 0.05, [0.2, 3.8, 4.8], [0, 2.0, 0], 42, 0)]),
  // fecho: o camponês com a tigela e os médicos com «?», na MESMA câmera do quadro zero; o último quadro é um quadro ANTES da colher do quadro zero
  { name: "«y aun así…»: o camponês, os médicos e «?» (câmera EXATA do quadro zero)", t0: T.aun, keys: [], fn: () => FZC },
].sort((a, b) => a.t0 - b.t0);

const HID: WorkerState = { p: [0, -50, 0], yaw: 0, pose: "idle", scale: 0 };
const WORKER: [number, WorkerState][] = [[0, HID]];

// ---------------------------------------------------------------- painéis extras
/** quadro zero E último plano: «MENTE 0%» (legível sem som). Visível no quadro 0 e no último quadro, com a mesma fase do balanço (tempo local do gesto) */
const FrameZero: React.FC<{ t: number }> = ({ t }) => {
  const k = Math.max(win(t, -1, T.mexico - 0.05, 0.2), win(t, T.aun, T.end + 1.0, 0.2)); if (k <= 0) return null;
  const tl = t >= T.aun ? t - LAST_T - DT : t, sh = 1 + 0.04 * Math.sin(tl * 9);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 250, display: "flex", justifyContent: "center", opacity: k, transform: `scale(${sh})` }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 26, padding: "10px 46px 18px", borderRadius: 70, background: "#7a1414f0", border: "6px solid #ffffff44", boxShadow: "0 10px 0 #00000066" }}>
        <span style={{ fontFamily: FONT, fontSize: 92, color: "#fff", lineHeight: 1, ...stroke(10, "#2a0606") }}>MENTE</span>
        <span style={{ fontFamily: FONT, fontSize: 128, color: "#ff3b30", lineHeight: 1, ...stroke(12, "#2a0606") }}>0%</span>
      </div>
    </div>
  );
};
/** «+1 PIEDRA QUEMADA ?» no plano da pedra (≈3,6–7,5 s) */
const StonePanel: React.FC<{ t: number }> = ({ t }) => {
  const k = win(t, T.mujer, C1 - 0.05, 0.2); if (k <= 0) return null;
  const sh = pop(t, T.mujer, 0.3) * (1 + 0.04 * Math.sin(t * 9));
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 250, display: "flex", justifyContent: "center", opacity: k, transform: `scale(${sh})` }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 22, padding: "10px 40px 18px", borderRadius: 70, background: "#6a4a00f0", border: "6px solid #ffffff44", boxShadow: "0 10px 0 #00000066" }}>
        <span style={{ fontFamily: FONT, fontSize: 112, color: "#5cff7a", lineHeight: 1, ...stroke(12, "#05381a") }}>+1</span>
        <span style={{ fontFamily: FONT, fontSize: 82, color: "#fff", lineHeight: 1, ...stroke(8, "#2a1c00") }}>PIEDRA QUEMADA ?</span>
      </div>
    </div>
  );
};
/** os dois palpites errados: cada um leva o seu ✖ vermelho logo depois de aparecer (o buzzer cai no mesmo instante) */
const Guesses: React.FC<{ t: number }> = ({ t }) => {
  const g = (a: number, b: number, x: number, txt: string, y: number) => {
    const k = win(t, a, b, 0.12); if (k <= 0) return null;
    const xs = t >= x ? pop(t, x, 0.25) : 0;
    return (
      <div style={{ position: "absolute", left: 0, width: 1080, top: y, display: "flex", justifyContent: "center", opacity: k, transform: `scale(${pop(t, a, 0.25)}) rotate(-2deg)` }}>
        <div style={{ position: "relative", padding: "6px 36px 12px", borderRadius: 50, background: "#fff8e8f2", border: "6px solid #14202b" }}>
          <span style={{ fontFamily: FONT, fontSize: 70, color: "#14202b" }}>{txt}</span>
          {xs > 0 ? <svg viewBox="0 0 100 100" width="170" height="170" style={{ position: "absolute", right: -125, top: -50, transform: `scale(${xs})` }}><path d="M18 18 L82 82 M82 18 L18 82" stroke="#14202b" strokeWidth="26" strokeLinecap="round" /><path d="M18 18 L82 82 M82 18 L18 82" stroke="#ff2d2d" strokeWidth="16" strokeLinecap="round" /></svg> : null}
        </div>
      </div>
    );
  };
  return <>{g(T.vivian - 0.05, T.europa - 0.05, T.enferm + 0.1, "¿MAÍZ PODRIDO?", 700)}{g(T.enferm + 0.35, T.europa - 0.05, T.piel1 + 0.5, "¿UN GERMEN?", 880)}</>;
};
/** as barras PIEL e MENTE caem (a pessoa que paga o preço) */
const Bars: React.FC<{ t: number }> = ({ t }) => {
  const a = C1 + 0.3, b = T.europa - 0.05, k = win(t, a, b, 0.2); if (k <= 0) return null;
  const bar = (label: string, v: number, y: number) => (
    <div style={{ position: "absolute", left: 120, top: y, width: 840, display: "flex", alignItems: "center", gap: 20 }}>
      <span style={{ fontFamily: FONT, fontSize: 56, color: "#fff", width: 220, ...stroke(8, "#101820") }}>{label}</span>
      <div style={{ width: 560, height: 54, borderRadius: 30, background: "#101820cc", border: "5px solid #ffffff55", overflow: "hidden" }}>
        <div style={{ width: `${Math.max(0.04, v) * 100}%`, height: "100%", background: v > 0.5 ? "#5cff7a" : v > 0.25 ? "#ffd400" : "#ff3b30" }} />
      </div>
    </div>
  );
  return <div style={{ position: "absolute", inset: 0, opacity: k }}>{bar("PIEL", 1 - 0.92 * ease(t, T.piel1 + 0.05, T.piel1 + 0.7), 470)}{bar("MENTE", 1 - 0.92 * ease(t, T.mente + 0.05, T.mente + 0.75), 560)}</div>;
};
/** a pergunta na tela: entra em «Y la respuesta llevaba…» e SOME NO ÚLTIMO QUADRO (nunca visível no quadro zero) */
const Question: React.FC<{ t: number }> = ({ t }) => {
  const k = win(t, T.resp, T.end + 1.0, 0.25); if (k <= 0) return null;
  const s = pop(t, T.resp, 0.4);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 1050, display: "flex", flexDirection: "column", alignItems: "center", opacity: k, transform: `scale(${s})` }}>
      <span style={{ fontFamily: FONT, fontSize: 118, color: "#ffd400", lineHeight: 1, ...stroke(14, "#3a2300") }}>¿MAÍZ O HARINA?</span>
      <span style={{ fontFamily: FONT, fontSize: 76, color: "#fff", lineHeight: 1.15, ...stroke(10, "#101820") }}>Di de dónde eres.</span>
    </div>
  );
};
/** o rótulo «B3» sobre o frasco do laboratório */
const B3: React.FC<{ t: number }> = ({ t }) => {
  const k = win(t, T.m1937 + 0.15, T.resp - 0.05, 0.2); if (k <= 0) return null;
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 790, display: "flex", justifyContent: "center", opacity: k, transform: `scale(${pop(t, T.m1937 + 0.15, 0.3)}) rotate(-3deg)` }}><span style={{ fontFamily: FONT, fontSize: 190, color: "#1a3a5a", lineHeight: 1, ...stroke(10, "#ffffff") }}>B3</span></div>;
};
/** «CAL» exatamente na palavra «cal», grande, com ≥1,2 s de plateau; o carimbo «¿PIEDRA + MAÍZ?» só entra depois (STAMP_A) */
const CalTitle: React.FC<{ t: number }> = ({ t }) => {
  const a = T.cal - 0.05, k = win(t, a, a + 1.5, 0.2); if (k <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 120, display: "flex", justifyContent: "center", opacity: k, transform: `rotate(-3.5deg) scale(${pop(t, a, 0.34)})` }}>
      <span style={{ fontFamily: FONT, fontSize: 300, color: "#ffd400", lineHeight: 1, ...stroke(20, "#3a2300") }}>CAL</span>
    </div>
  );
};
const Extras: React.FC<{ t: number }> = ({ t }) => <><FrameZero t={t} /><StonePanel t={t} /><Bars t={t} /><Guesses t={t} /><CalTitle t={t} /><B3 t={t} /><Question t={t} /></>;

const hud: HudData = {
  pills: [
    { a: T.europa + 0.3, b: C2 - 0.05, label: "", value: () => "CAL", tone: "gold", y: 1020 },
    { a: T.pobres - 0.05, b: T.enferm, label: "", value: () => "LOS MÁS POBRES", tone: "gold", y: 330 },
    { a: T.frijol, b: T.giro - 0.1, label: "", value: () => "MAÍZ + CAL + FRIJOL", tone: "green", y: 440 },
    { a: T.m1735 + 0.2, b: T.m1937 - 0.1, label: "ASTURIAS ·", value: () => "1735", tone: "gold", y: 440 },
    { a: T.m1937, b: T.resp - 0.1, label: "VITAMINA B3 ·", value: () => "1937", tone: "green", y: 440 },
    { a: T.tres, b: T.aun - 0.1, label: "", value: () => "+3.000 AÑOS", tone: "gold", y: 440 },
  ],
  titles: [{ a: T.este, text: "NIXTAMAL", len: 1.7 }, { a: T.giro, text: "¡EL GIRO!", len: 1.1 }, { a: T.vitamina, text: "VITAMINA B3", len: 1.6 }],
  alerts: [T.pero1],
  rewinds: [T.m1735],
  crosses: [[T.dobla + 0.2, T.como - 0.1], [T.salio, T.m1735 - 0.1]],
  stamps: [[STAMP_A, T.c1, "¿PIEDRA + MAÍZ?"], [T.como, T.c2, "TORTILLA ROTA"]],
  reward: { a: T.end + 5, len: 0, top: "", big: () => "", sub: "" },
  Extra: Extras,
};

export const EP: Episode = {
  SHOTS, DYN, WORKER, COSTUME: { skin: "#000", top: "#000", bottom: "#000", hat: "none", hatC: "#000", boot: "#000" }, HUD: hud, World, SFX, EXPOSURE,
  ENV: { bg: "#cfe8ff", fog: "#e4f2ff", fogNear: 260, fogFar: 800, hemiSky: "#fff6e4", hemiGround: "#d6c49a", hemiI: 1.25, sun: "#fff0d0", sunI: 2.6 },
};
export { T, C2, C4, C6 };
