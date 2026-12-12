// Küster Konrad ep. 5, capítulo 4 (quadros 2192 → 3332 · 73,07 → 111,07 s): «Erste Spur: ein Wagenrad» (Hamburg 1839, Wichern,
// o Rauhes Haus, a roda-calendário no Betsaal, a gravura verdadeira de 1846) e «Zweite Spur: die Stube» (o Tannengrün, a roda que
// não passa na porta, o encolhimento até a mesa, Köln 1925). Abre em papel FOLHA chapado e fecha em papel FACE chapado.
//   s1 rauheshaus (73,07 → 75,55): a folha da lente voa e vira o cartão «1. SPUR» na roda de carroça; a roda tomba (impacto 75,01)
//   s2 rauheshaus (75,55 → 85,63): HAMBURG · 1839; Wichern entra e aponta a casa (placa no portão); as crianças entram pelo
//      caminho; mergulho na janela acesa → betsaal
//   s3 betsaal (85,63 → 96,67): crianças de costas, «WANN IST WEIHNACHTEN?»; Wichern iça a roda; 24 velas = fita 1.–24. DEZ;
//      acendem uma por dia; a gravura de 1846 desce na lente (ECHTER STICH · 1846); uma folha FOLHA cruza a lente
//   s4 stube, pela porta (96,67 → 103,5): «2. SPUR», STUBE no lintel; agulhas crescem no aro; a roda bate no batente (2×);
//      encolhe (impacto 103,01)
//   s5 stube (103,5 → 106,23): as velas dos dias caem (24 → 4 KERZEN), as 4 dos domingos se ajeitam; a coroa passa pela porta
//      e pousa na mesa (a mesa do quadro 0); a câmera chega perto e uma chama cresce até o âmbar encher a lente
//   s6 kirche (106,23 → 111,07): o âmbar abre em íris para Colônia; KÖLN · 1925 (a placa cobre o crucifixo do cenário: Jesus
//      não aparece); a coroa desce nas correntes diante do altar e o padre acende; uma folha FACE cruza a lente.
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Mv, Shot } from "../../ponzi/motor";
import { camAt } from "../../ponzi/motor";
import { AMBAR, BGP, CARTAO, Cena, DS, F, FACE, FOLHA, H, K, PLACA, RUBI, T, TINTA, Wp, backOut, clamp, lin, mergulho, nitido, outC, useNow } from "../kit";
import type { V2 } from "../kit";
import { andar, boneco, pose, pulo, vem } from "../boneco";
import type { Chave } from "../boneco";
import { Kranz, KranzBox, Mesa, Q, gruen } from "./comum";

const fr = (n: number) => n / 30;
const A = fr(Q[3]), B = fr(Q[4]);
const px = (tela: number, d: number) => (tela * d) / F;          // mundo que aparece com `tela` px na câmera em z = 0
// câmera que põe o ponto de mundo (wx, wy), na profundidade d, em (sx, sy) da tela com a câmera em z
const lookW = (wx: number, wy: number, d: number, z: number, sx = 540, sy = 960): V2 => [wx - ((sx - 540) * (d - z)) / F, wy - ((sy - 960) * (d - z)) / F];
const look = (pxp: number, pyp: number, d: number, z: number, sx = 540, sy = 960): V2 => { const [wx, wy] = Wp(pxp, pyp, d); return lookW(wx, wy, d, z, sx, sy); };
// onde cai na tela o ponto de mundo (wx, wy, d) com a câmera em t
const tela = (cam: Key[], t: number, wx: number, wy: number, d: number) => {
  const c = camAt(cam, t), s = F / (d - c[3]);
  return { x: 540 + (wx - c[1]) * s, y: 960 + (wy - c[2]) * s, s };
};
// instante (a partir de t0) em que a câmera passa do avanço z (para aposentar fatias que a câmera atravessa)
const quandoZ = (cam: Key[], z: number, t0 = cam[0][0]) => { for (let t = t0; t <= cam[cam.length - 1][0]; t += 1 / 120) if (camAt(cam, t)[3] >= z) return t; return 1e9; };
// o mesmo enquadramento 3,5 % mais perto (resíduo do impacto: o motor deixa a imagem 3 % maior até o fim do plano)
const perto = (k: Key, d: number, f = 1.035): Key => [k[0], k[1], k[2], d - (d - k[3]) / f, 0, k[5]];

// ---------- camada presa à lente (cartões, folhas que cruzam): centro do quadro, tamanho natural em qualquer z ----------
// A profundidade d da lente tem de ficar acima do avanço da câmera durante toda a vida da camada.
const LW = 1300, LH = 2200;
const lente = (cam: Key[], d: number, node: React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html: <div style={{ width: LW, height: LH, position: "relative" }}>{node}</div>, w: LW, h: LH, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d, s: (d - c[3]) / d }; },
});
const L0X = LW / 2 - 540, L0Y = LH / 2 - 960;                    // (0, 0) da tela dentro da camada da lente
// cartão de tinta na tela: centro (x, y) em px de tela (0…1080, 0…1920); entra com pulo em `from`, sai em `to`
const Cartao: React.FC<{ txt: string; x: number; y: number; from: number; to: number; size?: number; style?: React.CSSProperties }> = ({ txt, x, y, from, to, size = 64, style }) => {
  const t = useNow();
  if (t < from || t > to) return null;
  const p = 0.6 + 0.4 * backOut((t - from) / 0.22, 2);
  return (
    <div style={{ position: "absolute", left: L0X + x, top: L0Y + y, transform: `translate(-50%, -50%) scale(${p})`, whiteSpace: "nowrap" }}>
      <div style={{ ...CARTAO, fontSize: size, lineHeight: 1.1, ...style }}>{txt}</div>
    </div>
  );
};
// folha que cruza a lente da direita para a esquerda: cobre o quadro inteiro em t1 (entra) ou sai a partir de t0 (sai)
const FolhaEntra: React.FC<{ t0: number; t1: number; cor: string }> = ({ t0, t1, cor }) => {
  const t = useNow(), p = lin(t, t0, t1), e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  if (t < t0) return null;
  return <div style={{ position: "absolute", left: LW / 2 - 1500, top: LH / 2 - 1500, width: 3000, height: 3000, background: cor, borderLeft: `16px solid ${TINTA}`,
    boxSizing: "border-box", transform: `translateX(${(1 - e) * 2600}px) rotate(${(1 - e) * 14}deg)`, transformOrigin: "0% 50%" }} />;
};
const FolhaSai: React.FC<{ t0: number; t1: number; cor: string }> = ({ t0, t1, cor }) => {
  const t = useNow(), p = lin(t, t0, t1), e = p * p * (3 - 2 * p);
  if (t > t1) return null;
  return <div style={{ position: "absolute", left: LW / 2 - 1500, top: LH / 2 - 1500, width: 3000, height: 3000, background: cor, borderRight: `16px solid ${TINTA}`,
    boxSizing: "border-box", transform: `translateX(${-e * 2700}px) rotate(${-e * 12}deg)`, transformOrigin: "100% 50%" }} />;
};
// neve caindo (presa à lente: ≤ 24 flocos)
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const Schnee: React.FC<{ n?: number; seed?: number }> = ({ n = 24, seed = 3 }) => {
  const t = useNow();
  return <>{Array.from({ length: n }, (_, i) => {
    const r = 3 + r01(i, seed) * 6, v = 70 + r * 22, x = r01(i, seed + 1) * 1240 + Math.sin(t * 0.8 + i) * 26 - t * 18;
    const y = ((r01(i, seed + 2) * 2200 + t * v) % 2200) - 140;
    return <div key={i} style={{ position: "absolute", left: L0X + (((x % 1240) + 1240) % 1240) - 80, top: L0Y + y, width: r * 2, height: r * 2, borderRadius: "50%",
      background: FACE, opacity: 0.55 + 0.4 * r01(i, seed + 3) }} />;
  })}</>;
};
// cabeças de costas no pé do quadro (crianças olhando para cima; povo na igreja): TINTA com filete claro, y ≥ 1560 da tela
const Cabecas: React.FC<{ from: number; to?: number; kids?: boolean; seed?: number }> = ({ from, to = 1e9, kids, seed = 0 }) => {
  const t = useNow();
  if (t < from - 0.01 || t > to) return null;
  const sobe = 300 * (1 - outC(lin(t, from, from + 0.3))) + 320 * outC(lin(t, to - 0.3, to));
  const P: [number, number, number, number, number][] = kids
    ? [[90, 1640, 52, 210, 0], [270, 1600, 56, 220, 1.3], [470, 1660, 50, 200, 2.1], [660, 1610, 58, 230, 0.7], [860, 1650, 53, 210, 2.9], [1020, 1620, 55, 220, 1.9]]
    : [[80, 1600, 62, 250, 0], [250, 1655, 70, 300, 1.3], [430, 1575, 66, 270, 2.1], [650, 1645, 74, 310, 0.7], [830, 1585, 64, 260, 2.9], [1000, 1640, 72, 300, 1.9]];
  return <div style={{ position: "absolute", left: L0X, top: L0Y + sobe, width: 1080, height: 1920 }}>
    {P.map(([x, y, r, sw, ph], i) => (
      <div key={i} style={{ position: "absolute", left: x - sw / 2, top: y, width: sw, height: 700, transformOrigin: "50% 100%",
        transform: `translateX(${Math.sin(t * 1.1 + ph + seed) * 8}px) rotate(${Math.sin(t * 0.8 + ph) * 1.4}deg)` }}>
        <div style={{ position: "absolute", left: 0, top: r * 1.85, width: sw, height: 700 - r * 1.85, background: TINTA, borderRadius: `${r * 1.1}px ${r * 1.1}px 0 0`,
          boxShadow: "inset 0 5px 0 rgba(243,230,196,.45)" }} />
        <svg width={sw} height={r * 2} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <circle cx={sw / 2} cy={r} r={r} fill={TINTA} />
          {kids ? <path d={`M${sw / 2 - r} ${r * 0.5} l${r * 0.25} ${-r * 0.75} l${r * 0.3} ${r * 0.35} l${r * 0.25} ${-r * 0.6} l${r * 0.3} ${r * 0.5} l${r * 0.3} ${-r * 0.55} l${r * 0.3} ${r * 0.75} Z`} fill={TINTA} /> : null}
          <path d={`M${sw / 2 - r * 0.92} ${r * 0.62} A ${r} ${r} 0 0 1 ${sw / 2 + r * 0.92} ${r * 0.62}`} fill="none" stroke={FACE} strokeOpacity={0.6} strokeWidth={4} /></svg>
      </div>))}
  </div>;
};

