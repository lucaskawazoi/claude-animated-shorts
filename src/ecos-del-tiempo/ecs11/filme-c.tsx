// ECS11, capítulo C (T_C → T_MONEDAS e T_GALLO → T_CAMAS): a venda (a assinatura do Santa Anna é o fio vermelho, que cai da mesa na
// nossa direção); o galo e a outra bandeira; o fio que vem do fundo da praça e passa entre os pés do casal; a casa, a siembra e a
// cobija que enche o quadro. Tudo em px da pintura (1024×1536).
import "./medidas";
import React from "react";
import { Img } from "remotion";
import type { Layer, Mv, Shot } from "./motor";
import type { Cartao } from "./cartoes";
import type { Rotulo } from "./rotulos";
import { brilho, dP, Hc, KV, L, largura, ptP, ver } from "./pecas";
import type { Cam, Pc } from "./pecas";
import { CEN, CH, D, DF, Faixa, fundo, img, sombra, troca } from "./comum";
import { Bandera } from "./banderas";
import { em, fim, q, T_C, T_CAMAS, T_GALLO, T_MONEDAS } from "./tempos";
import { lin, useNow } from "../vertical/camadas";
import type { Cena, V2 } from "../vertical/camadas";
import { clamp, F, outC } from "../vertical/kit";

const PAL = CEN("cen-palacio"), PLA = CEN("cen-plaza-alba"), CUA = CEN("cen-cuarto");
const K = 1.5625, W = 1024, H = 1536;           // px da camada por px da pintura; tamanho da pintura
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const kf = (...ks: V2[]) => (t: number) => {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) { const u = lin(t, ks[i - 1][0], ks[i][0]), e = u * u * (3 - 2 * u); return ks[i - 1][1] + (ks[i][1] - ks[i - 1][1]) * e; }
  return ks[ks.length - 1][1];
};
const mvp = (c: Cena, f: (t: number) => Mv) => (t: number): Mv => { const m = f(t); return { ...m, dx: dP(c, m.dx ?? 0), dy: dP(c, m.dy ?? 0) }; };
const Tela: React.FC<{ w: number; h: number; children: React.ReactNode }> = ({ w, h, children }) => <svg width={w} height={h} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, overflow: "visible" }}>{children}</svg>;
const tela = (c: Cena, d: number, n: React.ReactNode, extra: Partial<Layer> = {}): Layer => Hc(c, (w, h) => <Tela w={w} h={h}>{n}</Tela>, [W / 2, H / 2], d, W, H, extra);
// folha do tamanho da tela (1080×1920, em px de tela) para a câmera parada em v
const pantalla = (v: Cam, d: number, n: React.ReactNode, extra: Partial<Layer> = {}): Layer =>
  ({ html: <div style={{ width: 1080, height: 1920, position: "relative" }}>{n}</div>, w: 1080, h: 1920, x: (v[0] * F) / d, y: (v[1] * F) / d, d, sharp: true, mv: () => ({ s: (d - v[2]) / d }), ...extra });
// onde um ponto da pintura (na fatia D) cai na tela com a câmera ver(c, [cx, cy], D, m)
const enPant = ([cx, cy]: V2, m: number, [x, y]: V2): V2 => [540 + (x - cx) * K * m, 960 + (y - cy) * K * m];

// ---------- o fio com espessura ponto a ponto (perspectiva de verdade): x, y, espessura em px da pintura ----------
type P3 = [number, number, number];
const denso = (P: P3[], n = 9): P3[] => { const o: P3[] = [];
  for (let i = 0; i < P.length - 1; i++) { const [a, b, c, d] = [P[Math.max(0, i - 1)], P[i], P[i + 1], P[Math.min(P.length - 1, i + 2)]];
    for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; o.push([0, 1, 2].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u3)) as P3); } }
  o.push(P[P.length - 1]); return o; };
