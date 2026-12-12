// Küster Konrad ep. 5, capítulo 1 (quadros 0–498, 0 → 16,60 s), batidas 1–3: «Warum hat der Adventskranz vier Kerzen?»
// Plano 1 (0 → 1,667): o quadro 0 exato (abertura()); a cada palavra do título uma vela acende, da esquerda para a direita
//   (1,15 · 1,29 · 1,48); a 4ª acende no FIM de «Kerzen?» (1,667) = impacto e corte seco para o plano 2.
// Plano 2 (1,667 → 14,20), UMA câmera pela sala: a coroa de perto (4 chamas) → «eine für jeden Sonntag»: etiquetas 1.–4. caem por
//   fios + placa «SONNTAG» → «So steht er auf dem Tisch»: a câmera recua e o Konrad, agachado atrás da mesa, salta de pé →
//   «vierundzwanzig»: as 4 velas encolhem e 20 velas iguais caem em roda e batem na mesa (contador 4 → 24); no fim da palavra
//   (8,30, impacto) a coroa vira a roda de carroça e o fogo corre pelas 20 → «Und er hing»: correntes descem, a roda sobe ao teto
//   com a câmera (fica no terço de baixo da tela; a sala desce) → «nicht in einer Kirche»: no quadro da parede uma igreja de papel
//   leva um X vermelho → «armen Kindern»: quatro crianças surgem no pé do quadro olhando para cima; uma aponta → «Wo sind die anderen
//   zwanzig»: a câmera avança na roda (as crianças saem por baixo), contador «24».
// Plano 3 (14,20 → 16,60): no fim de «geblieben?» (impacto) as 20 apagam juntas com fio de fumaça, sobram 4, contador «4»;
//   «Also fangen wir da an…»: a câmera mergulha na chama da vela de trás e ela cresce até o âmbar encher a lente (Q[1] = 498).
// Peças novas (só aqui): RodaX (cópia da Kranz do comum com 24 posições, velas que caem e encolhem, correntes e a chama que
//   cresce), Etikett, Zaehler, KirchenBild, Schild; ajudantes fixo() (placa presa à tela) e mergulhoChama().
import React from "react";
import { camAt } from "../../ponzi/motor";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { AMBAR, BGP, F, FACE, FOLHA, H, K, PLACA, PX, RUBI, TINTA, backOut, clamp, lin, nitido, outC, useNow } from "../kit";
import { boneco, pose } from "../boneco";
import type { Chave } from "../boneco";
import { D_KONRAD, D_KRANZ, D_MESA, KONRAD0, KRANZ_W, KranzBox, Mesa, Q, abertura, pxw } from "./comum";

const T1 = 50 / 30;            // fim de «Kerzen?» (1,67): 4ª vela, impacto, corte
const T2 = 249 / 30;           // fim de «vierundzwanzig» (8,30): impacto, a coroa vira roda
const T3 = 426 / 30;           // fim de «geblieben?» (14,19): impacto, 20 velas apagam
const FIM = Q[1] / 30;         // 16,60: âmbar chapado
const HITS = [T1, T2, T3];

// =====================================================================================================================
// A roda (cópia da Kranz de comum.tsx, mesmas formas e medidas) com 24 posições: as 4 de domingo (i = 0, 6, 12, 18) caem nos
// mesmos ângulos das 4 velas da coroa; as outras 20 só aparecem quando caem. Velas TODAS do mesmo tamanho a cada instante:
// as 4 encolhem para o tamanho da roda (7,45) antes de a 1ª das 20 aparecer.
// =====================================================================================================================
const N = 24;
const domingo = (i: number) => i % 6 === 0;
const ang = (i: number) => Math.PI / 9 + (i * 2 * Math.PI) / N;
type RodaP = { w: number; h: number; luz: (i: number, t: number) => number; rad: (t: number) => number; vis: (i: number, t: number) => number;
  queda: (i: number, t: number) => number; grande: (i: number, t: number) => number; corr: (t: number) => number;
  fumaca: (i: number, t: number) => number; cresce?: { i: number; g: (t: number) => number }; id: string };
