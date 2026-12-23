// ECS11, capítulo A (T_A → T_B): o ano para escolher e o silêncio do carimbo; os homens dos papéis; a carroça com a cama, a cobija e
// o galo cruzando o rio; o povoado que se levanta tijolo a tijolo; Sebastián e Dolores.
import "./medidas";
import React from "react";
import { Img } from "remotion";
import type { Key, Layer, Shot } from "./motor";
import type { Cartao } from "./cartoes";
import type { Rotulo } from "./rotulos";
import { Hc, KV, L, largura, mvs, ver } from "./pecas";
import type { Pc } from "./pecas";
import { CEN, CH, D, DF, Faixa, FONTES, fundo, Gv, img, Sello, some, sombra, treme, troca } from "./comum";
import { Bandera } from "./banderas";
import { em, fim, MARINO, q, T_A, T_B, U } from "./tempos";
import { lin, useNow } from "../vertical/camadas";
import type { Cena, V2 } from "../vertical/camadas";
import { clamp, outC } from "../vertical/kit";

// ---------- ferramentas do capítulo ----------
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const io = (p: number) => (p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2);
const mola = (t: number, t0: number, a: number) => (t < t0 ? 0 : a * Math.exp(-6.5 * (t - t0)) * Math.sin(21 * (t - t0)));
const passo = (t: number, per: number, k = 0) => (Math.floor(t / per + k) % 2 ? "2" : "1");
// folha do tamanho da pintura (1024×1536): tudo dentro dela se escreve em px da pintura
const Lz = (c: Cena, node: React.ReactNode, d: number, extra: Partial<Layer> = {}): Layer =>
  Hc(c, (w, h) => <div style={{ width: w, height: h, position: "relative" }}><div style={{ position: "absolute", left: 0, top: 0, width: 1024, height: 1536, transform: `scale(${w / 1024})`, transformOrigin: "0 0" }}>{node}</div></div>, [512, 768], d, 1024, 1536, extra);
const Im: React.FC<{ s: string; x: number; y: number; ph: number; rot?: number; o?: number; sx?: number; sy?: number; filtro?: string }> = ({ s, x, y, ph, rot = 0, o = 1, sx = 1, sy = 1, filtro }) => {
  const w = largura({ src: s, px: 0, py: 0, ph, d: 1 });
  return <Img src={img(s)} maxRetries={10} style={{ position: "absolute", left: x - w / 2, top: y - ph, width: w, height: ph, opacity: o, filter: filtro, transform: `rotate(${rot}deg) scale(${sx}, ${sy})`, transformOrigin: "50% 100%" }} />;
};
const Somb: React.FC<{ x: number; y: number; w: number; f?: number }> = ({ x, y, w, f = 0.5 }) =>
  <div style={{ position: "absolute", left: x - w / 2, top: y - w * 0.07, width: w, height: w * 0.14, borderRadius: "50%", background: `radial-gradient(ellipse, rgba(20,10,5,${f}), rgba(20,10,5,0) 70%)` }} />;
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1024} height={1536} viewBox="0 0 1024 1536" style={{ position: "absolute", inset: 0, overflow: "visible" }}>{children}</svg>;
// pó que levanta em t0 no ponto (x, y)
const Polvo: React.FC<{ x: number; y: number; t0: number; n?: number; r?: number; cor?: string; seed?: number }> = ({ x, y, t0, n = 9, r = 60, cor = "214,176,120", seed = 1 }) => {
  const t = useNow(), p = (t - t0) / 0.75; if (p <= 0 || p >= 1) return null;
  return <>{Array.from({ length: n }, (_, i) => { const lado = (i / (n - 1)) * 2 - 1, k = outC(p), s = r * (0.35 + 0.9 * k) * (0.6 + 0.6 * r01(i, seed));
    return <div key={i} style={{ position: "absolute", left: x + lado * r * (0.8 + 2.2 * k) - s, top: y - r * (0.15 + 0.7 * k * r01(i, seed + 2)) - s, width: 2 * s, height: 2 * s, borderRadius: "50%", background: `radial-gradient(circle, rgba(${cor},.75), rgba(${cor},0) 68%)`, opacity: (1 - p) * 0.9 }} />; })}</>;
};
// as três pessoas da fila, cada uma no seu tempo: recorte de vec-fila-1/-2 (mesma caixa)
const CORTES = [0, 0.295, 0.655, 1], FW3 = 1205 / 978;
type Pessoa = { muda?: number; dy?: (t: number) => number; dx?: (t: number) => number; rot?: (t: number) => number };
const Fila: React.FC<{ x: number; y: number; ph: number; ps: Pessoa[] }> = ({ x, y, ph, ps }) => {
  const t = useNow(), w = ph * FW3;
  return <>{ps.map((p, i) => { const a = CORTES[i] * w, b = CORTES[i + 1] * w, dx = p.dx?.(t) ?? 0, dy = p.dy?.(t) ?? 0;
    return <React.Fragment key={i}><Somb x={x + (a + b) / 2 + dx} y={y - 4} w={150} f={0.5 * clamp(1 + dy / 300)} />
      <div style={{ position: "absolute", left: x + a, top: y - ph, width: b - a, height: ph, overflow: "hidden", transformOrigin: "50% 100%", transform: `translate(${dx}px, ${dy}px) rotate(${(p.rot?.(t) ?? 0) + 0.7 * Math.sin(t * 2.3 + i * 2)}deg) scaleY(${1 + 0.006 * Math.sin(t * 5 + i * 1.7)})` }}>
        <Img src={img(t >= (p.muda ?? 1e9) ? "vec-fila-2" : "vec-fila-1")} maxRetries={10} style={{ position: "absolute", left: -a, top: 0, width: w, height: ph }} />
      </div></React.Fragment>; })}</>;
};