// só a parte já puxada (fração p do comprimento)
const corta = (P: P3[], p: number): P3[] => { if (p >= 1) return P; const s = [0]; for (let i = 1; i < P.length; i++) s.push(s[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const alvo = s[s.length - 1] * p, i = Math.max(1, s.findIndex((v) => v >= alvo)), u = (alvo - s[i - 1]) / (s[i] - s[i - 1] || 1); return [...P.slice(0, i), P[i - 1].map((v, j) => v + (P[i][j] - v) * u) as P3]; };
const fita = (P: P3[], k: number, ox = 0, oy = 0) => { const A: string[] = [], B: string[] = [], M = P.length - 1;
  for (let i = 0; i <= M; i++) { const [x0, y0] = P[Math.max(0, i - 1)], [x1, y1] = P[Math.min(M, i + 1)], l = Math.hypot(x1 - x0, y1 - y0) || 1, r = (P[i][2] * k) / 2, nx = (-(y1 - y0) / l) * r, ny = ((x1 - x0) / l) * r, x = P[i][0] + ox * P[i][2], y = P[i][1] + oy * P[i][2];
    A.push(`${(x + nx).toFixed(1)} ${(y + ny).toFixed(1)}`); B.unshift(`${(x - nx).toFixed(1)} ${(y - ny).toFixed(1)}`); }
  return "M " + [...A, ...B].join(" L ") + " Z"; };
// P vai do rabo à cabeça; a torção é contada da cabeça para trás, então corre junto quando o fio é puxado
const Cinta: React.FC<{ P: P3[]; som?: number; punta?: boolean; rabo?: boolean }> = ({ P, som = 0.62, punta, rabo }) => {
  if (P.length < 3) return null; const M = P.length - 1, tor: React.ReactNode[] = []; let s = 0;
  for (let i = M; i > 0; i--) { const [x1, y1, r] = P[i], [x0, y0] = P[i - 1]; s += Math.hypot(x1 - x0, y1 - y0) / Math.max(1, r); if (s < 0.95) continue; s = 0;
    const a = Math.atan2(y1 - y0, x1 - x0) + 0.75; tor.push(<line key={i} x1={x1 - Math.cos(a) * r * 0.32} y1={y1 - Math.sin(a) * r * 0.32} x2={x1 + Math.cos(a) * r * 0.32} y2={y1 + Math.sin(a) * r * 0.32} stroke="#ff8a7c" strokeWidth={Math.max(0.7, r * 0.15)} strokeLinecap="round" />); }
  const cabo = ([x, y, r]: P3, [x0, y0]: P3) => { const a = Math.atan2(y - y0, x - x0); return <g strokeLinecap="round" fill="none">{[-0.62, -0.3, 0, 0.3, 0.62].map((b, i) => { const l = r * (1 + 0.35 * (i % 2)), d = `M ${x} ${y} Q ${x + Math.cos(a + b * 0.5) * l * 0.6} ${y + Math.sin(a + b * 0.5) * l * 0.6} ${x + Math.cos(a + b) * l} ${y + Math.sin(a + b) * l}`; return <g key={i}><path d={d} stroke="#7d0d14" strokeWidth={r * 0.36} /><path d={d} stroke="#d3202a" strokeWidth={r * 0.2} /></g>; })}<circle cx={x} cy={y} r={r * 0.62} fill="#7d0d14" stroke="none" /><circle cx={x} cy={y} r={r * 0.43} fill="#d3202a" stroke="none" /></g>; };
  return <g>{som ? <><path d={fita(P, 1.9, 0.34, som)} fill="rgba(14,6,4,.22)" /><path d={fita(P, 1.35, 0.24, som * 0.8)} fill="rgba(14,6,4,.4)" /></> : null}
    {punta ? cabo(P[M], P[M - 2]) : null}{rabo ? cabo(P[0], P[2]) : null}
    <path d={fita(P, 1.25)} fill="#7d0d14" /><path d={fita(P, 0.86)} fill="#d3202a" /><path d={fita(P, 0.2, -0.13, -0.18)} fill="rgba(255,176,160,.5)" />{tor}</g>;
};
// baforadas (poeira, bafo)
const Humo: React.FC<{ x: number; y: number; t0: number; ang: number; abre: number; dist: number; r: number; dur: number; n?: number; cor?: string; o?: number }> = ({ x, y, t0, ang, abre, dist, r, dur, n = 14, cor = "186,172,160", o = 0.8 }) => {
  const t = useNow(); if (t < t0 || t > t0 + dur + 0.3) return null; const id = `hc${Math.round(x)}${Math.round(t0 * 30)}`;
  return <g><defs><radialGradient id={id}><stop offset="0" stopColor={`rgba(${cor},.95)`} /><stop offset=".55" stopColor={`rgba(${cor},.55)`} /><stop offset="1" stopColor={`rgba(${cor},0)`} /></radialGradient></defs>
    {Array.from({ length: n }, (_, i) => { const p = lin(t, t0 + r01(i, 1) * 0.14, t0 + dur * (0.7 + 0.5 * r01(i, 2))); if (p <= 0 || p >= 1) return null;
      const a = ((ang + (r01(i, 3) - 0.5) * abre) * Math.PI) / 180, e = outC(p) * dist * (0.25 + 0.85 * r01(i, 4));
      return <circle key={i} cx={x + Math.cos(a) * e} cy={y + Math.sin(a) * e - 22 * p * p} r={r * (0.4 + 0.9 * outC(p)) * (0.7 + 0.6 * r01(i, 5))} fill={`url(#${id})`} opacity={o * (1 - p) ** 0.8} />; })}</g>;
};

// a praça é uma folha só: fatiada, o mastro saía em dobro e o chão abria uma fenda quando a câmera sobe
const plaza: Layer[] = [...fundo(PLA).slice(0, 1), Hc(PLA, (w, h) => <Img src={img("cen-plaza-alba.jpg")} maxRetries={10} style={{ width: w, height: h, display: "block" }} />, [W / 2, H / 2], CH, W, H), Hc(PLA, brilho("255,214,170"), [818, 548], D + 0.055, 380, 260)];
// recorte com sobra de fundo dentro do contorno (cotovelo dele, punho dela): o furo é aberto por clip-path; troca de desenho por dentro
const FURO: Record<string, [number, number, V2[]]> = {
  "par-susto-1": [629, 930, [[119, 131], [124, 130], [125, 149], [134, 162], [150, 170], [152, 180], [167, 191], [181, 196], [173, 199], [152, 202], [136, 199], [119, 199], [105, 196], [97, 195], [103, 180], [103, 168], [105, 158], [111, 149], [108, 142]]],
  "dol-extiende-2": [1173, 918, [[378, 413], [385, 456], [427, 452], [463, 438], [485, 428], [477, 423], [458, 420], [447, 426], [437, 422], [413, 425], [390, 418]]],
};
const Pieza: React.FC<{ w: number; h: number; xs: [number, string][] }> = ({ w, h, xs }) => { const t = useNow(); let k = 0; xs.forEach(([a], i) => { if (t >= a) k = i; }); const pop = k > 0 && t < xs[k][0] + 0.15 ? 1 + 0.05 * (1 - (t - xs[k][0]) / 0.15) : 1;
  return <div style={{ width: w, height: h, position: "relative", transform: `scale(${pop})`, transformOrigin: "50% 100%" }}>{[...new Set(xs.map(([, n]) => n))].map((n) => { const f = FURO[n]; return <Img key={n} src={img(n)} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h, opacity: xs[k][1] === n ? 1 : 0, clipPath: f ? `path(evenodd, "M -40 -40 H ${w + 40} V ${h + 40} H -40 Z M ${f[2].map(([x, y]) => `${((x * w) / f[0]).toFixed(1)} ${((y * h) / f[1]).toFixed(1)}`).join(" L ")} Z")` : undefined }} />; })}</div>; };
const pieza = (c: Cena, p: Pc, xs: [number, string][], extra: Partial<Layer> = {}): Layer => Hc(c, (w, h) => <Pieza w={w} h={h} xs={xs} />, [p.px, p.py - p.ph / 2], p.d, largura(p), p.ph, extra);

// ---------- tempos ----------
const ANNA = em("Anna, el"), SE = em("se la vendió"), DIEZ = q(em("diez millones"));
const NOV = em("noviembre"), CANTO = fim("cantó el gallo") - 0.06, PLZ = em("y en la plaza"), BAN = q(em("bandera"));
const T3 = q(em("Se habían mudado") - 0.06), PARA = em("para no cambiar"), PAIS = em("y el país"), VOL = em("volvió a ir"), IR = fim("volvió a ir.");
const T4 = q(em("El plan era") - 0.1), PERO = em("Pero ¿cómo"), CASA = em("casa y la siembra"), SIE = em("siembra"), T5 = q(em("Esta vez se quedaron") - 0.1), QUE = em("se quedaron"), LA0 = fim("se quedaron.") - 0.12;

