// Küster Konrad ep. 7, capítulo 5 (quadros 3042 → 4082, 101,40 → 136,07 s): o cético do Donnerstag, a balança, a 3ª pista, o Passah e o Todestag.
// S1 studio    101,40 → 118,40  do RUBI chapado (o sol de Roma) o vermelho encolhe até o crachá do SKEPTIKER; folha «DONNERSTAG»; raio de papel
//                               «DONAR» (o deus só como raio); o Konrad concorda em «sitzt»; o ZEUGE mostra a agenda «DONNERSTAG» e dá de ombros;
//                               a BALANÇA (o mecanismo): «WOCHENTAG» sobe leve, «WEIHNACHTEN» desce de uma vez; o letreiro vira a sacristia: mergulho.
// S2 sakristei 118,40 → 120,50  quadro de cortiça: «1. SPUR», «2. SPUR» e o «3. SPUR» que acende; mergulho no cartão; a neve vira flor (Frühjahr).
// S3 abendmahl 120,50 → 130,95  o cenáculo vazio (sem figura): «PASSAH»; o pão se parte sozinho em «Brot»; Lukas 22,19 em Fraktur, câmera travada;
//                               «GEBURT: —» desce vazio e o Konrad sobe embaixo e dá de ombros; recuo: adultos de papel sentam em fileiras, o ZEUGE
//                               na ponta da de trás, de frente; «TODESTAG» (impacto 130,51).
// S4 abendmahl 130,95 → 136,07  o cartaz desenrola: «2025», «270.000» escrito com a câmera travada; as barras 176.000 × 270.000; a câmera desce à
//                               lamparina e a chama enche a lente: AMBAR chapado no quadro 4082.
// Peças novas (só aqui): Encolhe (o RUBI que vira crachá), Folha, Raio, Agenda, Waage (a balança), PortalMQ, Quadro (cortiça), PortalSpur, Flocken
// (neve → flor), Brot (o pão que se parte), Zitat (Lukas 22,19), Geburt (cartão vazio), Reihe (encosto das cadeiras), Plakat (o cartaz dos
// números), Flamme e Remendo (a chama da lamparina; o remendo cobre a chama pintada na fatia da parede), ChamaTela.
import React from "react";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { camAt } from "../../ponzi/motor";
import { AMBAR, BGP, Cena, DS, F, FACE, FOLHA, FRAKTUR, H, K, PLACA, PX, RUBI, T, TINTA, Wp, backOut, lin, mergulho, nitido, outC, useNow } from "../kit";
import type { V2 } from "../kit";
import { boneco, pose, pulo, rosto, vem } from "../boneco";
import { Q } from "./comum";

const A = Q[4] / 30, B = Q[5] / 30;                 // 101,40 e 136,067
const CUT1 = 3552 / 30, CUT2 = 3615 / 30;            // fim do mergulho no letreiro (→ sakristei) e no cartão «3. SPUR» (→ abendmahl)
const T34 = 130.95;                                  // abendmahl: fim do plano do impacto (a câmera já viaja; a ampliação do impacto some na viagem)
const px = (tela: number, d: number) => (tela * d) / F;
const pin = (p: number, d: number) => (p * PX * d) / F;    // px da pintura → mundo na profundidade d
// alvo de câmera que põe o ponto de mundo w (profundidade d) no ponto de tela s, com a câmera em z
const ponto = (w: V2, d: number, z: number, [sx, sy]: V2): V2 => [w[0] - ((sx - 540) * (d - z)) / F, w[1] - ((sy - 960) * (d - z)) / F];
// o contrário: que ponto de mundo cai em s com a câmera em c, z
const mundo = (c: V2, d: number, z: number, [sx, sy]: V2): V2 => [c[0] + ((sx - 540) * (d - z)) / F, c[1] + ((sy - 960) * (d - z)) / F];
const proj = (cam: Key[], t: number, [x, y]: V2, d: number): V2 => { const c = camAt(cam, t), k = F / Math.max(0.3, d - c[3]); return [540 + (x - c[1]) * k, 960 + (y - c[2]) * k]; };

