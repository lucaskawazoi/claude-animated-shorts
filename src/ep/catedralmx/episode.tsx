// E26 — Catedral Metropolitana (ecos-del-tiempo, Shorts). Câmera, painel e luz do episódio. Abre numa pessoa agindo (o operário no poço puxa o tubo
// de argila, balde subindo, a catedral torta; em «hundieron» o lado alto desce num tranco e a barra DESNIVEL cai um degrau), gancho em letras
// grandes; fecho que EMENDA no quadro zero (mesma câmera, mesmo gesto um quadro antes, mesmo painel, o topo volta ao gancho apagado).
// Câmera com MOTIVO (mv): parada desde o corte e UM movimento de ≈0,5 s que chega na palavra. Tempo = palavras (find/endOf), nunca segundo literal.
import React from "react";
import { CamState, K, Key, Shot, keyed } from "../../toy/cam";
import { WINS, words } from "../../toy/cues";
import type { Episode } from "../../toy/episode";
import { FONT, HudData, count, pop, stroke, win } from "../../toy/hud";
import { V3, clamp, ease, lerp } from "../../toy/kit";
import type { WorkerState } from "../../toy/story";
import { COSTUMES } from "../../toy/worker";
import { C1, C2, C3, C4, C5, C6, C7, SFX, T } from "./cues";
import { BLD_X, DIFF_MAX, ISL, LAST_T, M_PER_U, World, ZF, jackTop, sinks } from "./world";
import { EXPOSURE } from "./exposure";

const DYN = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; // câmera travada (crítica do Lucas 30/11): sem câmera na mão
const dynAt = (t: number) => { let d = DYN[0]; WINS.forEach((w, i) => { if (t >= w) d = DYN[i]; }); return d; };
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const Kc = (st: V3, t: number, pos: V3, look: V3, fov = 44, roll = 0) => K(t, add(st, pos), add(st, look), fov, roll);
const shot = (name: string, t0: number, keys: Key[], tmax = 1e9): Shot => ({ name, t0, keys, fn: (t) => keyed(keys, Math.min(t, tmax)) });
/** câmera com MOTIVO: segura A desde o corte e faz UM movimento de `dur` s que CHEGA na palavra `tm` (push-in de p em direção ao alvo).
 *  tm = null: travado em A. */
const mv = (keys: Key[], tm?: number | null, p = 0.1, dur = 0.5): Key[] => {
  const a: Key = { ...keys[0], roll: 0 }; if (tm === undefined || tm === null) return [a];
  const b: Key = { ...a, pos: [0, 1, 2].map((j) => a.look[j] + (a.pos[j] - a.look[j]) * (1 - p)) as V3 }, t1 = Math.max(a.t + 0.05, tm);
  return [a, { ...a, t: Math.max(a.t + 0.001, t1 - dur) }, { ...b, t: t1 }];
};
const S = ISL.S, W = ISL.W, Kk = ISL.K;