// ---------- C1 · Santa Anna assina, e a assinatura é a raia ----------
const SAN: Pc = { src: "santa-1", px: 512, py: 990, ph: 440, d: D - 0.01, base: true };
const NIB = ptP(SAN, 0.34, 0.956);
const FIRMA: P3[] = denso([[NIB[0], NIB[1], 4], [NIB[0] + 3, 984, 5], [404, 1006, 7], [377, 1052, 8.5], [388, 1120, 9.5], [430, 1164, 10], [474, 1130, 10], [462, 1082, 10], [426, 1104, 10], [452, 1168, 10.5], [508, 1150, 10.5], [520, 1096, 10.5], [488, 1106, 10.5], [512, 1166, 11], [560, 1180, 12], [582, 1222, 13],
  [566, 1290, 14], [520, 1338, 17], [410, 1366, 21], [372, 1410, 30], [470, 1470, 44], [600, 1540, 62], [640, 1640, 80]]);
const puxo = kf([SE - 0.02, 0], [SE + 0.34, 0.42], [em("vendió"), 0.42], [em("vendió") + 0.42, 1]);
const Firma: React.FC = () => { const t = useNow(), p = puxo(t); if (p <= 0.004) return null; const k = t > DIEZ ? Math.exp(-(t - DIEZ) / 0.25) : 0;
  return <Cinta P={corta(FIRMA, p).map(([x, y, e], i) => [x + (y > 1230 ? 2.5 * Math.sin(t * 6 + i * 0.12) : 0), y + 7 * k * Math.sin(t * 60 + i * 0.3), e] as P3)} punta={p < 0.98} />; };
const Tratado: React.FC = () => { const t = useNow(), b = 5 * Math.sin(t * 2.1);
  return <g><path d={`M 382 986 L 545 986 L 578 1010 L 600 ${1204 + b} Q 540 ${1222 - b} 476 1206 T 340 ${1212 - b} L 366 1010 Z`} fill="rgba(14,6,2,.45)" transform="translate(9 12)" />
    <path d={`M 382 986 L 545 986 L 578 1010 L 600 ${1204 + b} Q 540 ${1222 - b} 476 1206 T 340 ${1212 - b} L 366 1010 Z`} fill="#f1e5cd" stroke="#1d120c" strokeWidth={4} strokeLinejoin="round" /><path d="M 368 1010 L 577 1010" stroke="rgba(110,80,40,.5)" strokeWidth={5} />
    <text x={479} y={1050} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={25} fill="#2a1c12">Tratado de La Mesilla</text>
    {[1190].map((y, i) => <path key={y} d={`M ${372 + i * 8} ${y} q 12 -6 24 0 t 24 0 t 24 0 t 24 0 t 24 0 t 24 0 t ${16 - i * 8} 0`} fill="none" stroke="#6b5136" strokeWidth={2.4} opacity={0.75} />)}</g>; };
const Mon: React.FC<{ x: number; y: number; r: number; giro: number; o?: number }> = ({ x, y, r, giro, o = 1 }) => { const k = Math.max(0.14, Math.abs(Math.cos(giro)));
  return <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((giro * 23) % 360).toFixed(0)}) scale(${(r / 50).toFixed(3)})`} opacity={o}><ellipse rx={50 * k} ry={50} fill="#5e3a08" /><ellipse rx={46 * k} ry={46} fill="#b87a14" /><ellipse cx={-3 * (1 - k)} rx={42 * k} ry={42} fill="#f0b62c" /><ellipse cx={-3 * (1 - k)} rx={31 * k} ry={31} fill="none" stroke="#c98a18" strokeWidth={5} /><path d={`M ${-9 * k} -14 L ${9 * k} -14 M 0 -18 L 0 18 M ${-9 * k} 14 L ${9 * k} 14`} stroke="#c98a18" strokeWidth={5} strokeLinecap="round" /><ellipse cx={-14 * k} cy={-16} rx={8 * k} ry={13} fill="rgba(255,250,215,.8)" /></g>; };
// moedas que transbordam das pilhas, caem na frente da mesa e quicam no assoalho
const Saltan: React.FC = () => { const t = useNow();
  return <>{Array.from({ length: 30 }, (_, i) => { const t0 = DIEZ + 0.04 + r01(i, 1) * 0.62, u = t - t0; if (u <= 0) return null; const E = i % 2, x0 = E ? 810 : 226, vx = (E ? -1 : 1) * (40 + 330 * r01(i, 2)) * (r01(i, 9) < 0.25 ? -0.5 : 1), chao = 1330 + 170 * r01(i, 3), y0 = 850 + 50 * r01(i, 4), v0 = -420 - 260 * r01(i, 5), g = 2300;
    const tq = (-v0 + Math.sqrt(v0 * v0 + 2 * g * (chao - y0))) / g, y = u < tq ? y0 + v0 * u + 0.5 * g * u * u : chao - Math.max(0, 420 * (u - tq) - 0.5 * g * (u - tq) ** 2), z = clamp(u / tq);
    return <Mon key={i} x={x0 + vx * u} y={y} r={15 + 13 * z * (0.6 + r01(i, 6))} giro={u * 11 + i} />; })}</>; };
// e as que voam na nossa cara (px de tela): entregam ao diretor a chuva de moedas em volta da cama
const TV = T_MONEDAS - 0.56;
const Vuelan: React.FC = () => { const t = useNow(); return <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>{Array.from({ length: 34 }, (_, i) => { const t0 = TV + r01(i, 11) * 0.26, u = lin(t, t0, t0 + 0.42); if (u <= 0) return null;
  const s = 1 / (1.1 - u), a = i * 2.4, R = 70 + 190 * r01(i, 12), x = 540 + Math.cos(a) * R * s, y = 1180 + Math.sin(a) * R * 1.5 * s - 520 * u * (0.5 + 0.5 * r01(i, 13)); return { i, s, x, y, u }; }).filter((m): m is { i: number; s: number; x: number; y: number; u: number } => !!m).sort((a, b) => a.s - b.s).map((m) => <Mon key={m.i} x={m.x} y={m.y} r={27 * m.s * (0.8 + 0.5 * r01(m.i, 14))} giro={m.u * 5 + m.i} />)}</svg>; };
const Precio: React.FC<{ w: number; h: number }> = ({ w, h }) => { const t = useNow(), p = lin(t, DIEZ - 0.02, DIEZ + 0.5), n = Math.round((1e7 * (1 - (1 - p) ** 2.4)) / (p < 1 ? 1111 : 1)) * (p < 1 ? 1111 : 1), pop = p >= 1 ? 1 + 0.2 * (1 - clamp((t - DIEZ - 0.5) / 0.2)) : 0.8 + 0.2 * outC(p * 4);
  return <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ fontFamily: "Baloo", fontWeight: 800, fontSize: h * 0.78, lineHeight: 1, color: "#ffd84a", WebkitTextStroke: `${h * 0.1}px #1a0d04`, paintOrder: "stroke fill", transform: `scale(${pop}) rotate(-2deg)`, whiteSpace: "nowrap", textShadow: `0 ${h * 0.05}px 0 rgba(0,0,0,.55)` }}>${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</div></div>; };
