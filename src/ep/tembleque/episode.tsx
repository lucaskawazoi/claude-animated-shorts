// E28 — Acueducto del Padre Tembleque (ecos-del-tiempo, Shorts). Câmera, painel e luz do episódio. Abre no obreiro de lenço vermelho no topo do muro de adobe,
// assentando um adobe, com a curva de pedra do arco começando ao lado (o gancho será coberto por vídeo realista na pós); fecho que EMENDA no quadro zero
// (mesma câmera FZC, mesmo gesto um quadro antes, o topo volta ao gancho). Câmera com MOTIVO (mv): parada desde o corte e UM movimento de ≈0,5 s que chega na palavra.
// Tempo = palavras (find/endOf), nunca segundo literal.
import React from "react";
import { CamState, K, Key, Shot, keyed } from "../../toy/cam";
import { WINS, words } from "../../toy/cues";
import type { Episode } from "../../toy/episode";
import { FONT, HudData, count, pop, stroke, win } from "../../toy/hud";
import { V3, clamp, ease, lerp } from "../../toy/kit";
import type { WorkerState } from "../../toy/story";
import { COSTUMES } from "../../toy/worker";
import { C1, C2, C3, C4, C5, C6, C7, DECK0, NBR, P, PH, R, SFX, T, TH, WB0, WB1 } from "./cues";
import { BLD, FRIAR_P, FL, RX, RZ, TOPY, World, hero } from "./world";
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
const FZC: CamState = { pos: [-2.5, 8.6, 8.0], look: [0.0, 8.2, 0], fov: 44, roll: 0 };
/** o plano que acompanha o obreiro subindo com o muro (segue o que anda: é motivo) */
const followWall = (t: number): CamState => {
  const h = hero(t), up = clamp((t - WB0) / (WB1 - WB0)), y = lerp(1.2, TOPY, ease(up, 0, 1));
  void h;
  return { pos: [3.2, y + 1.8, 12.5], look: [0.0, y + 0.6, 0], fov: 44, roll: 0 };
};
const SHOTS: Shot[] = [
  { name: "quadro zero: o obreiro no topo do muro de adobe assentando um adobe, a curva de pedra ao lado; o último plano usa FZC exato", t0: 0, keys: [], fn: () => FZC },
  shot("«Era para un acueducto: arcos de piedra…»: a arcada inteira, em perspectiva", T.era, mv([k(T.era, [-17, 3.8, 16], [3, 5.2, 0], 46)], T.arcos, 0.07)),
  shot("«…casi cuarenta metros de alto» (corte da régua): de baixo, a régua cresce junto ao pilar", C1, mv([k(C1, [0.8, 1.6, 17.5], [5.0, 5.6, 0], 52)], T.cuarenta, 0.06)),
  shot("«Como un edificio de trece pisos»: o prédio de 13 andares ao lado da arcada, as janelas acendem", T.como, mv([k(T.como, [5.4, 5.2, 27], [-1.8, 5.0, 0], 48)], null)),
  shot("«Pero un arco de piedra no se sostiene solo»: o vão sem apoio, as pedras de cima escorregam e caem", T.pero, mv([k(T.pero, [0.2, 6.4, 17.5], [0, 5.8, 0], 44)], null)),
  shot("«Mientras lo construyes, algo tiene que aguantarlo por debajo» (corte da régua): por trás, o apoio fantasma", C2, mv([k(C2, [-9.5, 5.4, -13], [0.4, 6.0, 0], 44)], T.debajo, 0.07)),
  shot("«…hasta que pones la última piedra, la del centro»: a chave desce no alto", T.hasta, mv([k(T.hasta, [3.4, 10.4, 14.0], [1.6, 8.4, 0], 40)], null)),
  shot("«Lo normal era un molde de madera» (corte da régua): ¾ do alto, o molde de madeira fantasma no vão", C3, mv([k(C3, [-11, 9.2, 14], [0.4, 5.2, 0], 46)], T.molde, 0.06)),
  shot("«Pero ahí no había madera suficiente»: o campo seco, os pilares, o molde some; SIN MADERA", T.pero2, mv([k(T.pero2, [4.5, 2.8, 22], [-0.8, 4.6, 0], 52)], null)),
  shot("«¿Con qué sostienes un arco tan alto?»: só os pilares, o céu entre eles", T.con, mv([k(T.con, [-6.8, 4.6, 15], [0, 5.6, 0], 48)], T.alto, 0.1)),
  shot("«Con barro. Hicieron un muro de barro»: de frente, o muro sobe adobe por adobe", T.barro1, mv([k(T.barro1, [0.4, 6.0, 21.5], [0, 4.6, 0], 44)], null)),
  { name: "«…bloque por bloque» (corte da régua): perto, a câmera sobe com o obreiro e as fiadas", t0: C4, keys: [], fn: followWall },
  shot("«Y encima del barro, piedra por piedra»: ¾ pela esquerda, as aduelas sobem dos dois lados", T.encima, mv([k(T.encima, [-8.0, 8.4, 17.5], [0.2, 6.4, 0], 42)], null)),
  shot("«…cerraron cada arco»: perto, a chave desce e assenta, ¡CLAC!", T.cerraron, mv([k(T.cerraron, [2.6, 9.4, 14.8], [1.7, 7.7, 0], 38)], null)),
  shot("«Cuando el arco quedó cerrado…» (corte da régua): por trás, o arco fechado sobre o muro de barro", C5, mv([k(C5, [-10.5, 10.5, -17], [0.2, 5.4, 0], 46)], T.quitaron, 0.08)),
  shot("«…quitaron el barro, poco a poco»: de baixo, os adobes saem um a um para os cestos", T.quitaron, mv([k(T.quitaron, [-2.0, 3.2, 15], [0, 4.6, 0], 50)], null)),
  shot("«Y el arco se quedó de pie. Solo.»: o arco sozinho, visto de baixo", T.yArco, mv([k(T.yArco, [-4.6, 3.2, 12], [0, 3.4, 0], 54)], null)),
  shot("«En el aire. Sin molde.»: de frente, o céu pelo vão", T.aire, mv([k(T.aire, [0.3, 4.0, 12], [0, 4.0, 0], 56)], T.sinMolde, 0.1)),
  shot("«Así, arco tras arco»: lá do alto, a arcada se estende até o horizonte, arco a arco", T.asi, mv([k(T.asi, [-33, 17, 15], [12, 4.5, -2], 46)], T.kil, 0.1)),
  shot("«Y todavía hoy, entre los arcos, quedan pedazos…» (corte da régua): vista calma, um pedaço do muro de barro no pé do arco", C6, mv([k(C6, [5.5, 4.6, 15], [11.4, 4.2, 0], 46)], null)),
  shot("«Es el acueducto del Padre Tembleque»: a arcada inteira do outro lado, luz dourada", T.es, mv([k(T.es, [27, 4.6, 17], [3, 5.6, -1], 46)], null)),
  shot("«…en México» (corte da régua): no chão, o fraile e o povo com cestos", C7, mv([k(C7, [3.2, 2.3, 11], [FRIAR_P[0] - 0.4, 2.7, 2.6], 48)], null)),
  shot("«Lo dirigió un fraile con pueblos indígenas»: o fraile aponta para a arcada", T.dirigio, mv([k(T.dirigio, [FRIAR_P[0] + 5.4, 3.2, 14.0], [FRIAR_P[0] - 0.2, 2.6, 3.5], 44)], T.fraile, 0.08)),
  shot("«…les tomó diecisiete años llevar agua»: a água corre pelo canal no alto", T.y17, mv([k(T.y17, [-14, 12.8, 5.5], [10, 9.2, 0], 40)], null)),
  { name: "«Barro abajo, piedra arriba. Y todo empezaba así…»: câmera EXATA do quadro zero", t0: T.barro2, keys: [], fn: () => FZC },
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
  const loop = t >= LOOP_A, kk = loop ? 0 : win(t, -1, T.hookEnd + 0.3, 0.15); if (kk <= 0) return null;   // depois de LOOP_A o topo fica vazio: a pós desenha o gancho
  const te = loop ? 0 : t;                                   // o estado «de volta» é EXATAMENTE o do quadro zero
  const grp = [[0, 1], [2, 3, 4], [5, 6, 7], [8, 9]];
  const wd = (i: number) => {
    const w = words[i], on = te >= w.start - 0.05, now = on && te < w.end + 0.12;
    return <span key={i} style={{ fontFamily: FONT, fontSize: 80, lineHeight: 1.0, color: now ? "#ffd400" : "#ffffff", opacity: on ? 1 : 0.55, display: "inline-block", transform: now ? "scale(1.04)" : undefined, ...stroke(12, "#16283a") }}>{w.text.replace(/[.,]/g, "").toUpperCase() + (/\.$/.test(w.text) ? "." : "")}</span>;
  };
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 130, opacity: kk }}>{grp.map((g, i) => <div key={i} style={{ display: "flex", justifyContent: "center", gap: 40 }}>{g.map(wd)}</div>)}</div>;
};
const Closing: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.barro2 || t >= LOOP_A) return null;
  const ln = ["BARRO ABAJO,", "PIEDRA ARRIBA.", "Y TODO EMPEZABA", "ASÍ…"];
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 200, display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${lerp(1.12, 1, clamp((t - T.barro2) / 0.15))})` }}>{ln.map((s) => <span key={s} style={{ fontFamily: FONT, fontSize: 86, color: "#fff", lineHeight: 1.06, whiteSpace: "nowrap", ...stroke(14, "#101820") }}>{s}</span>)}</div>;
};
const Pill: React.FC<{ t: number; a: number; b: number; top: number; label: string; value: string }> = ({ t, a, b, top, label, value }) => {
  const kk = win(t, a, b, 0.2); if (kk <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top, display: "flex", justifyContent: "center", opacity: kk, transform: `scale(${pop(t, a, 0.3)})` }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 18, padding: "10px 32px 14px", borderRadius: 60, background: "#15202bf0", border: "5px solid #ffffff44", boxShadow: "0 8px 0 #00000066" }}>
        <span style={{ fontFamily: FONT, fontSize: 46, color: "#cfe6ff", letterSpacing: 2 }}>{label}</span>
        <span style={{ fontFamily: FONT, fontSize: 70, color: "#ffd400", lineHeight: 1, minWidth: 130, textAlign: "left", ...stroke(9, "#101820") }}>{value}</span>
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
const Question: React.FC<{ t: number }> = ({ t }) => {
  const kk = win(t, T.dieci, T.barro2 - 0.1, 0.25); if (kk <= 0) return null; // some ANTES do corte para o quadro zero
  const s = pop(t, T.dieci, 0.4), ln = (txt: string, col: string, sz: number) => <div style={{ display: "flex", justifyContent: "center" }}><span style={{ fontFamily: FONT, fontSize: sz, lineHeight: 1.05, color: col, whiteSpace: "nowrap", ...stroke(13, "#16283a") }}>{txt}</span></div>;
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 140, opacity: kk, transform: `scale(${s})`, transformOrigin: "50% 0%" }}>{ln("¿LO CONOCÍAS?", "#ffd400", 104)}{ln("DI DE DÓNDE ERES.", "#ffffff", 92)}</div>;
};
const Place: React.FC<{ t: number }> = ({ t }) => {
  const a = T.acueducto - 0.05, b = T.dirigio - 0.1, kk = win(t, a, b, 0.2); if (kk <= 0) return null; // acima da faixa da foto (y≈545–1300)
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 392, display: "flex", justifyContent: "center", opacity: kk, transform: `scale(${pop(t, a, 0.3)})` }}><span style={{ fontFamily: FONT, fontSize: 62, color: "#ffffff", whiteSpace: "nowrap", ...stroke(12, "#16283a") }}>PADRE TEMBLEQUE · MÉXICO</span></div>;
};
const KEYAT: V3 = [0, PH + R + TH / 2 + 1.9, 0];
const Extras: React.FC<{ t: number }> = ({ t }) => {
  const arcos = count(t, T.asi + 0.1, T.kilEnd - 0.7, 1, 68), anos = count(t, T.y17, T.dieci + 0.3, 1, 17);
  return (
    <>
      <Hook t={t} /><Closing t={t} /><Question t={t} /><Place t={t} />
      <Lbl t={t} a={T.cuarenta - 0.05} b={T.como - 0.1} at={[RX, DECK0 + 1.7, RZ]} text="≈ 40 m" size={92} dx={30} dy={-30} rot={-4} />
      <Lbl t={t} a={T.como + 0.3} b={T.pero - 0.15} at={[BLD[0], FL * 13 + 0.9, BLD[2]]} text="13 PISOS" size={84} rot={3} col="#ffffff" />
      <Lbl t={t} a={T.pero + 0.45} b={T.solo1 + 0.3} at={[0, PH + R + 1.3, 0]} text="SIN APOYO" size={78} col="#ffffff" />
      <Cross t={t} a={T.solo1 + 0.4} b={C2 - 0.12} at={[0, PH + R * 0.6, 0]} />
      <Lbl t={t} a={T.algo + 0.1} b={T.hasta - 0.1} at={[0, PH + 1.0, -0.65]} text="APOYO" size={86} col="#bfe8ff" />
      <Lbl t={t} a={T.ultima - 0.1} b={T.normal - 0.15} at={KEYAT} text="LA ÚLTIMA PIEDRA" size={66} />
      <Lbl t={t} a={C3 + 0.1} b={T.pero2 - 0.1} at={[0, PH + R + 1.6, 0]} text="MOLDE DE MADERA" size={64} col="#ffffff" />
      <Cross t={t} a={T.pero2 + 0.15} b={T.pero2 + 1.5} at={[0, PH + R * 0.4, 0]} />
      <Plate t={t} a={T.madera2} b={T.con - 0.1} text="SIN MADERA" top={330} col="#ffffff" edge="#b01010" size={104} rot={-3} plate="#e0262b" />
      <Plate t={t} a={T.alto - 0.1} b={T.barro1 + 0.1} text="¿TÚ QUÉ CREES?" top={330} col="#ffd400" edge="#3a2300" size={100} rot={-2} />
      <Plate t={t} a={T.bloque1 - 0.05} b={T.iban} text="BLOQUES DE BARRO" top={330} col="#ffffff" edge="#6a2f0c" size={78} rot={-2} />
      <Plate t={t} a={T.cerrEnd - 0.12} b={C5 - 0.05} text="¡CLAC!" top={330} col="#ffd400" edge="#3a2300" size={140} rot={-4} />
      <Plate t={t} a={T.solo2End + 0.1} b={T.sinMoldeEnd + 0.5} text="¡SE SOSTIENE!" top={330} col="#ffd400" edge="#3a2300" size={112} rot={-3} />
      <Pill t={t} a={T.asi - 0.05} b={C6 - 0.1} top={195} label="ARCOS" value={arcos === "68" ? "~68" : arcos} />
      <Lbl t={t} a={T.fraile - 0.1} b={T.pueblos - 0.15} at={[FRIAR_P[0], 3.3, FRIAR_P[2]]} text="UN FRAILE" size={74} dx={-10} />
      <Lbl t={t} a={T.pueblos - 0.05} b={T.y17 - 0.1} at={[FRIAR_P[0] - 0.5, 3.3, FRIAR_P[2] + 0.5]} text="PUEBLOS INDÍGENAS" size={58} col="#ffffff" />
      <Pill t={t} a={T.y17 - 0.05} b={T.barro2 - 0.1} top={410} label="AÑOS" value={anos} />
    </>
  );
};

const hud: HudData = {
  pills: [], titles: [], alerts: [], rewinds: [], crosses: [], stamps: [],
  capOff: [-1, T.hookEnd + 0.3],
  capBig: [T.barro2, 3000, 86, LOOP_A, true],   // fora do quadro: só suprime a legenda por palavra; a frase final é desenhada em Extras com quebras próprias
  reward: { a: T.end + 5, len: 0, top: "", big: () => "", sub: "" },
  Extra: Extras,
};
export const EP: Episode = {
  SHOTS, DYN, WORKER, COSTUME: COSTUMES.worker, HUD: hud, World, SFX, EXPOSURE,
  ENV: { bg: "#f6c98c", fog: "#f4cf9c", fogNear: 70, fogFar: 380, hemiSky: "#fff0d4", hemiGround: "#c98c55", hemiI: 1.1, sun: "#ffdca2", sunI: 2.5 },
};
void dynAt; void NBR; void P; void C1; void C4; void C5; void C6; void C7;
export { T };
export { C1, C2, C3, C4, C5, C6, C7 };