// Camada presa à TELA (anda com a câmera): (sx, sy) em px de tela, k = escala, tamanho w × h autorado em px de tela.
type Pos = { sx: number; sy: number; k?: number; rot?: number; o?: number };
const naTela = (cam: Key[], d: number, w: number, h: number, node: React.ReactNode, at: (t: number) => Pos, extra: Partial<Layer> = {}): Layer => ({
  html: node, w, h, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => {
    const c = camAt(cam, t), dist = d - c[3], s = F / dist, p = at(t);
    return { dx: (((p.sx - 540) / s + c[1]) * F) / d, dy: (((p.sy - 960) / s + c[2]) * F) / d, s: ((p.k ?? 1) * dist) / d, rot: p.rot, o: p.o };
  },
});
// peça de papel no mundo: centro no ponto de tela s com a câmera em (c, z); w × h em px de tela nesse enquadramento
const noMundo = (c: V2, z: number, d: number, s: V2, w: number, h: number, render: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => {
  const m = mundo(c, d, z, s);
  return H(render, m[0], m[1], d, px(w, d - z), px(h, d - z), extra);
};
const Pop: React.FC<{ from: number; to?: number; children: React.ReactNode }> = ({ from, to = 1e9, children }) => {
  const t = useNow(), q = backOut((t - from) / 0.22, 2), sai = lin(t, to - 0.15, to);
  return <div style={{ transform: `scale(${(0.5 + 0.5 * q) * (1 - 0.15 * sai)})`, opacity: t < from ? 0 : 1 - sai }}>{children}</div>;
};
const centro: React.CSSProperties = { width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" };

// =====================================================================================================================
// S1 · studio
// =====================================================================================================================
const DT = DS.studio ?? [40, 40, 25.58, 11.84, 6];
const PD = DT[2] + 0.9, PHh = px(700, PD), uS = PHh / 627;      // SKEPTIKER e ZEUGE atrás dos púlpitos (vermelho à direita, verde à esquerda)
const [SX, SY] = Wp(738, 680, PD), fS = rosto(SX, SY, PHh);
const [ZX, ZY] = Wp(288, 680, PD), fZ = rosto(ZX, ZY, PHh);
const KD = DT[3] - 0.02, KHW = pin(420, KD);                     // Konrad no chão espelhado da frente (p3)
const [KX, KY] = Wp(300, 1180, KD), fK = rosto(KX, KY, KHW);

// enquadramentos (alvo, z)
const Z1 = 8.5, C1 = ponto(fS, PD, Z1, [560, 470]);              // o cético de perto (o crachá acima da faixa da legenda)
const Z2 = 4.0, C2 = ponto(fS, PD, Z2, [740, 470]);              // o cético e a folha «DONNERSTAG» à esquerda
const Z2b = 2.6, C2b = ponto(fS, PD, Z2b, [760, 560]);           // recua e sobe: o raio cai atrás dele
const Z3 = 6.0, C3 = ponto(fK, KD, Z3, [540, 640]);              // o Konrad de frente e perto
const Z4 = 8.5, C4 = ponto(fZ, PD, Z4, [380, 420]);              // o colega de perto, a agenda à direita dele
const DW = DT[3] - 0.02, WB = Wp(512, 1010, DW);                 // a balança no chão da frente, no meio do palco
const Z5 = 0.2, C5 = ponto(WB, DW, Z5, [540, 1370]);             // o palco inteiro: os dois púlpitos e a balança
const WPIV: V2 = [WB[0], WB[1] - (1000 - 243) * (DW / 10)];      // o eixo da balança (mundo)
const Z6 = -0.5, C6 = ponto(WPIV, DW, Z6, [540, 560]);             // os pratos um pouco mais perto (os dois rostos seguem inteiros)
const DMQ = 39.8, MQ = Wp(512, 268, DMQ), HPM = 809;              // o letreiro de lâmpadas (interior x 340–685, y 180–355 da pintura)

// ---------- o RUBI chapado que encolhe até o crachá do SKEPTIKER (101,45 → 102,2) ----------
const sC1 = F / (PD - Z1);
const BSX = 540 + (SX - C1[0]) * sC1, BSY = 960 + (SY - 289 * uS - C1[1]) * sC1, BSW = 287 * uS * sC1, BSH = 76 * uS * sC1;
const Encolhe: React.FC = () => {
  const t = useNow(), p = Math.pow(outC(lin(t, 101.45, 102.2)), 1.2);
  const w = 2400 + (BSW - 2400) * p, h = 2400 + (BSH - 2400) * p, cx = 540 + (BSX - 540) * p, cy = 960 + (BSY - 960) * p;
  const r = (Math.min(w, h) / 2) * (1 - p) + 8 * uS * sC1 * p;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={r} fill={RUBI} />
    </svg>
  );
};

// ---------- a folha «DONNERSTAG» do cético ----------
const Folha: React.FC<{ w: number; h: number; txt: string; t0: number; t1: number }> = ({ w, h, txt, t0, t1 }) => {
  const t = useNow(), q = backOut(lin(t, t0, t0 + 0.22), 1.8), sai = lin(t, t1 - 0.15, t1);
  return (
    <div style={{ ...centro, opacity: t < t0 ? 0 : 1 }}>
      <div style={{ ...PLACA, background: FOLHA, fontSize: h * 0.42, padding: `${h * 0.12}px ${h * 0.16}px`, whiteSpace: "nowrap",
        transform: `translateY(${sai * sai * 900}px) scale(${0.4 + 0.6 * q}) rotate(${-4 + 10 * sai}deg)` }}>{txt}</div>
    </div>
  );
};

// ---------- o raio de Donar (papel âmbar com contorno preto) e o clarão ----------
const RAIO = "M120 0 L40 330 L105 330 L20 640 L70 640 L0 1000 L200 520 L135 520 L230 230 L165 230 L245 0 Z";
const Raio: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), p = lin(t, 106.62, 106.9), fl = t >= 106.9 ? Math.exp(-(t - 106.9) / 0.12) : 0, fl2 = t >= 108.05 ? Math.exp(-(t - 108.05) / 0.1) : 0;
  return (
    <svg viewBox="0 0 250 1000" width={w} height={h} style={{ overflow: "visible", display: "block" }}>
      <defs><clipPath id="r5c"><rect x={-50} y={-50} width={350} height={1100 * p + 1} /></clipPath></defs>
      <g clipPath="url(#r5c)">
        <path d={RAIO} fill="none" stroke={AMBAR} strokeWidth={46} strokeLinejoin="round" opacity={0.25 + 0.5 * Math.max(fl, fl2)} />
        <path d={RAIO} fill={AMBAR} stroke={TINTA} strokeWidth={12} strokeLinejoin="round" />
        <path d="M130 40 L75 300" stroke={FOLHA} strokeWidth={10} strokeLinecap="round" opacity={0.8} />
      </g>
    </svg>
  );
};
// clarão do raio: a tela clareia em âmbar por 3 quadros (106,9) e de novo no trovão (108,05)
const Clarao: React.FC = () => {
  const t = useNow(), k = Math.max(t >= 106.9 ? Math.exp(-(t - 106.9) / 0.06) : 0, t >= 108.05 ? 0.7 * Math.exp(-(t - 108.05) / 0.06) : 0);
  return <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, background: AMBAR, opacity: 0.32 * k, mixBlendMode: "screen" }} />;
};