const crece = (k: number) => (t: number): Mv => { const u = t - DIEZ - k; return u <= 0 ? { s: 0.01, o: 0 } : { s: 1 - Math.exp(-u * 11) * Math.cos(u * 19), o: 1 }; };
const CAM1F: Cam = ver(PAL, [512, 850], D, 0.92);
const C1: Shot = {
  a: T_C, b: T_MONEDAS, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T_C, ver(PAL, [512, 770], D, 1.02), -0.8), KV(ANNA - 0.04, ver(PAL, [506, 706], D, 1.72), 0, "io"), KV(SE - 0.1, ver(PAL, [506, 712], D, 1.8), 0, "l"), KV(SE + 0.3, ver(PAL, [472, 1058], D, 1.58), 0.8, "io"),
    KV(DIEZ - 0.03, ver(PAL, [482, 1066], D, 1.6), 0.8, "l"), KV(DIEZ + 0.2, ver(PAL, [512, 842], D, 0.9), 0, "o"), KV(T_MONEDAS + 0.15, CAM1F, 0, "l")],
  layers: [...fundo(PAL),
    Hc(PAL, brilho("255,196,96"), [310, 560], 30, 210, 210), Hc(PAL, brilho("255,196,96"), [655, 560], 30, 210, 210), Hc(PAL, brilho("255,214,140"), [496, 90], 30, 520, 340),
    sombra(PAL, [512, 1284], 900, {}, 0.75), L(PAL, { src: "obj-escritorio-1850", px: 512, py: 1290, ph: 360, d: D, base: true }),
    Hc(PAL, (w, h) => <div style={{ width: w, height: h, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(10,4,2,.75), rgba(10,4,2,0) 70%)" }} />, [512, 990], D - 0.005, 500, 38),
    L(PAL, SAN, { swap: troca([DIEZ, "santa-2"]), mv: mvp(PAL, (t) => { const f = t < SE + 0.2 ? 1 : 0; return { rot: f * 0.7 * Math.sin(t * 17) + 0.8 * Math.sin(t * 2.2), dy: f * 1.6 * Math.sin(t * 23) - (t > DIEZ ? 14 * Math.exp(-(t - DIEZ) / 0.14) + 5 * Math.abs(Math.sin((t - DIEZ) * 8)) : 0) }; }) }),
    tela(PAL, D - 0.02, <Tratado />), tela(PAL, D - 0.03, <Firma />),
    Hc(PAL, (w, h) => <Faixa w={w} h={h} t="SANTA ANNA" from={ANNA} fs={0.62} />, [506, 486], D - 0.04, 330, 66, { to: SE + 0.02 }),
    L(PAL, { src: "obj-monedas", px: 236, py: 1010, ph: 176, d: D - 0.035, base: true }, { from: DIEZ, mv: crece(0.05) }), L(PAL, { src: "obj-monedas", px: 800, py: 1012, ph: 196, d: D - 0.036, base: true }, { from: DIEZ, mv: crece(0) }),
    tela(PAL, D - 0.05, <Saltan />, { from: DIEZ }),
    Hc(PAL, (w, h) => <Precio w={w} h={h} />, [512, 420], D - 0.06, 760, 138, { from: DIEZ - 0.02 }),
    pantalla(CAM1F, DF - 1, <Vuelan />, { from: TV }),
  ],
  hits: [DIEZ], flash: [], linhas: false, atmos: { poeira: 14, raios: { x: 0.92, ang: 24, forca: 0.35 } },
};

// ---------- C2 · o galo enorme, e a câmera passa por ele até o mastro ----------
const DG = 5.6, GAL: Pc = { src: "gallo-3", px: 236, py: 1690, ph: 1250, d: DG, base: true };
const SALE = q(PLZ - 0.14), ASTA = 514, TOPE = 146, BW = 214;
const TIRON = [0, 1, 2, 3].map((i) => PLZ + 0.1 + (i * (BAN - PLZ - 0.24)) / 3);     // os quatro puxões da corda
const sobe = (t: number) => TIRON.reduce((s, a) => s + 0.25 * outC(lin(t, a, a + 0.15)) - 0.018 * Math.sin(Math.PI * lin(t, a + 0.13, a + 0.24)), 0);
const yBan = (t: number) => 742 + (TOPE + 4 - 742) * sobe(t);
const Ave: React.FC<{ de: number; x: number; y: number; vx: number; vy: number; n: number; r: number }> = ({ de, x, y, vx, vy, n, r }) => { const t = useNow() - de; if (t < 0) return null;
  return <g fill="none" stroke="#1c2030" strokeLinecap="round" strokeLinejoin="round">{Array.from({ length: n }, (_, i) => { const u = Math.max(0, t - 0.05 * i), f = Math.sin(t * 19 + i * 1.9), s = r * (0.7 + 0.5 * r01(i, 21)), px = x + (r01(i, 22) - 0.5) * 60 + vx * u * (0.8 + 0.5 * r01(i, 23)), py = y + (r01(i, 24) - 0.5) * 40 + vy * u * (0.7 + 0.7 * r01(i, 25)); return u > 0 ? <path key={i} d={`M ${px - s} ${py - s * 0.7 * f} Q ${px - s * 0.4} ${py - s * 0.3} ${px} ${py} Q ${px + s * 0.4} ${py - s * 0.3} ${px + s} ${py - s * 0.7 * f}`} strokeWidth={s * 0.26} /> : null; })}</g>; };
const Driza: React.FC = () => { const t = useNow(), y = yBan(t), k = t < BAN ? 3 * Math.sin(t * 40) : 0;
  return <g fill="none"><path d={`M ${ptP(SOL, 0.94, 0.012)[0]} ${ptP(SOL, 0.94, 0.012)[1]} Q ${ASTA - 10 + k} ${480} ${ASTA - 3} ${TOPE - 2}`} stroke="#1d140c" strokeWidth={4.2} /><path d={`M ${ptP(SOL, 0.94, 0.012)[0]} ${ptP(SOL, 0.94, 0.012)[1]} Q ${ASTA - 10 + k} ${480} ${ASTA - 3} ${TOPE - 2}`} stroke="#c9ad7c" strokeWidth={2.2} />
    <path d={`M ${ASTA + 9} ${TOPE} L ${ASTA + 9} ${y + 4}`} stroke="#c9ad7c" strokeWidth={2.2} /><circle cx={ASTA} cy={TOPE - 12} r={9} fill="#e0b04c" stroke="#1d140c" strokeWidth={3} /></g>; };
const SOL: Pc = { src: "soldado-1", px: 466, py: 1052, ph: 296, d: D, base: true };
const jala: [number, string][] = TIRON.flatMap((a): [number, string][] => [[a, "soldado-2"], [a + 0.13, "soldado-1"]]).slice(0, -1);
const canta = (t: number) => t >= CANTO && t < SALE;
const PICO = ptP({ ...GAL, src: "gallo-2" }, 0.81, 0.09);
const Canto: React.FC = () => { const t = useNow(); if (t < CANTO) return null;
  return <g><Humo x={PICO[0]} y={PICO[1]} t0={CANTO} ang={-58} abre={46} dist={360} r={62} dur={0.95} n={18} cor="222,232,246" o={0.55} />
    {[0, 0.16, 0.32, 0.48, 0.64].map((d, i) => { const p = lin(t, CANTO + d, CANTO + d + 0.5); return p <= 0 || p >= 1 ? null : <path key={i} d={`M ${PICO[0] - 10 - 40 * p} ${PICO[1] - 60 - 190 * p} A ${90 + 210 * p} ${90 + 210 * p} 0 0 1 ${PICO[0] + 70 + 200 * p} ${PICO[1] + 10 - 30 * p}`} fill="none" stroke="#fff3cf" strokeWidth={13 * (1 - p) + 2} strokeLinecap="round" opacity={0.95 * (1 - p)} />; })}
    {Array.from({ length: 13 }, (_, i) => { const u = t - CANTO - 0.05 * (i % 5); if (u <= 0) return null; const a = -2.6 + 2.2 * r01(i, 31), v = 260 + 330 * r01(i, 32), x = 420 + 200 * r01(i, 33) + Math.cos(a) * v * outC(u) , y = 900 + 130 * r01(i, 34) + Math.sin(a) * v * outC(u) + 150 * u * u, g = i * 50 + t * 150 * (i % 2 ? 1 : -1) + 30 * Math.sin(t * 6 + i);
      return <g key={i} transform={`translate(${x} ${y}) rotate(${g})`}><path d="M -30 0 Q -8 -15 28 -3 Q 34 0 28 3 Q -8 13 -30 0 Z" fill={["#1d5a45", "#d07f1c", "#26211f"][i % 3]} stroke="#17100b" strokeWidth={3} /><path d="M -36 0 L 20 0" stroke="rgba(255,235,200,.5)" strokeWidth={2} /></g>; })}</g>; };
const mvGal = (t: number): Mv => { const inspira = kf([NOV + 0.1, 0], [CANTO - 0.06, 1], [CANTO, 0])(t), sale = lin(t, SALE, SALE + 0.3) ** 2, c = canta(t) ? 1 : 0, sol = t >= CANTO ? Math.exp(-(t - CANTO) / 0.14) : 0;
  return { dx: 5 * c * Math.sin(t * 83) - 1050 * sale, dy: 26 * inspira - 34 * outC(lin(t, CANTO, CANTO + 0.1)) + 3 * c * Math.sin(t * 61) + 260 * sale, rot: 3.2 * inspira - 2.4 * outC(lin(t, CANTO, CANTO + 0.1)) + 0.7 * c * Math.sin(t * 57) - 13 * sale + (t < CANTO ? 0.8 * Math.sin(t * 5) : 0), s: 1 - 0.02 * inspira + 0.05 * sol }; };
const C2: Shot = {
  a: T_GALLO, b: T3, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T_GALLO, ver(PLA, [524, 770], DG, 0.88), 0), KV(NOV + 0.1, ver(PLA, [528, 752], DG, 0.97), 0, "o"), KV(CANTO - 0.02, ver(PLA, [530, 748], DG, 1.0), 0, "l"), KV(CANTO + 0.12, ver(PLA, [526, 716], DG, 1.1), -1.2, "o"), KV(SALE, ver(PLA, [526, 716], DG, 1.12), -1.2, "l"),
    KV(SALE + 0.42, ver(PLA, [512, 868], D, 1.72), 0, "io"), KV(TIRON[1], ver(PLA, [512, 850], D, 1.7), 0, "l"), KV(BAN - 0.02, ver(PLA, [512, 452], D, 1.36), 0, "io"), KV(T3 + 0.15, ver(PLA, [512, 440], D, 1.42), 0.8, "l")],
  layers: [...plaza,
    tela(PLA, D + 0.045, <><Ave de={CANTO + 0.05} x={330} y={560} vx={330} vy={-260} n={8} r={15} /><Ave de={BAN} x={300} y={600} vx={250} vy={-340} n={9} r={14} /></>),
    tela(PLA, D + 0.03, <Driza />, { from: SALE + 0.12 }),
    Hc(PLA, (w) => <Ondea w={w} />, [ASTA + 6 + BW / 2, 742 + BW * 0.3], D + 0.02, BW, BW * 0.6, { from: SALE + 0.12, mv: mvp(PLA, (t) => ({ dy: yBan(t) - 742 })) }),
    sombra(PLA, [472, 1050], 150), L(PLA, SOL, { swap: troca(...jala), mv: (t) => ({ rot: t < BAN ? -2.5 * Math.sin(Math.PI * (TIRON.reduce((m, a) => (t >= a ? lin(t, a, a + 0.22) : m), 0))) : 0 }) }),
    L(PLA, GAL, { swap: troca([NOV + 0.04, "gallo-1"], [CANTO, "gallo-2"]), mv: mvp(PLA, mvGal), to: SALE + 0.31 }),
    tela(PLA, DG - 0.1, <Canto />, { to: SALE + 0.24 }),
  ],
  hits: [BAN], flash: [], linhas: false, atmos: { poeira: 14, raios: { x: 0.78, ang: 16, cor: "rgba(214,226,255,.5)", forca: 0.4 } },
};
function Ondea({ w }: { w: number }) { const t = useNow(); return <Bandera p="US" w={w} caida={0.5 * (1 - outC(lin(t, BAN - 0.03, BAN + 0.16)))} fase={0.6} vel={t < BAN ? 1 : 1.15} />; }