const RodaX: React.FC<RodaP> = ({ w, h, luz, rad: radF, vis, queda, grande, corr, fumaca, cresce, id }) => {
  const t = useNow(), rad = clamp(radF(t));
  const cx = w * KranzBox.cx, cy = h * KranzBox.cy, rx = w * KranzBox.rx, ry = h * KranzBox.ry;
  const velas = Array.from({ length: N }, (_, i) => ({ i, x: cx + rx * Math.cos(ang(i)), y: cy + ry * Math.sin(ang(i)) })).sort((p, q) => p.y - q.y);
  const agulhas = Array.from({ length: 260 }, (_, k) => {
    const a = (k * 2 * Math.PI) / 260, r = 1 + 0.16 * Math.sin(k * 7.3) * Math.cos(k * 1.9);
    return { x: cx + rx * r * Math.cos(a), y: cy + ry * r * Math.sin(a), rot: (a * 180) / Math.PI + 60 + 40 * Math.sin(k * 3.1) };
  });
  const anel = (metade: "tras" | "frente") => (
    <g clipPath={`url(#${id}-${metade})`}>
      <g opacity={rad}>
        {Array.from({ length: 12 }, (_, k) => { const a = (k * Math.PI) / 6;
          return <line key={k} x1={cx} y1={cy} x2={cx + rx * Math.cos(a)} y2={cy + ry * Math.sin(a)} stroke={TINTA} strokeWidth={w * 0.012} />; })}
        <ellipse cx={cx} cy={cy} rx={w * 0.05} ry={h * 0.022} fill={TINTA} />
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={TINTA} strokeWidth={h * 0.045} />
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={FACE} strokeOpacity={0.3} strokeWidth={h * 0.005} />
      </g>
      <g opacity={1 - rad}>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={TINTA} strokeWidth={h * 0.11} />
        {agulhas.map((g, k) => (
          <rect key={k} x={g.x - w * 0.045} y={g.y - h * 0.007} width={w * 0.09} height={h * 0.014} fill={TINTA} transform={`rotate(${g.rot} ${g.x} ${g.y})`} />
        ))}
        {[0, 1, 2, 3].map((k) => { const a = (k * Math.PI) / 2 + Math.PI / 4, x = cx + rx * 1.03 * Math.cos(a), y = cy + ry * 1.03 * Math.sin(a);
          return <g key={k}>
            <path d={`M${x} ${y} l${-w * 0.035} ${-h * 0.025} l0 ${h * 0.05} z M${x} ${y} l${w * 0.035} ${-h * 0.025} l0 ${h * 0.05} z`} fill={RUBI} stroke={TINTA} strokeWidth={w * 0.004} />
            <circle cx={x} cy={y} r={w * 0.009} fill={RUBI} stroke={TINTA} strokeWidth={w * 0.003} /></g>; })}
      </g>
    </g>
  );
  const medidas = (i: number) => {
    const b = clamp(grande(i, t));
    return { vw: w * (0.024 + (0.06 - 0.024) * b), vh: h * KranzBox.vela * (0.7 + 0.3 * b) };
  };
  const chamaPath = (x: number, topo: number, fwid: number, fh: number) => `M${x} ${topo - fh * 1.05} C${x + fwid} ${topo - fh * 0.45} ${x + fwid * 0.8} ${topo + fh * 0.02} ${x} ${topo + fh * 0.02}
            C${x - fwid * 0.8} ${topo + fh * 0.02} ${x - fwid} ${topo - fh * 0.45} ${x} ${topo - fh * 1.05} z`;
  const vela = (v: { i: number; x: number; y: number }) => {
    if (vis(v.i, t) <= 0) return null;
    const { vw, vh } = medidas(v.i);
    const on = clamp(luz(v.i, t));
    const fl = 1 + 0.06 * Math.sin(t * 23 + v.i * 1.7) + 0.04 * Math.sin(t * 37 + v.i);
    const fh = vh * 0.32 * on * fl, fwid = vw * 0.55 * Math.sqrt(on), topo = v.y - vh + queda(v.i, t);
    const fu = clamp(fumaca(v.i, t));
    return (
      <g key={v.i}>
        <rect x={v.x - vw / 2} y={topo} width={vw} height={vh} fill={FOLHA} stroke={TINTA} strokeWidth={Math.max(1.5, w * 0.004)} />
        <line x1={v.x} y1={topo} x2={v.x} y2={topo - vh * 0.06} stroke={TINTA} strokeWidth={Math.max(1.5, w * 0.004)} />
        {on > 0 && <>
          <ellipse cx={v.x} cy={topo - fh * 0.45} rx={fwid * 2.6} ry={fh * 1.4} fill={`url(#${id}-glow)`} />
          <path d={chamaPath(v.x, topo, fwid, fh)} fill={AMBAR} stroke={TINTA} strokeWidth={Math.max(1, w * 0.002)} />
          <ellipse cx={v.x} cy={topo - fh * 0.3} rx={fwid * 0.35} ry={fh * 0.28} fill={FOLHA} />
        </>}
        {fu > 0 && fu < 1 && <path d={`M${v.x} ${topo} q${vw * 0.8} ${-vh * 0.2} 0 ${-vh * 0.4} t0 ${-vh * 0.4}`} fill="none" stroke={FACE}
          strokeOpacity={0.75 * (1 - fu)} strokeWidth={Math.max(2, w * 0.006)} transform={`translate(0 ${-vh * 0.35 * fu})`} />}
      </g>
    );
  };
  // correntes: descem de um gancho bem acima (fora do quadro) até 4 pontos do aro; q = 0 … 1 quanto já desceu
  const q = clamp(corr(t)), gy = cy - h * 7;
  const correntes = q > 0 ? [0, 1, 2, 3].map((k) => {
    const a = (k * Math.PI) / 2 + Math.PI / 4, x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a) - h * 0.03;
    return <line key={k} x1={cx} y1={gy} x2={cx + (x - cx) * q} y2={gy + (y - gy) * q} stroke={TINTA} strokeWidth={w * 0.009}
      strokeDasharray={`${w * 0.016} ${w * 0.009}`} strokeLinecap="round" />;
  }) : null;
  // a chama que cresce até encher a lente (mergulho do fim): desenhada por cima de tudo, presa ao centro da chama
  let grande_: React.ReactNode = null;
  if (cresce) {
    const g = cresce.g(t);
    if (g > 1.001) {
      const v = velas.find((p) => p.i === cresce.i)!, { vw, vh } = medidas(v.i), topo = v.y - vh + queda(v.i, t);
      const fh = vh * 0.32, fwid = vw * 0.55, fy = topo - fh * 0.45;
      grande_ = (
        <g transform={`translate(${v.x} ${fy}) scale(${g}) translate(${-v.x} ${-fy})`}>
          <path d={chamaPath(v.x, topo, fwid, fh)} fill={AMBAR} stroke={TINTA} strokeWidth={Math.max(1, w * 0.002)} />
          <ellipse cx={v.x} cy={topo - fh * 0.3} rx={fwid * 0.35} ry={fh * 0.28} fill={FOLHA} opacity={1 - clamp((g - 1) / 3)} />
        </g>
      );
    }
  }
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id={`${id}-glow`}><stop offset="0" stopColor={AMBAR} stopOpacity={0.55} /><stop offset="1" stopColor={AMBAR} stopOpacity={0} /></radialGradient>
        <clipPath id={`${id}-tras`}><rect x={-w} y={-h * 8} width={3 * w} height={h * 8 + cy} /></clipPath>
        <clipPath id={`${id}-frente`}><rect x={-w} y={cy} width={3 * w} height={2 * h} /></clipPath>
      </defs>
      {correntes}
      {anel("tras")}
      {velas.filter((v) => v.y <= cy).map(vela)}
      {anel("frente")}
      {velas.filter((v) => v.y > cy).map(vela)}
      {grande_}
    </svg>
  );
};

