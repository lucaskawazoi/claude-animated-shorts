// E24 — Nixtamal (ecos-del-tiempo, Shorts), roteiro final. Câmera, o painel e a luz deste episódio. Abre numa pessoa agindo (o camponês tonto,
// «MENTE 0%», a frase do gancho escrita na tela), 4–17 s sem lugar/ano/nome próprio, fecho que EMENDA no quadro zero (mesma câmera, mesma pose,
// o gesto um quadro antes) + pergunta na tela que entra em «Tu abuela» e sai no último quadro. Tempo = palavras (find/endOf), nunca segundo literal.
import React from "react";
import { CamState, K, Key, Shot, keyed } from "../../toy/cam";
import { WINS } from "../../toy/cues";
import type { Episode } from "../../toy/episode";
import { FONT, HudData, count, pop, stroke, win } from "../../toy/hud";
import { V3, ease, lerp, prog } from "../../toy/kit";
import type { WorkerState } from "../../toy/story";
import { C1, C2, C3, C4, C5, C6, C7, SFX, T } from "./cues";
import { CAM0, FIELD, FZ, FZ_CAM, FZ_END, LAST_T, DT, ST, World } from "./world";
import { EXPOSURE } from "./exposure";

// DYN[0] e DYN[10] = 0: nenhuma câmera na mão no quadro zero nem no último plano (a emenda precisa de câmera EXATA)
const DYN = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; // ponytail: câmera travada (crítica do Lucas 30/11); a dissect perde ponto de «Motion», é só registro
const dynAt = (t: number) => { let d = DYN[0]; WINS.forEach((w, i) => { if (t >= w) d = DYN[i]; }); return d; };
const steady = (c: CamState, t: number): CamState => {
  const dist = Math.hypot(c.pos[0] - c.look[0], c.pos[1] - c.look[1], c.pos[2] - c.look[2]);
  const d = dynAt(t) * Math.min(1, dist / 18);
  return { ...c, pos: [c.pos[0] - d * 0.7 * Math.sin(t * 0.9 + 9), c.pos[1] - d * 0.2 * Math.sin(t * 1.3 + 4), c.pos[2]], look: [c.look[0] - d * 0.3 * Math.sin(t * 1.1 + 3), c.look[1], c.look[2]] };
};
/** push-in centrado: a câmera anda p × a distância em direção ao alvo, sem rolagem */
const push = (k: Key, p: number): Key => ({ ...k, roll: 0, pos: [0, 1, 2].map((j) => k.look[j] + (k.pos[j] - k.look[j]) * (1 - p)) as V3 });
/** câmera com MOTIVO (Lucas, 30/11: «mais profissional e intencional»): segura A parada desde o corte e faz UM movimento decidido de
 *  `dur` s que CHEGA na palavra-motivo `tm` (push-in de p; p = 0 usa o B do plano), e segura até o corte. tm = null: plano travado;
 *  tm omitido: as chaves do plano ficam (movimento que segue um objeto), só sem rolagem. */
const mot = (keys: Key[], tm?: number | null, p = 0.16, dur = 0.5): Key[] => {
  if (tm === undefined) return keys.map((k) => ({ ...k, roll: 0 }));
  const a: Key = { ...keys[0], roll: 0 }; if (tm === null) return [a];
  const b = p > 0 ? push(a, p) : { ...keys[keys.length - 1], roll: 0 }, t1 = Math.max(a.t + 0.05, tm);
  return [a, { ...a, t: Math.max(a.t + 0.001, t1 - dur) }, { ...b, t: t1 }];
};
const shot = (name: string, t0: number, keys: Key[], tm?: number | null, p?: number, dur?: number): Shot => { const k = mot(keys, tm, p, dur); return { name, t0, keys: k, fn: (t) => steady(keyed(k, t), t) }; };
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const Kc = (st: V3, t: number, pos: V3, look: V3, fov = 46, roll = 0) => K(t, add(st, pos), add(st, look), fov, roll);