// ---------- A1 · un año para escoger · el silencio · ESTADOUNIDENSE ----------
// sala pequena: as fatias do fundo ficam perto umas das outras (a 40 a emenda da estante aparecia solta na parede)
const OFI: Cena = { ...CEN("cen-oficina-48"), ds: [12.5, 12.4, 12.3, CH, CH] }, OFI2: Cena = { ...OFI, h: OFI.h * 1.9 };
const T_RELOJ = q(em("un año", 0) - 0.05), T_REGLA = q(em("Y la regla") - 0.08), T_CALLA = q(em("si te quedabas") - 0.1), T_PAPEL = q(em("Pero llegaron") - 0.06);
const GOLPE = em("estadounidense") + 0.1, TUM = [-1.2, -0.84, -0.48].map((d) => em("Pero llegaron") + d);
const FX = 110, FY = 1310, FH = 480;
const FUNC: Pc = { src: "func-1", px: 840, py: 1092, ph: 330, d: D, flip: true, base: true };
// o relógio da parede: tampa os ponteiros pintados e corre um ano
const Reloj: React.FC = () => {
  const t = useNow(), u = lin(t, em("un año"), T_REGLA), g = 25 + 360 * 11 * io(u);
  const pont = (a: number, l: number, e: number) => <line x1={0} y1={0} x2={l * Math.sin((a * Math.PI) / 180)} y2={-l * Math.cos((a * Math.PI) / 180)} stroke="#1c140d" strokeWidth={e} strokeLinecap="round" />;
  return <Svg><g transform="translate(741 254)"><defs><radialGradient id="cara"><stop offset="0" stopColor="#c9bda6" /><stop offset="1" stopColor="#a4967e" /></radialGradient></defs>
    <circle r={82} fill="url(#cara)" />{Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={-76} x2={0} y2={-66} transform={`rotate(${i * 30})`} stroke="#2a2018" strokeWidth={i % 3 ? 2.4 : 4.5} />)}
    {[3, 2, 1].map((k) => <g key={k} opacity={0.12 * (u > 0 && u < 1 ? 1 : 0)}>{pont(g - k * 16, 64, 6)}</g>)}{pont(305 + g / 12, 42, 6.5)}{pont(g, 64, 4.5)}<circle r={6} fill="#1c140d" /></g></Svg>;
};
const MESES = ["ENERO", "FEBRERO", "MARZO", "ABRIL", "MAYO", "JUNIO", "JULIO", "AGOSTO", "SEPT.", "OCTUBRE", "NOV.", "DIC."];
const Hojas: React.FC = () => {
  const t = useNow();
  return <>{MESES.map((m, i) => { const a = T_RELOJ + 0.03 + i * 0.075, p = (t - a) / 0.85; if (p <= 0 || p >= 1) return null;
    const x = 585 + 300 * ((i * 0.38) % 1) + 34 * Math.sin(p * 6 + i), y = -60 + 800 * (p * 0.72 + p * p * 0.28), s = 0.85 + 0.5 * r01(i, 4);
    return <div key={m} style={{ position: "absolute", left: x - 40, top: y - 46, width: 80, height: 92, background: "#f1e7cf", borderRadius: 3, boxShadow: "0 8px 14px rgba(0,0,0,.45)", transform: `perspective(500px) rotateX(${40 * Math.sin(p * 7 + i)}deg) rotateY(${46 * Math.sin(p * 5 + i * 2)}deg) rotate(${-24 + 48 * r01(i, 2) + 40 * p}deg) scale(${s})`, textAlign: "center", fontFamily: "Baloo", fontWeight: 800, color: "#33261a" }}>
      <div style={{ background: MARINO, color: "#f3e7c8", fontSize: 13.5, lineHeight: "22px", height: 21 }}>{m}</div><div style={{ fontSize: 48, lineHeight: "74px" }}>{[31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][i]}</div></div>; })}</>;
};
// dias e noites passando pela janela
const DiaNoche: React.FC = () => { const t = useNow(), u = lin(t, em("un año"), T_REGLA), k = u > 0 && u < 1 ? 0.5 - 0.5 * Math.cos(t * 26) : 0;
  return <div style={{ position: "absolute", inset: 0, background: "#0b1530", opacity: 0.34 * k }} />; };