// =====================================================================================================================
// Câmera (uma lista só para os três planos: o corte em T1 e em T3 cai sobre o impacto)
// =====================================================================================================================
const KX2 = pxw(70, D_KRANZ), KY2 = KRANZ_W[1];            // a coroa do plano 2 (≈ 30 px à esquerda da do quadro 0: cabe com o Konrad)
const BW = pxw(820, D_KRANZ), BH = pxw(560, D_KRANZ);
const LIFT = -885;                                         // quanto a roda sobe (mundo): pendurada no teto
const T_SOBE = 8.81, T_PENDE = 9.9;
const io = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const lift = (t: number) => LIFT * io(clamp((t - T_SOBE) / (T_PENDE - T_SOBE)));
const balanco = (t: number) => (t > T_PENDE ? 2.2 * Math.exp(-(t - T_PENDE) / 0.7) * Math.sin((t - T_PENDE) * 6.5) : 0);
// centro da chama da vela i (tamanho da roda, acesa), em mundo, com a roda já pendurada
const chamaRoda = (i: number): [number, number] => {
  const vh = KranzBox.vela * 0.7;
  return [KX2 + KranzBox.rx * Math.cos(ang(i)) * BW, KY2 + LIFT + (KranzBox.cy - 0.5 + KranzBox.ry * Math.sin(ang(i)) - vh - vh * 0.32 * 0.45) * BH];
};
const ALVO = 18;                                           // a vela de domingo de trás (a mais alta na tela)
const CAM_F: [number, number, number] = [50, -800, 1.3];
const scrX = (wx: number, d: number, c: number[]) => 540 + ((wx - c[0]) * F) / (d - c[2]);
const scrY = (wy: number, d: number, c: number[]) => 960 + ((wy - c[1]) * F) / (d - c[2]);
// mergulho na chama: a distância cai em escala logarítmica até dist1; o ponto-alvo vai do lugar dele na tela (a0) até a1
const mergulhoChama = (t0: number, t1: number, de: [number, number, number], alvo: [number, number], d: number, dist1: number, a1: [number, number], n = 12): Key[] => {
  const d0 = d - de[2], a0 = [scrX(alvo[0], d, de), scrY(alvo[1], d, de)];
  return Array.from({ length: n }, (_, k) => {
    const u = (k + 1) / n, dd = d0 * Math.pow(dist1 / d0, Math.pow(u, 1.15)), e = u * u * (3 - 2 * u);
    const ax = a0[0] + (a1[0] - a0[0]) * e, ay = a0[1] + (a1[1] - a0[1]) * e;
    return [t0 + u * (t1 - t0), alvo[0] - ((ax - 540) * dd) / F, alvo[1] - ((ay - 960) * dd) / F, d - dd, 0, "l"] as Key;
  });
};
// a chama-alvo desce na tela durante o mergulho: o que cresce da roda sai por baixo e pelos lados, não pela faixa da legenda
const T_MERG = 14.82, DIST_FIM = 1.5, ANCORA_FIM: [number, number] = [560, 1400];
const CAM: Key[] = [
  K(0, [0, 0], 0, 0, "l"), K(0.95, [0, 0], 0, 0, "l"),                // o quadro 0 parado no título
  K(T1 - 1 / 30, [25, 50], 0.14, 0, "io"),                              // empurrão leve para a coroa enquanto as velas acendem
  K(T1, [40, 60], 0.85, 0, "l"), K(3.35, [40, 60], 0.85, 0, "l"),         // corte: a coroa de perto, 4 chamas («Vier Kerzen»)
  K(3.8, [40, 30], 0.75, 0, "o"), K(4.92, [40, 30], 0.75, 0, "l"),      // «eine für jeden Sonntag»: espaço para as etiquetas
  K(5.4, [0, -10], 0.05, 0, "o"), K(6.3, [0, -10], 0.05, 0, "l"),         // «So steht er auf dem Tisch»: a mesa e o Konrad
  K(6.75, [-40, -10], 0.35, 0, "o"), K(T_SOBE, [-40, -10], 0.35, 0, "l"), // «Der erste … vierundzwanzig»
  K(T_PENDE, [-40, -790], 0.35, 0, "io"), K(10.25, [-5, -790], 0.35, 0, "o"), K(12.94, [-5, -790], 0.35, 0, "l"), // sobe com a roda; segura: igreja, crianças
  K(13.5, [CAM_F[0], CAM_F[1]], CAM_F[2], 0, "o"), K(T_MERG, [CAM_F[0], CAM_F[1]], CAM_F[2], 0, "l"), // «Wo sind die anderen zwanzig»
  ...mergulhoChama(T_MERG, FIM, CAM_F, chamaRoda(ALVO), D_KRANZ, DIST_FIM, ANCORA_FIM),
];
const camN = (t: number) => camAt(CAM, t) as unknown as number[];   // [t, x, y, z, r]

