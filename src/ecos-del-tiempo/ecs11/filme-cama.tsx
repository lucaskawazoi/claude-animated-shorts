// ECS11, capítulos do diretor: a cama vista de cima. K1 o fio passa por eles; K2 o mapa de 1846 se rasga; K3 o sono, o trem na
// cobija; K4 as moedas; K6 três camas num mergulho só; K7 a colcha de centenas de camas e a volta ao quadro 0.
import "./medidas";
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { useNow } from "../vertical/camadas";
import { ALVO, CamaView, CH, CW, MAO, Mergulho, N as NP, RAZAO, VERMELHO, cl, img, io, lin, linha, out, r01 } from "./colcha";
import type { Bordado, Cama } from "./colcha";
import { Bandera, Parche } from "./banderas";
import type { Pais } from "./banderas";
import type { Shot } from "./motor";
import type { Cartao } from "./cartoes";
import type { Rotulo } from "./rotulos";
import { CREMA, FIM_VOZ, MARINO, OURO, T_A, T_C, T_CAMAS, T_COLCHA, T_D, T_GALLO, T_GUERRA, T_MONEDAS, T_SUENO, VERDE, em, fim, q } from "./tempos";
import QUILT from "./colcha.json";

export const FIM_Q = Math.round((FIM_VOZ + 3.3) * 30), FIM = FIM_Q / 30;
const AZUL = "rgba(120,160,215,.62)", F0 = { de: 84, ate: 84, t0: 1e6, t1: 1e6 + 1 }; // F0 = fio parado acima das cabeças (o México é aqui)

// ---------- câmera sobre a cama: janela de w px da cama centrada em (cx, cy) ----------
type J = [number, number, number]; type KJ = [number, J, ("io" | "o" | "l")?];
const janela = (ks: KJ[], t: number): J => {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) { const [a, A] = ks[i - 1], [b, B, m] = ks[i], u = lin(t, a, b), e = m === "l" ? u : m === "o" ? out(u) : io(u), w = Math.exp(Math.log(A[0]) + (Math.log(B[0]) - Math.log(A[0])) * e);
    const k = Math.abs(A[0] - B[0]) < 1 ? e : (w - A[0]) / (B[0] - A[0]); return [w, A[1] + (B[1] - A[1]) * k, A[2] + (B[2] - A[2]) * k]; }
  return ks[ks.length - 1][1];
};
const Vista: React.FC<{ v: J; dx?: number; dy?: number; rot?: number; children: React.ReactNode }> = ({ v: [w, cx0, cy0], dx = 0, dy = 0, rot = 0, children }) => { const S = 1080 / w, cx = Math.max(540 / S, Math.min(CW - 540 / S, cx0)), cy = Math.max(960 / S, Math.min(CH - 960 / S, cy0)); // nunca mostra o fora da cama
  return <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#120c08" }}><div style={{ position: "absolute", inset: 0, transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(${1 + Math.abs(rot) * 0.03 + (Math.abs(dx) + Math.abs(dy)) / 500})` }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: CW, height: CH, transformOrigin: "0 0", transform: `translate(${540 - cx * S}px, ${960 - cy * S}px) scale(${S})` }}>{children}</div></div></div>; };
const tremor = (t: number, t0: number, a: number, dur = 0.45) => { const k = t < t0 || t > t0 + dur ? 0 : a * (1 - (t - t0) / dur); return { dx: k * Math.sin(t * 71), dy: k * 0.7 * Math.sin(t * 57 + 1) }; };
const soma = (...x: { dx: number; dy: number }[]) => x.reduce((a, b) => ({ dx: a.dx + b.dx, dy: a.dy + b.dy }), { dx: 0, dy: 0 });
const plano = (a: number, b: number, C: React.FC, fade = 0, extra: Partial<Shot> = {}): Shot => ({ a: q(a), b: q(b), focus: 10, fade, desf: () => 0, cam: [[a, 0, 0, 0]], layers: [{ html: <C />, w: 1080, h: 1920, x: 0, y: 0, d: 10, sharp: true }], ...extra });

// ---------- miudezas ----------
const Baloo: React.FC<{ x: number; y: number; fs: number; cor: string; txt: string; s?: number; o?: number; rot?: number }> = ({ x, y, fs, cor, txt, s = 1, o = 1, rot = 0 }) =>
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, opacity: o, whiteSpace: "nowrap", fontFamily: "Baloo", fontWeight: 800, fontSize: fs, lineHeight: 1, color: cor, WebkitTextStroke: `${fs * 0.13}px #1a0f08`, paintOrder: "stroke fill", textShadow: "0 6px 0 rgba(0,0,0,.45)" }}>{txt}</div>;
// «z» que sobem de quem dorme; o relógio é cíclico para emendar no laço
const Zs: React.FC<{ x: number; y: number; t: number; o?: number; fase?: number }> = ({ x, y, t, o = 1, fase = 0 }) => <>{[0, 1, 2].map((i) => { const T = 2.85, u = (((t + fase) / T + i / 3) % 1 + 1) % 1;
  return <div key={i} style={{ position: "absolute", left: x + 60 * u + 14 * Math.sin(u * 7), top: y - 120 * u, fontFamily: "Baloo", fontWeight: 800, fontSize: 30 + 44 * u, color: CREMA, WebkitTextStroke: "7px #3a2414", paintOrder: "stroke fill", opacity: o * Math.min(1, u * 5) * Math.min(1, (1 - u) * 3), transform: `rotate(${-12 + 20 * u}deg)` }}>z</div>; })}</>;
