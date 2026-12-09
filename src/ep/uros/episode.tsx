// E33 — Islas de los Uros (ecos-del-tiempo, Shorts). Câmera, painel e luz do episódio. Abre no piso dourado da ilha: a mulher acaba de
// jogar a braçada de capim para a direita (versão de brinquedo do plano realista 1); fecho que EMENDA no quadro zero (mesma câmera FZC,
// mesmo gesto um quadro antes, o topo volta ao gancho). Câmera com MOTIVO (mv/mv2): parada desde o corte e UM movimento de ≈0,5 s
// que chega na palavra. Tempo = palavras (find/endOf), nunca segundo literal.
import React from "react";
import { CamState, K, Key, Shot, keyed } from "../../toy/cam";
import { words } from "../../toy/cues";
import type { Episode } from "../../toy/episode";
import { FONT, HudData, pop, stroke, win } from "../../toy/hud";
import { V3, clamp, ease, fract, lerp, prog } from "../../toy/kit";
import type { WorkerState } from "../../toy/story";
import { COSTUMES } from "../../toy/worker";
import { C1, C2, C3, C4, C5, C6, C7, SFX, T } from "./cues";
import {
  BH, BW, B_POS, FALL, FZ_CAM, FZ_LOOK, I_K, I_M, I_W, ISL, N_HOUSE, ROPE_I, RI, ROT_C, SOAK_C, GOLD_C, FRESH_C, T_BACK, T_HOME,
  World, add, blockY, dawnK, driftI, islN, layersAt, occ, sceneAt, stackTop,
} from "./world";
import { EXPOSURE } from "./exposure";

const DYN = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; // câmera travada: sem câmera na mão
const shot = (name: string, t0: number, keys: Key[]): Shot => ({ name, t0, keys, fn: (t) => keyed(keys, t) });
/** câmera com MOTIVO: segura A desde o corte e faz UM movimento de `dur` s que CHEGA na palavra `tm` (push-in de p em direção ao alvo). tm = null: travado. */
const mv = (keys: Key[], tm?: number | null, p = 0.1, dur = 0.5): Key[] => {
  const a: Key = { ...keys[0], roll: 0 }; if (tm === undefined || tm === null) return [a];
  const b: Key = { ...a, pos: [0, 1, 2].map((j) => a.look[j] + (a.pos[j] - a.look[j]) * (1 - p)) as V3 }, t1 = Math.max(a.t + 0.05, tm);
  return [a, { ...a, t: Math.max(a.t + 0.001, t1 - dur) }, { ...b, t: t1 }];
};
/** câmera com MOTIVO entre dois enquadramentos: segura A e faz UM movimento de `dur` s que chega em B na palavra `tm` */
const mv2 = (a: Key, b: Key, tm: number, dur = 0.55): Key[] => {
  const t1 = Math.max(a.t + 0.05, tm);
  return [{ ...a, roll: 0 }, { ...a, roll: 0, t: Math.max(a.t + 0.001, t1 - dur) }, { ...b, roll: 0, t: t1 }];
};
const k = (isl: string, t: number, pos: V3, look: V3, fov = 46) => K(t, add(ISL[isl], pos), add(ISL[isl], look), fov, 0);

/** a câmera do quadro zero e do último plano: UMA constante (composição do plano realista 1: 38% de cima só céu azul, cabeça da
 *  mulher a ≈40–45% do topo, de três quartos olhando para a direita, o lago azul-escuro a ≈68% da altura, casinha baixa à esquerda) */
