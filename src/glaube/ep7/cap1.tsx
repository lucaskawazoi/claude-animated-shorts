// Küster Konrad ep. 7, capítulo 1 (quadros 0–545, 0 → 18,17 s), batidas 1–3: o gancho na festa de Natal da firma.
// Uma câmera só (CAM) para os dois planos; corte só no impacto de 2,05 (s1 → s2: entra a poeira, a imagem é a mesma).
//   0 → 2,47   o quadro 0 parado: brinde dos colegas (0,4), o chefe pula com a caneca (0,9), o Konrad vira para a lente em
//              «Zeugen» (0,75); 2,05 impacto: a placa «KEIN WEIHNACHTEN?» bate.
//   2,47 → 3,07 viagem pela mesa · pouso A (3,07 → 5,45): vapor nas canecas em «Glühwein» (4,17), o presente desliza até a
//              colega em «Wichteln» (5,01), ela vibra (5,33).
//   5,45 → 5,95 avança até a cabeceira · pouso B (5,95 → 7,02): o chefe bate o garfo na caneca e discursa em «Chef» (6,29).
//   7,02 → 7,57 chicote de volta à frente, à direita · pouso C (7,57 → 9,9): o colega Testemunha de Jeová (`zeuge`, crachá
//              acima de y 950) ao lado da cadeira vazia, mão erguida num «não, obrigado» em «ab» (7,93); um colega novo entra
//              andando ao fundo, à esquerda.
//   9,9 → 10,4 desliza para a esquerda e para cima · pouso W (10,4 → 11,3): a colega cochicha no ouvido do colega novo.
//   11,3 → 11,85 sobe · o calendário de papel desce nos seus fios perto da lente, no terço de cima (pouso 11,85 → 14,4):
//              a caneta vermelha desenha o círculo (12,3 → 13,95); 14,01 impacto. 14,4 → 14,8 aproxima; «Frühjahr» (14,54) o
//              mês pulsa; «Jedes Jahr…» três folhas descem por cima (2024 · 2025 · 2026) e o círculo salta de dia a cada uma.
//   16,31 o calendário sobe; o Konrad entra de baixo, de frente e perto, tira a Bíblia do casaco e a abre (16,5 → 16,78);
//   16,9 → 18,17 mergulho na página da direita até o papel encher a lente: FOLHA chapado no quadro 545 (Q[1]).
// Peças novas (só aqui): Becher (caneca), Dampf (vapor), Geschenk, Gabel, PlacaBate, KalWand (o Kalender do comum com fios,
//   caneta, pulso do mês e folhas que descem), Bibel (aberta, papel FOLHA no miolo); ajudante mao() (mão do boneco no mundo).
import React from "react";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { F, FACE, FOLHA, FRAKTUR, H, K, PLACA, RUBI, TINTA, AMBAR, Wp, backOut, clamp, lin, mergulho, outC, useNow } from "../kit";
import type { V2 } from "../kit";
import { andar, boneco, pose, pulo, vem } from "../boneco";
import type { Chave, Rig } from "../boneco";
import { COLEGAS0, D_PLACA0, GEDAECHTNIS, KONRAD0, Kalender, Q, abertura, colega, pxw } from "./comum";

const FIM = Q[1] / 30;                 // 18,1667: FOLHA chapado
const H1 = 2.05, H2 = 14.01;           // fim de «Weihnachten?» e de «umkringelt»
const HITS = [H1, H2];
const io = (p: number) => { const q = clamp(p); return q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2; };

