// ECS11, capítulo B (T_B → T_SUENO): o cabo de guerra do fio por cima do povoado; o fio varre as casinhas e engancha na torre; o
// acordo à luz da lamparina; a estaca erguida e cravada ao norte; o canhão e o baile. Tudo em px da pintura (1024×1536).
import "./medidas";
import React from "react";
import { Img } from "remotion";
import type { Key, Layer, Mv, Shot } from "./motor";
import type { Cartao } from "./cartoes";
import type { Rotulo } from "./rotulos";
import { aparece, brilho, dP, Hc, KV, L, largura, mvs, ver } from "./pecas";
import type { Pc } from "./pecas";
import { CEN, CH, D, DF, Faixa, fundo, Gv, img, sombra, treme, troca } from "./comum";
import { Bandera } from "./banderas";
import { Hilo } from "./hilo";
import { em, fim, q, T_B, T_SUENO } from "./tempos";
import { lin, useNow } from "../vertical/camadas";
import type { Cena, V2 } from "../vertical/camadas";
import { clamp, outC } from "../vertical/kit";

const TND = CEN("cen-tienda"), ACU = CEN("cen-acuerdo"), OBR = CEN("cen-obra"), PLN = CEN("cen-plaza-noche");
const K = 1.5625, W = 1024, H = 1536;           // px da camada por px da pintura; tamanho da pintura
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
// curva por chaves [segundo, valor], suave entre elas
const kf = (...ks: V2[]) => (t: number) => {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) { const u = lin(t, ks[i - 1][0], ks[i][0]), e = u * u * (3 - 2 * u); return ks[i - 1][1] + (ks[i][1] - ks[i - 1][1]) * e; }
  return ks[ks.length - 1][1];
};
// movimento em px da pintura
const mvp = (c: Cena, f: (t: number) => Mv) => (t: number): Mv => { const m = f(t); return { ...m, dx: dP(c, m.dx ?? 0), dy: dP(c, m.dy ?? 0) }; };
// folha transparente do tamanho da pintura, desenhada em px da pintura
const Tela: React.FC<{ w: number; h: number; children: React.ReactNode }> = ({ w, h, children }) => <svg width={w} height={h} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, overflow: "visible" }}>{children}</svg>;
const tela = (c: Cena, d: number, n: React.ReactNode, extra: Partial<Layer> = {}): Layer => Hc(c, (w, h) => <Tela w={w} h={h}>{n}</Tela>, [W / 2, H / 2], d, W, H, extra);
// o fio vermelho: pontos em px da pintura; som = quanto a sombra cai abaixo dele
type Pts = (t: number) => V2[];
const SomFio: React.FC<{ pts: Pts; dy: number; e: number }> = ({ pts, dy, e }) => <polyline points={pts(useNow()).map(([x, y]) => `${x},${y + dy}`).join(" ")} fill="none" stroke="rgba(25,10,0,.34)" strokeWidth={e} strokeLinejoin="round" strokeLinecap="round" />;
const fio = (c: Cena, d: number, pts: Pts, esp: number, som = 0, extra: Partial<Layer> = {}): Layer =>
  Hc(c, (w, h) => <>{som ? <Tela w={w} h={h}><SomFio pts={pts} dy={som} e={(esp / K) * 1.1} /></Tela> : null}<Hilo w={w} h={h} pts={(t) => pts(t).map(([x, y]) => [x * K, y * K] as V2)} esp={esp} /></>, [W / 2, H / 2], d, W, H, extra);
// ponto (fx, fy) de uma peça de pé que está inclinada/deslocada por m (gira em volta do pé, como o motor)
const mao = (p: Pc, fx: number, fy: number, m: Mv = {}): V2 => {
  const a = ((m.rot ?? 0) * Math.PI) / 180, x = (fx - 0.5) * largura(p), y = -(1 - fy) * p.ph;
  return [p.px + (m.dx ?? 0) + x * Math.cos(a) - y * Math.sin(a), p.py + (m.dy ?? 0) + x * Math.sin(a) + y * Math.cos(a)];
};
// baforadas (fumaça, poeira): saem de [x, y] na direção ang (graus) e crescem
const Humo: React.FC<{ x: number; y: number; t0: number; ang: number; abre: number; dist: number; r: number; dur: number; n?: number; cor?: string; o?: number }> = ({ x, y, t0, ang, abre, dist, r, dur, n = 14, cor = "226,218,206", o = 0.9 }) => {
  const t = useNow(); if (t < t0 || t > t0 + dur + 0.3) return null;
  const id = `hu${Math.round(x)}${Math.round(t0 * 30)}`;
  return <g><defs><radialGradient id={id}><stop offset="0" stopColor={`rgba(${cor},.95)`} /><stop offset=".55" stopColor={`rgba(${cor},.6)`} /><stop offset="1" stopColor={`rgba(${cor},0)`} /></radialGradient></defs>
    {Array.from({ length: n }, (_, i) => { const p = lin(t, t0 + r01(i, 1) * 0.14, t0 + dur * (0.7 + 0.5 * r01(i, 2))); if (p <= 0 || p >= 1) return null;
      const a = ((ang + (r01(i, 3) - 0.5) * abre) * Math.PI) / 180, e = outC(p) * dist * (0.25 + 0.85 * r01(i, 4));
      return <circle key={i} cx={x + Math.cos(a) * e} cy={y + Math.sin(a) * e - 26 * p * p} r={r * (0.4 + 0.9 * outC(p)) * (0.7 + 0.6 * r01(i, 5))} fill={`url(#${id})`} opacity={o * (1 - p) ** 0.8} />; })}</g>;
};
const LARGA = (c: Cena, top: number, ph: number, d: number): Layer => L(c, { src: "obj-mesa-larga", px: 512, py: top + ph, ph, d, base: true });

// ---------- tempos ----------
const PROB = em("problema"), FRON = em("la frontera estaba"), MAPA = em("un mapa"), NADIE = em("nadie la había"), CLAV = em("clavado en la");
const T1 = q(em("Si caía al") - 0.1), SUR = em("sur del pueblo"), MEX = em("México se les iba"), IBA = em("iba otra vez");
const T2 = q(em("Así que el pueblo") - 0.12), ENT = em("pueblo entero"), PLAN = em("plan si eso"), NOS = em("nos vamos todos"), TOD = em("todos");
const T3 = q(em("Y un día") - 0.1), MARC = em("marcarla"), CLV = em("la clavaron"), NOR = q(em("al norte")), T4 = q(NOR - 0.13);
const T5 = q(em("Seguían en México") - 0.07), T6 = q(em("Tronaron los") - 0.1), CAN = q(em("cañones")), BAI = em("hicieron un baile"), T7 = q(BAI + 0.13), ENOR = fim("baile enorme");