// =====================================================================================================================
// A roda de Wichern (e a coroa em que ela encolhe): cópia do Kranz de comum.tsx com o que este capítulo precisa —
// velas que aparecem (vis), acendem (luz) e caem (cai); agulhas que crescem pelo aro (gruen); madeira que some (holz);
// aro que encolhe com as velas do mesmo tamanho (esc); as 4 velas dos domingos que se ajeitam a 90° (junta); balanço (wack).
// Caixa w × h (h = 0,5 w); centro do aro em (0,5 w; 0,3 w), raio 0,46 w · esc, achatado 0,3. Vela 0,024 w × 0,085 w.
// =====================================================================================================================
type Fn = (t: number) => number;
const val = (v: number | Fn | undefined, t: number, d: number) => (v === undefined ? d : typeof v === "number" ? v : v(t));
const SONNTAG = [0, 7, 14, 21];                                  // 1., 8., 15. e 22. Dezember 1839 eram domingos
const KranzG: React.FC<{ w: number; h: number; id: string; n?: number; luz?: (i: number, t: number) => number; vis?: (i: number, t: number) => number;
  cai?: (i: number, t: number) => number; gruen?: number | Fn; holz?: number | Fn; esc?: number | Fn; junta?: number | Fn; wack?: Fn }> = (p) => {
  const t = useNow();
  const { w, h, id, n = 24 } = p;
  const e = val(p.esc, t, 1), g = val(p.gruen, t, 0), hz = val(p.holz, t, 1), j = val(p.junta, t, 0), wk = p.wack ? p.wack(t) : 0;
  const cx = w * 0.5, cy = w * 0.3, rx = w * 0.46 * e, ry = rx * 0.3, th = Math.pow(e, 0.6);
  const vw = w * 0.024, vh = w * 0.085, sw = Math.max(1.5, w * 0.003);
  const ang = (i: number) => {
    const a0 = Math.PI / 9 + (i * 2 * Math.PI) / n, k = SONNTAG.indexOf(i);
    return k < 0 || n !== 24 ? a0 : a0 + (Math.PI / 9 + (k * Math.PI) / 2 - a0) * j;
  };
  const velas = Array.from({ length: n }, (_, i) => ({ i, x: cx + rx * Math.cos(ang(i)), y: cy + ry * Math.sin(ang(i)) })).sort((a, b) => a.y - b.y);
  // setor (a partir do alto, horário) que revela o verde enquanto ele cresce pelo anel
  const R = w * 2, a1 = -Math.PI / 2 + Math.min(0.9999, g) * 2 * Math.PI;
  const setor = g >= 0.999 ? `M${cx - R} ${cy - R} H${cx + R} V${cy + R} H${cx - R} Z`
    : `M${cx} ${cy} L${cx} ${cy - R} A${R} ${R} 0 ${g > 0.5 ? 1 : 0} 1 ${cx + R * Math.cos(a1)} ${cy + R * Math.sin(a1)} Z`;
  const anel = (metade: "tras" | "frente") => (
    <g clipPath={`url(#${id}-${metade})`}>
      {hz > 0.01 ? <g opacity={hz}>
        {Array.from({ length: 12 }, (_, k) => { const a = (k * Math.PI) / 6;
          return <line key={k} x1={cx} y1={cy} x2={cx + rx * Math.cos(a)} y2={cy + ry * Math.sin(a)} stroke={TINTA} strokeWidth={w * 0.011 * th} />; })}
        <ellipse cx={cx} cy={cy} rx={w * 0.045 * th} ry={w * 0.02 * th} fill={TINTA} />
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={TINTA} strokeWidth={w * 0.03 * th} />
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={FACE} strokeOpacity={0.45} strokeWidth={w * 0.004} />
      </g> : null}
      {g > 0.01 ? <g clipPath={`url(#${id}-g)`}>{gruen(cx, cy, rx, ry, w * th, w * 0.5 * th)}</g> : null}
    </g>
  );
  const vela = (v: { i: number; x: number; y: number }) => {
    const vi = p.vis ? clamp(p.vis(v.i, t)) : 1;
    if (vi <= 0) return null;
    const c = p.cai ? clamp(p.cai(v.i, t)) : 0;
    const on = c > 0 ? 0 : clamp(p.luz ? p.luz(v.i, t) : 0);
    const fl = 1 + 0.07 * Math.sin(t * 23 + v.i * 1.7) + 0.05 * Math.sin(t * 37 + v.i);
    const fh = vh * 0.42 * on * fl, fwid = vw * 0.62 * Math.sqrt(on);
    const sc = 0.2 + 0.8 * backOut(vi, 2.4), lado = v.i % 2 ? 1 : -1;
    return (
      <g key={v.i} transform={`translate(${v.x} ${v.y + c * c * w * 0.5}) rotate(${c * 85 * lado}) scale(${sc})`} opacity={1 - lin(c, 0.7, 1)}>
        <rect x={-vw / 2} y={-vh} width={vw} height={vh} fill={FOLHA} stroke={TINTA} strokeWidth={sw} />
        <line x1={0} y1={-vh} x2={0} y2={-vh * 1.08} stroke={TINTA} strokeWidth={sw} />
        {on > 0 && <>
          <ellipse cx={0} cy={-vh - fh * 0.45} rx={fwid * 2.8} ry={fh * 1.5} fill={`url(#${id}-glow)`} />
          <path d={`M0 ${-vh - fh * 1.05} C${fwid} ${-vh - fh * 0.45} ${fwid * 0.8} ${-vh + fh * 0.02} 0 ${-vh + fh * 0.02}
            C${-fwid * 0.8} ${-vh + fh * 0.02} ${-fwid} ${-vh - fh * 0.45} 0 ${-vh - fh * 1.05} z`} fill={AMBAR} stroke={TINTA} strokeWidth={sw * 0.7} />
          <ellipse cx={0} cy={-vh - fh * 0.3} rx={fwid * 0.35} ry={fh * 0.28} fill={FOLHA} />
        </>}
        {c > 0 && c < 0.55 ? <path d={`M0 ${-vh} q${vw} ${-vh * 0.25} 0 ${-vh * 0.5} t0 ${-vh * 0.5}`} fill="none" stroke={FACE}
          strokeOpacity={0.8 * (1 - c / 0.55)} strokeWidth={sw * 1.4} transform={`translate(0 ${-vh * 0.4 * c})`} /> : null}
      </g>
    );
  };
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id={`${id}-glow`}><stop offset="0" stopColor={AMBAR} stopOpacity={0.6} /><stop offset="1" stopColor={AMBAR} stopOpacity={0} /></radialGradient>
        <clipPath id={`${id}-tras`}><rect x={-w} y={-h * 2} width={3 * w} height={h * 2 + cy} /></clipPath>
        <clipPath id={`${id}-frente`}><rect x={-w} y={cy} width={3 * w} height={3 * h} /></clipPath>
        <clipPath id={`${id}-g`}><path d={setor} /></clipPath>
      </defs>
      <g transform={`rotate(${wk} ${cx} ${cy})`}>
        {anel("tras")}
        {velas.filter((v) => v.y <= cy).map(vela)}
        {anel("frente")}
        {velas.filter((v) => v.y > cy).map(vela)}
      </g>
    </svg>
  );
};
// a caixa da KranzG cujo aro tem centro (x, y) de mundo: H(..., x, y − 0,05 w, d, w, 0,5 w)
const kranzLayer = (node: (w: number, h: number) => React.ReactNode, x: number, y: number, d: number, wb: number, extra: Partial<Layer> = {}) =>
  H(node, x, y - 0.05 * wb, d, wb, 0.5 * wb, extra);