// =====================================================================================================================
// Mão do boneco no mundo (mesma conta do desenho de boneco.tsx: ombro, braço 105, antebraço + mão 101; pés = sola em yF)
// =====================================================================================================================
const rad = (g: number) => (g * Math.PI) / 180;
const mao = (xw: number, yF: number, hw: number, r: Rig, s: 1 | -1): V2 => {
  const u = hw / 627, a1 = (s > 0 ? r.bd1 : r.be1) ?? 0, a2 = (s > 0 ? r.bd2 : r.be2) ?? 0;
  const ex = s * 50 - 105 * Math.sin(rad(a1)), ey = -330 + 105 * Math.cos(rad(a1));
  const hx = ex - 101 * Math.sin(rad(a1 + a2)), hy = ey + 101 * Math.cos(rad(a1 + a2));
  return [xw + (r.vira ? -hx : hx) * u, yF + (hy - 19 - (r.dy ?? 0)) * u];
};
type Quem = { x: number; yF: number; hw: number; d: number; rig: (t: number) => Rig };
// objeto preso à mão s de quem (a camada fica 0,01 à frente da figura); off = deslocamento de mundo a partir da mão
const naMao = (q: Quem, s: 1 | -1, render: (w: number, h: number) => React.ReactNode, ww: number, hh: number, off: V2, extra: Partial<Layer> = {}): Layer => {
  const d = q.d - 0.01, [x0, y0] = mao(q.x, q.yF, q.hw, q.rig(0), s);
  return H(render, x0 + off[0], y0 + off[1], d, ww, hh, { ...extra, mv: (t) => {
    const [hx, hy] = mao(q.x, q.yF, q.hw, q.rig(t), s);
    return { dx: ((hx - x0) * F) / d, dy: ((hy - y0) * F) / d };
  } });
};

// =====================================================================================================================
// Peças
// =====================================================================================================================
const Becher: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg width={w} height={h} viewBox="0 0 44 46" style={{ display: "block", overflow: "visible" }}>
    <path d="M30 13 q12 0 12 10 t-12 10" fill="none" stroke={TINTA} strokeWidth={5} />
    <rect x={2} y={3} width={30} height={41} rx={4} fill={FACE} stroke={TINTA} strokeWidth={4} />
    <rect x={6} y={12} width={22} height={28} rx={2} fill={RUBI} />
  </svg>
);
// vapor do Glühwein: três fios de papel claro que sobem e somem, a partir de t0
const Dampf: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const t = useNow();
  if (t < t0) return null;
  const e = clamp((t - t0) / 0.35);
  return (
    <svg width={w} height={h} viewBox="0 0 60 120" style={{ display: "block", overflow: "visible" }}>
      {[0, 1, 2].map((i) => {
        const p = ((t - t0) * 0.7 + i / 3) % 1, o = Math.sin(p * Math.PI) * e;
        return <path key={i} d="M30 118 q-14 -16 0 -32 t0 -32 t0 -32" fill="none" stroke={FACE} strokeWidth={6} strokeLinecap="round"
          opacity={0.85 * o} transform={`translate(${(i - 1) * 13} ${-p * 36})`} />;
      })}
    </svg>
  );
};
const Geschenk: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg width={w} height={h} viewBox="0 0 50 46" style={{ display: "block", overflow: "visible" }}>
    <rect x={3} y={15} width={44} height={29} fill={RUBI} stroke={TINTA} strokeWidth={3} />
    <rect x={1} y={9} width={48} height={9} fill={RUBI} stroke={TINTA} strokeWidth={3} />
    <rect x={22} y={9} width={6} height={35} fill={FACE} />
    <path d="M25 9 C 13 -3, 7 8, 25 9 C 43 8, 37 -3, 25 9 Z" fill={FACE} stroke={TINTA} strokeWidth={2.5} />
  </svg>
);
const Gabel: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg width={w} height={h} viewBox="0 0 12 44" style={{ display: "block", overflow: "visible", transform: "rotate(-35deg)" }}>
    <path d="M6 44 V14 M2 13 V2 M6 13 V2 M10 13 V2 M2 13 H10" stroke={TINTA} strokeWidth={2.6} strokeLinecap="round" fill="none" />
  </svg>
);
// a placa do quadro 0 «bate» no impacto: cópia exata por cima, que chega grande e assenta em ≈ 0,2 s
const PlacaBate: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  // sem ampliar: a placa (865 px) já ocupa o quadro no soco de 15 % do impacto; ela cai do alto e balança
  const t = useNow(), q = t - H1, dy = -60 * Math.exp(-q / 0.05), r = 3 * Math.exp(-q / 0.15) * Math.cos(q * 30);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ ...PLACA, fontFamily: "Anton", fontSize: 84, lineHeight: 1.1, whiteSpace: "nowrap", textAlign: "center", transform: `translateY(${dy}px) rotate(${r}deg)` }}>
        KEIN WEIHNACHTEN?</div>
    </div>
  );
};