// ---------- a agenda do colega, aberta em «DONNERSTAG» ----------
const Agenda: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), ab = outC(lin(t, 110.8, 111.05)), sub = lin(t, 111.75, 112.1);
  const pg = (lado: number, dentro: React.ReactNode) => (
    <div style={{ position: "absolute", top: 0, left: lado < 0 ? 0 : w * 0.36, width: lado < 0 ? w * 0.36 : w * 0.64, height: h, boxSizing: "border-box", background: FOLHA,
      border: `${w * 0.012}px solid ${TINTA}`, fontFamily: "Anton", color: TINTA, padding: `${h * 0.06}px ${w * 0.03}px` }}>{dentro}</div>
  );
  const linhas = (n: number) => Array.from({ length: n }, (_, i) => <div key={i} style={{ height: h * 0.11, borderBottom: `${Math.max(1, h * 0.008)}px solid rgba(17,17,17,.3)` }} />);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${0.5 + 0.5 * ab}) rotate(-3deg)`, opacity: t < 110.8 ? 0 : 1,
      boxShadow: `0 ${h * 0.05}px 0 rgba(0,0,0,.4)` }}>
      {pg(-1, <><div style={{ fontSize: h * 0.1, lineHeight: 1.1, opacity: 0.55 }}>MITTWOCH</div>{linhas(5)}</>)}
      {pg(1, <><div style={{ fontSize: h * 0.17, lineHeight: 1.05, position: "relative", display: "inline-block" }}>DONNERSTAG
        <div style={{ position: "absolute", left: 0, bottom: -h * 0.02, height: h * 0.025, width: `${100 * sub}%`, background: RUBI }} /></div>{linhas(4)}</>)}
      <div style={{ position: "absolute", left: w * 0.36 - w * 0.006, top: 0, width: w * 0.012, height: h, background: TINTA }} />
    </div>
  );
};

// ---------- a balança (o mecanismo): «WOCHENTAG» leve sobe, «WEIHNACHTEN» pesado desce ----------
// SVG 600 × 1000 (px da tomada do palco com a câmera em z = 0): base no pé (y 1000), eixo em (300, 150), braço de ±240, pratos 210 abaixo.
const WW = 600, WH = 1000, WL = 260, WP = 165, PIV = 243;
const angW = (t: number) => {
  if (t < 116.3) return 0;
  if (t < 117.5) { const p = lin(t, 116.3, 116.6); return -7 * outC(p) + 2 * Math.sin((t - 116.3) * 14) * Math.exp(-(t - 116.3) / 0.25) * (p > 0 ? 1 : 0); }
  return -7 + 26 * Math.pow(lin(t, 117.5, 117.7), 2) + (t > 117.7 ? 3 * Math.sin((t - 117.7) * 22) * Math.exp(-(t - 117.7) / 0.14) : 0);
};
const Waage: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), ap = backOut(lin(t, 112.98, 113.24), 1.7), a = (angW(t) * Math.PI) / 180, txt = t < 117.86;
  const ends: V2[] = [[300 - WL * Math.cos(a), PIV - WL * Math.sin(a)], [300 + WL * Math.cos(a), PIV + WL * Math.sin(a)]];
  const prato = ([x, y]: V2, k: number, carga: React.ReactNode) => (
    <g key={k}>
      <line x1={x} y1={y} x2={x - 118} y2={y + WP} stroke={TINTA} strokeWidth={6} />
      <line x1={x} y1={y} x2={x + 118} y2={y + WP} stroke={TINTA} strokeWidth={6} />
      <circle cx={x} cy={y} r={11} fill={AMBAR} stroke={TINTA} strokeWidth={5} />
      {carga}
      <path d={`M${x - 132} ${y + WP} Q${x} ${y + WP + 62} ${x + 132} ${y + WP} Z`} fill={TINTA} stroke={AMBAR} strokeWidth={5} />
    </g>
  );
  // as cargas: a folha «WOCHENTAG» cai no prato esquerdo em 116,18; o bloco «WEIHNACHTEN» (com a estrela) cai no direito em 117,29
  const cw = (t0: number, [x, y]: V2, ww: number, hh: number, node: React.ReactNode) => {
    if (t < t0) return null;
    const f = Math.pow(lin(t, t0, t0 + 0.2), 2), yy = y + WP - hh / 2 - 6 - 70 * (1 - f);
    return <g transform={`translate(${x} ${yy})`}>{node}</g>;
  };
  return (
    <svg viewBox={`0 0 ${WW} ${WH}`} width={w} height={h} style={{ overflow: "visible", display: "block" }}>
      <g transform={`translate(300 1000) scale(${0.3 + 0.7 * ap}) translate(-300 -1000)`} opacity={t < 112.98 ? 0 : 1}>
        <path d="M190 1000 L410 1000 L380 960 L220 960 Z" fill={TINTA} stroke={AMBAR} strokeWidth={4} />
        <rect x={286} y={PIV + 10} width={28} height={965 - PIV - 10} fill={TINTA} stroke={AMBAR} strokeWidth={3} />
        <path d={`M300 ${PIV - 62} L324 ${PIV} L276 ${PIV} Z`} fill={AMBAR} stroke={TINTA} strokeWidth={5} />
        <line x1={ends[0][0]} y1={ends[0][1]} x2={ends[1][0]} y2={ends[1][1]} stroke={TINTA} strokeWidth={22} strokeLinecap="round" />
        <line x1={ends[0][0]} y1={ends[0][1]} x2={ends[1][0]} y2={ends[1][1]} stroke={AMBAR} strokeWidth={5} strokeLinecap="round" opacity={0.7} />
        <circle cx={300} cy={PIV} r={22} fill={AMBAR} stroke={TINTA} strokeWidth={7} />
        {prato(ends[0], 0, cw(116.18, ends[0], 250, 76, txt ? <g>
          <rect x={-125} y={-38} width={250} height={76} fill={FOLHA} stroke={TINTA} strokeWidth={6} transform="rotate(-4)" />
          <text x={0} y={18} textAnchor="middle" fontFamily="Anton" fontSize={50} fill={TINTA} transform="rotate(-4)">WOCHENTAG</text></g> : null))}
        {prato(ends[1], 1, cw(117.29, ends[1], 260, 132, txt ? <g>
          <rect x={-130} y={-66} width={260} height={132} fill={TINTA} stroke={FACE} strokeWidth={6} />
          <path d="M0 -58 L9 -38 L31 -38 L14 -25 L21 -4 L0 -17 L-21 -4 L-14 -25 L-31 -38 L-9 -38 Z" fill={AMBAR} />
          <text x={0} y={50} textAnchor="middle" fontFamily="Anton" fontSize={48} fill={FACE}>WEIHNACHTEN</text></g> : null))}
      </g>
    </svg>
  );
};

// ---------- o letreiro vira a sacristia (cartão 2:3 que cresce até a imagem inteira enquanto a câmera mergulha) ----------
const PortalMQ: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), fl = backOut(lin(t, 117.86, 118.0), 1.6), g = Math.pow(lin(t, 118.0, CUT1), 1.3);
  return (
    <div style={{ width: w, height: h, transform: `scaleX(${Math.max(0.02, fl)})`, clipPath: `inset(${33 * (1 - g)}% 0 ${33.2 * (1 - g)}% 0)` }}>
      <Cena bg="sakristei" w={w} h={h} />
    </div>
  );
};

const skP = pose([
  [A, { expr: "skeptisch", olhar: [-10, 4], cab: -3, bd1: -40, bd2: -100, be1: 40, be2: 100 }],
  [101.93, { expr: "wissend", olhar: [0, -2], cab: 0, bd1: -135, bd2: -20 }],                              // «Skeptiker»: dedo em riste
  [102.85, { boca: "fala" }],
  [102.97, { expr: "skeptisch", olhar: [-12, -4], bd1: -70, bd2: -55 }],                                    // «Herkunft»
  [104.01, { expr: "wissend", olhar: [-6, -6] }],                                                           // «dürftet ihr»
  [104.65, { expr: "aha", be1: 152, be2: 18, bd1: -6, bd2: -4, olhar: [-16, -10] }], ...pulo(104.65, 20),   // «Donnerstag»: ergue a folha
  [105.96, { expr: "skeptisch", olhar: [-12, -16], cab: -6, be1: 6, be2: 4 }],                              // «benannt»
  [106.57, { expr: "ueberrascht", be1: 165, be2: -8, olhar: [-18, -20], cab: -8 }],                         // «Donar»: aponta o raio
  [107.58, { expr: "wissend", cab: 0, olhar: [-6, -8] }],
  [108.05, { expr: "schock", be1: 6, be2: 4 }], ...pulo(108.05, 16),                                         // trovão
  [108.6, { expr: "skeptisch", olhar: [-10, 6], boca: undefined }],
  [112.98, { expr: "nachdenklich", olhar: [-18, 14], cab: -4 }],                                            // «Maßstab»: olha a balança
  [116.18, { expr: "verwirrt", olhar: [-18, 16] }],
  [117.29, { expr: "ueberrascht", olhar: [-12, 18] }],
  [117.7, { expr: "schock" }], ...pulo(117.7, 14),
]);
const zeP = pose([
  [A, { expr: "neutral", olhar: [12, 0], boca: "smile" }],
  [110.75, { expr: "wissend", olhar: [12, -4], bd1: -72, bd2: -48 }],                        // «Auch Zeugen Jehovas»: abre a agenda
  [111.73, { expr: "neutral", boca: "smile", be1: 48, be2: 78, cab: 9, dy: 10, olhar: [6, -2] }],           // «Donnerstag»: dá de ombros
  [112.25, { cab: 0, dy: 0 }],
  [112.98, { expr: "wissend", boca: undefined, bd1: -88, bd2: -8, be1: 6, be2: 4, olhar: [18, 10] }],       // «Maßstab»: mostra a balança
  [114.2, { bd1: -6, bd2: -4, olhar: [16, 12] }],
  [116.18, { expr: "nachdenklich", olhar: [18, 14] }],
  [117.29, { expr: "aha", olhar: [16, 16] }],
]);
const koP = pose([
  [108.2, { expr: "nachdenklich", olhar: [-14, -6], cab: -4, boca: "fala" }],
  [108.57, { expr: "wissend", olhar: [0, -4], cab: 0 }],                                                    // «ehrlich»
  [109.46, { bd1: -100, bd2: -40 }],                                                                        // «Der Einwand»
  [109.77, { olhar: [0, 14] }, 0.1], [109.9, { olhar: [0, -6] }, 0.12], [110.03, { olhar: [0, 12] }, 0.12], [110.17, { olhar: [0, 0], bd1: -6, bd2: -4 }], // nickt
]);

const cam1: Key[] = [
  K(A, C1, Z1), K(102.6, C1, Z1, 0, "l"),
  K(103.1, C2, Z2, 0, "o"), K(105.75, [C2[0] + 8, C2[1] - 4], Z2 + 0.08, 0, "l"),
  K(106.2, C2b, Z2b, 0, "o"), K(108.3, [C2b[0] + 6, C2b[1] - 4], Z2b + 0.08, 0, "l"),
  K(108.75, C3, Z3, 0, "o"), K(110.45, [C3[0], C3[1] + 4], Z3 + 0.06, 0, "l"),
  K(110.9, C4, Z4, 0, "o"), K(112.6, [C4[0] - 6, C4[1]], Z4 + 0.08, 0, "l"),
  K(113.1, C5, Z5, 0, "o"), K(115.95, [C5[0], C5[1] - 6], Z5 + 0.06, 0, "l"),
  K(116.35, C6, Z6, 0, "o"), K(117.86, [C6[0], C6[1] - 4], Z6 + 0.06, 0, "l"),
  ...mergulho(117.86, CUT1, [C6[0], C6[1] - 4], Z6 + 0.06, MQ, DMQ, HPM).slice(1),
];
const SHEET: V2 = mundo(C2, PD - 0.7, Z2, [300, 330]);
const BOLT = mundo(C2b, 38, Z2b, [470, 300]);
const DONAR = mundo(C2b, 37.9, Z2b, [215, 720]);
const AG = mundo(C4, PD - 0.7, Z4, [800, 520]);
const SIGN = mundo(C5, DW - 0.03, Z5, [540, 700]);
const s1: Shot = { a: A, b: CUT1, fade: 0, atmos: { poeira: 14, seed: 71 }, cam: cam1,
  focus: (t) => (t < 108.3 ? PD : t < 110.5 ? KD : t < 112.7 ? PD : t < 117.8 ? DW : DMQ),
  layers: [...BGP("studio"),
    H((w, h) => <Raio w={w} h={h} />, BOLT[0], BOLT[1], 38, px(300, 38 - Z2b), px(1000, 38 - Z2b), { from: 106.6, to: 108.6 }),
    T("DONAR", DONAR[0], DONAR[1], 37.9, 80, 106.62, PLACA, 0, 108.4),
    boneco("skeptiker", SX, SY, PD, PHh, skP, { sharp: true, to: 108.32 }),
    boneco("skeptiker", SX, SY, PD, PHh, skP, { sharp: true, schild: false, from: 108.32, to: 112.62 }),
    boneco("skeptiker", SX, SY, PD, PHh, skP, { sharp: true, from: 112.62, caminho: vem(117.84, 0.2, [SX, SY], [SX, SY + 1500], 1, 1, (p) => p * p) }),
    boneco("zeuge", ZX, ZY, PD, PHh, zeP, { sharp: true, from: 110.45,
      caminho: (t) => (t < 117 ? vem(110.45, 0.3, [ZX, ZY + 1400], [ZX, ZY], 1, 1, outC)(t) : vem(117.84, 0.2, [ZX, ZY], [ZX, ZY + 1500], 1, 1, (p) => p * p)(t)) }),
    H((w, h) => <Folha w={w} h={h} txt="DONNERSTAG" t0={104.65} t1={106.3} />, SHEET[0], SHEET[1], PD - 0.7, px(540, PD - 0.7 - Z2), px(200, PD - 0.7 - Z2), { from: 104.6, to: 106.3 }),
    H((w, h) => <Agenda w={w} h={h} />, AG[0], AG[1], PD - 0.7, px(460, PD - 0.7 - Z4), px(290, PD - 0.7 - Z4), { from: 110.78, to: 112.62 }),
    H((w, h) => <Waage w={w} h={h} />, WB[0], WB[1] - px(WH / 2, DW), DW, px(WW, DW), px(WH, DW), { from: 112.95 }),
    H((w, h) => <Pop from={114.76}><div style={{ ...PLACA, width: w, height: h, boxSizing: "border-box", fontSize: 44, lineHeight: 1.05, padding: "6px 8px" }}>
      HEUTE NOCH<br /><span style={{ color: RUBI }}>RELIGIÖS?</span></div></Pop>, SIGN[0], SIGN[1], DW - 0.03, px(236, DW - 0.03 - Z5), px(124, DW - 0.03 - Z5), { from: 114.74, to: 117.86 }),
    boneco("konrad", KX, KY, KD, KHW, koP, { sharp: true, from: 108.2, to: 110.55,
      caminho: (t) => ({ ...vem(108.2, 0.3, [KX, KY + 700], [KX, KY], 1, 1, outC)(t), o: 1 - lin(t, 110.49, 110.55) }) }),
    H((w, h) => <PortalMQ w={w} h={h} />, MQ[0], MQ[1], DMQ - 0.05, px((HPM * 2) / 3, DMQ - 0.05), px(HPM, DMQ - 0.05), { from: 117.85 }),
    naTela(cam1, Z1 + 0.6, 1080, 1920, <Clarao />, () => ({ sx: 540, sy: 960 }), { from: 106.88, to: 108.4 }),
    naTela(cam1, Z1 + 0.5, 1080, 1920, <Encolhe />, () => ({ sx: 540, sy: 960 }), { to: 102.22 })] };

// =====================================================================================================================
// S2 · sakristei: o quadro de cortiça, o «3. SPUR» acende, mergulho no cartão (a neve vira flor)
// =====================================================================================================================
const DSK = DS.sakristei ?? [40, 38.72, 27.85, 17.49, 6];
const DB = DSK[1] - 0.12;                                        // cartões no quadro de cortiça (parede p1)
const CARDS = { c1: { x: 405, y: 390, w: 158, h: 96 }, c2: { x: 592, y: 390, w: 158, h: 96 }, c3: { x: 497, y: 528, w: 176, h: 104 } };
const Quadro: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow();
  const card = (c: { x: number; y: number; w: number; h: number }, t0: number, pulso: number, rot: number, children: React.ReactNode) => {
    if (t < t0) return null;
    const k = 0.6 + 0.4 * backOut((t - t0) / 0.2, 2), pu = t >= pulso ? 1 + 0.12 * Math.exp(-(t - pulso) / 0.08) : 1;
    return <g transform={`translate(${c.x} ${c.y}) scale(${k * pu}) rotate(${rot})`}>
      <rect x={-c.w / 2 + 5} y={-c.h / 2 + 6} width={c.w} height={c.h} fill="rgba(0,0,0,.35)" />
      <rect x={-c.w / 2} y={-c.h / 2} width={c.w} height={c.h} fill={FOLHA} stroke={TINTA} strokeWidth={4} />
      {children}
      <circle cx={0} cy={-c.h / 2 + 7} r={7} fill={RUBI} stroke={TINTA} strokeWidth={2.5} />
    </g>;
  };
  const fio = (a: { x: number; y: number }, b: { x: number; y: number }, t0: number) => {
    const p = outC(lin(t, t0, t0 + 0.3));
    return p > 0 ? <line x1={a.x} y1={a.y - 38} x2={a.x + (b.x - a.x) * p} y2={a.y - 38 + (b.y - a.y) * p} stroke={RUBI} strokeWidth={4} strokeLinecap="round" /> : null;
  };
  const g3 = t >= 118.44 ? 1 - lin(t, 118.9, 119.6) * 0.6 : 0;
  return (
    <svg viewBox="0 0 1024 1536" width={w} height={h} style={{ display: "block", overflow: "visible" }}>
      {card({ x: 497, y: 255, w: 330, h: 60 }, 118.41, 0, -1, <text x={0} y={11} textAnchor="middle" fontFamily="Anton" fontSize={30} fill={TINTA}>WARUM NICHT SEINE GEBURT?</text>)}
      {fio(CARDS.c1, CARDS.c3, 118.5)}{fio(CARDS.c2, CARDS.c3, 118.6)}
      {card(CARDS.c1, 118.42, 0, -3, <><text x={0} y={-4} textAnchor="middle" fontFamily="Anton" fontSize={36} fill={TINTA}>1. SPUR</text>
        <text x={0} y={30} textAnchor="middle" fontFamily="Anton" fontSize={21} fill={RUBI}>GEBURTSTAG</text></>)}
      {card(CARDS.c2, 118.43, 0, 3, <><text x={0} y={-4} textAnchor="middle" fontFamily="Anton" fontSize={36} fill={TINTA}>2. SPUR</text>
        <text x={0} y={30} textAnchor="middle" fontFamily="Anton" fontSize={21} fill={RUBI}>ROM 354</text></>)}
      {g3 > 0 ? <rect x={CARDS.c3.x - CARDS.c3.w / 2 - 14} y={CARDS.c3.y - CARDS.c3.h / 2 - 14} width={CARDS.c3.w + 28} height={CARDS.c3.h + 28} fill="none" stroke={AMBAR} strokeWidth={9} opacity={g3} /> : null}
      {card(CARDS.c3, 118.44, 118.44, 0, <text x={0} y={18} textAnchor="middle" fontFamily="Anton" fontSize={50} fill={TINTA}>3. SPUR</text>)}
    </svg>
  );
};
const C3W = Wp(CARDS.c3.x, CARDS.c3.y, DB - 0.02), HPS = 600;
const PortalSpur: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), u = lin(t, 119.62, CUT2), r = 24 * outC(lin(t, 119.4, 119.62)) + 0.8 * h * Math.pow(u, 2.2);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {r > 1 ? <div style={{ position: "absolute", inset: 0, clipPath: `circle(${r}px at 50% 50%)` }}><Cena bg="abendmahl" w={w} h={h} /></div> : null}
      {r > 1 && r < 0.55 * h ? <div style={{ position: "absolute", left: w / 2 - r - 4, top: h / 2 - r - 4, width: 2 * r + 8, height: 2 * r + 8, borderRadius: "50%", boxSizing: "border-box",
        border: `6px solid ${AMBAR}`, opacity: 1 - lin(r, 0.25 * h, 0.55 * h) }} /> : null}
    </div>
  );
};
// neve que vira flor de amendoeira em «Frühjahr» (119,93): presa à tela, cruza o corte entre S2 e S3 sem salto
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const Flocken: React.FC = () => {
  const t = useNow(), vira = outC(lin(t, 119.93, 120.15)), some = lin(t, 121.0, 121.45), ent = lin(t, 119.45, 119.6);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: ent * (1 - some) }}>
      {Array.from({ length: 26 }, (_, i) => {
        const x0 = r01(i, 1) * 1080, sp = 260 + r01(i, 2) * 260, y = ((r01(i, 3) * 2100 + (t - 119.45) * sp) % 2100) - 90;
        if (y > 950 && y < 1150) return null;                          // nada cruza a faixa da legenda
        const x = x0 + 40 * Math.sin(t * 1.6 + i), s = 0.7 + 0.6 * r01(i, 4), rot = (t * 60 + i * 40) % 360;
        return <g key={i} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
          {vira < 1 ? <g opacity={1 - vira}>{[0, 60, 120].map((a) => <line key={a} x1={-14} y1={0} x2={14} y2={0} stroke={FOLHA} strokeWidth={4} strokeLinecap="round" transform={`rotate(${a})`} />)}</g> : null}
          {vira > 0 ? <g transform={`scale(${vira})`}>
            {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-11} rx={8} ry={11} fill={FACE} stroke={TINTA} strokeWidth={2} transform={`rotate(${a})`} />)}
            <circle r={5} fill={AMBAR} stroke={RUBI} strokeWidth={2} /></g> : null}
        </g>;
      })}
    </svg>
  );
};
const Z7 = 19, C7 = ponto(C3W, DB - 0.02, Z7, [540, 640]), C7e: V2 = [C7[0] + 6, C7[1] + 4];
const cam2: Key[] = [
  K(CUT1, [0, 0], 0), K(118.85, C7, Z7, 0, "o"), K(119.55, C7e, Z7 + 0.3, 0, "l"),
  ...mergulho(119.55, CUT2, C7e, Z7 + 0.3, C3W, DB - 0.02, HPS).slice(1),
];
const s2: Shot = { a: CUT1, b: CUT2, fade: 0, atmos: { poeira: 10, seed: 72 }, focus: DB, cam: cam2,
  layers: [...nitido(BGP("sakristei")),
    H((w, h) => <Quadro w={w} h={h} />, 0, 0, DB, pin(1024, DB), pin(1536, DB)),
    H((w, h) => <PortalSpur w={w} h={h} />, C3W[0], C3W[1], DB - 0.02, px((HPS * 2) / 3, DB - 0.02), px(HPS, DB - 0.02), { from: 119.38 }),
    naTela(cam2, 34, 1080, 1920, <Flocken />, () => ({ sx: 540, sy: 960 }), { from: 119.44 })] };

// =====================================================================================================================
// S3 · abendmahl: «PASSAH», o pão que se parte, Lukas 22,19, «GEBURT: —», o salão com as fileiras, «TODESTAG»
// =====================================================================================================================
const DA = DS.abendmahl ?? [40, 37.74, 33.47, 17.26, 6];
const DM = DA[3] - 0.01;                                         // mesa, pão, cálice, lamparina (fatia p3)
const BROT = Wp(488, 737, DM - 0.01), BRW = pin(232, DM), BRH = pin(52, DM);
const FLW = Wp(262, 702, DM - 0.01), FLH = pin(78, DM), FLWW = (FLH * 60) / 90;  // a chama nova: a base no bico da lamparina (FLW), altura FLH
const FLC: V2 = [FLW[0], FLW[1] - 0.456 * FLH], FCH: V2 = [FLW[0], FLW[1] - 0.45 * FLH];        // centro da camada; meio da chama
const REM = Wp(262, 672, DA[2] - 0.01);                                         // remendo de parede sobre a chama pintada (fatia p2)
const ZT = 4.5, CT = ponto(BROT, DM, ZT, [600, 1300]);           // a mesa: lamparina, pão e cálice embaixo; os cartões em cima
const ZT2 = 5.2, CT2 = ponto(BROT, DM, ZT2, [560, 1390]);
const ZW = 0.4, CW: V2 = [0, 40];                                 // o salão inteiro
const Flamme: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), f = 1 + 0.05 * Math.sin(t * 9) + 0.03 * Math.sin(t * 23);
  return (
    <svg viewBox="-30 -80 60 90" width={w} height={h} style={{ overflow: "visible", display: "block" }}>
      <ellipse cx={0} cy={-30} rx={34} ry={44} fill={AMBAR} opacity={0.22} />
      <g transform={`scale(1 ${f})`}>
        <path d="M0 -72 C10 -50 18 -28 14 -10 C10 6 -10 6 -14 -10 C-18 -28 -10 -50 0 -72 Z" fill={AMBAR} stroke={TINTA} strokeWidth={3} />
        <path d="M0 -44 C5 -32 8 -20 6 -12 C4 -4 -4 -4 -6 -12 C-8 -20 -5 -32 0 -44 Z" fill={FOLHA} />
      </g>
    </svg>
  );
};
const Remendo: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, borderRadius: "50%", background: "radial-gradient(ellipse, rgb(241,147,24) 55%, rgba(241,147,24,0) 72%)" }} />
);
// o pão ázimo (papel marfim com furinhos) que se parte em «Brot» (122,57 → 122,9)
const Brot: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), p = outC(lin(t, 122.6, 122.92)), q = t >= 122.6 ? Math.exp(-(t - 122.6) / 0.15) : 0;
  const metade = (lado: number) => {
    const corte = "M120 0 L112 10 L126 18 L110 28 L124 38 L114 48 L120 60";
    const clip = lado < 0 ? `M-10 -10 L120 -10 ${corte.replace("M120 0", "L120 0")} L120 70 L-10 70 Z` : `M250 -10 L120 -10 ${corte.replace("M120 0", "L120 0")} L120 70 L250 70 Z`;
    return (
      <g transform={`translate(${lado * 16 * p} ${-8 * p}) rotate(${lado * 7 * p} 120 30)`}>
        <clipPath id={`brot${lado}`}><path d={clip} /></clipPath>
        <g clipPath={`url(#brot${lado})`}>
          <ellipse cx={120} cy={30} rx={116} ry={26} fill={FACE} stroke={TINTA} strokeWidth={4} />
          {Array.from({ length: 34 }, (_, i) => <circle key={i} cx={20 + r01(i, 9) * 200} cy={14 + r01(i, 10) * 32} r={2.6} fill={TINTA} opacity={0.75} />)}
        </g>
      </g>
    );
  };
  return (
    <svg viewBox="0 0 240 60" width={w} height={h} style={{ overflow: "visible", display: "block" }}>
      {metade(-1)}{metade(1)}
      {q > 0.05 ? Array.from({ length: 7 }, (_, i) => <circle key={i} cx={120 + (r01(i, 11) - 0.5) * 50 * (1 - q)} cy={22 - 30 * (1 - q) * r01(i, 12)} r={2.5} fill={FACE} stroke={TINTA} strokeWidth={1} opacity={q} />) : null}
    </svg>
  );
};
// Lukas 22,19 (Lutherbibel 1912): papel perto da lente, Fraktur, referência em Anton ≥ 34 px
const Zitat: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, boxSizing: "border-box", background: FOLHA, border: `8px solid ${TINTA}`, boxShadow: "0 14px 0 rgba(0,0,0,.4)",
    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 34px" }}>
    <div style={{ fontFamily: FRAKTUR, fontSize: 84, lineHeight: 1.12, color: TINTA, textAlign: "center" }}>„Das tut zu meinem Gedächtnis.“</div>
    <div style={{ fontFamily: "Anton", fontSize: 40, color: RUBI, marginTop: 14, letterSpacing: 1 }}>LUKAS 22,19 · LUTHERBIBEL 1912</div>
  </div>
);
const Geburt: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, boxSizing: "border-box", background: FOLHA, border: `8px solid ${TINTA}`, boxShadow: "0 12px 0 rgba(0,0,0,.4)",
    display: "flex", alignItems: "center", padding: "0 36px", gap: 26, fontFamily: "Anton" }}>
    <div style={{ fontSize: 74, color: TINTA, lineHeight: 1 }}>GEBURT:</div>
    <div style={{ flex: 1, height: 10, background: RUBI, marginTop: 30 }} />
  </div>
);
// fileira de encostos de cadeira (papel preto, contorno marfim), presa à frente de quem senta
const Reihe: React.FC<{ w: number; h: number; n: number }> = ({ w, h, n }) => {
  const cw = w / n, ch = Math.min(h * 0.7, cw * 0.62), u = cw / 100;
  return (
    <svg width={w} height={h} style={{ display: "block", overflow: "visible" }}>
      <rect x={0} y={ch * 0.55} width={w} height={h - ch * 0.55} fill="rgba(17,17,17,.88)" />
      <line x1={0} y1={ch * 0.55} x2={w} y2={ch * 0.55} stroke={FACE} strokeWidth={3 * u} opacity={0.5} />
      {Array.from({ length: n }, (_, i) => <g key={i}>
        <rect x={i * cw + 8 * u} y={0} width={84 * u} height={ch} rx={8 * u} fill={TINTA} stroke={FACE} strokeWidth={3 * u} />
        <line x1={i * cw + 30 * u} y1={ch * 0.22} x2={i * cw + 70 * u} y2={ch * 0.22} stroke={FACE} strokeWidth={3 * u} opacity={0.6} />
      </g>)}
    </svg>
  );
};
// fileiras: a da frente (d 5,9, nuca e ombros no pé do quadro) e a de trás (d 9); o colega na ponta direita da de trás, de frente para nós
const RA_D = 5.9, RB_D = 9.0;
const seat = (d: number, sx: number, sy: number, hpx: number): { x: number; y: number; hw: number } => {
  const hw = px(hpx, d - ZW), m = mundo(CW, d, ZW, [sx, sy]);                         // sy = centro da cabeça na tela (salão inteiro)
  return { x: m[0], y: m[1] + (509 * hw) / 627, hw };
};
const FILA_A = [150, 410, 660].map((sx, i) => ({ ...seat(RA_D, sx, 1480, 560), figur: ["kollege", "kollegin", "chef"][i], t0: 127.67 + [0, 0.26, 0.13][i] }));
const FILA_B = [270, 545].map((sx, i) => ({ ...seat(RB_D, sx, 1290, 450), figur: ["kollegin", "kollege"][i], t0: 127.8 + [0.2, 0][i] }));
const ZS = seat(RB_D, 905, 1275, 440);
const pessoa = (p: { x: number; y: number; hw: number; figur: string; t0: number }, d: number, i: number): Layer =>
  boneco(p.figur, p.x, p.y, d, p.hw, pose([[0, { costas: true, expr: "neutral", cab: (i % 3) - 1 }]]), { sharp: true, schild: false, sombra: false, from: p.t0,
    caminho: vem(p.t0, 0.22, [p.x, p.y + p.hw * 0.9], [p.x, p.y], 1, 1, outC) });
