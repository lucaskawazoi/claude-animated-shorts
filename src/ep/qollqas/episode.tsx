// E32 — Qollqas incas (ecos-del-tiempo, Shorts). Câmera, painel e luz do episódio. Abre na encosta: o lavrador sobe contra o vento
// com o saco de milho no ombro direito (versão de brinquedo do plano realista 1); fecho que EMENDA no quadro zero (mesma câmera FZC,
// mesmo gesto um quadro antes, o topo volta ao gancho). Câmera com MOTIVO (mv/mv2): parada desde o corte e UM movimento de ≈0,5 s
// que chega na palavra. Tempo = palavras (find/endOf), nunca segundo literal.
import React from "react";
import { CamState, K, Key, Shot, keyed } from "../../toy/cam";
import { words } from "../../toy/cues";
import type { Episode } from "../../toy/episode";
import { FONT, HudData, pop, stroke, win } from "../../toy/hud";
import { V3, clamp, ease, lerp } from "../../toy/kit";
import type { WorkerState } from "../../toy/story";
import { COSTUMES } from "../../toy/worker";
import { C1, C2, C3, C4, C5, C6, C7, SFX, T } from "./cues";
import { FZ_CAM, FZ_LOOK, ISL, VENT_Y, World, add, moldSpot } from "./world";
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

/** a câmera do quadro zero e do último plano: UMA constante (composição do plano realista 1: terço de cima só céu azul-claro,
 *  cabeça do lavrador a ≈40–45% do topo, encosta e capim na parte de baixo, o vale enevoado lá embaixo à direita) */