// =====================================================================================================================
// s1 · rauheshaus: a folha vira o cartão «1. SPUR» na roda de carroça; a roda tomba na neve (impacto no fim de «Wagenrad»)
// =====================================================================================================================
const DR = DS.rauheshaus ?? [40, 21.78, 15.09, 10.06, 6];
const D3R = DR[3] - 0.02;                                         // chão de neve da frente (p3)
const RAD_D = DR[3] - 0.06, RAD_W = 300;                          // a roda: caixa 300 de mundo (aro de 0,92 · 300 ≈ 1,3 m)
const RAD_BASE = Wp(700, 1090, RAD_D);                            // onde o aro toca a neve
const RAD_C: V2 = [RAD_BASE[0], RAD_BASE[1] - 0.495 * RAD_W];     // centro da caixa = cubo da roda
const HIT1 = 75.01, HIT2 = 103.01;
const LENS_R = 5.5;                                               // lente do rauheshaus (a câmera não passa de z = 5 fora do mergulho)
// a roda de frente: aro grosso, 12 raios, cubo; neve no topo; o cartão «1. SPUR» preso no cubo. Em «Wagenrad» ela tomba e
// deita na neve (achatamento preso na base) e levanta neve.
const Rad: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow();
  const q = Math.pow(lin(t, 74.8, HIT1), 2), quica = t > HIT1 ? Math.sin(lin(t, HIT1, HIT1 + 0.25) * Math.PI) * 0.05 : 0;
  const sy = 1 - 0.72 * q + quica, rot = 9 * Math.sin(q * Math.PI);
  const txt = backOut(lin(t, 73.86, 74.08), 2.2);
  const nuvem = lin(t, HIT1, HIT1 + 0.45);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <svg viewBox="0 0 100 100" width={w} height={h} style={{ overflow: "visible", position: "absolute", inset: 0, transformOrigin: "50% 99%",
        transform: `rotate(${rot}deg) scaleY(${sy})` }}>
        {Array.from({ length: 12 }, (_, k) => { const a = (k * Math.PI) / 6;
          return <line key={k} x1={50} y1={50} x2={50 + 44 * Math.cos(a)} y2={50 + 44 * Math.sin(a)} stroke={TINTA} strokeWidth={3.4} />; })}
        <circle cx={50} cy={50} r={46} fill="none" stroke={TINTA} strokeWidth={7} />
        <circle cx={50} cy={50} r={41.5} fill="none" stroke={FACE} strokeOpacity={0.5} strokeWidth={0.8} />
        <path d="M18 17 Q50 -6 82 17 Q50 1 18 17 Z" fill={FACE} stroke={TINTA} strokeWidth={0.8} />
        <circle cx={50} cy={50} r={8.5} fill={TINTA} stroke={FACE} strokeOpacity={0.6} strokeWidth={0.8} />
        <line x1={50} y1={50} x2={50} y2={37} stroke={TINTA} strokeWidth={1} />
        <g transform="translate(50 55)" opacity={t < HIT1 ? 1 : 0}>
          <rect x={-28} y={-18} width={56} height={36} fill={FOLHA} stroke={TINTA} strokeWidth={2} />
          <text x={0} y={7} textAnchor="middle" fontFamily="Anton" fontSize={17} fill={TINTA} transform={`scale(${txt})`} opacity={txt > 0.02 ? 1 : 0}>1. SPUR</text>
        </g>
      </svg>
      {nuvem > 0 && nuvem < 1 ? <svg viewBox="0 0 100 100" width={w} height={h} style={{ overflow: "visible", position: "absolute", inset: 0 }}>
        {Array.from({ length: 11 }, (_, k) => { const a = Math.PI + (k / 10) * Math.PI, r = 18 + 40 * outC(nuvem);
          return <circle key={k} cx={50 + Math.cos(a) * r * (1.4 + 0.2 * (k % 3))} cy={98 + Math.sin(a) * r * 0.35} r={5 + 4 * (k % 3)} fill={FACE} opacity={1 - nuvem} />; })}
      </svg> : null}
    </div>
  );
};
const Pfosten: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg viewBox="0 0 20 100" preserveAspectRatio="none" width={w} height={h} style={{ overflow: "visible" }}>
    <rect x={3} y={6} width={14} height={94} fill={TINTA} />
    <path d="M1 9 Q10 -2 19 9 Q10 5 1 9 Z" fill={FACE} stroke={TINTA} strokeWidth={0.8} />
  </svg>
);
// câmera: A0 perto do cartão (o cartão no terço de baixo, a casa no alto); a folha da lente encolhe até ele; recua até A1
const CARD_C: V2 = [RAD_C[0], RAD_C[1] + 0.05 * RAD_W];
const A0z = 3.0, A0 = lookW(CARD_C[0], CARD_C[1], RAD_D, A0z, 560, 1300);
const A1z = 0.8, A1 = lookW(CARD_C[0], CARD_C[1], RAD_D, A1z, 640, 1330);
const B1z = 1.4, B1 = look(470, 712, DR[1], B1z, 540, 800);          // a casa com as janelas acesas, HAMBURG · 1839
const cam1: Key[] = [
  K(A, A0, A0z), K(73.45, A0, A0z, 0, "l"),
  K(74.7, A1, A1z, 0, "o"), K(75.25, [A1[0] + 4, A1[1] - 3], A1z + 0.03, 0, "l"),
  K(76.0, B1, B1z, 0, "io"),
];
// a folha da lente: cobre o quadro em A e encolhe até o retângulo do cartão (na câmera A0, parada até 73,45)
const cartaoA0 = (() => { const c = tela(cam1, 73.45, CARD_C[0], CARD_C[1], RAD_D); return { x: c.x, y: c.y, w: 0.56 * RAD_W * c.s, h: 0.36 * RAD_W * c.s, b: 0.02 * RAD_W * c.s }; })();
const FolhaCartao: React.FC = () => {
  const t = useNow();
  if (t >= 73.45) return null;
  const e = outC(lin(t, A + 0.02, 73.45)), R = { x: 540, y: 960, w: 1300, h: 2140 };
  const x = R.x + (cartaoA0.x - R.x) * e, y = R.y + (cartaoA0.y - R.y) * e, w = R.w + (cartaoA0.w - R.w) * e, h = R.h + (cartaoA0.h - R.h) * e;
  return <div style={{ position: "absolute", left: L0X + x - w / 2, top: L0Y + y - h / 2, width: w, height: h, background: FOLHA,
    border: `${cartaoA0.b}px solid ${TINTA}`, boxSizing: "border-box", transform: `rotate(${(1 - e) * -6}deg)` }} />;
};
// uma criança de costas olhando a roda (ninguém fica 4 s sem gente): pula quando a roda cai; em «Kinder» vai com as outras
const KIND0 = Wp(612, 1094, D3R + 0.01);
const kind0R = pose([[0, { costas: true, cab: 6 }], [74.2, { cab: -4, be1: 40, be2: 30 }], ...pulo(HIT1, 34), [HIT1, { bd1: -60, be1: 60 }, 0.12],
  [75.6, { bd1: -6, be1: 6, be2: 4, cab: 0 }], ...andar(83.2, 1.5, 0.26)]);