const zeS = pose([
  [127.5, { expr: "neutral", boca: "smile", olhar: [-8, -6], cab: -3 }],
  [129.64, { expr: "wissend", boca: undefined, be1: 58, be2: 30, olhar: [-16, -10] }],                     // «Sie feiern»: mostra a mesa
  [130.51, { expr: "ehrfuerchtig", olhar: [-12, -12] }],
]);
const ROW_A = mundo(CW, RA_D - 0.02, ZW, [540, 1780]), ROW_B = mundo(CW, RB_D - 0.02, ZW, [405, 1500]);
const cam3: Key[] = [
  K(CUT2, [0, 0], 0), K(121.6, [0, 0], 0.08, 0, "l"),
  K(122.1, CT, ZT, 0, "o"), K(125.2, CT, ZT, 0, "l"),                                                       // pousa na mesa; travada na citação
  K(125.55, CT2, ZT2, 0, "o"), K(127.42, [CT2[0] + 4, CT2[1] - 4], ZT2 + 0.06, 0, "l"),
  K(128.1, CW, ZW, 0, "o"), K(T34, [CW[0], CW[1] - 6], ZW + 0.08, 0, "l"),                                   // recuo: o salão
];
// os cartões presos à tela durante a mesa (a câmera viaja por baixo deles só depois de saírem)
const zitat = naTela(cam3, 6.5, 900, 330, <Pop from={123.62} to={127.45}><Zitat w={900} h={330} /></Pop>, () => ({ sx: 540, sy: 470 }), { from: 123.6, to: 127.45 });
const geburt = naTela(cam3, 6.5, 660, 150, <Geburt w={660} h={150} />, (t) => ({ sx: 540, sy: 790 - 220 * (1 - backOut(lin(t, 125.58, 125.86), 1.4)), o: lin(t, 125.58, 125.62) * (1 - lin(t, 127.3, 127.45)) }),
  { from: 125.58, to: 127.45 });
