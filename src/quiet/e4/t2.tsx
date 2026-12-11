// Trecho 2 da abertura do ep. 4 (15,55 → 43,30 s): com 4 horas de vida, «você» deduz só ouvindo como ganhar a mamadeira.
// Planos: berro em plano fechado (WALK ✗ TALK ✗) → ponto de vista do berço (o alcance de 10 polegadas) → «listen» (troca para
// a cara de quem escuta, ondas de som saindo dos outros berços) → a enfermeira lenta ao fundo (passos espaçados, SLOW) → os
// dois bebês que pararam (anéis 1 e 2, cabeça quieta por cima da foto) → ela correndo (FAST) → a mamadeira naquele berço →
// plano aberto, NOISE = NORMAL / SILENCE = ALARM, cartão REAL do Apgar → o experimento: berro, e para na palavra «stop» →
// a enfermeira vira, o café voa, «Why did this one stop?!» → do berço, ela debruçada e o cronômetro até 00:40 → a mamadeira,
// «00:40» no canto do olho, a câmera empurrando para os olhos (o trecho 3 abre no olho).
// Cenários sempre por cen()/fat() de ./comum: quando as fatias chegarem, confira os índices I_* abaixo com
// public/quiet/prof/e4-cen-bercario-p0…p4.png (em que fatia está cada berço/pessoa) e refaça uma prancha.
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { AMARELO, CIANO, F, K, O, TOM, clamp, outC } from "../kit";
import { H, PX, Wp, boneco, face, lin, pt, seca, useNow } from "../camadas";
import type { Luz, Pose, V2 } from "../camadas";
import { anel, balao, liga, medida, olho, rotulo, rotuloCss } from "../pecas";
import type { CartaoReal } from "../pecas";
import type { Dia } from "./dia";
import { BERCO, cen, fat } from "./comum";

const BERC = "e4-cen-bercario", TETO = "e4-cen-teto";
const alt = (px: number, d: number) => (px * PX * d) / F; // altura em mundo de algo com px de altura na foto, na fatia d
// alvo de câmera para o ponto p (mundo, profundidade d) cair no ponto (sx, sy) da tela com a câmera em z
const mira = (p: V2, d: number, z: number, sx: number, sy: number): [number, number] =>
  [p[0] - ((sx - 960) * (d - z)) / F, p[1] - ((sy - 540) * (d - z)) / F];

// ---------- fatias do berçário em que está cada coisa (0 = fundo … 4 = frente; conferido em prof/e4-cen-bercario-p*.png) ----------
const I_VOCE = 4, I_FUNDO = 1, I_MEIO = 2;
// os bebês da foto (centro da cabeça e raio em px da foto) e a fatia de cada um
type Bebe = { px: number; py: number; r: number; i: number };
const BB: Record<string, Bebe> = {
  A: { px: 60, py: 580, r: 68, i: 4 }, B: { px: 190, py: 477, r: 64, i: 3 }, C: { px: 308, py: 379, r: 50, i: 2 },
  D: { px: 403, py: 317, r: 43, i: 2 }, E: { px: 470, py: 269, r: 35, i: 1 },
  F: { px: 1375, py: 562, r: 68, i: 4 }, G: { px: 1256, py: 454, r: 52, i: 3 }, Hh: { px: 1171, py: 371, r: 44, i: 2 },
  I: { px: 1098, py: 312, r: 37, i: 1 }, J: { px: 1048, py: 273, r: 33, i: 1 },
};
// As câmeras e os rótulos escritos com números soltos nasceram com a foto inteira a d = 10 (onde hoje está só a fatia da
// frente). kd leva uma chave dessas para a fatia do alvo (profundidade d): o alvo fica no quadro igual ao que era e as
// outras fatias ganham paralaxe. em(n, d) leva um tamanho escrito para d = 10 à profundidade d.
const kd = (d: number, t: number, [x, y]: [number, number], z: number, r = 0, e?: Key[5]): Key => K(t, [(x * d) / 10, (y * d) / 10], (z * d) / 10, r, e);
const em = (n: number, d: number) => (n * d) / 10;
const dBebe = (b: Bebe) => fat(BERC, b.i) - 0.03;
const cabBebe = (b: Bebe): V2 => Wp(b.px, b.py, dBebe(b));
const rBebe = (b: Bebe) => alt(b.r, dBebe(b));

