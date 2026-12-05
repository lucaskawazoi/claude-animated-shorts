// E29 — Cacahuate japonés (ecos-del-tiempo, Shorts). Câmera, painel e luz do episódio. Abre no quartinho em corte: o homem mexe com a pá o tacho de amendoins
// cobertos de farinha, luz da janela; fecho que EMENDA no quadro zero (mesma câmera FZC, mesmo gesto um quadro antes, o topo volta ao gancho).
// Câmera com MOTIVO (mv): parada desde o corte e UM movimento de ≈0,5 s que chega na palavra. Tempo = palavras (find/endOf), nunca segundo literal.
import React from "react";
import { CamState, K, Key, Shot, keyed } from "../../toy/cam";
import { CUTS, WINS, words } from "../../toy/cues";
import type { Episode } from "../../toy/episode";
import { FONT, HudData, count, pop, stroke, win } from "../../toy/hud";
import { V3, clamp, ease, lerp, outBack, prog } from "../../toy/kit";
import type { WorkerState } from "../../toy/story";
import { COSTUMES } from "../../toy/worker";
import { C1, C2, C3, C4, C5, C6, C7, SFX, T } from "./cues";
import { ISL, MOTHER_AT, RICE_SACK, TABLE_ITEMS, THOUGHT_AT, WHEAT_SACK, World, YM_AT, add, clientsServed, custAt, sceneAt, NEWS_AT, wheatPos, COUNTER_X, SKY } from "./world";
import { EXPOSURE } from "./exposure";

const DYN = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; // câmera travada: sem câmera na mão
const dynAt = (t: number) => { let d = DYN[0]; WINS.forEach((w, i) => { if (t >= w) d = DYN[i]; }); return d; };
const shot = (name: string, t0: number, keys: Key[]): Shot => ({ name, t0, keys, fn: (t) => keyed(keys, t) });
/** câmera com MOTIVO: segura A desde o corte e faz UM movimento de `dur` s que CHEGA na palavra `tm` (push-in de p em direção ao alvo). tm = null: travado. */
const mv = (keys: Key[], tm?: number | null, p = 0.1, dur = 0.5): Key[] => {
  const a: Key = { ...keys[0], roll: 0 }; if (tm === undefined || tm === null) return [a];
  const b: Key = { ...a, pos: [0, 1, 2].map((j) => a.look[j] + (a.pos[j] - a.look[j]) * (1 - p)) as V3 }, t1 = Math.max(a.t + 0.05, tm);
  return [a, { ...a, t: Math.max(a.t + 0.001, t1 - dur) }, { ...b, t: t1 }];
};
const k = (isl: string, t: number, pos: V3, look: V3, fov = 44) => K(t, add(ISL[isl], pos), add(ISL[isl], look), fov, 0);