const Ronca: React.FC<{ t: number; o?: number }> = ({ t, o = 1 }) => <><Zs x={470} y={150} t={t} o={o} /><Zs x={770} y={190} t={t} fase={1.3} o={o} /></>;
const Remiendo: React.FC<{ p: Pais; x: number; y: number; w: number; rot: number; t: number; t0: number; sai?: number }> = ({ p, x, y, w, rot, t, t0, sai }) => { const u = lin(t, t0, t0 + 0.2), s = sai === undefined ? 0 : lin(t, sai, sai + 0.25); if (u <= 0 || s >= 1) return null;
  const k = 1 + 1.3 * (1 - out(u)) + 0.06 * Math.exp(-(t - t0 - 0.2) * 9) * Math.sin((t - t0) * 40) * (u >= 1 ? 1 : 0);
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot + 14 * (1 - u)}deg) scale(${k * (1 - 0.3 * s)})`, opacity: Math.min(1, u * 3) * (1 - s) }}><Parche p={p} w={w} /></div>; };
const Fonte = () => <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>;
const bor = (txt: string, y: number, fs: number, cor: string, extra: Partial<Bordado> = {}): Bordado => ({ txt, x: 512, y, fs, cor, borda: CREMA, ...extra });

// ---------- K1 · 0 → T_GUERRA · o fio passa por cima deles ----------
const FT0 = 0.72, FT1 = 2.5, FY = 1235, T_PERO = em("Pero en la misma"), T_OLHO = em("cama les tocaron"), T_SIG = em("seguir siendo mexicanos") - 0.06, T_CAI = T_PERO - 0.06;
export const quadro0 = (t: number): Cama => ({ n: t >= T_OLHO ? "cama-1b" : "cama-1",
  fios: [t >= T_CAI ? { de: 84, ate: FY, t0: T_CAI, t1: T_CAI + 0.5, vib: [T_CAI + 0.35, T_CAI + 1.1, 16] } : t >= T_SIG ? { de: FY, ate: 84, t0: T_SIG, t1: T_SIG + 0.8 } : { de: 84, ate: FY, t0: FT0, t1: FT1, solta: FT0 + 0.6 * (FT1 - FT0), vib: t < 2.6 ? [0.12, FT0 + 0.3, 7] : [em("Se movió la raya") - 0.1, em("Se movió la raya") + 1.3, 15] }], tinta: [{ fio: 0, cor: AZUL, lado: "norte" }],
  letras: [bor("SE ACOSTARON", 806, 98, VERDE, { t1: FT0 + 0.42 * (FT1 - FT0) }), bor("EN MÉXICO", 962, 152, VERDE, { t1: FT0 + 0.5 * (FT1 - FT0) }),
    bor("AMANECIERON", 796, 94, MARINO, { t0: FT0 + 0.72 * (FT1 - FT0), t1: T_SIG + 0.24 }), bor("EN ESTADOS", 912, 116, MARINO, { t0: FT0 + 0.82 * (FT1 - FT0), t1: T_SIG + 0.14 }), bor("UNIDOS", 1040, 130, MARINO, { t0: FT0 + 0.94 * (FT1 - FT0), t1: T_SIG + 0.04 }), bor("MÉXICO", 960, 172, VERDE, { t0: T_SIG + 0.34, t1: T_CAI + 0.02 })] });
const TF0 = em("Bastó una firma") + 0.02, TF1 = fim("Bastó una firma.") + 0.12;
const rubrica = (u: number): [number, number] => { if (u < 0.7) { const s = u / 0.7, A = 62 * (1 - 0.5 * s) * Math.min(1, s * 9 + 0.35); return [262 + 470 * s + A * 0.95 * Math.cos(s * 33 + 2.4), 1132 - A * Math.sin(s * 33 + 2.4) - 10 * Math.sin(s * 6)]; } // laçadas…
  const s = (u - 0.7) / 0.3, [x0, y0] = [716, 1140]; return s < 0.45 ? [x0 - 470 * out(s / 0.45), y0 + 52 * Math.sin((s / 0.45) * 1.57)] : [246 + 560 * io((s - 0.45) / 0.55), 1192 - 14 * Math.sin(((s - 0.45) / 0.55) * 3.14)]; }; // …e o risco por baixo
const Firma: React.FC<{ t: number }> = ({ t }) => { const p = lin(t, TF0, TF1), sai = lin(t, T_SIG - 0.1, T_SIG + 0.12); if (p <= 0 || sai >= 1) return null;
  const n = Math.max(2, Math.round(220 * p)), d = "M " + Array.from({ length: n + 1 }, (_, i) => rubrica(i / 220).map((v) => v.toFixed(1)).join(" ")).join(" L "), [px, py] = rubrica(n / 220), foi = lin(t, TF1 + 0.05, TF1 + 0.4), vem = 1 - out(lin(t, TF0 - 0.3, TF0));
  return <><svg width={CW} height={CH} style={{ position: "absolute", inset: 0, overflow: "visible", opacity: 1 - sai, filter: "drop-shadow(0 5px 3px rgba(20,5,0,.5))" }}><path d={d} fill="none" stroke="#7d0d14" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" /><path d={d} fill="none" stroke={VERMELHO} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></svg>
    {foi < 1 ? <Img src={img("mano-pluma.png")} maxRetries={10} style={{ position: "absolute", left: px + foi * 700 + vem * 500, top: py + foi * 260 + vem * 300, height: 640, transform: "translate(-1%, -2%)", filter: "drop-shadow(0 26px 18px rgba(20,8,0,.45))" }} /> : null}</>; };
const K1: React.FC = () => { const t = useNow(), tM = em("Ellos no se movieron"), tR = em("Se movió la raya"), tB = TF0, tY = em("Y ellos solo");
  const v = janela([[0, [864, 512, 768]], [FT0, [858, 512, 768], "l"], [2.45, [842, 512, 780]], [tM + 0.35, [712, 512, 633]], [tR - 0.12, [694, 512, 617], "l"], [tR + 0.11, [706, 512, 908]], [tB - 0.35, [690, 512, 922], "l"], [tB + 0.12, [800, 512, 824]],
    [tY - 0.4, [790, 512, 850], "l"], [tY + 0.02, [710, 512, 632]], [T_PERO - 0.32, [684, 512, 608], "l"], [T_PERO + 0.12, [864, 512, 768]], [em("México acababa") - 0.55, [858, 512, 768], "l"], [T_GUERRA + 0.14, [250, ALVO[0], 930]]], t);
  const c = quadro0(t), P: [Pais, number, number, number, number][] = [["MX", 300, 790, -7, em("les tocaron tres") + 0.02], ["US", 716, 902, 6, em("tocaron tres") + 0.16], ["CS", 372, 1026, -4, em("tres banderas") + 0.12]];
  return <Vista v={v} {...soma(tremor(t, c.fios[0].solta!, 9), tremor(t, tR + 0.11, 7, 0.4), tremor(t, T_CAI + 0.36, 12, 0.4), ...P.map((p) => tremor(t, p[4] + 0.2, 8, 0.3)))}><Fonte />
    <CamaView c={c} t={t} frente={<Ronca t={t} o={1 - lin(t, T_OLHO - 0.3, T_OLHO)} />}>
      <Firma t={t} />{P.map(([p, x, y, r, t0]) => <Remiendo key={p} p={p} x={x} y={y} rot={r} w={372} t={t} t0={t0} />)}</CamaView></Vista>; };

// ---------- K2 · T_GUERRA → T_A · o mapa de 1846 se rasga pela fronteira nova, com a gente em cima ----------
const RAYA: [number, number][] = [[200, 402], [240, 408], [285, 416], [320, 398], [370, 402], [440, 398], [523, 400], [524, 457], [575, 460], [622, 462], [640, 510], [660, 568], [686, 562], [702, 548], [735, 566], [768, 610], [800, 655], [832, 700], [846, 710]];
const K2: React.FC = () => { const t = useNow(), tE = em("y entregó más"), tG = em("con la gente adentro"), tV = em("gente adentro.") + 0.3;
  const v = janela([[T_GUERRA - 0.2, [330, 640, 500]], [T_GUERRA + 0.75, [760, 520, 470]], [tE, [742, 520, 470], "l"], [tE + 0.6, [820, 520, 400]], [tG - 0.05, [800, 516, 390], "l"], [tG + 0.4, [560, 470, 300]], [tV, [548, 470, 290], "l"], [T_A + 0.2, [840, 500, 330]]], t), S = 1080 / v[0];
  const f = lin(t, em("perder la guerra") - 0.1, fim("la guerra,") + 0.15), sobe = out(lin(t, tE + 0.1, tE + 0.65)), hov = sobe * (3 * Math.sin(t * 3.1)), voa = lin(t, tV, T_A + 0.25), vo = voa * voa;
  const N: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1600, transformOrigin: "480px 320px", transform: `translate(${-14 * sobe - 260 * vo}px, ${-34 * sobe + hov - 1150 * vo}px) rotate(${-2.2 * sobe - 11 * vo + 0.5 * Math.sin(t * 2.3) * sobe}deg) scale(${1 + 0.035 * sobe + 0.28 * vo})` };
  const gente: [string, number, number, number, number][] = [["vec-fila", 300, 250, 128, 0], ["vec-fila", 700, 400, 116, 0.12], ["vec-fila", 520, 180, 104, 0.22], ["vec-fila", 170, 175, 92, 0.3]];
  const L = 1000, ped = (P: [number, number][]) => "M " + P.map((p) => p.join(" ")).join(" L ");
  return <AbsoluteFill style={{ background: "#120c08", overflow: "hidden" }}><Fonte />
    <Img src={img("cen-mesa.jpg")} maxRetries={10} style={{ position: "absolute", width: 1480, left: -200, top: -120 }} />
    <div style={{ position: "absolute", left: 0, top: 0, width: 1600, height: 1151, transformOrigin: "0 0", transform: `translate(${540 - v[1] * S}px, ${960 - v[2] * S}px) scale(${S})` }}>
      <div style={{ position: "absolute", left: 6, top: 14, width: 1600, height: 1151, background: "rgba(0,0,0,.5)", filter: "blur(9px)" }} />
      <Img src={img("mapa-sur.png")} maxRetries={10} style={{ position: "absolute", width: 1600 }} />
      {sobe > 0 ? <Img src={img("mapa-norte.png")} maxRetries={10} style={{ ...N, transform: `${N.transform} translate(${10 + 40 * vo}px, ${20 * sobe + 90 * vo}px)`, filter: `brightness(0) blur(${4 + 8 * vo}px)`, opacity: 0.45 }} /> : null}
      <svg width={1600} height={1151} style={{ position: "absolute", inset: 0, overflow: "visible", opacity: 1 }}>
        <path d={ped(RAYA)} fill="none" stroke="#7d0d14" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" pathLength={L} strokeDasharray={`${L * f} ${L * 2}`} /><path d={ped(RAYA)} fill="none" stroke={VERMELHO} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" pathLength={L} strokeDasharray={`${L * f} ${L * 2}`} /></svg>
      <div style={{ ...N, height: 1151 }}><Img src={img("mapa-norte.png")} maxRetries={10} style={{ position: "absolute", width: 1600, left: 0, top: 0 }} />
        {gente.map(([n, x, y, h, a], i) => { const p = out(lin(t, tE + 0.75 + a, tE + 0.95 + a)), sus = t > tG + a, pul = sus ? Math.abs(Math.sin((t - tG) * 11 + i)) * 7 : 0; return p > 0 ? <div key={i}>
          <div style={{ position: "absolute", left: x - h * 0.6, top: y - h * 0.07, width: h * 1.2, height: h * 0.16, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(30,15,5,.55), rgba(30,15,5,0) 70%)" }} />
          <Img src={img(`${n}-${sus ? 2 : 1}.png`)} maxRetries={10} style={{ position: "absolute", height: h, left: x, top: y - h * p - pul, transform: `translateX(-50%) rotate(${(sus ? 5 : 1.5) * Math.sin(t * (sus ? 9 : 3) + i * 2)}deg)`, transformOrigin: "50% 100%", clipPath: p < 1 ? `inset(0 0 ${100 - 100 * p}% 0)` : undefined }} /></div> : null; })}
      </div>
    </div>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 60% 35%, rgba(255,190,110,.10), rgba(0,0,0,0) 45%, rgba(10,4,0,.45) 100%)" }} />
  </AbsoluteFill>; };

// ---------- K3 · T_SUENO → T_C · silêncio, e um trem pela cobija ----------
const T_VIA = em("y quería esa tierra") - 0.02, T_TREN = em("para un tren.") + 0.06, YV = 1015;
const colina = (x: number) => 30 * Math.exp(-(((x - 330) / 120) ** 2)) + 34 * Math.exp(-(((x - 705) / 125) ** 2)); // as pernas debaixo da cobija
const Tren: React.FC<{ t: number }> = ({ t }) => { const p = lin(t, T_TREN, T_C + 0.25), W = 1330, H = 368, x0 = -W - 40 + (CW + W + 260) * p, N = 48, s = W / N; if (p <= 0) return null;
  return <><div style={{ position: "absolute", inset: 0 }}>{Array.from({ length: N }, (_, i) => { const x = x0 + i * s; if (x < -60 || x > CW + 60) return null; const y = YV + 14 - H - colina(x + s / 2) - 3 * Math.abs(Math.sin(t * 26 + i * 0.5));
    return <div key={i} style={{ position: "absolute", left: x, top: y, width: s + 0.8, height: H, backgroundImage: `url(${img("obj-tren.png")})`, backgroundSize: `${W}px ${H}px`, backgroundPosition: `${-i * s}px 0` }} />; })}</div>
    {Array.from({ length: 16 }, (_, i) => { const tb = T_TREN + 0.05 + i * 0.11, u = lin(t, tb, tb + 1.1); if (u <= 0 || u >= 1) return null; const pb = lin(tb, T_TREN, T_C + 0.25), xb = -W - 40 + (CW + W + 260) * pb + W * 0.9, r = 26 + 92 * out(u);
      return <div key={i} style={{ position: "absolute", left: xb - 40 * u + 20 * Math.sin(i * 3), top: YV - H - 10 - 170 * out(u), width: r * 2, height: r * 2, marginLeft: -r, marginTop: -r, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #fffaf0, #d9cdb8 62%, rgba(200,185,165,0) 72%)", opacity: 1 - u * u }} />; })}</>; };
const Via: React.FC<{ t: number }> = ({ t }) => { const p = lin(t, T_VIA, T_VIA + 0.75) * (CW + 80) - 40, xs = Array.from({ length: 27 }, (_, i) => i * 40 - 10); if (t < T_VIA) return null;
  const tr = (dy: number) => "M " + Array.from({ length: 70 }, (_, i) => { const x = -30 + (i / 69) * (p + 30); return `${x.toFixed(1)} ${(YV + dy - colina(x)).toFixed(1)}`; }).join(" L ");
  return <svg width={CW} height={CH} style={{ position: "absolute", inset: 0, overflow: "visible", filter: "drop-shadow(0 4px 2px rgba(20,5,0,.5))" }}>{xs.filter((x) => x < p).map((x) => <line key={x} x1={x} x2={x + 6} y1={YV - 16 - colina(x)} y2={YV + 30 - colina(x)} stroke="#5a3a1e" strokeWidth={13} strokeLinecap="round" />)}{[-4, 20].map((dy) => <path key={dy} d={tr(dy)} fill="none" stroke="#3d3a38" strokeWidth={8} strokeLinecap="round" />)}</svg>; };
const K3: React.FC = () => { const t = useNow(), tC = em("Pero la calma"), tO = em("poco. Estados") + 0.02, tN = em("no la aceptó") - 0.02, bate = tN + 0.12;
  const v = janela([[T_SUENO, [864, 512, 768]], [tC - 0.05, [806, 512, 722], "l"], [tO - 0.05, [752, 512, 668]], [tN - 0.35, [744, 512, 661], "l"], [tN + 0.1, [820, 512, 760]], [T_VIA, [812, 512, 752], "l"], [T_TREN + 0.2, [858, 512, 768]]], t);
  const c: Cama = { n: t >= tO ? "cama-1b" : "cama-1", fios: [{ ...F0, vib: [tC + 0.1, T_TREN, t > tN ? 20 : 9] }], letras: [bor("MÉXICO", 950, 190, VERDE, { t1: T_VIA })], luz: `brightness(${0.84 + 0.16 * lin(t, tO, tO + 0.4)}) saturate(.92)`, salta: (x) => (x > T_TREN + 0.35 && x < T_C ? 6 * Math.abs(Math.sin(x * 24)) : 0) };
  const s = lin(t, bate - 0.14, bate), foi = lin(t, T_VIA - 0.05, T_VIA + 0.2), roda = t > T_TREN + 0.2 ? { dx: 3.4 * Math.sin(t * 61), dy: 4.2 * Math.sin(t * 47) } : { dx: 0, dy: 0 };
  return <Vista v={v} {...soma(tremor(t, bate, 16), roda)}><Fonte />
    <CamaView c={c} t={t} frente={<><Zs x={470} y={150} t={t} o={lin(t, T_SUENO + 0.3, T_SUENO + 0.8) * (1 - lin(t, tO - 0.4, tO))} /><Zs x={770} y={190} t={t} fase={1.3} o={lin(t, T_SUENO + 0.3, T_SUENO + 0.8) * (1 - lin(t, tO - 0.4, tO))} /></>}>
      <Via t={t} />{s > 0 && foi < 1 ? <div style={{ position: "absolute", left: 512, top: 915, transform: `translate(-50%,-50%) rotate(-9deg) scale(${1 + 1.6 * (1 - out(s))})`, opacity: Math.min(1, s * 2) * (1 - foi), border: `20px solid ${MARINO}`, borderRadius: 34, padding: "34px 44px 6px", background: "rgba(243,231,200,.88)", fontFamily: "Baloo", fontWeight: 800, fontSize: 158, lineHeight: 1, color: MARINO, whiteSpace: "nowrap" }}>¡AHÍ NO!</div> : null}
      <Tren t={t} /></CamaView></Vista>; };

// ---------- K4 · T_MONEDAS → T_GALLO · vendidos com eles dentro ----------
const Moneda: React.FC<{ r: number; giro: number }> = ({ r, giro }) => { const k = Math.abs(Math.cos(giro)); return <svg width={r * 2} height={r * 2} viewBox="-50 -50 100 100" style={{ overflow: "visible" }}><ellipse rx={48 * Math.max(0.16, k)} ry={48} fill="#a86f12" /><ellipse cx={-3 * (1 - k)} rx={44 * Math.max(0.12, k)} ry={44} fill="#f0b62c" /><ellipse cx={-3 * (1 - k)} rx={33 * Math.max(0.08, k)} ry={33} fill="none" stroke="#c98a18" strokeWidth={5} /><ellipse cx={-14 * k} cy={-16} rx={9 * k} ry={13} fill="rgba(255,250,215,.75)" transform="rotate(28)" /></svg>; };
const K4: React.FC = () => { const t = useNow(), a = T_MONEDAS, tE = em("Dolores adentro.") + 0.3;
  const v = janela([[a - 0.1, [864, 512, 768]], [tE, [800, 512, 730], "l"], [T_GALLO + 0.1, [740, 512, 690], "l"]], t), e = lin(t, tE - 0.18, tE), pend = t > tE ? 9 * Math.exp(-(t - tE) * 2.2) * Math.sin((t - tE) * 11) : 0;
  const c: Cama = { n: "cama-1", fios: [F0], letras: [bor("MÉXICO", 1010, 196, VERDE)], luz: "brightness(.95)" };
  return <Vista v={v} {...tremor(t, tE, 7)}><Fonte /><CamaView c={c} t={t} frente={<><Zs x={470} y={150} t={t} /><Zs x={770} y={190} t={t} fase={1.3} />
      {Array.from({ length: 64 }, (_, i) => { const cai = a - 0.25 + r01(i, 1) * 1.75, u = lin(t, cai, cai + 0.42), x = 40 + r01(i, 2) * 944, y = r01(i, 3) < 0.16 ? 20 + r01(i, 4) * 60 : 650 + r01(i, 4) * 850, r = 30 + r01(i, 5) * 13, b = lin(t, cai + 0.42, cai + 0.62), z = (1 - u * u) + 0.1 * Math.sin(Math.PI * b); if (u <= 0) return null;
        return <div key={i}><div style={{ position: "absolute", left: x - r + 60 * z, top: y - r * 0.8 + 90 * z, width: r * 2, height: r * 1.9, borderRadius: "50%", background: "rgba(25,10,0,.4)", filter: "blur(4px)", opacity: u }} /><div style={{ position: "absolute", left: x - r, top: y - r - 60 * z, transform: `scale(${1 + 2.6 * z})` }}><Moneda r={r} giro={u < 1 ? (1 - u) * 9 + i : 0} /></div></div>; })}
      {e > 0 ? <div style={{ position: "absolute", left: MAO[0], top: MAO[1] + 6, transformOrigin: "50% 0", transform: `rotate(${-7 + pend}deg) scale(${1 + 1.1 * (1 - out(e))})`, opacity: Math.min(1, e * 3) }}>
        <svg width={10} height={120} style={{ position: "absolute", left: -5, top: 0, overflow: "visible" }}><path d="M 5 0 C -14 40, 26 70, 5 112" fill="none" stroke={VERMELHO} strokeWidth={8} strokeLinecap="round" /></svg>
        <div style={{ position: "absolute", left: 0, top: 96, transform: "translateX(-50%)", background: "#f3e2b8", border: "6px solid #5a3a1e", borderRadius: 20, padding: "44px 34px 8px", fontFamily: "Baloo", fontWeight: 800, fontSize: 92, lineHeight: 1, color: "#3a2414", whiteSpace: "nowrap", boxShadow: "0 16px 22px rgba(20,8,0,.5)" }}><div style={{ position: "absolute", left: "50%", top: 12, width: 24, height: 24, marginLeft: -12, borderRadius: "50%", background: "#5a3a1e" }} />$10,000,000</div></div> : null}</>} /></Vista>; };

// ---------- K6 · T_CAMAS → T_D · a mesma cama, três países, um mergulho só ----------
const A0 = fim("pero ahora en Estados Unidos.") + 0.35, A1 = em("amanecieron en los") + 0.1, B0 = fim("que ya ni existen.") + 0.3, B1 = em("otra vez en Estados") + 0.05;
const T_GP = em("el mismo gallo.") + 0.12, T_CANTO = fim("el mismo gallo.") + 0.15, T_OJOS = T_CANTO + 0.22, T_CANTO2 = T_D - 0.85; // o galo canta outra vez, curto, e corta
const T_EU = em("Estados Unidos. Luego"), pisa = (x: number, a: number, b: number) => (x > a && x < b ? 5 * Math.abs(Math.sin(x * 17)) : 0); // o passo da tropa sacode a cama
const PISCA = [T_OJOS + 1.05, T_OJOS + 1.3];
const cam2 = (t: number): Cama => ({ n: "cama-2", fios: [{ ...F0, de: FY, ate: FY }], tinta: [{ fio: 0, cor: AZUL, lado: "norte" }], letras: [bor("1854", 706, 88, "#7a4d1c"), bor("ESTADOS", 838, 158, MARINO, { t0: T_EU - 0.1 }), bor("UNIDOS", 982, 158, MARINO, { t0: T_EU + 0.24 })] });
const cam3 = (t: number): Cama => { const c = em("que ya ni existen"); return { n: "cama-3", fios: [{ ...F0, de: FY, ate: FY, vib: [c, c + 1, 10] }], tinta: [{ fio: 0, cor: "rgba(190,170,150,.7)", lado: "norte" }], letras: [bor("1861", 706, 88, "#7a4d1c"), bor("ESTADOS", 834, 150, "#5b5148", { cae: c + 0.12 }), bor("CONFEDERADOS", 960, 112, "#5b5148", { cae: c + 0.34, w: 800 })], salta: (x) => pisa(x, A1 - 0.4, c) }; };
const cam4 = (t: number): Cama => { const s = em("Tres banderas, la") - 0.15; return { n: t >= T_OJOS && !PISCA.some((x) => t >= x && t < x + 0.12) ? "cama-4b" : "cama-4", fios: [{ ...F0, de: FY, ate: FY, vib: t < T_CANTO2 ? [T_CANTO, T_CANTO + 1.4, 16] : [T_CANTO2, T_D + 0.5, 16] }], tinta: [{ fio: 0, cor: AZUL, lado: "norte" }], letras: [bor("1862", 706, 88, "#7a4d1c", { t1: s }), bor("ESTADOS", 838, 158, MARINO, { t1: s + 0.04 }), bor("UNIDOS", 982, 158, MARINO, { t1: s + 0.1 })], salta: (x) => pisa(x, B1 - 0.4, s + 0.5) + 34 * Math.sin(Math.PI * lin(x, T_OJOS, T_OJOS + 0.26)) + 26 * Math.sin(Math.PI * lin(x, T_CANTO2 + 0.05, T_CANTO2 + 0.3)) }; };
// soldadinhos que marcham pelo fio: os confederados vieram do Texas (leste, entram pela direita e param); a Coluna da Califórnia veio do oeste (cruza da esquerda)
const T_CS = A1 - 1.05, T_US = B1 - 1.55, HS = 196;
const Marcha: React.FC<{ t: number; t0: number; p: Pais; n: number; vel: number; para?: number; cae?: number }> = ({ t, t0, p, n, vel, para, cae }) => { const d = p === "US" ? 1 : -1; if (t < t0) return null;
  return <>{Array.from({ length: n }, (_, i) => { const x0 = d > 0 ? -90 - i * 152 : CW + 90 + i * 152, bruto = x0 + d * vel * (t - t0), alvo = para === undefined ? 0 : para + i * 152, parou = para !== undefined && bruto <= alvo, x = parou ? alvo : bruto; if (x < -260 || x > CW + 260) return null;
    const c = cae === undefined ? 0 : Math.max(0, t - cae - 0.07 * i); if (c > 1.1) return null; const f = t * 5.4 + i * 0.12, passo = Math.floor(f) % 2, y = FY + 8 - (parou ? 0 : 13 * Math.abs(Math.sin(Math.PI * f))) + 1500 * c * c - 150 * c;
    return <div key={i} style={{ position: "absolute", left: x, top: y, transform: `rotate(${(c * (i % 2 ? 150 : -130)).toFixed(1)}deg)` }}>
      {c > 0 ? null : <div style={{ position: "absolute", left: -62, top: -14, width: 124, height: 26, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(20,8,0,.6), rgba(20,8,0,0) 70%)" }} />}
      {i === 0 ? <div style={{ position: "absolute", left: d * -8, top: -HS - 98, transform: `scaleX(${-d})` }}><div style={{ position: "absolute", left: -5, top: -8, width: 10, height: HS + 10, borderRadius: 5, background: "#7a5228", border: "3px solid #2a1710" }} /><div style={{ position: "absolute", left: 8, top: 0 }}><Bandera p={p} w={158} fase={1.7} /></div></div> : null}
      <Img src={img(`marcha-${p.toLowerCase()}-${parou ? 2 : passo + 1}.png`)} maxRetries={10} style={{ position: "absolute", height: HS, left: 0, top: -HS, transform: "translateX(-50%)" }} /></div>; })}</>; };
const Gallo: React.FC<{ t: number }> = ({ t }) => { const u = lin(t, T_GP - 0.24, T_GP); if (u <= 0) return null; const canta = (t >= T_CANTO && t < T_CANTO + 1.35) || t >= T_CANTO2, h = 560, q0 = t > T_GP ? 0.09 * Math.exp(-(t - T_GP) * 8) * Math.cos((t - T_GP) * 26) : 0, vib = canta ? 5 * Math.sin(t * 80) : 0;
  return <><div style={{ position: "absolute", left: 512 - 190, top: 1452, width: 380, height: 60, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(20,8,0,.6), rgba(20,8,0,0) 70%)", opacity: u }} />
    <Img src={img(canta ? "gallo-2.png" : t < T_GP + 0.12 || t > T_CANTO ? "gallo-3.png" : "gallo-3.png")} maxRetries={10} style={{ position: "absolute", height: h, left: 512 + vib, top: 1490 - h - 900 * (1 - u) * (1 - u), transform: `translateX(-50%) scale(${1 + q0}, ${(1 - q0) * (canta ? 1.05 : 1)}) rotate(${canta ? -4 : 0}deg)`, transformOrigin: "50% 100%" }} />
    {canta ? Array.from({ length: 9 }, (_, i) => { const p = lin(t, T_CANTO, T_CANTO + 0.8), a = -0.4 - i * 0.33; return <div key={i} style={{ position: "absolute", left: 600 + Math.cos(a) * (60 + 330 * out(p)), top: 1000 + Math.sin(a) * (60 + 200 * out(p)) + 160 * p * p, width: 44, height: 16, borderRadius: "50%", background: i % 2 ? "#1d5a45" : "#c97a1e", transform: `rotate(${a * 60 + t * 260}deg)`, opacity: 1 - p }} />; }) : null}</>; };
const K6: React.FC = () => { const t = useNow(), sR = em("Tres banderas, la");
  const lana = 1 - lin(t, T_CAMAS + 0.12, T_CAMAS + 0.62);
  const sh = soma(tremor(t, T_GP, 8, 0.3), (t > T_CANTO && t < T_CANTO + 1.2) || t > T_CANTO2 ? { dx: 5 * Math.sin(t * 66), dy: 5 * Math.sin(t * 51) } : { dx: 0, dy: 0 }), cama4 = <CamaView c={cam4(t)} t={t} frente={<><Ronca t={t} o={1 - lin(t, T_CANTO - 0.1, T_CANTO)} /><Gallo t={t} />{t > T_CANTO ? <Baloo x={512} y={716} fs={118} cor={OURO} txt="¡QUIQUIRIQUÍ!" rot={-4} s={(0.4 + 0.6 * out(lin(t, T_CANTO, T_CANTO + 0.16))) * (1 + 0.03 * Math.sin(t * 40))} o={1 - lin(t, T_CANTO + 1.25, T_CANTO + 1.5)} /> : null}</>}>
      <Marcha t={t} t0={T_US} p="US" n={5} vel={520} />{([["MX", 214, 880, -6, 0], ["US", 512, 850, 3, 0.26], ["CS", 812, 886, 7, 0.52]] as [Pais, number, number, number, number][]).map(([p, x, y, r, a]) => <Remiendo key={p} p={p} x={x} y={y} rot={r} w={286} t={t} t0={sR + a} />)}</CamaView>;
  const suave = (u: number) => (u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u));
  const cama3 = <CamaView c={cam3(t)} t={t} frente={<Ronca t={t} />}><Marcha t={t} t0={T_CS} p="CS" n={6} vel={440} para={172} cae={em("ya ni existen") + 0.06} /></CamaView>;
  let corpo: React.ReactNode;
  if (t < A1) corpo = <Mergulho u={suave(lin(t, A0, A1))} fora={<CamaView c={cam2(t)} t={t} frente={<Ronca t={t} />} />} dentro={cama3} tomVale="brightness(.8) saturate(.85) hue-rotate(6deg)" tomCasa="brightness(1.3)" />;
  else if (t < B1) corpo = <Mergulho u={suave(lin(t, B0, B1))} fora={cama3} dentro={cama4} tomVale="brightness(1.02) saturate(.7) sepia(.25)" tomCasa="brightness(1.45) sepia(.2)" />;
  else { const v = janela([[B1, [864, 512, 768]], [T_CANTO, [846, 512, 760], "l"], [T_OJOS + 0.4, [864, 512, 768]], [T_CANTO2, [838, 512, 745], "l"], [T_CANTO2 + 0.2, [864, 512, 768]]], t); corpo = <Vista v={v} {...sh}>{cama4}</Vista>; }
  // a cobija que a Dolores estendeu (quadro cheio de lã creme) assenta e vira a cama
  return <AbsoluteFill><Fonte /><AbsoluteFill style={{ transform: `scale(${1 + 0.9 * io(lana)})` }}>{corpo}</AbsoluteFill>{lana > 0 ? <AbsoluteFill style={{ opacity: Math.min(1, lana * 1.5), background: "repeating-linear-gradient(97deg, rgba(120,90,50,.10) 0 60px, rgba(255,255,255,.10) 90px 170px, rgba(120,90,50,.05) 230px 300px), #e9dcc0" }} /> : null}</AbsoluteFill>; };

// ---------- K7 · T_COLCHA → FIM · a colcha de centenas de camas, e a cama deles outra vez ----------
const NQ = 15, C0 = 7, PAT = (QUILT as { pat: string[][]; claro: number[][] }), T_SW0 = em("A muchos, la") - 0.08, T_SW1 = fim("los cruzó.") + 0.25, T_BAIXA = em("Y aquella primera") - 0.1, T_FECHA = em("acostaron mexicanos, y") + 0.1, T_LACO = fim("amanecieron mexicanos.") + 0.25;
const yRaya = (x: number, t: number) => { const p = lin(t, T_SW0, T_SW1), e = 1 - Math.pow(1 - p, 2.2), u = (x - 512) / CW, longe = 1 - Math.exp(-((u / 1.3) ** 2)); // no fim: 84 na cama deles, onda larga nas outras
  const alvo = 84 + longe * (520 * Math.sin(u * 0.95 + 0.4) + 260 * Math.sin(u * 2.3)), ini = -7200 + 700 * Math.sin(u * 0.8); return ini + (alvo - ini) * e + (1 - e) * e * 900 * Math.sin(u * 1.9 + t * 9); };
const Mosaico: React.FC<{ lado: "mx" | "us"; w: number; perto: boolean }> = ({ lado, w, perto }) => <>
  <Img src={img(`colcha-${lado}.jpg`)} maxRetries={10} style={{ position: "absolute", left: -C0 * CW, top: -C0 * CH, width: NQ * CW, height: NQ * CH }} />
  {perto ? [-2, -1, 0, 1, 2].flatMap((j) => [-2, -1, 0, 1, 2].map((i) => (i || j) && !(lado === "us" && j > 1) ? <Img key={`${i},${j}`} src={img(`cama-${PAT.pat[C0 + j][C0 + i]}-${lado}.jpg`)} maxRetries={10} style={{ position: "absolute", left: i * CW, top: j * CH, width: CW + 1, height: CH + 1, filter: `brightness(${PAT.claro[C0 + j][C0 + i].toFixed(3)})` }} /> : null)) : null}</>;
const K7: React.FC = () => { const t = useNow(), tP = em("piénsalo:"), tN = em("no todos cruzaron");
  const v = janela([[T_COLCHA - 0.2, [770, 512, 684]], [T_COLCHA + 0.75, [864, 512, 768]], [tP - 0.1, [2300, 512, 768]], [tN + 0.5, [5000, 512, 768], "l"], [T_SW0 + 0.4, [6400, 512, 768]], [T_BAIXA + 0.1, [8600, 512, 768], "l"], [T_BAIXA + 2.6, [864, 512, 768]]], t), S = 1080 / v[0], perto = v[0] < 5600;
  const c5: Cama = { n: t >= T_FECHA ? "cama-5" : "cama-5b", fios: t > T_SW0 ? [F0] : [], letras: [bor("MÉXICO", 950, 190, VERDE)] };
  if (t >= T_LACO) { const p = lin(t, T_LACO, FIM - 1 / 30), u = p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p), t0 = t - FIM; // t0 → 0: a cama de dentro chega ao quadro 0 exato
    return <AbsoluteFill><Fonte /><Mergulho u={u} fora={<CamaView c={c5} t={t} frente={<Ronca t={t} />} />} dentro={<CamaView c={quadro0(t0)} t={t0} frente={<><Zs x={470} y={150} t={t0} /><Zs x={770} y={190} t={t0} fase={1.3} /></>} />} tomVale="brightness(.95) saturate(1.05)" tomCasa="brightness(1.25)" /></AbsoluteFill>; }
  const esp = Math.max(11, 11 / S), passo = 256, X = Array.from({ length: Math.ceil((NQ * CW) / passo) + 5 }, (_, i) => -C0 * CW - 512 + i * passo), R = X.map((x) => [x, yRaya(x, t)] as const), d = "M " + R.map(([x, y]) => `${x} ${y.toFixed(0)}`).join(" L "), corre = t > T_SW0 - 0.1;
  const polig = `polygon(${R.map(([x, y]) => `${x + C0 * CW}px ${(y + C0 * CH).toFixed(0)}px`).join(", ")}, ${NQ * CW + 900}px -200px, -900px -200px)`;
  const g1 = lin(t, tN - 0.05, tN + 0.15) * (1 - lin(t, T_SW0 - 0.1, T_SW0 + 0.05)), g2 = lin(t, T_SW0 + 0.02, T_SW0 + 0.2) * (1 - lin(t, T_BAIXA + 0.2, T_BAIXA + 0.5)), pg = lin(t, em("si tienes familia") + 0.4, em("si tienes familia") + 0.65) * (1 - lin(t, tN - 0.3, tN - 0.1));
  const viva = v[0] < 9000;
  return <Vista2 v={v}><Fonte />
    <div style={{ position: "absolute", left: 0, top: 0 }}><Mosaico lado="mx" w={v[0]} perto={perto} /></div>
    {corre ? <div style={{ position: "absolute", left: -C0 * CW, top: -C0 * CH, width: NQ * CW, height: NQ * CH, clipPath: polig }}><div style={{ position: "absolute", left: C0 * CW, top: C0 * CH }}><Mosaico lado="us" w={v[0]} perto={perto} /></div></div> : null}
    {viva ? <div style={{ position: "absolute", left: 0, top: 0, width: CW, height: CH, overflow: "hidden" }}><CamaView c={{ ...c5, fios: v[0] < 1500 ? c5.fios : [] }} t={t} frente={t > T_FECHA ? <Ronca t={t} o={lin(t, T_FECHA + 0.1, T_FECHA + 0.5)} /> : null} /></div> : null}
    {corre && !(v[0] < 900 && t > T_BAIXA + 1) ? <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={d} fill="none" stroke="rgba(20,6,0,.5)" strokeWidth={esp * 1.5} strokeLinejoin="round" transform={`translate(0 ${esp * 0.7})`} /><path d={d} fill="none" stroke="#7d0d14" strokeWidth={esp * 1.35} strokeLinejoin="round" /><path d={d} fill="none" stroke={VERMELHO} strokeWidth={esp} strokeLinejoin="round" /><path d={d} fill="none" stroke="#ff7a6e" strokeWidth={esp * 0.22} strokeDasharray={`${esp * 3} ${esp * 1.6}`} /></svg> : null}
    <Tela v={v}>{pg > 0 ? <div style={{ opacity: pg }}><Baloo x={540} y={232} fs={90} cor={CREMA} txt="¿QUIÉN DE TU FAMILIA" /><Baloo x={540} y={330} fs={90} cor={CREMA} txt="QUEDÓ DEL OTRO LADO?" /></div> : null}
      {g1 > 0 ? <div style={{ opacity: g1 }}><Baloo x={540} y={400} fs={146} cor="#fff" txt="NO TODOS" /><Baloo x={540} y={548} fs={116} cor="#fff" txt="CRUZARON LA" /><Baloo x={540} y={678} fs={146} cor="#fff" txt="FRONTERA" /></div> : null}
      {g2 > 0 ? <div style={{ opacity: g2 }}><Baloo x={540} y={400} fs={150} cor="#fff" txt="A MUCHOS," s={0.7 + 0.3 * out(lin(t, T_SW0, T_SW0 + 0.2))} />{t > em("la frontera los cruzó") - 0.05 ? <><Baloo x={540} y={552} fs={136} cor={OURO} txt="LA FRONTERA" s={0.7 + 0.3 * out(lin(t, em("la frontera los cruzó"), em("la frontera los cruzó") + 0.2))} /><Baloo x={540} y={696} fs={136} cor={OURO} txt="LOS CRUZÓ" s={0.7 + 0.3 * out(lin(t, em("los cruzó."), em("los cruzó.") + 0.2))} o={lin(t, em("los cruzó.") - 0.05, em("los cruzó.") + 0.05)} /></> : null}</div> : null}</Tela>
  </Vista2>; };
// a mesma janela, para mundos maiores que uma cama (sem recorte) e com uma folha presa à tela
const Vista2: React.FC<{ v: J; children: React.ReactNode }> = ({ v: [w, cx, cy], children }) => { const S = 1080 / w;
  return <AbsoluteFill style={{ background: "#120c08", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${540 - cx * S}px, ${960 - cy * S}px) scale(${S})` }}>{children}</div></AbsoluteFill>; };
