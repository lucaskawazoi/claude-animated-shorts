// E25 — Chinampas (ecos-del-tiempo, Shorts). Câmera, painel e luz do episódio. Abre numa pessoa agindo (o chinampero na canoa despeja lodo no quadrado
// de juncos, «TIERRA 0%», a frase do gancho em letras grandes), fecho que EMENDA no quadro zero (mesma câmera, mesma pose, o gesto um quadro antes)
// + pergunta na tela que entra em «Y siguen» e fica até o último quadro. Tempo = palavras (find/endOf), nunca segundo literal.
import React from "react";
import { CamState, K, Key, Shot, keyed } from "../../toy/cam";
import { WINS, words } from "../../toy/cues";
import type { Episode } from "../../toy/episode";
import { FONT, HudData, pop, stroke, win } from "../../toy/hud";
import { V3, ease, lerp, prog } from "../../toy/kit";
import type { WorkerState } from "../../toy/story";
import { C1, C2, C3, C4, C5, C6, C7, SFX, T } from "./cues";
import { A_CAM, D_MAN, D_TOP, boatZ, D_TREES, ISL, LAST_T, LAYER_T, World, cosechas, pctAt } from "./world";
import { EXPOSURE } from "./exposure";

// DYN[0] e DYN[10] = 0: nenhuma câmera na mão no quadro zero nem no último plano (a emenda precisa de câmera EXATA)
const DYN = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; // ponytail: câmera travada (crítica do Lucas 30/11, «sim 1» na amostra do E24)
const dynAt = (t: number) => { let d = DYN[0]; WINS.forEach((w, i) => { if (t >= w) d = DYN[i]; }); return d; };
const steady = (c: CamState, t: number): CamState => {
  const dist = Math.hypot(c.pos[0] - c.look[0], c.pos[1] - c.look[1], c.pos[2] - c.look[2]);
  const d = dynAt(t) * Math.min(1, dist / 18);
  return { ...c, pos: [c.pos[0] - d * 0.7 * Math.sin(t * 0.9 + 9), c.pos[1] - d * 0.2 * Math.sin(t * 1.3 + 4), c.pos[2]], look: [c.look[0] - d * 0.3 * Math.sin(t * 1.1 + 3), c.look[1], c.look[2]] };
};
const shot = (name: string, t0: number, keys: Key[], tmax = 1e9): Shot => ({ name, t0, keys, fn: (t) => steady(keyed(keys, Math.min(t, tmax)), Math.min(t, tmax)) });
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const Kc = (st: V3, t: number, pos: V3, look: V3, fov = 46, roll = 0) => K(t, add(st, pos), add(st, look), fov, roll);
/** câmera com MOTIVO (mesma regra do E24, nixtamal/episode.tsx): segura A desde o corte e faz UM movimento de `dur` s que CHEGA na
 *  palavra `tm` (push-in de p em direção ao alvo; p = 0 usa o B do plano). tm = null: travado em A; tm omitido: chaves mantidas, sem rolagem. */
const mv = (keys: Key[], tm?: number | null, p = 0.12, dur = 0.5): Key[] => {
  if (tm === undefined) return keys.map((k) => ({ ...k, roll: 0 }));
  const a: Key = { ...keys[0], roll: 0 }; if (tm === null) return [a];
  const b: Key = p > 0 ? { ...a, pos: [0, 1, 2].map((j) => a.look[j] + (a.pos[j] - a.look[j]) * (1 - p)) as V3 } : { ...keys[keys.length - 1], roll: 0 }, t1 = Math.max(a.t + 0.05, tm);
  return [a, { ...a, t: Math.max(a.t + 0.001, t1 - dur) }, { ...b, t: t1 }];
};
const { A, B, C, D, F, G, H, I } = ISL;