/** a câmera do quadro zero e do último plano: UMA constante */
const FZC: CamState = { pos: [1.8, 3.6, 6.6], look: [1.9, 2.15, -1.4], fov: 44, roll: 0 };
const SHOTS: Shot[] = [
  { name: "quadro zero: o homem mexe o tacho de amendoins, luz da janela; o último plano usa FZC exato", t0: 0, keys: [], fn: () => FZC },
  shot("«Según su familia, lo hizo un joven japonés»: rua da fábrica, ele chega de mala pela calçada", T.segun, mv([k("F", T.segun, [-2.0, 3.0, 11.0], [-2.0, 2.0, -1.0])], null)),
  shot("«…una fábrica de botones» (corte da régua): dentro da fábrica, botões na esteira", C1, mv([k("FI", C1, [0.7, 3.0, 9.8], [0.7, 2.2, -0.5])], null)),
  shot("«Pero llegó la guerra»: outro lado da rua, o jornal bate na parede, o chefe sai da porta", T.pero, mv([k("F", T.pero, [8.0, 3.4, 10.0], [-0.8, 2.4, -1.5])], T.espia, 0.08)),
  shot("«…y lo cerró todo» (corte da régua): a porta fecha, cadeado e carimbo CERRADO", C2, mv([k("F", C2, [0.2, 2.8, 8.8], [0.1, 2.3, -1.5], 44)], null)),
  shot("«con su esposa y cinco hijos»: a família em fila diante da fábrica fechada", T.esposa, mv([k("F", T.esposa, [0.0, 2.6, 13.5], [0.0, 1.9, 0.0])], null)),
  shot("«¿Qué haces sin trabajo, tan lejos de casa?»: diante do tacho vazio, o fogão apagado", T.que, mv([k("R", T.que, [0.2, 3.4, 9.8], [0.3, 1.6, -0.3])], T.lejos, 0.1)),
  shot("«…en un cuarto» (corte da régua): de cima, o tacho vazio e ele; os doces caem", C3, mv([k("R", C3, [0.4, 10.5, 6.5], [0.4, 0.8, -0.3], 48)], T.dulces, 0.08)),
  shot("«Y un día quiso copiar la botana de su niñez»: close, o balão da lembrança", T.dia, mv([k("R", T.dia, [0.9, 2.9, 10.6], [0.8, 2.9, 0.0])], null)),
  shot("«cacahuate cubierto de harina de arroz, con salsa de soya»: a mesa dos ingredientes", T.cacahuate, mv([k("R", T.cacahuate, [-0.3, 3.2, 5.4], [-3.3, 1.8, -1.9], 44)], T.harinaA, 0.06)),
  shot("«Pero aquí era difícil conseguir harina de arroz» (corte da régua): o saco de arroz murcha, ✖", C4, mv([k("R", C4, [-6.0, 2.7, 3.4], [-3.0, 1.5, -1.6], 44)], T.dificil, 0.06)),
  shot("«Así que usó harina de trigo»: o saco de trigo cai, a farinha voa no tacho, a casca se forma", T.asi, mv([k("R", T.asi, [4.6, 4.3, 12.6], [1.5, 1.6, -0.3], 44)], T.trigo, 0.06)),
  shot("«…con cáscara crujiente» (corte da régua): o cacahuate gigante, a casca", C5, mv([k("P", C5, [0.0, 2.6, 15.0], [0.0, 2.3, 0.4], 40)], null)),
  shot("«Los clientes, al comprarlo, decían»: a fila na banca, saquinhos de papel", T.clientes, mv([k("M", T.clientes, [0.6, 3.0, 11.8], [0.1, 1.9, 0.2])], T.japones, 0.1)),
  shot("«Del japonés. Así se quedó el nombre»: close da bolsa no balcão, o nome vira etiqueta", T.japones2, mv([k("M", T.japones2, [2.6, 2.7, 6.6], [0.7, 1.9, 0.1], 40)], null)),
  shot("«Se llamaba Yoshigei Nakatani»: La Merced, a rua do mercado (as fotos reais entram por cima)", T.se, mv([k("L", T.se, [0.4, 3.2, 10.5], [0.0, 3.3, -8.0], 46)], null)),
  shot("«…en La Merced» (corte da régua): outro ângulo, as bancas coloridas", C6, mv([k("L", C6, [3.0, 2.8, 6.0], [-2.0, 2.6, -6.0], 46)], null)),
  shot("«A su madre le había prometido»: o cais, a mãe acena, o navio parte (lembrança)", T.madre, mv([k("D", T.madre, [0.2, 3.0, 15.0], [0.2, 2.2, 0.0])], T.triunfare, 0.06)),
  shot("«Volvió casi cuarenta años después» (corte da régua): o túmulo, calma, ele de costas", C7, mv([k("G", C7, [4.0, 2.7, 11.6], [0.0, 1.5, 0.0], 44)], T.tumba, 0.08)),
  { name: "«Harina de trigo, salsa de soya… Por eso…»: câmera EXATA do quadro zero", t0: T.harina, keys: [], fn: () => FZC },
].sort((a, b) => a.t0 - b.t0);