const FZC: CamState = { pos: add(ISL.F, FZ_CAM), look: add(ISL.F, FZ_LOOK), fov: 44, roll: 0 };
const SHOTS: Shot[] = [
  { name: "quadro zero: o lavrador sobe a encosta contra o vento, saco no ombro direito; o último plano usa FZC exato", t0: 0, keys: [], fn: () => FZC },
  shot("«…del cerro» (coberto pelo plano realista 2): a fileira de qollqas na crista, ele pequeno chegando", T.cerro0, mv([k("M", T.cerro0, [2.0, 28.0, 10.0], [-15.0, 25.6, 1.0])], null)),
  shot("«¿Arriba? Sí, arriba. Bien arriba»: de baixo, o lavrador na trilha olha para cima; a crista lá no alto; push em «arriba»", T.arriba1, mv([k("M", T.arriba1, [30.0, 9.0, 5.0], [-12.0, 14.2, -3.0])], T.arriba3, 0.12)),
  shot("«…arriba. Porque abajo…» (corte da régua): da crista, a câmera desce para o vale úmido em «abajo»", C1,
    mv2(k("M", C1, [-24.0, 34.0, 11.0], [-8.0, 22.0, 0.0]), k("M", 0, [-8.0, 31.0, 8.0], [44.0, 0.0, 2.0]), T.abajo1)),
  shot("«…el moho llega antes»: o cesto no chão úmido, manchas verdes grão a grão", T.elMoho, mv([k("K", T.elMoho, [2.3, 2.7, 2.7], [0, 0.85, 0], 44)], T.antes1, 0.12)),
  shot("«Y el maíz se echa a perder»: de outro lado, o milho fica cinza; push em «perder»", T.yElMaiz, mv([k("K", T.yElMaiz, [-1.7, 1.75, 2.3], [0.1, 0.85, 0], 44)], T.perder, 0.12)),
  shot("«Y no era comida…»: no pátio, o lavrador despeja o milho no primeiro jarro", T.yNo, mv([k("J", T.yNo, [7.6, 3.0, 1.9], [2.8, 1.1, -2.4], 44)], null)),
  shot("«…para una semana, ni para un mes» (corte da régua): de cima, 7 jarros em «semana», 30 em «mes»", C2, mv([k("J", C2, [0.0, 13.5, 8.5], [0, 0, -0.9])], null)),
  shot("«Era para aguantar los años malos: una sequía»: o milharal do vale; a metade da esquerda seca e racha", T.era2, mv([k("C", T.era2, [0, 6.5, 11.5], [0, 0.6, -0.6])], null)),
  shot("«…una helada»: mais perto, a geada branca cobre a metade da direita (pausa só com a geada)", T.unaHelada, mv([k("C", T.unaHelada, [7.2, 3.3, 5.6], [2.3, 0.7, -0.8], 44)], null)),
  shot("«¿Cómo guardas maíz por años…»: de trás, o lavrador ao lado dos sacos olha o cerro; ¿TÚ QUÉ CREES?", T.como, mv([k("M", T.como, [50.0, 2.2, 9.0], [22.0, 5.2, 0.0])], null)),
  shot("«…sin que se arruine?» (corte da régua): de frente, ele pensa olhando para cima", C3, mv([k("M", C3, [31.6, 2.3, 4.6], [36.5, 2.1, 4.2], 44)], null)),
  shot("«El primer truco: el lugar»: a câmera sobe a encosta até a crista e chega em «lugar»", T.elPrimer,
    mv2(k("M", T.elPrimer, [46.0, 3.0, 15.0], [24.0, 7.0, 2.0]), k("M", 0, [-1.5, 28.0, 13.0], [-12.5, 25.6, 3.0]), T.lugar, 0.9)),
  shot("«Arriba, en el cerro, hace frío…»: a crista com as casinhas, o lavrador; o termômetro cai (azul)", T.arriba4, mv([k("M", T.arriba4, [-2.8, 26.4, 9.8], [-12.2, 25.4, 2.0])], null)),
  shot("«…y sopla mucho viento»: perto, o lenço estica e bate; setas de vento; push em «viento»", T.ySopla, mv([k("M", T.ySopla, [-6.4, 25.9, 7.6], [-10.5, 25.7, 4.0], 44)], T.viento1, 0.12)),
  shot("«Mucho viento, casi siempre. Y con frío y viento, al moho le cuesta llegar» (corte da régua): a encosta inteira de baixo; a chuva escorre; o mofo sobe e para no meio", C4,
    mv([k("M", C4, [56.0, 9.0, 4.0], [8.0, 11.0, 0.0], 48)], T.cuesta, 0.1)),
  shot("«El segundo truco: la casita…»: na crista, uma casinha se monta peça por peça (foto f-2 por cima em «casita»)", T.elSegundo, mv([k("M", T.elSegundo, [-4.5, 27.0, 31.5], [-15.0, 25.3, 24.0], 44)], null)),
  shot("«…respira. Un canal debajo del piso deja entrar el aire» (corte da régua): a casinha em corte; o ar entra pelo canal", C5, mv([k("Q", C5, [0.5, 3.4, 15.5], [0, 3.1, 0])], null)),
  shot("«…y un hueco bajo el techo lo deja salir»: perto do buraco sob o teto; o ar sai em «salir»", T.yUnHueco, mv([k("Q", T.yUnHueco, [-0.9, 4.7, 8.0], [-2.6, 4.2, 0], 44)], T.salir, 0.12)),
  shot("«Entra por abajo, y sale por arriba»: o corte inteiro de outro ângulo, o laço de setas", T.entra, mv([k("Q", T.entra, [3.4, 2.4, 15.0], [0.1, 3.2, 0])], null)),
  shot("«Así, la humedad no se queda adentro. Se va.»: perto dos jarros, as gotinhas sobem e saem pelo buraco", T.asi, mv([k("Q", T.asi, [0.4, 3.0, 9.6], [-0.9, 3.0, 0], 44)], T.humedad, 0.1)),
  shot("«…de los incas. Solo en un valle del Perú…» (corte da régua): o vale com fileiras de qollqas em várias encostas; a câmera abre", C6,
    mv2(k("V", C6, [-3.5, 7.0, 14.0], [-13.0, 1.5, -6.0]), k("V", 0, [22.0, 42.0, 52.0], [-6.0, 2.0, -18.0], 50), T.encontraron, 0.8)),
  shot("«Dos mil quinientas»: rente a uma fileira na encosta", T.dos2, mv([k("V", T.dos2, [-11.0, 14.0, 26.0], [-20.0, 8.0, -6.0])], null)),
  shot("«Y el maíz, ahí adentro, duraba hasta dos años» (corte da régua): o jarro intacto; sol e lua passam rápido", C7, mv([k("Q", C7, [6.0, 3.4, 11.0], [2.4, 2.8, 0], 44)], T.anos3, 0.1)),
  shot("«Y cuando llegaba un año malo»: o milharal do vale, a geada cobre tudo", T.yCuando, mv([k("C", T.yCuando, [-8.5, 5.6, 8.2], [0.2, 0.7, -0.6])], null)),
  shot("«…y la cosecha de abajo se perdía…»: rente às plantas, elas tombam em «perdía»", T.yLaCosecha, mv([k("C", T.yLaCosecha, [4.5, 5.0, 7.5], [0, 0.6, -0.5], 44)], T.perdia, 0.1)),
  shot("«…la comida bajaba del cerro»: a fila desce a trilha com os sacos; a aldeia recebe", T.laComida, mv([k("M", T.laComida, [52.0, 6.0, 1.5], [18.0, 7.0, 0.0], 50)], null)),
  { name: "«Porque, años antes…»: câmera EXATA do quadro zero", t0: T.porque2, keys: [], fn: () => FZC },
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
  const kk = win(t, -1, T.arriba1 - 0.02, 0.12); if (kk <= 0) return null;
  const grp = [[0, 1, 2], [3, 4, 5], [6, 7], [8, 9, 10], [11, 12]];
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
/** o nome, em duas linhas, ACIMA da faixa da foto f-1 (y < 520) */
const BigName: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const kk = win(t, a, b, 0.15); if (kk <= 0) return null;
  const ln = (txt: string, sz: number) => <div style={{ display: "flex", justifyContent: "center" }}><span style={{ fontFamily: FONT, fontSize: sz, lineHeight: 1.0, color: "#ffd400", whiteSpace: "nowrap", ...stroke(16, "#3a2300") }}>{txt}</span></div>;
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 200, opacity: kk, transform: `rotate(-3deg) scale(${pop(t, a, 0.35)})`, transformOrigin: "50% 40%" }}>{ln("QOLLQAS", 132)}{ln("INCAS", 108)}</div>;
};
/** contador em pílula (a entrada anima só no início da janela: não repica nos cortes de dentro) */
const Counter: React.FC<{ t: number; a: number; b: number; label: string; v: string; y?: number; vw?: number; vcol?: string }> = ({ t, a, b, label, v, y = 205, vw = 80, vcol = "#ffd400" }) => {
  const kk = win(t, a, b, 0.2); if (kk <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: y, display: "flex", justifyContent: "center", opacity: kk, transform: `scale(${pop(t, a, 0.3)})` }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 18, padding: "10px 32px 14px", borderRadius: 60, background: "#15202bf0", border: "5px solid #ffffff44", boxShadow: "0 8px 0 #00000066" }}>
        {label ? <span style={{ fontFamily: FONT, fontSize: 48, color: "#cfe6ff", letterSpacing: 2 }}>{label}</span> : null}
        <span style={{ fontFamily: FONT, fontSize: 70, color: vcol, lineHeight: 1, width: vw, textAlign: label ? "left" : "center", whiteSpace: "nowrap", ...stroke(9, "#101820") }}>{v}</span>
      </div>
    </div>
  );
};
/** termômetro e gota no topo: morno/úmido no vale; frio/vento na crista (só aparece nessas duas janelas) */
const W1: [number, number] = [T.donde, T.yNo - 0.1], W2: [number, number] = [T.frio1 - 0.15, T.elSegundo - 0.1];
const Panel: React.FC<{ t: number }> = ({ t }) => {
  const k1 = win(t, W1[0], W1[1], 0.2), k2 = win(t, W2[0], W2[1], 0.2), kk = Math.max(k1, k2); if (kk <= 0) return null;
  const crest = k2 > 0, a = crest ? W2[0] : W1[0];
  const lvl = crest ? lerp(0.62, 0.16, ease(t, T.frio1, T.frio1 + 0.5)) : lerp(0.45, 0.62, ease(t, T.tibio, T.tibio + 0.4));
  const col = crest ? (t >= T.frio1 + 0.2 ? "#4ab8ff" : "#ff9a3a") : "#ff9a3a";
  const label = crest ? (t >= T.frio1 ? "FRÍO" : "") : t >= T.tibio ? "TIBIO" : "";
  const second = crest ? (t >= T.viento1 ? "VIENTO" : "") : t >= T.humedo ? "HÚMEDO" : "";
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 200, display: "flex", justifyContent: "center", opacity: kk, transform: `scale(${pop(t, a, 0.3)})` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "8px 30px 10px", borderRadius: 60, background: "#15202bf0", border: "5px solid #ffffff44", boxShadow: "0 8px 0 #00000066" }}>
        <svg viewBox="0 0 40 100" width="36" height="88"><rect x="13" y="6" width="14" height="66" rx="7" fill="#ffffff33" stroke="#ffffffaa" strokeWidth="3" /><rect x="16" y={6 + 63 * (1 - lvl)} width="8" height={66 * lvl} rx="4" fill={col} /><circle cx="20" cy="82" r="13" fill={col} stroke="#ffffffaa" strokeWidth="3" /></svg>
        <span style={{ fontFamily: FONT, fontSize: 62, color: col, lineHeight: 1, minWidth: 150, ...stroke(9, "#101820") }}>{label}</span>
        {second ? <>
          {crest ? <svg viewBox="0 0 100 70" width="80" height="56" style={{ transform: `scale(${pop(t, T.viento1, 0.3)})` }}><path d="M6 22 H62 a12 12 0 1 0 -12 -12 M6 40 H80 a12 12 0 1 1 -12 12 M6 58 H46" fill="none" stroke="#e8f6ff" strokeWidth="9" strokeLinecap="round" /></svg>
            : <svg viewBox="0 0 60 80" width="44" height="58" style={{ transform: `scale(${pop(t, T.humedo, 0.3)})` }}><path d="M30 6 C30 6 8 36 8 52 a22 22 0 0 0 44 0 C52 36 30 6 30 6 Z" fill="#3aa0ff" stroke="#e8f6ff" strokeWidth="5" /></svg>}
          <span style={{ fontFamily: FONT, fontSize: 62, color: crest ? "#e8f6ff" : "#7cc8ff", lineHeight: 1, ...stroke(9, "#101820") }}>{second}</span>
        </> : null}
      </div>
    </div>
  );
};
/** setas de vento que atravessam a tela da esquerda para a direita (faixas fixas, longe do rosto e do painel) */
const WindArrows: React.FC<{ t: number; a: number; b: number; bands: number[] }> = ({ t, a, b, bands }) => {
  const kk = win(t, a, b, 0.2); if (kk <= 0) return null;
  return (
    <>
      {bands.map((y, i) => {
        const u = ((t - a) * 0.9 + i * 0.37) % 1, x = -320 + u * 1720, len = 240 + 60 * (i % 2);
        return <svg key={i} viewBox="0 0 300 60" width={len} height={len * 0.2} style={{ position: "absolute", left: x, top: y + 18 * Math.sin(t * 5 + i), opacity: kk * 0.92 }}><path d="M6 30 C70 10 150 50 236 30" fill="none" stroke="#16283a" strokeWidth="20" strokeLinecap="round" /><path d="M6 30 C70 10 150 50 236 30" fill="none" stroke="#ffffff" strokeWidth="11" strokeLinecap="round" /><path d="M222 8 L292 30 L222 52 Z" fill="#ffffff" stroke="#16283a" strokeWidth="6" strokeLinejoin="round" /></svg>;
      })}
    </>
  );
};
/** a pergunta do fim, no topo, de «años.» (hasta dos años) até antes de «la comida bajaba» (some antes da frase final e do corte para o quadro zero) */
const Question: React.FC<{ t: number }> = ({ t }) => {
  const kk = win(t, T.anos3, T.laComida - 0.1, 0.25); if (kk <= 0) return null;
  const s = pop(t, T.anos3, 0.4), ln = (txt: string, col: string, sz: number) => <div style={{ display: "flex", justifyContent: "center" }}><span style={{ fontFamily: FONT, fontSize: sz, lineHeight: 1.05, color: col, whiteSpace: "nowrap", ...stroke(13, "#16283a") }}>{txt}</span></div>;
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 140, opacity: kk, transform: `scale(${s})`, transformOrigin: "50% 0%" }}>{ln("¿CÓMO LO GUARDABA", "#ffd400", 84)}{ln("TU ABUELA?", "#ffd400", 84)}{ln("DI DE DÓNDE ERES.", "#ffffff", 74)}</div>;
};
/** DÍAS: 7 em «semana», 30 em «mes», e vira AÑOS em «años» (conta só o que a voz diz) */
const diasAt = (t: number): [string, string] => (t >= T.anos1 ? ["", "AÑOS"] : ["DÍAS", t >= T.mes ? "30" : "7"]);
/** QOLLQAS: de 1 (em «Solo») a 2573 (fim do 1.º «quinientas»); em espanhol, 4 dígitos sem ponto */
const qAt = (t: number) => String(Math.round(lerp(1, 2573, ease(t, T.solo, T.quinientas1End - 0.15))));