// a mosca do silêncio: o único barulho da sala
const MOSCA: [number, number, number][] = [[T_CALLA - 0.3, 150, 850], [T_CALLA + 0.25, 300, 905], [T_CALLA + 0.55, 470, 858], [T_CALLA + 0.85, 640, 900], [T_CALLA + 1.12, 742, 846], [GOLPE - 0.02, 752, 838], [GOLPE + 0.35, 560, 560]];
const Mosca: React.FC = () => {
  const t = useNow(); let i = 1; while (i < MOSCA.length - 1 && t > MOSCA[i][0]) i++;
  const [a, x0, y0] = MOSCA[i - 1], [b, x1, y1] = MOSCA[i], u = io(lin(t, a, b)), x = x0 + (x1 - x0) * u + 9 * Math.sin(t * 19), y = y0 + (y1 - y0) * u - 26 * Math.sin(u * Math.PI) + 7 * Math.sin(t * 27);
  return <Svg><g transform={`translate(${x} ${y}) rotate(${20 * Math.sin(t * 13)})`}><ellipse cx={-1} cy={-4.5} rx={3.2} ry={6 * Math.abs(Math.sin(t * 95)) + 1.5} fill="rgba(235,240,255,.75)" stroke="rgba(30,25,20,.5)" strokeWidth={0.6} /><ellipse rx={5.4} ry={3.4} fill="#17120e" /><circle cx={5} cy={-0.4} r={2.4} fill="#17120e" /></g></Svg>;
};
// o carimbo gigante cai três vezes: tum, tum, tum
const SELLOS: [number, number, number][] = [[200, 1004, -9], [398, 1088, 6], [606, 1000, -7]];
const Tums: React.FC = () => {
  const t = useNow();
  return <>{SELLOS.map(([x, y, r], i) => { const a = TUM[i];
    const p = lin(t, a - 0.13, a), s = lin(t, a + 0.06, a + 0.26), dy = -(1 - p * p) * 620 - s * s * 760;
    return <React.Fragment key={i}>
      <div style={{ position: "absolute", left: x - 135, top: y - 22 }}><Sello w={270} h={44} txt="ESTADOUNIDENSE" from={a} cor={MARINO} rot={r} /></div>
      {t > a - 0.13 && s < 1 ? <Im s="obj-sello" x={x} y={y + 30 + dy} ph={330} rot={r * 0.5} /> : null}
      <Polvo x={x} y={y + 20} t0={a} r={34} n={7} cor="235,225,205" seed={i + 3} /></React.Fragment>; })}</>;
};
const cae = (t0: number) => (t: number) => { const p = lin(t, t0 - 0.3, t0); return p < 1 ? -(1 - p * p) * 760 : -Math.abs(mola(t, t0, 20)); };
const cenaOfi = (): Layer[] => [...fundo(OFI),
  Lz(OFI, <Reloj />, 12.49),
  sombra(OFI, [812, 1272], 470, {}, 0.7),
  Gv(OFI, FUNC, T_A, 1, { shadow: false, swap: troca([T_A, "func-2"], [T_A + 0.45, "func-1"], [T_REGLA - 0.2, "func-2"], [em("rarísima") - 0.12, "func-1"], [GOLPE, "func-2"]),
    mv: (t) => { const inc = outC(lin(t, em("rarísima") - 0.12, em("rarísima") + 0.3)) * (1 - lin(t, GOLPE - 0.32, GOLPE - 0.2)), arma = outC(lin(t, GOLPE - 0.3, GOLPE - 0.06)) * (t < GOLPE ? 1 : 0);
      return { rot: -5 * inc + 3 * arma, dx: -26 * inc, dy: -22 * arma + mola(t, GOLPE, 16) + mola(t, T_REGLA + 0.1, 8) + mola(t, T_A + 0.12, 10) }; } }),
  L(OFI, { src: "obj-escritorio-1850", px: 825, py: 1272, ph: 194, d: DF, base: true }, { mv: (t) => ({ dy: -Math.abs(mola(t, GOLPE, 12)) }) }),
  Lz(OFI, <><Fila x={FX} y={FY} ph={FH} ps={[0, 1, 2].map((i) => ({ muda: TUM[i], dy: (t) => cae(T_A + 0.16 + i * 0.13)(t) + (t > TUM[i] ? 0 : 0) - Math.abs(mola(t, GOLPE + i * 0.03, 12)), dx: (t) => mola(t, TUM[i], 12), rot: (t) => mola(t, TUM[i], i % 2 ? -7 : 7) }))} />
    {[0, 1, 2].map((i) => <Polvo key={i} x={FX + [80, 280, 490][i]} y={FY} t0={T_A + 0.16 + i * 0.13} r={42} n={7} cor="205,190,165" seed={i} />)}<Tums /><Mosca /></>, DF - 0.05),
];
const A1: Shot = {
  a: T_A, b: T_RELOJ, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T_A, ver(OFI, [556, 780], D, 0.82)), KV(T_RELOJ - 0.28, ver(OFI, [556, 785], D, 0.86), 0, "l"), KV(T_RELOJ, ver(OFI, [600, 640], D, 1.05), 0, "i")],
  layers: cenaOfi(), atmos: { poeira: 14, raios: { x: 0.14, ang: -22, forca: 0.4 } },
};
const A1r: Shot = {
  a: T_RELOJ, b: T_REGLA, focus: 10, fade: 0.1, desf: () => 0,
  cam: [KV(T_RELOJ, ver(OFI2, [735, 520], 12.5, 1)), KV(T_RELOJ + 0.26, ver(OFI2, [740, 338], 12.5, 1), 0, "o"), KV(T_REGLA, ver(OFI2, [740, 325], 12.5, 1.09), 0, "l")],
  layers: [...fundo(OFI2), Lz(OFI2, <Reloj />, 12.49), Lz(OFI2, <DiaNoche />, 12.1), Lz(OFI2, <Hojas />, 12)],
};
const A1b: Shot = {
  a: T_REGLA, b: T_CALLA, focus: 10, fade: 0.1, desf: () => 0,
  cam: [KV(T_REGLA, ver(OFI, [745, 930], D, 1.28)), KV(em("era rarísima") - 0.1, ver(OFI, [755, 925], D, 1.36), 0, "l"), KV(em("rarísima") + 0.12, ver(OFI, [806, 890], D, 1.82), -1.5, "io"), KV(T_CALLA, ver(OFI, [802, 888], D, 1.92), -1.5, "l")],
  layers: cenaOfi(), atmos: { poeira: 14, raios: { x: 0.14, ang: -22, forca: 0.4 } },
};
const A1c: Shot = {
  a: T_CALLA, b: T_PAPEL, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T_CALLA, ver(OFI, [205, 922], D, 2)), KV(T_CALLA + 0.22, ver(OFI, [215, 922], D, 2), 0, "l"), KV(T_CALLA + 0.85, ver(OFI, [600, 922], D, 2), 0, "l"), KV(T_CALLA + 1.12, ver(OFI, [775, 890], D, 2), 0, "o"), KV(GOLPE - 0.04, ver(OFI, [778, 888], D, 2.08), 0, "l"),
    KV(GOLPE + 0.14, ver(OFI, [770, 945], D, 1.42), 0, "o"), KV(TUM[0] - 0.4, ver(OFI, [765, 940], D, 1.48), 0, "l"), KV(TUM[0] - 0.08, ver(OFI, [406, 945], D, 1.05), 0, "io"), KV(T_PAPEL, ver(OFI, [406, 950], D, 1.09), 0, "l")],
  layers: cenaOfi(), hits: [GOLPE], flash: [], linhas: false, atmos: { poeira: 16, raios: { x: 0.14, ang: -22, forca: 0.4 } },
};