// placa presa à tela: centro em (sx, sy) px de tela, tamanho constante (o motor ainda aplica tremor e soco de impacto)
const fixo = (L: Layer, sx: number, sy: number): Layer => {
  const d = L.d, m0 = L.mv;
  return { ...L, mv: (t) => {
    const [, cx, cy, z] = camN(t), k = (d - z) / d, m = m0?.(t) ?? {};
    const wx = cx + ((sx - 540) * (d - z)) / F, wy = cy + ((sy - 960) * (d - z)) / F;
    return { ...m, dx: (wx * F) / d - L.x + (m.dx ?? 0) * k, dy: (wy * F) / d - L.y + (m.dy ?? 0) * k, s: k * (m.s ?? 1) };
  } };
};
// HTML de pw × ph px de tela, preso em (sx, sy)
const placaFixa = (render: (w: number, h: number) => React.ReactNode, sx: number, sy: number, pw: number, ph: number, d: number, extra: Partial<Layer> = {}) =>
  fixo(H(render, 0, 0, d, (pw * d) / F, (ph * d) / F, extra), sx, sy);

// =====================================================================================================================
// Peças
// =====================================================================================================================
// Etiqueta de papel pendurada num fio (o fio sobe para fora do quadro)
const Etikett: React.FC<{ w: number; h: number; txt: string }> = ({ w, h, txt }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: w / 2 - 2, bottom: h * 0.86, width: 4, height: h * 12, background: TINTA }} />
    <div style={{ position: "absolute", inset: 0, background: FOLHA, border: `${Math.max(3, w * 0.05)}px solid ${TINTA}`, boxSizing: "border-box",
      clipPath: "polygon(22% 0, 78% 0, 100% 18%, 100% 100%, 0 100%, 0 18%)", display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "Anton", fontSize: h * 0.56, color: TINTA, paddingTop: h * 0.12 }}>{txt}</div>
    <div style={{ position: "absolute", left: w / 2 - w * 0.07, top: h * 0.08, width: w * 0.14, height: w * 0.14, borderRadius: "50%", background: TINTA }} />
  </div>
);