// ---------- o berço de «você» (mesmo lugar do trecho 1: BERCO em ./comum) ----------
const VD = fat(BERC, I_VOCE) - 0.05, [VX, VY] = Wp(BERCO.px, BERCO.py, VD), VH = alt(BERCO.hpx, VD);
const vpt = (fx: number, fy: number) => pt("e4-bebe-berra", VX, fx, fy, VH, VY);
const CAB = vpt(0.39, 0.2), BOCA = vpt(0.405, 0.225), PERNAS = vpt(0.58, 0.49), R_CAB = VH * 0.094;
const LUZ_B: Luz = { ang: 32, comp: 0.22, forca: 0.32 }; // luz do teto do berçário vinda do alto à esquerda
const voce = (poses: Pose[], extra: { from?: number; to?: number } = {}) => boneco(poses, VX, VY, VD, VH, { luz: LUZ_B, ...extra });

// ---------- peças do trecho (camadas do mundo, coordenadas de mundo na profundidade d) ----------
const brilho = (px: number) => `drop-shadow(0 0 ${px.toFixed(1)}px rgba(63,230,255,.95)) drop-shadow(0 0 ${(px * 3).toFixed(1)}px rgba(63,230,255,.4))`;
type Bx = { x0: number; y0: number; ww: number; hh: number };
const bx = (pts: V2[], m: number): Bx => {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = Math.min(...xs) - m, y0 = Math.min(...ys) - m;
  return { x0, y0, ww: Math.max(...xs) + m - x0, hh: Math.max(...ys) + m - y0 };
};
// svg em coordenadas de mundo, preso ao mundo na profundidade d
const svgMundo = (b: Bx, d: number, esp: number, el: React.ReactNode, from?: number, to?: number): Layer =>
  H((w, h) => (
    <svg viewBox={`${b.x0} ${b.y0} ${b.ww} ${b.hh}`} width={w} height={h}
      style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: brilho(Math.max(1.5, ((esp * w) / b.ww) * 1.3)) }}>{el}</svg>
  ), b.x0 + b.ww / 2, b.y0 + b.hh / 2, d, b.ww, b.hh, { from, to });

// ondas de som: três arcos finos que saem da cabeça de um bebê berrando na direção ang (rad), sem parar, de from até ate
const Ondas: React.FC<{ p: V2; r: number; ang: number; from: number; ate: number; esp: number }> = ({ p, r, ang, from, ate, esp }) => {
  const t = useNow();
  if (t < from || t >= ate) return null;
  const ent = clamp((t - from) / 0.15), sai = 1 - clamp((t - (ate - 0.1)) / 0.1);
  return <>{[0, 1, 2].map((i) => {
    const ph = ((((t - from) / 0.75 + i / 3) % 1) + 1) % 1, R = r * (1.25 + 1.4 * ph), a0 = ang - 0.55, a1 = ang + 0.55;
    return <path key={i} d={`M ${p[0] + R * Math.cos(a0)} ${p[1] + R * Math.sin(a0)} A ${R} ${R} 0 0 1 ${p[0] + R * Math.cos(a1)} ${p[1] + R * Math.sin(a1)}`}
      stroke={CIANO} strokeWidth={esp * (1 - 0.4 * ph)} fill="none" strokeLinecap="round" opacity={(1 - ph) * 0.95 * ent * sai} />;
  })}</>;
};
const ondas = (b: Bebe, from: number, ate: number): Layer => {
  const p = cabBebe(b), r = rBebe(b), ang = Math.atan2(CAB[1] - p[1], CAB[0] - p[0]), esp = r * 0.07;
  return svgMundo(bx([p], r * 2.9), dBebe(b) - 0.01, esp, <Ondas p={p} r={r} ang={ang} from={from} ate={ate} esp={esp} />, from, ate);
};
const ondasDe = (nomes: string[], from: number, ate: number | Record<string, number>) =>
  nomes.map((n) => ondas(BB[n], from, typeof ate === "number" ? ate : ate[n] ?? 1e9));