/** a câmera do quadro zero e do último plano: UMA constante, sem tremor */
const FZC: CamState = { pos: A_CAM.pos, look: A_CAM.look, fov: A_CAM.fov, roll: 0 };
const SHOTS: Shot[] = [
  { name: "quadro zero: a pá despeja lodo no quadrado de juncos; o último plano usa FZC exato", t0: 0, keys: [], fn: () => FZC },
  shot("«Aquí el lago es poco profundo… Clava estacas»: a água na cintura, as estacas descem uma a uma", T.aqui, mv([Kc(B, T.aqui, [0.2, 3.4, 15.2], [0, 1.1, 0], 46, 1), Kc(B, C1 - 0.05, [0.0, 3.1, 14.0], [0, 1.1, 0], 44, 0)], null)),
  shot("«entre ellas teje una cerca de ramas» (corte da régua): de cima, a cerca trançada peça por peça", C1, mv([Kc(B, C1, [-2.0, 5.6, 8.8], [0, 1.5, -0.9], 48, -1.2), Kc(B, T.adentro - 0.05, [-1.4, 5.2, 8.2], [0, 1.5, -0.9], 46, 0)], null)),
  shot("«Adentro echa lodo… plantas del agua. La cerca lo aguanta»: a seção, camadas e setas", T.adentro, mv([Kc(C, T.adentro, [0, 3.4, 19.5], [0, 2.4, 0], 44, 1), Kc(C, C2 - 0.05, [0.4, 3.4, 18.0], [0, 2.4, 0], 42, 0)], T.aguanta, 0.1)),
  shot("«Capa sobre capa… hasta que la tierra sale del agua» (corte da régua): perto, a terra rompe a superfície", C2, mv([Kc(C, C2, [0.9, 3.3, 8.6], [-0.2, 3.0, 0.8], 34, -3), Kc(C, T.pero - 0.05, [0.5, 3.4, 8.0], [-0.1, 3.1, 0.8], 31, 0)], T.sale, 0.14)),
  shot("«Pero el agua se come las orillas»: de cima, as ondas mordem a borda", T.pero, mv([Kc(D, T.pero, [-1.6, 10.4, 14.5], [2.0, 0.4, 0], 46, 1.2), Kc(D, C3 - 0.05, [-1.1, 9.6, 13.5], [1.6, 0.4, 0], 44, 0)], T.orillas, 0)),
  shot("«¿Cómo se queda en su lugar?» (corte da régua): ele pensa, o «?» sobre a cabeça", C3, mv([Kc(D, C3, [3.6, 3.6, 11.0], [-0.9, 3.3, 0.3], 40, -1.2), Kc(D, T.arb - 0.05, [3.2, 3.5, 10.2], [-0.9, 3.3, 0.3], 38, 0)], T.lugarEnd - 0.35, 0.1)),
  shot("«Con árboles»: rente ao chão, a fila de árvores nasce", T.arb, mv([Kc(D, T.arb, [-11.5, 1.8, 2.9], [1.6, 3.0, 2.1], 54, 1.2), Kc(D, T.plantan - 0.05, [-10.2, 1.9, 2.9], [1.6, 3.2, 2.1], 52, 0)], null)),
  shot("«plantan árboles altos, en fila»: de cima, a fila nos dois lados, AHUEJOTE", T.plantan, mv([Kc(D, T.plantan, [10.5, 9.0, 14.0], [0, 2.8, 0], 48, -1), Kc(D, T.raices - 0.05, [9.5, 8.4, 13.0], [0, 2.8, 0], 46, 0)], T.fila, 0.1)),
  shot("«Sus raíces bajan, se enredan y sujetan la tierra»: a seção com as árvores e as raízes", T.raices, mv([Kc(C, T.raices, [0, 4.2, 18], [0, 4.2, 0], 46, 1), Kc(C, C4 - 0.05, [0, 3.8, 15.5], [0, 3.4, 0], 44, 0)], T.sujetan, 0)),
  shot("«la tierra» (corte da régua): a chinampa firme, com as árvores, carimbo ¡CON INGENIO!", C4, mv([Kc(D, C4, [-5.8, 3.4, 9.8], [0, 2.4, 0], 42, -1.2), Kc(D, T.mant - 0.05, [-4.2, 3.2, 8.6], [0, 2.4, 0], 40, 0)], null)),
  shot("«…la mantiene húmeda desde abajo»: a seção, setas azuis", T.mant, mv([Kc(C, T.mant, [0, 2.8, 15.5], [0, 2.2, 0], 46, 1), Kc(C, T.sacan - 0.05, [0, 2.9, 14.6], [0, 2.2, 0], 44, 0)], T.abajo - 0.3, 0.1)),
  shot("«sacan lodo del fondo»: a pá tira lodo do canal", T.sacan, mv([Kc(F, T.sacan, [6.8, 4.4, 11.5], [-1.0, 0.9, 1.0], 46, -1), Kc(F, C5 - 0.05, [6.2, 4.0, 10.6], [-1.2, 0.9, 1.0], 44, 0)], null)),
  shot("«y lo echan encima: tierra nueva» (corte da régua): de cima, o lodo novo cobre a terra", C5, mv([Kc(F, C5, [1.5, 7.8, 10.5], [-4.2, 0.5, 0.4], 46, 1.2), Kc(F, T.maiz - 0.05, [1.0, 7.4, 10.0], [-4.4, 0.5, 0.4], 44, 0)], T.tnueva, 0.12)),
  shot("«Maíz, frijol, flores…»: perto, as plantas brotam em ciclos", T.maiz, mv([Kc(F, T.maiz, [-1.8, 1.6, 6.2], [-5.4, 1.1, -0.2], 44, -1.2), Kc(F, T.varias - 0.05, [-2.2, 1.7, 6.0], [-5.6, 1.2, -0.2], 42, 0)], null)),
  shot("«varias cosechas al año. Sin una sola máquina»: tudo florido, o contador, 0 MÁQUINAS", T.varias, mv([Kc(F, T.varias, [4.0, 6.2, 10.6], [-5.0, 1.0, 0.5], 48, 1), Kc(F, T.asi - 0.05, [3.4, 5.8, 9.8], [-5.0, 1.0, 0.5], 46, 0)], T.maquina, 0.1)),
  shot("«Así hicieron miles de chinampas»: a câmera sobe sobre a grade de chinampas e canais", T.asi, mv([Kc(G, T.asi, [0, 3.5, 62], [0, 1.0, 20], 52, 1), Kc(G, C6 - 0.05, [0, 38, 74], [0, 0, -10], 52, 0)], T.miles + 0.9, 0, 1.4)),
  shot("«Y llevaban comida y flores a una ciudad» (corte da régua): canoas rumo à cidade no horizonte", C6, mv([Kc(G, C6, [-3.6, 3.0, 19], [0.5, 3.4, -90], 44, -1.2), Kc(G, T.durante - 0.05, [-2.8, 3.4, 8], [0.5, 4.5, -95], 44, 0)])),
  shot("«Durante siglos, los libros las llamaron»: o livro abre", T.durante, mv([Kc(H, T.durante, [0.9, 9.4, 8.2], [0.9, 0, 0.6], 46, 1.2), Kc(H, C7 - 0.05, [0.9, 8.8, 7.4], [0.9, 0, 0.5], 44, 0)], T.jardines - 0.25, 0)), // chega no título quando ele aparece (travado, o «JA» ficava sobre a lombada escura)
  shot("«jardines flotantes» (corte da régua): a página, a ilha desenhada; congela em «flotantes.»", C7, mv([Kc(H, C7, [2.4, 10.4, 5.0], [2.4, 0.4, 0.2], 44, -1.2), Kc(H, T.freeze, [2.4, 9.8, 4.6], [2.4, 0.4, 0.2], 42, 0)], T.freeze - 0.05, 0), T.freeze),
  shot("«sujetas al fondo»: a seção, raízes e estacas presas ao fundo", T.sujetas, mv([Kc(C, T.sujetas, [0.2, 1.0, 12.8], [0, 0.8, 0], 44, 1.2), Kc(C, T.siguen - 0.05, [0.2, 1.2, 12.0], [0, 1.0, 0], 42, 0)], T.fondoEnd - 0.3, 0.12)),
  { name: "«Y siguen ahí»: a trajinera desliza entre as chinampas (a câmera acompanha)", t0: T.siguen, keys: [], fn: (t: number) => steady({ pos: add(I, [-1.4, 2.8, boatZ(t) + 13]), look: add(I, [0, 2.2, boatZ(t)]), fov: 46, roll: 0 }, t) },
  { name: "«Xochimilco, navegaste entre ellas»: de lado, a trajinera passa entre as árvores", t0: T.xochi, keys: [], fn: (t: number) => steady({ pos: add(I, [-4.3, 2.0, boatZ(t) + 9.5]) /* ponytail: dentro da fileira de árvores (x≈−5,8), senão um tronco cruza a câmera */, look: add(I, [0.4, 1.9, boatZ(t)]), fov: 46, roll: 0.8 }, t) },
  // fecho: o chinampero na canoa, na MESMA câmera do quadro zero
  { name: "«Y todas empezaron así…»: câmera EXATA do quadro zero", t0: T.todas, keys: [], fn: () => FZC },
].sort((a, b) => a.t0 - b.t0);