/** a câmera do quadro zero e do último plano: UMA constante, sem tremor */
const FZC: CamState = { pos: add(FIELD, FZ_CAM.pos), look: add(FIELD, FZ_CAM.look), fov: FZ_CAM.fov, roll: 0 };
const SHOTS: Shot[] = [
  { name: "quadro zero: colher na boca; a câmera fecha no rosto em ≈0,5 s (só na B); o último plano usa FZC exato", t0: 0, keys: [], fn: (t: number) => {
    if (FZ !== "B") return FZC;
    const u = ease(t, 0.1, 0.6), m = (a: V3, b: V3): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
    return { pos: m(FZC.pos, add(FIELD, FZ_END.pos)), look: m(FZC.look, add(FIELD, FZ_END.look)), fov: lerp(FZC.fov, FZ_END.fov, u), roll: 0 };
  } },
  shot("«y México lo come todos los días»: corte seco para a cozinheira comendo um taco", T.mexico, [K(T.mexico, [-4.6, 2.9, 4.8], [-0.4, 2.0, -1.1], 34, 0), K(T.grano - 0.05, [-4.1, 2.8, 4.3], [-0.4, 2.0, -1.1], 30, 0)], T.dias - 0.3),
  shot("«Es el mismo grano»: o mesmo grão amarelo em duas mãos", T.grano, [Kc(ST.A, T.grano, [0, 3.4, 13.4], [0, 2.1, 0], 46, 1), Kc(ST.A, T.pero - 0.05, [0, 3.2, 12.2], [0, 2.1, 0], 44, 0)], T.granoW, 0.14),
  shot("«Pero en Europa»: desliza para o lado europeu (mão de camponês com a espiga)", T.pero, [Kc(ST.A, T.pero, [-0.6, 3.0, 9.0], [-1.6, 2.2, 0], 44, -1.2), Kc(ST.A, C1 - 0.05, [-1.4, 2.9, 7.6], [-2.0, 2.2, 0], 42, 0)], T.europa1 + 0.1, 0),
  shot("«vivían de maíz… polenta mañana y noche» (corte da régua): a tigela, sol e lua", C1, [Kc(ST.P, C1, [0.8, 3.3, 9.6], [0, 2.8, 0], 52, -1), Kc(ST.P, T.enferm - 0.05, [0.4, 3.2, 8.6], [0, 2.8, 0], 50, 0)], null),
  shot("«y enfermaban… se les quemaba la piel, perdían la razón, y morían»: o camponês de perto, as barras caindo, ele cai", T.enferm,
    (() => { const a = Kc(FIELD, T.enferm, [1.8, 3.2, 6.4], [0.2, 2.4, 0.3], 42, 0), b = push(a, 0.18); return [a, { ...a, t: T.razon - 0.45 }, { ...b, t: T.razon }, { ...b, t: T.morian - 0.1 }, Kc(FIELD, T.morian + 0.55, [2.4, 4.2, 6.8], [0, 0.8, -0.8], 46, 0)]; })()),
  shot("«Solo en Italia, unos cien mil enfermos» (corte da régua): a plateia de doentes, o contador", C2, [Kc(ST.Q, C2, [0, 4.2, 13], [0, 2.0, -0.5], 48, 1.2), Kc(ST.Q, T.medicos - 0.05, [0, 3.8, 11.6], [0, 2.0, -0.5], 46, 0)], T.cien, 0.14),
  shot("«Los médicos culparon al maíz podrido»: dois médicos e a espiga podre", T.medicos, [Kc(ST.D, T.medicos, [-1.8, 3.6, 11.6], [0, 2.4, 0], 48, -1), Kc(ST.D, T.infec - 0.15, [-1.2, 3.4, 10.8], [0, 2.4, 0], 46, 0)], T.podrido, 0.16),
  shot("«Luego, a una infección»: o germe", T.infec - 0.1, [Kc(ST.D, T.infec - 0.1, [2.0, 4.4, 10.8], [0, 3.2, 0], 48, 1), Kc(ST.D, C3 - 0.05, [1.4, 4.2, 10.0], [0, 3.2, 0], 46, 0)], T.infEnd, 0.16, 0.4),
  shot("«nadie pudo probar la causa» (corte da régua): os médicos com «?»", C3, [Kc(ST.D, C3, [0, 3.0, 12.4], [0, 2.8, 0], 50, -1.2), Kc(ST.D, T.mientras - 0.05, [0, 3.2, 11.4], [0, 2.8, 0], 48, 0)], T.probar, 0.14),
  shot("«Mientras tanto, en México… casi nadie enfermaba»: a família à mesa, barras cheias", T.mientras, [Kc(ST.F, T.mientras, [0, 3.4, 11.0], [0, 2.0, 0], 46, 1), Kc(ST.F, T.casi2 - 0.05, [0.2, 3.2, 10.2], [0, 2.0, 0], 45, 0)], null),
  shot("«¿Por qué?»: de perto, a cozinheira e a avó", T.casi2, (() => { const a = Kc(ST.F, T.casi2, [-0.9, 2.9, 6.4], [-0.9, 2.0, -0.4], 40, 0), b = Kc(ST.F, T.porque, [-0.5, 3.4, 7.6], [-0.5, 3.0, -0.4], 42, 0); return [a, { ...a, t: T.porque - 0.5 }, b]; })()), // na pergunta a câmera recua e sobe e REVELA o «?» (o push-in o tirava do quadro — crítico da v5)
  shot("«Por un paso de la receta»: o cartão de receita (fundo verde)", T.paso, [Kc(ST.Z, T.paso, [0, 3.0, 10], [0, 2.0, 0], 46, 1), Kc(ST.Z, T.europa - 0.05, [0, 3.0, 9.4], [0, 2.0, 0], 45, 0)], T.receta, 0.12),
  shot("«que Europa nunca copió»: o passo do meio apagado ✖ (fundo azul)", T.europa, [Kc(ST.Z, T.europa, [0, 3.2, 10.4], [0, 2.0, 0], 48, -1.2), Kc(ST.Z, T.copio - 0.05, [0, 3.2, 9.8], [0, 2.0, 0], 46, 0)], T.nunca, 0.12),
  shot("«antes de moler el maíz» (corte da régua, depois de «copió»): fechado na mão, a pedra cai na panela, a água amarela", T.copio, [K(T.copio, CAM0.pos, CAM0.look, CAM0.fov, 0), K(T.noche2 - 0.05, [0, 3.6, 3.5], [0, 1.95, -0.3], 41, 0)]),
  shot("«toda la noche en agua con cal»: a panela de noite, a lua cruza, «CAL»", T.noche2, [Kc(ST.C, T.noche2, [3.0, 3.0, 8.4], [0, 3.2, 0], 60, 1.2), Kc(ST.C, T.parece - 0.05, [2.0, 3.4, 7.8], [0, 3.6, 0], 60, 0)], T.cal, 0.1),
  shot("«Parece poca cosa… una vitamina»: o grão e a pedra pequena", T.parece, [Kc(ST.J, T.parece, [0, 3.4, 12], [0, 2.0, 0.6], 46, -1), Kc(ST.J, C5 - 0.05, [0, 3.2, 11], [0, 2.0, 0.6], 46, 0)], T.vit, 0.16),
  shot("«encerrada… el cuerpo no puede sacarla» (corte da régua): o cadeado fecha, o corpo puxa ✖", C5, [Kc(ST.J, C5, [2.6, 4.6, 9.0], [-0.7, 2.4, 1.0], 50, 1.2), Kc(ST.J, T.lacal - 0.05, [2.0, 4.2, 8.6], [-0.7, 2.4, 1.0], 48, 0)], T.sacarla, 0.14),
  shot("«La cal la libera»: a cal toca, o cadeado abre, selo e carimbo", T.lacal, [Kc(ST.J, T.lacal, [-0.6, 3.6, 10.2], [0, 2.6, 1.0], 44, -1.2), Kc(ST.J, T.sincal - 0.05, [-0.2, 3.4, 9.2], [0, 2.6, 1.0], 42, 0)], T.libera, 0.12),
  shot("«Sin cal, la vitamina se queda encerrada»: a mó europeia, o cadeado continua fechado", T.sincal, [Kc(ST.K, T.sincal, [3.6, 6.0, 14], [3.0, 1.4, 0.8], 52, -1.5), Kc(ST.K, T.quien - 0.05, [3.6, 5.2, 13], [3.2, 1.6, 0.8], 50, 0)], T.encerr2, 0.14),
  shot("«Y quien vive casi solo de maíz, enferma»: o camponês doente", T.quien, [Kc(FIELD, T.quien, [1.6, 3.2, 6.6], [0.2, 2.3, 0.3], 42, 1.2), Kc(FIELD, T.mejor - 0.05, [1.4, 3.0, 6.0], [0.2, 2.3, 0.3], 40, 0)], T.enferma, 0.16),
  shot("«en México tampoco lo sabían»: a cozinheira dá de ombros, «?»", T.mejor, [K(T.mejor, [-3.6, 2.9, 5.2], [-0.4, 2.0, -0.9], 50, -1.2), K(C6 - 0.05, [-2.8, 2.8, 4.8], [-0.4, 2.0, -0.9], 48, 0)], T.sabian, 0.16),
  shot("«sin cal, la tortilla se rompe» (corte da régua): dobra e quebra ✖", C6, [Kc(ST.E, C6, [0, 4.4, 11.4], [0, 1.8, 0], 44, 1.2), Kc(ST.E, T.querian - 0.05, [0, 3.6, 10], [0, 1.9, 0], 42, 0)], T.rompe, 0.14),
  shot("«Querían una buena tortilla»: com cal, a tortilha dobra inteira", T.querian, [Kc(ST.E, T.querian, [-2.4, 3.6, 8.6], [0, 1.6, 0], 44, -1.2), Kc(ST.E, T.frijoles - 0.05, [-1.6, 3.4, 8.0], [0, 1.6, 0], 42, 0)], null),
  shot("«con frijoles al lado, se protegieron sin saberlo»: ela morde o taco, o selo aparece ao lado", T.frijoles, [K(T.frijoles, [-0.1, 3.6, 4.8], [-0.46, 2.4, -1.1], 42, 1), K(T.ciencia - 0.05, [-0.2, 3.5, 4.5], [-0.46, 2.4, -1.1], 40, 0)], T.saberlo, 0.14),
  shot("«La ciencia encontró esa vitamina en 1937» (corte da régua): o frasco no laboratório", T.ciencia, [Kc(ST.N, T.ciencia, [-1.4, 4.4, 8], [0, 3.2, -1], 42, 1.2), Kc(ST.N, T.tu - 0.05, [0.6, 4.2, 7], [0, 3.4, -1], 40, 0)], T.m1937, 0.16),
  shot("«Tu abuela llevaba toda la vida liberándola»: a avó mexe a panela", T.tu, [K(T.tu, [0.0, 3.3, 5.0], [-0.3, 1.9, -1.0], 44, 0), K(T.suya0 - 0.05, [-0.3, 3.2, 4.4], [-0.3, 1.9, -1.0], 42, 0)], T.liber, 0), // câmera à esquerda dela: de x 1,0 o vapor passava na frente do rosto (v4, 58 s)
  shot("«Y la suya. Y la suya. Más de tres mil años»: a fila de avós, a panela passa para trás no tempo", T.suya0, (() => { const st = (t: number, k: Key): Key => ({ ...k, t }), A = Kc(ST.R, 0, [-1.0, 2.3, 5.0], [-0.5, 1.6, -1.6], 50, 0), B = Kc(ST.R, 0, [-1.2, 2.6, 7.4], [0.3, 1.6, -3.0], 50, 0), C = Kc(ST.R, 0, [-1.4, 2.9, 10.0], [0.6, 1.6, -4.5], 50, 0), D = Kc(ST.R, 0, [-1.4, 3.1, 12.5], [0.8, 1.6, -5.5], 50, 0);
    return [st(T.suya0, A), st(T.suya1 - 0.5, A), st(T.suya1, B), st(T.mas - 0.5, B), st(T.mas, C), st(T.anos - 0.5, C), st(T.anos, D)]; })()),
  // fecho: o camponês com a tigela, na MESMA câmera do quadro zero; o último quadro é um quadro ANTES do gesto do quadro zero
  { name: "«Por eso…»: o camponês, câmera EXATA do quadro zero", t0: T.poreso, keys: [], fn: () => FZC },
].sort((a, b) => a.t0 - b.t0);