const kind0 = (to = 1e9) => boneco("kind", KIND0[0], KIND0[1], D3R + 0.01, 249, kind0R, { schild: false, sharp: true, to,
  caminho: (t) => ({ ...vem(83.2, 1.5, KIND0, Wp(625, 1000, D3R + 0.01), 1, 0.6, (p) => p)(t), o: 1 - lin(t, 84.62, 84.7) }) });
const pfosten = (to = 1e9) => H((w, h) => <Pfosten w={w} h={h} />, RAD_BASE[0] + 0.52 * RAD_W, RAD_BASE[1] - 0.62 * RAD_W, RAD_D + 0.02, 0.09 * RAD_W, 1.24 * RAD_W, { to });
const rad = (to = 1e9) => H((w, h) => <Rad w={w} h={h} />, RAD_C[0], RAD_C[1], RAD_D, RAD_W, RAD_W, { to });
const s1: Shot = { a: A, b: 75.55, fade: 0, focus: 12, hits: [HIT1], cam: cam1, layers: [
  ...nitido(BGP("rauheshaus")), pfosten(), rad(), kind0(),
  lente(cam1, LENS_R, <><Schnee seed={5} /><FolhaCartao /></>),
] };

// =====================================================================================================================
// s2 · rauheshaus: HAMBURG · 1839; Wichern; o Rauhe Haus (placa no portão); as crianças entram; mergulho na janela → betsaal
// =====================================================================================================================
const WICH_H = 385, KIND_H = 262;                                 // alturas de mundo na escala do cenário (cerca de 1,1 m = 100 px)
const WI = Wp(395, 1098, D3R);                                    // pés de Wichern na neve da frente, à esquerda do portão
const wichernR = pose([
  [0, { expr: "neutral", olhar: [-10, 4] }], ...andar(78.35, 1.05, 0.3),
  [79.4, { expr: "wissend", olhar: [4, -6], vira: false }], ...pulo(79.83, 22),
  [80.6, { expr: "aha", olhar: [-14, -14], cab: -6, be1: 150, be2: 10 }],       // «leitet das Rauhe Haus»: aponta a casa
  [81.45, { be1: 128, be2: 0 }, 0.25],
  [82.3, { expr: "ehrfuerchtig", olhar: [18, 2], cab: 6, be1: 6, be2: 4, bd1: -60, bd2: -40 }],   // «Kinder»: recebe-as
  [83.5, { expr: "traurig", olhar: [20, 4] }],                                    // «Elendsvierteln»
]);
const KIDS: [number, number, number, number][] = [[1000, 1205, 82.05, 0.96], [1060, 1170, 82.35, 0.9], [990, 1245, 82.75, 1.0], [1080, 1215, 83.05, 0.93]];
const GATE: V2 = [655, 1000];                                    // onde o caminho chega ao portão (as crianças entram e somem)
const kidLayer = ([x, y, t0, k]: [number, number, number, number], i: number) => {
  const de = Wp(x, y, D3R), ate = Wp(GATE[0] + (i - 1.5) * 14, GATE[1], D3R), dur = 1.7;
  const rig = pose([[0, { costas: true, expr: "neutral" }], ...andar(t0, dur, 0.26)]);
  return boneco("kind", de[0], de[1], D3R, KIND_H * k, rig, { schild: false, sharp: true, from: t0 - 0.01, to: t0 + dur,
    caminho: (t) => ({ ...vem(t0, dur, de, ate, 1, 0.58, (p) => p)(t), o: 1 - lin(t, t0 + dur - 0.07, t0 + dur) }) });
};
// placa no portão: «DAS RAUHE HAUS» (pendurada acima da grade)
const WIN_D = DR[1] - 0.05, WIN: V2 = Wp(509, 728, WIN_D), WIN_HP = 90;   // janela acesa do meio (2:3, 38 × 57 da pintura)
const T_BETS = fr(2569);                                         // corte para o betsaal (o mergulho enche o quadro aqui)
const C1z = 3.6, C1 = lookW(WI[0], WI[1], D3R, C1z, 560, 1760);  // Wichern inteiro abaixo da legenda, a casa no alto
const D1z = 1.0, D1 = lookW(WI[0], WI[1], D3R, D1z, 330, 1680);  // recua: a casa com a placa no beiral, Wichern inteiro embaixo apontando
const E1z = 2.0, E1 = look(760, 1010, D3R, E1z, 540, 1210);      // o caminho: as crianças entram pelo portão
const s2k0 = perto([75.55, ...camAt(cam1, 75.55).slice(1, 4)] as unknown as Key, 15);
const cam2pre: Key[] = [
  s2k0,
  K(76.0, B1, B1z, 0, "o"),
  K(78.15, look(455, 730, DR[1], 2.2, 540, 820), 2.2, 0, "l"),
  K(78.62, C1, C1z, 0, "o"), K(80.42, [C1[0] + 10, C1[1] - 6], C1z + 0.15, 0, "l"),
  K(80.85, D1, D1z, 0, "o"), K(82.0, [D1[0] - 8, D1[1]], D1z + 0.12, 0, "l"),
  K(82.45, E1, E1z, 0, "o"), K(84.45, [E1[0] - 20, E1[1] - 10], E1z + 0.3, 0, "l"),
];
const cam2: Key[] = [...cam2pre, ...mergulho(84.45, T_BETS, [E1[0] - 20, E1[1] - 10], E1z + 0.3, WIN, WIN_D, WIN_HP).slice(1)];
const zP4 = quandoZ(cam2, 4.6, 84.45), zP3 = quandoZ(cam2, 8.6, 84.45), zP2 = quandoZ(cam2, 14.6, 84.45), zLen = quandoZ(cam2, 5.1, 84.45);
const JanelaLuz: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <Cena bg="betsaal" w={w} h={h} />
    <div style={{ position: "absolute", inset: 0, boxShadow: `0 0 ${w * 0.6}px ${w * 0.25}px rgba(247,201,72,.55)` }} />
  </div>
);
const s2: Shot = { a: 75.55, b: T_BETS, fade: 0, focus: 12, cam: cam2, layers: [
  ...nitido(BGP("rauheshaus")).map((l, i) => (i === 4 ? { ...l, to: zP4 } : i === 3 ? { ...l, to: zP3 } : i === 2 ? { ...l, to: zP2 } : l)),
  H((w, h) => <JanelaLuz w={w} h={h} />, WIN[0], WIN[1], WIN_D, px((WIN_HP * 2) / 3, WIN_D), px(WIN_HP, WIN_D)),
  pfosten(zP3), rad(zP3), kind0(84.7),
  boneco("wichern", WI[0], WI[1], D3R, WICH_H, wichernR, { sharp: true, from: 78.3, to: zP3,
    caminho: vem(78.35, 1.05, Wp(600, 992, D3R), WI, 0.6, 1, (p) => 1 - (1 - p) * (1 - p)) }),
  ...KIDS.map(kidLayer),
  lente(cam2, LENS_R, <>
    <Schnee seed={5} />
    <Cartao txt="HAMBURG · 1839" x={540} y={350} from={75.89} to={78.5} size={66} />
    <Cartao txt="DAS RAUHE HAUS" x={540} y={350} from={81.38} to={84.3} size={66} />
  </>, { to: zLen }),
] };

