// E27 — Iglú (ecos-del-tiempo, Shorts). Câmera, painel e luz do episódio. Abre no iglu em corte, o construtor dentro com um braço para fora do buraco,
// o bloco pequeno na mão e a faca talhando (lascas); fecho que EMENDA no quadro zero (mesma câmera FZC, mesmo gesto um quadro antes, o topo volta ao gancho).
// Câmera com MOTIVO (mv): parada desde o corte e UM movimento de ≈0,5 s que chega na palavra. Tempo = palavras (find/endOf), nunca segundo literal.
import React from "react";
import { CamState, K, Key, Shot, keyed } from "../../toy/cam";
import { WINS, words } from "../../toy/cues";
import type { Episode } from "../../toy/episode";
import { FONT, HudData, count, pop, stroke, win } from "../../toy/hud";
import { V3, clamp, ease, lerp } from "../../toy/kit";
import type { WorkerState } from "../../toy/story";
import { COSTUMES } from "../../toy/worker";
import { C1, C2, C3, C4, C5, C6, C7, IA, NB, SFX, T } from "./cues";
import { BLOCKS, HOLE_R, HOLE_Y, PARKA_H, World, blkPos, cutAt, nPlaced, RC, DK, R } from "./world";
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
const k = (t: number, pos: V3, look: V3, fov = 44) => K(t, pos, look, fov, 0);

/** a câmera do quadro zero e do último plano: UMA constante */
const FZC: CamState = { pos: [0.3, 3.9, 16.0], look: [0, 2.15, 0], fov: 44, roll: 0 };
const IB = BLOCKS[IA], IBP = blkPos(IB, RC);
const SHOTS: Shot[] = [
  { name: "quadro zero: iglu em corte, construtor com o braço para fora do buraco; o último plano usa FZC exato", t0: 0, keys: [], fn: () => FZC },
  shot("«Es el último bloque de una casa de nieve»: o iglu inteiro, o bloco no alto", T.ultimo, mv([k(T.ultimo, [8.5, 1.6, 13.5], [0, 3.6, 0])], T.casa, 0.06)),
  shot("«…que levanta un cazador» (corte da régua): ele corta um bloco do banco de neve", C1, mv([k(C1, [-4.6, 8.4, 11.5], [-8.4, 0.4, 5.0], 42)], T.nieveDura, 0.07)),
  shot("«El truco no es la nieve»: vista alta, o círculo de partida no chão", T.trucoNo, mv([k(T.trucoNo, [4.5, 13.0, 13.5], [0, 0.2, 0], 42)], null)),
  shot("«El truco es cómo pone los bloques» (corte da régua): ¾, os blocos sobem um a um", C2, mv([k(C2, [7.2, 6.4, 10.5], [-0.4, 0.9, -0.6], 44)], null)),
  shot("«Cada bloque nuevo se apoya en dos»: close do bloco novo e dos dois apoios", T.cada, mv([k(T.cada, [8.4, 4.2, 6.8], [IBP[0] - 0.2, 0.9, 0.3], 36)], T.abajo, 0.07)),
  shot("«…inclinado hacia adentro» (corte da régua): perfil da parede, ângulo e seta para dentro", C3, mv([k(C3, [3.5, 2.2, 11], [3.0, 1.6, 0], 34)], T.inclinado, 0.06)),
  shot("«Así, vuelta tras vuelta, la pared se va cerrando»: DENTRO olhando para cima", T.asi, mv([k(T.asi, [0.9, 0.9, 2.2], [-0.2, 2.6, -0.9], 84)], null)),
  shot("«…hasta que arriba solo queda un agujero»: o céu no alto, a foto real entra por cima", T.hasta, mv([k(T.hasta, [1.0, 0.6, 1.4], [0.0, 3.4, -0.6], 74)], null)),
  shot("«¿Cómo lo tapas, si el bloque cabe por ahí?» (corte da régua): o bloco paira sobre o buraco", C4, mv([k(C4, [5.2, 6.2, 8.2], [0.0, 2.9, 0.0], 40)], T.ahi, 0.07)),
  shot("«¿Lo pones encima? Se cae adentro»: de cima, o bloco deitado cai pelo buraco", T.lo, mv([k(T.lo, [0.3, 12.0, 1.0], [0.0, 2.6, 0.0], 36)], null)),
  shot("«Mira. Con una mano, el cazador saca el bloque…» (corte da régua): outro ângulo da família do quadro zero", C5, mv([k(C5, [-7.0, 4.2, 14], [0.0, 2.4, 0.0], 40)], T.afuera, 0.08)),
  shot("«Con la otra, con su cuchillo, lo talla en forma de cuña»: close da faca e do bloco virando cunha", T.otra, mv([k(T.otra, [5.2, 4.4, 7.4], [0.0, 3.0, 0.0], 34)], T.cuna, 0.07)),
  shot("«Lo baja, despacito… y encaja como un tapón»: o bloco desce devagar até o buraco", T.baja, mv([k(T.baja, [-3.4, 3.6, 12.5], [0.0, 2.8, 0.0], 38)], T.tapon, 0.1)),
  shot("«Perfecto.» (corte da régua) + silêncio: fora, a mulher joga neve em pó nas juntas", C6, mv([k(C6, [12, 3.8, 12.5], [3.4, 1.5, 0.6], 42)], null)),
  shot("«Y él… se queda encerrado. Sin puerta.»: DENTRO, cúpula fechada, ele olha em volta", T.yEl, mv([k(T.yEl, [-2.1, 1.3, 1.7], [0.9, 1.0, -0.9], 70)], null)),
  shot("«Con el cuchillo, abre la puerta desde adentro»: a faca corta a porta baixa, a luz entra", T.cuch, mv([k(T.cuch, [-2.0, 1.3, 1.3], [2.7, 0.6, -0.8], 80)], T.puerta, 0.06)),
  shot("«Así lo vio el explorador Amundsen» (corte da régua): vista calma, a casa pronta no campo", C7, mv([k(C7, [17, 4.6, 11], [2.4, 1.3, -0.6], 44)], null)),
  shot("«…entre los inuit del Ártico de Canadá»: outro lado, o casal ao lado da casa", T.inuit, mv([k(T.inuit, [19, 6.0, -2.5], [3.0, 1.5, -0.2], 44)], T.hace, 0.05)),
  { name: "«Bloque por bloque… Y el último, así…»: câmera EXATA do quadro zero", t0: T.bloque2, keys: [], fn: () => FZC },
].sort((a, b) => a.t0 - b.t0);