const HID: WorkerState = { p: [0, -50, 0], yaw: 0, pose: "idle", scale: 0 };
const WORKER: [number, WorkerState][] = [[0, HID]];

// ---------------------------------------------------------------- painéis extras
/** a frase do gancho em letras grandes, em cima, de 0 até o fim de «días» (a palavra dita acende) */
const Hook: React.FC<{ t: number }> = ({ t }) => {
  const k = win(t, -1, T.dias + 0.15, 0.15); if (k <= 0) return null;
  const hot = (a: number, b: number) => (t >= a - 0.05 && t < b + 0.1 ? "#ffd400" : "#ffffff");
  const line = (ws: [string, number, number][]) => <div style={{ display: "flex", justifyContent: "center", gap: 22 }}>{ws.map(([w, a, b], i) => <span key={i} style={{ fontFamily: FONT, fontSize: 98, lineHeight: 1.02, color: hot(a, b), ...stroke(13, "#2a1608") }}>{w}</span>)}</div>;
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 140, opacity: k }}>
      {line([["EL MAÍZ", T.maiz0, T.volvio], ["VOLVIÓ LOCA", T.volvio, T.europa0]])}
      {line([["A EUROPA.", T.europa0, T.europa0End]])}
      {line([["Y MÉXICO LO COME", T.mexico, T.dias]])}
      {line([["TODOS LOS DÍAS.", T.mexico, T.dias]])}
    </div>
  );
};
/** quadro zero E último plano: a barra «MENTE» começa CHEIA (colher na boca) e ESVAZIA até 0% no 1º segundo; o último plano é a barra cheia (a emenda) */
const FrameZero: React.FC<{ t: number }> = ({ t }) => {
  const k = Math.max(win(t, -1, T.mexico - 0.05, 0.2), win(t, T.poreso, T.end + 1.0, 0.2)); if (k <= 0) return null;
  const v = t >= T.poreso ? 1 : 1 - ease(t, 0.05, 1.05), col = v > 0.5 ? "#5cff7a" : v > 0.25 ? "#ffd400" : "#ff3b30";
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: FZ === "B" ? 1385 : 1190, display: "flex", justifyContent: "center", opacity: k }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "10px 30px 14px", borderRadius: 60, background: "#15202bf0", border: "6px solid #ffffff44", boxShadow: "0 10px 0 #00000066" }}>
        <span style={{ fontFamily: FONT, fontSize: 60, color: "#fff", lineHeight: 1, ...stroke(8, "#101820") }}>MENTE</span>
        <div style={{ width: 330, height: 54, borderRadius: 30, background: "#0a1118", border: "5px solid #ffffff55", overflow: "hidden" }}><div style={{ width: `${Math.max(0.0, v) * 100}%`, height: "100%", background: col }} /></div>
        <span style={{ fontFamily: FONT, fontSize: 70, color: col, lineHeight: 1, width: 150, textAlign: "left", ...stroke(10, "#101820") }}>{Math.round(v * 100)}%</span>
      </div>
    </div>
  );
};
/** os dois palpites errados: cada um leva o seu ✖ vermelho logo depois da palavra (o buzzer cai no mesmo instante) */
const Guesses: React.FC<{ t: number }> = ({ t }) => {
  const g = (a: number, b: number, x: number, txt: string, y: number) => {
    const k = win(t, a, b, 0.12); if (k <= 0) return null;
    const xs = t >= x ? pop(t, x, 0.25) : 0;
    return (
      <div style={{ position: "absolute", left: 0, width: 1080, top: y, display: "flex", justifyContent: "center", opacity: k, transform: `scale(${pop(t, a, 0.25)}) rotate(-2deg)` }}>
        <div style={{ position: "relative", padding: "6px 36px 12px", borderRadius: 50, background: "#fff8e8f2", border: "6px solid #14202b" }}>
          <span style={{ fontFamily: FONT, fontSize: 72, color: "#14202b" }}>{txt}</span>
          {xs > 0 ? <svg viewBox="0 0 100 100" width="170" height="170" style={{ position: "absolute", right: -125, top: -50, transform: `scale(${xs})` }}><path d="M18 18 L82 82 M82 18 L18 82" stroke="#14202b" strokeWidth="26" strokeLinecap="round" /><path d="M18 18 L82 82 M82 18 L18 82" stroke="#ff2d2d" strokeWidth="16" strokeLinecap="round" /></svg> : null}
        </div>
      </div>
    );
  };
  return <>{g(T.podrido - 0.15, T.infec - 0.15, T.podEnd + 0.05, "¿MAÍZ PODRIDO?", 330)}{g(T.infec - 0.15, C3 - 0.05, T.infEnd + 0.05, "¿INFECCIÓN?", 330)}</>;
};
/** as barras PIEL e MENTE: caem (os doentes), cheias (México) ou baixas (o doente de novo) */
const Bars: React.FC<{ t: number }> = ({ t }) => {
  const mode = t >= T.enferm + 0.3 && t < C2 ? "fall" : t >= T.mientras + 0.2 && t < T.porque + 0.1 ? "full" : t >= T.quien && t < T.mejor - 0.05 ? "low" : "";
  if (!mode) return null;
  const a = mode === "fall" ? T.enferm + 0.3 : mode === "full" ? T.mientras + 0.2 : T.quien, b = mode === "fall" ? C2 : mode === "full" ? T.porque + 0.1 : T.mejor - 0.05 /* sai no «?» da pergunta (antes ia até «Por un paso» e cruzava o «?») */, k = win(t, a, b, 0.2);
  const v = (when: number) => mode === "fall" ? 1 - 0.92 * ease(t, when + 0.05, when + 0.7) : mode === "full" ? 1 : 0.08;
  const bar = (label: string, val: number, y: number) => (
    <div style={{ position: "absolute", left: 120, top: y, width: 840, display: "flex", alignItems: "center", gap: 20 }}>
      <span style={{ fontFamily: FONT, fontSize: 56, color: "#fff", width: 220, ...stroke(8, "#101820") }}>{label}</span>
      <div style={{ width: 560, height: 54, borderRadius: 30, background: "#101820cc", border: "5px solid #ffffff55", overflow: "hidden" }}>
        <div style={{ width: `${Math.max(0.04, val) * 100}%`, height: "100%", background: val > 0.5 ? "#5cff7a" : val > 0.25 ? "#ffd400" : "#ff3b30" }} />
      </div>
    </div>
  );
  return <div style={{ position: "absolute", inset: 0, opacity: k, transform: mode === "full" && t >= T.casi2 ? `scale(${1 + 0.05 * Math.abs(Math.sin((t - T.casi2) * 7))})` : undefined, transformOrigin: "50% 15%" }}>{bar("PIEL", v(T.piel), 470)}{bar("MENTE", v(T.razon), 560)}</div>;
};
/** o contador dos cem mil («SOLO EN ITALIA» em cima; sobe depressa e FICA em 100.000) e o dos 3.000 anos */
const Counters: React.FC<{ t: number }> = ({ t }) => {
  const big = (txt: string, sub: string, k: number, y: number, col: string, top?: string) => (
    <div style={{ position: "absolute", left: 0, width: 1080, top: y, display: "flex", flexDirection: "column", alignItems: "center", opacity: k, transform: `scale(${0.85 + 0.15 * k})` }}>
      {top ? <span style={{ fontFamily: FONT, fontSize: 76, color: "#fff", lineHeight: 1, ...stroke(10, "#101820") }}>{top}</span> : null}
      <span style={{ fontFamily: FONT, fontSize: 176, color: col, lineHeight: 1, ...stroke(16, "#2a0606") }}>{txt}</span>
      <span style={{ fontFamily: FONT, fontSize: 78, color: "#fff", lineHeight: 1, ...stroke(10, "#101820") }}>{sub}</span>
    </div>
  );
  const k1 = win(t, T.solo, T.medicos - 0.05, 0.2), k2 = t < T.mas ? 0 : Math.min(1, (T.poreso - 0.05 - t) / 0.2);
  return <>{k1 > 0 ? big(t >= T.cien - 0.05 ? count(t, T.cien - 0.05, T.cien + 0.5, 0, 100000) : "", t >= T.cien - 0.05 ? "ENFERMOS" : "", k1, 260, "#ff5a40", "SOLO EN ITALIA") : null}{k2 > 0 ? big((() => { const u = prog(t, T.mas, T.mil + 0.1), v = Math.max(100, Math.round(3000 * (1 - (1 - u) * (1 - u)))); return v >= 1000 ? `${Math.floor(v / 1000)}.${String(v % 1000).padStart(3, "0")}` : String(v); })(), "AÑOS", k2, 440, "#ffd400") : null}</>;
};
/** o cartão de receita de jogo: [MAÍZ] → [AGUA + CAL, toda la noche] → [MOLER]; na linha da Europa o passo do meio apaga com ✖ e o milho vai direto à mó */
const Recipe: React.FC<{ t: number }> = ({ t }) => {
  const k = t >= T.copio ? 0 : Math.min(1, (t - (T.paso - 0.05)) / 0.15); if (k <= 0) return null;
  const eu = t >= T.europa, grey = eu ? ease(t, T.europa, T.europa + 0.25) : 0, xs = t >= T.europa + 0.2 ? pop(t, T.europa + 0.2, 0.25) : 0;
  const step = (a: number, txt: string, sub: string, y: number, dim: number, col: string) => {
    const s = pop(t, a, 0.28); if (s <= 0) return null;
    return (
      <div style={{ position: "absolute", left: 130, width: 820, top: y, height: 190, borderRadius: 40, background: dim > 0 ? "#6b6f75" : col, border: "8px solid #14202b", boxShadow: "0 10px 0 #00000066", transform: `scale(${s})`, opacity: 1 - 0.55 * dim, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontFamily: FONT, fontSize: 84, color: "#14202b", lineHeight: 1 }}>{txt}</span>
        {sub ? <span style={{ fontFamily: FONT, fontSize: 46, color: "#14202b", lineHeight: 1.1 }}>{sub}</span> : null}
      </div>
    );
  };
  const arrow = (y: number, o: number) => <svg style={{ position: "absolute", left: 480, top: y }} width="120" height="90" viewBox="0 0 120 90" opacity={o}><path d="M60 6 L60 56 M30 40 L60 76 L90 40" stroke="#14202b" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" fill="none" /><path d="M60 6 L60 56 M30 40 L60 76 L90 40" stroke="#ffd400" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: k }}>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 250, textAlign: "center", fontFamily: FONT, fontSize: 70, color: eu ? "#ff8a7a" : "#ffe066", ...stroke(10, "#101820") }}>{eu ? "RECETA DE EUROPA" : "RECETA DE MÉXICO"}</div>
      {step(T.paso, "MAÍZ", "", 380, 0, "#f2c230")}
      {arrow(580, 1 - grey)}
      {step(T.receta, "AGUA + CAL", "toda la noche", 680, grey, "#9fd8f4")}
      {arrow(880, 1 - grey)}
      {step(T.receta + 0.4, "MOLER", "", 980, 0, "#d9dee2")}
      {grey > 0 ? <svg style={{ position: "absolute", left: 0, top: 380 }} width="1080" height="800" viewBox="0 0 1080 800" opacity={grey}><path d="M950 95 C1040 95 1040 695 950 695" stroke="#14202b" strokeWidth="20" fill="none" strokeLinecap="round" /><path d="M950 95 C1040 95 1040 695 950 695" stroke="#ffd400" strokeWidth="10" fill="none" strokeLinecap="round" /></svg> : null}
      {xs > 0 ? <svg viewBox="0 0 100 100" width="260" height="260" style={{ position: "absolute", left: 410, top: 640, transform: `scale(${xs})` }}><path d="M18 18 L82 82 M82 18 L18 82" stroke="#14202b" strokeWidth="26" strokeLinecap="round" /><path d="M18 18 L82 82 M82 18 L18 82" stroke="#ff2d2d" strokeWidth="16" strokeLinecap="round" /></svg> : null}
    </div>
  );
};
/** o carimbo amarelo «¡CON INGENIO!»: aparece UMA vez, só na tela, quando o cadeado abre */
const Ingenio: React.FC<{ t: number }> = ({ t }) => {
  const a = T.libera + 0.15, k = win(t, a, T.sincal - 0.1, 0.15); if (k <= 0) return null;
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 400, display: "flex", justifyContent: "center", opacity: k, transform: `rotate(3deg) scale(${pop(t, a, 0.3)})` }}><span style={{ fontFamily: FONT, fontSize: 132, color: "#ffd400", lineHeight: 1, ...stroke(16, "#3a2300") }}>¡CON INGENIO!</span></div>;
};
/** a pergunta na tela: no TOPO, no lugar e no tamanho da frase do gancho (na emenda o topo troca pergunta → gancho); entra em «Tu abuela…» e SOME NO ÚLTIMO QUADRO */
const Question: React.FC<{ t: number }> = ({ t }) => {
  const k = win(t, T.tu, T.end + 1.0, 0.25); if (k <= 0) return null;
  const s = pop(t, T.tu, 0.4), ln = (txt: string, col: string) => <div style={{ display: "flex", justifyContent: "center" }}><span style={{ fontFamily: FONT, fontSize: 98, lineHeight: 1.02, color: col, ...stroke(13, "#2a1608") }}>{txt}</span></div>;
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 140, opacity: k, transform: `scale(${s})`, transformOrigin: "50% 0%" }}>{ln("¿MAÍZ O HARINA?", "#ffd400")}{ln("DI DE DÓNDE ERES.", "#ffffff")}</div>;
};
/** o selo «VITAMINA B3»: claro e grande, entra quando o cadeado abre */
const VitSeal: React.FC<{ t: number }> = ({ t }) => {
  const a = T.libera + 0.2, k = win(t, a, T.sincal - 0.1, 0.15); if (k <= 0) return null;
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 150, display: "flex", justifyContent: "center", opacity: k, transform: `rotate(-3deg) scale(${pop(t, a, 0.32)})` }}><div style={{ padding: "8px 44px 16px", borderRadius: 40, background: "#f4fff0", border: "10px solid #1faa4a", boxShadow: "0 10px 0 #00000055" }}><span style={{ fontFamily: FONT, fontSize: 128, color: "#14703a", lineHeight: 1 }}>VITAMINA B3</span></div></div>;
};
/** o rótulo «B3» sobre o frasco do laboratório */
const B3: React.FC<{ t: number }> = ({ t }) => {
  const k = win(t, T.ciencia - 0.05, T.tu + 0.05, 0.05); if (k <= 0) return null;
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 790, display: "flex", justifyContent: "center", opacity: k, transform: `scale(${pop(t, T.ciencia, 0.3)}) rotate(-3deg)` }}><span style={{ fontFamily: FONT, fontSize: 190, color: "#1a3a5a", lineHeight: 1, ...stroke(10, "#ffffff") }}>B3</span></div>;
};
/** «CAL» exatamente na palavra «cal», grande, com ≥1,2 s de plateau */
const CalTitle: React.FC<{ t: number }> = ({ t }) => {
  const a = T.cal - 0.05, k = win(t, a, a + 1.5, 0.2); if (k <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 120, display: "flex", justifyContent: "center", opacity: k, transform: `rotate(-3.5deg) scale(${pop(t, a, 0.34)})` }}>
      <span style={{ fontFamily: FONT, fontSize: 300, color: "#ffd400", lineHeight: 1, ...stroke(20, "#3a2300") }}>CAL</span>
    </div>
  );
};
const Extras: React.FC<{ t: number }> = ({ t }) => <><Hook t={t} /><FrameZero t={t} /><Recipe t={t} /><Bars t={t} /><Guesses t={t} /><Counters t={t} /><CalTitle t={t} /><Ingenio t={t} /><VitSeal t={t} /><B3 t={t} /><Question t={t} /></>;

