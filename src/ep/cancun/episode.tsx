// E30 — Cancún (ecos-del-tiempo, Shorts). Câmera, painel e luz do episódio. Abre na praia vazia: o caseiro puxa um coco verde
// debaixo da palmeira inclinada (versão de brinquedo do plano realista 1); fecho que EMENDA no quadro zero (mesma câmera FZC,
// mesmo gesto um quadro antes, o topo volta ao gancho). Câmera com MOTIVO (mv): parada desde o corte e UM movimento de ≈0,5 s
// que chega na palavra. Tempo = palavras (find/endOf), nunca segundo literal.
import React from "react";
import { CamState, K, Key, Shot, keyed } from "../../toy/cam";
import { CUTS, WINS, words } from "../../toy/cues";
import type { Episode } from "../../toy/episode";
import { FONT, HudData, pop, stroke, win } from "../../toy/hud";
import { V3, clamp, ease, lerp, outBack, prog } from "../../toy/kit";
import type { WorkerState } from "../../toy/story";
import { COSTUMES } from "../../toy/worker";
import { C1, C2, C3, C4, C5, C6, C7, SFX, T, T_OFF_CLIMA } from "./cues";
import { BLOCKS, BOAT_AT, CARD_AT, GAP, BAR_Z, ISL, MK_POS, PORT, STRIP, TEAM_M, TER, TOURIST_U, VAULT, VIL_DOOR, World, add, sceneAt, teamAt, HOTELS, BUILDW } from "./world";
import { EXPOSURE } from "./exposure";

const DYN = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; // câmera travada: sem câmera na mão
const shot = (name: string, t0: number, keys: Key[]): Shot => ({ name, t0, keys, fn: (t) => keyed(keys, t) });
/** câmera com MOTIVO: segura A desde o corte e faz UM movimento de `dur` s que CHEGA na palavra `tm` (push-in de p em direção ao alvo). tm = null: travado. */
const mv = (keys: Key[], tm?: number | null, p = 0.1, dur = 0.5): Key[] => {
  const a: Key = { ...keys[0], roll: 0 }; if (tm === undefined || tm === null) return [a];
  const b: Key = { ...a, pos: [0, 1, 2].map((j) => a.look[j] + (a.pos[j] - a.look[j]) * (1 - p)) as V3 }, t1 = Math.max(a.t + 0.05, tm);
  return [a, { ...a, t: Math.max(a.t + 0.001, t1 - dur) }, { ...b, t: t1 }];
};
const k = (isl: string, t: number, pos: V3, look: V3, fov = 44) => K(t, add(ISL[isl], pos), add(ISL[isl], look), fov, 0);