// marcas de passo no chão (pegada de sola + calcanhar, achatada pela perspectiva), cada uma acende no seu tempo
const Passos: React.FC<{ pts: V2[]; ts: number[]; w: number; esp: number }> = ({ pts, ts, w, esp }) => {
  const t = useNow();
  return <>{pts.map((p, i) => {
    const q = lin(t, ts[i], ts[i] + 0.06);
    if (q <= 0) return null;
    const o = q * (1 - 0.5 * clamp((t - ts[i] - 1.2) / 1.5));
    return (
      <g key={i} opacity={o}>
        <ellipse cx={p[0]} cy={p[1]} rx={w * 0.34} ry={w * 0.12} stroke={CIANO} strokeWidth={esp} fill="rgba(63,230,255,.18)" />
        <ellipse cx={p[0] + w * 0.46} cy={p[1]} rx={w * 0.12} ry={w * 0.09} stroke={CIANO} strokeWidth={esp} fill="rgba(63,230,255,.18)" />
      </g>
    );
  })}</>;
};
// pontos da foto (px) no chão da fatia d; espelha a pegada quando se anda para a esquerda (calcanhar à direita)
const passos = (fotoPts: V2[], ts: number[], d: number, wpx: number, esquerda = true): Layer => {
  const pts = fotoPts.map(([x, y]) => Wp(x, y, d)), w = alt(wpx, d), esp = w * 0.07;
  const el = <g transform={esquerda ? undefined : `scale(-1 1)`}><Passos pts={esquerda ? pts : pts.map(([x, y]) => [-x, y] as V2)} ts={ts} w={w} esp={esp} /></g>;
  const b = bx(pts, w * 0.9);
  return svgMundo(b, d, esp, el, Math.min(...ts));
};

// cabeça quieta por cima de um bebê da foto que parou de berrar: círculo preto com a borda quente da foto, dois olhos
// brancos abertos, sem boca (o desenho do elenco). Entra seca na palavra.
const Quieta: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const q = lin(useNow(), from, from + 0.06);
  if (q <= 0) return null;
  const r = w / 2;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${1.05 - 0.05 * outC(q)})` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle at 36% 30%, #2b2520 0, #0c0a08 52%, #050403 100%)",
        boxShadow: `inset ${r * 0.07}px ${r * 0.05}px ${r * 0.09}px rgba(255,160,80,.42), 0 0 0 ${r * 0.03}px #1a0e06, 0 ${r * 0.05}px ${r * 0.12}px rgba(0,0,0,.5)` }} />
      {[-1, 1].map((s) => (
        // olho meio fechado, como o do elenco: a pálpebra preta cobre a metade de cima (olho redondo arregalado lia «fofo»)
        <div key={s} style={{ position: "absolute", left: r + s * r * 0.34 - r * 0.17, top: r * 0.78 - r * 0.21, width: r * 0.34, height: r * 0.42, borderRadius: "50%", background: "#fbfbf8", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: r * 0.11, top: r * 0.2, width: r * 0.12, height: r * 0.12, borderRadius: "50%", background: "#000" }} />
          <div style={{ position: "absolute", left: -r * 0.05, top: -r * 0.02, width: r * 0.44, height: r * 0.2, background: "#0c0a08", transform: `rotate(${s * 7}deg)` }} />
        </div>
      ))}
    </div>
  );
};
const quieta = (b: Bebe, from: number, to?: number): Layer => {
  const p = cabBebe(b), r = rBebe(b) * 1.07;
  return H((w, h) => <Quieta w={w} h={h} from={from} />, p[0], p[1], dBebe(b) - 0.005, 2 * r, 2 * r, { from, to });
};