const FZC: CamState = { pos: add(ISL.F, FZ_CAM), look: add(ISL.F, FZ_LOOK), fov: 44, roll: 0 };
/** a casinha da noite, já do lado da Bolívia (o empurrão da câmera chega na porta em «despiertas») */
const NHF = add(islN(T.despiertas + 2), N_HOUSE);
const SHOTS: Shot[] = [
  { name: "quadro zero: a mulher acaba de jogar a braçada de capim para a direita; o último plano usa FZC exato", t0: 0, keys: [], fn: () => FZC },
  shot("«…su isla…» (coberto pelo plano realista 2): a ilha rente à água, a borda escura e encharcada", T.isla0, mv([k("I", T.isla0, [13.5, 0.75, 15.5], [0.5, 1.1, 0.0])], null)),
  shot("«¿Su isla? Sí:» — o brinquedo entra: a ilha de capim dourado boiando no lago azul", T.su2, mv([k("I", T.su2, [11.5, 8.0, 18.5], [0.0, 0.6, 0.5])], null)),
  shot("«…no es de tierra (✖), es de pasto… y flota» (corte da régua): rente à água, a borda da ilha; balança em «flota»", C1, mv([k("I", C1, [2.0, 0.65, 16.0], [-0.2, 1.0, 0.0])], T.pasto1, 0.12)),
  shot("«Abajo, en el agua, ese pasto se pudre. Sin parar.»: a câmera desce pela borda até o corte; a camada de baixo escurece, bolhas", T.abajo1,
    mv2(k("S", T.abajo1, [0.4, 2.3, 8.5], [0.3, 0.7, 0.0], 44), k("S", 0, [0.4, -0.55, 8.0], [0.3, -0.65, 0.0], 44), T.agua, 0.6)),
  shot("«¿Cómo vive una familia encima de un piso que se pudre… sin hundirse?» (corte da régua): a família na ilha; a linha d'água marcada", C2,
    mv([k("I", C2, [6.0, 2.6, 14.5], [0.0, 1.0, 1.0], 44)], T.hundirse, 0.1)),
  shot("«La base: bloques de raíces…»: o corte com a base embaixo (fora da faixa da foto f-1), a base acende", T.laBase, mv([k("S", T.laBase, [0.0, 0.55, 11.0], [0.0, 0.55, 0.0], 44)], null)),
  shot("«…todas enredadas, de uno o dos metros de grueso» (corte da régua): o bloco sobe do lodo depois da foto; régua 1–2 M", C3, mv([k("R", C3, [0.25, -2.2, 12.6], [0.25, -2.2, 0.0], 44)], null)),
  shot("«Flotan solitos, como un corcho»: o obreiro afunda o bloco e ele volta; a rolha boia igual", T.flotan, mv([k("R", T.flotan, [-0.1, 1.2, 12.8], [-0.1, -0.3, -1.0], 44)], null)),
  shot("«Los cortan… y los atan unos con otros. El ancla…»: serrote, nós de corda, a balsa; cordas descem em «ancla»", T.losCortan, mv([k("R", T.losCortan, [4.4, 4.9, 6.6], [0.9, 0.2, -2.4], 46)], null)),
  shot("«…sogas largas, hasta estacas clavadas en el fondo del lago» (corte da régua): a câmera desce pela corda até as estacas", C4,
    mv2(k("S", C4, [5.2, -2.0, 7.5], [5.4, -2.6, -0.8], 44), k("S", 0, [8.7, -7.6, 10.5], [9.0, -8.8, -1.4], 44), T.estacas, 0.9)),
  shot("«Si no, la isla se va flotando»: a corda solta (⚠), a ilha sai do quadro com o vento; ⏪ volta e a corda segura", T.siNo, mv([k("I", T.siNo, [0.0, 9.5, 30.0], [0.0, 0.3, 0.0])], null)),
  shot("«El piso: capas y capas de pasto cortado, entrelazado» (corte da régua): as camadas caem cruzadas sobre a base", C5, mv([k("S", C5, [0.2, 0.7, 14.5], [0.2, -0.5, 0.0], 44)], null)),
  shot("«Lo de abajo se pudre… y cada pocas semanas o meses, le ponen una capa nueva»: a de baixo some (↓), calendário, camada nova (↑)", T.lo,
    mv2(k("S", T.lo, [-1.6, -0.45, 7.6], [-1.6, -0.65, 0.0], 44), k("S", 0, [-1.0, 1.0, 8.6], [-1.0, 0.45, 0.0], 44), T.capaNueva, 0.6)),
  shot("«Se pudre por abajo… y crece por arriba»: o corte inteiro de outro ângulo; segunda volta; o nível fica ✔", T.sePudre4, mv([k("S", T.sePudre4, [-1.6, 0.4, 13.5], [0.0, -0.4, 0.0], 44)], null)),
  shot("«Ese pasto se llama totora»: a touceira viva na água; push em «totora»", T.ese3, mv([k("T", T.ese3, [2.2, 1.6, 7.2], [0.0, 2.0, 0.0])], T.totora, 0.12)),
  shot("«…ellos son los uros, en el lago Titicaca, en el Perú» (corte da régua): a família acena (foto f-2 por cima)", C6, mv([k("I", C6, [-0.1, 1.5, 15.6], [-0.1, 5.4, 0.0], 44)], null)),
  shot("«…cerca de cien islas así. Como bromean allá:»: o lago do alto, dezenas de ilhazinhas; a câmera abre até «cien»", T.cerca,
    mv2(k("A", T.cerca, [0.0, 26.0, 34.0], [0.0, 0.0, -4.0], 50), k("A", 0, [0.0, 70.0, 72.0], [0.0, 0.0, -14.0], 52), T.cien, 0.8)),
  shot("«sin ancla, te acuestas en el Perú… y te despiertas en Bolivia» (corte da régua): noite, a ilha sem corda cruza a linha; amanhece; push na porta", C7,
    mv2(k("N", C7, [0.3, 4.6, 11.5], [0.0, 0.8, -1.5]), K(0, add(ISL.N, [NHF[0] + 6.4, 2.6, NHF[2] + 4.2]), add(ISL.N, [NHF[0] + 1.0, 1.1, NHF[2] - 0.6]), 44, 0), T.despiertas, 0.6)),
  shot("«Por eso nadie arregla el piso: le ponen otro encima, una y otra vez…»: a ilha de lado, camadas novas caindo", T.porEso, mv([k("S", T.porEso, [4.2, 2.0, 11.0], [0.4, 0.0, -1.2])], null)),
  { name: "«…y hoy, le toca a ella.»: câmera EXATA do quadro zero", t0: T.yHoy, keys: [], fn: () => FZC },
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
  if (t >= LOOP_A) return null; // depois da última palavra o topo fica vazio: a ferramenta de pós-produção (realista.py, CAUDA) escreve o gancho
  const kk = win(t, -1, T.su2 - 0.02, 0.12); if (kk <= 0) return null;
  const grp = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [9, 10, 11], [12, 13, 14], [15]];
  const wd = (i: number) => {
    const w = words[i], on = t >= w.start - 0.05, now = on && t < w.end + 0.12;
    return <span key={i} style={{ fontFamily: FONT, fontSize: 80, lineHeight: 1.0, color: now ? "#ffd400" : "#ffffff", opacity: on ? 1 : 0.55, display: "inline-block", transform: now ? "scale(1.04)" : undefined, ...stroke(12, "#2a1608") }}>{w.text.replace(/[.,]/g, "").toUpperCase() + (/\.$/.test(w.text) ? "." : "")}</span>;
  };
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 120, opacity: kk }}>{grp.map((g, i) => <div key={i} style={{ display: "flex", justifyContent: "center", gap: 36 }}>{g.map(wd)}</div>)}</div>;
};
/** ✖ vermelho sobre um ponto do mundo */
const Cross: React.FC<{ t: number; a: number; b: number; at: V3; size?: number; dy?: number }> = ({ t, a, b, at, size = 220, dy = 0 }) => {
  const kk = win(t, a, b, 0.12); if (kk <= 0) return null;
  const [px, py] = proj(t, at), s = pop(t, a, 0.28), x = clamp(px, size / 2 + 10, 1070 - size / 2), y = clamp(py + dy, 120 + size / 2, 1250);
  return <svg viewBox="0 0 100 100" width={size} height={size} style={{ position: "absolute", left: x - size / 2, top: y - size / 2, opacity: kk, transform: `scale(${s})` }}><path d="M18 18 L82 82 M82 18 L18 82" stroke="#14202b" strokeWidth="26" strokeLinecap="round" /><path d="M18 18 L82 82 M82 18 L18 82" stroke="#ff2d2d" strokeWidth="16" strokeLinecap="round" /></svg>;
};
/** ✔ verde sobre um ponto do mundo */
const Check: React.FC<{ t: number; a: number; b: number; at: V3; size?: number; dx?: number; dy?: number }> = ({ t, a, b, at, size = 170, dx = 0, dy = 0 }) => {
  const kk = win(t, a, b, 0.12); if (kk <= 0) return null;
  const [px, py] = proj(t, at), s = pop(t, a, 0.3), x = clamp(px + dx, size / 2 + 10, 1070 - size / 2), y = clamp(py + dy, 120 + size / 2, 1250);
  return <svg viewBox="0 0 100 100" width={size} height={size} style={{ position: "absolute", left: x - size / 2, top: y - size / 2, opacity: kk, transform: `scale(${s})` }}><path d="M14 52 L40 78 L88 22" fill="none" stroke="#14202b" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" /><path d="M14 52 L40 78 L88 22" fill="none" stroke="#3ee06a" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" /></svg>;
};
/** rótulo que acompanha um ponto do mundo (com clamp para caber inteiro no quadro) */
const Lbl: React.FC<{ t: number; a: number; b: number; at: V3; text: string; dx?: number; dy?: number; size?: number; col?: string; rot?: number; ymin?: number; ymax?: number }> = ({ t, a, b, at, text, dx = 0, dy = 0, size = 78, col = "#ffd400", rot = -3, ymin = 80, ymax = 1250 }) => {
  const kk = win(t, a, b, 0.15); if (kk <= 0) return null;
  const [px, py] = proj(t, at), half = text.length * size * 0.31 + 24, x = Math.min(1080 - half, Math.max(half, px + dx)), y = Math.min(ymax, Math.max(ymin, py + dy));
  return <div style={{ position: "absolute", left: x - 400, width: 800, top: y - size / 2, display: "flex", justifyContent: "center", opacity: kk, transform: `rotate(${rot}deg) scale(${pop(t, a, 0.3)})` }}><span style={{ fontFamily: FONT, fontSize: size, color: col, lineHeight: 1, whiteSpace: "nowrap", ...stroke(12, "#16283a") }}>{text}</span></div>;
};
/** carimbo grande */
const Plate: React.FC<{ t: number; a: number; b: number; text: string; top: number; col: string; edge: string; size?: number; rot?: number; plate?: string }> = ({ t, a, b, text, top, col, edge, size = 124, rot = 3, plate }) => {
  const kk = win(t, a, b, 0.15); if (kk <= 0) return null;
  const inner = <span style={{ fontFamily: FONT, fontSize: size, color: col, lineHeight: 1, whiteSpace: "nowrap", ...stroke(16, edge) }}>{text}</span>;
  return <div style={{ position: "absolute", left: 0, width: 1080, top, display: "flex", justifyContent: "center", opacity: kk, transform: `rotate(${rot}deg) scale(${pop(t, a, 0.3)})` }}>{plate ? <div style={{ padding: "6px 36px 14px", borderRadius: 36, background: plate, border: `10px solid ${edge}` }}>{inner}</div> : inner}</div>;
};
/** o povo e o lago, em duas linhas, ACIMA da faixa da foto f-2 (y < 520): cada linha acende na sua palavra */
const BigName: React.FC<{ t: number; a: number; a2: number; b: number }> = ({ t, a, a2, b }) => {
  const kk = win(t, a, b, 0.15); if (kk <= 0) return null;
  const ln = (txt: string, sz: number, col: string, s: number) => <div style={{ display: "flex", justifyContent: "center", transform: `scale(${s})`, opacity: s > 0 ? 1 : 0 }}><span style={{ fontFamily: FONT, fontSize: sz, lineHeight: 1.04, color: col, whiteSpace: "nowrap", ...stroke(15, "#3a2300") }}>{txt}</span></div>;
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 190, opacity: kk, transform: "rotate(-3deg)", transformOrigin: "50% 40%" }}>{ln("LOS UROS", 124, "#ffd400", pop(t, a, 0.35))}{ln("LAGO TITICACA", 92, "#ffffff", pop(t, a2, 0.35))}</div>;
};
/** contador em pílula (a entrada anima só no início da janela: não repica nos cortes de dentro) */
const Counter: React.FC<{ t: number; a: number; b: number; label: string; v: string; y?: number; vw?: number; vcol?: string }> = ({ t, a, b, label, v, y = 205, vw = 80, vcol = "#ffd400" }) => {
  const kk = win(t, a, b, 0.2); if (kk <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: y, display: "flex", justifyContent: "center", opacity: kk, transform: `scale(${pop(t, a, 0.3)})` }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 18, padding: "10px 32px 14px", borderRadius: 60, background: "#15202bf0", border: "5px solid #ffffff44", boxShadow: "0 8px 0 #00000066" }}>
        <span style={{ fontFamily: FONT, fontSize: 48, color: "#cfe6ff", letterSpacing: 2 }}>{label}</span>
        <span style={{ fontFamily: FONT, fontSize: 70, color: vcol, lineHeight: 1, width: vw, textAlign: "left", whiteSpace: "nowrap", ...stroke(9, "#101820") }}>{v}</span>
      </div>
    </div>
  );
};
/** pílula «PISO» com um medidor de 5 camadas (de baixo para cima): no começo a de baixo apodrece (drena de baixo); no meio do vídeo
 *  segue a pilha do corte (a de baixo some, uma nova acende em cima). Some no meio do vídeo. */
