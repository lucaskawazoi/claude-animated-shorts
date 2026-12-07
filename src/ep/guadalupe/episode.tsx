// E31 — Basílica de Guadalupe (ecos-del-tiempo, Shorts). Câmera, painel e luz do episódio. Abre DENTRO da igreja redonda lotada:
// a mulher no fundo fica na ponta dos pés (versão de brinquedo do plano realista 1); fecho que EMENDA no quadro zero (mesma câmera
// FZC, mesmo gesto um quadro antes, o topo volta ao gancho). Câmera com MOTIVO (mv/mv2): parada desde o corte e UM movimento de
// ≈0,5 s que chega na palavra. Tempo = palavras (find/endOf), nunca segundo literal. A imagem da Virgem nunca é desenhada.
import React from "react";
import { CamState, K, Key, Shot, keyed } from "../../toy/cam";
import { words } from "../../toy/cues";
import type { Episode } from "../../toy/episode";
import { FONT, HudData, pop, stroke, win } from "../../toy/hud";
import { V3, clamp, ease, lerp, prog } from "../../toy/kit";
import type { WorkerState } from "../../toy/story";
import { COSTUMES } from "../../toy/worker";
import { C1, C2, C3, C4, C5, C6, C7, SFX, T, T_RING } from "./cues";
import { FRAME_C, FZ_CAM, FZ_LOOK, G_PLAN, ISL, MAST_TOP_P, NEWX, NEWZ, NEW_P, OLDX, OLDZ, OLD_P, RNP, SEE, World, add, settle } from "./world";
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

/** a câmera do quadro zero e do último plano: UMA constante (composição do plano realista 1: terço de cima só teto de madeira,
 *  cabeça da mulher a ≈40–45% do topo, gente na metade de baixo) */