// Contador (placa do canal): mostra o valor do instante; pula quando muda
const Zaehler: React.FC<{ w: number; h: number; val: (t: number) => number; rubi?: (t: number) => boolean; desde: (t: number) => number }> = ({ w, h, val, rubi, desde }) => {
  const t = useNow(), n = val(t), pop = 1 + 0.12 * Math.exp(-(t - desde(t)) / 0.09);
  return (
    <div style={{ ...PLACA, width: w, height: h, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", padding: 0,
      fontSize: h * 0.72, borderWidth: h * 0.05, transform: `scale(${pop})`, color: rubi?.(t) ? RUBI : TINTA }}>{n}</div>
  );
};

// Placa de palavra (estilo PLACA), pulo na entrada
const Schild: React.FC<{ w: number; h: number; txt: string; t0: number }> = ({ w, h, txt, t0 }) => {
  const t = useNow(), s = 0.6 + 0.4 * backOut(lin(t, t0, t0 + 0.22), 2);
  return <div style={{ ...PLACA, width: w, height: h, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", padding: 0,
    fontSize: h * 0.62, borderWidth: h * 0.07, transform: `scale(${s})` }}>{txt}</div>;
};

// O quadro vazio da parede da sala ganha uma igreja de papel; em «Kirche» um X vermelho a risca
const T_IGREJA = 9.37, T_X = 9.89;
const KirchenBild: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), s = 0.5 + 0.5 * backOut(lin(t, T_IGREJA, T_IGREJA + 0.2), 2), x = outC(lin(t, T_X, T_X + 0.16)), x2 = outC(lin(t, T_X + 0.08, T_X + 0.24));
  return (
    <svg width={w} height={h} viewBox="0 0 100 130" preserveAspectRatio="none" style={{ display: "block", overflow: "visible", transform: `scale(${s})`, opacity: Math.min(1, (s - 0.5) * 6) }}>
      <path d="M18 118 V70 L34 56 L50 70 V118 Z M50 118 V76 H86 V118 Z M27 56 V36 L34 14 L41 36 V56 Z" fill={TINTA} />
      <path d="M34 4 V16 M30 8 H38" stroke={TINTA} strokeWidth={2.4} />
      <path d="M29 118 V98 Q34 88 39 98 V118 Z" fill={FOLHA} />
      {[58, 70].map((xx) => <path key={xx} d={`M${xx} 106 V92 Q${xx + 4} 86 ${xx + 8} 92 V106 Z`} fill={FOLHA} />)}
      <circle cx={34} cy={44} r={4} fill={FOLHA} />
      <line x1={8} y1={20} x2={92} y2={122} stroke={RUBI} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - x} />
      <line x1={92} y1={20} x2={8} y2={122} stroke={RUBI} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - x2} />
    </svg>
  );
};