// =====================================================================================================================
// s3 · betsaal: as crianças perguntam; Wichern iça a roda; as 24 velas = a fita 1.–24. DEZ; acendem uma por dia;
//      a gravura de 1846 (prova real); uma folha FOLHA cruza a lente
// =====================================================================================================================
const DB = DS.betsaal ?? [40, 33.68, 18.24, 11.45, 6];
const D2B = DB[3] - 0.03;                                        // crianças: no chão da frente (p3), à frente dos bancos
const DWB = DB[2] - 0.02;                                        // Wichern no corredor (chão p2)
const W_DR = 15, W_WB = 900;                                     // a roda: profundidade, caixa de mundo (aro ≈ 830 de mundo)
const KH = 470, WH = 900;                                        // criança (no chão da frente) e Wichern (no corredor)
const KB: [number, number, number][] = [[300, 1236, 0.96], [395, 1250, 1.0], [470, 1228, 0.9], [600, 1244, 0.95], [690, 1232, 0.92]];
const ASK = 1;                                                    // a criança que pergunta
const kidB = ([x, y, k]: [number, number, number], i: number): Layer => {
  const f = Wp(x, y, D2B - i * 0.002);
  const rig = pose(i === ASK ? [
    [0, { costas: true }], [87.12, { bd1: -158, bd2: -10, dy: 16 }, 0.18], [87.4, { dy: 0 }], [88.1, { bd1: -6, bd2: -4 }, 0.3],
    ...pulo(93.7, 14),
  ] : [[0, { costas: true }], [88.9 + i * 0.07, { cab: i % 2 ? 5 : -5 }], ...pulo(93.75 + i * 0.1, 10)]);
  return boneco("kind", f[0], f[1], D2B - i * 0.002, KH * k, rig, { schild: false, sharp: true });
};
const WB = Wp(668, 1108, DWB);
const PULLS = [89.0, 89.42, 89.84, 90.26];
const pux = (t0: number): Chave[] => [[t0, { bd1: -165, bd2: -6, be1: 165, be2: 6, dy: 0 }, 0.1], [t0 + 0.2, { bd1: -112, bd2: -30, be1: 112, be2: 30, dy: -10 }, 0.18]];
const wichernB = pose([
  [0, { expr: "wissend", olhar: [-14, -6], vira: true }], ...andar(88.45, 0.5, 0.25),
  [88.95, { expr: "wissend", olhar: [-10, -18], cab: -4 }],
  ...PULLS.flatMap(pux),
  [90.55, { bd1: -6, bd2: -4, be1: 6, be2: 4, dy: 0, expr: "aha", olhar: [-6, -22], cab: 0 }, 0.3],
  [90.5, { expr: "begeistert", vira: false }], ...andar(90.55, 0.5, 0.25),
]);
// a roda sobe aos trancos (um por puxão) até o alto do salão
const WY = -1000, WX = 0;                                        // centro do aro pendurado (mundo, na d da roda)
const sobe = (t: number) => { let y = 1500; for (const t0 of PULLS) y -= 375 * outC(lin(t, t0 + 0.02, t0 + 0.24)); return y; };
const rodaMv = (t: number): Mv => ({ dy: (sobe(t) * F) / W_DR, rot: t < 90.6 ? Math.sin(t * 9) * 1.2 * (1 - lin(t, 90.3, 90.6)) : 0 });
const visB = (i: number, t: number) => lin(t, 90.9 + i * 0.062, 90.9 + i * 0.062 + 0.12);
const luzB = (i: number, t: number) => lin(t, 93.62 + i * 0.034, 93.62 + i * 0.034 + 0.034);   // uma por quadro, antes da gravura
// a fita do calendário: 24 casas, «1. DEZ» … «24. DEZ»; cada casa aparece com a sua vela e acende junto com ela
const FW = 980, FY = WY + 800;                                   // largura de mundo; centro da fita (≈ 0,9 m abaixo do aro)
const Fita: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), cw = w / 24, lab = h * 0.44;
  const a1 = backOut(lin(t, 90.9, 91.1), 2), a24 = backOut(lin(t, 92.33, 92.53), 2);
  return <div style={{ width: w, height: h, position: "relative", fontFamily: "Anton" }}>
    <div style={{ position: "absolute", left: 0, top: 0, fontSize: lab, color: TINTA, background: FOLHA, border: `${h * 0.03}px solid ${TINTA}`, padding: `0 ${h * 0.06}px`,
      lineHeight: 1.15, transform: `scale(${a1})`, transformOrigin: "0% 100%" }}>1. DEZ</div>
    <div style={{ position: "absolute", right: 0, top: 0, fontSize: lab, color: FACE, background: RUBI, border: `${h * 0.03}px solid ${TINTA}`, padding: `0 ${h * 0.06}px`,
      lineHeight: 1.15, transform: `scale(${a24})`, transformOrigin: "100% 100%" }}>24. DEZ</div>
    {Array.from({ length: 24 }, (_, i) => {
      const v = visB(i, t), on = luzB(i, t);
      if (v <= 0) return null;
      const dd = cw * 0.72;
      return <div key={i} style={{ position: "absolute", left: i * cw + (cw - dd) / 2, top: h * 0.62, width: dd, height: dd, borderRadius: "50%", boxSizing: "border-box",
        border: `${Math.max(2, h * 0.03)}px solid ${TINTA}`, background: on > 0.5 ? AMBAR : FOLHA, transform: `scale(${(0.3 + 0.7 * backOut(v, 2)) * (on > 0.5 ? 1.15 : 1)})`,
        boxShadow: on > 0.5 ? `0 0 ${dd * 0.6}px rgba(247,201,72,.8)` : undefined }} />;
    })}
  </div>;
};
const Fios: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow();
  return <svg width={w} height={h} style={{ overflow: "visible", opacity: lin(t, 90.85, 90.95) }}>
    <line x1={w * 0.04} y1={h} x2={w * 0.2} y2={0} stroke={TINTA} strokeWidth={Math.max(2, w * 0.004)} />
    <line x1={w * 0.96} y1={h} x2={w * 0.8} y2={0} stroke={TINTA} strokeWidth={Math.max(2, w * 0.004)} />
  </svg>;
};
const Corda: React.FC<{ w: number; h: number }> = ({ w, h }) => <div style={{ width: w, height: h, background: TINTA, borderLeft: "1px solid rgba(243,230,196,.4)" }} />;
// balão da criança: a bolha no alto da caixa, a ponta desce até a cabeça dela
const Balao: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), p = backOut(lin(t, 87.15, 87.38), 2), bh = w * 0.52;
  if (t < 87.15 || t > 88.2) return null;   // sai na pausa depois de «Weihnachten?», antes de a câmera subir
  return <div style={{ width: w, height: h, position: "relative", transform: `scale(${0.3 + 0.7 * p})`, transformOrigin: "30% 100%" }}>
    <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <path d={`M${w * 0.3} ${bh * 0.9} L${w * 0.24} ${h} L${w * 0.44} ${bh * 0.9} Z`} fill={FACE} stroke={TINTA} strokeWidth={bh * 0.035} strokeLinejoin="round" />
    </svg>
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: bh, background: FACE, border: `${bh * 0.035}px solid ${TINTA}`, borderRadius: bh * 0.22,
      boxSizing: "border-box", fontFamily: "Anton", color: TINTA, fontSize: bh * 0.3, lineHeight: 1.05, display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", boxShadow: `0 ${bh * 0.05}px 0 rgba(0,0,0,.35)` }}><div>WANN IST</div><div style={{ color: RUBI }}>WEIHNACHTEN?</div></div>
  </div>;
};
// a gravura verdadeira de 1846 («Der Betsaal im rauhen Hause», Illustrirte Zeitung), papel perto da lente, desce de cima
// RECORTADA em x ≤ 930 de 1136: o canto direito da gravura tem um crucifixo com corpo (Jesus não aparece no canal)
const GRAV_W = 660, GRAV_IW = (GRAV_W * 1136) / 930, GRAV_H = (GRAV_W * 887) / 930, GRAV_Y = 612;
const Gravura: React.FC<{ t0: number; t1: number }> = ({ t0, t1 }) => {
  const t = useNow();
  if (t < t0 || t > t1) return null;
  const e = backOut(lin(t, t0, t0 + 0.26), 1.3), y = GRAV_Y - (1 - e) * 1500;
  return <div style={{ position: "absolute", left: L0X + 540 - GRAV_W / 2 - 18, top: L0Y + y - GRAV_H / 2 - 18, transform: `rotate(${-1.5 + (1 - e) * 8}deg)` }}>
    <div style={{ background: FOLHA, padding: 12, border: `6px solid ${TINTA}`, boxShadow: "0 18px 0 rgba(0,0,0,.4)" }}>
      <div style={{ width: GRAV_W, height: GRAV_H, overflow: "hidden" }}>
        <Img src={staticFile("glaube/arquivo/betsaal-1846.jpg")} maxRetries={10} style={{ width: GRAV_IW, height: GRAV_H, display: "block" }} />
      </div>
    </div>
    <div style={{ position: "absolute", left: -10, top: 4, ...CARTAO, fontSize: 50, lineHeight: 1.1, transform: `rotate(-3deg) scale(${backOut(lin(t, t0 + 0.2, t0 + 0.42), 2)})`,
      transformOrigin: "0% 50%", whiteSpace: "nowrap" }}>ECHTER STICH · 1846</div>
  </div>;
};
const T_GRAV = 94.45, T_FOLHA = 96.3, T_STUBE = fr(2900);
// câmera: G (as crianças de costas) → H (a que pergunta, balão) → I (de baixo: Wichern iça a roda) → J/K (a roda e a fita)
const kAsk = Wp(KB[ASK][0], KB[ASK][1], D2B - ASK * 0.002);
const G1z = 1.2, G1 = look(480, 1000, DB[2], G1z, 540, 1180);
const H1z = 2.0, H1 = lookW(kAsk[0] + 60, kAsk[1], D2B, H1z, 560, 1880);
const I1z = 0.6, I1 = lookW(WB[0] - 380, WB[1], DWB, I1z, 540, 1720);
const J1z = 3.5, J1 = lookW(WX, WY, W_DR, J1z, 540, 640);
const K1z = 5.0, K1 = lookW(WX, WY, W_DR, K1z, 540, 613);
const LENS_B = 6.5;                                               // lente do betsaal (de 90,9 em diante a câmera fica em z ≤ 5,35; p4 já saiu)
const cam3: Key[] = [
  K(T_BETS, [0, 0], 0), K(85.9, [0, 0], 0.15, 0, "l"),
  K(86.3, G1, G1z, 0, "o"), K(86.95, [G1[0] + 10, G1[1]], G1z + 0.15, 0, "l"),
  K(87.25, H1, H1z, 0, "o"), K(88.45, [H1[0] + 10, H1[1] - 6], H1z + 0.25, 0, "l"),
  K(88.8, I1, I1z, 0, "o"), K(90.45, [I1[0] + 15, I1[1] - 10], I1z + 0.2, 0, "l"),
  K(90.85, J1, J1z, 0, "o"), K(91.75, [J1[0], J1[1] + 8], J1z + 0.3, 0, "l"),
  K(92.15, K1, K1z, 0, "o"), K(93.5, [K1[0], K1[1]], K1z + 0.3, 0, "l"),
  K(93.75, lookW(WX, WY, W_DR, 5.3, 540, 590), 5.3, 0, "o"), K(94.9, lookW(WX, WY, W_DR, 5.35, 540, 588), 5.35, 0, "l"),
  K(95.25, lookW(WX, WY, W_DR, 4.2, 540, 700), 4.2, 0, "o"), K(T_STUBE, lookW(WX, WY, W_DR, 4.3, 540, 696), 4.3, 0, "l"),
];
const s3: Shot = { a: T_BETS, b: T_STUBE, fade: 0, focus: 18, atmos: { poeira: 14, seed: 41, raios: { x: 0.25, ang: -16, forca: 0.32 } }, cam: cam3, layers: [
  ...nitido(BGP("betsaal")).map((l, i) => (i === 4 ? { ...l, to: 87.1 } : l)),
  ...KB.map(kidB),
  H((w, h) => <Balao w={w} h={h} />, kAsk[0] + 110, kAsk[1] - KH - 30 - 350, D2B - 0.05, 560, 700),
  boneco("wichern", WB[0], WB[1], DWB, WH, wichernB, { sharp: true, from: 88.4, to: 91.1,
    caminho: (t) => (t < 90.5 ? vem(88.45, 0.5, [WB[0] + 330, WB[1]], WB)(t) : vem(90.55, 0.5, WB, [WB[0] + 900, WB[1]], 1, 1, (p) => p)(t)) }),
  H((w, h) => <Corda w={w} h={h} />, WB[0] - 8, WB[1] - WH * 1.05 - 1500, DWB - 0.01, 9, 3000, { from: 88.9, to: 90.5 }),
  H((w, h) => <Corda w={w} h={h} />, WX, WY - 1700, W_DR + 0.02, 10, 3200, { from: 88.7, mv: (t) => ({ dy: (sobe(t) * F) / (W_DR + 0.02) }) }),
  kranzLayer((w, h) => <KranzG w={w} h={h} id="wb" vis={visB} luz={luzB} />, WX, WY, W_DR, W_WB, { from: 88.7, mv: rodaMv }),
  H((w, h) => <Fios w={w} h={h} />, WX, (WY + FY) / 2 - 30, W_DR - 0.01, FW, FY - WY - 100, { from: 90.85 }),
  H((w, h) => <Fita w={w} h={h} />, WX, FY, W_DR - 0.02, FW, 150, { from: 90.85 }),
  lente(cam3, LENS_B, <>
    <Cabecas from={90.95} kids seed={2} />
    <Gravura t0={T_GRAV} t1={T_STUBE} />
    <FolhaEntra t0={T_FOLHA} t1={T_STUBE - 1 / 30} cor={FOLHA} />
  </>, { from: 90.9 }),
] };