// ---------- A2 · hombres con papeles ----------
const OBR = CEN("cen-obra"), RIO = CEN("cen-rio");
// o rio é uma folha só, sem fatias: nelas a copa das árvores tinha um contorno escuro e aparecia duas vezes
const fundoRio = (): Layer[] => [FONTES, Lz(RIO, <Img src={img("cen-rio.jpg")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1024, height: 1536 }} />, CH)];
const T_VEC = q(em("Y sesenta vecinos") - 0.1), QUITA = em("quitarles"), TIERRA = em("tierra.", 1);
const Papeles: React.FC<{ n: number; y0: number; y1: number; seed: number; esc?: number }> = ({ n, y0, y1, seed, esc = 1 }) => {
  const t = useNow();
  return <Svg>{Array.from({ length: n }, (_, i) => { const a = T_PAPEL - 0.45 + 1.9 * r01(i, seed), T = 0.75 + 0.4 * r01(i, seed + 1), p = (t - a) / T; if (p <= 0) return null;
    const u = Math.min(1, p), xf = 60 + 940 * r01(i, seed + 2), yf = y0 + (y1 - y0) * r01(i, seed + 3), x = xf + (1 - u) * 620, y = yf - (1 - u) * (900 + 200 * r01(i, seed + 5)) + 34 * Math.sin(u * 9 + i) * (1 - u), pousa = u >= 1;
    const g = (r01(i, seed + 4) - 0.5) * 70 + (1 - u) * 300, sy = pousa ? 0.42 : 0.35 + 0.65 * Math.abs(Math.cos(u * 8 + i)), s = esc * (0.85 + 0.35 * r01(i, seed + 6));
    return <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s} ${s * sy}) rotate(${g.toFixed(1)})`}>{pousa ? <rect x={-22} y={-24} width={48} height={64} fill="rgba(25,12,4,.35)" /> : null}<rect x={-24} y={-32} width={48} height={64} fill="#efe4c8" stroke="#6b5433" strokeWidth={1.6} />
      {[-22, -13, -4, 5, 14].map((k) => <line key={k} x1={-17} x2={k === 14 ? 4 : 17} y1={k} y2={k} stroke="#6a5a45" strokeWidth={2} />)}<circle cx={11} cy={23} r={5} fill={MARINO} /></g>; })}</Svg>;
};
const empuja = (t: number) => outC(lin(t, QUITA - 0.05, QUITA + 0.2)) + outC(lin(t, TIERRA - 0.05, TIERRA + 0.2));
const Bando: React.FC = () => { const t = useNow(), p = outC(lin(t, T_PAPEL - 0.05, T_PAPEL + 0.85)), x = 1250 - 340 * p - 30 * empuja(t), y = 1275, b = t < T_PAPEL + 0.85 ? Math.abs(Math.sin(t * 13)) : Math.abs(Math.sin(t * 9)) * 0.5;
  return <><Somb x={x} y={y} w={470} /><Im s="bando-b-1" x={x} y={y - 12 * b} ph={450} rot={-1.6 * empuja(t) + 1.4 * Math.sin(t * 13)} /></>; };
const recua = (i: number) => (t: number) => -40 * outC(lin(t, QUITA + i * 0.05, QUITA + 0.25 + i * 0.05)) - 34 * outC(lin(t, TIERRA + i * 0.05, TIERRA + 0.25 + i * 0.05));
const A2: Shot = {
  a: T_PAPEL, b: T_VEC, focus: 10, fade: 0, desf: () => 0, tone: "saturate(.62) brightness(.88) contrast(1.06)",
  cam: [KV(T_PAPEL, ver(OBR, [720, 905], D, 1.24), 1), KV(em("papeles") - 0.05, ver(OBR, [690, 905], D, 1.3), 1, "l"), KV(QUITA + 0.12, ver(OBR, [522, 815], D, 0.86), 0, "io"), KV(T_VEC, ver(OBR, [520, 815], D, 0.89), -0.6, "l")],
  layers: [...fundo(OBR), Lz(OBR, <Papeles n={30} y0={1120} y1={1250} seed={5} esc={0.85} />, D + 0.02),
    Lz(OBR, <><Fila x={150} y={1270} ph={430} ps={[0, 1, 2].map((i) => ({ muda: 0, dx: recua(i), dy: (t) => -Math.abs(mola(t, QUITA + i * 0.05, 18)) - Math.abs(mola(t, TIERRA + i * 0.05, 18)), rot: (t) => -3 * outC(lin(t, T_PAPEL + 0.3, T_PAPEL + 0.7)) + mola(t, QUITA + i * 0.05, -4) }))} /><Bando /></>, D),
    Lz(OBR, <Papeles n={22} y0={1310} y1={1480} seed={11} esc={1.15} />, DF),
    Lz(OBR, <div style={{ position: "absolute", inset: -200, background: "linear-gradient(rgba(40,70,125,.34), rgba(40,60,100,.16))" }} />, DF - 0.3),
    Lz(OBR, <Papeles n={4} y0={1650} y1={1800} seed={23} esc={2.2} />, DF - 0.5)],
  atmos: { poeira: 16 },
};

// ---------- A3 · la cama, la cobija y el gallo ----------
const T_CARGA = q(em("Cargaron la cama") - 0.08), T_RIO = q(em("cruzaron el río") - 0.02), T_ORILLA = q(em("seguía siendo México") - 0.1);
const T_CAMA = em("cama", 1) + 0.1, T_COB = em("cobija") + 0.12, T_GAL = em("el gallo") + 0.2;
const MADERA = "#7d4d28", MADERA2 = "#a06a3a", CONT = "#2f1b0e";
// a cama de madeira: (0, 0) = o meio do estrado
const Cama: React.FC = () => (
  <g stroke={CONT} strokeWidth={4} strokeLinejoin="round">
    <path d="M -140 -190 L -140 60 M 230 -112 L 230 50" stroke={CONT} strokeWidth={20} /><path d="M -140 -186 L -140 58 M 230 -108 L 230 48" stroke={MADERA} strokeWidth={13} />
    <path d="M -185 -168 L -140 -205 L -140 -40 L -185 0 Z" fill={MADERA} />{[-0.33, -0.66].map((k) => <path key={k} d={`M ${-185 - 45 * k} ${-168 + 37 * k} L ${-185 - 45 * k} ${-37 * -k}`} strokeWidth={3} />)}
    <path d="M -180 -50 L -136 -88 L 226 -88 L 184 -50 Z" fill="#f3ead2" /><rect x={-181} y={-51} width={366} height={46} rx={14} fill="#e4d6b4" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-150 + i * 38} -46 L ${-150 + i * 38} -10`} stroke="#6f8bb0" strokeWidth={4} opacity={0.75} />)}
    <path d="M -168 -62 q -8 -44 28 -46 l 56 0 q 22 6 8 42 q -46 16 -92 4 Z" fill="#fbf5e4" /><path d="M -150 -78 q 26 12 54 4" fill="none" strokeWidth={2.4} opacity={0.5} />
    <path d="M 185 -84 L 230 -120 L 230 -34 L 185 0 Z" fill={MADERA} /><rect x={-190} y={-12} width={382} height={26} rx={5} fill={MADERA2} /><path d="M -176 -3 L 176 -3" stroke="#c48f58" strokeWidth={3} />
    {([[-187, -182], [187, -100]] as V2[]).map(([x, y]) => <g key={x}><rect x={x - 10} y={y} width={20} height={-y + 64} rx={4} fill={MADERA2} /><circle cx={x} cy={y - 7} r={12} fill={MADERA2} /></g>)}
  </g>
);
// a cobija de lã, a mesma dos dois: estendida sobre o colchão, caindo pela frente
const Cobija: React.FC = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M -92 -92 Q 30 -106 176 -92 Q 168 -66 158 -52 Q 166 0 154 44 Q 128 58 104 42 Q 78 60 50 45 Q 22 60 -6 45 Q -36 60 -62 44 Q -88 54 -112 40 Q -98 -8 -110 -52 Q -104 -74 -92 -92 Z" fill="#efe5cb" stroke={CONT} strokeWidth={4} />
    <path d="M -110 -52 Q 24 -62 158 -52" fill="none" stroke="#b69d6f" strokeWidth={4} opacity={0.8} />
    <path d="M -106 22 Q 24 34 157 24 M -105 31 Q 24 43 156 33" fill="none" stroke="#8a6a3c" strokeWidth={4} opacity={0.75} />
    {[-70, -22, 26, 70, 118].map((x, i) => <path key={x} d={`M ${x} -48 Q ${x + (i % 2 ? 11 : -9)} -10 ${x + 3} 40`} fill="none" stroke="#c3ab7e" strokeWidth={5} opacity={0.65} />)}
    {Array.from({ length: 17 }, (_, i) => <path key={i} d={`M ${-106 + i * 16} ${46 + (i % 2) * 5} l ${i % 3 - 1} 14`} stroke="#d8c69c" strokeWidth={4} />)}
  </g>
);
// carroça inteira em (x, y = chão), 300 px de altura; ang = giro da roda; cai = as três coisas caem na palavra
const CPH = 300, CW3 = (CPH * 1362) / 938;
type Car = { x: number; y: number; ang: number; anda?: boolean; cai?: boolean; buey?: boolean; seb?: boolean; gallo: [number, string][] };
const Carreta: React.FC<Car> = ({ x, y, ang, anda, cai: cc, buey = true, seb = true, gallo }) => {
  const t = useNow(), k = cc ? mola(t, T_CAMA, 0.11) + mola(t, T_COB, 0.045) + mola(t, T_GAL, 0.13) : 0, inc = anda ? 1.5 * Math.sin(t * 6.1) : cc ? mola(t, T_CAMA, -2.2) + mola(t, T_GAL, 3) : 0, bob = anda ? -4 * Math.abs(Math.sin(t * 6.1)) : 0;
  const cama = (t0: number, dur: number, alto: number) => { if (!cc) return 0; const p = lin(t, t0 - dur, t0); return -(1 - p * p) * alto; };
  const vC = !cc || t > T_CAMA - 0.36, vB = !cc || t > T_COB - 0.36, vG = !cc || t > T_GAL - 0.44, ar = cc ? 1 - lin(t, T_COB - 0.02, T_COB + 0.08) : 0, sB = 1 + 0.42 * ar + (cc ? mola(t, T_COB, -0.22) : 0);
  let g = gallo[0][1]; for (const [a, s] of gallo) if (t >= a) g = s;
  const cx = x - 74, cy = y - CPH + 22, hub: V2 = [x - CW3 / 2 + 0.262 * CW3, y - CPH + 0.733 * CPH], r = 0.24 * CPH, pp = passo(t, 0.26), pb = passo(t, 0.26, 0.5);
  const salto = cc ? -Math.abs(mola(t, T_CAMA, 12)) - Math.abs(mola(t, T_GAL, 14)) : anda ? -3 * Math.abs(Math.sin(t * 12)) : 0, desB = cc ? (t > T_GAL ? "2" : t > T_CAMA ? "2" : "1") : anda ? pp : "1", desS = cc ? (t > T_GAL ? "1" : t > T_COB ? "2" : t > T_CAMA ? "2" : "1") : anda ? pb : "1";
  return <>
    <div style={{ position: "absolute", inset: 0, transformOrigin: `${x}px ${y}px`, transform: `translateY(${bob}px) rotate(${inc}deg) scale(${1 + 0.4 * k}, ${1 - k})` }}>
      {vC ? <Svg><g transform={`translate(${cx} ${cy + cama(T_CAMA, 0.36, 950)}) rotate(${-2 + (cc ? 16 * (1 - lin(t, T_CAMA - 0.36, T_CAMA)) : 0)}) scale(.85)`}><Cama /></g></Svg> : null}
      <Im s="obj-carreta" x={x} y={y} ph={CPH} />
      <div style={{ position: "absolute", left: hub[0] - r, top: hub[1] - r, width: 2 * r, height: 2 * r, borderRadius: "50%", overflow: "hidden", transform: `rotate(${ang}rad)` }}><Img src={img("obj-carreta")} maxRetries={10} style={{ position: "absolute", left: -(hub[0] - r - (x - CW3 / 2)), top: -(hub[1] - r - (y - CPH)), width: CW3, height: CPH }} /></div>
      {vB ? <Svg><g transform={`translate(${cx} ${cy - 2 + cama(T_COB, 0.36, 820)}) rotate(${-2 + 9 * ar * Math.sin(t * 17)}) scale(${0.85 * (1 + 0.12 * ar)} ${0.85 * sB})`}><Cobija /></g></Svg> : null}
      {vG ? <Im s={g} x={x + 101} y={cy - 82 + cama(T_GAL, 0.44, 900)} ph={170} rot={cc ? 24 * (1 - lin(t, T_GAL - 0.44, T_GAL)) * Math.sin(t * 24) + mola(t, T_GAL, 9) : -inc * 0.8} /> : null}
    </div>
    {buey ? <Im s={`buey-${desB}`} x={x + 292} y={y + 4 + salto} ph={280} rot={anda ? 0.7 * Math.sin(t * 12) : 0} /> : null}
    {seb ? <Im s={`seb-guia-${desS}`} x={x + 239} y={y + 16 + salto * 0.8} ph={370} rot={anda ? 1.1 * Math.sin(t * 12 + 1) : cc ? mola(t, T_GAL, 5) : 0} /> : null}
  </>;
};
// A3a: a fila comprida contra o amanhecer, e os primeiros passando na nossa frente
const Siluetas: React.FC = () => { const t = useNow(), dx = 26 * (t - T_VEC);
  return <>{Array.from({ length: 8 }, (_, i) => { const x = 60 + i * 124 + dx + 18 * r01(i, 2), y = 913 + 4 * r01(i, 3), ph = 80 + 12 * r01(i, 5), s = `vec-carga-${passo(t, 0.25, i * 0.5)}`;
    return <React.Fragment key={i}><Im s={s} x={x} y={y - 1.5 * Math.abs(Math.sin(t * 12 + i))} ph={ph} filtro="brightness(.2) sepia(.6)" /><Im s={s} x={x} y={y + ph * 0.9} ph={ph * 0.9} sy={-1} o={0} /></React.Fragment>; })}</>; };