const HID: WorkerState = { p: [0, -50, 0], yaw: 0, pose: "idle", scale: 0 };
const WORKER: [number, WorkerState][] = [[0, HID]];

// ---------------------------------------------------------------- projeção de pontos do mundo para a tela (rótulos que acompanham a câmera)
const shotAt = (t: number) => { let s = SHOTS[0]; for (const x of SHOTS) if (t >= x.t0) s = x; return s; };
const camNow = (t: number): CamState => { const s = shotAt(t); return s.fn ? s.fn(t) : keyed(s.keys, t); };
const proj = (t: number, p: V3): [number, number] => {
  const c = camNow(t), f = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]], fl = Math.hypot(...f), fn = f.map((x) => x / fl);
  const r = [-fn[2], 0, fn[0]], rl = Math.hypot(r[0], r[2]), rn = [r[0] / rl, 0, r[2] / rl];
  const u = [rn[1] * fn[2] - rn[2] * fn[1], rn[2] * fn[0] - rn[0] * fn[2], rn[0] * fn[1] - rn[1] * fn[0]];
  const v = [p[0] - c.pos[0], p[1] - c.pos[1], p[2] - c.pos[2]], z = v[0] * fn[0] + v[1] * fn[1] + v[2] * fn[2];
  const th = Math.tan((c.fov * Math.PI) / 360), x = (v[0] * rn[0] + v[2] * rn[2]) / (z * th * (1080 / 1920)), y = (v[0] * u[0] + v[1] * u[1] + v[2] * u[2]) / (z * th);
  return [540 + x * 540, 960 - y * 960];
};
const W = (isl: string, p: V3): V3 => add(ISL[isl], p);