// ---------- o calendário de papel do colega, pendurado em dois fios (teatro de papel) ----------
const T_PEN0 = 12.3, T_PEN1 = 13.95, T_FRUEH = 14.54, FLIPS = [15.3, 15.64, 15.98], T_FLIP = 0.26;
const G26 = GEDAECHTNIS[2026];
const FOLHAS = [GEDAECHTNIS[2024], GEDAECHTNIS[2025], GEDAECHTNIS[2026]];
// centro e raios do círculo do dia `kreis` (mesma conta do Kalender do comum)
const geo = (w: number, h: number, ini: number, kreis: number) => {
  const top = h * 0.2, cw = w / 7, ch = (h - top - h * 0.03) / 7, i = ini + kreis - 1;
  const x = (i % 7) * cw, y = top + ch * (1 + Math.floor(i / 7)), r = Math.min(cw, ch) * 0.62;
  return { cx: x + cw / 2, cy: y + ch / 2, rx: r * 1.1, ry: r * 0.92, cw, ch, top };
};
const KalWand: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow();
  const k = io(lin(t, T_PEN0, T_PEN1));
  const n = FLIPS.filter((f) => t >= f).length;                       // folhas que já desceram (0…3)
  const folha = (i: number) => (i === 0 ? { ...G26, k } : { ...FOLHAS[i - 1], k: clamp((t - FLIPS[i - 1] - T_FLIP + 0.02) / 0.12) });
  const p = n > 0 ? io(clamp((t - FLIPS[n - 1]) / T_FLIP)) : 1, ang = 180 * (1 - p);
  // caneta: a ponta corre a elipse do Kalender (começa em 0°, sentido horário; o traço fecha em k ≈ 0,94)
  const g = geo(w, h, G26.ini, G26.kreis), th = 2 * Math.PI * Math.min(1, 1.065 * k), rot = rad(-20 + 2 * Math.sin(t));
  const ex = g.rx * Math.cos(th), ey = g.ry * Math.sin(th);
  let px = g.cx + ex * Math.cos(rot) - ey * Math.sin(rot), py = g.cy + ex * Math.sin(rot) + ey * Math.cos(rot);
  const entra = outC(lin(t, 12.02, 12.3)), sai = clamp((t - 14.06) / 0.2);
  px += (1 - entra) * w * 0.7 + sai * w * 0.5; py += -(1 - entra) * h * 0.1 - sai * h * 0.45;
  const caneta = t > 12.02 && t < 14.3;
  // «Frühjahr»: o mês pulsa (âmbar)
  const pu = t >= T_FRUEH && n === 0 ? Math.exp(-(t - T_FRUEH) / 0.22) : 0;
  const top = h * 0.2;
  const fio = Math.max(3, w * 0.008);
  return (
    <div style={{ width: w, height: h, position: "relative", perspective: w * 2.2 }}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <line x1={w * 0.2} y1={-h * 4} x2={w * 0.2} y2={2} stroke={TINTA} strokeWidth={fio} />
        <line x1={w * 0.8} y1={-h * 4} x2={w * 0.8} y2={2} stroke={TINTA} strokeWidth={fio} />
      </svg>
      <div style={{ position: "absolute", left: 0, top: 0, boxShadow: `0 ${w * 0.03}px 0 rgba(0,0,0,.4)` }}>
        <Kalender w={w} h={h} {...folha(Math.max(0, n - (p < 1 ? 1 : 0)))} />
      </div>
      {n > 0 && p < 1 ? (
        <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "50% 0%", transform: `rotateX(${ang}deg)`, backfaceVisibility: "hidden" }}>
          <Kalender w={w} h={h} {...folha(n)} />
        </div>
      ) : null}
      {pu > 0.01 ? (
        <svg width={w} height={top} viewBox={`0 0 ${w} ${top}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <rect x={0} y={0} width={w} height={top * 0.78} fill={TINTA} />
          <text x={w / 2} y={top * 0.56} textAnchor="middle" fontFamily="Anton" fontSize={top * 0.42} fill={pu > 0.25 ? AMBAR : FACE}
            transform={`translate(${w / 2} ${top * 0.4}) scale(${1 + 0.22 * pu}) translate(${-w / 2} ${-top * 0.4})`}>{G26.mes}</text>
        </svg>
      ) : null}
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <circle cx={w * 0.2} cy={4} r={fio * 2.2} fill={TINTA} />
        <circle cx={w * 0.8} cy={4} r={fio * 2.2} fill={TINTA} />
        {caneta ? (
          <g transform={`translate(${px} ${py}) rotate(32)`}>
            <path d={`M0 0 L${-g.cw * 0.07} ${-g.cw * 0.26} L${g.cw * 0.07} ${-g.cw * 0.26} Z`} fill={TINTA} />
            <rect x={-g.cw * 0.12} y={-g.cw * 1.55} width={g.cw * 0.24} height={g.cw * 1.3} rx={g.cw * 0.05} fill={RUBI} stroke={TINTA} strokeWidth={fio * 0.8} />
            <rect x={-g.cw * 0.13} y={-g.cw * 1.9} width={g.cw * 0.26} height={g.cw * 0.42} rx={g.cw * 0.05} fill={TINTA} />
          </g>
        ) : null}
      </svg>
    </div>
  );
};

// ---------- a Bíblia pequena do Konrad: fechada (capa preta com cruz) → abre; o miolo da página da direita é FOLHA liso ----------
const T_BIB = 16.5, T_ABRE = 16.62;
const Bibel: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), op = io(lin(t, T_ABRE, T_ABRE + 0.18)), pop = 0.55 + 0.45 * backOut(lin(t, T_BIB, T_BIB + 0.2), 1.6);
  const linhas = 1 - clamp((t - 17.5) / 0.45), b = Math.max(2, w * 0.012), half = w / 2;
  const pagina = (lado: -1 | 1) => (
    <div style={{ position: "absolute", left: lado < 0 ? 0 : half, top: 0, width: half, height: h, background: FOLHA, boxSizing: "border-box",
      border: `${b}px solid ${TINTA}`, padding: `${h * 0.1}px ${half * 0.14}px`, overflow: "hidden" }}>
      {lado < 0 ? <div style={{ fontFamily: FRAKTUR, fontSize: h * 0.1, color: TINTA, textAlign: "center", opacity: linhas, lineHeight: 1.1 }}>Die Bibel</div> : null}
      {Array.from({ length: lado < 0 ? 6 : 8 }, (_, i) => (
        <div key={i} style={{ height: Math.max(1.5, h * 0.018), background: TINTA, opacity: 0.4 * linhas, marginTop: h * 0.07, width: `${i % 3 === 2 ? 70 : 100}%` }} />
      ))}
    </div>
  );
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${pop})`, transformOrigin: "60% 100%" }}>
      {op > 0.5 ? pagina(-1) : null}
      {pagina(1)}
      {op <= 0.5 ? (
        <div style={{ position: "absolute", left: half, top: 0, width: half, height: h, background: TINTA, transformOrigin: "0% 50%",
          transform: `scaleX(${1 - 2 * op})`, border: `${b}px solid ${TINTA}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width={half * 0.4} height={h * 0.5} viewBox="0 0 20 30"><path d="M10 2 V28 M3 10 H17" stroke={FACE} strokeWidth={3.4} /></svg>
        </div>
      ) : null}
      {op > 0.5 ? <div style={{ position: "absolute", left: half - b, top: 0, width: 2 * b, height: h, background: TINTA }} /> : null}
      {op > 0.5 ? <div style={{ position: "absolute", left: half + w * 0.05, top: h - b, width: w * 0.035, height: h * 0.28, background: RUBI }} /> : null}
    </div>
  );
};

// =====================================================================================================================
// Elenco e câmera
// =====================================================================================================================
const QC = (nome: keyof typeof COLEGAS0, chaves: Chave[]): Quem => {
  const c = COLEGAS0[nome], [x, yF] = Wp(c.px, c.py, c.d);
  return { x, yF, hw: pxw(c.hpx, c.d), d: c.d, rig: pose(chaves, c.rig) };
};
// colegas do quadro 0: brinde, Glühwein, presente, discurso, cochicho (as chaves começam depois do quadro 0)
const CH_KOLLEGIN: Chave[] = [
  [0.4, { bd1: -128, bd2: -38, olhar: [14, -6] }],                                    // brinde: caneca para o alto, para o meio
  [0.95, { be1: 6, be2: 4 }],
  [3.1, { expr: "lachen", olhar: [10, 6], bd1: -60, bd2: -62 }],                      // caneca no peito
  [5.01, { expr: "ueberrascht", olhar: [16, 8], cab: 4 }],                             // «Wichteln»: o presente vem vindo
  [5.33, { expr: "begeistert", be1: 135, be2: 30, cab: 0 }],                           // ganhou
  [5.85, { be1: 6, be2: 4, expr: "lachen" }],
  [8.0, { expr: "skeptisch", olhar: [16, 10], cab: 5 }],                               // olha o colega recusar
  [10.31, { expr: "wissend", olhar: [-18, 2], cab: -14, be1: 140, be2: 68 }],         // cochicha: mão na boca, inclina para ele
];
const CH_KOLLEGE: Chave[] = [
  [0.4, { be1: 128, be2: 38, expr: "lachen", olhar: [-14, -6] }],
  [0.95, { bd1: -6, bd2: -4 }],
  [3.1, { be1: 60, be2: 62, olhar: [-10, 6] }],
  [5.33, { expr: "lachen" }],
  [7.3, { expr: "verwirrt", olhar: [-6, 12] }],
];
const CH_CHEF: Chave[] = [
  [0.9, { expr: "begeistert", be1: 40, be2: -160, bd1: -150, bd2: -18 }], ...pulo(0.9, 34),   // caneca no peito, braço no alto
  [3.1, { expr: "lachen", bd1: -6, bd2: -4 }],
  [5.9, { expr: "wissend", bd1: 10, bd2: 152, olhar: [0, 8] }, 0.12],                  // o garfo vai à caneca
  [6.03, { bd2: 136 }, 0.07], [6.12, { bd2: 152 }, 0.07], [6.21, { bd2: 136 }, 0.07],   // tim, tim
  [6.29, { bd1: -142, bd2: -20, expr: "begeistert", boca: "fala", olhar: [0, -4] }],    // «Chef»: discursa
  [7.05, { boca: undefined, expr: "lachen" }],
];
const KOLLEGIN = QC("kollegin", CH_KOLLEGIN), KOLLEGE = QC("kollege", CH_KOLLEGE), CHEF = QC("chef", CH_CHEF);
const becher = (q: Quem, s: 1 | -1, de: number, ate: number) =>
  naMao(q, s, (w, h) => <Becher w={w} h={h} />, q.hw * 0.085, q.hw * 0.09, [0, -q.hw * 0.04], { from: de, to: ate });

// o Konrad do quadro 0: narra; vira da cadeira vazia para a lente em «Zeugen»
const KON0: Chave[] = [
  [0.31, { boca: "fala" }],
  [0.75, { expr: "wissend", olhar: [0, 0], cab: 0 }],
  [1.57, { expr: "skeptisch", olhar: [2, -2] }],
];

// o colega Testemunha de Jeová, de terno, ao lado da cadeira vazia (chão p4 da frente), calmo e educado
const D_Z = 6 - 0.02, [ZX, ZY] = Wp(540, 1300, D_Z), Z_HW = 403;
const CH_ZEUGE: Chave[] = [
  [7.55, { expr: "neutral", boca: "smile", olhar: [-6, -2] }],
  [7.93, { bd1: -100, bd2: -45, olhar: [0, 0], cab: -4 }],                              // «ab»: «nein, danke»
  [8.7, { bd1: -6, bd2: -4, cab: 0 }],
  [9.24, { cab: 7, olhar: [0, 4] }], [9.5, { cab: 0, olhar: [0, 0] }],                    // «Zeuge»: acena com a cabeça
];
const ZEUGE = boneco("zeuge", ZX, ZY, D_Z, Z_HW, pose(CH_ZEUGE, { expr: "neutral", olhar: [-8, 0] }), { sharp: true, from: 2.85 });

// um colega novo entra andando ao fundo, à esquerda (é a ele que a colega cochicha)
const D_N = 13.5, [NX, NY] = Wp(330, 655, D_N), N_HW = pxw(290, D_N);
const CH_NEU: Chave[] = [
  ...andar(8.3, 1.2),
  [9.6, { expr: "neutral", olhar: [10, 0] }],
  [10.31, { expr: "ueberrascht", olhar: [14, 2], cab: 6 }],
  [10.85, { expr: "skeptisch", cab: 3 }],
];
const NEU = boneco("vater", NX, NY, D_N, N_HW, pose(CH_NEU, { expr: "neutral", olhar: [12, 0] }),
  { schild: false, sharp: true, from: 8.25, caminho: vem(8.3, 1.2, [-720, NY], [NX, NY]) });

// presente na mesa, na altura da colega; desliza até ela em «Wichteln»
const D_G = 12.05, [GX0, GY] = Wp(600, 616, D_G), [GX1] = Wp(468, 616, D_G);
const GESCHENK = H((w, h) => <Geschenk w={w} h={h} />, GX0, GY - 22, D_G, 50, 46,
  { from: 2.85, to: 11.4, mv: (t) => ({ dx: ((GX1 - GX0) * outC(lin(t, 5.01, 5.38)) * F) / D_G }) });

// vapor nas canecas pintadas (as duas da frente na fatia p3, duas do meio na p2)
const vapor = (px: number, py: number, d: number, larg: number) => {
  const [x, y] = Wp(px, py, d - 0.01);
  return H((w, h) => <Dampf w={w} h={h} t0={4.17} />, x, y - pxw(larg * 1.1, d), d - 0.01, pxw(larg, d), pxw(larg * 2, d), { from: 4.17, to: 7.1 });
};
const VAPOR = [vapor(462, 782, 7.88, 56), vapor(798, 777, 7.88, 56), vapor(452, 716, 16.3, 40), vapor(757, 722, 16.3, 40)];   // larg = px de tela (z = 0)

// placa do quadro 0 que bate no impacto (mesma posição e medida do T() de abertura())
const PW_ = 84 * 17 * 0.55 + 80, PH_ = 84 * 1.25 + 40, PYW = pxw(300 - 960, D_PLACA0);
const PLACA_BATE = H((w, h) => <PlacaBate w={w} h={h} />, 0, PYW, D_PLACA0 - 0.01, pxw(PW_, D_PLACA0 - 0.01), pxw(PH_, D_PLACA0 - 0.01), { from: H1, to: 2.85,
  mv: (t) => ({ dy: -1700 * Math.pow(lin(t, 2.47, 2.8), 2) }) });   // sai pelo alto quando a câmera parte (não atravessa nem é cortada)

// ---------- câmera ----------
const CK1: V2 = [-200, -1000], ZK1 = 5.2, ZK2 = 5.55;   // o calendário; a aproximação de «Frühjahr»
// o Konrad do fim, de frente e perto (d = ZK2 + 4,5; a Bíblia a 4,0: no fim do mergulho a página fica a 0,4 da câmera, acima do corte de 0,25): cabeça em y 400–890 da tela, à esquerda; a Bíblia aberta à direita
const D_K = ZK2 + 4.5, S_K = F / (D_K - ZK2), K_HS = 1300, K_HW = K_HS / S_K;
const KX = CK1[0] + (330 - 540) / S_K, KYF = CK1[1] + (400 - 960) / S_K + K_HW;
const D_B = ZK2 + 4.0, S_B = F / (D_B - ZK2), B_W = 340 / S_B, B_H = 240 / S_B;
const BX = CK1[0] + (720 - 540) / S_B, BY = CK1[1] + (650 - 960) / S_B;
const ALVO_B: V2 = [BX + B_W / 4, BY];                    // centro da página da direita
const CAM: Key[] = [
  K(0, [0, 0], 0, 0, "l"), K(2.47, [0, 0], 0, 0, "l"),                     // o quadro 0 parado (brinde, impacto)
  K(3.07, [40, -200], 2.6, 0, "o"), K(5.45, [40, -200], 2.6, 0, "l"),      // a mesa: canecas, presente, colegas
  K(5.95, [20, -330], 4.2, 0, "o"), K(7.02, [20, -330], 4.2, 0, "l"),      // avança: o chefe discursa (z ≤ 4,2: mais fundo o chefe flutua sobre a mesa)
  K(7.57, [150, 340], 1.5, 0, "o"), K(9.9, [150, 340], 1.5, 0, "l"),       // chicote: o colega e a cadeira vazia
  K(10.4, [-290, -260], 4.5, 0, "o"), K(11.3, [-290, -260], 4.5, 0, "l"),  // o cochicho
  K(11.85, CK1, ZK1, 0, "o"), K(14.4, CK1, ZK1, 0, "l"),                   // sobe: o calendário
  K(14.8, CK1, ZK2, 0, "o"),                                               // «Frühjahr»
  ...mergulho(16.9, FIM, CK1, ZK2, ALVO_B, D_B, (B_H * F) / D_B, 10),       // a página enche a lente
];

// ---------- o calendário: desce nos fios em 11,45 → 11,85, balança e assenta; sobe e sai em 16,31 ----------
const D_KAL = ZK1 + 3, S_KAL = F / (D_KAL - ZK1), KAL_W = 700 / S_KAL, KAL_H = 740 / S_KAL;
const KAL_Y = CK1[1] + (540 - 960) / S_KAL;
const KALENDER = H((w, h) => <KalWand w={w} h={h} />, CK1[0], KAL_Y, D_KAL, KAL_W, KAL_H, {
  from: 11.3, to: 16.6,
  mv: (t) => {
    const desce = (-(1 - backOut(lin(t, 11.45, 11.85), 1.3)) * 320 * F) / D_KAL;   // 320 de mundo acima → assenta
    const sobe = -Math.pow(lin(t, 16.31, 16.56), 2) * 1600;
    const bal = t > 11.85 ? 5 * Math.exp(-(t - 11.85) / 0.35) * Math.sin((t - 11.85) * 10) : 0;
    return { dy: desce + sobe, rot: bal };
  },
});

// ---------- o Konrad do fim e a Bíblia ----------
const CH_KON2: Chave[] = [
  [16.31, { expr: "wissend", olhar: [10, -4], cab: 0, boca: "fala", bd1: -22, bd2: -122, be1: 6, be2: 4 }],   // mão no casaco
  [16.5, { bd1: -95, bd2: -66, olhar: [18, -8], cab: 4 }],                                                   // ergue a Bíblia
  [16.95, { expr: "wissend", olhar: [2, 0], cab: 0 }],                                                       // «Also»: para a lente
];
const KONRAD2 = boneco("konrad", KX, KYF, D_K, K_HW, pose(CH_KON2, { ...KONRAD0, boca: "fala" }), {
  sharp: true, from: 16.3, caminho: (t) => ({ y: KYF + K_HW * 1.5 * (1 - backOut(lin(t, 16.31, 16.52), 1.3)) }),
});
const BIBEL = H((w, h) => <Bibel w={w} h={h} />, BX, BY, D_B, B_W, B_H, { from: T_BIB });


// O buraco da fatia p2 (onde estava a ponta da mesa da fatia p3) aparece quando a câmera avança: tampa de toalha atrás da p2
// (d 16,35; só se vê pelo buraco), na cor da toalha pintada (amostrada da pintura), com caneca e presente na linha da mesa.
const Toalha: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg width={w} height={h} viewBox="420 830 540 340" preserveAspectRatio="none" style={{ display: "block" }}>
    <defs><linearGradient id="toalha" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgb(204,126,38)" /><stop offset="1" stopColor="rgb(228,148,58)" /></linearGradient></defs>
    <rect x={420} y={830} width={540} height={340} fill="url(#toalha)" />
    {[[470, 880], [850, 875], [520, 980], [800, 985]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y}) scale(${1 + (y - 880) / 300})`}>
        <rect x={-30} y={6} width={60} height={10} rx={3} fill={RUBI} />
        <rect x={-16} y={-30} width={30} height={40} rx={4} fill="rgba(20,12,8,.85)" stroke={TINTA} strokeWidth={3} />
        <path d="M14 -20 q12 0 12 10 t-12 10" fill="none" stroke={TINTA} strokeWidth={4} />
      </g>))}
    {[[655, 905], [645, 1020]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y}) scale(${1.2 + i * 0.35})`}>
        <path d="M-70 10 l25 -14 l-8 18 l26 -20 l-4 22 l24 -16 l-2 18 l30 -8 l-34 22 l-50 4 z" fill={TINTA} />
        <rect x={-22} y={-38} width={44} height={40} fill={RUBI} stroke={TINTA} strokeWidth={3} />
        <rect x={-4} y={-38} width={8} height={40} fill={TINTA} opacity={0.6} />
      </g>))}
  </svg>
);
const D_T = 16.35, [TX, TY] = Wp(690, 1000, D_T);
const MESA = H((w, h) => <Toalha w={w} h={h} />, TX, TY, D_T, pxw(540 * 1.5625, D_T), pxw(340 * 1.5625, D_T), { from: 2.5 });

// =====================================================================================================================
// Planos
// =====================================================================================================================
const firma = (): Layer[] => {
  const L = abertura(KON0, [PLACA_BATE]);
  L[5] = colega("chef", CH_CHEF);
  L[6] = colega("kollegin", CH_KOLLEGIN);
  L[7] = colega("kollege", CH_KOLLEGE);
  L[8] = { ...L[8], to: 3.2, mv: (t) => ({ dx: 100 * outC(lin(t, 0.75, 1.05)) }) }; // dá um passo para o centro (rosto longe da borda no soco do impacto); sai de cena em 3,2
  L[9] = { ...L[9], to: H1 + 0.01 };                                                 // a placa: a cópia que bate assume
  return [...L, MESA, becher(KOLLEGIN, 1, 0.4, 11.4), becher(KOLLEGE, -1, 0.4, 7.6), becher(CHEF, -1, 0.9, 14.5),
    naMao(CHEF, 1, (w, h) => <Gabel w={w} h={h} />, CHEF.hw * 0.03, CHEF.hw * 0.11, [0, -CHEF.hw * 0.04], { from: 5.9, to: 7.05 })];
};
const s1: Shot = { a: 0, b: H1, cam: CAM, hits: HITS, focus: 10, fade: 0, layers: firma() };
const s2: Shot = { a: H1, b: FIM, cam: CAM, hits: HITS, focus: 10, fade: 0, atmos: { poeira: 16, seed: 71 },
  layers: [...firma(), ZEUGE, NEU, GESCHENK, ...VAPOR, KALENDER, KONRAD2, BIBEL] };

export const CAP1: Shot[] = [s1, s2];