const PASSAH = mundo([0, 0], 30, 0, [560, 560]);
const DKG = 7.0, KGH = px(760, DKG - ZT2), KGC = mundo(CT2, DKG, ZT2, [850, 1370]), KGY = KGC[1] + (509 * KGH) / 627;
const koG = pose([
  [125.45, { expr: "nachdenklich", olhar: [-14, -12], cab: -4, boca: "fala" }],
  [126.17, { expr: "wissend", bd1: -48, bd2: -82, be1: 48, be2: 82, cab: 6, olhar: [-8, -6] }],            // «keinen solchen Satz»: dá de ombros
  [127.13, { cab: 0 }],
]);
const TODES = mundo(CW, 14, ZW, [540, 420]);
const s3: Shot = { a: CUT2, b: T34, fade: 0, hits: [130.51], atmos: { poeira: 14, seed: 73 }, cam: cam3,
  focus: (t) => (t < 127.5 ? DM : RB_D),
  layers: [...nitido(BGP("abendmahl")),
    H((w, h) => <Remendo w={w} h={h} />, REM[0], REM[1], DA[2] - 0.01, pin(52, DA[2]), pin(96, DA[2])),
    H((w, h) => <Flamme w={w} h={h} />, FLC[0], FLC[1], DM - 0.01, FLWW, FLH),
    H((w, h) => <Brot w={w} h={h} />, BROT[0], BROT[1], DM - 0.01, BRW, BRH),
    T("PASSAH", PASSAH[0], PASSAH[1], 30, 96, 121.07, PLACA, 0, 121.62),
    { ...T("TODESTAG", TODES[0], TODES[1], 14, 120, 130.25, { ...PLACA, fontSize: 120 }), mv: (t: number) => ({ s: 1 + 0.5 * (1 - outC(lin(t, 130.25, 130.51))) }) },
    ...FILA_B.map((p, i) => pessoa(p, RB_D, i)),
    boneco("zeuge", ZS.x, ZS.y, RB_D, ZS.hw, zeS, { sharp: true, sombra: false, from: 127.95, caminho: vem(127.95, 0.22, [ZS.x, ZS.y + ZS.hw * 0.9], [ZS.x, ZS.y], 1, 1, outC) }),
    H((w, h) => <Reihe w={w} h={h} n={3} />, ROW_B[0], ROW_B[1], RB_D - 0.02, px(710, RB_D - 0.02 - ZW), px(220, RB_D - 0.02 - ZW), { from: 127.6 }),
    ...FILA_A.map((p, i) => pessoa(p, RA_D, i + 3)),
    H((w, h) => <Reihe w={w} h={h} n={4} />, ROW_A[0], ROW_A[1], RA_D - 0.02, px(1240, RA_D - 0.02 - ZW), px(320, RA_D - 0.02 - ZW), { from: 127.55 }),
    zitat, geburt,
    boneco("konrad", KGC[0], KGY, DKG, KGH, koG, { sharp: true, from: 125.5, to: 127.4,
      caminho: (t) => (t < 127 ? vem(125.5, 0.25, [KGC[0], KGY + KGH], [KGC[0], KGY], 1, 1, outC)(t) : vem(127.2, 0.2, [KGC[0], KGY], [KGC[0], KGY + KGH], 1, 1, (p) => p * p)(t)) }),
    naTela(cam3, 5.5, 1080, 1920, <Flocken />, () => ({ sx: 540, sy: 960 }), { to: 121.5 })] };

