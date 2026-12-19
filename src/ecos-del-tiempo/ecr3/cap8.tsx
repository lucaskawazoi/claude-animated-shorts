import "./medidas";
// Capítulo 8 do ECR3 «Garbo» (495,35 → 558,00, «las dos medallas»). Uma câmera só, seis lugares:
// A · o mapa da Europa (abre sem corte no fim do capítulo 7, câmera em [0, 0]): 21 fichas alemãs lisas pousam na zona de
//     Calais, o «21» conta com elas, «ZONA DE CALAIS»; as fichas olham o exército de papel do outro lado do canal;
//     IMPACTO no «humo»: os soldados de papel se enrolam e viram fumaça, que enche a lente;
// B · Madri: a fumaça abre no alemão, que anuncia ao microfone; IMPACTO na «Cruz»: a Cruz de Ferro (objeto c0-cruz,
//     centro esmaltado, nunca «FOTO REAL») cai na mesa, «ALEMANIA · 1944», «POR «MÉRITOS EXTRAORDINARIOS»»; em «por
//     radio» a câmera entra na grade do microfone…
// C · … e sai pela grade do rádio em Londres: o Juan ouve impassível; o diário de um chefe inglês preso na parede de
//     anotações (transcrição), grifo em «para mantenerle la moral»; as bombas (clarão na janela, a luz pisca, poeira), o
//     Juan agachado com o rádio, e de «ALEMANIA» saem duas setas para ele: a bomba e a medalha; em segredo, a medalha
//     inglesa pousa nas mãos dele; a cortina de blecaute fecha a lente…
// D · … e abre no escritório de Madri, na composição da terceira pergunta do capítulo 0: o Juan no centro; IMPACTO no
//     «Dos»: uma medalha de cada lado, «ALEMANIA», «REINO UNIDO»; a câmera sobe ao mapa da parede (a história que Madri
//     conhece) e mergulha na foto presa nele →
// E · as fileiras dos 27 na casa de Londres: o Juan se esconde (cartão da foto real do disfarce), «?»; IMPACTO no
//     «venezolano»: o boneco com a fita «ACUÉRDATE» desliza para o lugar do Juan, «AL MANDO», e os outros viram de costas,
//     de frente para ele; «1945» e a foto de Ávila na parede →
// F · a sala de Ávila: o antigo chefe alemão recebe o Juan de braços abertos; «SEGÚN EL INFORME BRITÁNICO»; IMPACTO no
//     «creía» com a câmera no rosto dele; mergulho na copa do chapéu do Juan, que é a janela para o mapa do Atlântico.
// Nenhum símbolo nazista: as divisões alemãs são fichas lisas; Hitler não aparece. Textos de FATOS.md e do roteiro.
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { BGP, F, K, O, T, clamp, mergulho, outC } from "../kit";
import { PX, Wp, pt, face, Pg, H, useNow, lin, SIGN, Retrato, portalL, plate, figura, vida, nitido } from "../camadas";
import type { Fig, V2 } from "../camadas";
import type { Card } from "../evidencias";
import {
  DIR, r01, asp, io, proj, esc, desl, hud, Ttela, Htela, longe, FONTES, GIZ, MAQ, etiqueta, Letreiro, Pino, medalha,
  madrid, ALE, A2_D, A2_HW, A2_P, MED_D, J4_D, J4_HW, J4_P, QM_T, CAM_D2, londres, BON_FILAS, JP, JP_HW, JP_P, JU_D,
} from "./cap0";
import { MAPA_D, mapa } from "./mapa";
import { FitaAcuerdate, FITA } from "./cap4";

export const A8 = 495.35, B8 = 558.0;
export const HITS8 = { humo: 504.48, cruz: 509.07, dos: 530.36, venezolano: 541.48, creia: 557.06 };
// escala que o empurrão do impacto ainda deixa no instante ts (para compensar o z do plano seguinte)
const scImp = (ts: number, hit: number) => 1.03 + 0.12 * Math.exp(-(ts - hit) / 0.17);
const LBL = (k: number): React.CSSProperties => ({ color: "#f4ecd6", fontFamily: "Baloo", WebkitTextStroke: `${k}px #000`, paintOrder: "stroke fill" });
// camada HTML sobre um retângulo de MUNDO (x0..x1, y0..y1) na profundidade d; p(q) leva um ponto de mundo a px da camada
const caixa = (a: V2, b: V2, d: number, render: (w: number, h: number, p: (q: V2) => V2) => React.ReactNode, extra: Partial<Layer> = {}): Layer => {
  const ww = b[0] - a[0], hw = b[1] - a[1];
  return H((w, h) => render(w, h, (q) => [((q[0] - a[0]) / ww) * w, ((q[1] - a[1]) / hw) * h]), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, d, ww, hw, extra);
};