const HID: WorkerState = { p: [0, -50, 0], yaw: 0, pose: "idle", scale: 0 };
const WORKER: [number, WorkerState][] = [[0, HID]];

// ---------------------------------------------------------------- projeção de pontos do mundo para a tela (rótulos que acompanham a câmera)
const shotAt = (t: number) => { let s = SHOTS[0]; for (const x of SHOTS) if (t >= x.t0) s = x; return s; };
const camNow = (t: number): CamState => {
  const s = shotAt(t), c = s.fn ? s.fn(t) : keyed(s.keys, t), d = dynAt(t), n = (f: number, ph: number) => Math.sin(t * f + ph);
  return {
    pos: [c.pos[0] + d * (0.12 * n(2.3, 0) + 0.07 * n(5.1, 1) + 0.7 * n(0.9, 9)), c.pos[1] + d * (0.09 * n(1.9, 2) + 0.05 * n(6.3, 3) + 0.2 * n(1.3, 4)), c.pos[2] + d * 0.1 * n(2.7, 4)],
    look: [c.look[0] + d * (0.09 * n(2.9, 5) + 0.3 * n(1.1, 3)), c.look[1] + d * 0.07 * n(3.7, 6), c.look[2]], fov: c.fov, roll: 0,
  };
};
const proj = (t: number, p: V3): [number, number] => {
  const c = camNow(t), f = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]], fl = Math.hypot(...f), fn = f.map((x) => x / fl);
  const r = [-fn[2], 0, fn[0]], rl = Math.hypot(r[0], r[2]), rn = [r[0] / rl, 0, r[2] / rl];            // direita = f × up
  const u = [rn[1] * fn[2] - rn[2] * fn[1], rn[2] * fn[0] - rn[0] * fn[2], rn[0] * fn[1] - rn[1] * fn[0]];
  const v = [p[0] - c.pos[0], p[1] - c.pos[1], p[2] - c.pos[2]], z = v[0] * fn[0] + v[1] * fn[1] + v[2] * fn[2];
  const th = Math.tan((c.fov * Math.PI) / 360), x = (v[0] * rn[0] + v[2] * rn[2]) / (z * th * (1080 / 1920)), y = (v[0] * u[0] + v[1] * u[1] + v[2] * u[2]) / (z * th);
  return [540 + x * 540, 960 - y * 960];
};