// rótulo com um ✗ desenhado (a Anton não tem o glifo): «WALK ✗»
const RotX: React.FC<{ txt: string; tam: number; from: number }> = ({ txt, tam, from }) => {
  const q = lin(useNow(), from, from + 0.08);
  if (q <= 0) return null;
  return (
    <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%, -50%) scale(${0.86 + 0.14 * outC(q)})`,
      display: "flex", alignItems: "center", gap: tam * 0.22, ...rotuloCss(tam) }}>
      <span>{txt}</span>
      <svg width={tam * 0.72} height={tam * 0.72} viewBox="-10 -10 20 20" style={{ overflow: "visible" }}>
        <path d="M -7 -7 L 7 7 M 7 -7 L -7 7" stroke="#000" strokeWidth={7} strokeLinecap="round" />
        <path d="M -7 -7 L 7 7 M 7 -7 L -7 7" stroke={AMARELO} strokeWidth={3.8} strokeLinecap="round" />
      </svg>
    </div>
  );
};
const rotX = (txt: string, p: V2, d: number, tam: number, from: number, to?: number): Layer => {
  const ww = (txt.length * 0.46 + 1.4) * tam, hh = tam * 1.7;
  return H((w, h) => <div style={{ position: "relative", width: w, height: h }}><RotX txt={txt} tam={(tam * w) / ww} from={from} /></div>, p[0], p[1], d, ww, hh, { from, to });
};

// o alcance da vista: meio círculo ciano em volta do ponto de onde «você» olha (embaixo, fora do quadro)
const Alcance: React.FC<{ c: V2; r: number; esp: number; from: number }> = ({ c, r, esp, from }) => {
  const q = outC(lin(useNow(), from, from + 0.35));
  return (<>
    <path d={`M ${c[0] - r} ${c[1]} A ${r} ${r} 0 0 1 ${c[0] + r} ${c[1]}`} stroke={CIANO} strokeWidth={esp} fill="none" pathLength={1}
      strokeDasharray="1 1" strokeDashoffset={1 - q} strokeLinecap="round" />
    {q > 0.97 ? <path d={`M ${c[0] - r * 0.9} ${c[1]} A ${r * 0.9} ${r * 0.9} 0 0 1 ${c[0] + r * 0.9} ${c[1]}`} stroke={CIANO} strokeWidth={esp * 0.45}
      fill="none" strokeDasharray={`${r * 0.05} ${r * 0.05}`} opacity={0.6} /> : null}
  </>);
};

// o mundo além de 10 polegadas: a mesma foto do cenário, desfocada e mais escura, com um furo nítido em volta de (cx, cy)
// (px da foto) de raio R. Fica por cima das fatias; o furo deixa ver a foto nítida embaixo. Opacidade sobe de a0 a a1.
const Desfoque: React.FC<{ src: string; c: V2; R: number; a0: number; a1: number; blur: number }> = ({ src, c, R, a0, a1, blur }) => {
  const o = lin(useNow(), a0, a1), X = c[0] * PX, Y = c[1] * PX, RR = R * PX;
  const mask = `radial-gradient(circle at ${X}px ${Y}px, transparent ${RR - 90}px, #000 ${RR + 110}px)`;
  if (o <= 0) return null;
  return (
    <div style={{ width: 2100, height: 1400, opacity: o, WebkitMaskImage: mask, maskImage: mask }}>
      <Img src={staticFile(`quiet/${src}.jpg`)} maxRetries={10} style={{ width: 2100, height: 1400, display: "block", filter: `blur(${blur}px) brightness(.74) saturate(.85)` }} />
    </div>
  );
};
const desfoque = (src: string, d: number, c: V2, R: number, a0: number, a1: number, blur = 16): Layer =>
  ({ html: <Desfoque src={src} c={c} R={R} a0={a0} a1={a1} blur={blur} />, w: 2100, h: 1400, x: 0, y: 0, d, sharp: true });

// cronômetro do olhar do QI: o mostrador ciano enche e o número (amarelo, Anton) conta de 00:00 até 00:ate em dur s
const Crono: React.FC<{ w: number; h: number; from: number; dur: number; ate: number }> = ({ w, h, from, dur, ate }) => {
  const t = useNow(), q = lin(t, from, from + 0.08);
  if (q <= 0) return null;
  const p = clamp((t - from) / dur), n = Math.floor(ate * p + 1e-6), rr = h * 0.34, tam = h * 0.66;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", gap: h * 0.16, transform: `scale(${0.86 + 0.14 * outC(q)})` }}>
      <svg width={rr * 2.4} height={rr * 2.4} viewBox={`${-rr * 1.2} ${-rr * 1.2} ${rr * 2.4} ${rr * 2.4}`} style={{ overflow: "visible", filter: brilho(rr * 0.09) }}>
        <circle r={rr} stroke={CIANO} strokeWidth={rr * 0.08} fill="rgba(0,0,0,.25)" opacity={0.45} />
        <circle r={rr} stroke={CIANO} strokeWidth={rr * 0.14} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} transform="rotate(-90)" strokeLinecap="round" />
        <line x1={0} y1={0} x2={rr * 0.74 * Math.sin(p * 2 * Math.PI)} y2={-rr * 0.74 * Math.cos(p * 2 * Math.PI)} stroke={CIANO} strokeWidth={rr * 0.1} strokeLinecap="round" />
      </svg>
      <div style={rotuloCss(tam)}>{`00:${String(n).padStart(2, "0")}`}</div>
    </div>
  );
};