// ---------------------------------------------------------------------------------------------------------------------
// A · o mapa (A8 → T_AB)
// ---------------------------------------------------------------------------------------------------------------------
const T_AB = 505.3;
const DM = MAPA_D - 0.03;
const mc = (x: number, y: number): V2 => Wp(x, y, MAPA_D); // px da pintura cen-mapa-europa → mundo no plano do mapa
// as 21 fichas alemãs (px da pintura do mapa), pousando uma a uma em terra, no Pas-de-Calais
const FICHAS = Array.from({ length: 21 }, (_, i) => { const r = Math.floor(i / 7), c = i % 7; return { x: 951 + c * 19 + r * 4, y: 500 + r * 19, t: 497.35 + i * 0.083 }; });
const FB0: V2 = [930, 480], FB1: V2 = [1100, 560];
const Fichas: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), k = w / (FB1[0] - FB0[0]), L = 14 * k;
  return <div style={{ width: w, height: h, position: "relative" }}>{FICHAS.map((f, i) => {
    if (NOW < f.t) return null;
    const u = clamp((NOW - f.t) / 0.16), v = NOW - f.t - 0.16, b = v > 0 ? Math.exp(-v * 14) * Math.abs(Math.sin(v * 30)) * 0.35 : 0;
    const x = (f.x - FB0[0]) * k, y = (f.y - FB0[1]) * k - (1 - u * u) * 40 * k - b * L;
    return <div key={i} style={{ position: "absolute", left: x - L / 2, top: y - L / 2, width: L, height: L, borderRadius: L * 0.18, boxSizing: "border-box",
      background: "linear-gradient(160deg, #8d927f, #5d6251 55%, #44483b)", border: `${L * 0.07}px solid #2a2d25`,
      boxShadow: `${L * 0.16 * u}px ${L * 0.22 * u}px ${L * 0.12}px rgba(0,0,0,${(0.5 * u).toFixed(3)})` }} />;
  })}</div>;
};
const Contador: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), n = FICHAS.filter((f) => NOW >= f.t + 0.12).length; if (n === 0) return null;
  const pz = NOW > 499.19 ? 1 + 0.25 * Math.exp(-(NOW - 499.19) * 7) : 1 + 0.08 * Math.exp(-((NOW - 497.47) % 0.083) * 30);
  return <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ fontFamily: "Baloo", fontSize: h * 0.92, lineHeight: 1, color: "#ffd84a", WebkitTextStroke: `${h * 0.05}px #000`, paintOrder: "stroke fill", transform: `scale(${pz})` }}>{n}</div></div>;
};
// o contorno tracejado da zona de Calais em volta das fichas
const Zona: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const p = lin(useNow(), 501.78, 502.2);   // só depois do pouso (501,75)
  return <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w, height: h, overflow: "visible" }}>
    <rect x={w * 0.03} y={h * 0.05} width={w * 0.94} height={h * 0.9} rx={h * 0.25} fill="none" stroke="#b3261e" strokeWidth={h * 0.035} strokeDasharray={`${h * 0.09} ${h * 0.06}`} pathLength={1}
      style={{ clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }} /></svg>;
};
// o exército de papel no sudeste da Inglaterra (4 fileiras × 6), de frente para Calais
const SOLD = Array.from({ length: 24 }, (_, i) => { const r = Math.floor(i / 6), c = i % 6; return { x: 832 + c * 10 + (r % 2) * 5, y: 438 + r * 7, t: HITS8.humo + c * 0.025 + (3 - r) * 0.02, r, up: 495.75 + (3 - r) * 0.16 + c * 0.03 }; });
const EB0: V2 = [815, 400], EB1: V2 = [905, 476];
const Exercito: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), k = w / (EB1[0] - EB0[0]), sh = 24 * k, sw = sh * asp("pd-soldado");
  return <div style={{ width: w, height: h, position: "relative" }}>{SOLD.map((s, i) => {
    if (NOW < s.up) return null;
    const ab = outC(clamp((NOW - s.up) / 0.22)), u = clamp((NOW - s.t) / 0.24), x = (s.x - EB0[0]) * k, y = (s.y - EB0[1]) * k, sway = NOW > 503.67 && NOW < s.t ? 3 * Math.sin((NOW - 503.67) * 9 + i) * Math.exp(-(NOW - 503.67) * 1.5) : 0;
    const puff = clamp((NOW - s.t) / 0.5), pr = sh * (0.15 + 0.55 * puff);
    return <React.Fragment key={i}>
      {u < 1 ? <Img src={staticFile(DIR + "pd-soldado.png")} maxRetries={10} style={{ position: "absolute", left: x - sw / 2, top: y - sh, width: sw, height: sh, transformOrigin: "50% 100%",
        transform: `rotate(${sway + 25 * u}deg) scaleY(${(1 - io(u)) * ab}) scaleX(${1 - 0.4 * u})`, filter: s.r < 2 ? "brightness(.9)" : undefined }} /> : null}
      {NOW > s.t && puff < 1 ? <div style={{ position: "absolute", left: x - pr, top: y - sh * 0.4 - pr - puff * sh * 0.5, width: 2 * pr, height: 2 * pr, borderRadius: "50%", opacity: 0.95 * (1 - puff * puff),
        background: "radial-gradient(circle, rgba(236,230,220,.95) 0, rgba(208,200,190,.8) 45%, rgba(190,182,172,0) 70%)" }} /> : null}
    </React.Fragment>;
  })}</div>;
};
// as fichas «olham» o exército: três linhas tracejadas de Calais até ele
const Miradas: React.FC<{ w: number; h: number; p: (q: V2) => V2 }> = ({ w, h, p }) => {
  const NOW = useNow(), u = lin(NOW, 502.95, 503.5);
  const L: [V2, V2][] = [[[946, 506], [893, 446]], [[948, 524], [895, 452]], [[952, 542], [897, 459]]];
  return <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w, height: h, overflow: "visible" }}>{L.map(([a, b], i) => {
    const A = p(mc(a[0], a[1])), B = p(mc(b[0], b[1])), E: V2 = [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u];
    return <path key={i} d={`M ${A[0]} ${A[1]} L ${E[0]} ${E[1]}`} stroke="rgba(150,28,22,.9)" strokeWidth={w * 0.012} strokeDasharray={`${w * 0.03} ${w * 0.02}`} fill="none" />;
  })}</svg>;
};
// fumaça que enche a lente (sai = abre) — no fim do mapa e no começo de Madri
const Humo: React.FC<{ w: number; h: number; t0: number; t1: number; sai?: boolean }> = ({ w, h, t0, t1, sai }) => {
  const NOW = useNow(), u = clamp((NOW - t0) / (t1 - t0)), k = sai ? 1 - u : u; if (k <= 0.002) return null;
  return <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: 0, background: "rgb(204,198,188)", opacity: clamp((k - 0.4) / 0.55) }} />
    {Array.from({ length: 16 }, (_, i) => {
      const a = r01(i, 3) * Math.PI * 2, dd = (0.12 + 0.5 * r01(i, 4)) * (1 - 0.3 * k), r = h * (0.1 + 0.6 * k) * (0.7 + 0.6 * r01(i, 5));
      const x = w * 0.5 + Math.cos(a) * dd * w * 0.55, y = h * 0.52 + Math.sin(a) * dd * h * 0.6 - k * h * 0.1 * r01(i, 6);
      return <div key={i} style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: "50%", opacity: clamp(k * 2.2),
        background: "radial-gradient(circle, rgba(236,230,220,.96) 0, rgba(208,200,190,.85) 45%, rgba(190,182,172,0) 70%)" }} />;
    })}
  </div>;
};
const CAM_A: Key[] = [
  K(A8, [0, 0], 0, 0),
  K(497.25, mc(905, 478), 9.5, 0, "io"), K(498.95, mc(910, 480), 9.8, 0, "l"),     // o canal: o exército, Calais, «JULIO Y AGOSTO»
  K(499.45, mc(995, 512), 12.5, 0, "o"), K(501.25, mc(998, 513), 12.6, 0, "l"),    // as fichas e o «21»
  K(501.75, mc(985, 505), 11.6, 0, "io"), K(502.85, mc(983, 505), 11.6, 0, "l"),   // «ZONA DE CALAIS»
  K(503.6, mc(870, 446), 13.6, 0, "io"), K(504.42, mc(871, 447), 13.7, 0, "l"),    // o exército de papel
  K(504.8, mc(870, 447), 14.6, 0, "o"), K(T_AB, mc(870, 445), 15.0, 0, "l"),        // «humo»
];
const sMapa: Shot = { a: A8, b: T_AB, fade: 0, hits: [HITS8.humo], focus: MAPA_D,
  layers: [FONTES, ...mapa("mapa-europa"),
    caixa(mc(FB0[0], FB0[1]), mc(FB1[0], FB1[1]), DM, (w, h) => <Fichas w={w} h={h} />),
    H((w, h) => <Contador w={w} h={h} />, mc(1132, 497)[0], mc(1132, 497)[1], DM, 70 * 2 * PX, 54 * 2 * PX, { from: 497.4, to: 502.9 }),
    T("DIVISIONES ALEMANAS", mc(1012, 568)[0], mc(1012, 568)[1], DM, 15, 499.69, LBL(2.2), 0.45, 502.9),
    T("SEGÚN EL SERVICIO SECRETO BRITÁNICO", mc(1012, 584)[0], mc(1012, 584)[1], DM, 11.5, 500.25, LBL(1.8), 0, 502.9),
    H((w, h) => <Letreiro w={w} h={h} l1="JULIO Y AGOSTO" l2="1944" from={497.92} />, mc(700, 330)[0], mc(700, 330)[1], DM, 260 * 2 * PX, 60 * 2 * PX,
      { from: 497.92, to: 499.55, mv: (t) => ({ o: 1 - lin(t, 499.2, 499.5) }) }),   // sai enquanto a câmera vai às fichas (em 502,7 sobrava o «944» no canto)
    caixa(mc(934, 484), mc(1094, 556), DM - 0.01, (w, h) => <Zona w={w} h={h} />, { from: 501.78, to: 503.3 }),
    T("ZONA DE CALAIS", mc(1007, 474)[0], mc(1007, 474)[1], DM, 16, 501.8, LBL(2.2), 0.4, 503.3),
    caixa(mc(880, 425), mc(965, 552), DM - 0.02, (w, h, p) => <Miradas w={w} h={h} p={(q) => p(q)} />, { from: 502.95, to: 504.5 }),
    caixa(mc(EB0[0], EB0[1]), mc(EB1[0], EB1[1]), DM - 0.02, (w, h) => <Exercito w={w} h={h} />),
    hud(CAM_A, 17.5, (w, h) => <Humo w={w} h={h} t0={504.62} t1={T_AB} />, { from: 504.6 })],
  cam: CAM_A };