// ---------------------------------------------------------------- painéis extras
const LOOP_A = words[words.length - 1].end + 0.04;
const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t >= LOOP_A) return null; // depois da última palavra o topo fica vazio: a ferramenta de pós-produção escreve o gancho
  const loop = false, kk = win(t, -1, T.segun - 0.02, 0.12); if (kk <= 0) return null;
  const te = loop ? 0 : t;                                   // o estado «de volta» é EXATAMENTE o do quadro zero
  const grp = [[0, 1, 2], [3], [4, 5, 6], [7]];
  const wd = (i: number) => {
    const w = words[i], on = te >= w.start - 0.05, now = on && te < w.end + 0.12;
    return <span key={i} style={{ fontFamily: FONT, fontSize: 92, lineHeight: 1.0, color: now ? "#ffd400" : "#ffffff", opacity: on ? 1 : 0.55, display: "inline-block", transform: now ? "scale(1.04)" : undefined, ...stroke(13, "#2a1608") }}>{w.text.replace(/[.,]/g, "").toUpperCase() + (/\.$/.test(w.text) ? "." : "")}</span>;
  };
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 130, opacity: kk }}>{grp.map((g, i) => <div key={i} style={{ display: "flex", justifyContent: "center", gap: 44 }}>{g.map(wd)}</div>)}</div>;
};
/** ✖ vermelho sobre um ponto do mundo */
const Cross: React.FC<{ t: number; a: number; b: number; at: V3 }> = ({ t, a, b, at }) => {
  const kk = win(t, a, b, 0.12); if (kk <= 0) return null;
  const [x, y] = proj(t, at), s = pop(t, a, 0.28);
  return <svg viewBox="0 0 100 100" width="260" height="260" style={{ position: "absolute", left: x - 130, top: y - 130, opacity: kk, transform: `scale(${s})` }}><path d="M18 18 L82 82 M82 18 L18 82" stroke="#14202b" strokeWidth="26" strokeLinecap="round" /><path d="M18 18 L82 82 M82 18 L18 82" stroke="#ff2d2d" strokeWidth="16" strokeLinecap="round" /></svg>;
};
/** rótulo que acompanha um ponto do mundo (com clamp para caber inteiro no quadro) */
const Lbl: React.FC<{ t: number; a: number; b: number; at: V3; text: string; dx?: number; dy?: number; size?: number; col?: string; rot?: number }> = ({ t, a, b, at, text, dx = 0, dy = 0, size = 78, col = "#ffd400", rot = -3 }) => {
  const kk = win(t, a, b, 0.15); if (kk <= 0) return null;
  const [px, py] = proj(t, at), half = text.length * size * 0.31 + 24, x = Math.min(1080 - half, Math.max(half, px + dx)), y = Math.min(1250, Math.max(80, py + dy));
  return <div style={{ position: "absolute", left: x - 400, width: 800, top: y - size / 2, display: "flex", justifyContent: "center", opacity: kk, transform: `rotate(${rot}deg) scale(${pop(t, a, 0.3)})` }}><span style={{ fontFamily: FONT, fontSize: size, color: col, lineHeight: 1, whiteSpace: "nowrap", ...stroke(12, "#16283a") }}>{text}</span></div>;
};
/** balão de fala projetado de um ponto do mundo (clamp no quadro) */
const Bub: React.FC<{ t: number; a: number; b: number; at: V3; text: string; size?: number; dy?: number }> = ({ t, a, b, at, text, size = 62, dy = 0 }) => {
  const kk = win(t, a, b, 0.15); if (kk <= 0) return null;
  const [px, py] = proj(t, at), w = text.length * size * 0.5 + 60, x = Math.min(1080 - w / 2 - 20, Math.max(w / 2 + 20, px)), y = Math.min(1180, Math.max(120, py + dy));
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - size * 0.8, width: w, opacity: kk, transform: `scale(${pop(t, a, 0.3)})`, transformOrigin: "50% 100%" }}>
      <div style={{ background: "#ffffff", border: "8px solid #16283a", borderRadius: 44, padding: "6px 10px 12px", textAlign: "center", boxShadow: "0 8px 0 #00000055" }}>
        <span style={{ fontFamily: FONT, fontSize: size, color: "#16283a", lineHeight: 1.05, whiteSpace: "nowrap" }}>{text}</span>
      </div>
      <svg viewBox="0 0 60 40" width="64" height="40" style={{ position: "absolute", left: w / 2 - 32 + (px - x) * 0.5, top: "100%", marginTop: -6 }}><path d="M6 0 L30 36 L54 0 Z" fill="#ffffff" stroke="#16283a" strokeWidth="8" strokeLinejoin="round" /><path d="M10 -2 L50 -2" stroke="#ffffff" strokeWidth="12" /></svg>
    </div>
  );
};
/** carimbo grande em cima */
const Plate: React.FC<{ t: number; a: number; b: number; text: string; top: number; col: string; edge: string; size?: number; rot?: number; plate?: string }> = ({ t, a, b, text, top, col, edge, size = 124, rot = 3, plate }) => {
  const kk = win(t, a, b, 0.15); if (kk <= 0) return null;
  const inner = <span style={{ fontFamily: FONT, fontSize: size, color: col, lineHeight: 1, whiteSpace: "nowrap", ...stroke(16, edge) }}>{text}</span>;
  return <div style={{ position: "absolute", left: 0, width: 1080, top, display: "flex", justifyContent: "center", opacity: kk, transform: `rotate(${rot}deg) scale(${pop(t, a, 0.3)})` }}>{plate ? <div style={{ padding: "6px 36px 14px", borderRadius: 36, background: plate, border: `10px solid ${edge}` }}>{inner}</div> : inner}</div>;
};
/** o painel (hud.tsx) encolhe e volta em cada corte duro (cutKick); texto que deve ficar firme no corte desfaz esse pulo */
const kickOf = (t: number) => { for (const c of CUTS) if (t >= c && t < c + 0.22) return 0.72 + 0.28 * outBack(prog(t, c, c + 0.22)); return 1; };
const Steady: React.FC<{ t: number; children: React.ReactNode }> = ({ t, children }) => <div style={{ position: "absolute", inset: 0, transform: `scale(${1 / kickOf(t)})`, transformOrigin: "50% 30%" }}>{children}</div>;
/** a pergunta do fim, no topo, de «Se llamaba» até «Volvió» */
const Question: React.FC<{ t: number }> = ({ t }) => {
  const kk = win(t, T.se, T.volvio - 0.1, 0.25); if (kk <= 0) return null; // some ANTES do túmulo e do corte para o quadro zero
  const s = pop(t, T.se, 0.4), ln = (txt: string, col: string, sz: number) => <div style={{ display: "flex", justifyContent: "center" }}><span style={{ fontFamily: FONT, fontSize: sz, lineHeight: 1.05, color: col, whiteSpace: "nowrap", ...stroke(13, "#16283a") }}>{txt}</span></div>;
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 140, opacity: kk, transform: `scale(${s})`, transformOrigin: "50% 0%" }}>{ln("¿LOS HAS PROBADO?", "#ffd400", 96)}{ln("DI DE DÓNDE ERES.", "#ffffff", 92)}</div>;
};
const Place: React.FC<{ t: number }> = ({ t }) => {
  const a = T.yoshi - 0.1, b = T.madre - 0.15, kk = win(t, a, b, 0.2); if (kk <= 0) return null;
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 392, display: "flex", justifyContent: "center", opacity: kk, transform: `scale(${pop(t, a, 0.3)})` }}><span style={{ fontFamily: FONT, fontSize: 66, color: "#ffffff", whiteSpace: "nowrap", ...stroke(12, "#16283a") }}>YOSHIGEI NAKATANI</span></div>;
};
const Counter: React.FC<{ t: number; a: number; b: number; label: string; v: string; y?: number }> = ({ t, a, b, label, v, y = 205 }) => {
  const kk = win(t, a, b, 0.2); if (kk <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: y, display: "flex", justifyContent: "center", opacity: kk, transform: `scale(${pop(t, a, 0.3)})` }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 18, padding: "10px 32px 14px", borderRadius: 60, background: "#15202bf0", border: "5px solid #ffffff44", boxShadow: "0 8px 0 #00000066" }}>
        <span style={{ fontFamily: FONT, fontSize: 48, color: "#cfe6ff", letterSpacing: 2 }}>{label}</span>
        <span style={{ fontFamily: FONT, fontSize: 70, color: "#ffd400", lineHeight: 1, width: 80, textAlign: "left", ...stroke(9, "#101820") }}>{v}</span>
      </div>
    </div>
  );
};
const NameOnBag: React.FC<{ t: number }> = ({ t }) => <Lbl t={t} a={T.nombre} b={T.se - 0.1} at={W("M", [COUNTER_X, 2.0, 0.5])} text="DEL JAPONÉS" size={88} dy={20} />;