// ---------- C3 · o fio vem do fundo da praça e passa entre os pés deles ----------
// perspectiva do chão: w = y − horizonte; tudo (largura, onda, velocidade) cresce com w. l = ln(wP / w): 1,56 no mastro, 0 nos pés, < 0 vindo para nós
const PAR: Pc = { src: "par-susto-1", px: 500, py: 1262, ph: 620, d: D, base: true };
const YH = 905, WP = PAR.py - YH, XP = ptP(PAR, 0.541, 1)[0], LF = 1.56, LN = -0.74;
const sm = (u: number) => { const p = clamp(u); return p * p * (3 - 2 * p); };
const LLEGA = PAIS - 0.13, PASA = q(PAIS + 0.03), RABO = VOL - 0.06;          // chega aos calcanhares, o tranco, o rabo começa a vir
const cabeza = kf([PARA - 0.16, LF], [PARA + 0.42, 0.72], [LLEGA, 0.1], [PASA - 0.02, 0.085], [PASA + 0.22, LN], [PASA + 9, LN]);
const cola = kf([RABO, LF], [RABO + 0.3, 0.5], [IR - 0.12, LN], [IR + 9, LN]);
const tenso = (t: number) => kf([LLEGA - 0.05, 0], [LLEGA + 0.05, 1], [PASA + 0.1, 1], [PASA + 0.42, 0])(t) + 0.7 * kf([RABO - 0.02, 0], [RABO + 0.08, 1], [IR, 1])(t); // esticado no tranco
const suelo = (l: number, t: number, vivo = true): P3 => {
  const w = WP * Math.exp(-l), T = vivo ? tenso(t) : 0, golpe = vivo && t > PASA - 0.14 ? Math.exp(-Math.max(0, t - PASA) / 0.22) : 0;
  const S = l > 0 ? 272 * Math.sin((Math.PI * l) / 0.78) * sm(l / 0.4) : 84 * Math.sin((Math.PI * l) / 0.5) * sm(-l / 0.25);
  const onda = vivo ? (4 * Math.sin(l * 17 + t * 9) + 13 * golpe * Math.sin(l * 26 - t * 62)) * (w / WP) * sm(Math.abs(l) / 0.12) : 0;
  return [XP - S * (1 - 0.16 * T) + onda, YH + w - (vivo ? 8 * golpe * (w / WP) * Math.abs(Math.sin(l * 13 + t * 40)) * sm(Math.abs(l) / 0.12) : 0), Math.max(4.4, 24 * (w / WP) ** 1.6)];
};
const tramo = (l0: number, l1: number, t: number, vivo = true): P3[] => { const n = Math.max(4, Math.ceil(Math.abs(l0 - l1) * 120)); return Array.from({ length: n + 1 }, (_, i) => suelo(l0 + ((l1 - l0) * i) / n, t, vivo)); };
const Raya: React.FC<{ frente?: boolean }> = ({ frente }) => { const t = useNow(), a = cola(t), b = cabeza(t); if (a - b < 0.02) return null;
  return <g clipPath={frente ? "url(#pieF)" : undefined}><defs><clipPath id="pieF"><rect x={-600} y={PAR.py - 8} width={2300} height={900} /></clipPath></defs><Cinta P={tramo(a, b, t)} punta={b > LN + 0.01} rabo={a < LF - 0.01} /></g>; };