// ---------------------------------------------------------------------------------------------------------------------
// B · Madri (T_AB → T_BC): o alemão ao microfone; a Cruz de Ferro cai na mesa no «Cruz»; a câmera entra no microfone
// ---------------------------------------------------------------------------------------------------------------------
const T_B2 = 509.55, T_BC = 512.95;
const AR = "c8-aleman-radio", AR_D = 9.0, AR_HW = (575 * PX * AR_D) / F, AR_P: V2 = Wp(790, 805, AR_D); // espelhado: olha e aponta para a mesa
const AR_MIC: V2 = pt(AR, AR_P[0], 0.27, 0.27, AR_HW, AR_P[1], true), MIC_R = 0.062 * AR_HW * asp(AR);
const CRUZ_X = 470, CRUZ_K = 1.2, CRUZ_A = HITS8.cruz - 0.32; // pousa na palavra
const CRUZ_ARO: V2 = Wp(CRUZ_X, 529 - 0.94 * CRUZ_K * 128, MED_D);
const ws = (px: number, py: number, d: number) => Wp(px, py, d);
const CAM_B: Key[] = [
  K(T_AB, ws(660, 470, 9), 2.0, 0), K(506.25, ws(668, 468, 9), 2.2, 0, "l"),        // abre na fumaça: o alemão e a mesa
  K(507.05, ws(810, 400, 9), 3.6, 0, "io"), K(508.55, ws(815, 402, 9), 3.7, 0, "l"), // «Alemania premia a su mejor espía»
  K(HITS8.cruz, ws(620, 410, MED_D), 4.0, 0, "o"), K(T_B2, ws(622, 411, MED_D), 4.05, 0, "l"),
];
const Z_B2 = MED_D - (MED_D - 4.05) / scImp(T_B2, HITS8.cruz);
const CAM_B2: Key[] = [
  K(T_B2, ws(622, 411, MED_D), Z_B2, 0), K(512.35, ws(624, 412, MED_D), Z_B2 + 0.06, 0, "l"), // parado enquanto a citação se escreve
  K(512.88, AR_MIC, 6.6, 0, "io"), K(T_BC, AR_MIC, 6.75, 0, "l"),                               // «por radio»: o microfone
];
// a grade do microfone cresce até tapar a lente; do outro lado é a grade do rádio de Londres
const Malla: React.FC<{ w: number; h: number; c: (t: number) => V2; r: (t: number) => number; o: (t: number) => number }> = ({ w, h, c, r, o }) => {
  const NOW = useNow(), op = o(NOW); if (op <= 0.001) return null;
  const [x, y] = c(NOW), R = r(NOW), s = Math.max(4, R * 0.13);
  return <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: x + 140 - R, top: y + 110 - R, width: 2 * R, height: 2 * R, borderRadius: "50%", opacity: op, boxSizing: "border-box",
      border: `${R * 0.05}px solid #1b1814`, background: `radial-gradient(circle, #0f0d0a 0 30%, rgba(0,0,0,0) 36%) 0 0 / ${s}px ${s}px, radial-gradient(circle at 40% 35%, #5c5246, #3a332b 70%, #241f1a)` }} />
  </div>;
};
const mallaB = hud(CAM_B2, 7.6, (w, h) => <Malla w={w} h={h} c={(t) => proj(CAM_B2, t, AR_MIC, AR_D - 0.02)}
  r={(t) => { const r0 = MIC_R * esc(CAM_B2, t, AR_D); return r0 + (1250 - r0) * Math.pow(lin(t, 512.7, T_BC), 2.2); }} o={(t) => lin(t, 512.6, 512.72)} />, { from: 512.6 });
const alemanB: Layer = Pg(AR, AR_P[0], AR_P[1], AR_D, AR_HW, { flip: true, life: 0.7 });
const cruzB: Layer = medalha("c0-cruz", CRUZ_X, CRUZ_A, CRUZ_K);
const madridB = (cam: Key[], a: number, b: number) => madrid().flatMap((L) => longe(L, cam, a, b));
const sCruz1: Shot = { a: T_AB, b: T_B2, fade: 0, hits: [HITS8.cruz], atmos: { poeira: 22, seed: 7, raios: { x: 0.84, ang: 26, forca: 0.4 } },
  focus: (t) => kfocoB(t), layers: [FONTES, ...madridB(CAM_B, T_AB, T_B2), alemanB, cruzB, hud(CAM_B, 5.5, (w, h) => <Humo w={w} h={h} t0={T_AB} t1={505.95} sai />, { to: 506.0 })], cam: CAM_B };
function kfocoB(t: number) { return t < 508.6 ? AR_D : AR_D + (MED_D - AR_D) * lin(t, 508.6, 509.0); }
const sCruz2: Shot = { a: T_B2, b: T_BC, fade: 0, atmos: { poeira: 22, seed: 7, raios: { x: 0.84, ang: 26, forca: 0.4 } },
  focus: (t) => (t < 512.4 ? MED_D : AR_D),
  layers: [FONTES, ...madridB(CAM_B2, T_B2, T_BC), alemanB, cruzB,
    // o nome na etiqueta, o fio chega ao aro da cruz
    etiqueta("ALEMANIA · 1944", CAM_B2, 510.0, [proj(CAM_B2, 510.0, CRUZ_ARO, MED_D)[0] - 300, proj(CAM_B2, 510.0, CRUZ_ARO, MED_D)[1] - 70], MED_D - 0.06, 46, 509.6, [423, 70], { to: 512.5 }),
    // a citação do texto alemão («méritos extraordinarios»), em tira de telegrama, acima da etiqueta (embaixo, batia na cruz)
    Ttela("POR «MÉRITOS EXTRAORDINARIOS»", CAM_B2, 511.0, [proj(CAM_B2, 511.0, CRUZ_ARO, MED_D)[0] - 130, proj(CAM_B2, 511.0, CRUZ_ARO, MED_D)[1] - 180], MED_D - 0.08, 30, 510.61,
      { fontFamily: MAQ, fontWeight: 700, color: "#2a2018", background: "#f3ecd8", border: "2px solid #6b5a44", boxShadow: "0 4px 8px rgba(0,0,0,.45)", textAlign: "center" }, 1.5, 512.5),
    mallaB],
  cam: CAM_B2 };