const hud: HudData = {
  pills: [
    { a: T.norte - 0.1, b: T.enferm - 0.05, label: "", value: () => "NORTE DE ITALIA", tone: "gold", y: 300 },
    { a: T.m1937, b: T.tu - 0.1, label: "VITAMINA B3 ·", value: () => "1937", tone: "green", y: 440 },
    { a: T.proteg + 0.2, b: T.ciencia - 0.05, label: "+", value: () => "VITAMINA B3", tone: "green", y: 330 },
  ],
  titles: [],
  alerts: [],
  rewinds: [],
  crosses: [[T.sacarla + 0.25, T.lacal - 0.1], [T.encerr2 + 0.1, T.quien + 0.05], [T.rompe + 0.05, T.querian - 0.02]],
  stamps: [],
  capOff: [-1, T.grano],
  capBig: [T.poreso, 430, 124],
  reward: { a: T.end + 5, len: 0, top: "", big: () => "", sub: "" },
  Extra: Extras,
};

export const EP: Episode = {
  SHOTS, DYN, WORKER, COSTUME: { skin: "#000", top: "#000", bottom: "#000", hat: "none", hatC: "#000", boot: "#000" }, HUD: hud, World, SFX, EXPOSURE,
  ENV: { bg: "#cfe8ff", fog: "#e4f2ff", fogNear: 260, fogFar: 800, hemiSky: "#fff6e4", hemiGround: "#d6c49a", hemiI: 1.25, sun: "#fff0d0", sunI: 2.6 },
};
export { T, C2, C4, C6 };