// o sulco que fica na terra depois que ele passa
const Surco: React.FC = () => { const t = useNow(), b = cola(t); if (b > LF - 0.03) return null; const P = tramo(LF, b, t, false);
  return <g><path d={fita(P, 1.5, 0.05, 0.1)} fill="rgba(16,10,12,.34)" /><path d={fita(P, 0.55, -0.3, -0.42)} fill="rgba(214,205,205,.2)" /></g>; };
const brinco = (t: number) => Math.sin(Math.PI * lin(t, PASA - 0.02, PASA + 0.24)); // o tranco levanta os dois do chão
const polvo = (l: number, t0: number, k = 1) => { const [x, y, e] = suelo(l, 0, false); return <Humo x={x} y={y} t0={t0} ang={-90} abre={200} dist={90 * k + e * 2} r={16 * k + e * 0.7} dur={0.75} n={10} cor="150,134,122" o={0.38} />; };
const C3: Shot = {
  a: T3, b: T4, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T3, ver(PLA, [512, 752], D, 1.86), 0), KV(PARA - 0.2, ver(PLA, [512, 750], D, 1.95), 0, "l"), KV(PARA + 0.32, ver(PLA, [512, 832], D, 0.87), 0, "io"), KV(LLEGA - 0.2, ver(PLA, [512, 834], D, 0.89), 0, "l"),
    KV(LLEGA + 0.1, ver(PLA, [517, 1206], D, 1.9), 0, "io"), KV(PASA + 0.3, ver(PLA, [517, 1208], D, 1.94), 0, "l"), KV(PASA + 0.74, ver(PLA, [512, 834], D, 0.88), 0, "io"), KV(IR + 0.28, ver(PLA, [512, 836], D, 0.89), 0, "l"), KV(T4 - 0.1, ver(PLA, [510, 912], D, 1.16), 0, "io"), KV(T4 + 0.2, ver(PLA, [510, 912], D, 1.17), 0, "l")],
  layers: [...plaza, tela(PLA, D + 0.045, <Ave de={T3} x={690} y={430} vx={120} vy={-60} n={5} r={10} />),
    tela(PLA, D + 0.05, <circle cx={ASTA} cy={TOPE - 12} r={9} fill="#e0b04c" stroke="#1d140c" strokeWidth={3} />), Hc(PLA, (w) => <Bandera p="US" w={w} fase={0.6} vel={1.15} />, [ASTA + 6 + BW / 2, TOPE + 4 + BW * 0.3], D + 0.04, BW, BW * 0.6),
    tela(PLA, D + 0.03, <Surco />),
    sombra(PLA, [420, 1258], 230, { mv: (t) => ({ s: 1 - 0.22 * brinco(t) }) }, 0.6), sombra(PLA, [618, 1258], 210, { mv: (t) => ({ s: 1 - 0.22 * brinco(t) }) }, 0.6),
    tela(PLA, D + 0.012, <Raya />),
    pieza(PLA, PAR, [[0, "par-susto-1"], [PASA + 0.02, "par-susto-2"]], { life: 0.35, mv: mvp(PLA, (t) => ({ dy: -20 * brinco(t), rot: 1.4 * brinco(t) * Math.sin(t * 34) + (t < PASA ? 0.7 * Math.sin((t - T3) * 5) : 0) })) }),
    tela(PLA, D - 0.012, <Raya frente />),
    tela(PLA, D - 0.02, <>{polvo(0.02, PASA - 0.06, 1.7)}{polvo(0.42, LLEGA - 0.24, 0.8)}</>), tela(PLA, D + 0.02, polvo(1.17, PARA + 0.15, 0.6)),
  ],
  hits: [], flash: [], linhas: false, atmos: { poeira: 16, raios: { x: 0.78, ang: 16, cor: "rgba(214,226,255,.5)", forca: 0.35 } },
};