// ---------------------------------------------------------------------------------------------------------------------
// C · Londres (T_BC → T_CD): o rádio, o Juan ouvindo; o diário na parede; as bombas; a medalha inglesa; a cortina
// ---------------------------------------------------------------------------------------------------------------------
const T_CD = 529.3;
const JC_D = 12.73, wc = (px: number, py: number): V2 => Wp(px, py, JC_D);
const JE = "c8-juan-escucha", JE_HW = (540 * PX * JC_D) / F, JE_P: V2 = wc(945, 780);            // espelhado: olha o rádio à esquerda
const JA = "c8-juan-agachado", JA_HW = (395 * PX * JC_D) / F, JA_P: V2 = wc(930, 780);
const JR = "c8-juan-recibe", JR_HW = (540 * PX * JC_D) / F, JR_P: V2 = wc(930, 780);
const RAD_D = 19.9, RAD_HW = (120 * PX * RAD_D) / F, RAD_C: V2 = Wp(735, 382, RAD_D);           // o rádio na ponta da mesa
const RAD_SP: V2 = [RAD_C[0] + 0.075 * RAD_HW * asp("radio"), RAD_C[1] + 0.125 * RAD_HW], RAD_R = 0.125 * RAD_HW * asp("radio");
const TWO_C: V2 = wc(850, 420);
// o diário na parede de anotações (fatia p1), onde o capítulo 0 pôs o organograma
const DI_D = 33.2, DI_W = 760, DI_H = 520, DI_C: V2 = Wp(612, 185, DI_D), DI_WW = (380 * PX * DI_D) / F, DI_HH = (DI_WW * DI_H) / DI_W;
const Z_DI = DI_D - (DI_WW * F) / 1000;                                                          // a página com 1000 px de largura
const DI_T: V2 = [DI_C[0], DI_C[1] + (90 * (DI_D - Z_DI)) / F];                                  // e o centro dela em y 450 da tela
const diP = (u: number, v: number): V2 => [DI_C[0] + (u / DI_W - 0.5) * DI_WW, DI_C[1] + (v / DI_H - 0.5) * DI_HH];
const LINEAS = ["Los alemanes conceden a GARBO", "la Cruz de Hierro de segunda clase,", "por su importante trabajo", "y para mantenerle la moral…"];
const T_LIN = [515.72, 516.38, 517.02, 517.62];
const Diario: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), s = w / DI_W, sub = lin(NOW, 519.2, 519.95);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: DI_W, height: DI_H, transform: `scale(${s})`, transformOrigin: "0 0", overflow: "hidden",
        background: "linear-gradient(175deg, #f4ecd6, #e8ddc1)", boxShadow: "inset 0 0 50px rgba(120,90,40,.25)" }}>
        {Array.from({ length: 9 }, (_, i) => <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 168 + i * 46, height: 1.5, background: "rgba(80,110,160,.35)" }} />)}
        <div style={{ position: "absolute", left: 64, top: 0, bottom: 0, width: 2, background: "rgba(180,60,50,.45)" }} />
        <div style={{ position: "absolute", left: 120, top: 22, width: 560, height: 86, border: "2.5px solid #8a1f14", background: "#fbf7ea", boxSizing: "border-box",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: MAQ, color: "#2a2018", transform: "rotate(-0.8deg)" }}>
          <div style={{ fontWeight: 700, fontSize: 24, letterSpacing: 1, color: "#8a1f14", lineHeight: "30px" }}>TRANSCRIPCIÓN (traducida)</div>
          <div style={{ fontSize: 19, lineHeight: "24px" }}>diario de un jefe del espionaje inglés · 1944</div>
        </div>
        {LINEAS.map((l, i) => <div key={i} style={{ position: "absolute", left: 88, top: 128 + i * 46 + 6, fontFamily: "Caveat", fontWeight: 700, fontSize: 40, lineHeight: "40px",
          color: "#1f2a44", whiteSpace: "nowrap", paddingRight: 16, clipPath: `inset(-20% ${(1 - lin(NOW, T_LIN[i], T_LIN[i] + 0.58)) * 100}% -20% 0)` }}>{l}</div>)}
        {sub > 0 ? <svg viewBox={`0 0 ${DI_W} ${DI_H}`} style={{ position: "absolute", left: 0, top: 0, width: DI_W, height: DI_H }}>
          <path d="M 118 314 Q 300 309 490 316" fill="none" stroke="rgba(190,30,26,.9)" strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${sub} 1`} />
        </svg> : null /* com 0 a ponta redonda deixava um ponto vermelho antes do grifo */}
      </div>
      <div style={{ position: "absolute", left: w * 0.5 - w * 0.016, top: h * 0.012, width: w * 0.032, height: w * 0.032, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #ff7a6a, #a51410)", boxShadow: "1px 2px 2px rgba(0,0,0,.4)" }} />
    </div>
  );
};
const CRAD_T = 529.0; // a cortina começa a fechar
const CAM_C: Key[] = [
  K(T_BC, RAD_SP, 17.2, 0), K(513.5, TWO_C, 3.0, 0, "o"), K(514.4, [TWO_C[0] + 6, TWO_C[1] + 2], 3.1, 0, "l"),   // sai do rádio: o Juan ouve
  K(515.3, DI_T, Z_DI, 0, "io"), K(518.65, [DI_T[0] + 4, DI_T[1] + 2], Z_DI + 0.05, 0, "l"),                  // o diário (parado enquanto se escreve)
  K(519.12, [diP(305, 0)[0], diP(0, 300)[1]], 17.3, 0, "io"), K(521.15, [diP(306, 0)[0], diP(0, 300)[1] + 2], 17.35, 0, "l"), // o grifo
  K(522.25, wc(880, 560), 3.4, 0, "io"), K(525.95, wc(882, 561), 3.45, 0, "l"),                               // as bombas; as duas setas
  K(526.55, wc(925, 470), 4.6, 0, "io"), K(CRAD_T, wc(928, 470), 4.75, 0, "l"), K(T_CD, wc(930, 470), 4.8, 0, "l"),
];
// clarão da bomba atrás da cortina, a luz da sala que pisca e a poeira que cai do teto
const PULSOS = [[523.95, 0.75], [525.66, 1], [525.9, 0.45]] as const;
const flash = (t: number) => Math.max(0, ...PULSOS.map(([a, k]) => (t < a ? 0 : k * Math.exp(-(t - a) * 5) * clamp((t - a) / 0.04))));
const Clarao: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const o = flash(useNow()); if (o < 0.01) return null;
  return <div style={{ width: w, height: h, opacity: o, mixBlendMode: "screen", background: "radial-gradient(ellipse at 52% 55%, rgba(255,214,140,.95), rgba(255,160,70,.55) 40%, rgba(255,140,60,0) 72%)" }} />;
};
const Pisca: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(); let o = 0;
  for (const a of [523.97, 525.68]) if (NOW > a && NOW < a + 0.45) o = Math.max(o, 0.42 * Math.abs(Math.sin((NOW - a) * 38)) * (1 - (NOW - a) / 0.45));
  return o < 0.01 ? null : <div style={{ width: w, height: h, background: "#000", opacity: o }} />;
};
const Polvo: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  return <div style={{ width: w, height: h, position: "relative" }}>{Array.from({ length: 34 }, (_, i) => {
    const a = (i % 2 ? 525.7 : 524.0) + 0.25 * r01(i, 2), u = NOW - a; if (u < 0 || u > 1.6) return null;
    const x = w * (0.15 + 0.7 * r01(i, 3)) + Math.sin(u * 4 + i) * 12, y = h * 0.06 + u * u * h * 0.5 + u * h * 0.08, s = 3 + 6 * r01(i, 4);
    return <div key={i} style={{ position: "absolute", left: x, top: y, width: s, height: s, borderRadius: "50%", background: "rgba(214,200,176,.85)", opacity: 1 - u / 1.6 }} />;
  })}</div>;
};
// de «ALEMANIA» saem duas setas para o mesmo homem: uma leva a bomba, a outra a medalha (desenhadas na tela; câmera parada)
const IRO_TC = 525.0;
const iroHead = () => proj(CAM_C, IRO_TC, face(JA, JA_P[0], JA_HW, JA_P[1]), JC_D);
function pop2(t: number, a: number) { if (t < a) return 0.001; const u = clamp((t - a) / 0.25); return u < 0.6 ? 0.2 + 0.95 * outC(u / 0.6) : 1.15 - 0.15 * outC((u - 0.6) / 0.4); }
const Ironia2: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), [hx, hy] = iroHead(), tag: V2 = [1500, 190], end: V2 = [hx + 60, hy - 30], p = lin(NOW, 524.55, 525.2), ic = pop2(NOW, 524.85), ox = 140, oy = 110;
  const ctl = (k: number): V2 => { const mx = (tag[0] + end[0]) / 2, my = (tag[1] + end[1]) / 2, nx = -(end[1] - tag[1]), ny = end[0] - tag[0], L = Math.hypot(nx, ny); return [mx + (nx / L) * k, my + (ny / L) * k]; };
  const q = (c: V2, u: number): V2 => [(1 - u) * (1 - u) * tag[0] + 2 * (1 - u) * u * c[0] + u * u * end[0], (1 - u) * (1 - u) * tag[1] + 2 * (1 - u) * u * c[1] + u * u * end[1]];
  const ang = (c: V2, u: number) => { const a = q(c, Math.max(0, u - 0.02)), b = q(c, Math.min(1, u + 0.02)); return (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI; };
  const A = ctl(170), B = ctl(-170), n = 40;
  const pts = (c: V2) => Array.from({ length: n + 1 }, (_, i) => q(c, (i / n) * p)).map(([x, y]) => `${(x + ox).toFixed(1)},${(y + oy).toFixed(1)}`).join(" ");
  const tw = 300, th = 66;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {p > 0 ? <svg style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "visible" }}>
        {[A, B].map((c, i) => <polyline key={i} points={pts(c)} fill="none" stroke="#c8261d" strokeWidth={7} strokeDasharray="24 14" strokeLinecap="round" />)}
      </svg> : null}
      {p >= 1 ? [A, B].map((c, i) => <div key={i} style={{ position: "absolute", left: end[0] + ox, top: end[1] + oy, width: 0, height: 0, transform: `rotate(${ang(c, 1)}deg)` }}>
        <div style={{ position: "absolute", left: -26, top: -16, width: 0, height: 0, borderLeft: "32px solid #c8261d", borderTop: "16px solid transparent", borderBottom: "16px solid transparent" }} /></div>) : null}
      {ic > 0.01 ? <>
        <div style={{ position: "absolute", left: q(A, 0.5)[0] + ox - 64, top: q(A, 0.5)[1] + oy - 26, width: 128, height: 52, transform: `rotate(${ang(A, 0.5)}deg) scale(${ic})` }}>
          <svg viewBox="0 0 128 52" style={{ width: 128, height: 52 }}><ellipse cx={76} cy={26} rx={46} ry={16} fill="#3b3e42" stroke="#121417" strokeWidth={3} />
            <path d="M 34 26 L 6 6 L 18 26 L 6 46 Z" fill="#2b2d31" stroke="#121417" strokeWidth={2.5} /><ellipse cx={90} cy={19} rx={15} ry={4.5} fill="rgba(255,255,255,.28)" /></svg></div>
        <Img src={staticFile(DIR + "c0-cruz.png")} maxRetries={10} style={{ position: "absolute", left: q(B, 0.5)[0] + ox - 44, top: q(B, 0.5)[1] + oy - 57, width: 88, height: 114, transform: `scale(${ic})` }} />
      </> : null}
      <div style={{ position: "absolute", left: tag[0] + ox - tw / 2, top: tag[1] + oy - th / 2, width: tw, height: th, transform: `scale(${pop2(NOW, 524.5)})`, background: "linear-gradient(170deg, #fbf5e2, #ecdfbf)",
        border: "4px solid #3a2617", borderRadius: 10, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Baloo", fontSize: 40, color: "#2a1a0e", letterSpacing: 2, boxShadow: "0 4px 8px rgba(0,0,0,.4)" }}>ALEMANIA</div>
    </div>
  );
};
const ironiaL = hud(CAM_C, 6.2, (w, h) => <Ironia2 w={w} h={h} />, { from: 524.45, to: 525.98 });
// a medalha inglesa desce até as mãos do Juan
const MB_HW = (85 * PX * JC_D) / F, MB_MAO: V2 = pt(JR, JR_P[0], 0.72, 0.425, JR_HW, JR_P[1]), MB_C: V2 = [MB_MAO[0], MB_MAO[1] - 0.5 * MB_HW], MB_A = 527.5, MB_B = 528.02;  // a cruz pousa na palma (antes cobria a boca)
const medalhaC: Layer = O("c0-medalla-britanica", MB_C[0], MB_C[1], JC_D - 0.06, MB_HW, { from: MB_A, sharp: true, mv: (t) => {
  const u = clamp((t - MB_A) / (MB_B - MB_A)), v = t - MB_B, b = v > 0 ? Math.exp(-v * 10) * Math.abs(Math.sin(v * 22)) * 25 : 0;
  return { ...desl(JC_D - 0.06, 0, -900 * (1 - outC(u)) - b), rot: 8 * (1 - u) }; } });
// a cortina de blecaute que cruza a lente (fecha aqui, abre em Madri)
const Cortina: React.FC<{ w: number; h: number; x: (t: number) => number }> = ({ w, h, x }) => {
  const L = x(useNow()); if (L > 1940 || L < -2420) return null;
  return <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: L + 140, top: 0, width: 2400, height: h, boxShadow: "-30px 0 40px rgba(0,0,0,.6)",
      background: "repeating-linear-gradient(90deg, #17161b 0, #2a2930 46px, #121116 96px)" }} />
  </div>;
};
const cortinaC = hud(CAM_C, 6.4, (w, h) => <Cortina w={w} h={h} x={(t) => 2000 - 2200 * Math.pow(lin(t, CRAD_T - 0.05, T_CD), 1.5)} />, { from: CRAD_T - 0.06 });
const mallaC = hud(CAM_C, 18.6, (w, h) => <Malla w={w} h={h} c={(t) => proj(CAM_C, t, RAD_SP, RAD_D - 0.02)}
  r={(t) => { const r0 = RAD_R * esc(CAM_C, t, RAD_D); return r0 + (1250 - r0) * (1 - io(lin(t, T_BC, 513.3))); }} o={(t) => 1 - lin(t, 513.3, 513.48)} />, { to: 513.5 });
const londresC = (cam: Key[], a: number, b: number, extra: Layer[]) => [...londres(), ...extra].flatMap((L) => longe(L, cam, a, b));
const T_SWAP = 520.4; // troca de pose enquanto a câmera está no diário
const sLondres: Shot = { a: T_BC, b: T_CD, fade: 0, atmos: { poeira: 16, seed: 9 },
  focus: (t) => kfocoC(t),
  layers: [FONTES, ...londresC(CAM_C, T_BC, T_CD, [
      O("radio", RAD_C[0], RAD_C[1], RAD_D, RAD_HW, { to: T_SWAP, sharp: false }),
      Pg(JE, JE_P[0], JE_P[1], JC_D, JE_HW, { flip: true, life: 0.5, to: T_SWAP }),
      Pg(JA, JA_P[0], JA_P[1], JC_D, JA_HW, { life: 0, from: T_SWAP, to: 526.01, mv: (t) => ({ rot: 1.2 * Math.sin(t * 24) * Math.exp(-Math.max(0, t - 523.97) * 3) * (t > 523.97 ? 1 : 0) }) }),
      Pg(JR, JR_P[0], JR_P[1], JC_D, JR_HW, { life: 0.4, from: 526.01 }),
      medalhaC]),
    H((w, h) => <Diario w={w} h={h} />, DI_C[0], DI_C[1], DI_D, DI_WW, DI_HH),
    H((w, h) => <Clarao w={w} h={h} />, Wp(1030, 230, 39.8)[0], Wp(1030, 230, 39.8)[1], 39.8, 520 * PX * 3.98, 480 * PX * 3.98, { from: 523.9, to: 526.6 }),
    hud(CAM_C, 6.0, (w, h) => <Pisca w={w} h={h} />, { from: 523.95, to: 526.2 }),
    hud(CAM_C, 6.1, (w, h) => <Polvo w={w} h={h} />, { from: 523.98, to: 527.4 }),
    ironiaL,
    etiqueta("REINO UNIDO · 1944 · EN SECRETO", CAM_C, 528.3, [proj(CAM_C, 528.3, MB_C, JC_D)[0] + 420, proj(CAM_C, 528.3, MB_C, JC_D)[1] + 60], JC_D - 0.1, 40, 528.12,
      [-177, -60], { to: T_CD + 0.01 }),
    mallaC, cortinaC],
  cam: CAM_C };
function kfocoC(t: number) { return kfoco2(t, [[513.4, JC_D + 1], [514.4, JC_D + 1], [515.2, DI_D], [521.3, DI_D], [522.1, JC_D], [T_CD, JC_D]]); }
function kfoco2(t: number, k: [number, number][]) { if (t <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (t < k[i][0]) return k[i - 1][1] + (k[i][1] - k[i - 1][1]) * lin(t, k[i - 1][0], k[i][0]); return k[k.length - 1][1]; }

// ---------------------------------------------------------------------------------------------------------------------
// D · Madri, a composição da terceira pergunta (T_CD → T_DE): o Juan no centro, uma medalha de cada lado; a câmera sobe
// ao mapa da parede e mergulha na foto presa nele (a casa de Londres com as fileiras)
// ---------------------------------------------------------------------------------------------------------------------
const T_D2 = 530.9, T_DE = 535.85;
const CAM_D: Key[] = [
  K(T_CD, [QM_T[0] - 30, QM_T[1] - 40], 2.4, 0), K(530.02, [QM_T[0] - 28, QM_T[1] - 40], 2.45, 0, "l"),   // «Un hombre»
  K(HITS8.dos, QM_T, 1.9, 0, "o"), K(T_D2, QM_T, 1.9, 0, "l"),                                               // «Dos»: as duas medalhas
];
const Z_D2 = MED_D - (MED_D - 1.9) / scImp(T_D2, HITS8.dos);
// a foto presa no mapa da parede (fatia p1), sobre a Inglaterra: a casa de Londres com as fileiras e o Juan atrás
const FM_D = 33.7, FM_HP = 93 * PX, FM_C: V2 = Wp(500, 330, FM_D), FM_HH = (FM_HP * FM_D) / F;
const CAM_D2b: Key[] = [
  K(T_D2, QM_T, Z_D2, 0), K(531.45, QM_T, 1.9, 0, "io"), K(533.32, QM_T, 1.9, 0, "l"),                    // «Una de cada bando» (as etiquetas do capítulo 0)
  K(534.55, FM_C, 12.0, 0, "io"), K(534.95, [FM_C[0] + 2, FM_C[1] + 1], 12.2, 0, "l"),                       // «la historia que le cuentan a Madrid»
  ...mergulho(534.95, T_DE, [FM_C[0] + 2, FM_C[1] + 1], 12.2, FM_C, FM_D - 0.02, FM_HP).slice(1),
];
const FilasDentro: React.FC = () => <>{BON_FILAS.map((b, i) => {
  const [px, py] = plate(b.x, b.y, b.d), ph = (b.hw * F) / b.d / PX, pw = ph * asp(b.src);
  return <Img key={i} src={staticFile(DIR + b.src + ".png")} maxRetries={10} style={{ position: "absolute", left: px - pw / 2, top: py - ph, width: pw, height: ph,
    transform: b.flip ? "scaleX(-1)" : undefined, filter: b.tom !== 1 ? `brightness(${b.tom})` : undefined }} />;
})}{(() => { const b = BON_FILAS[17], [px, py] = plate(b.x, b.y, b.d), ph = (b.hw * F) / b.d / PX, pw = ph * asp(b.src); // a fita do venezolano também na foto
  return <div style={{ position: "absolute", left: px - pw / 2, top: py - ph, width: pw, height: ph }}><FitaNo w={pw} h={ph} /></div>; })()}</>;
const JP_FIG: Fig = { src: JP, x: JP_P[0], yF: JP_P[1], d: JU_D, hw: JP_HW };
// só surge com o alfinete (533,6): antes, na composição da terceira pergunta, ficava colada atrás da cabeça do Juan
const fotoMapa: Layer = portalL((w, h) => <Retrato bg="cen-casa-londres" figs={[JP_FIG]} w={w} h={h} moldura="foto" dentro={<FilasDentro />} />, FM_C[0], FM_C[1], FM_D - 0.02, FM_HP,
  { from: 533.5, mv: (t) => ({ s: pop2(t, 533.5) }) });
const pinoMapa: Layer = H((w, h) => <Pino w={w} h={h} from={533.6} />, FM_C[0], FM_C[1] - FM_HH / 2 + 10, FM_D - 0.04, 70, 70, { from: 533.6 });
const juanD: Layer = Pg(JP, J4_P[0], J4_P[1], J4_D, J4_HW, { life: 0.8 });
const alemanD: Layer = Pg(ALE, Wp(900, 885, A2_D)[0] + 20, A2_P[1], A2_D, A2_HW, { life: 0.6 });
const medalhasD: Layer[] = [medalha("c0-cruz", 255, HITS8.dos - 0.32, 0.8), medalha("c0-medalla-britanica", 600, HITS8.dos - 0.32)];
// as mesmas etiquetas do capítulo 0 (mesma posição: a câmera está no mesmo enquadramento de 35,2 s)
const tagsD: Layer[] = [
  etiqueta("ALEMANIA", CAM_D2, 35.2, [proj(CAM_D2, 35.2, Wp(255, 400, MED_D), MED_D)[0], proj(CAM_D2, 35.2, Wp(255, 529, MED_D), MED_D)[1] - 330], MED_D - 0.05, 52, 531.63, [80, 166], { to: 533.7 }),
  etiqueta("REINO UNIDO", CAM_D2, 35.2, [proj(CAM_D2, 35.2, Wp(600, 400, MED_D), MED_D)[0], proj(CAM_D2, 35.2, Wp(600, 529, MED_D), MED_D)[1] - 360], MED_D - 0.05, 52, 532.19, [105, 148], { to: 533.7 }),
];
const cortinaD = hud(CAM_D, 5.6, (w, h) => <Cortina w={w} h={h} x={(t) => -200 - 2400 * (1 - Math.pow(1 - lin(t, T_CD, 529.72), 2))} />, { to: 529.75 });
const madridD = (cam: Key[], a: number, b: number, extra: Layer[]) => [...madrid(), ...extra].flatMap((L) => longe(L, cam, a, b));
const sMedallas1: Shot = { a: T_CD, b: T_D2, fade: 0, hits: [HITS8.dos], atmos: { poeira: 22, seed: 13, raios: { x: 0.84, ang: 26, forca: 0.4 } },
  focus: (t) => (t < 530.0 ? J4_D : MED_D),
  layers: [FONTES, ...madridD(CAM_D, T_CD, T_D2, [juanD, alemanD, ...medalhasD]), fotoMapa, cortinaD], cam: CAM_D };
const sMedallas2: Shot = { a: T_D2, b: T_DE, fade: 0, atmos: { poeira: 22, seed: 13, raios: { x: 0.84, ang: 26, forca: 0.4 } },
  focus: (t) => kfoco2(t, [[533.3, MED_D], [534.5, FM_D], [T_DE, FM_D]]),
  layers: [FONTES, ...madridD(CAM_D2b, T_D2, T_DE, [juanD, alemanD, ...medalhasD]), ...tagsD, fotoMapa, pinoMapa], cam: CAM_D2b };

// ---------------------------------------------------------------------------------------------------------------------
// E · as fileiras em Londres (T_DE → T_EF): o Juan se esconde, «?», o venezolano assume, os outros viram para ele
// ---------------------------------------------------------------------------------------------------------------------
const T_E2 = 541.95, T_EF = 548.5;
const VEN_I = 17;                                     // frente(1) = pd-venezolano
const VEN = BON_FILAS[VEN_I];
const VEN_FIM: V2 = [JP_P[0] - 10, JP_P[1]], VEN_S = 1.35, T_VOA: [number, number] = [541.85, 542.6];
const venPos = (t: number) => { const u = io(lin(t, T_VOA[0], T_VOA[1])); return { x: VEN.x + (VEN_FIM[0] - VEN.x) * u, y: VEN.y + (VEN_FIM[1] - VEN.y) * u - 260 * Math.sin(Math.PI * u), s: 1 + (VEN_S - 1) * u }; };
// a ordem da virada: da esquerda para a direita
const ORDEM = BON_FILAS.map((b, i) => ({ i, x: b.x })).filter((o) => o.i !== VEN_I).sort((a, b) => a.x - b.x).map((o) => o.i);
const giraDe = (i: number): [number, number] => { const k = ORDEM.indexOf(i), t0 = 543.35 + (k / (ORDEM.length - 1)) * 1.25; return [t0, t0 + 0.42]; };
const BonecoGira: React.FC<{ w: number; h: number; src: string; flip?: boolean; tom?: number; gira?: [number, number] }> = ({ w, h, src, flip, tom = 1, gira }) => {
  const NOW = useNow(); let fx = flip ? -1 : 1, costas = false;
  if (gira && NOW > gira[0]) { const u = clamp((NOW - gira[0]) / (gira[1] - gira[0])), c = Math.cos(Math.PI * io(u)); fx *= Math.max(0.04, Math.abs(c)) * (c >= 0 ? 1 : -1); costas = c < 0; }
  return <Img src={staticFile(DIR + src + ".png")} maxRetries={10} style={{ width: w, height: h, display: "block", transform: `scaleX(${fx.toFixed(3)})`,
    filter: costas ? `brightness(0) invert(${(0.86 * tom).toFixed(3)}) sepia(0.3)` : tom !== 1 ? `brightness(${tom})` : undefined }} />;
};
// a fita «ACUÉRDATE» do capítulo 4 (a mesma peça, no mesmo lugar do boneco); no «acuérdate» (541,2) ela pulsa: o pagamento
const FitaNo: React.FC<{ w: number; h: number; pulso?: number }> = ({ w, h, pulso }) => {
  const NOW = useNow(), b = pulso === undefined ? 0 : Math.sin(Math.PI * clamp((NOW - pulso) / 0.5));
  return <div style={{ position: "absolute", left: w * FITA.x, top: h * FITA.y, width: h * FITA.w, height: h * FITA.h, transform: `rotate(${FITA.rot}deg) scale(${(1 + 0.45 * b).toFixed(3)})`, transformOrigin: "0 50%" }}>
    <FitaAcuerdate w={h * FITA.w} h={h * FITA.h} from={0} /></div>;
};
const Venezolano: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <Img src={staticFile(DIR + "pd-venezolano.png")} maxRetries={10} style={{ width: w, height: h, display: "block" }} />
    <FitaNo w={w} h={h} pulso={541.2} />
  </div>
);
const venLayer = (d: number, from?: number, to?: number): Layer => H((w, h) => <Venezolano w={w} h={h} />, VEN.x, VEN.y - VEN.hw / 2, d, VEN.hw * asp(VEN.src), VEN.hw, {
  from, to, mv: (t) => { const p = venPos(t); return { ...desl(d, p.x - VEN.x, p.y - VEN.y - ((p.s - 1) * VEN.hw) / 2), s: p.s }; } });
const filasE: Layer[] = BON_FILAS.flatMap((b, i) => i === VEN_I ? [] : [H((w, h) => <BonecoGira w={w} h={h} src={b.src} flip={b.flip} tom={b.tom} gira={giraDe(i)} />, b.x, b.y - b.hw / 2, b.d, b.hw * asp(b.src), b.hw)]);
const T_ESC = 536.67;
const JS = "c1-juan-esconde", JS_HW = 0.66 * JP_HW;
const juanE: Layer[] = [
  figura(JP_FIG, T_DE, 0.9, { to: T_ESC }),
  Pg(JS, JP_P[0], JP_P[1], JU_D, JS_HW, { life: 0, from: T_ESC, to: 537.8, mv: (t) => ({ ...desl(JU_D, 1300 * Math.pow(lin(t, 536.78, 537.75), 1.6), -Math.abs(Math.sin((t - T_ESC) * 13)) * 22), rot: 3 * Math.sin((t - T_ESC) * 13) }) }),
];
const ROW_A: V2 = [110, 100];
const CAM_E: Key[] = [
  K(T_DE, [0, 0], 0, 0), K(536.85, ROW_A, 1.0, 0, "io"), K(538.75, [ROW_A[0] + 6, ROW_A[1] - 2], 1.05, 0, "l"),   // o Juan some
  K(539.35, [195, 60], 1.5, 0, "io"), K(541.1, [196, 61], 1.55, 0, "l"),                                          // «¿quién queda al mando?»
  K(HITS8.venezolano, [-230, 112], 1.9, 0, "o"), K(T_E2, [-228, 112], 1.92, 0, "l"),                              // «venezolano»
];
const Z_E2 = 12.6 - (12.6 - 1.92) / scImp(T_E2, HITS8.venezolano);
// a foto de Ávila presa na parede de anotações (fatia p1) e o «1945»
const FA_D = 33.2, FA_HP = 100 * PX, FA_C: V2 = Wp(745, 150, FA_D), FA_HH = (FA_HP * FA_D) / F, FA_ZV = 18.0;
const FA_T: V2 = [FA_C[0] - 150, FA_C[1]];
const CAM_E2: Key[] = [
  K(T_E2, [-228, 112], Z_E2, 0), K(542.75, [195, 52], 1.5, 0, "io"), K(545.0, [196, 53], 1.52, 0, "l"),           // «de Glasgow», «AL MANDO», viram
  K(545.8, [120, 72], 0.9, 0, "io"), K(546.95, [121, 72], 0.92, 0, "l"),                                          // todos de frente para ele
  K(547.62, FA_T, FA_ZV, 0, "io"), K(547.82, [FA_T[0] + 3, FA_T[1]], FA_ZV + 0.1, 0, "l"),                        // «Termina la guerra»: «1945»
  ...mergulho(547.82, T_EF, [FA_T[0] + 3, FA_T[1]], FA_ZV + 0.1, FA_C, FA_D - 0.02, FA_HP).slice(1),
];
// os dois da sala de Ávila (os mesmos do plano F, dentro da foto)
const FG_D = 11.85, wf = (px: number, py: number): V2 => Wp(px, py, FG_D);
const JF = "c8-juan-serio", JF_HW = (455 * PX * FG_D) / F, JF_P: V2 = wf(545, 795);
const AF = "c8-aleman-abraza", AF_HW = (495 * PX * FG_D) / F, AF_P: V2 = wf(835, 795);
const JF_FIG: Fig = { src: JF, x: JF_P[0], yF: JF_P[1], d: FG_D, hw: JF_HW };
const AF_FIG: Fig = { src: AF, x: AF_P[0], yF: AF_P[1], d: FG_D, hw: AF_HW };
const fotoAvila: Layer = portalL((w, h) => <Retrato bg="cen-salon-avila" figs={[JF_FIG, AF_FIG]} w={w} h={h} moldura="foto" />, FA_C[0], FA_C[1], FA_D - 0.02, FA_HP, { from: 546.95, mv: (t) => ({ s: pop2(t, 546.95) }) });   // surge quando a câmera sobe (em 545,5 ficava cortada no alto do quadro)
const VEN_TOPO = (t: number): V2 => { const p = venPos(t); return [p.x, p.y - VEN.hw * p.s]; };
const londresE = (cam: Key[], a: number, b: number, extra: Layer[]) => [...nitido(londres()), ...extra].flatMap((L) => longe(L, cam, a, b));
const extrasE = (cam: Key[]): Layer[] => [
  venLayer(VEN.d - 0.05, undefined, 542.2), venLayer(VEN.d + 0.06, 542.2),
];
const sFilas1: Shot = { a: T_DE, b: T_E2, fade: 0, hits: [HITS8.venezolano], atmos: { poeira: 14, seed: 21 }, focus: 12.6,
  layers: [FONTES, ...londresE(CAM_E, T_DE, T_E2, [...filasE, ...juanE, ...extrasE(CAM_E)]),
    // o lugar vazio dele: «?» a giz
    Ttela("?", CAM_E, 540.0, [proj(CAM_E, 540.0, [JP_P[0], JP_P[1] - 0.6 * JP_HW], JU_D)[0], proj(CAM_E, 540.0, [JP_P[0], JP_P[1] - 0.6 * JP_HW], JU_D)[1]], JU_D + 0.1, 190, 539.37, GIZ, 0.25, 541.75),   // no «¿Y quién queda…», com a câmera já pousada
    fotoAvila],
  cam: CAM_E };
const sFilas2: Shot = { a: T_E2, b: T_EF, fade: 0, atmos: { poeira: 14, seed: 21 }, focus: (t) => (t < 547.0 ? 12.6 : 12.6 + (FA_D - 12.6) * lin(t, 547.0, 547.6)),
  layers: [FONTES, ...londresE(CAM_E2, T_E2, T_EF, [...filasE, ...extrasE(CAM_E2)]),
    // «AL MANDO» preso nele (o fio chega ao alto da cabeça)
    etiqueta("AL MANDO", CAM_E2, 543.6, [proj(CAM_E2, 543.6, VEN_TOPO(543.6), VEN.d)[0] - 290, proj(CAM_E2, 543.6, VEN_TOPO(543.6), VEN.d)[1] - 40], VEN.d - 0.2, 54, 542.78, [372, 44], { to: 547.1 }),
    fotoAvila,
    H((w, h) => <Pino w={w} h={h} from={547.1} />, FA_C[0], FA_C[1] - FA_HH / 2 + 10, FA_D - 0.04, 70, 70, { from: 547.1 }),
    Ttela("1945", CAM_E2, 547.82, [proj(CAM_E2, 547.82, FA_C, FA_D)[0] - 400, proj(CAM_E2, 547.82, FA_C, FA_D)[1] - 20], FA_D - 0.05, 80, 547.62, SIGN, 0.18)],   // escreve no pouso, acaba antes do mergulho
  cam: CAM_E2 };

// ---------------------------------------------------------------------------------------------------------------------
// F · Ávila (T_EF → B8): o antigo chefe alemão recebe o Juan; «Todavía le creía» no rosto dele; mergulho no chapéu
// ---------------------------------------------------------------------------------------------------------------------
const T_F2 = 557.4;
export const DS_AVI = [40, 35.51, 20.56, 11.89, 6];
const avila = () => BGP("prof/cen-salon-avila", DS_AVI);
const AF_FACE: V2 = face(AF, AF_P[0], AF_HW, AF_P[1]);
const juanF: Layer = figura(JF_FIG, T_EF, 1.3, { mv: (t) => { const v = vida(T_EF, 1.3)(t), k = 1 - lin(t, 556.4, 557.0); return { rot: v.rot * k, s: 1 + (v.s - 1) * k }; } });
const alemanF: Layer = figura(AF_FIG, T_EF, 2.1, { mv: (t) => { const v = vida(T_EF, 2.1)(t); return { ...v, ...desl(FG_D, -50 * io(lin(t, 554.98, 555.6)), 0) }; } });
// a copa do chapéu é a janela para o mapa do Atlântico: uma elipse inscrita no retângulo do portal (a caixa da camada
// corta o que passa dela: com a elipse maior que a caixa, a janela virava um retângulo de cantos redondos). Na reta final
// do mergulho a elipse abre (k 1 → 1,25) até conter o quadro inteiro; em B8 o retângulo enche a tela com a pintura do
// mapa, igual à abertura do capítulo 9
const HAT_D = FG_D - 0.03, HAT: V2 = pt(JF, JF_P[0], 0.555, 0.465, JF_HW, JF_P[1]);
const HAT_EW = 0.26 * JF_HW * asp(JF), HAT_RH = HAT_EW / 1.5, HAT_HP = (HAT_RH * F) / HAT_D;
const MapaChapeu: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = lin(NOW, 557.28, 557.5); if (o <= 0) return null;
  const k = 1 + 0.25 * io(lin(NOW, 557.74, 557.93)), a = 0.75 * h * k, b = 0.5 * h * k, sc = w / 3300;
  return <div style={{ width: w, height: h, position: "relative", opacity: o, overflow: "hidden" /* aberta, a elipse passa da folha: corta na caixa */ }}>
    <div style={{ position: "absolute", left: w / 2 - a, top: h / 2 - b, width: 2 * a, height: 2 * b, borderRadius: "50%", overflow: "hidden", background: "radial-gradient(ellipse at 50% 45%, #3a2817, #1c1209)" }}>
      <Img src={staticFile(DIR + "mapa-atlantico.jpg")} maxRetries={10} style={{ position: "absolute", left: -507 * sc - (w / 2 - a), top: -2 * sc - (h / 2 - b), width: 3828 * sc, height: 2300 * sc }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", opacity: 1 - (k - 1) / 0.25, boxShadow: `inset 0 0 ${h * 0.05}px ${h * 0.02}px rgba(12,8,4,.9)` }} />
    </div>
  </div>;
};
const chapeu: Layer = portalL((w, h) => <MapaChapeu w={w} h={h} />, HAT[0], HAT[1], HAT_D, HAT_HP, { from: 557.25 });
const CAM_F: Key[] = [
  K(T_EF, [0, 0], 0, 0),
  K(549.7, wf(690, 545), 2.0, 0, "io"), K(551.0, wf(692, 546), 2.1, 0, "l"),        // «Pujol va a España»
  K(551.6, wf(820, 452), 3.8, 0, "io"), K(552.85, wf(822, 453), 3.9, 0, "l"),       // «su antiguo jefe alemán»
  K(553.45, wf(690, 505), 2.8, 0, "io"), K(554.95, wf(692, 505), 2.9, 0, "l"),       // «según el informe británico»
  K(555.7, wf(735, 445), 4.2, 0, "io"), K(556.45, wf(737, 446), 4.3, 0, "l"),        // «lo recibe conmovido»
  K(556.85, AF_FACE, 6.0, 0, "io"), K(HITS8.creia, AF_FACE, 6.35, 0, "o"), K(T_F2, AF_FACE, 6.4, 0, "l"), // «Todavía le creía»
];
const Z_F2 = FG_D - (FG_D - 6.4) / scImp(T_F2, HITS8.creia);
// primeiro centra no chapéu, depois mergulha em linha reta (mergulhando de lado, o retângulo só centrava no último
// quadro e a borda da copa aparecia em 557,97); o mergulho acaba em 557,96: o último quadro já é a abertura do cap. 9
const T_HAT = 557.66, Z_HAT = Z_F2 + 0.4;
const CAM_F2: Key[] = [K(T_F2, AF_FACE, Z_F2, 0), K(T_HAT, HAT, Z_HAT, 0, "io"), ...mergulho(T_HAT, 557.96, HAT, Z_HAT, HAT, HAT_D, HAT_HP).slice(1), K(B8, HAT, HAT_D * (1 - HAT_HP / 1400), 0, "l")];
const textosF = (): Layer[] => [
  Ttela("ÁVILA · 1945", CAM_F, 549.7, [600, 150], 35.3, 54, 549.72, SIGN, 0.45, 551.45),   // à direita da chaminé (em 470 a fatia da lareira comia o «Á»)
  etiqueta("JUAN PUJOL", CAM_F, 550.3, [380, 300], FG_D - 0.15, 46, 549.8, [proj(CAM_F, 550.3, pt(JF, JF_P[0], 0.25, 0.3, JF_HW, JF_P[1]), FG_D)[0] - (380 - 99 + 14), proj(CAM_F, 550.3, pt(JF, JF_P[0], 0.25, 0.3, JF_HW, JF_P[1]), FG_D)[1] - 300], { to: 551.4 }),
  etiqueta("SU ANTIGUO JEFE ALEMÁN", CAM_F, 552.2, [1460, 290], FG_D - 0.15, 44, 551.25, [proj(CAM_F, 552.2, pt(AF, AF_P[0], 0.68, 0.3, AF_HW, AF_P[1]), FG_D)[0] - (1460 - 182 + 13), proj(CAM_F, 552.2, pt(AF, AF_P[0], 0.68, 0.3, AF_HW, AF_P[1]), FG_D)[1] - 290], { to: 553.3 }),
  Ttela("SEGÚN EL INFORME BRITÁNICO", CAM_F, 554.2, [960, 135], FG_D - 0.2, 30, 553.5,
    { fontFamily: MAQ, fontWeight: 700, color: "#2a2018", background: "#f3ecd8", border: "2px solid #6b5a44", boxShadow: "0 4px 8px rgba(0,0,0,.45)" }, 0.5, 556.4),
];
const avilaF = (cam: Key[], a: number, b: number, m = 1.5) => avila().flatMap((L) => longe(L, cam, a, b, m));
const sAvila1: Shot = { a: T_EF, b: T_F2, fade: 0, hits: [HITS8.creia], atmos: { poeira: 14, seed: 23 },
  focus: FG_D, layers: [FONTES, ...avilaF(CAM_F, T_EF, T_F2), juanF, alemanF, ...textosF(), chapeu], cam: CAM_F };
const sAvila2: Shot = { a: T_F2, b: B8, fade: 0, atmos: { poeira: 14, seed: 23 }, focus: FG_D,
  layers: [FONTES, ...avilaF(CAM_F2, T_F2, B8, 0.4), juanF, alemanF, chapeu], cam: CAM_F2 };

export const SHOTS: Shot[] = [sMapa, sCruz1, sCruz2, sLondres, sMedallas1, sMedallas2, sFilas1, sFilas2, sAvila1, sAvila2];
// foto real do disfarce (KV 2/70; data disputada → «años cuarenta»), no canto de cima à direita: nada importante ali
export const CARDS: Card[] = [{ src: "pujol-disfraz-1944", a: 536.6, b: 539.7, w: 250, titulo: "FOTO REAL · años cuarenta", sub: "Juan Pujol, disfrazado", rot: -2 }];
void Htela; void T;