const W1: [number, number] = [T.pudre1 - 0.05, T.laBase - 0.1], W2: [number, number] = [T.lo, T.ese3 - 0.1];
const Panel: React.FC<{ t: number }> = ({ t }) => {
  const k1 = win(t, W1[0], W1[1], 0.2), k2 = win(t, W2[0], W2[1], 0.2), kk = Math.max(k1, k2); if (kk <= 0) return null;
  const a = k2 > 0 ? W2[0] : W1[0];
  let cells: { c: string; h: number }[];
  if (k2 <= 0) {
    const d = lerp(0, 2.6, ease(t, T.pudre1, T.hundirse)), fl = Math.floor(d);
    cells = [0, 1, 2, 3, 4].map((i) => ({ c: i < fl ? ROT_C : i === fl ? (d - fl > 0.5 ? SOAK_C : GOLD_C) : GOLD_C, h: 1 }));
  } else {
    const L = layersAt(t).filter((ly) => t >= ly.b && occ(t, ly) > 0.02);
    cells = L.map((ly, i) => { const dis = ly.d < 1e8 && t >= ly.d; return { c: dis ? ROT_C : ly.fresh && t < ly.b + 1.4 ? FRESH_C : i === 0 ? SOAK_C : GOLD_C, h: occ(t, ly) }; });
  }
  return (
    <div style={{ position: "absolute", left: 690, top: 150, opacity: kk, transform: `scale(${pop(t, a, 0.3)})`, transformOrigin: "50% 0%" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "10px 26px 12px", borderRadius: 50, background: "#15202bf0", border: "5px solid #ffffff44", boxShadow: "0 8px 0 #00000066" }}>
        <span style={{ fontFamily: FONT, fontSize: 56, color: "#ffffff", lineHeight: 1, ...stroke(8, "#101820") }}>PISO</span>
        <div style={{ width: 92, height: 150, borderRadius: 14, border: "4px solid #ffffffaa", background: "#0b1a2a", display: "flex", flexDirection: "column-reverse", padding: 4, gap: 3 }}>
          {cells.map((c, i) => <div key={i} style={{ height: 24 * c.h, borderRadius: 5, background: c.c, boxShadow: "inset 0 -4px 0 #00000033" }} />)}
        </div>
      </div>
    </div>
  );
};
/** calendário de parede: folhas viram em «semanas» e em «meses» (sem número) */
const Calendar: React.FC<{ t: number }> = ({ t }) => {
  const a = T.yCada - 0.05, b = T.sePudre4 - 0.1, kk = win(t, a, b, 0.2); if (kk <= 0) return null;
  const flips = [T.semanas - 0.08, T.semanas + 0.18, T.meses - 0.08, T.meses + 0.18];
  const lbl = t >= T.meses - 0.08 ? "MESES" : t >= T.semanas - 0.08 ? "SEMANAS" : "";
  let fl = -1; for (const f of flips) if (t >= f && t < f + 0.24) fl = prog(t, f, f + 0.24);
  const page = (txt: string) => (
    <div style={{ position: "absolute", left: 0, right: 0, top: 70, bottom: 0, background: "#ffffff", borderRadius: "0 0 18px 18px" }}>
      <div style={{ textAlign: "center", marginTop: 14, fontFamily: FONT, fontSize: 52, color: "#16283a", lineHeight: 1 }}>{txt}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 8, margin: "14px 26px 0" }}>{Array.from({ length: 10 }, (_, i) => <div key={i} style={{ height: 22, borderRadius: 4, background: "#cfdbe6" }} />)}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 40, top: 300, width: 300, height: 290, opacity: kk, transform: `rotate(-4deg) scale(${pop(t, a, 0.3)})`, perspective: 700 }}>
      <div style={{ position: "absolute", inset: 0, top: 18, borderRadius: 20, border: "6px solid #16283a", background: "#2f80ed", overflow: "hidden", boxShadow: "0 10px 0 #00000066" }}>
        {page(lbl)}
        {fl >= 0 ? <div style={{ position: "absolute", left: 0, right: 0, top: 70, height: 202, transformOrigin: "50% 0%", transform: `rotateX(${-fl * 110}deg)`, opacity: 1 - fl * 0.6 }}>{page("")}</div> : null}
      </div>
      {[80, 200].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 0, width: 20, height: 46, borderRadius: 10, background: "#16283a" }} />)}
    </div>
  );
};
/** setas de vento que atravessam a tela da esquerda para a direita (faixas fixas, longe dos rostos e do painel) */
const WindArrows: React.FC<{ t: number; a: number; b: number; bands: number[] }> = ({ t, a, b, bands }) => {
  const kk = win(t, a, b, 0.2); if (kk <= 0) return null;
  return (
    <>
      {bands.map((y, i) => {
        const u = ((t - a) * 1.1 + i * 0.37) % 1, x = -320 + u * 1720, len = 240 + 60 * (i % 2);
        return <svg key={i} viewBox="0 0 300 60" width={len} height={len * 0.2} style={{ position: "absolute", left: x, top: y + 18 * Math.sin(t * 5 + i), opacity: kk * 0.92 }}><path d="M6 30 C70 10 150 50 236 30" fill="none" stroke="#16283a" strokeWidth="20" strokeLinecap="round" /><path d="M6 30 C70 10 150 50 236 30" fill="none" stroke="#ffffff" strokeWidth="11" strokeLinecap="round" /><path d="M222 8 L292 30 L222 52 Z" fill="#ffffff" stroke="#16283a" strokeWidth="6" strokeLinejoin="round" /></svg>;
      })}
    </>
  );
};
/** ⏪ (janela própria: some antes do corte da régua) */
const Rewind: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const kk = win(t, a, b, 0.1); if (kk <= 0) return null;
  return <div style={{ position: "absolute", left: 64, top: 130, width: 200, height: 120, opacity: kk, transform: `scale(${pop(t, a, 0.25)})` }}><svg viewBox="0 0 100 60" width="200" height="120"><path d="M50 4 L50 56 L8 30 Z M92 4 L92 56 L50 30 Z" fill="#fff" stroke="#14202b" strokeWidth="5" strokeLinejoin="round" /></svg></div>;
};
/** Zzz que sobem de um ponto do mundo (quem dorme na casinha) */
const Zzz: React.FC<{ t: number; a: number; b: number; at: V3 }> = ({ t, a, b, at }) => {
  const kk = win(t, a, b, 0.2); if (kk <= 0) return null;
  const [px, py] = proj(t, at);
  return <>{[0, 1, 2].map((i) => { const u = fract((t - a) * 0.75 + i / 3); return <span key={i} style={{ position: "absolute", left: clamp(px + 30 + u * 90, 40, 1000), top: clamp(py - 60 - u * 170, 100, 1300), fontFamily: FONT, fontSize: 46 + 34 * u, color: "#e8f2ff", opacity: kk * (1 - u * 0.8), ...stroke(9, "#16283a") }}>Z</span>; })}</>;
};
/** «!!» de espanto acima da cabeça */
const Bang: React.FC<{ t: number; a: number; b: number; at: V3 }> = ({ t, a, b, at }) => {
  const kk = win(t, a, b, 0.12); if (kk <= 0) return null;
  const [px, py] = proj(t, at), s = pop(t, a, 0.3) * (1 + 0.08 * Math.sin((t - a) * 16));
  return <div style={{ position: "absolute", left: clamp(px - 80, 20, 900), top: clamp(py - 150, 110, 1200), width: 160, textAlign: "center", opacity: kk, transform: `scale(${s}) rotate(8deg)` }}><span style={{ fontFamily: FONT, fontSize: 120, color: "#ffd400", lineHeight: 1, ...stroke(14, "#3a2300") }}>!!</span></div>;
};
/** a pergunta do fim, no topo, de «Bolivia.» até antes de «y hoy» (some antes da frase final e do corte para o quadro zero) */
const Question: React.FC<{ t: number }> = ({ t }) => {
  const kk = win(t, T.bolivia, T.yHoy - 0.1, 0.25); if (kk <= 0) return null;
  const s = pop(t, T.bolivia, 0.4), ln = (txt: string, col: string, sz: number) => <div style={{ display: "flex", justifyContent: "center" }}><span style={{ fontFamily: FONT, fontSize: sz, lineHeight: 1.05, color: col, whiteSpace: "nowrap", ...stroke(13, "#16283a") }}>{txt}</span></div>;
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 140, opacity: kk, transform: `scale(${s})`, transformOrigin: "50% 0%" }}>{ln("¿TÚ VIVIRÍAS AHÍ?", "#ffd400", 90)}{ln("DI DE DÓNDE ERES.", "#ffffff", 74)}</div>;
};
/** a frase final inteira, no céu vazio, de «y hoy» até LOOP_A (o hud acrescentaria «…» depois do ponto; aqui sai exata) */
const EndLine: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.yHoy || t >= LOOP_A) return null;
  const txt = words.filter((w) => w.start >= T.yHoy - 0.1).map((w) => w.text.toUpperCase()).join(" ");
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 380, display: "flex", justifyContent: "center", transform: `scale(${lerp(1.15, 1, prog(t, T.yHoy, T.yHoy + 0.15))})` }}><span style={{ fontFamily: FONT, fontSize: 70, color: "#fff", maxWidth: 980, textAlign: "center", lineHeight: 1.08, ...stroke(14, "#101820") }}>{txt}</span></div>;
};
/** ISLAS: sobe de 1 até perto de 100 e vira «≈ 100» em «cien» (conta só o que a voz diz) */
const islAt = (t: number) => (t >= T.cienEnd - 0.12 ? "≈ 100" : String(Math.round(lerp(1, 96, ease(t, T.cerca, T.cienEnd - 0.12)))));