const FZC: CamState = { pos: add(ISL.I, FZ_CAM), look: add(ISL.I, FZ_LOOK), fov: 44, roll: 0 };
const SHOTS: Shot[] = [
  { name: "quadro zero: a mulher no fundo da nave lotada fica na ponta dos pés; o último plano usa FZC exato", t0: 0, keys: [], fn: () => FZC },
  shot("«¿Por qué la hicieron así? Por la iglesia de al lado»: de fora, a redonda; a câmera recua e desliza para a igreja de al lado", T.porQue,
    mv2(k("P", T.porQue, [13.5, 9.0, 17.5], [8, 4.4, -6]), k("P", 0, [-1.0, 7.0, 17.5], [-6.6, 4.2, -8.0]), T.iglesia1)),
  shot("«…lado. En esa, ya no cabía tanta gente» (corte da régua): a de al lado aberta, lotada até a porta; o guia sai empurrado", C1, mv([k("O", C1, [6.0, 9.6, 14.0], [0.0, 0.4, 2.8], 44)], T.gente, 0.08)),
  shot("«Y lo peor era el suelo: blando, como lodo»: corte do chão, o lodo balança debaixo da igreja", T.yLo, mv([k("X", T.yLo, [OLDX + 2.4, 2.2, 17.0], [OLDX, 0.0, 0])], T.blando, 0.12)),
  shot("«La iglesia de al lado se fue…»: de fora, a igreja começa a afundar", T.iglesia2, mv([k("P", T.iglesia2, add(OLD_P, [11.0, 5.0, 19.0]), add(OLD_P, [0, 4.0, 0]))], null)),
  shot("«…hundiendo… chueca» (corte da régua): corte do chão do lado baixo, ela trava torta ⚠", C2, mv([k("X", C2, [OLDX - 9.0, 1.0, 9.0], [OLDX, -1.0, -1.0], 44)], null)),
  shot("«De un lado, más abajo»: de frente, a régua tracejada e a seta no lado mais baixo", T.deUn, mv([k("X", T.deUn, [OLDX, 2.2, 12.5], [OLDX, 1.3, 0])], null)),
  shot("«¿Cómo haces una iglesia para miles…?»: o terreno vazio, o guia com a planta, a gente atrás da corda; ¿TÚ QUÉ CREES?", T.como, mv([k("P", T.como, [11.2, 4.4, 11.8], [4.2, 1.9, -1.0])], null)),
  shot("«…que no se quede chueca?» (corte da régua): perto do guia, a planta se abre com o círculo", C3, mv([k("P", C3, add(G_PLAN, [2.0, 2.4, 3.6]), add(G_PLAN, [-0.2, 2.0, 0]), 42)], null)),
  shot("«Primero, redonda. Como una carpa gigante»: de cima, o anel se fecha ¡CLAC! e a lona cai como carpa", T.primero, mv([k("P", T.primero, add(NEW_P, [-6.0, 20.0, 20.0]), add(NEW_P, [0, 0.5, -1.0]), 50)], null)),
  shot("«El techo cuelga de una torre, allá al frente»: a torre sobe do lado do altar e a lona fica pendurada nela", T.elTecho, mv([k("P", T.elTecho, add(NEW_P, [-17.0, 6.0, 16.0]), add(NEW_P, [0, 5.6, -3.5]), 52)], T.alla, 0.1)),
  shot("«…y en medio, nada que te tape»: dentro, a gente toda; push-in no meio vazio em «nada»", T.yEn, mv([k("I", T.yEn, [-10.5, 4.6, 4.5], [0, 2.4, -1.0], 50)], T.nada1, 0.2)),
  shot("«Nada.» (corte da régua): de cima, a nave inteira, nada no meio", C4, mv([k("I", C4, [0.0, 30.0, 4.0], [0, 0, -0.5], 50)], null)),
  shot("«Segundo, lo que todos vienen a ver va arriba…»: a moldura dourada vazia sobe atrás do altar e acende", T.segundo, mv([k("I", T.segundo, [1.5, 4.6, -2.0], [0, 3.4, -13.0], 48)], null)),
  shot("«Arriba, para que se vea…»: de baixo, entre a gente, a moldura acesa lá no alto", T.arriba2, mv([k("I", T.arriba2, [-2.6, 1.75, -6.0], [0, 5.6, -13.0], 54)], null)),
  shot("«…desde cualquier lugar» (corte da régua): de cima, a nave; linhas da vista acendem no frente, no lado e no fundo", C5, mv([k("I", C5, [0.5, 27.0, 20.5], [-0.5, 0, 0.5], 50)], null)),
  shot("«Tercero, abajo»: da igreja nova a câmera desce para debaixo do chão; os pilotes descem um a um", T.tercero,
    mv2(k("X", T.tercero, [NEWX, 4.2, 11.5], [NEWX, 2.3, 0]), k("X", 0, [NEWX, -1.6, 13.0], [NEWX, -3.6, 0]), T.abajo2 + 0.1)),
  shot("«Cuando el suelo baja, la iglesia baja con él, pareja»: de lado, o chão baixa e a igreja desce reta ✔", T.cuando, mv([k("X", T.cuando, [NEWX + 9.5, 0.4, 10.0], [NEWX - 0.5, -1.2, -1.0])], null)),
  shot("«…toda junta. Sin quedar chueca» (corte da régua): as duas no corte, a nova reta ✔, a de al lado chueca ✖", C6, mv([k("X", C6, [0, 1.8, 23.5], [0, 0.6, 0], 54)], null)),
  shot("«Es la Basílica de Guadalupe…»: a praça de hoje, as duas lado a lado (foto f-1 por cima)", T.es, mv([k("P", T.es, [22.0, 11.0, 20.0], [1.5, 5.0, -7.0], 54)], null)),
  shot("«Y lo que todos vienen a ver…»: dentro, a moldura acesa vista do meio da gente", T.yLoQue, mv([k("I", T.yLoQue, [2.0, 2.7, 1.5], [0, 6.4, -13.0])], null)),
  shot("«…es la imagen de la Virgen» (corte da régua): perto da moldura acesa, só luz (foto f-2 por cima)", C7, mv([k("I", C7, [-1.4, 3.0, -6.6], [0, 6.9, -13.2])], null)),
  shot("«En diciembre pasado llegaron casi trece millones»: do alto, gente chegando pelas ruas", T.enDic, mv([k("P", T.enDic, [7.0, 24.0, 40.0], [4.5, 0, 2.0], 48)], null)),
  shot("«Trece millones…»: dentro, a nave lotada vista do fundo", T.trece2, mv([k("I", T.trece2, [1.0, 4.0, 11.2], [0, 3.4, -6.0], 50)], null)),
  { name: "«…y hasta el último de atrás quiere verla. Por eso…»: câmera EXATA do quadro zero", t0: T.yHasta, keys: [], fn: () => FZC },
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
  const kk = win(t, -1, T.porQue - 0.02, 0.12); if (kk <= 0) return null;
  const grp = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [9, 10, 11], [12, 13]];
  const wd = (i: number) => {
    const w = words[i], on = t >= w.start - 0.05, now = on && t < w.end + 0.12;
    return <span key={i} style={{ fontFamily: FONT, fontSize: 80, lineHeight: 1.0, color: now ? "#ffd400" : "#ffffff", opacity: on ? 1 : 0.55, display: "inline-block", transform: now ? "scale(1.04)" : undefined, ...stroke(12, "#2a1608") }}>{w.text.replace(/[.,]/g, "").toUpperCase() + (/\.$/.test(w.text) ? "." : "")}</span>;
  };
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 120, opacity: kk }}>{grp.map((g, i) => <div key={i} style={{ display: "flex", justifyContent: "center", gap: 36 }}>{g.map(wd)}</div>)}</div>;
};
/** ✖ vermelho sobre um ponto do mundo */
const Cross: React.FC<{ t: number; a: number; b: number; at: V3; size?: number }> = ({ t, a, b, at, size = 220 }) => {
  const kk = win(t, a, b, 0.12); if (kk <= 0) return null;
  const [px, py] = proj(t, at), s = pop(t, a, 0.28), x = clamp(px, size / 2 + 10, 1070 - size / 2), y = clamp(py, 120 + size / 2, 1250);
  return <svg viewBox="0 0 100 100" width={size} height={size} style={{ position: "absolute", left: x - size / 2, top: y - size / 2, opacity: kk, transform: `scale(${s})` }}><path d="M18 18 L82 82 M82 18 L18 82" stroke="#14202b" strokeWidth="26" strokeLinecap="round" /><path d="M18 18 L82 82 M82 18 L18 82" stroke="#ff2d2d" strokeWidth="16" strokeLinecap="round" /></svg>;
};
/** ✔ verde sobre um ponto do mundo */
const Check: React.FC<{ t: number; a: number; b: number; at: V3; size?: number }> = ({ t, a, b, at, size = 150 }) => {
  const kk = win(t, a, b, 0.12); if (kk <= 0) return null;
  const [px, py] = proj(t, at), s = pop(t, a, 0.28), x = clamp(px, size / 2 + 10, 1070 - size / 2), y = clamp(py, 120 + size / 2, 1250);
  return <svg viewBox="0 0 100 100" width={size} height={size} style={{ position: "absolute", left: x - size / 2, top: y - size / 2, opacity: kk, transform: `scale(${s})` }}><path d="M14 54 L40 78 L88 20" fill="none" stroke="#14202b" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" /><path d="M14 54 L40 78 L88 20" fill="none" stroke="#3cff6a" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" /></svg>;
};
/** ⚠ amarelo sobre um ponto do mundo */
const Warn: React.FC<{ t: number; a: number; b: number; at: V3; size?: number }> = ({ t, a, b, at, size = 170 }) => {
  const kk = win(t, a, b, 0.12); if (kk <= 0) return null;
  const [px, py] = proj(t, at), s = pop(t, a, 0.3) * (1 + 0.05 * Math.sin((t - a) * 16)), x = clamp(px, size / 2 + 10, 1070 - size / 2), y = clamp(py, 120 + size / 2, 1250);
  return <svg viewBox="0 0 100 100" width={size} height={size} style={{ position: "absolute", left: x - size / 2, top: y - size / 2, opacity: kk, transform: `scale(${s})` }}><path d="M50 8 L96 90 L4 90 Z" fill="#ffc400" stroke="#2b1a00" strokeWidth="6" strokeLinejoin="round" /><rect x="45" y="34" width="10" height="30" rx="5" fill="#2b1a00" /><circle cx="50" cy="75" r="6" fill="#2b1a00" /></svg>;
};
/** rótulo que acompanha um ponto do mundo (com clamp para caber inteiro no quadro) */
const Lbl: React.FC<{ t: number; a: number; b: number; at: V3; text: string; dx?: number; dy?: number; size?: number; col?: string; rot?: number }> = ({ t, a, b, at, text, dx = 0, dy = 0, size = 78, col = "#ffd400", rot = -3 }) => {
  const kk = win(t, a, b, 0.15); if (kk <= 0) return null;
  const [px, py] = proj(t, at), half = text.length * size * 0.31 + 24, x = Math.min(1080 - half, Math.max(half, px + dx)), y = Math.min(1250, Math.max(80, py + dy));
  return <div style={{ position: "absolute", left: x - 400, width: 800, top: y - size / 2, display: "flex", justifyContent: "center", opacity: kk, transform: `rotate(${rot}deg) scale(${pop(t, a, 0.3)})` }}><span style={{ fontFamily: FONT, fontSize: size, color: col, lineHeight: 1, whiteSpace: "nowrap", ...stroke(12, "#16283a") }}>{text}</span></div>;
};
/** carimbo grande */
const Plate: React.FC<{ t: number; a: number; b: number; text: string; top: number; col: string; edge: string; size?: number; rot?: number; plate?: string }> = ({ t, a, b, text, top, col, edge, size = 124, rot = 3, plate }) => {
  const kk = win(t, a, b, 0.15); if (kk <= 0) return null;
  const inner = <span style={{ fontFamily: FONT, fontSize: size, color: col, lineHeight: 1, whiteSpace: "nowrap", ...stroke(16, edge) }}>{text}</span>;
  return <div style={{ position: "absolute", left: 0, width: 1080, top, display: "flex", justifyContent: "center", opacity: kk, transform: `rotate(${rot}deg) scale(${pop(t, a, 0.3)})` }}>{plate ? <div style={{ padding: "6px 36px 14px", borderRadius: 36, background: plate, border: `10px solid ${edge}` }}>{inner}</div> : inner}</div>;
};
/** o nome, em duas linhas, ACIMA da faixa da foto f-1 (y < 520) */
const BigName: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const kk = win(t, a, b, 0.15); if (kk <= 0) return null;
  const ln = (txt: string, sz: number) => <div style={{ display: "flex", justifyContent: "center" }}><span style={{ fontFamily: FONT, fontSize: sz, lineHeight: 1.0, color: "#ffd400", whiteSpace: "nowrap", ...stroke(16, "#3a2300") }}>{txt}</span></div>;
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 205, opacity: kk, transform: `rotate(-3deg) scale(${pop(t, a, 0.35)})`, transformOrigin: "50% 40%" }}>{ln("BASÍLICA", 128)}{ln("DE GUADALUPE", 104)}</div>;
};
/** contador em pílula (a entrada anima só no início da janela: não repica nos cortes de dentro) */
const Counter: React.FC<{ t: number; a: number; b: number; label: string; v: string; y?: number; vw?: number }> = ({ t, a, b, label, v, y = 205, vw = 80 }) => {
  const kk = win(t, a, b, 0.2); if (kk <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: y, display: "flex", justifyContent: "center", opacity: kk, transform: `scale(${pop(t, a, 0.3)})` }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 18, padding: "10px 32px 14px", borderRadius: 60, background: "#15202bf0", border: "5px solid #ffffff44", boxShadow: "0 8px 0 #00000066" }}>
        <span style={{ fontFamily: FONT, fontSize: 48, color: "#cfe6ff", letterSpacing: 2 }}>{label}</span>
        <span style={{ fontFamily: FONT, fontSize: 70, color: "#ffd400", lineHeight: 1, width: vw, textAlign: "left", whiteSpace: "nowrap", ...stroke(9, "#101820") }}>{v}</span>
      </div>
    </div>
  );
};
/** medidor GENTE (sem número: a voz não dá um): enche, fica laranja e estoura vermelho em «gente» */
const Meter: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const kk = win(t, a, b, 0.2); if (kk <= 0) return null;
  const red = t >= T.gente, f = red ? 1.12 : 0.3 + 0.62 * ease(t, a + 0.1, T.cabia + 0.35), shake = red ? Math.sin(t * 42) * 9 * (1 - prog(t, T.gente, T.gente + 0.7)) : 0;
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 205, display: "flex", justifyContent: "center", opacity: kk, transform: `translateX(${shake}px) scale(${pop(t, a, 0.3)})` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "12px 30px 14px", borderRadius: 60, background: red ? "#5a1010f0" : "#15202bf0", border: "5px solid #ffffff44", boxShadow: "0 8px 0 #00000066" }}>
        <span style={{ fontFamily: FONT, fontSize: 50, color: "#cfe6ff", letterSpacing: 2 }}>GENTE</span>
        <div style={{ width: 380, height: 46, borderRadius: 23, background: "#ffffff22", border: "4px solid #ffffff66", position: "relative" }}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${f * 100}%`, borderRadius: 20, background: red ? "#ff2d2d" : f > 0.7 ? "#ffb020" : "#5cff7a" }} />
        </div>
        {red ? <span style={{ fontFamily: FONT, fontSize: 66, color: "#ffd400", lineHeight: 1, ...stroke(9, "#101820") }}>!!</span> : null}
      </div>
    </div>
  );
};
/** a pergunta do fim, no topo, de «Virgen» até antes do 2.º «Trece» (some antes da frase final e do corte para o quadro zero) */
const Question: React.FC<{ t: number }> = ({ t }) => {
  const kk = win(t, T.virgen, T.trece2 - 0.1, 0.25); if (kk <= 0) return null;
  const s = pop(t, T.virgen, 0.4), ln = (txt: string, col: string, sz: number) => <div style={{ display: "flex", justifyContent: "center" }}><span style={{ fontFamily: FONT, fontSize: sz, lineHeight: 1.05, color: col, whiteSpace: "nowrap", ...stroke(13, "#16283a") }}>{txt}</span></div>;
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 140, opacity: kk, transform: `scale(${s})`, transformOrigin: "50% 0%" }}>{ln("¿HAS IDO?", "#ffd400", 104)}{ln("DI DE DÓNDE ERES.", "#ffffff", 92)}</div>;
};
/** PILOTES: conta só o que a voz diz — de 1 (em «trescientos») a 344 (fim de «especiales») */
const pilAt = (t: number) => String(Math.round(lerp(1, 344, ease(t, T.trescientos, T.especialesEnd))));
/** PEREGRINOS: sem número de partida (pontinhos) até «trece», depois «≈ 13 MILLONES» */
const pereAt = (t: number) => (t >= T.trece1 ? "≈ 13 MILLONES" : "·".repeat(1 + (Math.floor(t * 6) % 3)));
const SEE_LBL = ["FRENTE", "LADO", "FONDO"], SEE_A = [T.frente2, T.lado4, T.fondo];

const Extras: React.FC<{ t: number }> = ({ t }) => {
  const sl = settle(t);
  return (
    <>
      <Hook t={t} />
      {/* 1. a de al lado, lotada */}
      <Meter t={t} a={C1} b={T.yLo - 0.1} />
      {/* 2. lodo, chueca */}
      <Lbl t={t} a={T.lodo} b={T.iglesia2 - 0.1} at={W("X", [OLDX + 3.6, -3.0, 0.3])} text="LODO" size={96} col="#ffd400" />
      <Warn t={t} a={T.chueca1 + 0.1} b={T.como - 0.1} at={W("X", [OLDX - 2.9, 1.6, 0.5])} />
      <Lbl t={t} a={T.mas} b={T.como - 0.1} at={W("X", [OLDX - 2.9, -2.1, 0.5])} text="MÁS ABAJO" size={66} col="#ffffff" rot={0} />
      {/* 3. a pergunta */}
      <Plate t={t} a={T.como} b={T.primero - 0.05} text="¿TÚ QUÉ CREES?" top={330} col="#ffd400" edge="#3a2300" size={100} rot={-2} />
      {/* 4. redonda, carpa, torre, nada */}
      <Plate t={t} a={T.redonda} b={T.elTecho - 0.1} text="1 · REDONDA" top={300} col="#ffffff" edge="#0f3a6a" size={104} rot={-3} plate="#2f80ed" />
      <Lbl t={t} a={T_RING} b={T.comoUna - 0.05} at={W("P", add(NEW_P, [0, 3.6, RNP]))} text="¡CLAC!" size={120} col="#ffd400" rot={-5} />
      <Lbl t={t} a={T.torre} b={T.yEn - 0.1} at={W("P", add(MAST_TOP_P, [0, 1.6, 0]))} text="TORRE" size={80} col="#ffffff" />
      <Cross t={t} a={T.nada1 + 0.1} b={T.nada2 - 0.15} at={W("I", [0, 4.6, 0])} size={200} />
      <Lbl t={t} a={C4 + 0.02} b={T.segundo - 0.1} at={W("I", [0, 2.6, 0])} text="NADA" size={110} col="#ffd400" />
      {/* 5. arriba, altar, linhas da vista */}
      <Plate t={t} a={T.arriba1} b={T.arriba2 - 0.1} text="2 · ARRIBA" top={300} col="#ffffff" edge="#0f3a6a" size={104} rot={-3} plate="#2f80ed" />
      <Lbl t={t} a={T.altar} b={T.arriba2 - 0.1} at={W("I", [0, 2.2, -10.3])} text="ALTAR" size={62} col="#ffffff" rot={0} />
      {SEE.map((p, i) => <React.Fragment key={i}>
        <Check t={t} a={SEE_A[i] + 0.25} b={T.tercero - 0.1} at={W("I", [p[0], 4.2, p[2]])} size={120} />
        <Lbl t={t} a={SEE_A[i] + 0.05} b={T.tercero - 0.1} at={W("I", [p[0], 0.0, p[2]])} text={SEE_LBL[i]} size={58} col="#ffffff" rot={0} dy={50} />
      </React.Fragment>)}
      {/* 6. pilotes, pareja */}
      <Counter t={t} a={T.trescientos - 0.05} b={T.pareja - 0.05} label="PILOTES" v={pilAt(t)} y={400} vw={150} />
      <Plate t={t} a={T.pareja} b={T.es - 0.1} text="3 · PAREJO" top={300} col="#ffffff" edge="#0f3a6a" size={104} rot={-3} plate="#2f80ed" />
      <Check t={t} a={T.pareja + 0.1} b={T.es - 0.1} at={W("X", [NEWX, 4.9 - sl, NEWZ + 1.0])} size={140} />
      <Cross t={t} a={C6 + 0.15} b={T.es - 0.1} at={W("X", [OLDX, 4.2, OLDZ + 2.0])} size={150} />
      {/* 7. o nome (acima da faixa da foto f-1) */}
      <BigName t={t} a={T.basilica} b={T.yLoQue - 0.1} />
      <Question t={t} />
      {/* 8. peregrinos */}
      <Counter t={t} a={T.enDic + 0.05} b={T.trece2 - 0.1} label="PEREGRINOS" v={pereAt(t)} y={400} vw={430} />
      {void FRAME_C}{void OLDZ}{void G_PLAN}
    </>
  );
};

const hud: HudData = {
  pills: [], titles: [], alerts: [], rewinds: [], crosses: [], stamps: [],
  capOff: [-1, T.porQue],
  capBig: [T.trece2, 380, 70, LOOP_A, true],
  reward: { a: T.end + 5, len: 0, top: "", big: () => "", sub: "" },
  Extra: Extras,
};
export const EP: Episode = {
  SHOTS, DYN, WORKER, COSTUME: COSTUMES.worker, HUD: hud, World, SFX, EXPOSURE,
  ENV: { bg: "#bfe6ff", fog: "#e6f2ff", fogNear: 140, fogFar: 620, hemiSky: "#fff6e8", hemiGround: "#d9b48a", hemiI: 1.15, sun: "#fff1d6", sunI: 2.0 },
};
void C2; void C3;
export { T, C1, C2, C3, C4, C5, C6, C7 };