// ---------- tempos (palavras.json) ----------
const T_WALK = 16.24, T_TALK = 16.94, T_ONLY = 17.98, T_SEE = 18.18, T_ABOUT = 18.78, T_LISTEN = 20.72;
const T_SLOW = 22.24, T_TWICE = 23.84, T_NOW = 24.08, T_STOPPED = 25.4, T_SHE = 27.02, T_RAN = 27.24, T_GOT = 28.72, T_BOTTLE = 29.18;
const T_NOISE = 31.2, T_SILENCE = 32.7, T_ALARM = 34.02, T_FIRST = 35.68, T_MID = 36.74, T_STOP = 38.02;
const T_WHY = 38.96, T_FIM_WHY = 40.4, T_FORTY = 40.86, T_YOU = 42.26;
// cortes
const C1 = 15.55, C2 = 17.2, C3 = 20.05, C4 = 21.7, C5 = 23.6, C6 = 27.0, C7 = 28.2, C8 = 29.7, C9 = 34.88, C10 = 38.45, C11 = 40.85, C12 = 42.22, FIM = 43.3;

const POEIRA = { poeira: 10 };
const RAIOS = { poeira: 10, raios: { x: 0.24, ang: 24, forca: 0.28 } };
const dFrente = fat(BERC, 4) - 0.12; // rótulos soltos: na frente de todas as fatias

// ---------- 1 · «You can't walk or talk»: o berro em plano fechado ----------
const s1: Shot = { a: C1, b: C2, fade: 0, tone: TOM, focus: VD, atmos: { poeira: 6 },
  layers: [...cen(BERC), ...voce([[-1e9, "e4-bebe-berra"]]),
    liga([PERNAS[0] + 20, PERNAS[1]], [PERNAS[0] + 130, PERNAS[1] + 8], VD - 0.02, T_WALK - 0.05, undefined, { esp: 2.2 }),
    rotX("WALK", [PERNAS[0] + 205, PERNAS[1] + 10], VD - 0.03, 30, T_WALK),
    liga([BOCA[0] + 38, BOCA[1] - 4], [BOCA[0] + 120, BOCA[1] - 28], VD - 0.02, T_TALK - 0.05, undefined, { esp: 2.2 }),
    rotX("TALK", [BOCA[0] + 192, BOCA[1] - 34], VD - 0.03, 30, T_TALK)],
  cam: [K(C1, mira(CAB, VD, 5.7, 760, 420), 5.7), K(C2, mira(CAB, VD, 6.15, 700, 410), 6.15, 0, "l")] };

// ---------- 2 · «you can only see clearly about ten inches»: o ponto de vista do berço ----------
const dT = fat(TETO, 4) - 0.02, dTM = dT - 0.03;
const ZONA: V2 = [768, 1080], R_ZONA = 430; // centro (abaixo da foto: onde estão os olhos) e raio, em px da foto
const zc = Wp(ZONA[0], ZONA[1], dTM), zr = alt(R_ZONA, dTM);
const s2: Shot = { a: C2, b: C3, fade: 0.2, tone: TOM, focus: dT,
  layers: [...cen(TETO), desfoque(TETO, dT, ZONA, R_ZONA, T_ONLY, T_SEE + 0.3),
    svgMundo(bx([[zc[0] - zr, zc[1] - zr], [zc[0] + zr, zc[1]]], 20), dTM, zr * 0.012, <Alcance c={zc} r={zr} esp={zr * 0.012} from={T_SEE} />, T_SEE),
    medida(Wp(768, 1008, dTM), Wp(768, ZONA[1] - R_ZONA + 4, dTM), dTM, T_ABOUT, undefined, undefined, { esp: zr * 0.009 }),
    rotulo("10 in", Wp(768 + 62, (1008 + ZONA[1] - R_ZONA) / 2, dTM), dTM, T_ABOUT + 0.38, undefined, 58)],
  cam: [K(C2, [0, 205], 0.9, -2.5), K(C3, [25, 170], 1.55, 1, "l")] };

// ---------- 3 · «But you can listen.»: volta ao berço, troca seca para quem escuta; ondas dos outros berços ----------
// sem impacto em «listen» (crítico de 10/12 19h17: 9 impactos no trecho; este não cobre corte nem dedução)
const s3: Shot = { a: C3, b: C4, fade: 0.2, tone: TOM, focus: VD, atmos: POEIRA,
  layers: [...cen(BERC), ...voce([[-1e9, "e4-bebe-berra"], [T_LISTEN, "e4-bebe-escuta"]]),
    ...ondasDe(["C", "D", "E", "Hh", "I", "J"], T_LISTEN, C4 + 0.3)],
  cam: [K(C3, mira(CAB, VD, 3.0, 900, 640), 3.0), K(C4, mira(CAB, VD, 3.6, 860, 660), 3.6, 0, "l")] };