const HID: WorkerState = { p: [0, -50, 0], yaw: 0, pose: "idle", scale: 0 };
const WORKER: [number, WorkerState][] = [[0, HID]];

// ---------------------------------------------------------------- projeção de pontos do mundo para a tela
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

// ---------------------------------------------------------------- painéis extras
const LOOP_A = words[words.length - 1].end + 0.04;
const Hook: React.FC<{ t: number }> = ({ t }) => {
  const loop = t >= LOOP_A, kk = loop ? win(t, LOOP_A, T.end + 1.0, 0.12) : win(t, -1, T.masEnd + 0.3, 0.15); if (kk <= 0) return null;
  const te = loop ? 0 : t;                                   // o estado «de volta» é EXATAMENTE o do quadro zero
  const grp = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [9, 10, 11, 12]];
  const wd = (i: number) => {
    const w = words[i], on = te >= w.start - 0.05, now = on && te < w.end + 0.12;
    return <span key={i} style={{ fontFamily: FONT, fontSize: 100, lineHeight: 1.0, color: now ? "#ffd400" : "#ffffff", opacity: on ? 1 : 0.55, display: "inline-block", transform: now ? "scale(1.07)" : undefined, ...stroke(13, "#16283a") }}>{w.text.replace(/[.,]/g, "").toUpperCase() + (/\.$/.test(w.text) ? "." : "")}</span>;
  };
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 130, opacity: kk }}>{grp.map((g, i) => <div key={i} style={{ display: "flex", justifyContent: "center", gap: 22 }}>{g.map(wd)}</div>)}</div>;
};
/** contador de blocos (jogo): só enquanto a espiral sobe */
const Counter: React.FC<{ t: number }> = ({ t }) => {
  const kk = win(t, T.trucoNo + 1.3, T.agujeroEnd + 0.6, 0.2); if (kk <= 0) return null;
  const n = nPlaced(t);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 195, display: "flex", justifyContent: "center", opacity: kk }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 18, padding: "10px 32px 14px", borderRadius: 60, background: "#15202bf0", border: "5px solid #ffffff44", boxShadow: "0 8px 0 #00000066" }}>
        <span style={{ fontFamily: FONT, fontSize: 48, color: "#cfe6ff", letterSpacing: 2 }}>BLOQUES</span>
        <span style={{ fontFamily: FONT, fontSize: 70, color: "#ffd400", lineHeight: 1, width: 100, textAlign: "left", ...stroke(9, "#101820") }}>{n}</span>
      </div>
    </div>
  );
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
/** carimbo grande em cima */
const Plate: React.FC<{ t: number; a: number; b: number; text: string; top: number; col: string; edge: string; size?: number; rot?: number; plate?: string }> = ({ t, a, b, text, top, col, edge, size = 124, rot = 3, plate }) => {
  const kk = win(t, a, b, 0.15); if (kk <= 0) return null;
  const inner = <span style={{ fontFamily: FONT, fontSize: size, color: col, lineHeight: 1, whiteSpace: "nowrap", ...stroke(16, edge) }}>{text}</span>;
  return <div style={{ position: "absolute", left: 0, width: 1080, top, display: "flex", justifyContent: "center", opacity: kk, transform: `rotate(${rot}deg) scale(${pop(t, a, 0.3)})` }}>{plate ? <div style={{ padding: "6px 36px 14px", borderRadius: 36, background: plate, border: `10px solid ${edge}` }}>{inner}</div> : inner}</div>;
};
/** o diagrama da cunha: bloco que vira cunha (largo em cima, estreito embaixo) apoiado nas bordas do buraco */
const WedgeInset: React.FC<{ t: number }> = ({ t }) => {
  const a = T.talla - 0.1, b = T.baja + 0.7, kk = win(t, a, b, 0.2); if (kk <= 0) return null;
  const w = ease(t, T.talla, T.cunaEnd), s = pop(t, a, 0.3), bl = 70 + 52 * w, br = 330 - 52 * w;
  return (
    <div style={{ position: "absolute", left: 470, top: 270, width: 400, opacity: kk, transform: `scale(${s * 1.3})`, transformOrigin: "0% 0%" }}>
      <svg viewBox="0 0 400 260" width="400" height="260" style={{ background: "#15202bf0", borderRadius: 28, border: "6px solid #ffffff44" }}>
        <path d="M20 90 L72 90 L92 232 L20 232 Z M380 90 L328 90 L308 232 L380 232 Z" fill="#9db6cf" stroke="#14202b" strokeWidth="5" />
        <path d={`M${bl} 74 L${br} 74 L${br - 28 - 22 * w} 190 L${bl + 28 + 22 * w} 190 Z`} fill="#f6fafe" stroke="#14202b" strokeWidth="6" strokeLinejoin="round" />
        {t >= T.baja ? <path d="M200 20 L200 66 M178 46 L200 70 L222 46" stroke="#ffd400" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
        <text x="200" y="250" textAnchor="middle" fontFamily={FONT} fontSize="34" fill="#ffd400">CUÑA</text>
      </svg>
    </div>
  );
};
const Question: React.FC<{ t: number }> = ({ t }) => {
  const kk = win(t, T.hace, T.bloque2 - 0.1, 0.25); if (kk <= 0) return null; // some ANTES do corte para o quadro zero
  const s = pop(t, T.hace, 0.4), ln = (txt: string, col: string, sz: number) => <div style={{ display: "flex", justifyContent: "center" }}><span style={{ fontFamily: FONT, fontSize: sz, lineHeight: 1.05, color: col, whiteSpace: "nowrap", ...stroke(13, "#16283a") }}>{txt}</span></div>;
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 140, opacity: kk, transform: `scale(${s})`, transformOrigin: "50% 0%" }}>{ln("¿DORMIRÍAS AHÍ?", "#ffd400", 96)}{ln("DI DE DÓNDE ERES.", "#ffffff", 92)}</div>;
};
const DOOR_AT: V3 = [R * Math.cos(-0.45) * 0.97, 0.9, R * Math.sin(-0.45) * 0.97];
const Extras: React.FC<{ t: number }> = ({ t }) => {
  const held: V3 = [0.0, HOLE_Y + 1.0, 0.0];
  return (
    <>
      <Hook t={t} /><Counter t={t} /><WedgeInset t={t} /><Question t={t} />
      <Lbl t={t} a={-1} b={T.ultimo - 0.1} at={[HOLE_R + 1.0, HOLE_Y + 0.1, 0.9]} text="AGUJERO" dx={90} dy={-40} rot={-4} />
      <Lbl t={t} a={T.bloque2} b={T.end + 1} at={[HOLE_R + 1.0, HOLE_Y + 0.1, 0.9]} text="AGUJERO" dx={90} dy={-40} rot={-4} />
      <Lbl t={t} a={T.ultimo + 0.1} b={C1 - 0.15} at={held} text="ÚLTIMO BLOQUE" size={74} dy={-110} />
      <Lbl t={t} a={C1 + 0.1} b={T.hielo - 0.15} at={[-8.4, 3.0, 4.2]} text="CAZADOR" size={84} />
      <Plate t={t} a={T.hielo} b={T.esNieve + 0.05} text="✖ HIELO" top={330} col="#e8eef4" edge="#5b6670" size={120} rot={-3} plate="#8a96a3" />
      <Plate t={t} a={T.esNieve + 0.05} b={T.trucoNo - 0.1} text="✔ NIEVE" top={330} col="#e8ffe8" edge="#0f6a34" size={120} rot={3} plate="#1faa4a" />
      <Lbl t={t} a={T.nieveDura} b={T.trucoNo - 0.1} at={[-8.5, 2.0, 5.4]} text="≈60 cm – 1 m" size={70} col="#ffffff" />
      <Lbl t={t} a={T.abajo} b={T.alLado} at={blkPos(BLOCKS[IA], RC + DK)} text="ABAJO" size={74} dx={180} dy={90} />
      <Lbl t={t} a={T.alLado} b={T.dos} at={blkPos(BLOCKS[IA], RC + DK)} text="AL LADO" size={74} dx={180} dy={90} />
      <Lbl t={t} a={T.dos} b={T.queda - 0.1} at={blkPos(BLOCKS[IA], RC + DK)} text="DOS APOYOS" size={78} dx={170} dy={-150} col="#ffffff" />
      <Lbl t={t} a={T.inclinado - 0.05} b={T.adentro - 0.05} at={blkPos(BLOCKS[IA], RC + DK)} text="INCLINADO" size={74} dx={120} dy={-210} />
      <Lbl t={t} a={T.adentro - 0.05} b={C3 + 1.9} at={blkPos(BLOCKS[IA], RC + DK)} text="HACIA ADENTRO" size={64} dx={-40} dy={-300} col="#ffffff" />
      <Plate t={t} a={T.asi + 0.05} b={T.cabezaEnd} text="SIN ANDAMIOS" top={340} col="#ffffff" edge="#b01010" size={100} rot={-3} plate="#e0262b" />
      <Plate t={t} a={T.como} b={T.mira} text="¿TÚ QUÉ CREES?" top={330} col="#ffd400" edge="#3a2300" size={100} rot={-2} />
      <Cross t={t} a={T.cae + 0.6} b={T.mira - 0.1} at={[0, HOLE_Y, 0]} />
      <Plate t={t} a={T.tapon + 0.05} b={C6 - 0.02} text="¡CLAC!" top={330} col="#ffd400" edge="#3a2300" size={140} rot={-4} />
      <Lbl t={t} a={T.sin} b={T.cuch - 0.1} at={DOOR_AT} text="SIN PUERTA" size={80} col="#ff7a6a" dy={-40} />
    </>
  );
};
/** rótulo fixo do lugar: acima da faixa da foto (y≈545–1300) */
const Place: React.FC<{ t: number }> = ({ t }) => {
  const kk = win(t, T.inuitW - 0.1, T.bloque2 - 0.1, 0.2); if (kk <= 0) return null;
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 392, display: "flex", justifyContent: "center", opacity: kk, transform: `scale(${pop(t, T.inuitW - 0.1, 0.3)})` }}><span style={{ fontFamily: FONT, fontSize: 64, color: "#ffffff", whiteSpace: "nowrap", ...stroke(12, "#16283a") }}>INUIT · ÁRTICO DE CANADÁ</span></div>;
};
const Extras2: React.FC<{ t: number }> = ({ t }) => <><Extras t={t} /><Place t={t} /></>;

const hud: HudData = {
  pills: [], titles: [], alerts: [T.encerrado + 0.05], rewinds: [], crosses: [], stamps: [],
  capOff: [-1, T.masEnd + 0.3],
  capBig: [T.bloque2, 380, 76, LOOP_A, true],
  reward: { a: T.end + 5, len: 0, top: "", big: () => "", sub: "" },
  Extra: Extras2,
};
export const EP: Episode = {
  SHOTS, DYN, WORKER, COSTUME: COSTUMES.worker, HUD: hud, World, SFX, EXPOSURE,
  ENV: { bg: "#b4c6d8", fog: "#cfdcea", fogNear: 70, fogFar: 420, hemiSky: "#e8f0fa", hemiGround: "#b9c9da", hemiI: 1.15, sun: "#fff4e0", sunI: 2.2 },
};
void dynAt; void cutAt; void NB; void PARKA_H; void count; void lerp; void clamp; void C2; void C6; void C7;
export { T, C1, C2, C3, C4, C5, C6, C7 };