// ---------- a mesa da tenda: o mapa pendurado na frente, com a raia que se borda em vermelho na palavra ----------
const Mapa: React.FC<{ w: number; h: number; borda: number }> = ({ w, h, borda }) => {
  const t = useNow(), p = outC(lin(t, borda, borda + 0.55)), o = (i: number) => 236 + 9 * Math.sin(i * 1.7 + t * 2.1), S = "#6b4a26";
  return (
    <svg width={w} height={h} viewBox="0 0 640 260" style={{ overflow: "visible", filter: "drop-shadow(0 12px 12px rgba(20,8,0,.5))" }}>
      <defs><linearGradient id="mapaD" x1="0" y1="0" x2="1" y2="0">{Array.from({ length: 13 }, (_, i) => <stop key={i} offset={i / 12} stopColor={i % 2 ? "#e9d7ab" : "#d3bb86"} />)}</linearGradient>
        <linearGradient id="mapaV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgba(60,30,5,.45)" /><stop offset=".12" stopColor="rgba(60,30,5,0)" /><stop offset="1" stopColor="rgba(60,30,5,.22)" /></linearGradient></defs>
      <path d={`M 4 0 L 636 0 L 632 ${o(0)} Q 560 ${o(1) + 14} 480 ${o(2)} T 320 ${o(3)} T 160 ${o(4)} T 8 ${o(5)} Z`} fill="url(#mapaD)" stroke="#4d3214" strokeWidth={3} />
      <g fill="none" stroke={S} strokeLinecap="round" strokeWidth={3.4}>
        <path d="M 352 6 C 330 50, 372 84, 340 124 S 366 190, 420 232" strokeWidth={7} opacity={0.55} /><path d="M 352 6 C 330 50, 372 84, 340 124 S 366 190, 420 232" stroke="#8fb0b8" strokeWidth={3.4} />
        {[[70, 62], [104, 52], [138, 64], [172, 54], [470, 58], [504, 48], [540, 60], [92, 186], [128, 176], [212, 196]].map(([x, y], i) => <path key={i} d={`M ${x - 18} ${y + 18} L ${x} ${y - 14} L ${x + 18} ${y + 18} M ${x} ${y - 14} L ${x + 4} ${y + 10}`} />)}
        <circle cx={566} cy={178} r={30} /><path d="M 566 138 L 574 178 L 566 218 L 558 178 Z" fill={S} /><path d="M 526 178 L 606 178" />
      </g>
      <circle cx={346} cy={106} r={13} fill="#4d3214" /><text x={196} y={82} fontFamily="Caveat" fontWeight={700} fontSize={38} fill="#4d3214">La Mesilla</text>
      <path d="M 8 112 Q 160 96 320 108 T 632 100" fill="none" stroke={S} strokeWidth={3} strokeDasharray="4 12" strokeLinecap="round" />
      {Array.from({ length: 27 }, (_, i) => { const x = 12 + i * 23.4, y = 110 - 7 * Math.sin((x / 632) * 3.4); return p > (i + 0.5) / 27 && Math.abs(x + 7 - 346) > 13 ? <g key={i} strokeLinecap="round"><path d={`M ${x} ${y} l 14 -1`} stroke="#7d0d14" strokeWidth={11} /><path d={`M ${x} ${y} l 14 -1`} stroke="#d3202a" strokeWidth={7.5} /></g> : null; })}
      <rect width={632} x={4} height={250} fill="url(#mapaV)" />
    </svg>
  );
};

// ---------- B1 · o cabo de guerra ----------
const TOP: Pc = { src: "topo-hilo-1", px: 262, py: 966, ph: 404, d: D, base: true };
const GRA: Pc = { src: "gral-hilo-1", px: 778, py: 966, ph: 404, d: D, base: true };
const PUE: Pc = { src: "obj-pueblo", px: 522, py: 938, ph: 262, d: D + 0.03, base: true };
const PIERDE = PROB + 0.08, AGARRA = PROB + 0.86, TIRA = FRON + 0.02;             // o topógrafo perde o fio, agarra de novo, puxa
// puxa(t): px que o fio inteiro andou; negativo = o topógrafo vence, positivo = o general vence
const puxa = kf([T_B, -10], [T_B + 0.45, -38], [PROB - 0.02, -34], [PROB + 0.1, 56], [AGARRA, 44], [TIRA + 0.16, -34], [MAPA, -30], [NADIE, 34], [CLAV - 0.12, 30], [CLAV + 0.14, -40], [T1 - 0.42, -34], [T1 - 0.14, 30], [T1 + 0.4, 34]);
const forca = (t: number) => 0.55 * Math.sin(t * 41) + 0.35 * Math.sin(t * 27);     // tremor do esforço
const mvT = (t: number): Mv => { const s = puxa(t), c = kf([PIERDE, 0], [PIERDE + 0.16, 1], [AGARRA - 0.2, 0.8], [AGARRA, 0])(t); return { dx: s * 0.55 * (1 - c) - 26 * c, rot: s * 0.15 * (1 - c) - 9 * c + forca(t) * (1 - c) - 2 }; };
const mvG = (t: number): Mv => ({ dx: puxa(t) * 0.55, rot: puxa(t) * 0.13 + 2 + forca(t + 1.3) });
const orgulho = (t: number) => t >= PROB + 0.42 && t < TIRA + 0.06;                 // general de punho no peito, com o fio na mão
const pontas = (t: number): [V2, V2] => {
  let a = mao(TOP, 0.9, 0.665, mvT(t)); const b = orgulho(t) ? mao(GRA, 0.5, 0.53, mvG(t)) : mao(GRA, 0.09, 0.65, mvG(t));
  if (t > PIERDE && t < AGARRA) { const u = (t - PIERDE) / (AGARRA - PIERDE), z = Math.sin(Math.PI * u) ** 0.7; a = [a[0] + 74 * z + 18 * Math.sin(t * 21) * z, a[1] - 128 * z + 26 * Math.sin(t * 17) * z]; }
  return [a, b];
};
const HILO1: Pts = (t) => {
  const [a, b] = pontas(t), solto = kf([PIERDE, 0], [PIERDE + 0.15, 1], [AGARRA, 0.8], [TIRA + 0.14, 0])(t);
  const golpe = [PIERDE, TIRA + 0.14, CLAV + 0.12].reduce((m, g) => (t >= g ? Math.max(m, Math.exp(-(t - g) / 0.3)) : m), 0);
  return Array.from({ length: 13 }, (_, i) => { const u = i / 12, e = Math.sin(Math.PI * u);
    return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + e * (4 + 46 * solto) + e * (1.8 + 13 * golpe) * Math.sin(t * 57) + Math.sin(2 * Math.PI * u) * (1.2 + 9 * golpe + 12 * solto) * Math.sin(t * 38 + 1)] as V2; });
};
const rabo = (p: Pc, fx: number, fy: number, m: (t: number) => Mv, k: number): Pts => (t) => { const [x, y] = mao(p, fx, fy, m(t)), s = Math.sin(t * 5 + k) * 9; return [[x, y], [x + s * 0.4, y + 24], [x + s, y + 50], [x + s * 1.7, y + 70]]; };
const chicos = (p: Pc, ph: number, ...sw: [number, string][]): Pc & { sw: [number, string][] } => ({ src: "vec-fila-1", px: p.px + (0.475 - 0.5) * largura(p), py: p.py - p.ph * 0.5, ph, d: p.d - 0.004, base: true, sw });
const CH1 = chicos(PUE, 34);
// de quem é cada ponta do fio (dois leitores não souberam quem eram os dois homens): os comissários de cada país
const pais = (x: string, p: Pc, from: number, m: (t: number) => Mv): Layer => Hc(TND, (a, b) => <Faixa w={a} h={b} t={x} from={from} fs={0.74} />, [p.px + (p === TOP ? 16 : 0), p.py - p.ph - (p === TOP ? 56 : 40)], D - 0.05, 250, 50, { mv: mvp(TND, (t) => ({ dx: m(t).dx, rot: 0.8 * Math.sin(t * 3) })) });
const B1: Shot = {
  a: T_B, b: T1, focus: 10, desf: () => 0,
  cam: [KV(T_B, ver(TND, [518, 828], D, 0.87), 0), KV(PROB - 0.02, ver(TND, [516, 828], D, 0.9), 0, "l"), KV(PROB + 0.34, ver(TND, [382, 690], D, 1.1), -1.2, "o"), KV(MAPA - 0.22, ver(TND, [402, 688], D, 1.15), -0.8, "l"),
    KV(MAPA + 0.2, ver(TND, [520, 1000], D, 1.42), 0, "io"), KV(NADIE - 0.08, ver(TND, [520, 1004], D, 1.48), 0, "l"), KV(NADIE + 0.45, ver(TND, [498, 826], D, 0.88), 0, "io"), KV(T1 + 0.3, ver(TND, [562, 826], D, 0.88), 0.8, "l")],
  layers: [...fundo(TND), sombra(TND, [512, 1345], 980, {}, 0.6),
    L(TND, PUE, { mv: mvp(TND, (t) => ({ dx: puxa(t) * 0.1, rot: puxa(t) * 0.012 })) }),
    L(TND, CH1, { swap: troca([PROB + 0.05, "vec-fila-2"], [TIRA + 0.1, "vec-fila-1"], [CLAV, "vec-fila-2"]) }),
    fio(TND, D + 0.012, HILO1, 15, 13, { mv: (t) => ({ o: orgulho(t) ? 0 : 1 }) }),
    L(TND, TOP, { swap: troca([PIERDE, "topo-hilo-2"], [AGARRA, "topo-hilo-1"]), mv: mvp(TND, mvT) }),
    L(TND, GRA, { swap: troca([PROB + 0.42, "gral-hilo-2"], [TIRA + 0.06, "gral-hilo-1"]), mv: mvp(TND, mvG) }),
    fio(TND, D - 0.004, HILO1, 15, 0, { mv: (t) => ({ o: orgulho(t) ? 1 : 0 }) }),
    fio(TND, D - 0.006, rabo(TOP, 0.79, 0.725, mvT, 0), 13, 0, { mv: (t) => ({ o: t > PIERDE && t < AGARRA ? 0 : 1 }) }),
    fio(TND, D - 0.006, (t) => (orgulho(t) ? rabo(GRA, 0.53, 0.6, mvG, 2) : rabo(GRA, 0.2, 0.715, mvG, 2))(t), 13),
    pais("ESTADOS\nUNIDOS", TOP, T_B + 0.12, mvT), pais("MÉXICO", GRA, T_B + 0.3, mvG),
    LARGA(TND, 930, 400, D - 0.03),
    Hc(TND, (w, h) => <Mapa w={w} h={h} borda={MAPA - 0.05} />, [520, 1087], D - 0.05, 738, 300),
  ],
  hits: [], flash: [], linhas: false, atmos: { poeira: 16, raios: { x: 0.5, ang: 8, forca: 0.35 } },
};