// =====================================================================================================================
// Plano 1 (0 → T1): o quadro 0 exato; as velas acendem da esquerda para a direita, uma por palavra
// =====================================================================================================================
const ACENDE1: Record<number, number> = { 2: 1.15, 1: 1.29, 3: 1.48, 0: T1 };     // índice da vela (n = 4) → instante
const luz1 = (i: number, t: number) => backOut(lin(t, ACENDE1[i], ACENDE1[i] + 0.1), 2);
const KON1: Chave[] = [
  [0.35, { boca: "fala", expr: "verwirrt", olhar: [12, 12], cab: 2 }],          // «Warum»
  [1.15, { expr: "aha", olhar: [18, 14], cab: 5 }],                             // 1ª vela
  [1.48, { expr: "ueberrascht", olhar: [20, 12] }],
];
const s1: Shot = { a: 0, b: T1, cam: CAM, hits: HITS, focus: 10, fade: 0, layers: abertura(luz1, KON1) };

// =====================================================================================================================
// A sala dos planos 2 e 3
// =====================================================================================================================
const ORD = Array.from({ length: N }, (_, i) => i).filter((i) => !domingo(i));   // as 20 velas dos dias, na ordem da roda
const ordem = (i: number) => ORD.indexOf(i);
const T_ENCOLHE = 7.45, T_CAI0 = 7.55, PASSO_CAI = 0.034, DUR_CAI = 0.13, ALT_CAI = 150;   // queda em px do box
const tPouso = (i: number) => T_CAI0 + ordem(i) * PASSO_CAI + DUR_CAI;
const tFogo = (i: number) => T2 + 0.06 + ordem(i) * 0.017;
const roda = (comCrescer: boolean) => H((w, h) => (
  <RodaX w={w} h={h} id="r1"
    luz={(i, t) => (domingo(i) ? 1 : t >= T3 ? 0 : outC(lin(t, tFogo(i), tFogo(i) + 0.08)))}
    rad={(t) => outC(lin(t, T2, T2 + 0.2))}
    vis={(i, t) => (domingo(i) || t >= tPouso(i) - DUR_CAI ? 1 : 0)}
    queda={(i, t) => { if (domingo(i)) return 0; const p = lin(t, tPouso(i) - DUR_CAI, tPouso(i)); return -ALT_CAI * (1 - p * p); }}
    grande={(i, t) => (domingo(i) ? 1 - outC(lin(t, T_ENCOLHE, T_ENCOLHE + 0.1)) : 0)}
    corr={(t) => outC(lin(t, 8.55, T_SOBE))}
    fumaca={(i, t) => (domingo(i) || t < T3 ? 0 : lin(t, T3, T3 + 1.5))}
    cresce={comCrescer ? { i: ALVO, g: (t) => (t < 15.5 ? 1 : Math.pow(60, Math.pow(lin(t, 15.5, 16.5), 2.6))) } : undefined}
  />), KX2, KY2, D_KRANZ, BW, BH, { sharp: true, mv: (t) => ({ dy: (lift(t) * F) / D_KRANZ, rot: balanco(t) }) });