const Extras: React.FC<{ t: number }> = ({ t }) => {
  const m0 = moldSpot(t, 0);
  return (
    <>
      <Hook t={t} />
      <Panel t={t} />
      {/* 1. o mofo e o milho cinza */}
      <Lbl t={t} a={T.moho1} b={T.yElMaiz - 0.1} at={W("K", [0.0, 1.25, 0.0])} text="MOHO" size={96} col="#7dff5a" dy={-210} />
      <Cross t={t} a={T.perder + 0.25} b={T.yNo - 0.1} at={W("K", [0.0, 1.3, 0.0])} size={190} />
      {/* 2. dias → anos; seca e geada */}
      <Counter t={t} a={T.semana} b={T.como - 0.1} label={diasAt(t)[0]} v={diasAt(t)[1]} y={205} vw={diasAt(t)[0] ? 90 : 200} vcol={t >= T.anos1 ? "#ff6b4a" : "#ffd400"} />
      <Lbl t={t} a={T.sequia} b={T.como - 0.1} at={W("C", [-2.9, 2.4, 0.0])} text="SEQUÍA" size={90} col="#ffb35a" rot={-4} ymin={420} />
      <Lbl t={t} a={T.helada} b={T.como - 0.1} at={W("C", [2.9, 2.4, 0.0])} text="HELADA" size={90} col="#dff2ff" rot={3} ymin={420} />
      {/* 3. a pergunta */}
      <Plate t={t} a={T.como} b={T.elPrimer - 0.05} text="¿TÚ QUÉ CREES?" top={330} col="#ffd400" edge="#3a2300" size={100} rot={-2} />
      {/* 4. arriba: frio, vento; o mofo para */}
      <Plate t={t} a={T.arriba4} b={C4 - 0.1} text="1 · ARRIBA" top={330} col="#ffffff" edge="#0f3a6a" size={104} rot={-3} plate="#2f80ed" />
      <WindArrows t={t} a={T.sopla} b={T.yCon} bands={[540, 700, 1480]} />
      <Lbl t={t} a={T.moho2} b={T.cuesta + 0.05} at={add(W("M", m0.p), [0, 1.6, 0])} text="MOHO" size={80} col="#7dff5a" dy={-40} />
      <Cross t={t} a={T.cuesta + 0.1} b={T.elSegundo - 0.1} at={add(W("M", m0.p), [0, 1.2, 0])} size={170} />
      {/* 5. a casinha respira (rótulos fora da faixa da foto f-2 até ela sair) */}
      <Plate t={t} a={T.respira} b={T.unCanal - 0.1} text="2 · RESPIRA" top={300} col="#ffffff" edge="#0f3a6a" size={104} rot={-3} plate="#2f80ed" />
      <Lbl t={t} a={T.entrar} b={T.yUnHueco - 0.1} at={W("Q", [2.0, 0.3, 0.3])} text="CANAL" size={72} col="#ffffff" rot={0} dy={110} />
      <Lbl t={t} a={T.aire} b={T.yUnHueco - 0.1} at={W("Q", [0.0, 2.2, 0.4])} text="AIRE" size={80} col="#ffffff" rot={0} dx={190} />
      <Lbl t={t} a={T.hueco} b={T.entra - 0.1} at={W("Q", [-2.95, VENT_Y, 0.3])} text="HUECO" size={80} col="#ffd400" rot={0} dy={-120} />
      <Lbl t={t} a={T.humedad} b={C6 - 0.1} at={W("Q", [-1.0, 3.2, 0.5])} text="HUMEDAD" size={80} col="#7cc8ff" rot={-3} dy={-200} />
      {/* 6. o nome (acima da faixa da foto f-1); o vale; o milho dura */}
      <BigName t={t} a={T.qollqas} b={T.solo - 0.1} />
      <Counter t={t} a={T.solo} b={C7 - 0.1} label="QOLLQAS" v={qAt(t)} y={400} vw={150} />
      <Counter t={t} a={C7 + 0.02} b={T.yCuando - 0.1} label="MAÍZ" v={t >= T.hasta2 ? "HASTA 2 AÑOS" : "·".repeat(1 + (Math.floor(t * 6) % 3))} y={445} vw={t >= T.hasta2 ? 410 : 70} />
      <Question t={t} />
      {/* 7. o ano ruim */}
      <Lbl t={t} a={T.anoMalo} b={T.laComida - 0.1} at={W("C", [0.0, 2.6, 0.0])} text="HELADA" size={90} col="#dff2ff" rot={3} ymin={480} />
      <Cross t={t} a={T.perdia + 0.15} b={T.laComida - 0.1} at={W("C", [0.0, 1.6, 0.0])} size={190} />
      {void C1}{void C2}{void C3}{void C5}
    </>
  );
};

const hud: HudData = {
  pills: [], titles: [], alerts: [], rewinds: [], crosses: [], stamps: [],
  capOff: [-1, T.arriba1],
  capBig: [T.porque2, 380, 70, LOOP_A, true],
  reward: { a: T.end + 5, len: 0, top: "", big: () => "", sub: "" },
  Extra: Extras,
};
export const EP: Episode = {
  SHOTS, DYN, WORKER, COSTUME: COSTUMES.worker, HUD: hud, World, SFX, EXPOSURE,
  ENV: { bg: "#bfe6ff", fog: "#d8ecfa", fogNear: 80, fogFar: 1100, hemiSky: "#f4fbff", hemiGround: "#e8d0a0", hemiI: 1.15, sun: "#fff1d6", sunI: 2.0 },
};
export { T, C1, C2, C3, C4, C5, C6, C7 };