// ---------- B2 · o fio varre o povoado e engancha na torre ----------
const PU2: Pc = { src: "obj-pueblo", px: 512, py: 1062, ph: 372, d: D - 0.03, base: true };
const PX0 = 512 - largura(PU2) / 2, PY0 = 1062 - 372, TOQ = MEX + 0.32;
const varre = kf([T1 - 0.3, 0.3], [SUR - 0.06, 0.4], [SUR + 0.4, 1.0], [MEX - 0.02, 0.97], [TOQ, 0.1], [T2 + 0.4, 0.02]);
const resb = kf([IBA - 0.12, 0], [IBA + 0.12, 26], [IBA + 0.3, 30], [IBA + 0.5, 62], [IBA + 0.62, 55], [T2 + 0.3, 57]); // o povoado escorrega aos trancos
const mvPu = (t: number): Mv => { const m = t > IBA - 0.12 && t < IBA + 0.62 ? 1 : 0, b = t > TOQ ? Math.exp(-(t - TOQ) / 0.16) : 0; return { dx: resb(t) + 7 * b * Math.sin(t * 50), dy: -resb(t) * 0.12, rot: m * 0.7 * Math.sin(t * 44) + resb(t) * 0.02 }; };
const HILO2: Pts = (t) => {
  const f = varre(t), v = clamp(Math.abs(f - varre(t - 0.05)) * 16), y0 = PY0 + f * 372, xT = PX0 + 0.565 * largura(PU2) + resb(t), yT = PY0 + 0.15 * 372 - resb(t) * 0.12, tenso = lin(t, TOQ, TOQ + 0.1);
  return [-40, 90, 210, 330, 430, xT - 30, xT - 10, xT + 10, xT + 30, 690, 790, 900, 1070].map((x, i) => {
    let y = y0 + v * 15 * Math.sin(x * 0.047 + f * 27) + (1.6 + 7 * v + 5 * (t > TOQ ? Math.exp(-(t - TOQ) / 0.25) : 0)) * Math.sin(t * 57 + i * 0.9) - 10 * (1 - tenso) * Math.sin((x / 1024) * Math.PI) * v;
    if (y < yT) y = yT - (yT - y) * Math.min(1, Math.abs(x - xT) / 170) ** 0.85;
    return [x + (i > 4 && i < 9 ? 0 : 0.5 * resb(t)), y] as V2; });
};
// o sino da torre: balança e toca (ondas creme)
const Campana: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const t = useNow(), k = t < TOQ ? 0 : Math.exp(-(t - TOQ) / 1.1), a = 46 * k * Math.sin((t - TOQ) * 13);
  return <g transform={`translate(${x} ${y})`}><path d="M -10 17 L -10 -6 A 10 11 0 0 1 10 -6 L 10 17 Z" fill="#2b1a10" />
    <g transform={`rotate(${a.toFixed(1)} 0 -13)`}><path d="M -7.5 9 Q -5 5 -5 -3 Q -5 -10 0 -11 Q 5 -10 5 -3 Q 5 5 7.5 9 Z" fill="#e0a637" stroke="#3a2008" strokeWidth={1.6} /><circle cy={11.5} r={2.6} fill="#3a2008" /></g>
    {[0, 0.24, 0.48, 0.72, 0.96].map((d, i) => { const p = lin(t, TOQ + d, TOQ + d + 0.5); return p <= 0 || p >= 1 ? null : <g key={i} fill="none" stroke="#fff3cf" strokeWidth={4 * (1 - p)} strokeLinecap="round" opacity={1 - p}>{[1, -1].map((s) => <path key={s} d={`M ${s * (20 + 46 * p)} ${-16 - 18 * p} A ${28 + 46 * p} ${28 + 46 * p} 0 0 ${s > 0 ? 1 : 0} ${s * (20 + 46 * p)} ${16 + 14 * p}`} />)}</g>; })}</g>;
};
const CH2 = chicos(PU2, 50);
const B2: Shot = {
  a: T1, b: T2, focus: 10, fade: 0.14, desf: () => 0,
  cam: [KV(T1, ver(TND, [512, 850], D, 1.04), 0), KV(SUR - 0.02, ver(TND, [512, 856], D, 1.08), 0, "l"), KV(SUR + 0.5, ver(TND, [500, 905], D, 1.2), -0.8, "io"), KV(MEX - 0.04, ver(TND, [502, 905], D, 1.23), -0.8, "l"),
    KV(TOQ + 0.12, ver(TND, [556, 818], D, 1.58), 0.8, "io"), KV(IBA + 0.02, ver(TND, [560, 818], D, 1.6), 0.8, "l"), KV(IBA + 0.6, ver(TND, [588, 838], D, 1.36), 0, "io"), KV(T2 + 0.3, ver(TND, [592, 838], D, 1.4), 0, "l")],
  layers: [...fundo(TND), LARGA(TND, 1050, 440, D - 0.02),
    Hc(TND, (w, h) => <Mapa w={w} h={h} borda={0} />, [512, 1260], D - 0.025, 880, 360),
    Hc(TND, (w, h) => <div style={{ width: w, height: h, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(25,10,0,.6), rgba(25,10,0,0) 70%)" }} />, [512, 1062], D - 0.027, 700, 46, { mv: mvp(TND, (t) => ({ dx: resb(t) })) }),
    L(TND, PU2, { mv: mvp(TND, mvPu) }),
    L(TND, CH2, { swap: troca([SUR + 0.08, "vec-fila-2"], [MEX - 0.2, "vec-fila-1"], [MEX + 0.2, "vec-fila-2"]), mv: mvp(TND, (t) => { const m = mvPu(t), s = kf([SUR, 0], [SUR + 0.12, 1], [SUR + 0.34, 0], [MEX + 0.1, 0], [MEX + 0.2, 1], [MEX + 0.4, 0])(t); return { dx: (m.dx ?? 0) * 0.92, dy: (m.dy ?? 0) - 12 * s, rot: t > IBA - 0.1 && t < IBA + 0.6 ? -8 * Math.sin((t - IBA) * 9) : 0 }; }) }),
    tela(TND, D - 0.036, <Campana x={PX0 + 0.5655 * largura(PU2)} y={PY0 + 0.122 * 372} />, { mv: mvp(TND, (t) => ({ dx: mvPu(t).dx, dy: mvPu(t).dy })) }),
    fio(TND, D - 0.05, HILO2, 17, 15),
    tela(TND, D - 0.055, <><Humo x={420} y={960} t0={SUR + 0.1} ang={90} abre={220} dist={110} r={30} dur={0.8} n={9} cor="214,180,134" o={0.55} /><Humo x={420} y={1070} t0={IBA - 0.05} ang={180} abre={50} dist={170} r={34} dur={0.8} cor="214,180,134" o={0.7} /></>),
  ],
  hits: [], flash: [], linhas: false, atmos: { poeira: 14, raios: { x: 0.5, ang: 8, forca: 0.3 } },
};

// ---------- B3 · o acordo, à luz da lamparina ----------
const PIV: V2 = [527, 26], bal = (t: number) => 5.2 * Math.sin(t * 2.7) * (0.75 + 0.25 * Math.sin(t * 0.9));
const Lampara: React.FC = () => { const t = useNow(), f = 1 + 0.08 * Math.sin(t * 19) + 0.05 * Math.sin(t * 31);
  return <g transform={`rotate(${bal(t).toFixed(2)} ${PIV[0]} ${PIV[1]})`}><defs><radialGradient id="luzL"><stop offset="0" stopColor="rgba(255,214,120,.95)" /><stop offset=".35" stopColor="rgba(255,170,60,.38)" /><stop offset="1" stopColor="rgba(255,150,40,0)" /></radialGradient></defs>
    <circle cx={527} cy={290} r={210 * f} fill="url(#luzL)" /><path d="M 527 0 L 527 176" stroke="#1d120a" strokeWidth={9} />
    <path d="M 478 360 L 478 208 Q 478 176 527 172 Q 576 176 576 208 L 576 360" fill="none" stroke="#1d120a" strokeWidth={9} /><path d="M 488 212 Q 486 176 527 170 Q 568 176 566 212 Z" fill="#4a3320" stroke="#1d120a" strokeWidth={7} />
    <path d="M 500 212 L 554 212 Q 560 250 576 288 Q 580 332 556 346 L 498 346 Q 474 332 478 288 Q 494 250 500 212 Z" fill="rgba(255,200,96,.96)" stroke="#1d120a" strokeWidth={6} /><path d={`M 527 ${262 - 10 * f} Q 550 306 527 332 Q 504 306 527 ${262 - 10 * f} Z`} fill="#fff6d6" />
    <path d="M 486 346 L 568 346 L 580 388 Q 527 408 474 388 Z" fill="#5a3f26" stroke="#1d120a" strokeWidth={7} /></g>; };
const VEC: Pc = { src: "vec-acuerdo-2", px: 566, py: 1152, ph: 326, d: D, base: true };
const VW = largura(VEC);
// os cinco levantam a mão um depois do outro: a folha dupla troca por colunas
const COLS = [0, 0.205, 0.395, 0.595, 0.79, 1], SOBE = [NOS + 0.3, NOS + 0.12, NOS - 0.02, NOS + 0.4, TOD - 0.02];
const Voto: React.FC<{ w: number; h: number }> = ({ w, h }) => { const t = useNow();
  return <div style={{ width: w, height: h, position: "relative" }}>{SOBE.map((s, i) => { const a = COLS[i] * w, b = COLS[i + 1] * w, u = clamp((t - s) / 0.2), j = t >= s ? -Math.sin(Math.PI * u) * h * 0.035 : 0;
    return [1, 2].map((k) => <div key={`${i}${k}`} style={{ position: "absolute", left: a - (i ? 0.6 : 0), top: -40, width: b - a + 0.6, height: h + 40, overflow: "hidden", opacity: (t >= s) === (k === 1) ? 1 : 0 }}><Img src={img(`vec-acuerdo-${k}`)} maxRetries={10} style={{ position: "absolute", left: -a, top: 40 + j, width: w, height: h * (1 - j / h) }} /></div>); })}</div>; };
const SombraV: React.FC<{ w: number; h: number }> = ({ w, h }) => { const t = useNow(); return <div style={{ width: w, height: h, filter: "brightness(0) blur(12px)", opacity: 0.5 }}><Img src={img(t < NOS + 0.3 ? "vec-acuerdo-2" : "vec-acuerdo-1")} maxRetries={10} style={{ width: w, height: h }} /></div>; };
const xV = (f: number) => VEC.px + (f - 0.5) * VW;
const B3: Shot = {
  a: T2, b: T3, focus: 10, fade: 0.12, desf: () => 0,
  cam: [KV(T2, ver(ACU, [xV(0.2), 925], D, 1.72), 0), KV(ENT - 0.05, ver(ACU, [xV(0.23), 925], D, 1.74), 0, "l"), KV(PLAN - 0.12, ver(ACU, [xV(0.76), 928], D, 1.74), 0, "io"), KV(PLAN + 0.35, ver(ACU, [xV(0.72), 928], D, 1.78), 0, "l"),
    KV(em("eso pasa") + 0.2, ver(ACU, [xV(0.46), 918], D, 1.95), 0, "io"), KV(NOS - 0.05, ver(ACU, [xV(0.47), 918], D, 2.02), 0, "l"), KV(TOD + 0.02, ver(ACU, [530, 884], D, 0.97), 0, "io"), KV(T3 + 0.3, ver(ACU, [532, 890], D, 1.02), 0, "l")],
  layers: [...fundo(ACU),
    Hc(ACU, (w, h) => <div style={{ width: w, height: h, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,186,92,.5), rgba(255,160,60,0) 68%)" }} />, [527, 640], 31, 1000, 1000, { mv: (t) => ({ dx: bal(t) * 16 }) }),
    Hc(ACU, (w, h) => <SombraV w={w} h={h} />, [566, 850], 30, VW * 1.36, 326 * 1.5, { mv: (t) => ({ dx: -bal(t) * 15, rot: bal(t) * 0.25 }) }),
    Hc(ACU, (w, h) => <Voto w={w} h={h} />, [VEC.px, VEC.py - 163], D, VW, 326, { mv: (t) => ({ dy: 2.2 * Math.sin(t * 2.4) }) }),
    LARGA(ACU, 1118, 336, DF),
    Hc(ACU, (w, h) => <div style={{ width: w, height: h, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(20,10,5,.7), rgba(20,10,5,0) 70%)" }} />, [230, 1130], DF - 0.01, 130, 24),
    L(ACU, { src: "gallo-1", px: 232, py: 1134, ph: 176, d: DF - 0.02, base: true }, { life: 0.6, swap: troca([TOD + 0.06, "gallo-3"]), mv: (t) => ({ rot: t < TOD ? 2.5 * Math.max(0, Math.sin(t * 6)) : 0 }) }),
    tela(ACU, D - 0.01, <Lampara />),
  ],
  hits: [], flash: [], linhas: false, atmos: { poeira: 16 },
};

// ---------- B4a · a estaca erguida, e todos seguram a respiração ----------
const TOA: Pc = { src: "topo-hilo-1", px: 262, py: 970, ph: 452, d: D, base: true };
const PUA: Pc = { src: "obj-pueblo", px: 640, py: 938, ph: 262, d: D + 0.03, base: true };
const EST: Pc = { src: "obj-estaca", px: 0, py: 0, ph: 430, d: D + 0.012, base: true };
const alza = (t: number) => outC(lin(t, CLV, CLV + 0.42));
const mvA = (t: number): Mv => { const p = outC(lin(t, T3 + 0.05, T3 + 0.75)), a = alza(t); return { dx: -330 * (1 - p) + 34 * a, dy: (p < 1 ? -14 * Math.abs(Math.sin((t - T3) * 9)) : 0) - 16 * a, rot: 6 * a - 2 + 3 * kf([MARC, 0], [MARC + 0.12, 1], [MARC + 0.4, 0])(t) }; };
const pieA = (t: number): V2 => { const [x, y] = mao(TOA, 0.905, 0.66, mvA(t)); return [x + 6 * alza(t), y + 120 - 92 * alza(t)]; }; // ponta de baixo da estaca
const noA = (t: number): V2 => { const [x, y] = pieA(t); return [x, y - 318]; };
const ata = (t: number) => outC(lin(t, MARC - 0.06, MARC + 0.3));
const temb = (t: number) => 1.6 + 2.6 * lin(t, CLV + 0.4, CLV + 0.6);
const HILO4: Pts = (t) => { const [nx, ny] = noA(t), p = ata(t), B: V2 = [1120, 750], b = (u: number): V2 => [nx + (B[0] - nx) * u, ny + (B[1] - ny) * u + Math.sin(Math.PI * u) * (90 - 44 * alza(t)) + Math.sin(3 * Math.PI * u) * temb(t) * Math.sin(t * 57)];
  const ini = 1 - p, xs = [0, 0.14, 0.3, 0.46, 0.62, 0.8, 1]; return xs.map((u) => b(ini + (1 - ini) * u)); };
const Nudo: React.FC<{ no: (t: number) => V2; de: number; e?: number; lw?: number }> = ({ no, de, e = 26, lw = 11 }) => { const t = useNow(), [x, y] = no(t);
  return <g strokeLinecap="round" fill="none">{[0, 1, 2, 3].map((i) => { const p = lin(t, de + i * 0.07, de + i * 0.07 + 0.1); if (p <= 0) return null; const d = `M ${x - e} ${y + i * 11 - 14} Q ${x} ${y + i * 11 - 3} ${x - e + 2 * e * p} ${y + i * 11 - 18}`; return <g key={i}><path d={d} stroke="#7d0d14" strokeWidth={lw} /><path d={d} stroke="#d3202a" strokeWidth={lw * 0.66} /></g>; })}
    {t > de + 0.3 ? <><path d={`M ${x + 6} ${y + 20} q 10 20 ${4 + 4 * Math.sin(t * 6)} 46`} stroke="#7d0d14" strokeWidth={lw * 0.8} /><path d={`M ${x + 6} ${y + 20} q 10 20 ${4 + 4 * Math.sin(t * 6)} 46`} stroke="#d3202a" strokeWidth={lw * 0.5} /></> : null}</g>; };
const CHA = chicos(PUA, 40);
const mvEst = (f: (t: number) => V2) => mvp(TND, (t) => { const [x, y] = f(t); return { dx: x, dy: y }; });
const B4a: Shot = {
  a: T3, b: T4, focus: 10, fade: 0.12, desf: () => 0,
  cam: [KV(T3, ver(TND, [330, 730], D, 1.16), 0), KV(T3 + 0.8, ver(TND, [360, 716], D, 1.24), 0, "io"), KV(MARC - 0.1, ver(TND, [370, 708], D, 1.28), 0, "l"), KV(MARC + 0.3, ver(TND, [420, 665], D, 1.42), 0.8, "io"), KV(CLV - 0.02, ver(TND, [424, 662], D, 1.45), 0.8, "l"),
    KV(CLV + 0.55, ver(TND, [490, 680], D, 1.02), 0, "io"), KV(T4 + 0.3, ver(TND, [490, 680], D, 1.02), 0, "l")],
  layers: [...fundo(TND), sombra(TND, [512, 1345], 980, {}, 0.6),
    L(TND, PUA), L(TND, CHA, { swap: troca([CLV + 0.1, "vec-fila-2"]) }),
    fio(TND, D + 0.014, HILO4, 15, 0, { from: MARC - 0.06 }),
    L(TND, EST, { mv: mvEst(pieA) }),
    tela(TND, D + 0.011, <Nudo no={noA} de={MARC} />),
    L(TND, TOA, { mv: mvp(TND, mvA) }),
    LARGA(TND, 930, 400, D - 0.03), Hc(TND, (w, h) => <Mapa w={w} h={h} borda={0} />, [520, 1087], D - 0.05, 738, 300),
  ],
  hits: [], flash: [], linhas: false, atmos: { raios: { x: 0.5, ang: 8, forca: 0.4 } },
};

// ---------- B4b · ¡al norte! a estaca cai atrás do povoado ----------
const PUB: Pc = { src: "obj-pueblo", px: 520, py: 940, ph: 304, d: D + 0.01, base: true };
const TOB: Pc = { ...TOP, px: 288, ph: 420 }, GRB: Pc = { ...GRA, src: "gral-hilo-2", px: 768, ph: 420 };
const PIEB: V2 = [628, 762];
const pieB = (t: number): V2 => { const p = lin(t, T4 - 0.04, NOR), k = t > NOR ? Math.exp(-(t - NOR) / 0.12) : 0; return [PIEB[0] + 5 * k * Math.sin(t * 80), PIEB[1] - 330 * (1 - p * p)]; };
const noB = (t: number): V2 => { const [x, y] = pieB(t); return [x, y - 92]; };
const HILO5: Pts = (t) => { const [nx, ny] = noB(t), k = t > NOR ? Math.exp(-(t - NOR) / 0.22) : 0.4, y0 = 670 - 330 * (1 - lin(t, T4 - 0.04, NOR + 0.05) ** 2);
  return [-40, 90, 220, 350, 480, nx - 40, nx, nx + 40, 780, 910, 1070].map((x, i) => [x, (i >= 5 && i <= 7 ? ny : y0 + 6 * Math.sin(x * 0.01)) + (i >= 5 && i <= 7 ? 0 : (1.5 + 24 * k) * Math.sin(t * 57 + i * 1.3))] as V2); };
const FEB: Pc = { src: "vec-fiesta-1", px: 508, py: 810, ph: 78, d: D + 0.005, base: true };
const B4b: Shot = {
  a: T4, b: T5, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T4, ver(TND, [600, 640], D, 1.36), 1), KV(NOR + 0.16, ver(TND, [600, 660], D, 1.4), 1, "l"), KV(NOR + 0.52, ver(TND, [514, 815], D, 0.89), 0, "io"), KV(T5 + 0.3, ver(TND, [514, 818], D, 0.91), 0, "l")],
  layers: [...fundo(TND), sombra(TND, [512, 1345], 980, {}, 0.6),
    fio(TND, D + 0.05, HILO5, 12), L(TND, { ...EST, ph: 400, d: D + 0.045 }, { mv: mvEst(pieB) }), tela(TND, D + 0.04, <Nudo no={noB} de={0} e={24} lw={10} />),
    tela(TND, D + 0.035, <Humo x={628} y={744} t0={NOR} ang={-90} abre={200} dist={150} r={46} dur={0.95} n={18} cor="220,188,142" />),
    L(TND, PUB, { mv: treme(NOR, 0.35, 12) }),
    L(TND, FEB, { from: NOR + 0.2, swap: troca([NOR + 0.38, "vec-fiesta-2"], [NOR + 0.62, "vec-fiesta-1"]), mv: (t) => ({ dy: -26 * Math.abs(Math.sin((t - NOR) * 11)) }) }),
    L(TND, TOB, { swap: troca([NOR + 0.12, "topo-hilo-2"]), mv: mvp(TND, (t) => ({ rot: -4 * outC(lin(t, NOR + 0.1, NOR + 0.35)) + 1.4 * Math.sin(t * 9), dx: -8 * lin(t, NOR + 0.1, NOR + 0.35) })) }),
    Gv(TND, GRB, T4, 2, { shadow: false, mv: mvp(TND, (t) => ({ dy: -12 * Math.sin(Math.PI * lin(t, NOR + 0.2, NOR + 0.45)) })) }),
    LARGA(TND, 930, 400, D - 0.03), Hc(TND, (w, h) => <Mapa w={w} h={h} borda={0} />, [520, 1087], D - 0.05, 738, 300),
  ],
  hits: [NOR], flash: [], linhas: false, atmos: { poeira: 16, raios: { x: 0.5, ang: 8, forca: 0.4 } },
};

// ---------- B4c · ¡Seguían en México! o povoado de verdade, com a raia longe, atrás dele ----------
const LEJ = 28, NOC: V2 = [596, 330];
const HILO6: Pts = (t) => [-260, -60, 140, 330, 470, NOC[0] - 8, NOC[0] + 8, 740, 900, 1080, 1280].map((x, i) => [x, NOC[1] + (i === 5 || i === 6 ? 0 : 58 * (Math.abs(x - NOC[0]) / 620) + 30 * Math.sin((Math.min(1, Math.abs(x - NOC[0]) / 620)) * Math.PI) + 2.4 * Math.sin(t * 9 + i))] as V2);
const FES: Pc = { src: "vec-fiesta-1", px: 506, py: 1150, ph: 432, d: D, base: true };
const pula = (t: number, k = 0) => Math.abs(Math.sin(((t - T5) / 0.3) * Math.PI + k));
const B4c: Shot = {
  a: T5, b: T6, focus: 10, fade: 0.1, desf: () => 0,
  cam: [KV(T5, ver(OBR, [570, 616], D, 1.34), 0), KV(T5 + 0.12, ver(OBR, [568, 622], D, 1.32), 0, "l"), KV(T5 + 0.6, ver(OBR, [528, 762], D, 0.98), -0.8, "io"), KV(T6 + 0.3, ver(OBR, [528, 766], D, 1.03), 0.6, "l")],
  layers: [...fundo(OBR), sombra(OBR, [NOC[0], 493], 130, {}, 0.8), L(OBR, { ...EST, px: NOC[0], py: 488, ph: 205, d: 26.35 }), fio(OBR, 26.3, HILO6, 10), tela(OBR, 26.25, <><Nudo no={() => NOC} de={0} e={15} lw={7} /><path d="M 548 494 C 556 474, 572 468, 578 456 C 586 448, 606 447, 614 457 C 622 468, 638 474, 646 494 Z" fill="#94775a" stroke="#4a3420" strokeWidth={3} strokeLinejoin="round" /><path d="M 566 484 q 8 -9 14 -4 M 600 470 q 9 -6 14 2 M 612 487 q 8 -7 14 -1" fill="none" stroke="#6b5138" strokeWidth={3} strokeLinecap="round" /></>),
    tela(OBR, D + 0.02, <><path d="M 640 1000 L 640 480" stroke="#3a2412" strokeWidth={15} strokeLinecap="round" /><path d="M 638 998 L 638 482" stroke="#8a5f36" strokeWidth={7} strokeLinecap="round" /><circle cx={640} cy={474} r={11} fill="#e0a637" stroke="#3a2412" strokeWidth={4} /></>),
    sombra(OBR, [640, 1002], 90), Hc(OBR, (w) => <Bandera p="MX" w={w} />, [640 + 106, 490 + 62], D + 0.018, 210, 126),
    sombra(OBR, [506, 1154], 560, { mv: (t) => ({ s: 1 - 0.18 * pula(t) }) }, 0.6),
    L(OBR, FES, { swap: troca([T5 + 0.3, "vec-fiesta-2"], [T5 + 0.6, "vec-fiesta-1"], [T5 + 0.9, "vec-fiesta-2"]), mv: mvp(OBR, (t) => ({ dy: -46 * pula(t) + 300 * (1 - outC(lin(t, T5, T5 + 0.3))), rot: 1.6 * Math.sin((t - T5) * 10) })) }),
    tela(OBR, D - 0.02, <Humo x={506} y={1150} t0={T5 + 0.28} ang={-90} abre={230} dist={260} r={36} dur={0.9} cor="214,180,134" o={0.6} />),
  ],
  hits: [], flash: [], linhas: false, atmos: { poeira: 18, raios: { x: 0.7, ang: 14, forca: 0.35 } },
};

// ---------- a noite: fogos, papel picado, confete, fumaça que cobre a troca ----------
const FESTA = ["#f2b81d", "#f3e7c8", "#5b8fd6", "#46a86a"];
const Fuegos: React.FC<{ xs: [number, number, number, number, number][] }> = ({ xs }) => { const t = useNow();
  return <>{xs.map(([t0, x, y, r, c], k) => { const p = lin(t, t0, t0 + 0.95), s = lin(t, t0 - 0.32, t0); if (s <= 0 || p >= 1) return null;
    if (p <= 0) return <path key={k} d={`M ${x - 26 * (1 - s)} ${y + 330 * (1 - s)} l ${-5} 46`} stroke="#ffe9b0" strokeWidth={5} strokeLinecap="round" opacity={0.8} />;
    const e = outC(p); return <g key={k} opacity={(1 - p) ** 0.7} strokeLinecap="round"><circle cx={x} cy={y} r={r * 0.9 * e} fill={FESTA[c]} opacity={0.16 * (1 - p)} />
      {Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * Math.PI * 2 + k, R = r * (i % 2 ? 1 : 0.72), g = 60 * p * p, x1 = x + Math.cos(a) * R * e, y1 = y + Math.sin(a) * R * e + g, z = Math.max(0, e - 0.3); return <g key={i}><line x1={x + Math.cos(a) * R * z} y1={y + Math.sin(a) * R * z + g * 0.6} x2={x1} y2={y1} stroke={FESTA[(c + (i % 2)) % 4]} strokeWidth={6 * (1 - p) + 1.5} /><circle cx={x1} cy={y1} r={5 * (1 - p) + 1} fill="#fff8e0" /></g>; })}</g>; })}</>; };
const Confeti: React.FC<{ n: number; k: number; r: number; de: number }> = ({ n, k, r, de }) => { const t = useNow();
  return <>{Array.from({ length: n }, (_, i) => { const v = 150 + 130 * r01(i, k), y = ((r01(i, k + 1) * 1300 + (t - de) * v) % 1300) + 60, x = r01(i, k + 2) * W + 26 * Math.sin(t * 2.4 + i); return <rect key={i} x={-r} y={-r * 0.6} width={2 * r} height={1.2 * r} fill={FESTA[i % 4]} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(t * 140 + i * 50).toFixed(0)}) scale(1 ${Math.cos(t * 8 + i).toFixed(2)})`} />; })}</>; };
const Picado: React.FC<{ y: number; fase: number }> = ({ y, fase }) => { const t = useNow(), yy = (x: number) => y + 90 * Math.sin((x / W) * Math.PI) + 7 * Math.sin(t * 2.6 + fase);
  return <><path d={`M ${[-60, 100, 260, 420, 580, 740, 900, 1084].map((x) => `${x} ${yy(x)}`).join(" L ")}`} fill="none" stroke="#24180e" strokeWidth={4} />{Array.from({ length: 9 }, (_, i) => { const x = -10 + i * 124, a = 9 * Math.sin(t * 4.2 + i * 0.8 + fase), c = FESTA[i % 4];
    return <g key={i} transform={`translate(${x} ${yy(x)}) rotate(${a.toFixed(1)}) skewX(${(a * 0.8).toFixed(1)})`}><path d="M -46 0 L 46 0 L 46 74 L 34.500 62 L 23 74 L 11.500 62 L 0 74 L -11.500 62 L -23 74 L -34.500 62 L -46 74 Z" fill={c} /><path d="M -46 0 L 46 0 L 46 10 L -46 10 Z" fill="rgba(0,0,0,.2)" />
      <g fill="rgba(12,10,28,.62)"><path d="M 0 18 L 11 32 L 0 46 L -11 32 Z" />{[-28, 28].map((v) => <circle key={v} cx={v} cy={32} r={7} />)}{[-34, -17, 0, 17, 34].map((v) => <circle key={v} cx={v} cy={54} r={3.2} />)}</g></g>; })}</>; };
const Nube: React.FC<{ t0: number }> = ({ t0 }) => { const t = useNow(), o = lin(t, t0, t0 + 0.24) * (1 - lin(t, t0 + 0.3, t0 + 0.72)); if (o <= 0) return null; const p = t - t0;
  return <g opacity={o}><defs><radialGradient id="nubeG"><stop offset="0" stopColor="#ddd2c2" /><stop offset=".6" stopColor="#c9bba8" stopOpacity=".96" /><stop offset="1" stopColor="#b6a692" stopOpacity="0" /></radialGradient></defs>
    {Array.from({ length: 20 }, (_, i) => <circle key={i} cx={120 + (i % 4) * 262 + 40 * Math.sin(i * 2.3) + 60 * p} cy={170 + Math.floor(i / 4) * 300 + 50 * Math.cos(i * 1.7) - 90 * p} r={(250 + 60 * r01(i, 9)) * (0.6 + 0.5 * outC(clamp(p / 0.4)))} fill="url(#nubeG)" />)}</g>; };
const TNUBE = T7 - 0.25;
const musica = (de: number, ate: number, par: [string, string], fase = 0): [number, string][] => { const xs: [number, string][] = []; for (let i = 0, t = de + fase; t < ate; t += 0.36, i++) xs.push([t, par[i % 2]]); return troca(...xs); };

// ---------- B5a · Tronaron los cañones ----------
const CAO: Pc = { src: "obj-canon", px: 452, py: 1236, ph: 350, d: D, base: true };
const recuo = (t: number) => (t < CAN ? 0 : outC(lin(t, CAN, CAN + 0.09)) * (1 - 0.45 * lin(t, CAN + 0.3, CAN + 1)));
const BOCA: V2 = mao(CAO, 0.97, 0.1);
const B5a: Shot = {
  a: T6, b: T7, focus: 10, fade: 0.14, desf: () => 0,
  cam: [KV(T6, ver(PLN, [400, 990], D, 1.42), -1), KV(CAN - 0.16, ver(PLN, [470, 960], D, 1.5), -1, "io"), KV(CAN, ver(PLN, [474, 958], D, 1.52), -1, "l"), KV(CAN + 0.3, ver(PLN, [566, 836], D, 0.98), 0.8, "o"), KV(T7 + 0.3, ver(PLN, [568, 834], D, 1.02), 0.8, "l")],
  layers: [...fundo(PLN), tela(PLN, 24, <Fuegos xs={[[CAN + 0.1, 640, 420, 150, 0]]} />), tela(PLN, 14, <Picado y={250} fase={0} />),
    sombra(PLN, [290, 1082], 420), L(PLN, { src: "vec-fila-2", px: 292, py: 1080, ph: 330, d: D + 0.03, base: true }, { to: CAN + 0.12, life: 1 }),
    L(PLN, { src: "vec-fiesta-1", px: 300, py: 1076, ph: 310, d: D + 0.03, base: true }, { from: CAN + 0.12, swap: troca([CAN + 0.34, "vec-fiesta-2"]), mv: mvp(PLN, (t) => ({ dy: -40 * Math.abs(Math.sin((t - CAN - 0.12) * 9)) })) }),
    sombra(PLN, [500, 1230], 560, {}, 0.75),
    L(PLN, CAO, { mv: mvp(PLN, (t) => ({ dx: -84 * recuo(t), rot: -4 * recuo(t) * (1 - lin(t, CAN + 0.1, CAN + 0.35)) })) }),
    // o pavio aceso, e o estampido para o céu
    tela(PLN, D - 0.02, <Pavio />),
    Hc(PLN, brilho("255,214,130"), BOCA, D - 0.03, 760, 760, { from: CAN, to: CAN + 0.12 }),
    tela(PLN, D - 0.04, <><Humo x={BOCA[0]} y={BOCA[1]} t0={CAN} ang={-30} abre={60} dist={330} r={92} dur={1.2} n={22} cor="222,206,184" /><Humo x={BOCA[0] - 330} y={BOCA[1] + 150} t0={CAN + 0.02} ang={-100} abre={90} dist={120} r={40} dur={0.8} n={8} cor="222,206,184" /></>),
    tela(PLN, DF - 0.6, <Nube t0={TNUBE} />),
  ],
  hits: [CAN], flash: [], linhas: false, atmos: { poeira: 16 },
};
function Pavio() { const t = useNow(); if (t > CAN + 0.02) return null; const [x, y] = mao(CAO, 0.385, 0.35);
  return <g>{Array.from({ length: 9 }, (_, i) => { const a = i * 0.7 + Math.floor(t * 30) * 1.9, r = 12 + 26 * r01(i, Math.floor(t * 30)); return <line key={i} x1={x} y1={y} x2={x + Math.cos(a) * r} y2={y - Math.abs(Math.sin(a)) * r} stroke={i % 2 ? "#fff3c4" : "#ffc24a"} strokeWidth={4} strokeLinecap="round" />; })}<circle cx={x} cy={y} r={9 + 3 * Math.sin(t * 60)} fill="#fff6d8" /></g>; }

// ---------- B5b · o baile: giram no compasso de 0,36 s, e a câmera gira com eles ----------
const COMP = 0.36, BAP = 512, BASE = 1262, ROD = (t: number) => (t - T7) * 2.5 - 0.5; // ângulo da roda pela praça
const passo = (t: number) => ({ x: 520 + 92 * Math.sin(ROD(t)), y: BASE + 30 * Math.cos(ROD(t)), s: 1 + 0.06 * Math.cos(ROD(t)) });
const Giro: React.FC<{ w: number; h: number }> = ({ w, h }) => { const t = useNow() - T7 + 0.1, n = Math.floor(t / COMP), p = t / COMP - n;
  const sx = p < 0.24 ? 0.5 + 0.54 * outC(p / 0.24) : p > 0.82 ? 1.02 - 0.52 * ((p - 0.82) / 0.18) ** 2 : 1.04 - 0.02 * p, dy = -Math.sin(Math.PI * p) * h * 0.06, r = (n % 2 ? 1 : -1) * 4.5 * Math.sin(Math.PI * p);
  return <div style={{ width: w, height: h, position: "relative", transform: `translateY(${dy}px) rotate(${r}deg) scale(${sx}, ${1 + 0.03 * Math.sin(Math.PI * p)})`, transformOrigin: "50% 96%" }}>{[1, 2].map((k) => <Img key={k} src={img(`par-baila-${k}`)} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h, opacity: (n % 2) + 1 === k ? 1 : 0 }} />)}</div>; };
const mvB = (t: number): Mv => { const p = passo(t); return { dx: p.x - 520, dy: p.y - BASE, s: p.s }; };
const camB = (): Key[] => { const ks: Key[] = [], zoom = kf([T7, 0.87], [ENOR + 0.04, 0.9], [ENOR + 0.5, 1.24], [T_SUENO, 1.38]), alto = kf([T7, 700], [ENOR + 0.04, 700], [ENOR + 0.5, 976], [T_SUENO, 990]), seg = kf([T7, 0.35], [ENOR - 0.1, 0.45], [ENOR + 0.4, 1]), rol = kf([T7, -1], [ENOR, 0.6], [ENOR + 0.5, -2.2], [T_SUENO, 2.4]);
  for (let t = T7; t < T_SUENO + 0.12; t += 0.1) ks.push(KV(t, ver(PLN, [520 + (passo(t - 0.06).x - 520) * seg(t), alto(t)], D, zoom(t)), rol(t), ks.length ? "l" : undefined)); return ks; };
const PW = largura({ src: "par-baila-1", px: 0, py: 0, ph: BAP, d: D });
const B5b: Shot = {
  a: T7, b: T_SUENO, focus: 10, fade: 0.07, desf: () => 0,
  cam: camB(),
  layers: [...fundo(PLN), tela(PLN, 24, <Fuegos xs={[[T7 + 0.4, 740, 380, 150, 2], [T7 + 0.95, 830, 520, 120, 0], [ENOR + 0.35, 400, 560, 150, 3], [ENOR + 0.75, 690, 520, 170, 0], [ENOR + 1.05, 470, 470, 150, 2]]} />),
    tela(PLN, 14, <Picado y={250} fase={0} />), tela(PLN, 10.5, <Confeti n={26} k={3} r={6} de={T7} />),
    Hc(PLN, brilho("255,160,60"), [1000, 760], 20, 420, 420),
    sombra(PLN, [236, 1092], 330), L(PLN, { src: "musicos-1", px: 232, py: 1090, ph: 322, d: D + 0.04, base: true }, { swap: musica(T7, T_SUENO, ["musicos-2", "musicos-1"], 0.18), mv: mvp(PLN, (t) => ({ rot: 2.4 * Math.sin(((t - T7) / COMP) * Math.PI), dy: -9 * Math.abs(Math.sin(((t - T7) / COMP) * Math.PI)) })) }),
    sombra(PLN, [812, 1082], 380, { mv: (t) => ({ s: 1 - 0.2 * Math.abs(Math.sin(((t - T7) / COMP) * Math.PI)) }) }), L(PLN, { src: "vec-fiesta-2", px: 812, py: 1078, ph: 282, d: D + 0.035, base: true }, { swap: musica(T7, T_SUENO, ["vec-fiesta-1", "vec-fiesta-2"], 0.36), mv: mvp(PLN, (t) => ({ dy: -44 * Math.abs(Math.sin(((t - T7) / COMP) * Math.PI)) })) }),
    // poça de luz que anda com eles
    Hc(PLN, brilho("255,184,92"), [520, BASE + 4], CH - 0.015, 760, 190, { mv: mvp(PLN, mvB) }),
    sombra(PLN, [520, BASE], 420, { mv: mvp(PLN, (t) => { const m = mvB(t); return { ...m, s: (m.s ?? 1) * (0.86 + 0.14 * Math.cos(((t - T7 + 0.1) / COMP) * 2 * Math.PI)) }; }) }, 0.8),
    Hc(PLN, (w, h) => <Giro w={w} h={h} />, [520, BASE - BAP / 2], D, PW, BAP, { mv: mvp(PLN, mvB) }),
    tela(PLN, D - 0.02, <Humo x={520} y={BASE} t0={ENOR + 0.1} ang={-90} abre={240} dist={300} r={34} dur={1.1} n={16} cor="224,164,104" o={0.5} />),
    tela(PLN, 7.4, <Confeti n={11} k={11} r={9} de={T7} />), tela(PLN, DF - 0.6, <Nube t0={TNUBE} />),
  ],
  hits: [], flash: [], linhas: false, atmos: { poeira: 22 },
};

export const SHOTS_B: Shot[] = [B1, B2, B3, B4a, B4b, B4c, B5a, B5b];
export const SHOTS = SHOTS_B;
export const CARTOES_B: Cartao[] = [
  { src: "bartlett-p215", a: BAI + 0.02, b: BAI + 1.52, w: 430, titulo: "LIBRO DE 1854", sub: "«cañonazos y un gran baile»", rot: -2, lado: "e", foco: [0.45, 0.24] },
];
export const ROTULOS_B: Rotulo[] = [
  { a: FRON + 0.1, b: NADIE + 0.1, txt: "SOLO EN UN MAPA", cor: "branco" },
  { a: NOS, b: T3 - 0.05, txt: "NOS VAMOS TODOS", cor: "ouro" },
  { a: NOR, b: T5 + 0.32, txt: "¡AL NORTE!", cor: "verde" },
];

// SOM: em("problema") → tranco de corda grossa e um «ay»; o fio solto chicoteia no ar (seco, perto, forte)
// SOM: T_B → em("Si caía al") → corda de violão esticada que range, sobe quando ela puxa (baixo, contínuo)
// SOM: em("un mapa") → pontos de costura rápidos, tec-tec-tec (seco, perto, baixo)
// SOM: em("sur del pueblo") → o fio raspa telha e barro, da esquerda para a direita (áspero, médio)
// SOM: em("México se les iba") + 0,32 → sino pequeno, três badaladas que diminuem (claro, médio)
// SOM: em("iba otra vez") → madeira pesada arrastada na mesa, em dois trancos (grave, médio)
// SOM: T2 → T3: lamparina que range na corrente, grilos lá fora (longe, baixo); em("todos") → cinco mãos e um cacarejo curto
// SOM: em("marcarla") → nó apertado, couro (seco, perto); fim de em("la clavaron") → silêncio total, só o fio zumbindo fino
// SOM: em("al norte") → marretada na estaca com terra (forte, grave) e o fio chicoteando para longe
// SOM: em("Seguían en México") → gritos de festa, chapéus no ar (perto, alegre)
// SOM: em("Tronaron los") → pavio chiando; em("cañones") → canhão (forte, grave, eco na praça), fogos estalando longe
// SOM: em("hicieron un baile") → T_SUENO: violão e violino em compasso de 0,36 s, palmas e pés no tempo; corta seco em T_SUENO