/** a câmera do quadro zero e do último plano: UMA constante (composição do plano realista 1: horizonte a 50%, terço de cima só céu) */
const FZC: CamState = { pos: [-0.03, 1.81, 6.4], look: [-0.03, 1.81, 0], fov: 44, roll: 0 };
const SHOTS: Shot[] = [
  { name: "quadro zero: o caseiro puxa o coco debaixo da palmeira inclinada; o último plano usa FZC exato", t0: 0, keys: [], fn: () => FZC },
  shot("«Bueno, la computadora…»: a sala, armários com fitas girando, o cartão sai da leitora", T.bueno, mv([k("K", T.bueno, [0.6, 3.4, 8.5], [0.2, 2.1, -2.0], 46)], T.compu2, 0.12)),
  shot("«…solo hizo las cuentas» (corte da régua): close baixo do cartão perfurado", C1, mv([k("K", C1, [2.4, 2.1, 1.6], [0.0, 1.35, -0.4], 40)], T.cuentas, 0.1)),
  shot("«Los datos los juntó un equipo de un banco»: praia 1, o equipe anda com prancheta e trena", T.datos, mv([k("P", T.datos, [6.5, 3.4, 10.0], [-0.4, 1.3, 0.0], 46)], null)),
  shot("«dos años revisando playas»: praia 2, pedras e falésia, a trena na areia", T.dos, mv([k("P", T.dos, [11.0, 3.2, 2.5], [-0.5, 1.2, 0.0], 44)], null)),
  shot("«una por una. ¿Para qué?»: praia 3, bandeirinhas uma por uma; o guia dá de ombros", T.unaPor, mv([k("P", T.unaPor, [2.6, 3.0, -8.0], [0.0, 1.3, 1.6], 46)], T.para, 0.12)),
  shot("«…el país necesitaba dólares» (corte da régua): o cofre abre vazio, teia de aranha", C2, mv([k("V", C2, [0.2, 2.6, 7.5], [-2.2, 1.4, 0.0], 44)], T.dolares1, 0.1)),
  shot("«Y los turistas traen dólares»: o turista desce do avião, as notas voam para o cofre", T.yLos, mv([k("V", T.yLos, [-7.0, 4.2, 6.5], [2.5, 1.6, -3.5], 46)], null)),
  shot("«…pero no a cualquier playa»: praia feia, o turista dá meia-volta ✖", T.pero, mv([k("U", T.pero, [0.0, 2.6, 8.5], [-0.8, 1.6, 0.0], 44)], T.cualquier, 0.08)),
  shot("«¿Qué tiene que tener esa playa?»: o mapa na mesa, o equipe olha; ¿TÚ QUÉ CREES?", T.que, mv([k("M", T.que, [6.5, 6.0, 15.5], [0.0, 1.3, 2.0], 46)], null)),
  shot("«Primero, buen clima» (corte da régua): de cima, termômetro, gota e furacão; praias apagam", C3, mv([k("M", C3, [-1.6, 12.5, 4.0], [-1.6, 1.25, -0.2], 44)], null)),
  shot("«Segundo, cerca de los turistas…»: o mapa inteiro, aviões saem do norte", T.segundo, mv([k("M", T.segundo, [1.0, 13.5, 13.0], [0.6, 1.2, -1.4], 46)], null)),
  shot("«…y Canadá» (corte da régua): rente ao mapa, os aviões descem sobre a costa", C4, mv([k("M", C4, [6.5, 3.4, 8.5], [0.5, 1.8, -3.5], 46)], null)),
  shot("«Y tercero, la más rara»: o vilarejo, gente parada na porta; push-in em «rara»", T.tercero, mv([k("A", T.tercero, [8.0, 3.5, 11.0], [-1.5, 1.4, -2.0], 46)], T.rara, 0.14)),
  shot("«Porque cerca de la mitad…»: a nota do turista se parte ao meio", T.porque2, mv([k("R", T.porque2, [0.8, 3.0, 8.0], [0.0, 2.6, 0.0], 42)], T.mitad, 0.08)),
  shot("«…termina en sueldos» (corte da régua): as metades voam para o garçom e o pedreiro", C5, mv([k("R", C5, [0.0, 3.8, 14.0], [0.0, 1.6, 0.0], 44)], null)),
  shot("«Otras islas cercanas…»: ilhas redondas, fila de barquinhos da terra firme", T.otras, mv([k("I", T.otras, [7.0, 30.0, -4.0], [7.0, 0.0, -22.0], 50)], null)),
  shot("«Esta estaba casi pegada al continente»: a ilha em 7 vista de cima, quase encostada", T.esta, mv([k("I", T.esta, [4.0, 52.0, 8.0], [4.0, 0.0, -2.0], 46)], T.pegada, 0.12)),
  shot("«bastaba un puente»: rente à água na fresta, a ponte desce e encaixa ¡CLAC!", T.bastaba, mv([k("I", T.bastaba, [3.8, 4.0, -5.5], [0.4, 0.4, -10.0], 44)], null)),
  shot("«Hicieron el puente, el camino»: do alto, o camino se desenrola pela ilha", T.hicieron, mv([k("I", T.hicieron, [-6.0, 18.0, -22.0], [6.0, 0.0, -6.0], 46)], T.camino, 0.08)),
  shot("«…una pista para aviones, los hoteles» (corte da régua): o avião pousa; hotéis brotam na ilha (foto f-1 por cima)", C6, mv([k("I", C6, [-14.0, 9.0, 8.0], [2.0, 0.0, 4.0], 46)], null)),
  shot("«…y, del otro lado, una ciudad»: a terra firme, casas brotam em quadras; o obreiro de capacete", T.delOtro, mv([k("I", T.delOtro, [4.0, 6.0, -2.0], [-6.0, 0.0, -9.0], 46)], null)),
  shot("«Esa isla es Cancún» (corte da régua): a ilha com hotéis vista do mar; CANCÚN", C7, mv([k("I", C7, [24.0, 9.0, 8.0], [9.0, 0.5, -1.0], 46)], null)),
  shot("«Y esa ciudad hoy ronda el millón»: a cidade cresce (foto f-2 por cima)", T.yEsa, mv([k("I", T.yEsa, [-1.0, 9.0, -1.0], [-8.0, 0.0, -12.0], 46)], null)),
  shot("«Una isla casi vacía»: a ilha vazia de novo, do alto", T.una, mv([k("I", T.una, [16.0, 22.0, 26.0], [7.0, 0.0, -2.0], 46)], null)),
  { name: "«con espacio para todo… Por eso…»: câmera EXATA do quadro zero", t0: T.con, keys: [], fn: () => FZC },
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
  const kk = win(t, -1, T.bueno - 0.02, 0.12); if (kk <= 0) return null;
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
/** rótulo que acompanha um ponto do mundo (com clamp para caber inteiro no quadro) */
const Lbl: React.FC<{ t: number; a: number; b: number; at: V3; text: string; dx?: number; dy?: number; size?: number; col?: string; rot?: number }> = ({ t, a, b, at, text, dx = 0, dy = 0, size = 78, col = "#ffd400", rot = -3 }) => {
  const kk = win(t, a, b, 0.15); if (kk <= 0) return null;
  const [px, py] = proj(t, at), half = text.length * size * 0.31 + 24, x = Math.min(1080 - half, Math.max(half, px + dx)), y = Math.min(1250, Math.max(80, py + dy));
  return <div style={{ position: "absolute", left: x - 400, width: 800, top: y - size / 2, display: "flex", justifyContent: "center", opacity: kk, transform: `rotate(${rot}deg) scale(${pop(t, a, 0.3)})` }}><span style={{ fontFamily: FONT, fontSize: size, color: col, lineHeight: 1, whiteSpace: "nowrap", ...stroke(12, "#16283a") }}>{text}</span></div>;
};
/** rótulo FIXO na tela (não viaja com o objeto): x, y = centro em px de 1080×1920 */
const SLbl: React.FC<{ t: number; a: number; b: number; x: number; y: number; text: string; size?: number; col?: string; rot?: number }> = ({ t, a, b, x, y, text, size = 60, col = "#ffffff", rot = 0 }) => {
  const kk = win(t, a, b, 0.15); if (kk <= 0) return null;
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
/** carimbo grande */
const Plate: React.FC<{ t: number; a: number; b: number; text: string; top: number; col: string; edge: string; size?: number; rot?: number; plate?: string }> = ({ t, a, b, text, top, col, edge, size = 124, rot = 3, plate }) => {
  const kk = win(t, a, b, 0.15); if (kk <= 0) return null;
  const inner = <span style={{ fontFamily: FONT, fontSize: size, color: col, lineHeight: 1, whiteSpace: "nowrap", ...stroke(16, edge) }}>{text}</span>;
  return <div style={{ position: "absolute", left: 0, width: 1080, top, display: "flex", justifyContent: "center", opacity: kk, transform: `rotate(${rot}deg) scale(${pop(t, a, 0.3)})` }}>{plate ? <div style={{ padding: "6px 36px 14px", borderRadius: 36, background: plate, border: `10px solid ${edge}` }}>{inner}</div> : inner}</div>;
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
/** a pergunta do fim, no topo, de «Cancún» até antes de «Una isla casi vacía» (some antes do corte para o quadro zero) */
const Question: React.FC<{ t: number }> = ({ t }) => {
  const kk = win(t, T.cancun, T.una - 0.1, 0.25); if (kk <= 0) return null;
  const s = pop(t, T.cancun, 0.4), ln = (txt: string, col: string, sz: number) => <div style={{ display: "flex", justifyContent: "center" }}><span style={{ fontFamily: FONT, fontSize: sz, lineHeight: 1.05, color: col, whiteSpace: "nowrap", ...stroke(13, "#16283a") }}>{txt}</span></div>;
  return <div style={{ position: "absolute", left: 0, width: 1080, top: 140, opacity: kk, transform: `scale(${s})`, transformOrigin: "50% 0%" }}>{ln("¿HAS IDO?", "#ffd400", 104)}{ln("DI DE DÓNDE ERES.", "#ffffff", 92)}</div>;
};
const playasAt = (t: number) => Math.min(5, t < T.dos ? 1 : t < T.unaPor ? (t < T.playas ? 2 : 3) : 4 + Math.floor((t - T.unaPor) / 0.25)); // número pequeno genérico: as fontes não dão o total; some em «¿Para qué?»
/** HABITANTES: sem dígitos exatos (pontinhos até «millón», depois «≈ 1 MILLÓN»); nunca começa em 3 nem passa do real */
const habAt = (t: number) => (t >= T.millon ? "≈ 1 MILLÓN" : "·".repeat(1 + (Math.floor(t * 6) % 3)));

const Extras: React.FC<{ t: number }> = ({ t }) => {
  const tm = teamAt(t), tu = TOURIST_U(t), bw = BUILDW(t);
  return (
    <>
      <Hook t={t} />
      {/* 1. computadora e equipe */}
      <Lbl t={t} a={T.cuentas - 0.05} b={T.datos - 0.1} at={W("K", add(CARD_AT(t), [0, 0.2, 0]))} text="SOLO CUENTAS" size={84} dy={-260} />
      <Counter t={t} a={T.datos} b={T.para} label="PLAYAS" v={String(playasAt(t))} y={200} />
      <Counter t={t} a={T.datos + 0.15} b={T.para} label="AÑOS" v={t >= T.anos ? "2" : "1"} y={318} />
      <Lbl t={t} a={T.banco} b={T.dos - 0.1} at={W("P", add(tm.p[2], [0, 3.3, 0]))} text="UN BANCO" size={80} col="#ffffff" />
      <Bub t={t} a={T.para} b={T.porque + 0.25} at={W("P", add(tm.p[0], [0, 3.0, 0]))} text="¿?" size={70} dy={-20} />
      {/* 2. dólares */}
      <Lbl t={t} a={T.dolares1} b={T.yLos - 0.1} at={W("V", add(VAULT, [0, 2.6, 0]))} text="DÓLARES" size={96} col="#7dff7a" dy={-40} />
      <Lbl t={t} a={T.dolares2} b={T.pero - 0.1} at={W("V", add(VAULT, [0, 2.7, 0]))} text="DÓLARES" size={84} col="#7dff7a" dy={-40} />
      <Cross t={t} a={T.cualquier + 0.1} b={T.que - 0.1} at={W("U", add(tu.p, [0.2, 3.9, 0]))} size={200} />
      {/* 3. a pergunta */}
      <Plate t={t} a={T.que} b={T.primero - 0.05} text="¿TÚ QUÉ CREES?" top={330} col="#ffd400" edge="#3a2300" size={100} rot={-2} />
      {/* 4. clima */}
      <Plate t={t} a={T.clima} b={T.segundo - 0.1} text="1 · CLIMA" top={300} col="#ffffff" edge="#0f3a6a" size={104} rot={-3} plate="#2f80ed" />
      <SLbl t={t} a={T.calor} b={T.segundo - 0.1} x={470} y={620} text="CALOR" size={58} col="#ff8a6a" />
      <SLbl t={t} a={T.lluvia} b={T.segundo - 0.1} x={840} y={1090} text="LLUVIA" size={58} col="#8fd0ff" />
      <SLbl t={t} a={T.huracanes} b={T.segundo - 0.1} x={380} y={840} text="HURACANES" size={58} col="#ffffff" />
      {[[T_OFF_CLIMA[0], 1], [T_OFF_CLIMA[3], 2]].map(([a, m]) => <Cross key={m} t={t} a={a} b={Math.min(a + 0.9, T.segundo - 0.1)} at={W("M", MK_POS(m))} size={110} />)}
      {/* 5. perto dos turistas */}
      <Plate t={t} a={T.cerca1} b={C4 - 0.1} text="2 · CERCA" top={300} col="#ffffff" edge="#0f3a6a" size={104} rot={-3} plate="#2f80ed" />
      <Lbl t={t} a={T.estados} b={T.tercero - 0.1} at={W("M", [0.5, 1.6, -4.75])} text="ESTADOS UNIDOS" size={60} col="#ffffff" rot={0} />
      <Lbl t={t} a={T.canada} b={T.tercero - 0.1} at={W("M", [-1.0, 1.7, -6.15])} text="CANADÁ" size={60} col="#ffffff" rot={0} dy={-60} />
      {/* 6. trabalho e salários */}
      <Plate t={t} a={T.trabajo1} b={T.porque2 - 0.1} text="3 · TRABAJO" top={300} col="#ffffff" edge="#0f3a6a" size={104} rot={-3} plate="#2f80ed" />
      <Lbl t={t} a={T.mitad} b={C5 - 0.1} at={W("R", add(TER.tourist, [-0.5, 3.7, 0]))} text="CASI LA MITAD" size={80} col="#7dff7a" dy={-30} />
      <Lbl t={t} a={T.sueldos} b={T.otras - 0.1} at={W("R", add(TER.tourist, [0, 3.9, 0]))} text="SUELDOS" size={96} col="#ffd400" />
      {/* 7. ilhas, continente, ponte */}
      <Cross t={t} a={T.traerlo + 0.1} b={T.esta - 0.1} at={W("I", add(BOAT_AT(t, 0).p, [0, 1.2, 0]))} size={150} />
      <Lbl t={t} a={T.continente1} b={T.esta - 0.1} at={W("I", add(PORT, [-3, 1.5, 2]))} text="CONTINENTE" size={70} col="#ffffff" dy={120} />
      <SLbl t={t} a={T.continente2} b={T.bastaba - 0.1} x={180} y={1050} text="CONTINENTE" size={66} rot={-90} />
      <Lbl t={t} a={T.esta} b={T.bastaba - 0.1} at={W("I", [8.0, 1.5, BAR_Z])} text="ISLA" size={80} col="#ffd400" />
      <Plate t={t} a={T.puente1End - 0.1} b={T.hicieron - 0.1} text="¡CLAC!" top={330} col="#ffd400" edge="#3a2300" size={140} rot={-5} />
      {/* 8. a obra (sem rótulo na faixa da foto f-1, de «los hoteles» até ≈2,5 s depois) */}
      <Lbl t={t} a={T.puente2} b={T.camino - 0.05} at={W("I", [GAP / 2, 1.2, BAR_Z])} text="PUENTE" size={70} col="#ffffff" />
      <Lbl t={t} a={T.camino} b={C6 - 0.1} at={W("I", [7.0, 1.2, BAR_Z])} text="CAMINO" size={70} col="#ffffff" />
      <Lbl t={t} a={C6 + 0.05} b={T.losHoteles - 0.1} at={W("I", [STRIP.x, 1.5, (STRIP.z0 + STRIP.z1) / 2])} text="PISTA" size={76} col="#ffffff" />
      <Lbl t={t} a={T.ciudad1} b={C7 - 0.1} at={W("I", add(BLOCKS[5], [0, 2.4, 0]))} text="CIUDAD" size={80} col="#ffd400" />
      {/* 9. o nome e a cidade de hoje */}
      <Plate t={t} a={T.cancun} b={T.yEsa - 0.05} text="CANCÚN" top={470} col="#ffd400" edge="#3a2300" size={150} rot={-4} />
      <Question t={t} />
      <Counter t={t} a={T.ciudad2} b={T.una - 0.1} label="HABITANTES" v={habAt(t)} y={400} vw={330} />
      {void HOTELS}{void VIL_DOOR}{void TEAM_M}{void bw}
    </>
  );
};

const hud: HudData = {
  pills: [], titles: [], alerts: [], rewinds: [], crosses: [], stamps: [],
  capOff: [-1, T.bueno],
  capBig: [T.una, 190, 72, LOOP_A, true],
  reward: { a: T.end + 5, len: 0, top: "", big: () => "", sub: "" },
  Extra: Extras,
};
export const EP: Episode = {
  SHOTS, DYN, WORKER, COSTUME: COSTUMES.worker, HUD: hud, World, SFX, EXPOSURE,
  ENV: { bg: "#bfe6ff", fog: "#dff2ff", fogNear: 140, fogFar: 620, hemiSky: "#f4fbff", hemiGround: "#e8d8b8", hemiI: 1.15, sun: "#fff4dc", sunI: 2.0 },
};
void sceneAt; void lerp; void ease; void outBack; void prog; void C3; void WINS; void CUTS;
export { T, C1, C2, C3, C4, C5, C6, C7 };