const Tela: React.FC<{ v: J; children: React.ReactNode }> = ({ v: [w, cx, cy], children }) => { const S = 1080 / w; return <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `translate(${cx - 540 / S}px, ${cy - 960 / S}px) scale(${1 / S})` }}>{children}</div>; };

export const SHOTS_K: Shot[] = [plano(0, T_GUERRA, K1), plano(T_GUERRA, T_A, K2, 0.27), plano(T_SUENO, T_C, K3), plano(T_MONEDAS, T_GALLO, K4, 0.2), plano(T_CAMAS, T_D, K6), plano(T_COLCHA, FIM + 1, K7, 0.27)];
export const CARTOES_K: Cartao[] = [];
export const ROTULOS_K: Rotulo[] = [{ a: em("perder la guerra") - 0.35, b: em("y entregó más") + 0.1, txt: "MAPA REAL · 1846", cor: "branco" }, { a: em("más de la mitad"), b: em("con la gente"), txt: "MÁS DE LA MITAD", cor: "ouro" }];
// legenda: some enquanto a cobija ou a tela já dizem a mesma frase em letras grandes
export const MUDA_K: [number, number][] = [[0, 2.92], [TF1 + 0.12, em("Y ellos solo") - 0.02], [fim("siendo mexicanos.") + 0.12, T_PERO + 0.02], [em("no todos cruzaron") - 0.05, em("Y aquella primera") - 0.1]];
export const CENTRO_K = (t: number) => ((t > 2.75 && t < em("Se movió la raya") - 0.02) || (t > em("Y ellos solo") - 0.02 && t < T_PERO - 0.02) ? 0.53 : t > TF0 - 0.3 && t < T_PERO - 0.02 ? 0.385 : t > T_PERO - 0.02 && t < T_GUERRA ? 0.777 : t < TF0 - 0.3 || (t > T_SUENO && t < T_VIA) ? 0.8 : (t > TF0 - 0.3 && t < TF1 + 0.4) || (t > T_PERO && t < T_GUERRA) || (t > em("Tres banderas, la") - 0.2 && t < T_D) ? 0.8 : 0.71);
// SOM: ver sons.py (o diretor monta a trilha).
void RAZAO; void NP; void linha;