const Cerca: React.FC = () => { const t = useNow(), u = t - (T_VEC + 0.85), xv = 150 + 235 * Math.max(0, u), xd = 545 + 215 * Math.max(0, u), b = (k: number) => -9 * Math.abs(Math.sin(t * 12.5 + k));
  return <><Somb x={xv} y={1462} w={620} f={0.42} /><Im s={`vec-carga-${passo(t, 0.25)}`} x={xv} y={1462 + b(0)} ph={440} rot={0.8 * Math.sin(t * 12.5)} />
    <Somb x={xd} y={1480} w={230} /><Im s={`dol-camina-${passo(t, 0.25, 0.5)}`} x={xd} y={1480 + b(1.4)} ph={480} rot={1.2 * Math.sin(t * 12.5 + 1)} /></>; };
// quem está perto entra por baixo quando a câmera desce (antes disso só se veem os sessenta ao longe)
const Sube: React.FC = () => { const t = useNow(), p = io(lin(t, em("vecinos") + 0.15, em("a buscar") + 0.1)); return <div style={{ position: "absolute", inset: 0, transform: `translateY(${330 * (1 - p)}px)` }}><Cerca /></div>; };
const A3a: Shot = {
  a: T_VEC, b: T_CARGA, focus: 10, fade: 0.2, desf: () => 0,
  cam: [KV(T_VEC, ver(RIO, [560, 850], D, 1.95)), KV(em("vecinos") + 0.25, ver(RIO, [610, 845], D, 2.05), 0, "l"), KV(em("a buscar") + 0.1, ver(RIO, [690, 1035], D, 1.25), 0, "io"), KV(T_CARGA, ver(RIO, [735, 1035], D, 1.29), 0, "l")],
  layers: [...fundoRio(), Lz(RIO, <Siluetas />, D + 0.03), Lz(RIO, <Sube />, D)],
  atmos: { poeira: 22, raios: { x: 0.8, ang: 18, forca: 0.45 } },
};
const CX = 480, CY = 1385;
const A3b: Shot = {
  a: T_CARGA, b: T_RIO, focus: 10, fade: 0.14, desf: () => 0,
  cam: [KV(T_CARGA, ver(RIO, [640, 985], D, 1.15), 0.6), KV(T_CAMA - 0.1, ver(RIO, [584, 918], D, 1.01), 0.4, "io"), KV(T_COB + 0.05, ver(RIO, [580, 920], D, 1.03), 0, "l"), KV(T_GAL - 0.28, ver(RIO, [574, 924], D, 1.06), 0, "l"), KV(T_GAL + 0.02, ver(RIO, [CX + 101, 935], D, 1.85), -1, "io"), KV(T_RIO, ver(RIO, [CX + 101, 930], D, 1.98), -1, "l")],
  layers: [...fundoRio(), Lz(RIO, <><Somb x={CX - 90} y={CY + 2} w={420} f={0.6} /><Somb x={CX + 290} y={CY + 6} w={430} f={0.5} /><Carreta x={CX} y={CY} ang={0} cai gallo={[[0, "gallo-2"], [T_GAL + 0.03, "gallo-1"], [T_GAL + 0.15, "gallo-3"]]} />
    <Polvo x={CX - 100} y={CY} t0={T_CAMA} r={62} /><Polvo x={CX - 100} y={CY} t0={T_COB} r={34} seed={4} /><Polvo x={CX - 60} y={CY} t0={T_GAL} r={74} n={11} seed={7} /></>, D)],
  hits: [T_GAL], flash: [], linhas: false, atmos: { poeira: 22, raios: { x: 0.8, ang: 18, forca: 0.45 } },
};
// A3c: o rio. A linha d'água é um recorte da própria pintura por cima de tudo: esconde pernas e rodas até o eixo
const WL = 1136, RY = 1215, XR = (t: number) => 300 + 148 * (t - T_RIO) + 7 * Math.sin(t * 6.1), YR = (t: number) => RY - 34 * io(lin(t, em("del otro lado") + 0.55, T_ORILLA));
const onda = (x: number, t: number) => 3.4 * Math.sin(x / 34 + t * 3.1) + 2.2 * Math.sin(x / 15 - t * 4.7);
const Caravana: React.FC = () => { const t = useNow(), x = XR(t), y = YR(t);
  return <><Im s={`vec-carga-${passo(t, 0.26)}`} x={x - 455} y={y - 4 * Math.abs(Math.sin(t * 12))} ph={330} rot={0.8 * Math.sin(t * 12)} /><Carreta x={x} y={y} ang={(x - 300) / 72} anda gallo={[[0, "gallo-3"], [T_RIO + 1.15, "gallo-1"], [em("según ellos"), "gallo-3"]]} /></>; };