// ---------- C4 · a casa e a siembra ----------
const DOL_: Pc = { src: "dol-dobla-1", px: 632, py: 1292, ph: 600, d: D, base: true };
const NIN: Pc = { src: "seb-nino-1", px: 272, py: 1262, ph: 452, d: D + 0.01, base: true };
// a milpa lá fora balança: o mesmo pedaço da pintura em tiras que se inclinam com o vento
const Milpa: React.FC<{ w: number; h: number }> = ({ w, h }) => { const t = useNow(), k = w / 220, N = 9;
  return <div style={{ width: w, height: h, position: "relative", overflow: "hidden", WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 14%, #000 90%, transparent)", maskImage: "linear-gradient(to bottom, transparent, #000 14%, #000 90%, transparent)" }}>{Array.from({ length: N }, (_, i) => { const x = (i * w) / N - 4; return <div key={i} style={{ position: "absolute", left: x, top: 0, width: w / N + 8, height: h, overflow: "hidden", transform: `skewX(${(2.2 * Math.sin(t * 2.3 + i * 0.6) + 1.1 * Math.sin(t * 4.1 + i)).toFixed(2)}deg)`, transformOrigin: "50% 100%" }}><Img src={img("cen-cuarto.jpg")} maxRetries={10} style={{ position: "absolute", left: -122 * k - x, top: -385 * k, width: W * k, height: H * k, maxWidth: "none" }} /></div>; })}</div>; };
const milpa = Hc(CUA, (w, h) => <Milpa w={w} h={h} />, [232, 580], 39.6, 220, 390);
const C4: Shot = {
  a: T4, b: T5, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T4, ver(CUA, [628, 838], D, 1.62), 0), KV(PERO - 0.06, ver(CUA, [626, 850], D, 1.72), 0, "l"), KV(PERO + 0.42, ver(CUA, [286, 948], D, 1.74), 0, "io"), KV(CASA - 0.3, ver(CUA, [282, 952], D, 1.8), 0, "l"), KV(CASA + 0.16, ver(CUA, [440, 896], D, 0.97), 0, "io"), KV(T5 + 0.15, ver(CUA, [440, 902], D, 0.99), 0, "l")],
  layers: [...fundo(CUA), milpa, Hc(CUA, brilho("255,226,160"), [232, 560], 30, 620, 760, { mv: () => ({ o: 0.5 }) }),
    sombra(CUA, [272, 1256], 400), L(CUA, NIN, { life: 0.5, swap: troca([SIE, "seb-nino-2"]), mv: mvp(CUA, (t) => ({ dy: t > SIE ? -16 * Math.abs(Math.sin(Math.min(2, (t - SIE) / 0.24) * Math.PI)) * (1 - 0.5 * lin(t, SIE, SIE + 0.5)) : 0, rot: t > PERO ? 0.9 * Math.sin((t - PERO) * 3.4) : 0 })) }),
    sombra(CUA, [650, 1286], 380), L(CUA, DOL_, { life: 0.5, swap: troca([CASA, "dol-dobla-2"]), mv: mvp(CUA, (t) => ({ dy: 5 * kf([T4 + 0.5, 0], [T4 + 0.75, 1], [T4 + 1.15, 0])(t), rot: -1.6 * kf([CASA - 0.12, 0], [CASA + 0.12, 1], [SIE + 0.1, 1], [SIE + 0.35, -0.6])(t) })) }),
  ],
  hits: [], flash: [], linhas: false, atmos: { poeira: 22, raios: { x: 0.12, ang: -24, forca: 0.5 } },
};

// ---------- C5 · se quedaron: a cobija cresce e enche o quadro ----------
const EXT: Pc = { src: "dol-extiende-1", px: 668, py: 1226, ph: 560, d: D, base: true };
const NI2: Pc = { src: "seb-nino-2", px: 196, py: 1196, ph: 408, d: D + 0.03, base: true };
const C5C: V2 = [560, 880], C5M = 1.16, CAM5: Cam = ver(CUA, C5C, D, C5M);
const LA1 = T_CAMAS - 0.12;
const LANA = "repeating-linear-gradient(97deg, rgba(120,90,50,.10) 0 60px, rgba(255,255,255,.10) 90px 170px, rgba(120,90,50,.05) 230px 300px), #e9dcc0"; // a mesma lã com que o diretor abre a cama
const Lana: React.FC = () => { const t = useNow(), p = lin(t, LA0, LA1), e = (a: number, b: number) => lin(p, a, b) ** 2.1, s = (fx: number, fy: number) => enPant(C5C, C5M, ptP(EXT, fx, fy));
  const mix = (a: V2, b: V2, u: number): V2 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
  const A = mix(s(0.42, 0.05), [-260, -260], e(0.12, 1)), B = mix(s(0.93, 0.16), [1420, -260], e(0.04, 0.94)), C = mix(s(0.62, 0.7), [1420, 2260], e(0, 0.84)), E = mix(s(0.5, 0.42), [-260, 2260], e(0.06, 0.95));
  // cada beira do pano é uma onda que corre; as dobras saem das mãos (A) e morrem nas ondas da beira
  const beira = (P: V2, Q: V2, k: number, am: number, n: number, f: number): V2[] => { const dx = Q[0] - P[0], dy = Q[1] - P[1], l = Math.hypot(dx, dy) || 1; return Array.from({ length: 28 }, (_, i) => { const u = i / 28, m = k * l * 4 * u * (1 - u) + am * l * Math.sin(u * n * 2 * Math.PI + f + t * 11) * Math.sin(Math.PI * u); return [P[0] + dx * u + (dy / l) * m, P[1] + dy * u - (dx / l) * m] as V2; }); };
  const cheio = p >= 1, d = "M " + [...beira(A, B, 0.07, 0.022, 1.5, 0), ...beira(B, C, 0.06, 0.035, 2.5, 1), ...beira(C, E, 0.05, 0.035, 2, 3), ...beira(E, A, 0.02, 0.015, 1, 2)].map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ") + " Z", dob = 1 - lin(p, 0.74, 1);
  const g = 34 + 330 * p, dobra = (Z: V2, f: number): P3[] => { const dx = Z[0] - A[0], dy = Z[1] - A[1], l = Math.hypot(dx, dy) || 1; return Array.from({ length: 25 }, (_, i) => { const u = i / 24, m = l * 0.07 * Math.sin(u * 5.2 + f + t * 5) * u; return [A[0] + dx * u + (dy / l) * m, A[1] + dy * u - (dx / l) * m, g * (0.06 + 0.94 * Math.sin(u * 1.75) ** 1.3)] as P3; }); };
  const macia = (Z: V2, f: number, cor: string, o: number) => <g key={`${cor}${f}`}>{[1.25, 1, 0.76, 0.54, 0.34, 0.16].map((k) => <path key={k} d={fita(dobra(Z, f), k)} fill={cor} opacity={o} />)}</g>;
  return <><svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}><path d={d} fill="rgba(20,8,0,.34)" transform={`translate(${14 + 40 * p} ${30 + 90 * p})`} /></svg>
    <div style={{ position: "absolute", inset: 0, clipPath: cheio ? undefined : `path("${d}")`, background: LANA }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible", opacity: dob }}>{macia(mix(B, C, 0.1), 0.4, "#7a5630", 0.05)}{macia(mix(B, C, 0.34), 1, "#fffdf4", 0.12)}{macia(mix(B, C, 0.55), 1.9, "#7a5630", 0.06)}{macia(mix(B, C, 0.84), 2.6, "#fffdf4", 0.12)}{macia(mix(C, E, 0.12), 3.1, "#7a5630", 0.05)}{macia(mix(C, E, 0.42), 3.9, "#fffdf4", 0.1)}{macia(mix(C, E, 0.7), 4.6, "#7a5630", 0.055)}</svg></div>
    {cheio ? null : <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}><path d={d} fill="none" stroke="#2a1c12" strokeWidth={6 + 8 * p} strokeLinejoin="round" /></svg>}</>; };