// =====================================================================================================================
// s4/s5 · stube vista pela porta: «2. SPUR»; a roda chega; agulhas crescem; bate no batente; encolhe (impacto 103,01);
//      as velas dos dias caem (24 → 4 KERZEN); a coroa passa pela porta e pousa na mesa; uma chama enche a lente de âmbar
// =====================================================================================================================
const DSt = DS.stube ?? [40, 38.21, 33.95, 18.57, 6];
const TUER_D = 5.2, RING_D = 4.8, MESA_D = 5.6, CROWN_D = 5.55;  // parede com a porta, a roda (à frente), a mesa e a coroa (na sala)
const TUER = { x0: 240, x1: 880, y0: 515, y1: 1830 };            // vão da porta em px de tela com a câmera em z = 0
const LENS_S = 2.0;                                               // lente da stube (à frente da roda; a câmera fica em z ≤ 0,7)
const Tuer: React.FC<{ w: number; h: number; wack: Fn }> = ({ w, h, wack }) => {
  const t = useNow(), k = w / 2400, sx = (x: number) => (x + 660) * k, sy = (y: number) => (y + 340) * k;   // tela (z = 0) → caixa
  const o = { x0: sx(TUER.x0), x1: sx(TUER.x1), y0: sy(TUER.y0), y1: sy(TUER.y1) }, b = 26 * k;
  const sh = wack(t);
  const ped = lin(t, 99.98, 100.4) * (1 - lin(t, 100.4, 100.9)) + lin(t, 101.92, 102.3) * (1 - lin(t, 102.3, 102.8));
  return <svg width={w} height={h} style={{ overflow: "visible", transform: `translate(${sh * 6 * k}px, ${sh * 3 * k}px)` }}>
    <path fillRule="evenodd" d={`M0 0 H${w} V${h} H0 Z M${o.x0} ${o.y0} H${o.x1} V${o.y1} H${o.x0} Z`} fill={TINTA} />
    <path d={`M${o.x0 - b} ${o.y1} V${o.y0 - b} H${o.x1 + b} V${o.y1}`} fill="none" stroke={FACE} strokeOpacity={0.85} strokeWidth={b * 0.55} />
    <path d={`M${o.x0 - b * 2.2} ${o.y1} V${o.y0 - b * 2.2} H${o.x1 + b * 2.2} V${o.y1}`} fill="none" stroke={FACE} strokeOpacity={0.45} strokeWidth={b * 0.3} />
    {Array.from({ length: 14 }, (_, i) => { const x = o.x0 - b * 2 + ((o.x1 - o.x0 + b * 4) * (i + 0.5)) / 14;
      return <path key={i} d={`M${x - b} ${o.y0 - b * 3} l${b} ${-b * 1.4} l${b} ${b * 1.4} z`} fill={FACE} opacity={0.75} />; })}
    {ped > 0 ? Array.from({ length: 12 }, (_, i) => <circle key={i} cx={o.x0 + ((o.x1 - o.x0) * (i + 0.5)) / 12 + Math.sin(i * 3) * 20 * k}
      cy={o.y0 + ped * (200 + 120 * r01(i, 4)) * k} r={(4 + 4 * r01(i, 5)) * k * 2} fill={FACE} opacity={0.8 * (1 - ped * 0.6)} />) : null}
  </svg>;
};
// a roda na porta: chega por baixo, cresce o verde, avança e bate (duas vezes); encolhe; as velas dos dias caem
const RW = 870;                                                   // caixa em px de tela (z = 0): aro de 800 px > vão de 640 px
const RW_W = px(RW, RING_D);
const RING0: V2 = [px(565 - 540, RING_D), px(1460 - 960, RING_D)];   // centro do aro na porta (mundo): terço de baixo
const bate = (t: number) => {                                    // avanço (0 = na boca da porta, 1 = encostou no batente) com o tranco
  const a = outC(lin(t, 99.65, 99.98)) - 0.35 * Math.sin(lin(t, 99.98, 100.35) * Math.PI);
  const b = outC(lin(t, 101.5, 101.92)) - 0.4 * Math.sin(lin(t, 101.92, 102.35) * Math.PI);
  return t < 101.5 ? a * (1 - lin(t, 100.5, 101.4) * 0.3) : 0.7 + 0.3 * b;
};
const wackT = (t: number) => (t > 99.98 && t < 100.5 ? Math.sin((t - 99.98) * 60) * (1 - lin(t, 99.98, 100.5)) : 0)
  + (t > 101.92 && t < 102.55 ? 1.4 * Math.sin((t - 101.92) * 60) * (1 - lin(t, 101.92, 102.55)) : 0);