const Agua: React.FC = () => {
  const t = useNow(), x = XR(t), topo = Array.from({ length: 65 }, (_, i) => `${(i * 16).toFixed(0)}px ${(WL + onda(i * 16, t)).toFixed(1)}px`).join(", ");
  // onde algo entra na água: [x, meia largura, força do respingo]
  const E: [number, number, number][] = [[x - 104, 74, 1], [x + 170, 26, 0.5], [x + 262, 30, 0.6], [x + 400, 40, 1], [x + 300, 26, 0.7], [x - 610, 34, 0.4], [x - 440, 44, 0.4], [x - 285, 28, 0.4]];
  return <>
    <div style={{ position: "absolute", inset: 0, clipPath: `polygon(${topo}, 1024px 1536px, 0px 1536px)` }}><Img src={img("cen-rio.jpg")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1024, height: 1536 }} />
      <svg width={0} height={0} style={{ position: "absolute" }}><filter id="ondasA" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.011 0.085" numOctaves={2} seed={4} /><feDisplacementMap in="SourceGraphic" scale={30} xChannelSelector="R" yChannelSelector="G" /></filter></svg>
      <div style={{ position: "absolute", left: 0, top: WL, width: 1024, height: 190, overflow: "hidden", opacity: 0.46, filter: "url(#ondasA) brightness(.62)", maskImage: "linear-gradient(#000 25%, transparent 96%)", WebkitMaskImage: "linear-gradient(#000 25%, transparent 96%)" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1024, height: 1536, transformOrigin: "0 0", transform: `translate(${5 * Math.sin(t * 5)}px, ${WL}px) scale(1, -1)` }}><Caravana /></div></div>
    </div>
    <Svg>
      {E.map(([ex, w, f], i) => <g key={i} fill="none" strokeLinecap="round">{[0, 1, 2].map((k) => { const u = (t * 1.3 + k / 3 + r01(i, 1)) % 1; return <path key={k} d={`M ${ex - w * (1 + u * 0.9)} ${WL + 5 + 10 * u} q ${w * (1 + u * 0.9)} ${10 + 9 * u} ${2 * w * (1 + u * 0.9)} 0`} stroke="#fff3d2" strokeWidth={3.4 * (1 - u) + 0.6} opacity={0.85 * (1 - u)} />; })}
        <path d={`M ${ex - w} ${WL + 2 + onda(ex, t)} q ${w} 9 ${2 * w} 0`} stroke="#fffaea" strokeWidth={5} opacity={0.8} /></g>)}
      {E.flatMap(([ex, w, f], i) => Array.from({ length: Math.round(9 * f) }, (_, k) => { const u = (t * (1.6 + 0.5 * r01(k, i)) + r01(k, i + 9)) % 1, vx = (r01(k, i + 3) - 0.35) * 95, vy = 62 + 70 * r01(k, i + 5) * f, px = ex + w * (r01(k, i + 7) - 0.3) + vx * u, py = WL - (vy * 2.2 * u - vy * 2.4 * u * u);
        return <ellipse key={`${i}-${k}`} cx={px} cy={py} rx={2 + 2.6 * r01(k, i)} ry={3 + 3 * r01(k, i)} fill="#fff1cc" opacity={0.95 * (1 - u * u)} />; }))}
      {Array.from({ length: 26 }, (_, i) => { const u = Math.max(0, Math.sin(t * (2 + 2 * r01(i, 4)) + i * 2)); return <ellipse key={i} cx={40 + 950 * r01(i, 1)} cy={WL - 170 + 290 * r01(i, 2)} rx={9 + 15 * r01(i, 3)} ry={1.7} fill="#fff6d8" opacity={0.75 * u} />; })}
    </Svg>
  </>;
};
const A3c: Shot = {
  a: T_RIO, b: T_ORILLA, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T_RIO, ver(RIO, [XR(T_RIO) + 101, 765], D, 1.98), -1), KV(T_RIO + 0.36, ver(RIO, [XR(T_RIO + 0.36) + 101, 765], D, 1.92), -1, "l"), KV(T_RIO + 1.0, ver(RIO, [560, 820], D, 0.86), 0, "io"), KV(em("que según") - 0.05, ver(RIO, [590, 820], D, 0.88), 0, "l"), KV(em("según ellos") + 0.2, ver(RIO, [655, 850], D, 1.36), 0.8, "io"), KV(T_ORILLA, ver(RIO, [690, 850], D, 1.42), 0.8, "l")],
  layers: [...fundoRio(), Lz(RIO, <Caravana />, D), Lz(RIO, <Agua />, D - 0.03)],
  atmos: { poeira: 22, raios: { x: 0.8, ang: 18, forca: 0.45 } },
};