// o Konrad dos planos 2 e 3: agachado atrás da mesa até «So» (4,89), então salta de pé
// de pé ele fica 110 (mundo) mais alto que no quadro 0 (dy = 139 do desenho; os pés seguem escondidos pela mesa): o rosto fica acima
// da vela da esquerda e abaixo da faixa da legenda (alto da cabeça ≥ 1150); sem pulo (o pulo levava a cabeça à faixa)
// 0,88 do tamanho do quadro 0, com o rosto na mesma altura: assim cabe à esquerda da vela da esquerda sem a borda cortar no impacto
const KON_HW = pxw(620, D_KONRAD) * 0.88, KON_X = -285, KON_YF = 349.4 + 509 * (KON_HW / 627), DE_PE = 158;
const KON2: Chave[] = [
  [4.89, { dy: DE_PE, expr: "begeistert", olhar: [20, 4], cab: 6, boca: "fala", bd1: -80, bd2: -15 }, 0.14],   // «So»
  [5.21, { expr: "wissend", olhar: [22, 12], bd1: -62, bd2: 18 }],                       // «steht er auf dem Tisch»
  [6.3, { expr: "wissend", olhar: [6, -8], cab: -4, bd1: -150, bd2: -12 }],             // «Der erste»: dedo para cima
  [6.52, { olhar: [16, 10], cab: 4 }],                                                   // «Adventskranz»: olha a coroa
  [7.38, { expr: "ueberrascht", olhar: [18, 12], bd1: -10, bd2: -4 }],                   // «vierundzwanzig»
  [T2, { expr: "schock", olhar: [14, 8], bd1: -120, bd2: -30, be1: 120, be2: 30 }],
  [T_SOBE, { expr: "ehrfuerchtig", olhar: [12, -22], cab: -6, bd1: -6, bd2: -4, be1: 6, be2: 4 }],   // a roda sobe
];
const konrad2 = boneco("konrad", KON_X, KON_YF, D_KONRAD, KON_HW, pose(KON2, { ...KONRAD0, dy: -480, boca: "fala" }), { sharp: true, to: 9.6 });
const mesa = H((w, h) => <Mesa w={w} h={h} />, 0, pxw(1560 + 200 - 960, D_MESA), D_MESA, pxw(1400, D_MESA), pxw(400, D_MESA), { sharp: true });

// etiquetas 1.–4. (n = 4: índice 2, 1, 3, 0 da esquerda para a direita), presas a fios, em d = 6,85, acima das chamas
const ET_D = 6.85, ET_Y = -55, ET_W = 80, ET_H = 88;
const etiqueta = (j: number, txt: string, k: number): Layer => {
  const a = Math.PI / 9 + (j * Math.PI) / 2, t0 = 4.0 + k * 0.05;
  return H((w, h) => <Etikett w={w} h={h} txt={txt} />, KX2 + 0.85 * KranzBox.rx * Math.cos(a) * BW, ET_Y, ET_D, ET_W, ET_H, { from: t0, to: 5.9,
    mv: (t) => ({ dy: -900 * (1 - backOut(lin(t, t0, t0 + 0.3), 1.3)) - 1600 * Math.pow(lin(t, 5.55, 5.85), 2), rot: 6 * Math.sin((t - t0) * 7) * Math.exp(-(t - t0) / 0.5) }) });
};
const ETIQUETAS = [etiqueta(2, "1.", 0), etiqueta(1, "2.", 1), etiqueta(3, "3.", 2), etiqueta(0, "4.", 3)];
const SONNTAG = placaFixa((w, h) => <Schild w={w} h={h} txt="SONNTAG" t0={4.31} />, 540, 600, 420, 120, 3, { from: 4.31, to: 5.6 });

// contador: 4 quando as velas encolhem, sobe a cada vela que pousa, 24 no impacto (vermelho); some antes da subida acabar
const pousadas = (t: number) => ORD.filter((i) => t >= tPouso(i)).length;
const ZAEHL1 = placaFixa((w, h) => <Zaehler w={w} h={h} val={(t) => (t >= T2 ? 24 : 4 + Math.min(19, pousadas(t)))} rubi={(t) => t >= T2}
  desde={(t) => (t >= T2 ? T2 : Math.max(T_ENCOLHE, ...ORD.map(tPouso).filter((x) => x <= t)))} />, 820, 520, 230, 150, 3, { from: T_ENCOLHE, to: 9.95 });