const Extras: React.FC<{ t: number }> = ({ t }) => {
  const dx = driftI(t), by = blockY(t), top = stackTop(t), ip = islN(t);
  return (
    <>
      <Hook t={t} />
      <Panel t={t} />
      {/* 1. não é de terra: é de pasto */}
      <Lbl t={t} a={T.tierra - 0.03} b={T.esDePasto - 0.05} at={W("I", [-1.0, 4.2, 0.0])} text="¿TIERRA?" size={92} col="#d9a066" rot={-3} ymax={560} />
      <Cross t={t} a={T.tierra + 0.22} b={T.esDePasto - 0.05} at={W("I", [-1.0, 4.2, 0.0])} size={200} />
      <Lbl t={t} a={T.pasto1 - 0.03} b={T.abajo1 - 0.1} at={W("I", [2.2, 4.0, 0.0])} text="PASTO" size={100} col="#c8e85a" rot={3} ymax={560} />
      {/* 2. a pergunta */}
      <Plate t={t} a={T.como1} b={T.laBase - 0.05} text="¿TÚ QUÉ CREES?" top={330} col="#ffd400" edge="#3a2300" size={100} rot={-2} />
      {/* 3. a base (carimbo acima da faixa da foto f-1); a régua só no bloco 3D, depois da foto */}
      <Plate t={t} a={T.base} b={T.uno - 0.1} text="LA BASE" top={330} col="#ffffff" edge="#4a2a10" size={116} rot={-3} plate="#8a5a30" />
      <Lbl t={t} a={T.uno} b={T.flotan - 0.1} at={W("R", [B_POS[0] + BW / 2 + 0.3, by, 0.35])} text="1–2 M" size={86} col="#ffd400" rot={0} dx={150} ymin={560} />
      {/* 4. a âncora */}
      <Plate t={t} a={T.ancla1} b={T.siNo - 0.1} text="EL ANCLA" top={330} col="#ffffff" edge="#0f3a6a" size={116} rot={-3} plate="#2f80ed" />
      <WindArrows t={t} a={T.va} b={T_BACK} bands={[560, 720, 1450]} />
      <Rewind t={t} a={T_BACK} b={C5 - 0.12} />
      <Check t={t} a={T_HOME - 0.05} b={C5 - 0.12} at={W("I", [dx + Math.cos(ROPE_I[0].a) * (RI + 1.0), 1.4, Math.sin(ROPE_I[0].a) * (RI + 1.0)])} size={170} dy={-80} />
      {/* 5. o piso */}
      <Plate t={t} a={C5 + 0.03} b={T.lo - 0.1} text="EL PISO" top={330} col="#ffffff" edge="#4a3000" size={116} rot={-3} plate="#d6a23a" />
      <Calendar t={t} />
      <Check t={t} a={T.arribaEnd - 0.08} b={T.ese3 - 0.1} at={W("S", [2.6, top + 0.2, 0.5])} size={160} dy={-90} />
      {/* 6. o nome (primeira vez na tela), o povo e o lago (acima da faixa da foto f-2), as ilhas */}
      <Plate t={t} a={T.totora} b={C6 - 0.1} text="TOTORA" top={300} col="#c8e85a" edge="#203a10" size={150} rot={-3} />
      <BigName t={t} a={T.uros} a2={T.titicaca} b={T.cerca - 0.1} />
      <Counter t={t} a={T.cerca} b={C7 - 0.1} label="ISLAS" v={islAt(t)} y={300} vw={210} />
      {/* 7. a piada: dorme no Peru, acorda na Bolívia */}
      <Zzz t={t} a={T.acuestas} b={T.despiertas - 0.15} at={W("N", add(ip, [N_HOUSE[0], N_HOUSE[1] + 1.5, N_HOUSE[2] + 1.0]))} />
      <Lbl t={t} a={T.peru2 - 0.03} b={T.despiertas - 0.2} at={W("N", [-3.0, 0.1, -2.6])} text="PERÚ" size={84} col="#ffffff" rot={0} ymin={540} />
      <Lbl t={t} a={T.bolivia - 0.03} b={T.porEso - 0.1} at={W("N", [2.6, 0.1, 5.4])} text="BOLIVIA" size={84} col="#ffd400" rot={0} ymin={540} />
      <Bang t={t} a={T.despiertas + 0.25} b={T.porEso - 0.1} at={W("N", add(ip, [N_HOUSE[0] + 1.22, N_HOUSE[1] + 2.0, N_HOUSE[2] - 0.25]))} />
      <Question t={t} />
      <EndLine t={t} />
      {void C1}{void C2}{void C3}{void C4}{void C7}{void I_K}{void I_M}{void I_W}{void BH}{void FALL}{void dawnK}
    </>
  );
};

const hud: HudData = {
  pills: [], titles: [], alerts: [T.pudre1, T.seVa], rewinds: [], crosses: [], stamps: [],
  capOff: [-1, T.su2],
  capBig: [T.yHoy, 3000, 70, LOOP_A, true], // fora do quadro: só suprime a legenda por palavra; a frase final é desenhada em Extras (EndLine), exata
  reward: { a: T.end + 5, len: 0, top: "", big: () => "", sub: "" },
  Extra: Extras,
};
/** noite na cena N (luz nunca abaixo de ~0,6; o amanhecer leva ≥1,5 s) */
const LIGHT = (t: number) => (sceneAt(t) === "N" ? lerp(0.62, 1.0, dawnK(t)) : 1);
export const EP: Episode = {
  SHOTS, DYN, WORKER, COSTUME: COSTUMES.worker, HUD: hud, World, SFX, EXPOSURE, LIGHT,
  ENV: { bg: "#2c74d6", fog: "#a8d0f2", fogNear: 90, fogFar: 1100, hemiSky: "#f4fbff", hemiGround: "#d8c08a", hemiI: 1.15, sun: "#fff1d6", sunI: 2.0 },
};
export { T, C1, C2, C3, C4, C5, C6, C7 };