const escR = (t: number) => 1 - 0.36 * backOut(lin(t, HIT2, HIT2 + 0.3), 1.6) - 0.32 * outC(lin(t, 104.15, 104.55));
const gruenR = (t: number) => outC(lin(t, 97.9, 98.9));
const holzR = (t: number) => 1 - 0.55 * lin(t, 97.9, 98.9) - 0.45 * lin(t, 104.15, 104.5);
const juntaR = (t: number) => outC(lin(t, 104.15, 104.5));
const DIAS = Array.from({ length: 24 }, (_, i) => i).filter((i) => !SONNTAG.includes(i));
const T_CAI = 103.36, DT_CAI = 0.036;                            // as 20 velas dos dias caem uma por quadro
const caiR = (i: number, t: number) => { const k = DIAS.indexOf(i); return k < 0 ? 0 : lin(t, T_CAI + k * DT_CAI, T_CAI + k * DT_CAI + 0.42); };
const restam = (t: number) => 24 - DIAS.filter((i) => caiR(i, t) > 0).length;
const ringMv = (t: number): Mv => {
  const sob = 1 - outC(lin(t, T_STUBE + 0.05, 97.55)), b = bate(t);
  return { dy: sob * 900 - b * 30, s: 1 - b * 0.05, rot: wackT(t) * 2 };
};
const KS: [number, number, number][] = [[478, 1168, 1.0], [655, 905, 0.55]];   // uma no chão, outra de pé no assento da cadeira
const KIND_S = 1850;                                             // crianças na sala (a cadeira mede 1 m ≈ 460 px da pintura)
const kidS = ([x, y, k]: [number, number, number], i: number): Layer => {
  const dd = i ? DSt[3] - 0.03 : DSt[3] - 0.06, f = Wp(x, y, dd);
  const rig = pose([
    [0, { expr: "aha", olhar: [i ? -10 : 10, 6], vira: !!i }],
    [97.9, { expr: "begeistert" }],
    [99.98, { expr: "ueberrascht", dy: 18, bd1: -50, be1: 50 }, 0.12], [100.3, { dy: 0 }],
    [101.92, { expr: "schock", bd1: -80, bd2: -60, be1: 80, be2: 60 }, 0.12],
    [HIT2, { expr: "ueberrascht", bd1: -6, bd2: -4, be1: 6, be2: 4 }],
    [103.9, { expr: "nachdenklich", olhar: [i ? -6 : 6, 14] }],
    [105.47, { expr: "lachen", olhar: [i ? -8 : 10, 14], bd1: -140, be1: 140 }], ...pulo(105.47, 24),
  ]);
  // cabelos diferentes do SKEPTIKER (espetado): a do chão de cabelo comprido, a da cadeira de cabelo curto
  return boneco(i ? "vater" : "korintherin", f[0], f[1], dd, KIND_S * k, rig, { schild: false, sharp: true });
};
const camS: Key[] = [
  K(T_STUBE, [0, 0], 0), K(97.9, [0, 0], 0.15, 0, "l"),
  K(98.25, lookW(RING0[0], RING0[1], RING_D, 0.9, 540, 1450), 0.9, 0, "o"), K(99.35, lookW(RING0[0], RING0[1], RING_D, 1.0, 540, 1450), 1.0, 0, "l"),
  K(99.7, [10, 0], -0.15, 0, "o"), K(102.45, [14, 4], -0.05, 0, "l"),
  K(HIT2, [14, 20], 0.35, 0, "i"), K(103.5, [14, 24], 0.42, 0, "o"),
];
const Zaehler: React.FC = () => {
  const t = useNow();
  if (t < 102.62) return null;
  const n = restam(t) === 4 ? 4 : 24, p = 0.6 + 0.4 * backOut((t - 102.62) / 0.22, 2);
  let last = 102.62; DIAS.forEach((_, k) => { const t0 = T_CAI + k * DT_CAI; if (t >= t0) last = t0; });
  const pump = 1 + 0.1 * (1 - lin(t, last, last + 0.07));
  return <div style={{ position: "absolute", left: L0X + 560, top: L0Y + 455, transform: `translate(-50%, -50%) scale(${p * pump})`, whiteSpace: "nowrap" }}>
    <div style={{ ...PLACA, fontSize: 72, ...(n === 4 ? { background: RUBI, color: FACE } : {}) }}>{n} KERZEN</div>
  </div>;
};
const stubeBase = (): Layer[] => [
  ...nitido(BGP("stube")),
  ...KS.map(kidS),
  H((w, h) => <Mesa w={w} h={h} />, px(560 - 540, MESA_D), px(1760 - 960, MESA_D), MESA_D, px(760, MESA_D), px(400, MESA_D)),
];
const tuer = (to = 1e9): Layer[] => [
  H((w, h) => <Tuer w={w} h={h} wack={wackT} />, 0, 0, TUER_D, px(2400, TUER_D), px(2600, TUER_D), { to }),
  T("STUBE", px(560 - 540, TUER_D - 0.02), px(455 - 960, TUER_D - 0.02), TUER_D - 0.02, 66, 96.9, { ...PLACA }, 0, Math.min(to, 102.6)),
];
const ringLayer = (to: number) => kranzLayer((w, h) => <KranzG w={w} h={h} id="ws" luz={() => 1} gruen={gruenR} holz={holzR} esc={escR} junta={juntaR} cai={caiR} wack={(t) => wackT(t) * 1.5} />,
  RING0[0], RING0[1], RING_D, RW_W, { mv: ringMv, to });
const s4: Shot = { a: T_STUBE, b: 103.5, fade: 0, focus: 18, hits: [HIT2], atmos: { poeira: 10, seed: 61 }, cam: camS, layers: [
  ...stubeBase(), ...tuer(), ringLayer(1e9),
  lente(camS, LENS_S, <>
    <FolhaSai t0={T_STUBE} t1={T_STUBE + 0.22} cor={FOLHA} />
    <Cartao txt="2. SPUR" x={540} y={330} from={T_STUBE + 0.08} to={97.95} size={70} />
    <Zaehler />
  </>),
] };
// s5: começa 3,5 % mais perto (resíduo do impacto); câmera parada em TH (a coroa passa para a camada da sala, logo à frente
// da mesa); ela cai no pano da mesa; a câmera chega perto; a chama do fundo cresce até o âmbar encher a lente
const TH = 104.6, T_KIRCHE = fr(3187);
const S5 = perto([103.5, 14, 24, 0.42, 0, "o"], RING_D);
const POUSO: V2 = [px(565 - 540, CROWN_D), px(1600 - 960, CROWN_D)];   // centro do aro pousado no pano da mesa (mundo)
const camS5pre: Key[] = [S5, K(TH + 0.12, [S5[1], S5[2]], S5[3] + 0.05, 0, "l"), K(105.1, [S5[1], S5[2]], S5[3] + 0.05, 0, "l"),
  K(105.45, lookW(POUSO[0], POUSO[1], CROWN_D, 2.5, 540, 1450), 2.5, 0, "io"), K(105.95, lookW(POUSO[0], POUSO[1], CROWN_D, 2.62, 540, 1445), 2.62, 0, "l")];