// ---------- 4 · «Screaming gets slow footsteps.»: a enfermeira ao fundo, devagar ----------
const dN4 = fat(BERC, I_FUNDO) - 0.04, N4_H = alt(285, dN4), [N4_X, N4_Y] = Wp(900, 405, dN4), N4_DX = 100 * PX; // anda 100 px da foto
const anda = (t: number) => ({ dx: -N4_DX * clamp((t - C4) / (C5 - C4)) });
const s4: Shot = { a: C4, b: C5, fade: 0.2, tone: TOM, focus: dN4, atmos: POEIRA,
  layers: [...cen(BERC), ...ondasDe(["C", "D", "E", "Hh", "I", "J"], C4 - 0.2, C5 + 0.3),
    ...boneco("e4-enf-anda", N4_X, N4_Y, dN4, N4_H, { luz: LUZ_B, mv: anda }),
    passos([[905, 409], [875, 402], [845, 409], [815, 402]], [21.86, 22.45, 23.0, 23.5], dN4 - 0.005, 32),
    rotulo("SLOW", Wp(745, 205, dN4 - 0.01), dN4 - 0.01, T_SLOW, undefined, em(46, dN4))],
  cam: [kd(dN4, C4, [160, -312], 2.9), kd(dN4, C5, [80, -312], 3.3, 0, "l")] };

// ---------- 5 · «But twice now, a baby has stopped mid-scream»: os dois que pararam ----------
const s5: Shot = { a: C5, b: C6, fade: 0.2, tone: TOM, focus: VD, atmos: RAIOS,
  layers: [...cen(BERC), ...voce([[-1e9, "e4-bebe-escuta"]]),
    ...ondasDe(["A", "B", "C", "D", "E", "F", "G", "Hh", "I", "J"], C5 - 0.2, { B: T_STOPPED, G: T_STOPPED }),
    anel(cabBebe(BB.B), dBebe(BB.B) - 0.012, rBebe(BB.B) * 1.3, T_TWICE, "1", undefined, { tam: rBebe(BB.B) * 0.95 }),
    anel(cabBebe(BB.G), dBebe(BB.G) - 0.012, rBebe(BB.G) * 1.35, T_NOW, "2", undefined, { tam: rBebe(BB.G) * 1.1, lado: -1 }),
    quieta(BB.B, T_STOPPED), quieta(BB.G, T_STOPPED)],
  cam: [K(C5, [-35, 10], 0.15), K(T_STOPPED - 0.05, [-20, 15], 0.45, 0, "l"), K(T_STOPPED + 0.25, [-60, 30], 0.85, 0, "o"), K(C6 + 0.15, [-75, 35], 1.0, 0, "l")] };

// ---------- 6 · «and she ran,»: ela atravessa correndo para o berço 1 ----------
const dN6 = fat(BERC, I_MEIO) - 0.04, N6_H = alt(545, dN6), [N6_X, N6_Y] = Wp(545, 706, dN6);
const corre6 = (t: number) => { const s = seca(T_SHE, dN6, alt(640, dN6), 0, 0.2)(t); return { dx: s.dx - 26 * PX * clamp((t - T_SHE - 0.2) / 1.0) }; };
const s6: Shot = { a: C6, b: C7, fade: 0, tone: TOM, focus: dN6, hits: [T_RAN], atmos: POEIRA,
  layers: [...cen(BERC), ...ondasDe(["A", "C", "D", "E", "F", "Hh", "I", "J"], C6 - 0.2, C7 + 0.3), quieta(BB.B, C6 - 0.2), quieta(BB.G, C6 - 0.2),
    ...boneco("e4-enf-corre", N6_X, N6_Y, dN6, N6_H, { flip: true, from: T_SHE, mv: corre6, luz: LUZ_B }),
    passos([[1185, 718], [1120, 706], [1055, 718], [990, 706], [925, 718], [860, 706], [795, 718], [730, 706], [665, 718], [600, 706]],
      [27.03, 27.05, 27.07, 27.09, 27.11, 27.13, 27.15, 27.17, 27.19, 27.21], dN6 - 0.005, 34),
    rotulo("FAST", Wp(745, 175, dN6 - 0.01), dN6 - 0.01, T_RAN + 0.06, undefined, em(58, dN6))],
  cam: [kd(dN6, C6, [-125, -95], 0.7), kd(dN6, C7, [-160, -112], 1.1, 0, "l")] };