const Extras: React.FC<{ t: number }> = ({ t }) => {
  const rice = W("R", [RICE_SACK[0], 1.7, RICE_SACK[2]]), soy = W("R", [TABLE_ITEMS.bottle[0], 2.0, TABLE_ITEMS.bottle[2]]);
  const wheat = W("R", [WHEAT_SACK[0], 1.8, WHEAT_SACK[2]]);
  const c1 = custAt(1, t);
  const ym = W("D", [YM_AT(t)[0], YM_AT(t)[1] + 2.0, YM_AT(t)[2]]);
  void MOTHER_AT; void THOUGHT_AT; void wheatPos; void SKY; void sceneAt; void NEWS_AT;
  const np = NEWS_AT(t);
  return (
    <>
      <Hook t={t} />
      <Steady t={t}><Question t={t} /><Place t={t} /></Steady>
      <Counter t={t} a={T.cinco} b={T.que - 0.1} label="HIJOS" v={count(t, T.cinco + 0.05, T.hijosEnd - 0.1, 0, 5)} />
      <Counter t={t} a={T.clientes + 0.2} b={T.se - 0.15} label="CLIENTES" v={String(clientsServed(t))} />
      <Lbl t={t} a={T.botones} b={T.botonesEnd + 0.9} at={W("FI", [1.9, 1.7, 0.0])} text="BOTONES" size={80} dy={-40} />
      <Lbl t={t} a={T.guerra - 0.1} b={C2 - 0.15} at={W("F", [np[0], 3.0, np[2]])} text="GUERRA" size={96} col="#ff4a3a" rot={-8} />
      <Plate t={t} a={C2 + 0.7} b={T.esposa + 0.5} text="CERRADO" top={330} col="#ffffff" edge="#7a1010" size={120} rot={-4} plate="#e0262b" />
      <Plate t={t} a={T.que} b={T.el - 0.05} text="¿TÚ QUÉ CREES?" top={330} col="#ffd400" edge="#3a2300" size={100} rot={-2} />
      <Lbl t={t} a={T.harinaA} b={C4 - 0.15} at={rice} text="HARINA DE ARROZ" size={58} dy={-200} col="#ffffff" />
      <Lbl t={t} a={T.soyaW - 0.05} b={C4 - 0.15} at={soy} text="SOYA" size={84} dy={-90} />
      <Lbl t={t} a={C4 + 0.05} b={T.asi - 0.1} at={rice} text="ARROZ" size={86} dy={-140} />
      <Cross t={t} a={T.dificil + 0.15} b={T.asi - 0.1} at={W("R", [RICE_SACK[0], 1.2, RICE_SACK[2] + 0.6])} />
      <Lbl t={t} a={T.trigo - 0.05} b={C5 - 0.05} at={wheat} text="TRIGO" size={92} dy={-60} />
      <Plate t={t} a={T.nuevo - 0.1} b={T.crujEnd + 0.1} text="¡NUEVO!" top={330} col="#ffd400" edge="#3a2300" size={140} rot={-4} />
      <Lbl t={t} a={Math.max(T.cascara, C5 + 0.05)} b={T.clientes - 0.1} at={W("P", [1.9, 3.3, 1.6])} text="CÁSCARA" size={86} dy={-60} col="#ffffff" rot={4} />
      <Bub t={t} a={T.japones - 0.35} b={T.japonesEnd + 0.15} at={W("M", [c1.p[0], 3.0, c1.p[2]])} text="¡LOS DEL JAPONÉS!" size={56} />
      <NameOnBag t={t} />
      <Bub t={t} a={T.triunfare - 0.05} b={T.volvereEnd + 0.2} at={ym} text="¡TRIUNFARÉ Y VOLVERÉ!" size={50} dy={-30} />
    </>
  );
};

const hud: HudData = {
  pills: [], titles: [], alerts: [T.espia + 0.05], rewinds: [], crosses: [], stamps: [],
  capOff: [-1, T.segun],
  capBig: [T.harina, 380, 76, LOOP_A, true],
  reward: { a: T.end + 5, len: 0, top: "", big: () => "", sub: "" },
  Extra: Extras,
};
const LIGHT = (t: number) => (sceneAt(t) === "G" ? 0.9 : 1);
export const EP: Episode = {
  SHOTS, DYN, WORKER, COSTUME: COSTUMES.worker, HUD: hud, World, SFX, EXPOSURE, LIGHT,
  ENV: { bg: "#f6dcae", fog: "#f3e1bd", fogNear: 120, fogFar: 520, hemiSky: "#fff3dc", hemiGround: "#d9b896", hemiI: 1.2, sun: "#fff0d0", sunI: 2.0 },
};
void dynAt; void clamp; void lerp; void ease; void C1; void C2; void C3; void C4; void C5; void C6; void C7;
export { T, C1, C2, C3, C4, C5, C6, C7 };