// «zwanzig»: 24 de novo; no impacto vira 4 (plano 3)
const ZAEHL2 = placaFixa((w, h) => <Zaehler w={w} h={h} val={() => 24} desde={() => 13.84} />, 820, 520, 230, 150, 3, { from: 13.84 });
const ZAEHL3 = placaFixa((w, h) => <Zaehler w={w} h={h} val={() => 4} rubi={() => true} desde={() => T3} />, 820, 520, 230, 150, 6.5, { to: 15.45 });

// a igreja no quadro vazio da parede (fatia p1, d = 38,21): miolo do quadro na pintura ≈ x 305–512, y 318–585
const IG_D = 38.19, IG_PX = 409, IG_PY = 452;
const IGREJA = H((w, h) => <KirchenBild w={w} h={h} />, ((IG_PX - 512) * PX * IG_D) / F, ((IG_PY - 768) * PX * IG_D) / F, IG_D,
  (170 * PX * IG_D) / F, (221 * PX * IG_D) / F, { from: T_IGREJA - 0.02 });

// crianças do Rauhes Haus no pé do quadro (d = 3,5), de frente, olhando para a roda: surgem em «armen Kindern» (de costas viravam
// bolas pretas sobre a mesa escura); uma aponta; saem por baixo quando a câmera avança na roda
const KD = 3.5, K_HW = 142, K_CAB = -542.8;                // centro da cabeça em y ≈ 1745 de tela na câmera E
const CRIANCAS: Layer[] = ([[-115, 10.31, -5, "ehrfuerchtig"], [-43, 10.38, 4, "ueberrascht"], [39, 10.45, -3, "traurig"], [108, 10.52, 6, "ehrfuerchtig"]] as const).map(([x, t0, cab, expr], k) => {
  const hw = K_HW * (k % 2 ? 1.06 : 0.96), yF = K_CAB + 509 * (hw / 627) + 10 * (k % 2);
  const rig: Chave[] = [[0, { expr, cab, olhar: [cab > 0 ? -6 : 6, -22] }],
    ...(k === 1 ? [[11.05, { bd1: -155, bd2: -6, expr: "aha" }] as Chave] : []), ...(k === 3 ? [[11.81, { expr: "traurig", olhar: [-4, -16] }] as Chave] : [])];
  return boneco("kind", x, yF, KD, hw, pose(rig), { schild: false, sombra: false, sharp: true, from: t0, to: T3,
    caminho: (t) => ({ y: yF + 240 * (1 - backOut(lin(t, t0, t0 + 0.22), 1.6)) }) });
});

// =====================================================================================================================
// Plano 2 (T1 → T3)
// =====================================================================================================================
const s2: Shot = { a: T1, b: T3, cam: CAM, hits: HITS, focus: 7, fade: 0, atmos: { poeira: 14, seed: 11, raios: { x: 0.8, ang: 16, forca: 0.28 } },
  layers: [...nitido(BGP("stube")), konrad2, mesa, roda(false), ...ETIQUETAS, SONNTAG, ZAEHL1, ZAEHL2, IGREJA, ...CRIANCAS] };

// =====================================================================================================================
// Plano 3 (T3 → FIM): sobram 4 acesas; mergulho na chama de trás até o âmbar encher a lente
// =====================================================================================================================
const CF = mergulhoChama(T_MERG, FIM, CAM_F, chamaRoda(ALVO), D_KRANZ, DIST_FIM, ANCORA_FIM);
const [, CXF, CYF] = CF[CF.length - 1];
const PLACA_D = D_KRANZ - DIST_FIM + 0.5;                  // âmbar chapado garantido nos 2 últimos quadros (a chama já enche a lente)
const LENTE = H((w, h) => <div style={{ width: w, height: h, background: AMBAR }} />, CXF, CYF, PLACA_D, 140, 250, { from: 16.45,
  mv: (t) => ({ o: lin(t, 16.48, 16.55) }) });
const s3: Shot = { a: T3, b: FIM, cam: CAM, hits: HITS, focus: 7, fade: 0,
  layers: [...nitido(BGP("stube")), mesa, roda(true), ZAEHL3, IGREJA, LENTE] };

export const CAP1: Shot[] = [s1, s2, s3];