const hand = (() => {
  const c = camAt(camS5pre, TH), r0 = ringMv(TH), cz = c[3];
  const X1 = RING0[0], Y1 = RING0[1] + ((r0.dy ?? 0) * RING_D) / F, s1 = r0.s ?? 1;
  const k = (CROWN_D - cz) / (RING_D - cz);
  return { X: c[1] + (X1 - c[1]) * k, Y: c[2] + (Y1 - c[2]) * k, W: RW_W * s1 * k };
})();
const crownMv = (t: number): Mv => {
  const p = lin(t, TH + 0.02, 104.95), q = p * p, quica = Math.sin(lin(t, 104.95, 105.15) * Math.PI) * 18;
  return { dx: ((POUSO[0] - hand.X) * outC(p) * F) / CROWN_D, dy: ((POUSO[1] - hand.Y) * q * F) / CROWN_D - quica };
};
// a chama da vela do fundo (a dos domingos de 290°) na tela, no fim da chegada: centro do clarão que enche a lente
const chamaTela = (() => {
  const c = tela(camS5pre, 105.6, POUSO[0], POUSO[1], CROWN_D), w = hand.W * c.s, e = 0.32, a = Math.PI / 9 + (3 * Math.PI) / 2;
  return { x: c.x + 0.46 * w * e * Math.cos(a), y: c.y + 0.3 * 0.46 * w * e * Math.sin(a) - 0.085 * w - 0.03 * w };
})();
const camS5: Key[] = [...camS5pre, K(T_KIRCHE, lookW(POUSO[0], POUSO[1], CROWN_D, 3.4, 540, 1445), 3.4, 0, "i")];
const Clarao: React.FC<{ t0: number; t1: number }> = ({ t0, t1 }) => {
  const t = useNow();
  if (t < t0) return null;
  const p = Math.pow(lin(t, t0, t1), 1.7), r = 30 + p * 2600;
  if (p >= 0.97) return <div style={{ position: "absolute", left: 0, top: 0, width: LW, height: LH, background: AMBAR }} />;   // âmbar chapado
  return <div style={{ position: "absolute", left: L0X + chamaTela.x - r, top: L0Y + chamaTela.y - r * 1.25, width: r * 2, height: r * 2.5, borderRadius: "50%",
    background: `radial-gradient(ellipse, ${FOLHA} 0%, ${AMBAR} ${22 * (1 - p)}%, ${AMBAR} 70%, rgba(247,201,72,0) 100%)`, opacity: 0.4 + 0.6 * lin(t, t0, t0 + 0.08) }} />;
};
const s5: Shot = { a: 103.5, b: T_KIRCHE, fade: 0, focus: 18, atmos: { poeira: 10, seed: 62 }, cam: camS5, layers: [
  ...stubeBase(), ...tuer(),
  ringLayer(TH),
  kranzLayer((w, h) => <KranzG w={w} h={h} id="wm" luz={() => 1} gruen={1} holz={holzR} esc={escR} junta={juntaR} cai={caiR} />,
    hand.X, hand.Y, CROWN_D, hand.W, { from: TH, mv: crownMv }),
  lente(camS5, LENS_S, <Zaehler />, { to: 105.12 }),
  lente(camS5, 4.0, <Clarao t0={105.5} t1={106.1} />, { from: 105.48 }),
] };

// =====================================================================================================================
// s6 · kirche (Köln 1925): o âmbar abre em íris; a placa cobre o crucifixo; a coroa desce nas correntes diante do altar;
//      o padre acende; uma folha FACE cruza a lente
// =====================================================================================================================
const DK = DS.kirche ?? [40, 33.63, 19.21, 9.96, 6];
const KOELN_D = DK[0] - 1.5;
const KOELN_P: V2 = [530, 372];                                   // centro do crucifixo (o corpo) na pintura: a placa o cobre inteiro
const KW = 300, KHh = 330;
const Koeln: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), p = 0.6 + 0.4 * backOut(lin(t, 106.35, 106.6), 2);
  return <div style={{ width: w, height: h, position: "relative" }}>
    <svg width={w} height={h} viewBox={`0 0 ${KW} ${KHh}`} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <line x1={40} y1={0} x2={40} y2={-900} stroke={TINTA} strokeWidth={6} /><line x1={KW - 40} y1={0} x2={KW - 40} y2={-900} stroke={TINTA} strokeWidth={6} />
    </svg>
    <div style={{ position: "absolute", inset: 0, ...PLACA, padding: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      fontSize: 112, lineHeight: 1.02, transform: `scale(${p})` }}>
      <div>KÖLN</div><div style={{ color: RUBI }}>1925</div>
    </div>
  </div>;
};
// a placa fica sempre: no quadro do corte (íris ainda fechada) já cobre o crucifixo; o texto pula quando a íris abre
const koelnLayer: Layer = { html: <Koeln w={KW} h={KHh} />, w: KW, h: KHh, x: (KOELN_P[0] - 512) * 1.5625, y: (KOELN_P[1] - 768) * 1.5625, d: KOELN_D, sharp: true };
// a coroa da igreja: Kranz de comum.tsx (4 velas), pendurada por 4 correntes; desce de cima em 106,7 → 107,4
const KR_D = 24, KR_W = 880, KR_H = (KR_W * 560) / 820;
const KR_C: V2 = Wp(520, 600, KR_D);                             // centro do aro
const desce = (t: number) => -1400 * (1 - outC(lin(t, 106.7, 107.4)));
const Ketten: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg width={w} height={h} style={{ overflow: "visible" }}>
    {[0.04, 0.3, 0.7, 0.96].map((f, i) => <line key={i} x1={w * f} y1={h} x2={w * 0.5} y2={0} stroke={TINTA} strokeWidth={Math.max(2, w * 0.008)} strokeDasharray={`${w * 0.02} ${w * 0.008}`} />)}
  </svg>
);
const KP = Wp(650, 836, DK[2] - 0.02);                           // o padre no degrau do altar, à direita
const PF_H = 640;
const pfarrerR = pose([
  [0, { expr: "neutral", olhar: [-12, -4], vira: true }], ...andar(106.6, 0.8, 0.27),
  [107.45, { expr: "ehrfuerchtig", olhar: [-14, -16], cab: -5 }],
  [108.3, { bd1: -150, bd2: -10 }, 0.3],                                    // «zum ersten Mal»: ergue o acendedor
  [109.43, { expr: "aha" }], ...pulo(109.43, 14),
]);
const luzK = (i: number, t: number) => lin(t, 109.0 + i * 0.12, 109.08 + i * 0.12);
const Iris: React.FC<{ t0: number; t1: number }> = ({ t0, t1 }) => {
  const t = useNow();
  if (t > t1) return null;
  const r = 1500 * Math.pow(lin(t, t0, t1), 1.6);
  if (r <= 1) return <div style={{ position: "absolute", left: 0, top: 0, width: LW, height: LH, background: AMBAR }} />;   // âmbar chapado
  return <div style={{ position: "absolute", left: 0, top: 0, width: LW, height: LH, background: AMBAR,
    WebkitMaskImage: `radial-gradient(circle at ${L0X + 540}px ${L0Y + 760}px, transparent ${r}px, black ${r + 40}px)`,
    maskImage: `radial-gradient(circle at ${L0X + 540}px ${L0Y + 760}px, transparent ${r}px, black ${r + 40}px)` }} />;
};
const camK: Key[] = [
  K(T_KIRCHE, [0, 0], 0), K(106.45, [0, 0], 0.15, 0, "l"),
  K(106.95, look(520, 560, DK[1], 0.9, 540, 560), 0.9, 0, "o"), K(108.25, look(520, 560, DK[1], 1.3, 540, 570), 1.3, 0, "l"),
  K(108.75, lookW(KR_C[0], KR_C[1], KR_D, 6.5, 540, 640), 6.5, 0, "o"), K(110.0, lookW(KR_C[0], KR_C[1], KR_D, 7.0, 540, 640), 7.0, 0, "l"),
  K(110.35, lookW(KR_C[0], KR_C[1], KR_D, 5.0, 540, 640), 5.0, 0, "o"), K(B, lookW(KR_C[0], KR_C[1], KR_D, 5.3, 540, 640), 5.3, 0, "l"),
];
const s6: Shot = { a: T_KIRCHE, b: B, fade: 0, focus: 20, atmos: { poeira: 16, seed: 71, raios: { x: 0.32, ang: -22, forca: 0.4 } }, cam: camK, layers: [
  ...nitido(BGP("kirche")).map((l, i) => (i === 4 ? { ...l, to: quandoZ(camK, 4.6) } : l)),
  koelnLayer,
  H((w, h) => <Ketten w={w} h={h} />, KR_C[0], KR_C[1] - 1500, KR_D + 0.01, KR_W * 0.9, 3000 - KR_H * 0.2, { mv: (t) => ({ dy: (desce(t) * F) / (KR_D + 0.01) }) }),
  H((w, h) => <Kranz w={w} h={h} luz={luzK} id="kk" />, KR_C[0], KR_C[1] - (KranzBox.cy - 0.5) * KR_H, KR_D, KR_W, KR_H, { mv: (t) => ({ dy: (desce(t) * F) / KR_D }) }),
  boneco("pfarrer", KP[0], KP[1], DK[2] - 0.02, PF_H, pfarrerR, { schild: false, sharp: true, from: 106.55, caminho: vem(106.6, 0.8, Wp(575, 812, DK[2] - 0.02), KP, 0.72, 1) }),
  lente(camK, 2.5, <><Iris t0={106.25} t1={106.7} /><Cabecas from={106.5} to={108.3} /></>, { to: 108.3 }),
  lente(camK, 7.6, <FolhaEntra t0={110.84} t1={B - 1 / 30} cor={FACE} />, { from: 110.8 }),
] };

export const CAP4: Shot[] = [s1, s2, s3, s4, s5, s6];