// ---------- 7 · «and that baby got the bottle.»: a mamadeira aparece no berço 1 ----------
const dB7 = dBebe(BB.B), MAM_H = alt(150, dB7), [MAM_X, MAM_Y] = Wp(276, 552, dB7 - 0.01);
const s7: Shot = { a: C7, b: C8, fade: 0.2, tone: TOM, focus: dB7, atmos: POEIRA,
  layers: [...cen(BERC), ...ondasDe(["A", "C", "D"], C7 - 0.2, C8 + 0.3), quieta(BB.B, C7 - 0.2),
    ...boneco("e4-t2-mamadeira", MAM_X, MAM_Y, dB7 - 0.01, MAM_H, { from: T_GOT, mv: seca(T_GOT, dB7 - 0.01, 0, -alt(160, dB7), 0.13), luz: { ang: 32, comp: 0.14, forca: 0.3 } }),
    anel([MAM_X, MAM_Y - MAM_H * 0.5], dB7 - 0.02, MAM_H * 0.62, T_BOTTLE, undefined, undefined, { esp: MAM_H * 0.022 })],
  cam: [kd(dB7, C7, [-555, -60], 4.9), kd(dB7, C8, [-560, -45], 5.4, 0, "l")] };

// ---------- 8 · «So in here, noise is normal, and silence is the alarm.»: a conclusão ----------
const s8: Shot = { a: C8, b: C9, fade: 0.2, tone: TOM, focus: VD, hits: [T_ALARM], atmos: RAIOS,
  layers: [...cen(BERC), ...voce([[-1e9, "e4-bebe-escuta"]]),
    ...ondasDe(["A", "B", "C", "D", "E", "F", "G", "Hh", "I", "J"], C8 - 0.2, T_SILENCE),
    rotulo("NOISE = NORMAL", Wp(768, 232, dFrente), dFrente, T_NOISE, undefined, 64),
    rotulo("SILENCE = ALARM", Wp(768, 332, dFrente), dFrente, T_SILENCE, undefined, 64)],
  cam: [K(C8, [-300, -40], 2.2), K(30.6, [-270, -30], 2.0, 0, "l"), K(T_NOISE + 0.1, [0, 5], 0.15, 0, "io"),
    K(T_SILENCE, [10, 15], 0.35, 0, "l"), K(T_ALARM, [0, 22], 1.25, 0, "i"), K(C9 + 0.15, [0, 24], 1.4, 0, "l")] };

// ---------- 9 · «You run your first experiment: mid-scream, you stop.»: a piada do minuto ----------
const s9: Shot = { a: C9, b: C10, fade: 0, tone: TOM, focus: VD, hits: [T_STOP], atmos: { poeira: 6 },
  // em «stop» a cara é a de sempre (olho meio fechado, boca fechada): cálculo, não susto. A pose `e4-bebe-para`, de olho
  // arregalado, lia como espanto (crítico de 10/12) e ficou de fora
  layers: [...cen(BERC), ...voce([[-1e9, "e4-bebe-berra"], [T_STOP, "e4-bebe-escuta"]]),
    rotulo("EXPERIMENT #1", [CAB[0] + 205, CAB[1] - 62], VD - 0.03, T_FIRST, undefined, 24),
    anel(BOCA, VD - 0.02, R_CAB * 0.42, T_MID, undefined, T_STOP, { esp: R_CAB * 0.03 })],
  cam: [K(C9, mira(CAB, VD, 6.2, 690, 500), 6.2), K(T_MID, mira(CAB, VD, 6.6, 720, 510), 6.6, 0, "io"),
    K(T_STOP, mira(CAB, VD, 7.05, 760, 520), 7.05, 0, "io"), K(C10 + 0.2, mira(CAB, VD, 7.15, 770, 522), 7.15, 0, "l")] };