// ---------- A4 · seguía siendo México · levantaron un pueblo: La Mesilla ----------
const T_MURO = em("levantaron") - 0.1, T_PUEB = q(em("un pueblo") + 0.18), T_LLEGA = q(em("Ahí llegaron") - 0.1), T_MEX = em("siendo México") + 0.32;
const BW = 104, BH = 52, FILAS = 25, COLS = 9;
// a parede de adobe que enche o quadro fileira a fileira (sobe) e depois cada tijolo voa para uma casa do povoado (vai)
const Muro: React.FC<{ vai?: boolean }> = ({ vai }) => {
  const t = useNow(), dur = T_PUEB - 0.06 - T_MURO;
  return <Svg>{Array.from({ length: FILAS * COLS }, (_, n) => { const f = Math.floor(n / COLS), c = n % COLS, x0 = 200 + c * BW + (f % 2) * (BW / 2), y0 = 1500 - f * BH; let x = x0, y = y0, s = 1, g = 0, o = 1;
    if (!vai) { const a = T_MURO + (f / FILAS) * (dur - 0.2) + 0.05 * r01(n, 1), p = lin(t, a, a + 0.2); if (p <= 0) return null; const e = 1 - outC(p); x += (r01(n, 2) - 0.5) * 760 * e; y += 520 * e - 160 * Math.sin(p * Math.PI) * (1 - p); g = (r01(n, 3) - 0.5) * 150 * e; }
    else { const a = T_PUEB + 0.22 * r01(n, 4), p = lin(t, a, a + 0.55); if (p >= 1) return null; const e = io(p), al: V2 = x0 < 470 ? [70 + 170 * r01(n, 5), 330 + 520 * r01(n, 6)] : x0 > 760 ? [820 + 180 * r01(n, 5), 440 + 420 * r01(n, 6)] : [400 + 190 * r01(n, 5), 470 + 230 * r01(n, 6)];
      x += (al[0] - x0) * e; y += (al[1] - y0) * e - 150 * Math.sin(p * Math.PI); s = 1 - 0.74 * e; g = 220 * (r01(n, 3) - 0.5) * e; o = 1 - lin(p, 0.88, 1); }
    const L1 = 50 + 9 * r01(n, 7);
    return <g key={n} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${g.toFixed(1)}) scale(${s.toFixed(3)})`} opacity={o}><rect x={-BW / 2} y={-BH / 2} width={BW} height={BH} fill="#6b4425" /><rect x={-BW / 2 + 2} y={-BH / 2 + 2} width={BW - 5} height={BH - 6} rx={5} fill={`hsl(${27 + 5 * r01(n, 8)} 42% ${L1}%)`} />
      <rect x={-BW / 2 + 4} y={-BH / 2 + 3} width={BW - 10} height={8} rx={4} fill="rgba(255,232,190,.35)" /><path d={`M ${-34 + 20 * r01(n, 9)} ${-6 + 10 * r01(n, 2)} l 15 3 M ${6 + 16 * r01(n, 6)} ${2 + 9 * r01(n, 3)} l 13 -4 M ${-18 + 30 * r01(n, 1)} 14 l 9 1`} stroke="rgba(90,52,20,.5)" strokeWidth={2.6} strokeLinecap="round" /></g>; })}</Svg>;
};
// mastro com a bandeira que sobe aos trancos e chega ao topo em «México»
const Asta: React.FC<{ x: number; base: number; topo: number; w: number; e?: number; sube?: [number, number]; mano?: V2 }> = ({ x, base, topo, w, e = 9, sube, mano }) => {
  const t = useNow(), p = sube ? lin(t, sube[0], sube[1]) : 1, j = clamp(p + 0.05 * Math.sin(p * Math.PI * 6)), h = w * 0.6, y = topo + 16 + (1 - (p >= 1 ? 1 : j)) * (base - topo - h - 170);
  return <><Svg><line x1={x} y1={base} x2={x} y2={topo} stroke={CONT} strokeWidth={e + 5} strokeLinecap="round" /><line x1={x} y1={base} x2={x} y2={topo} stroke={MADERA2} strokeWidth={e} strokeLinecap="round" /><circle cx={x} cy={topo - 5} r={e * 0.95} fill="#e0b04c" stroke={CONT} strokeWidth={2.5} />
    {mano ? <path d={`M ${mano[0]} ${mano[1]} Q ${(mano[0] + x) / 2 + 5} ${(mano[1] + topo) / 2 + 30} ${x - 4} ${topo + 8}`} fill="none" stroke="#6d5130" strokeWidth={3.4} /> : null}</Svg>
    <div style={{ position: "absolute", left: x + e * 0.4, top: y }}><Bandera p="MX" w={w} caida={sube ? 0.75 * (1 - outC(lin(t, sube[1] - 0.12, sube[1] + 0.25))) : 0} fase={1.3} /></div></>;
};
const MX = 640, SX = 497, SY = 1448;
const Iza: React.FC = () => { const t = useNow(), k = t < T_MEX + 0.1 ? passo(t, 0.2) : "1";
  return <><Somb x={250 - 90} y={1392} w={420} f={0.55} /><Carreta x={250} y={1390} ang={0} buey={false} seb={false} gallo={[[0, "gallo-1"], [T_MEX, "gallo-2"], [T_MEX + 0.5, "gallo-1"]]} />
    <Asta x={MX} base={1436} topo={520} w={232} e={13} sube={[T_ORILLA + 0.05, T_MEX + 0.08]} mano={[SX + 140, SY - 206]} /><Somb x={MX} y={1436} w={90} /><Somb x={SX} y={SY} w={230} /><Im s={`seb-guia-${k}`} x={SX} y={SY} ph={420} rot={k === "2" ? -4 : 1} /></>; };
const CAM_MURO = ver(RIO, [606, 905], D, 1.1);
const A4a: Shot = {
  a: T_ORILLA, b: T_PUEB, focus: 10, fade: 0.14, desf: () => 0,
  cam: [KV(T_ORILLA, ver(RIO, [600, 1080], D, 1.42)), KV(T_ORILLA + 0.15, ver(RIO, [600, 1070], D, 1.4), 0, "l"), KV(T_MEX + 0.12, ver(RIO, [600, 870], D, 1.1), 0, "io"), KV(T_MURO - 0.05, ver(RIO, [600, 865], D, 1.13), 0, "l"), KV(T_MURO + 0.3, CAM_MURO, 0, "io")],
  layers: [...fundoRio(), Lz(RIO, <Iza />, D), Lz(RIO, <Muro />, D - 0.5, { from: T_MURO - U })],
  atmos: { poeira: 22, raios: { x: 0.8, ang: 18, forca: 0.45 } },
};
const Plaza: React.FC<{ ritmo?: number }> = ({ ritmo = 46 }) => { const t = useNow(), u = t - T_PUEB;
  return <><Asta x={650} base={812} topo={442} w={150} e={7} /><Somb x={650} y={812} w={60} />
    {[[150, 880, 118, 0], [560, 905, 128, 0.5]].map(([x, y, ph, k]) => <React.Fragment key={x}><Somb x={x + ritmo * u} y={y} w={ph * 1.4} f={0.4} /><Im s={`vec-carga-${passo(t, 0.27, k)}`} x={x + ritmo * u} y={y - 2 * Math.abs(Math.sin(t * 11.6 + k))} ph={ph} /></React.Fragment>)}</>; };
const Pasan: React.FC = () => { const t = useNow(), x = 40 + 300 * (t - T_PUEB - 0.1), y = 1330;
  return <><Somb x={x} y={y} w={520} f={0.42} /><Im s={`vec-carga-${passo(t, 0.24)}`} x={x} y={y - 8 * Math.abs(Math.sin(t * 13))} ph={390} rot={0.8 * Math.sin(t * 13)} /></>; };
const A4b: Shot = {
  a: T_PUEB, b: T_LLEGA, focus: 10, fade: 0, desf: () => 0,
  cam: [KV(T_PUEB, CAM_MURO), KV(T_PUEB + 0.1, CAM_MURO), KV(em("La Mesilla") + 0.1, ver(OBR, [530, 800], D, 0.88), 0, "io"), KV(T_LLEGA, ver(OBR, [530, 795], D, 0.92), 0, "l")],
  layers: [...fundo(OBR), Lz(OBR, <Plaza />, D + 0.03), Lz(OBR, <Pasan />, D), Lz(OBR, <Muro vai />, D - 0.5)],
  atmos: { poeira: 22, raios: { x: 0.3, ang: 14, forca: 0.35 } },
};

// ---------- A5 · Sebastián y Dolores ----------
const PX = 455, PY = 1425, PAR: Pc = { src: "par-llega", px: PX, py: PY, ph: 640, d: D, base: true };
const T_SEB = em("Sebastián y"), T_DOL = em("Dolores,"), T_VER = em("existieron"), T_CASA = em("Casa nueva"), T_PAIS = em("mismo país");
const llega = (t: number) => { const p = lin(t, T_LLEGA - 0.15, T_SEB + 0.02), k = 0.42 + 0.58 * outC(p), an = p < 1 ? 1 : 0; return { s: k, dy: -(1 - k) * 850 * 1.5625 * 0.62 - an * 16 * Math.abs(Math.sin(t * 13)), rot: an * 1.8 * Math.sin(t * 13), dx: (1 - k) * 170 }; };
const faixa = (t: string, x: number, y: number, from: number) => Hc(OBR, (a, b) => <Faixa w={a} h={b} t={t} from={from} fs={0.66} />, [x, y], DF - 0.05, 230, 50, { mv: mvs(some(T_CASA - 0.2, 0.2), treme(from, 0.2, 5)) });
const A5: Shot = {
  a: T_LLEGA, b: T_B, focus: 10, fade: 0.2, desf: () => 0, tone: "saturate(1.04) brightness(1.03)",
  cam: [KV(T_LLEGA, ver(OBR, [510, 860], D, 0.97)), KV(T_SEB + 0.05, ver(OBR, [508, 900], D, 1.06), 0, "io"), KV(T_VER - 0.1, ver(OBR, [503, 905], D, 1.1), 0, "l"), KV(T_VER + 0.6, ver(OBR, [464, 905], D, 1.48), 0, "io"), KV(T_CASA - 0.12, ver(OBR, [464, 902], D, 1.55), 0, "l"),
    KV(T_CASA + 0.42, ver(OBR, [392, 850], D, 0.95), 0, "io"), KV(T_PAIS - 0.25, ver(OBR, [400, 845], D, 0.98), 0, "l"), KV(T_PAIS + 0.5, ver(OBR, [540, 850], D, 1.07), 0, "io"), KV(T_B, ver(OBR, [540, 850], D, 1.14), 0, "l")] as Key[],
  layers: [...fundo(OBR), Lz(OBR, <Plaza ritmo={40} />, D + 0.03),
    Gv(OBR, PAR, T_SEB, 1, { swap: troca([T_PAIS, "par-llega-b"]), mv: llega }),
    Gv(OBR, { src: "gallo-1", px: 745, py: 1440, ph: 180, d: D, base: true }, T_LLEGA, 3, { swap: troca([T_VER + 0.1, "gallo-3"], [T_CASA, "gallo-1"], [T_PAIS + 0.7, "gallo-3"]), mv: (t) => { const p = lin(t, T_LLEGA + 0.1, T_DOL + 0.1); return { dx: (1 - p) * 420, dy: p < 1 ? -14 * Math.abs(Math.sin(t * 14)) : 0 }; }, flip: true }),
    faixa("SEBASTIÁN\nLUCERO", PX - 88, 728, T_SEB), faixa("DOLORES\nBENCOMO", PX + 112, 792, T_DOL)],
  atmos: { poeira: 26, raios: { x: 0.3, ang: 14, forca: 0.5 } },
};

export const SHOTS_A: Shot[] = [A1, A1r, A1b, A1c, A2, A3a, A3b, A3c, A4a, A4b, A5];
export const CARTOES_A: Cartao[] = [];
export const ROTULOS_A: Rotulo[] = [
  { a: em("un año") + 0.02, b: T_REGLA, txt: "UN AÑO PARA ESCOGER", cor: "branco" },
  { a: em("sesenta"), b: em("a México.") + 0.4, txt: "60 VECINOS", cor: "branco" },
  { a: em("La Mesilla") - 0.05, b: T_SEB + 0.15, txt: "LA MESILLA · 1850", cor: "ouro" },
];
// SOM: T_A + 0.16, 0.29, 0.42 → três quedas de gente no assoalho, secas, uma por pessoa
// SOM: em("un año") → relógio disparado e folhas de calendário voando, perto, até em("Y la regla")
// SOM: em("si te quedabas") → silêncio de sala com UMA mosca, da esquerda para a direita, até o golpe
// SOM: em("estadounidense") + 0.1 → carimbo na mesa de madeira, forte
// SOM: em("Pero llegaron") − 1.2, − 0.84, − 0.48 → tum, tum, tum: carimbo gigante, grave, no peito de cada um
// SOM: em("Pero llegaron") → revoada de papéis e passos de bota, vozes de homem ao longe
// SOM: em("Y sesenta vecinos") → madrugada, rio, muitos passos na areia
// SOM: em("cama", 1) + 0.1 → a cama cai na carroça: madeira pesada, a carroça range e quica
// SOM: em("cobija") + 0.12 → lã caindo, fofo, curto
// SOM: em("el gallo") + 0.2 → pancada, molas da carroça e um «có?» seco do galo
// SOM: em("cruzaron el río") → água na roda e nas patas, corrente leve, até em("seguía siendo México")
// SOM: em("siendo México") + 0.32 → a bandeira estala no topo do mastro; em("levantaron") → tijolos encaixando em rajada