/** a câmera do quadro zero e do último plano: UMA constante, sem tremor */
const FZC: CamState = { pos: [3.2, 1.9, 30], look: [3.2, -1.0, ZF], fov: 44, roll: 0 };
const SHOTS: Shot[] = [
  { name: "quadro zero: poço, operário, tubo, balde, catedral torta; o último plano usa FZC exato", t0: 0, keys: [], fn: () => FZC },
  shot("«Pero solo del lado alto»: recua, a catedral inteira torta, seta ⬇ e LADO ALTO", T.pero, mv([Kc(S, T.pero, [1.8, 4.0, 34], [1.8, 5.0, 0])], T.ladoAlto, 0.06)),
  shot("«Está hecha sobre el barro de un lago»: o chão vira água azul e depois barro", T.hecha, mv([Kc(W, T.hecha, [0, 13, 5.5], [0, 0, 0.5], 46)], null)),
  shot("«Un barro blando, como una esponja mojada» (corte da régua): esponja gigante apertada", C1, mv([Kc(W, C1, [-3.0, 3.3, 15.5], [-1.0, 1.5, 0], 42)], T.esponja, 0.1)),
  shot("«Y encima, una montaña de piedra»: a catedral pousa na esponja e a espreme", T.encima, mv([Kc(W, T.encima, [11, 4.5, 8.5], [0, 3.8, 0])], T.piedraW + 0.1, 0.08)),
  shot("«De un lado, restos de templos viejos, suelo más duro» (corte da régua): seção do lado alto", C2, mv([Kc(S, C2, [4.0, -0.4, 24], [4.0, -2.0, ZF])], T.duro, 0.1)),
  shot("«Del otro, barro más blando»: o barro treme, rótulo BARRO", T.otro, mv([Kc(S, T.otro, [-3.8, -1.8, 19], [-3.8, -2.6, ZF], 44)], null)),
  shot("«Así que se fue hundiendo chueca» (corte da régua): time-lapse, o lado baixo afunda, régua 2,4 m", C3, mv([Kc(S, C3, [-0.4, 2.6, 32], [-0.4, 2.4, 0])], null)),
  shot("«Chueca así, un terremoto»: tremor, rachaduras, ⚠", T.chueca, mv([Kc(S, T.chueca, [-9.0, 3.8, 27], [-1.0, 3.4, 0])], null)),
  shot("«¿Cómo enderezas…? ¿La levantas?» (corte da régua): o macaco tenta levantar o lado baixo", C4, mv([Kc(S, C4, [-9, -1.0, 20], [-3.0, -2.0, 3.5])], T.levantas, 0.1)),
  shot("«Demasiado pesada»: ✖ no macaco e carimbo", T.demasiado, mv([Kc(S, T.demasiado, [-2.0, -1.0, 18], [-3.0, -2.0, 3.9])], null)),
  shot("«bajar el lado alto» (corte da régua): seta ⬇ grande no lado alto", C5, mv([Kc(S, C5, [3.2, 5.2, 26], [2.8, 7.8, 0])], T.bajar + 0.1, 0.08)),
  shot("«Cavaron pozos hondos, como un edificio de ocho pisos»: poços descem um a um, prédio de 8 andares", T.cavaron, mv([Kc(S, T.cavaron, [9.4, 0.0, 23], [9.2, -0.6, ZF])], null)),
  shot("«Y desde el fondo, con tubitos, sacaban barro»: dentro do poço", T.desde, mv([Kc(S, T.desde, [5.6, -1.8, 11.3], [5.6, -2.0, 3.5], 40)], null)),
  shot("«Más de un millón de veces»: o tubo e o contador", T.masDe, mv([Kc(S, T.masDe, [5.0, -2.6, 10.5], [4.9, -2.7, 3.5], 40)], null)),
  shot("«Sin ese barro, el lado alto bajaba» (corte da régua): os vãos se fecham, o lado alto desce", C6, mv([Kc(S, C6, [3.2, -0.6, 24], [3.2, -1.6, ZF])], null)),
  shot("«Les tomó cinco años»: AÑOS 1→5, dia e noite", T.tomo, mv([Kc(S, T.tomo, [8.5, 5.5, 27], [0.8, 3.2, 0])], null)),
  shot("«Y la enderezaron casi un metro»: régua −90 cm", T.endere, mv([Kc(S, T.endere, [-2.6, 0.0, 24], [-2.4, -0.6, ZF])], T.casi, 0.08)),
  shot("«Todavía se hunde, como toda la ciudad» (corte da régua): a cidade de blocos desce junto", C7, mv([Kc(Kk, C7, [-15, 16, 28], [0, 3, 0], 46)], null)),
  shot("«Si has ido al Zócalo, la viste»: vista calma da fachada (a foto real entra por cima)", T.si, mv([Kc(Kk, T.si, [0, 3.8, 31], [0, 4.6, 0], 42)], T.viste, 0.06)),
  { name: "«Pozo por pozo, tubito por tubito. Así…»: câmera EXATA do quadro zero", t0: T.pozo, keys: [], fn: () => FZC },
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
const fmtM = (m: number) => m.toFixed(1).replace(".", ",") + " m";

// ---------------------------------------------------------------- painéis extras
/** a frase do gancho em letras grandes, em cima; cada palavra acende quando é dita; depois da última palavra o topo volta ao estado do quadro zero */
const LOOP_A = words[words.length - 1].end + 0.04;
const Hook: React.FC<{ t: number }> = ({ t }) => {
  const loop = t >= LOOP_A, k = loop ? win(t, LOOP_A, T.end + 1.0, 0.12) : win(t, -1, T.masEnd + 0.3, 0.15); if (k <= 0) return null;
  const te = loop ? 0 : t;                                   // o estado «de volta» é EXATAMENTE o do quadro zero, qualquer que seja words.json
  const grp = [[0, 1], [2, 3], [4, 5], [6]];
  const wd = (i: number) => {
    const w = words[i], on = te >= w.start - 0.05, now = on && te < w.end + 0.12;
    return <span key={i} style={{ fontFamily: FONT, fontSize: 104, lineHeight: 1.0, color: now ? "#ffd400" : "#ffffff", opacity: on ? 1 : 0.55, display: "inline-block", transform: now ? "scale(1.07)" : undefined, ...stroke(13, "#2a1608") }}>{w.text.replace(/[.,]/g, "").toUpperCase() + (/\.$/.test(w.text) ? "." : "")}</span>;
  };
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 130, opacity: k }}>{grp.map((g, i) => <div key={i} style={{ display: "flex", justifyContent: "center", gap: 24 }}>{g.map(wd)}</div>)}</div>;
};
/** o painel «DESNIVEL»: barra e metros do desnível; igual no quadro zero e no último plano; escondido nas cenas sem catedral torta */
const Panel: React.FC<{ t: number }> = ({ t }) => {
  const last = t >= T.pozo, quake = win(t, T.terremoto - 0.05, T.terremoto + 1.6, 0.1);
  const k = Math.max(win(t, -1, T.hecha - 0.15, 0.2), win(t, C2 - 0.05, C7 - 0.15, 0.2) * (1 - quake), win(t, T.pozo, T.end + 1.0, 0.2)); if (k <= 0) return null;
  const { L, R } = sinks(t, last), diff = L - R, pct = clamp(diff / (DIFF_MAX * 1.05)) * 100;
  const y = last ? 600 : lerp(600, 195, ease(t, T.masEnd, T.masEnd + 0.45));
  const col = pct > 66 ? "#ff4a3a" : pct > 33 ? "#ffd400" : "#5cff7a";
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: y, display: "flex", justifyContent: "center", opacity: k }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "10px 28px 14px", borderRadius: 60, background: "#15202bf0", border: "6px solid #ffffff44", boxShadow: "0 10px 0 #00000066" }}>
        <span style={{ fontFamily: FONT, fontSize: 52, color: "#fff", lineHeight: 1, ...stroke(8, "#101820") }}>DESNIVEL</span>
        <div style={{ width: 230, height: 50, borderRadius: 30, background: "#0a1118", border: "5px solid #ffffff55", overflow: "hidden" }}><div style={{ width: `${Math.max(1.5, pct)}%`, height: "100%", background: col }} /></div>
        <span style={{ fontFamily: FONT, fontSize: 60, color: col, lineHeight: 1, width: 150, textAlign: "left", ...stroke(9, "#101820") }}>{fmtM(diff * M_PER_U)}</span>
      </div>
    </div>
  );
};
/** ✖ vermelho sobre um ponto do mundo */
const Cross: React.FC<{ t: number; a: number; b: number; at: V3 }> = ({ t, a, b, at }) => {
  const k = win(t, a, b, 0.12); if (k <= 0) return null;
  const [x, y] = proj(t, at), s = pop(t, a, 0.28);
  return <svg viewBox="0 0 100 100" width="300" height="300" style={{ position: "absolute", left: x - 150, top: y - 150, opacity: k, transform: `scale(${s})` }}><path d="M18 18 L82 82 M82 18 L18 82" stroke="#14202b" strokeWidth="26" strokeLinecap="round" /><path d="M18 18 L82 82 M82 18 L18 82" stroke="#ff2d2d" strokeWidth="16" strokeLinecap="round" /></svg>;
};
/** rótulo que acompanha um ponto do mundo (com clamp para caber inteiro no quadro) */
const Lbl: React.FC<{ t: number; a: number; b: number; at: V3; text: string; dx?: number; dy?: number; size?: number; col?: string; rot?: number }> = ({ t, a, b, at, text, dx = 0, dy = 0, size = 78, col = "#ffd400", rot = -3 }) => {
  const k = win(t, a, b, 0.15); if (k <= 0) return null;
  const [px, py] = proj(t, at), half = text.length * size * 0.31 + 24, x = Math.min(1080 - half, Math.max(half, px + dx)), y = Math.min(1250, Math.max(80, py + dy));
  return <div style={{ position: "absolute", left: x - 400, width: 800, top: y - size / 2, display: "flex", justifyContent: "center", opacity: k, transform: `rotate(${rot}deg) scale(${pop(t, a, 0.3)})` }}><span style={{ fontFamily: FONT, fontSize: size, color: col, lineHeight: 1, whiteSpace: "nowrap", ...stroke(12, "#2a1608") }}>{text}</span></div>;
};
/** carimbo grande em cima */
const Plate: React.FC<{ t: number; a: number; b: number; text: string; top: number; col: string; edge: string; size?: number; rot?: number; plate?: string }> = ({ t, a, b, text, top, col, edge, size = 124, rot = 3, plate }) => {
  const k = win(t, a, b, 0.15); if (k <= 0) return null;
  const inner = <span style={{ fontFamily: FONT, fontSize: size, color: col, lineHeight: 1, whiteSpace: "nowrap", ...stroke(16, edge) }}>{text}</span>;
  return <div style={{ position: "absolute", left: 0, width: 1080, top, display: "flex", justifyContent: "center", opacity: k, transform: `rotate(${rot}deg) scale(${pop(t, a, 0.3)})` }}>{plate ? <div style={{ padding: "6px 36px 14px", borderRadius: 36, background: plate, border: `10px solid ${edge}` }}>{inner}</div> : inner}</div>;
};
/** contador de extrações: dispara até +1.000.000 */
const Million: React.FC<{ t: number }> = ({ t }) => {
  const a = T.sacaban + 0.1, k = win(t, a, C6 - 0.1, 0.2); if (k <= 0) return null;
  const done = t > T.millon + 0.35;
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 330, display: "flex", justifyContent: "center", opacity: k }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 18, padding: "8px 34px 14px", borderRadius: 60, background: "#0f4a2ae6", border: "5px solid #ffffff44", boxShadow: "0 8px 0 #00000066", transform: `scale(${0.9 + 0.1 * pop(t, a, 0.3) + (done ? 0.06 * Math.sin((t - T.millon) * 14) * (1 - clamp((t - T.millon) / 1.2)) : 0)})` }}>
        <span style={{ fontFamily: FONT, fontSize: 112, color: "#ffd400", lineHeight: 1, ...stroke(10, "#101820") }}>+{count(t, a, T.millon + 0.35, 0, 1000000)}</span>
        <span style={{ fontFamily: FONT, fontSize: 50, color: "#cfe6ff", letterSpacing: 2 }}>VECES</span>
      </div>
    </div>
  );
};
/** AÑOS 1→5 com sol e lua */
const Years: React.FC<{ t: number }> = ({ t }) => {
  const a = T.tomo - 0.1, k = win(t, a, T.endere - 0.05, 0.15); if (k <= 0) return null;
  const n = clamp(1 + Math.floor((t - T.tomo) / ((T.endere - T.tomo - 0.2) / 5)), 1, 5), u = clamp((t - (T.tomo - 0.3)) / (T.endere + 0.9 - (T.tomo - 0.3))), night = Math.sin(Math.PI * u) > 0.55;
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 330, display: "flex", justifyContent: "center", opacity: k }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "8px 36px 14px", borderRadius: 60, background: "#15202bf0", border: "5px solid #ffffff44", boxShadow: "0 8px 0 #00000066", transform: `scale(${0.88 + 0.12 * pop(t, a, 0.3)})` }}>
        <span style={{ fontFamily: FONT, fontSize: 60, color: "#cfe6ff", letterSpacing: 2 }}>AÑOS</span>
        <span style={{ fontFamily: FONT, fontSize: 120, color: "#ffd400", lineHeight: 1, ...stroke(10, "#101820"), transform: `scale(${1 + 0.12 * Math.max(0, 1 - ((t - T.tomo) % ((T.endere - T.tomo - 0.2) / 5)) * 6)})` }}>{n}</span>
        <svg viewBox="0 0 100 100" width="84" height="84">{night ? <path d="M62 14 A38 38 0 1 0 86 62 A30 30 0 1 1 62 14 Z" fill="#fff3b0" stroke="#2b1a00" strokeWidth="5" /> : <><circle cx="50" cy="50" r="22" fill="#ffd400" stroke="#2b1a00" strokeWidth="5" />{Array.from({ length: 8 }, (_, i) => <path key={i} d="M50 10 L50 20" stroke="#ffd400" strokeWidth="7" strokeLinecap="round" transform={`rotate(${i * 45} 50 50)`} />)}</>}</svg>
      </div>
    </div>
  );
};
/** a pergunta do fim, no TOPO, no lugar do gancho (na emenda o topo troca pergunta → gancho); entra em «Si has ido» e sai no começo de «Pozo por pozo» */
const Question: React.FC<{ t: number }> = ({ t }) => {
  const k = win(t, T.si, T.pozo - 0.1, 0.25); if (k <= 0) return null; // some ANTES do corte para o quadro zero (crítico v2f: 0,15 s de pergunta por cima da frase final)
  const s = pop(t, T.si, 0.4), ln = (txt: string, col: string, sz: number) => <div style={{ display: "flex", justifyContent: "center" }}><span style={{ fontFamily: FONT, fontSize: sz, lineHeight: 1.05, color: col, whiteSpace: "nowrap", ...stroke(13, "#2a1608") }}>{txt}</span></div>;
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 140, opacity: k, transform: `scale(${s})`, transformOrigin: "50% 0%" }}>{ln("¿LA HAS VISTO?", "#ffd400", 96)}{ln("DI DE DÓNDE ERES.", "#ffffff", 92)}</div>;
};
const Extras: React.FC<{ t: number }> = ({ t }) => {
  const jt = jackTop(t), tilt = (x: number) => -(sinks(t).L + sinks(t).R) / 2 + x * 0;
  void tilt;
  return (
    <>
      <Hook t={t} /><Panel t={t} /><Million t={t} /><Years t={t} /><Question t={t} />
      <Cross t={t} a={T.demasiado} b={T.bajar - 0.1} at={[-3.2, jt - 1.2, ZF + 0.9]} />
      <Lbl t={t} a={T.ladoAlto - 0.05} b={T.hecha - 0.1} at={[6.6, 9.6, 1.5]} text="LADO ALTO" rot={-3} />
      <Lbl t={t} a={T.barro + 0.1} b={T.blando + 0.8} at={add(ISL.W, [-3.2, 0.9, 3.2])} text="BARRO" col="#ffd400" dx={0} dy={-30} />
      <Plate t={t} a={T.cien + 0.05} b={C2 - 0.15} text="+100.000 t" top={340} col="#ffffff" edge="#2a3138" size={118} rot={-3} plate="#5b6670" />
      <Lbl t={t} a={T.duro - 0.25} b={T.otro - 0.1} at={[8.0, -1.5, ZF + 0.3]} text="MÁS DURO" col="#e8e8e8" size={74} />
      <Lbl t={t} a={T.blando2 + 0.05} b={T.hundiendo - 0.2} at={[-4.4, -2.0, ZF + 0.3]} text="BARRO" col="#ffd400" size={86} />
      <Lbl t={t} a={T.dos + 0.2} b={T.terremoto - 0.4} at={[-5.0, -0.57, ZF + 0.9]} text="2,4 m" size={96} dy={-40} />
      <Plate t={t} a={C4 + 0.03} b={T.demasiado} text="¿TÚ QUÉ CREES?" top={330} col="#ffd400" edge="#3a2300" size={100} rot={-2} />
      <Plate t={t} a={T.demasiado + 0.15} b={T.bajar - 0.1} text="DEMASIADO PESADA" top={440} col="#ffffff" edge="#b01010" size={96} rot={-3} plate="#e0262b" />
      <Lbl t={t} a={T.ocho - 0.1} b={T.desde - 0.1} at={[BLD_X, 8 * 0.8 + 1.4, ZF + 0.6]} text="8 PISOS" col="#ffffff" size={82} />
      <Lbl t={t} a={T.tubitos - 0.05} b={T.sacaban + 0.8} at={[4.5, -2.2, ZF + 0.6]} text="TUBITO" size={86} dy={-20} />
      <Lbl t={t} a={T.casi - 0.2} b={C7 - 0.3} at={[-4.6, -0.22, ZF + 0.9]} text="−90 cm" col="#ff9a3a" size={92} dy={-70} />
      <Plate t={t} a={T.casi + 0.05} b={C7 - 0.1} text="¡CASI UN METRO!" top={440} col="#e8ffe8" edge="#0f6a34" size={104} rot={-3} plate="#1faa4a" />
      <Lbl t={t} a={T.toda - 0.1} b={T.parejo - 0.1} at={add(ISL.K, [0, 12.5, 6])} text="TODA LA CIUDAD" col="#ffffff" size={84} />
      <Lbl t={t} a={T.parejo - 0.05} b={T.si - 0.15} at={add(ISL.K, [0, 12.5, 6])} text="CASI PAREJO" col="#5cff7a" size={84} />
    </>
  );
};