// =====================================================================================================================
// S4 · abendmahl: o cartaz «2025 · 270.000» (câmera travada), as barras 176.000 × 270.000, a chama enche a lente (AMBAR)
// =====================================================================================================================
const DCH = 15, ZN2 = 1.0, CN2: V2 = [60, -700];
const PL = mundo(CN2, DCH, ZN2, [540, 560]), PLW = 900, PLH = 820;   // o cartaz (px na tomada CN2)
const pl = (ax: number, ay: number): V2 => [PL[0] + ((ax - PLW / 2) * (DCH - ZN2)) / F, PL[1] + ((ay - PLH / 2) * (DCH - ZN2)) / F];
const NUMW = pl(640, 250);
const ZN1 = 4.2, CN1 = ponto(NUMW, DCH, ZN1, [540, 600]);          // de perto no número
const H270 = 420, H176 = Math.round((H270 * 176) / 270), BASE = 760;
const Plakat: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), ab = outC(lin(t, 130.97, 131.3)), y25 = backOut(lin(t, 131.4, 131.62), 2), wr = lin(t, 132.91, 133.9);
  const b1 = backOut(lin(t, 134.3, 134.55), 1.4), b2 = outC(lin(t, 134.76, 135.2));
  return (
    <svg viewBox={`0 0 ${PLW} ${PLH}`} width={w} height={h} style={{ display: "block", overflow: "visible" }}>
      <defs><clipPath id="pl5"><rect x={-20} y={-20} width={PLW + 40} height={(PLH + 40) * ab} /></clipPath>
        <clipPath id="n5"><rect x={360} y={150} width={560 * wr} height={200} /></clipPath></defs>
      <g clipPath="url(#pl5)">
        <rect x={10} y={14} width={PLW} height={PLH} fill="rgba(0,0,0,.4)" />
        <rect x={0} y={0} width={PLW} height={PLH} fill={FOLHA} stroke={TINTA} strokeWidth={10} />
        <circle cx={PLW / 2} cy={22} r={10} fill={RUBI} stroke={TINTA} strokeWidth={3} />
        <line x1={50} y1={BASE} x2={PLW - 50} y2={BASE} stroke={TINTA} strokeWidth={8} strokeLinecap="round" />
        {y25 > 0 ? <text x={640} y={130} textAnchor="middle" fontFamily="Anton" fontSize={60 * y25} fill={RUBI}>2025</text> : null}
        <g clipPath="url(#n5)"><text x={640} y={300} textAnchor="middle" fontFamily="Anton" fontSize={132} fill={TINTA}>270.000</text></g>
        {b2 > 0 ? <rect x={545} y={BASE - H270 * b2 + 0} width={190} height={H270 * b2} fill={AMBAR} stroke={TINTA} strokeWidth={8} /> : null}
        {b1 > 0 ? <g transform={`translate(240 ${BASE}) scale(1 ${Math.max(0.01, b1)}) translate(-240 ${-BASE})`}>
          <rect x={145} y={BASE - H176} width={190} height={H176} fill={TINTA} stroke={TINTA} strokeWidth={8} /></g> : null}
        {b1 > 0.6 ? <g opacity={Math.min(1, (b1 - 0.6) * 3)}>
          <text x={240} y={BASE - H176 - 92} textAnchor="middle" fontFamily="Anton" fontSize={50} fill={TINTA}>ZEUGEN</text>
          <text x={240} y={BASE - H176 - 22} textAnchor="middle" fontFamily="Anton" fontSize={74} fill={TINTA}>176.000</text></g> : null}
      </g>
    </svg>
  );
};
const CL = ponto(FCH, DM, 10, [540, 900]);
const cam4: Key[] = [
  K(T34, [CW[0], CW[1] - 6], ZW + 0.08),
  K(131.4, CN1, ZN1, 0, "o"), K(134.2, CN1, ZN1, 0, "l"),                                                    // travada: «2025», «270.000»
  K(134.55, CN2, ZN2, 0, "o"), K(135.35, [CN2[0], CN2[1] + 4], ZN2 + 0.05, 0, "l"),                          // as barras
  K(135.72, CL, 10, 0, "o"), K(B, [CL[0] + (FCH[0] - CL[0]) * 0.9, CL[1] + (FCH[1] - CL[1]) * 0.9], 15.2, 0, "i"),  // a chama
];
// a chama que toma a lente: parte do tamanho da chama no mundo e cresce até cobrir o quadro; nos 3 últimos quadros, AMBAR chapado
const ChamaTela: React.FC = () => {
  const t = useNow(), [ax, ay] = proj(cam4, t, FCH, DM - 0.01), c = camAt(cam4, t), s = F / (DM - 0.01 - c[3]);
  const g = Math.pow(lin(t, 135.72, 135.97), 2.2), r = FLWW * s * 0.9 + g * 2600;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <circle cx={ax} cy={ay} r={r * 1.35} fill={AMBAR} opacity={0.35 * Math.min(1, g * 3)} />
      <ellipse cx={ax} cy={ay} rx={r} ry={r * 1.4} fill={AMBAR} opacity={Math.min(1, g * 4)} />
    </svg>
  );
};
const s4: Shot = { a: T34, b: B, fade: 0, hits: [130.51], cam: cam4, focus: (t) => (t < 135.4 ? DCH : DM),
  layers: [...nitido(BGP("abendmahl")),
    H((w, h) => <Remendo w={w} h={h} />, REM[0], REM[1], DA[2] - 0.01, pin(52, DA[2]), pin(96, DA[2])),
    H((w, h) => <Flamme w={w} h={h} />, FLC[0], FLC[1], DM - 0.01, FLWW, FLH),
    H((w, h) => <Brot w={w} h={h} />, BROT[0], BROT[1], DM - 0.01, BRW, BRH),
    H((w, h) => <Plakat w={w} h={h} />, PL[0], PL[1], DCH, px(PLW, DCH - ZN2), px(PLH, DCH - ZN2), { to: 135.75 }),
    ...FILA_B.map((p, i) => pessoa(p, RB_D, i)),
    boneco("zeuge", ZS.x, ZS.y, RB_D, ZS.hw, zeS, { sharp: true, sombra: false }),
    H((w, h) => <Reihe w={w} h={h} n={3} />, ROW_B[0], ROW_B[1], RB_D - 0.02, px(710, RB_D - 0.02 - ZW), px(220, RB_D - 0.02 - ZW)),
    ...FILA_A.map((p, i) => pessoa(p, RA_D, i + 3)),
    H((w, h) => <Reihe w={w} h={h} n={4} />, ROW_A[0], ROW_A[1], RA_D - 0.02, px(1240, RA_D - 0.02 - ZW), px(320, RA_D - 0.02 - ZW)),
    naTela(cam4, 16.4, 1080, 1920, <ChamaTela />, () => ({ sx: 540, sy: 960 }), { from: 135.7 }),
    naTela(cam4, 16.3, 1500, 2400, <div style={{ width: 1500, height: 2400, background: AMBAR }} />, () => ({ sx: 540, sy: 960 }), { from: 135.96 })] };

export const CAP5: Shot[] = [s1, s2, s3, s4];