// ---------------------------------------------------------------- painéis extras
/** a frase do gancho em letras grandes, em cima; cada palavra acende quando é dita */
const LOOP_A = words[words.length - 1].end + 0.04; // depois de «así…»: o topo volta ao estado do quadro zero (Lucas 02/12, Ilha: «a última frase e cena concatenar bem com a primeira»)
const Hook: React.FC<{ t: number }> = ({ t }) => {
  const loop = t >= LOOP_A, k = loop ? win(t, LOOP_A, T.end + 1.0, 0.12) : win(t, -1, T.lagoEnd + 0.3, 0.15); if (k <= 0) return null;
  const grp = [[0, 1], [2, 3], [4, 5, 6], [7, 8]];
  const wd = (i: number) => {
    const w = words[i], on = !loop && t >= w.start - 0.05, now = on && t < w.end + 0.12;
    return <span key={i} style={{ fontFamily: FONT, fontSize: 104, lineHeight: 1.0, color: now ? "#ffd400" : "#ffffff", opacity: on ? 1 : 0.55, display: "inline-block", transform: now ? "scale(1.07)" : undefined, ...stroke(13, "#2a1608") }}>{w.text.replace(/[.,]/g, "").toUpperCase() + (/\.$/.test(w.text) ? "." : "")}</span>;
  };
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 130, opacity: k }}>{grp.map((g, i) => <div key={i} style={{ display: "flex", justifyContent: "center", gap: 24 }}>{g.map(wd)}</div>)}</div>;
};
/** o painel «TIERRA»: 0% no quadro zero, 3% em «fabrica» e 5% em «lago», sobe com as camadas, morde ✖ na borda e volta com as raízes; reaparece em 0% no último plano */
const Panel: React.FC<{ t: number }> = ({ t }) => {
  const k = Math.max(win(t, -1, T.canal - 0.1, 0.2), win(t, T.todas, T.end + 1.0, 0.2)); if (k <= 0) return null;
  const last = t >= T.todas;
  const base = last || t < T.fabrica ? 0 : t < LAYER_T[0] ? (t < T.lagoEnd ? 3 : 5) : Math.max(5, pctAt(t)); // ponytail: sobe já em «fabrica» (≈1 s) para o efeito aparecer no 1º segundo
  const dip = t < T.orillasEnd ? 0 : t < T.sujetan ? 16 * ease(t, T.orillasEnd, T.orillasEnd + 0.4) : 16 * (1 - ease(t, T.sujetan, T.sujetan + 0.6));
  const v = Math.max(0, base - (base >= 100 ? dip : 0)), y = last ? 600 : lerp(600, 195, ease(t, T.lagoEnd, T.lagoEnd + 0.45));
  const col = v > 66 ? "#5cff7a" : v > 33 ? "#ffd400" : "#ff9a3a";
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: y, display: "flex", justifyContent: "center", opacity: k }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "10px 30px 14px", borderRadius: 60, background: "#15202bf0", border: "6px solid #ffffff44", boxShadow: "0 10px 0 #00000066" }}>
        <span style={{ fontFamily: FONT, fontSize: 60, color: "#fff", lineHeight: 1, ...stroke(8, "#101820") }}>TIERRA</span>
        <div style={{ width: 300, height: 54, borderRadius: 30, background: "#0a1118", border: "5px solid #ffffff55", overflow: "hidden" }}><div style={{ width: `${Math.max(1.5, v)}%`, height: "100%", background: col }} /></div>
        <span style={{ fontFamily: FONT, fontSize: 70, color: col, lineHeight: 1, width: 170, textAlign: "left", ...stroke(10, "#101820") }}>{Math.round(v)}%</span>
      </div>
    </div>
  );
};
/** ✖ vermelho sobre a borda que cai, logo depois de «orillas» (nunca antes da falha) */
const Cross: React.FC<{ t: number; a: number; b: number; at: V3 }> = ({ t, a, b, at }) => {
  const k = win(t, a, b, 0.12); if (k <= 0) return null;
  const [x, y] = proj(t, at), s = pop(t, a, 0.28);
  return <svg viewBox="0 0 100 100" width="300" height="300" style={{ position: "absolute", left: x - 150, top: y - 190, opacity: k, transform: `scale(${s})` }}><path d="M18 18 L82 82 M82 18 L18 82" stroke="#14202b" strokeWidth="26" strokeLinecap="round" /><path d="M18 18 L82 82 M82 18 L18 82" stroke="#ff2d2d" strokeWidth="16" strokeLinecap="round" /></svg>;
};
/** rótulo que acompanha um ponto do mundo */
const Lbl: React.FC<{ t: number; a: number; b: number; at: V3; text: string; dx?: number; dy?: number; size?: number; col?: string; rot?: number }> = ({ t, a, b, at, text, dx = 0, dy = 0, size = 78, col = "#ffd400", rot = -3 }) => {
  const k = win(t, a, b, 0.15); if (k <= 0) return null;
  const [x, y] = proj(t, at);
  return <div style={{ position: "absolute", left: x + dx - 400, width: 800, top: y + dy - size / 2, display: "flex", justifyContent: "center", opacity: k, transform: `rotate(${rot}deg) scale(${pop(t, a, 0.3)})` }}><span style={{ fontFamily: FONT, fontSize: size, color: col, lineHeight: 1, whiteSpace: "nowrap", ...stroke(12, "#2a1608") }}>{text}</span></div>;
};
/** carimbo grande em cima */
const Plate: React.FC<{ t: number; a: number; b: number; text: string; top: number; col: string; edge: string; size?: number; rot?: number; plate?: string }> = ({ t, a, b, text, top, col, edge, size = 124, rot = 3, plate }) => {
  const k = win(t, a, b, 0.15); if (k <= 0) return null;
  const inner = <span style={{ fontFamily: FONT, fontSize: size, color: col, lineHeight: 1, ...stroke(16, edge) }}>{text}</span>;
  return <div style={{ position: "absolute", left: 0, width: 1080, top, display: "flex", justifyContent: "center", opacity: k, transform: `rotate(${rot}deg) scale(${pop(t, a, 0.3)})` }}>{plate ? <div style={{ padding: "6px 36px 14px", borderRadius: 36, background: plate, border: `10px solid ${edge}` }}>{inner}</div> : inner}</div>;
};
/** o contador COSECHAS: 1·2·3·4 */
const Cosechas: React.FC<{ t: number }> = ({ t }) => {
  const k = win(t, T.maiz - 0.05, T.asi - 0.1, 0.2); if (k <= 0) return null;
  const n = Math.max(1, cosechas(t)), a = [T.maiz, T.frijol, T.flores, T.varias][n - 1] ?? T.maiz;
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 190, display: "flex", justifyContent: "center", opacity: k }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 22, padding: "10px 38px 14px", borderRadius: 60, background: "#0f4a2ae6", border: "5px solid #ffffff44", boxShadow: "0 8px 0 #00000066", transform: `scale(${0.88 + 0.12 * pop(t, a, 0.3)})` }}>
        <span style={{ fontFamily: FONT, fontSize: 56, color: "#cfe6ff", letterSpacing: 2 }}>COSECHAS</span>
        <span style={{ fontFamily: FONT, fontSize: 110, color: "#ffd400", lineHeight: 1, ...stroke(10, "#101820") }}>{n}</span>
      </div>
    </div>
  );
};
/** a pergunta na tela: no TOPO, no lugar da frase do gancho (na emenda o topo troca pergunta → gancho); entra em «Y siguen» e sai em «Y todas» (v9: o fim volta ao quadro zero) */
const Question: React.FC<{ t: number }> = ({ t }) => {
  const k = win(t, T.siguen, T.todas + 0.1, 0.25); if (k <= 0) return null;
  const s = pop(t, T.siguen, 0.4), ln = (txt: string, col: string, sz: number) => <div style={{ display: "flex", justifyContent: "center" }}><span style={{ fontFamily: FONT, fontSize: sz, lineHeight: 1.05, color: col, whiteSpace: "nowrap", ...stroke(13, "#2a1608") }}>{txt}</span></div>;
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 140, opacity: k, transform: `scale(${s})`, transformOrigin: "50% 0%" }}>{ln("¿SABÍAS QUE NO FLOTAN?", "#ffd400", 80)}{ln("DI DE DÓNDE ERES.", "#ffffff", 92)}</div>;
};
/** o título do livro, na página */
const BookTitle: React.FC<{ t: number }> = ({ t }) => {
  const a = T.jardines - 0.25, b = T.sujetas - 0.05, k = win(t, a, b, 0.15); if (k <= 0) return null;
  // o título cabe na parte VISÍVEL da página (entre a lombada e a borda do quadro): a 68 px ele passava da página e o «JA» sumia sobre
  // a lombada escura no plano aberto (v6/v7); encolhe só quando a página é estreita no quadro
  const g = ease(t, T.freeze, T.freeze + 0.12), [, y] = proj(t, add(H, [2.4, 0.65, -2.2])), [l] = proj(t, add(H, [0.5, 0.65, -2.2])), [r] = proj(t, add(H, [4.3, 0.65, -2.2]));
  const a0 = Math.max(l, 30), b0 = Math.min(r, 1050), x = (a0 + b0) / 2, fs = Math.max(40, Math.min(68, (68 * 0.95 * (b0 - a0)) / 660));
  return <div style={{ position: "absolute", left: x - 450, width: 900, top: y - 60, display: "flex", justifyContent: "center", opacity: k, transform: `rotate(-2deg) scale(${pop(t, a, 0.3)})` }}><span style={{ fontFamily: FONT, fontSize: fs, lineHeight: 1, color: g > 0.5 ? "#4a4a4a" : "#4a2e12", textAlign: "center", whiteSpace: "nowrap" }}>JARDINES FLOTANTES</span></div>;
};
/** o «?» sobre a cabeça dele: texto grande do painel (billboard), acompanha a câmera */
const Qm: React.FC<{ t: number }> = ({ t }) => {
  const a = T.como - 0.05, b = T.arb + 0.1, k = win(t, a, b, 0.15); if (k <= 0) return null;
  const [x, y] = proj(t, add(ISL.D, [D_MAN[0] + 0.1, D_MAN[1] + 4.2 + 0.1 * Math.sin(t * 3), D_MAN[2]]));
  return <div style={{ position: "absolute", left: x - 150, width: 300, top: y - 150, display: "flex", justifyContent: "center", opacity: k, transform: `rotate(${6 * Math.sin(t * 2.2)}deg) scale(${pop(t, a, 0.35)})` }}><span style={{ fontFamily: FONT, fontSize: 280, lineHeight: 1, color: "#ffd400", ...stroke(18, "#2a1608") }}>?</span></div>;
};
const Extras: React.FC<{ t: number }> = ({ t }) => {
  const C0 = ISL.C, d0 = ISL.D;
  return (
    <>
      <Hook t={t} /><Qm t={t} /><Panel t={t} /><Cosechas t={t} /><Question t={t} /><BookTitle t={t} />
      <Cross t={t} a={T.orillasEnd - 0.02} b={T.como - 0.05} at={add(d0, [5.0, 1.6, 0])} />
      <Lbl t={t} a={T.lodo + 0.05} b={T.lodo + 1.5} at={add(C0, [0, 0.4, 1])} text="LODO" dx={-250} dy={20} />
      <Lbl t={t} a={T.plantas + 0.05} b={T.plantas + 1.1} at={add(C0, [0, 1.0, 1])} text="PLANTAS" dx={250} dy={10} col="#8bff6a" rot={3} />
      <Lbl t={t} a={T.aguanta - 0.05} b={T.aguantaEnd + 0.1} at={add(C0, [-2.4, 3.8, 1])} text="CERCA" dx={70} dy={-40} />
      <Lbl t={t} a={T.plantan + 0.2} b={T.raices - 0.05} at={add(d0, [D_TREES[2][0], D_TOP + 5.6, D_TREES[2][2]])} text="AHUEJOTE" dy={-40} />
      <Lbl t={t} a={T.mant + 0.15} b={T.abajo + 0.1} at={add(C0, [-3.9, 1.6, 1])} text="AGUA" dx={-20} dy={-90} col="#7fd0ff" />
      <Plate t={t} a={C3 + 0.03} b={T.arb + 0.1} text="¿TÚ QUÉ CREES?" top={330} col="#ffd400" edge="#3a2300" size={100} rot={-2} />
      <Plate t={t} a={T.tierra2End} b={T.tierra2End + 1.15} text="¡CON INGENIO!" top={430} col="#ffd400" edge="#3a2300" />
      <Plate t={t} a={T.maquina + 0.4} b={T.asi - 0.15} text="0 MÁQUINAS" top={440} col="#e8ffe8" edge="#0f6a34" size={118} rot={-3} plate="#1faa4a" />
      <Plate t={t} a={T.freeze + 0.1} b={T.sujetas - 0.1} text="✖ NO FLOTAN" top={700} col="#ffffff" edge="#b01010" size={128} rot={-4} plate="#e0262b" />
    </>
  );
};

const hud: HudData = {
  pills: [], titles: [], alerts: [], rewinds: [], crosses: [], stamps: [],
  capOff: [-1, T.lagoEnd + 0.3],
  capBig: [T.todas, 380, 68, LOOP_A],
  reward: { a: T.end + 5, len: 0, top: "", big: () => "", sub: "" },
  Extra: Extras,
};

export const EP: Episode = {
  SHOTS, DYN, WORKER, COSTUME: { skin: "#000", top: "#000", bottom: "#000", hat: "none", hatC: "#000", boot: "#000" }, HUD: hud, World, SFX, EXPOSURE,
  ENV: { bg: "#cfe8ff", fog: "#e4f2ff", fogNear: 220, fogFar: 760, hemiSky: "#fff6e4", hemiGround: "#d6c49a", hemiI: 1.25, sun: "#fff0d0", sunI: 2.6 },
};
export { T, C1, C2, C3, C4, C5, C6, C7, LAST_T };