const hud: HudData = {
  pills: [], titles: [], alerts: [T.terremoto + 0.05], rewinds: [T.hecha - 0.05], crosses: [], stamps: [],
  capOff: [-1, T.masEnd + 0.3],
  capBig: [T.pozo, 380, 76, LOOP_A],
  reward: { a: T.end + 5, len: 0, top: "", big: () => "", sub: "" },
  Extra: Extras,
};
/** dia e noite dos «cinco años»: uma noite suave de ≥1,5 s, nunca abaixo de ~0,64 */
const LIGHT = (t: number) => { const u = clamp((t - (T.tomo - 0.3)) / (T.endere + 0.9 - (T.tomo - 0.3))); return 1 - 0.36 * Math.pow(Math.sin(Math.PI * u), 2); };

export const EP: Episode = {
  SHOTS, DYN, WORKER, COSTUME: COSTUMES.worker, HUD: hud, World, SFX, EXPOSURE, LIGHT,
  ENV: { bg: "#cfe8ff", fog: "#e4f2ff", fogNear: 220, fogFar: 760, hemiSky: "#fff6e4", hemiGround: "#d6c49a", hemiI: 1.25, sun: "#fff0d0", sunI: 2.6 },
};
void dynAt; void LAST_T;
export { T, C1, C2, C3, C4, C5, C6, C7 };