// ---------- 10 · a enfermeira: vira (o café voa), «Why did this one stop?!», e vem correndo ----------
const dN10 = fat(BERC, I_MEIO) - 0.04, N10_H = alt(430, dN10), [N10_X, N10_Y] = Wp(800, 530, dN10);
const cabN = face("e4-enf-vira", N10_X, N10_H, N10_Y);
// cresce menos: com 1 + 1,25·e a cabeça saía pelo alto do quadro nos 5 últimos quadros (crítico de 10/12 19h17)
const vem = (t: number) => { const u = clamp((t - T_FIM_WHY) / 0.45), e = u * u; return { s: 1 + 0.6 * e, dy: 280 * e }; };
const s10: Shot = { a: C10, b: C11, fade: 0.15, tone: TOM, focus: dN10, atmos: POEIRA,
  layers: [...cen(BERC), ...ondasDe(["C", "D", "E", "Hh", "I", "J"], C10 - 0.2, C11 + 0.3),
    ...boneco([[-1e9, "e4-enf-vira"], [T_FIM_WHY, "e4-enf-corre"]], N10_X, N10_Y, dN10, N10_H, { luz: LUZ_B, mv: vem }),
    balao("Why did this one stop?!", [cabN[0] + N10_H * 0.2, cabN[1] + N10_H * 0.1], dN10, T_WHY, T_FIM_WHY, "d", { larg: 13, tam: N10_H * 0.07 })],
  cam: [K(C10, mira([N10_X, N10_Y - N10_H * 0.5], dN10, em(2.0, dN10), 720, 470), em(2.0, dN10)),
    K(T_FIM_WHY, mira([N10_X, N10_Y - N10_H * 0.5], dN10, em(2.35, dN10), 760, 480), em(2.35, dN10), 0, "l"),
    K(C11 + 0.1, mira([N10_X, N10_Y - N10_H * 0.5], dN10, em(2.5, dN10), 800, 460), em(2.5, dN10), 0, "i")] };

// ---------- 11 · «Forty seconds later»: do berço, ela debruçada; o cronômetro até 00:40 ----------
const dDeb = fat(TETO, 4) - 0.9;
const s11: Shot = { a: C11, b: C12, fade: 0, tone: TOM, focus: dDeb,
  layers: [...cen(TETO), desfoque(TETO, dT, ZONA, R_ZONA, C11 - 1, C11 - 0.5),
    // entra de baixo (o teto aparece por cima da cabeça dela); de cima, os 2 primeiros quadros eram um tronco sem cabeça
    // com a borda do recorte à mostra (crítico de 10/12 19h17)
    O("e4-enf-debruca", 0, 0, dDeb, (1400 * dDeb) / F, { sharp: true, mv: seca(T_FORTY, dDeb, 0, 300, 0.12) }),
    H((w, h) => <Crono w={w} h={h} from={T_FORTY} dur={1.06} ate={40} />, 520, -190, dDeb - 0.05, 420, 110, { from: T_FORTY })],
  cam: [K(C11, [0, 110], 0.4, -3), K(C12, [20, 100], 0.9, -1, "l")] };

// ---------- 12 · «you have a bottle.»: a mamadeira, 00:40 no canto do olho, a câmera empurrando para os olhos ----------
// recorte e4-bebe-mamadeira (833×917) na profundidade 5, centro em (10, 233) de mundo, 1046 de altura: com a câmera em z = 0
// a imagem vai de x = 30 a 1930 na tela (a manga mal recortada da direita e o corte de baixo ficam fora do quadro).
const dM = 5, M_H = 1046, M_W = (M_H * 833) / 917, M_X = 10, M_Y = 233;
const mp = (fx: number, fy: number): V2 => [M_X - M_W / 2 + fx * M_W, M_Y - M_H / 2 + fy * M_H];
const OLHO_M = mp(0.41, 0.215), OLHOS_M = mp(0.3, 0.245);
const s12: Shot = { a: C12, b: FIM, fade: 0, tone: TOM, focus: dM, atmos: { poeira: 6 },
  layers: [...cen(BERC), O("e4-bebe-mamadeira", M_X, M_Y, dM, M_H, { sharp: true }),
    olho([OLHO_M[0] + 55, OLHO_M[1] - 5], dM, "00:40", T_YOU, undefined, { tam: 44 })],
  cam: [K(C12, [0, 0], 0.15), K(FIM, [OLHOS_M[0] * 0.8, OLHOS_M[1] * 0.8], 1.3, 0, "l")] };

export const SHOTS: Shot[] = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12];
// a frase honesta do FATOS.md §2 (Apgar: choro forte = nota máxima; índice de 1952, foto de 1966); a cena do silêncio é ficção
// a fonte em letra que se lê no celular (com 22 px ela tinha ≈ 3 px na largura do telefone); o crédito da foto vai na descrição
// v3 (crítico de 10/12 21h): o texto da v1 com a fonte da foto de volta (regra «com fonte e ano»), letra 28 em vez de 16
// (legível no celular), foto alta o bastante para o bebê do exame aparecer, e o cartão sai no corte de C9.
export const CARTOES: CartaoReal[] = [{ src: "real/e4-apgar.jpg", a: 31.0, b: C9, w: 470, h: 480, tam: 28,
  fonte: "Dr. Virginia Apgar's newborn score, 1952: a strong cry earns top points. Photo: Library of Congress, 1966" }];
export const DIAS: Dia[] = [];