const C5: Shot = {
  a: T5, b: T_CAMAS, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T5, ver(CUA, [456, 868], D, 0.94), 0), KV(QUE - 0.05, ver(CUA, [470, 870], D, 0.97), 0, "l"), KV(QUE + 0.42, CAM5, 0, "io"), KV(T_CAMAS + 0.2, CAM5, 0, "l")],
  layers: [...fundo(CUA), milpa, Hc(CUA, brilho("255,226,160"), [232, 560], 30, 620, 760, { mv: () => ({ o: 0.5 }) }),
    sombra(CUA, [196, 1192], 340), L(CUA, NI2, { life: 0.8, mv: mvp(CUA, (t) => ({ dy: -9 * Math.abs(Math.sin((t - T5) * 6)) })) }),
    sombra(CUA, [462, 1222], 260), pieza(CUA, EXT, [[0, "dol-extiende-1"], [QUE + 0.08, "dol-extiende-2"], [LA0 - 0.05, "dol-extiende-1"]], { mv: mvp(CUA, (t) => ({ rot: 1.8 * Math.sin((t - T5) * 7) * (t < QUE ? 1 : 0.4), dy: -14 * kf([T5, 1], [T5 + 0.16, 0], [LA0 - 0.1, 0], [LA0 + 0.06, 1])(t) })) }),
    tela(CUA, D - 0.02, <Humo x={820} y={1000} t0={QUE + 0.1} ang={-60} abre={150} dist={190} r={30} dur={0.8} n={12} cor="255,236,196" o={0.45} />),
    pantalla(CAM5, DF - 1, <Lana />, { from: LA0 }),
  ],
  hits: [], flash: [], linhas: false, atmos: { poeira: 20, raios: { x: 0.12, ang: -24, forca: 0.5 } },
};

export const SHOTS_C: Shot[] = [C1, C2, C3, C4, C5];
export const SHOTS = SHOTS_C;
export const CARTOES_C: Cartao[] = [];
export const ROTULOS_C: Rotulo[] = [
  { a: T_GALLO + 0.12, b: CANTO + 0.35, txt: "LA MESILLA · 1854", cor: "branco" },
  { a: T5 + 0.1, b: LA0 + 0.05, txt: "SE QUEDARON", cor: "ouro" },
];

// SOM: T_C → em("se la vendió") → pena riscando papel, rápida e satisfeita (seco, perto, baixo)
// SOM: em("se la vendió") → o risco da pena vira corda puxada, que escorre da mesa e bate no assoalho (seco, cresce para nós)
// SOM: em("diez millones") → despejo de moedas (forte, metálico), depois moedas quicando em madeira até T_MONEDAS (médio)
// SOM: T_GALLO → corte para silêncio frio: vento fino e um grilo (longe, baixo)
// SOM: fim("cantó el gallo") → o canto do galo, inteiro, enche a pausa de 0,9 s, com eco na praça (perto, forte); asas de pássaros fugindo (longe)
// SOM: em("y en la plaza") → quatro puxões de corda com roldana rangendo (seco, médio), cada um mais alto
// SOM: em("bandera") → estalo de pano que abre ao vento (seco, forte), e o pano batendo até o corte
// SOM: em("para no cambiar") → algo pesado se arrasta na terra, longe, chegando (áspero, cresce)
// SOM: em("y el país") → tranco de corda esticada e um baque curto dos quatro pés (seco, perto, forte); a corda passa rente à câmera, da frente para trás
// SOM: em("volvió a ir") → o rabo do fio chicoteia e some; fim("volvió a ir.") → vazio: só a bandeira batendo lá no alto (longe, baixo)
// SOM: em("siembra") → folhas de milho sacudidas e um riso curto de menino (perto, baixo)
// SOM: em("se quedaron") → pano grande sacudido, «fuap»; fim("se quedaron.") → a lã infla e cobre o microfone, abafando tudo até T_CAMAS
