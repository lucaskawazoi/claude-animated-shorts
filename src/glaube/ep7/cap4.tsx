// Küster Konrad ep. 7, capítulo 4 (quadros 2053 → 3042 · 68,43 → 101,40 s): «Erste Spur» (os dois aniversários da Bíblia) e
// «Zweite Spur» (o calendário romano de 354). Abre em papel FACE chapado e fecha em vermelho RUBI chapado.
//   sA sakristei (68,43 → 74,17): recua do cartão «1. SPUR» até a cortiça; o colega (zeuge) ergue dois dedos em «zwei»; dois
//      cartões «1. MOSE 40,20» · «MATTHÄUS 14,6» saltam do cartão para perto da lente; mergulho na gravura do 1º → pharao
//   sB pharao (74,17 → 77,23): o faraó ergue a taça em «feiert»; o padeiro levado por dois guardas em silhueta; a corda só como
//      sombra desfocada na parede do fundo em «aufhängen»; um guarda passa colado na lente (preto) → sC
//   sC sakristei (77,23 → 81,77): o preto sai da lente; a gravura de Cranach (1533) presa na cortiça, a cabeça COBERTA pelo
//      cartão «MATTHÄUS 14,6», câmera travada; duas taças de papel caem e quebram (impacto 81,59)
//   sD sakristei (81,77 → 88,50): recua até Origenes diante da cortiça («ORIGENES · UM 240»); o rolo «NUR SÜNDER FEIERN
//      GEBURTSTAG» na faixa de baixo; o cartão «2. SPUR» salta da cortiça para a lente e a câmera mergulha no papel (FACE)
//   sE arquivo (88,50 → 97,47): recua do papel até a página de dezembro do Chronograph de 354 («ABSCHRIFT · ROM 354»; «354»
//      acende); desce às duas tiras latinas, de duas listas (CHRISTUS acende); o disco do sol sobe atrás delas (impacto 97,31)
//   sF arquivo (97,47 → 101,40): o colega entra e aponta; seta de «ROM» à data «25.12»; o sol fica vermelho e a câmera
//      mergulha nele até o RUBI encher a lente.
// Peças novas (só aqui): Zettel, Kopf, Ref, Cranach, Dedos, Becher, Schatten, Wipe, Rolle, Blatt, Streifen, Sonne, Pfeil.
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Mv, Shot } from "../../ponzi/motor";
import { camAt } from "../../ponzi/motor";
import { AMBAR, BGP, CARTAO, DS, F, FACE, FOLHA, H, K, PLACA, PX, RUBI, T, TINTA, Wp, backOut, clamp, lin, mergulho, nitido, outC, portal, useNow } from "../kit";
import type { V2 } from "../kit";
import { andar, boneco, pose, pulo, rosto, vem } from "../boneco";
import type { Rig } from "../boneco";
import { Q } from "./comum";

const fr = (n: number) => n / 30;
const px = (tela: number, d: number) => (tela * d) / F;     // tamanho de mundo que aparece com `tela` px na câmera em z = 0
// câmera [x, y] que põe o ponto de mundo (wx, wy), na profundidade d, em (sx, sy) da tela com a câmera em z
const lookW = (wx: number, wy: number, d: number, z: number, sx = 540, sy = 960): V2 =>
  [wx - ((sx - 540) * (d - z)) / F, wy - ((sy - 960) * (d - z)) / F];
// ponto de tela (sx, sy) na profundidade d, com a câmera em [cx, cy] e z → mundo
const tela = (sx: number, sy: number, d: number, [cx, cy]: V2, z: number): V2 => [cx + ((sx - 540) * (d - z)) / F, cy + ((sy - 960) * (d - z)) / F];
// HTML no mundo dado em px da PINTURA (centro e tamanho), na profundidade d
const HP = (render: (w: number, h: number) => React.ReactNode, pxc: number, pyc: number, d: number, wpx: number, hpx: number, extra: Partial<Layer> = {}): Layer => {
  const [x, y] = Wp(pxc, pyc, d);
  return H(render, x, y, d, (wpx * PX * d) / F, (hpx * PX * d) / F, extra);
};
// camada presa à lente: centro do quadro, tamanho natural em qualquer z (só enquanto d > z da câmera)
const LW = 1300, LH = 2200;
const lente = (cam: Key[], d: number, node: React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html: <div style={{ width: LW, height: LH, position: "relative" }}>{node}</div>, w: LW, h: LH, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d, s: (d - c[3]) / d }; },
});
// mão (centro) de quem está em boneco(_, xw, yF, _, hw, rig): lado 1 = braço direito (bd), −1 = esquerdo (be); `vira` espelha
const mao = (rig: (t: number) => Rig, t: number, xw: number, yF: number, hw: number, lado: 1 | -1 = 1): V2 => {
  const r = rig(t), m = r.vira ? -1 : 1, u = hw / 627;
  const a1 = (((lado > 0 ? r.bd1 : r.be1) ?? 0) * Math.PI) / 180, a2 = (((lado > 0 ? r.bd2 : r.be2) ?? 0) * Math.PI) / 180;
  const x0 = lado * 50, y0 = -330, ex = x0 - 105 * Math.sin(a1), ey = y0 + 105 * Math.cos(a1);
  const hx = ex - 101 * Math.sin(a1 + a2), hy = ey + 101 * Math.cos(a1 + a2);
  return [xw + m * hx * u, yF + (hy - 19 - (r.dy ?? 0)) * u];
};
// mv de uma peça presa à mão (posição de referência no instante t0)
const naMao = (rig: (t: number) => Rig, t0: number, xw: number, yF: number, hw: number, d: number, lado: 1 | -1 = 1) => {
  const h0 = mao(rig, t0, xw, yF, hw, lado);
  return (t: number): Mv => { const h = mao(rig, t, xw, yF, hw, lado); return { dx: ((h[0] - h0[0]) * F) / d, dy: ((h[1] - h0[1]) * F) / d }; };
};
const pop = (t: number, t0: number) => 0.6 + 0.4 * backOut((t - t0) / 0.22, 2);

// =====================================================================================================================
// A cortiça da sacristia (pintura: x 305–690, y 195–620) — cabeçalho, as três pistas e, de sC em diante, a gravura de Cranach
// =====================================================================================================================
const DSK = DS.sakristei ?? [40, 38.72, 27.85, 17.49, 6];
const DBD = DSK[1] - 0.08, ZD = DSK[3] - 0.02;               // papel na cortiça · gente no chão p3 (diante da cadeira)
const C1: V2 = [405, 300], C1S: V2 = [175, 118];             // «1. SPUR: GEBURTSTAG»
const C2: V2 = [565, 282], C2S: V2 = [120, 82];              // «2. SPUR»
const C3: V2 = [560, 395], C3S: V2 = [92, 66];               // «3. SPUR»
const CR: V2 = [470, 522], CRS: V2 = [233, 165];             // a gravura de Cranach (com a margem de papel)
// cartão de pista: título no alto; `sub` escrito na metade de baixo a partir de `escreve`; a metade de baixo fica em branco até lá
const Zettel: React.FC<{ w: number; h: number; top: string; sub?: string; escreve?: number; pulsa?: number }> = ({ w, h, top, sub, escreve = 0, pulsa }) => {
  const t = useNow(), wr = clamp((t - escreve) / 0.45), k = pulsa !== undefined && t >= pulsa ? 1.14 - 0.14 * clamp((t - pulsa) / 0.3) : 1;
  return (
    <div style={{ width: w, height: h, transform: `scale(${k})` }}>
      <div style={{ width: w, height: h, background: FACE, border: `${Math.max(2, h * 0.035)}px solid ${TINTA}`, boxSizing: "border-box", position: "relative",
        fontFamily: "Anton", textAlign: "center", boxShadow: `0 ${h * 0.05}px 0 rgba(0,0,0,.4)` }}>
        <div style={{ position: "absolute", left: "50%", top: -h * 0.07, width: h * 0.14, height: h * 0.14, marginLeft: -h * 0.07, borderRadius: "50%",
          background: RUBI, border: `${Math.max(1, h * 0.015)}px solid ${TINTA}`, boxSizing: "border-box" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.08, fontSize: h * 0.24, color: RUBI, lineHeight: 1.05, whiteSpace: "nowrap" }}>{top}</div>
        {sub ? <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.47, fontSize: h * 0.27, color: TINTA, lineHeight: 1.05, whiteSpace: "nowrap",
          clipPath: `inset(-20% ${(1 - wr) * 100}% -20% -5%)` }}>{sub}</div> : null}
      </div>
    </div>
  );
};
const Kopf: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: FOLHA, border: `${Math.max(2, h * 0.06)}px solid ${TINTA}`, boxSizing: "border-box", display: "flex",
    alignItems: "center", justifyContent: "center", fontFamily: "Anton", fontSize: h * 0.6, color: TINTA, whiteSpace: "nowrap", boxShadow: `0 ${h * 0.08}px 0 rgba(0,0,0,.4)` }}>
    WARUM NICHT SEINE GEBURT?</div>
);
// a gravura verdadeira (Cranach d. Ä., «Gastmahl des Herodes», 1533) com a cabeça no prato COBERTA pelo cartão «MATTHÄUS 14,6»:
// centro 36 % × 62 % da imagem; o cartão tem 28 % × 26 % (folga sobre os ≈ 26 % pedidos, por causa do giro de −4°)
const CranachBild: React.FC<{ w: number; h: number; letra?: boolean }> = ({ w, h, letra = true }) => (
  <div style={{ width: w, height: h, position: "relative", overflow: "hidden", background: TINTA }}>
    <Img src={staticFile("glaube/arquivo/herodes-cranach-1533.jpg")} maxRetries={10} style={{ width: w, height: h, display: "block" }} />
    <div style={{ position: "absolute", left: w * 0.22, top: h * 0.49, width: w * 0.28, height: h * 0.26, background: FACE, border: `${Math.max(1, w * 0.008)}px solid ${TINTA}`,
      boxSizing: "border-box", transform: "rotate(-4deg)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      fontFamily: "Anton", color: TINTA, lineHeight: 1.02, boxShadow: `0 ${h * 0.012}px 0 rgba(0,0,0,.45)` }}>
      {letra ? <><div style={{ fontSize: h * 0.085 }}>MATTHÄUS</div><div style={{ fontSize: h * 0.1, color: RUBI }}>14,6</div></> : null}
    </div>
  </div>
);
const Cranach: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), b = w * 0.04;
  return (
    <div style={{ width: w, height: h, background: FACE, border: `${Math.max(2, w * 0.008)}px solid ${TINTA}`, boxSizing: "border-box", padding: b * 0.8,
      position: "relative", boxShadow: `0 ${h * 0.025}px 0 rgba(0,0,0,.45)` }}>
      <CranachBild w={w - 2 * b * 0.8 - 2 * Math.max(2, w * 0.008)} h={h - 2 * b * 0.8 - 2 * Math.max(2, w * 0.008)} />
      <div style={{ position: "absolute", left: w * 0.03, top: -h * 0.06, ...CARTAO, fontSize: h * 0.075, lineHeight: 1.1, padding: `${h * 0.008}px ${w * 0.02}px`,
        borderLeftWidth: w * 0.012, whiteSpace: "nowrap", transform: "rotate(-2deg)" }}>CRANACH, 1533</div>
      {t >= 77.4 ? <div style={{ position: "absolute", left: w * 0.06, top: h * 0.08, ...CARTAO, fontSize: h * 0.06, lineHeight: 1.1, padding: `${h * 0.006}px ${w * 0.015}px`,
        borderLeftWidth: w * 0.01, whiteSpace: "nowrap", transform: `scale(${pop(t, 77.4)})`, transformOrigin: "0% 50%" }}>HERODES</div> : null}
    </div>
  );
};
const tafel = (bild: boolean, c2ate?: number): Layer[] => [
  HP((w, h) => <Kopf w={w} h={h} />, 497, 220, DBD, 270, 30),
  HP((w, h) => <Zettel w={w} h={h} top="1. SPUR:" sub="GEBURTSTAG" escreve={bild ? 0 : 69.79} />, C1[0], C1[1], DBD, C1S[0], C1S[1]),
  HP((w, h) => <Zettel w={w} h={h} top="2. SPUR" />, C2[0], C2[1], DBD, C2S[0], C2S[1], { to: c2ate }),
  HP((w, h) => <Zettel w={w} h={h} top="3. SPUR" />, C3[0], C3[1], DBD, C3S[0], C3S[1]),
  ...(bild ? [HP((w, h) => <Cranach w={w} h={h} />, CR[0], CR[1], DBD - 0.01, CRS[0], CRS[1])] : []),
];

// =====================================================================================================================
// sA · sakristei (68,43 → 74,17)
// =====================================================================================================================
const A0 = fr(Q[3]), CUT_A = fr(2225);
const ZF = Wp(610, 968, ZD), ZH = px(780, ZD);               // o colega diante da cadeira, à direita da cortiça
const zeugeA = pose([
  [0, { expr: "neutral", vira: true, olhar: [14, -6], cab: -4 }],
  [70.82, { expr: "wissend", olhar: [16, -8] }],
  [72.49, { expr: "aha", bd1: -152, bd2: -12, olhar: [12, -14], cab: 0 }], ...pulo(72.49, 26),
  [73.05, { expr: "nachdenklich", olhar: [10, 18], cab: 5 }],
]);
// dois dedos erguidos (só em «zwei»): presos à mão direita
const Dedos: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg viewBox="0 0 60 100" width={w} height={h} style={{ overflow: "visible" }}>
    <rect x="12" y="8" width="15" height="70" rx="7.5" fill={FACE} stroke={TINTA} strokeWidth="5" transform="rotate(-11 20 80)" />
    <rect x="33" y="4" width="15" height="74" rx="7.5" fill={FACE} stroke={TINTA} strokeWidth="5" transform="rotate(11 40 80)" />
  </svg>
);
const ZU = ZH / 627, DED0 = 72.85;
const dedosA = (() => {
  const [hx, hy] = mao(zeugeA, DED0, ZF[0], ZF[1], ZH, 1);
  return H((w, h) => <Dedos w={w} h={h} />, hx, hy - 30 * ZU, ZD - 0.01, 30 * ZU, 52 * ZU,
    { from: 72.62, mv: naMao(zeugeA, DED0, ZF[0], ZF[1], ZH, ZD - 0.01, 1) });
})();
// os dois cartões de referência saltam do cartão 1 para perto da lente (d = 5), no terço de baixo; o 1º leva a gravura do pharao
const RD = 5, RW = 145, RH = 140, PIC = 210;                 // cartão 290 × 280 px (z = 0); gravura 140 × 210 px
const R1: V2 = [-100, 144], R2: V2 = [56, 144];              // centros (mundo); na câmera P2 caem em (290, 1320) e (680, 1320)
const PIC_DY = -25;                                           // centro da gravura abaixo do centro do cartão (px em z = 0)
const voo = (t0: number, dx0: number, dy0: number, rot0: number, dyExtra = 0) => (t: number): Mv => {
  const q = outC(lin(t, t0, t0 + 0.3)), s = 0.18 + 0.82 * q;
  return { dx: dx0 * (1 - q), dy: dy0 * (1 - q) + dyExtra * (s - 1), s, rot: rot0 * (1 - q) };
};
const Ref: React.FC<{ w: number; h: number; txt: string; bild?: boolean }> = ({ w, h, txt, bild }) => {
  const pw = (PIC * 2) / 3, ph = PIC, k = h / 280;
  return (
    <div style={{ width: w, height: h, background: FACE, border: `${7 * k}px solid ${TINTA}`, boxSizing: "border-box", position: "relative", boxShadow: `0 ${10 * k}px 0 rgba(0,0,0,.4)` }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 222 * k, textAlign: "center", fontFamily: "Anton", fontSize: 36 * k, color: TINTA, lineHeight: 1.1, whiteSpace: "nowrap" }}>{txt}</div>
      <div style={{ position: "absolute", left: (w - pw * k) / 2 - 7 * k, top: 3 * k, width: pw * k, height: ph * k, background: TINTA, overflow: "hidden",
        display: "flex", alignItems: "center", justifyContent: "center" }}>
        {bild ? <CranachBild w={pw * k} h={(pw * k) / 1.4136} letra={false} /> : null}
      </div>
    </div>
  );
};
const REF0 = [72.86, 72.98];
const refs = (): Layer[] => [
  H((w, h) => <Ref w={w} h={h} txt="1. MOSE 40,20" />, R1[0], R1[1], RD + 0.01, RW, RH, { from: REF0[0], mv: voo(REF0[0], 62, -889, 0) }),
  portal("pharao", R1[0], R1[1] + px(PIC_DY, RD), RD, PIC, { from: REF0[0], mv: voo(REF0[0], 62, -889, 0, PIC_DY) }),
  H((w, h) => <Ref w={w} h={h} txt="MATTHÄUS 14,6" bild />, R2[0], R2[1], RD + 0.01, RW, RH, { from: REF0[1], mv: voo(REF0[1], -250, -889, 18) }),
];
const LOW1 = Wp(C1[0], C1[1] + 0.22 * C1S[1], DBD);          // metade de baixo do cartão 1 (em branco até «Geburtstag»)
const P1 = lookW(...Wp(450, C1[1], DBD), DBD, 16, 540, 600);
const P2: V2 = [0, 0];
const camA: Key[] = [
  K(A0, LOW1, 36.8), K(68.62, LOW1, 36.8, 0, "l"),
  K(69.25, P1, 16, 0, "o"), K(70.55, [P1[0] + 6, P1[1] + 4], 15.8, 0, "l"),             // «Erste Spur: der Geburtstag»
  K(71.1, P2, 1.0, 0, "o"), K(73.4, [0, 4], 1.04, 0, "l"),                               // a cortiça e o colega; «zwei»; os cartões
  ...mergulho(73.4, CUT_A, [0, 4], 1.04, [R1[0], R1[1] + px(PIC_DY, RD)], RD, PIC).slice(1),
];
const sA: Shot = { a: A0, b: CUT_A, fade: 0, focus: 20, cam: camA, atmos: { poeira: 14, seed: 41, raios: { x: 0.82, ang: -16, forca: 0.28 } },
  layers: [...nitido(BGP("sakristei")), ...tafel(false),
    boneco("zeuge", ZF[0], ZF[1], ZD, ZH, zeugeA, { sharp: true }), dedosA, ...refs()] };

// =====================================================================================================================
// sB · pharao (74,17 → 77,23)
// =====================================================================================================================
const DPH = DS.pharao ?? [40, 37.8, 24.21, 10.29, 6];
const FD = DPH[3] - 0.02;                                    // chão p3 (y 930–1276 da pintura)
const CUT_B = fr(2317);
const PHF = Wp(330, 955, FD), PHH = px(800, FD);
const phRig = pose([
  [0, { expr: "lachen", bd1: -95, bd2: -40, olhar: [12, -6] }],
  [74.53, { expr: "begeistert", bd1: -158, bd2: -8, olhar: [10, -16] }], ...pulo(74.53, 24),
  [75.42, { expr: "wissend", bd1: -40, bd2: -60, olhar: [20, 0], cab: 6 }],
]);
const Becher: React.FC<{ w: number; h: number; cor?: string }> = ({ w, h, cor = AMBAR }) => (
  <svg viewBox="0 0 60 90" width={w} height={h} style={{ overflow: "visible" }}>
    <path d="M6 6 H54 Q54 40 33 46 V74 H46 V84 H14 V74 H27 V46 Q6 40 6 6 Z" fill={cor} stroke={TINTA} strokeWidth="5" strokeLinejoin="round" />
    <path d="M12 14 H48" stroke={TINTA} strokeWidth="3" opacity="0.5" />
  </svg>
);
const PHU = PHH / 627, KEL0 = 74.9;
const kelch = (() => {
  const [hx, hy] = mao(phRig, KEL0, PHF[0], PHF[1], PHH, 1);
  return H((w, h) => <Becher w={w} h={h} />, hx, hy - 34 * PHU, FD - 0.01, 50 * PHU, 76 * PHU, { mv: naMao(phRig, KEL0, PHF[0], PHF[1], PHH, FD - 0.01, 1) });
})();
// o padeiro (sem crachá: placa «BÄCKER») levado por dois guardas em silhueta, para a direita
const BKF = Wp(690, 985, FD), BKH = px(700, FD), MARCHA = px(70 * PX, FD), M0 = 75.3, MD = 1.6;
const bkRig = pose([[0, { expr: "traurig", olhar: [-10, 4], bd1: 28, bd2: 14, be1: -28, be2: -14 }], [75.97, { expr: "schock", olhar: [-14, -10], cab: -6 }],
  ...andar(M0, MD, 0.32).map(([t, r, d]) => [t, { ...r, bd1: 28, be1: -28, bd2: 14, be2: -14 }, d] as [number, Rig, number?])]);
const anda = (x0: number, y: number) => vem(M0, MD, [x0, y], [x0 + MARCHA, y], 1, 1, (p) => p);
const Lanca: React.FC<{ lado: 1 | -1 }> = ({ lado }) => (
  <svg viewBox="-300 -680 600 760" width="100%" height="100%" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
    <path d={`M${lado * -170} -800 V10`} stroke={TINTA} strokeWidth="16" /><path d={`M${lado * -170 - 26} -780 L${lado * -170} -880 L${lado * -170 + 26} -780 Z`} fill={TINTA} />
  </svg>
);
const sil = (L: Layer, lado: 1 | -1): Layer => ({ ...L, html: <div style={{ width: "100%", height: "100%", filter: "brightness(0)", position: "relative" }}>{L.html}<Lanca lado={lado} /></div> });
const guarda = (pxp: number, lado: 1 | -1) => {
  const [x, y] = Wp(pxp, 990, FD + 0.03);
  const rig = pose([[0, lado > 0 ? { bd1: -62, bd2: -20, vira: false } : { be1: 62, be2: 20 }],
    ...andar(M0, MD, 0.32).map(([t, r, d]) => [t, lado > 0 ? { ...r, bd1: -62, bd2: -20 } : { ...r, be1: 62, be2: 20 }, d] as [number, Rig, number?])]);
  return sil(boneco("kollege", x, y, FD + 0.03, px(770, FD), rig, { sharp: true, schild: false, sombra: false, caminho: anda(x, y) }), lado);
};
// a corda: só a sombra, desfocada, no fundo (à frente da fatia p2, atrás da gente), descendo de leve em «aufhängen»
const Schatten: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), q = outC(lin(t, 76.27, 76.7));
  return (
    <svg viewBox="0 0 60 200" width={w} height={h} style={{ overflow: "visible", opacity: q * 0.9, filter: `blur(${w * 0.06}px)`, transform: `translateY(${(q - 1) * h * 0.25}px)` }}>
      <path d="M30 -40 V128" stroke="rgba(25,10,3,1)" strokeWidth="7" />
      <ellipse cx="30" cy="160" rx="20" ry="30" fill="none" stroke="rgba(25,10,3,1)" strokeWidth="7" />
    </svg>
  );
};
// um guarda passa colado na lente: o preto toma o quadro (entra) e no plano seguinte sai pela esquerda
const Wipe: React.FC<{ t0: number; t1: number; entra: boolean }> = ({ t0, t1, entra }) => {
  const t = useNow();
  if (t < t0) return entra ? null : null;
  const p = clamp((t - t0) / (t1 - t0)), x = entra ? LW + 100 + (-700 - LW - 100) * p * p : -700 - 2700 * (1 - (1 - p) * (1 - p));
  return <div style={{ position: "absolute", left: x, top: -400, width: 2700, height: LH + 800, background: TINTA, borderRadius: "420px / 600px" }} />;
};
const bkFace = rosto(BKF[0], BKF[1], BKH);
const phFace = rosto(PHF[0], PHF[1], PHH);
const camB: Key[] = [
  K(CUT_A, [0, 0], 0), K(74.27, [0, 0], 0.03, 0, "l"),
  K(74.78, lookW(...phFace, FD, 1.5, 540, 560), 1.5, 0, "o"), K(75.32, lookW(...phFace, FD, 1.58, 540, 560), 1.58, 0, "l"),   // «Der Pharao feiert»
  K(75.82, lookW(bkFace[0] + MARCHA * 0.55, bkFace[1], FD, 1.8, 560, 600), 1.8, 0, "o"),                                         // «obersten Bäcker»
  K(76.97, lookW(bkFace[0] + MARCHA * 0.6, bkFace[1], FD, 1.86, 560, 600), 1.86, 0, "l"),
  K(CUT_B, lookW(bkFace[0] + MARCHA * 0.6 + 260, bkFace[1], FD, 1.9, 560, 600), 1.9, 0, "i"),                                  // chicote
];
const sB: Shot = { a: CUT_A, b: CUT_B, fade: 0, focus: 12, cam: camB, atmos: { poeira: 12, seed: 47, raios: { x: 0.45, ang: -10, forca: 0.22 } },
  layers: [...nitido(BGP("pharao")),
    H((w, h) => <Schatten w={w} h={h} />, ...tela(790, 250, DPH[2] - 0.15, lookW(bkFace[0] + MARCHA * 0.6, bkFace[1], FD, 1.86, 560, 600), 1.86), DPH[2] - 0.15,
      px(90, DPH[2] - 0.15 - 1.86), px(300, DPH[2] - 0.15 - 1.86), { from: 76.2 }),
    boneco("pharao", PHF[0], PHF[1], FD, PHH, phRig, { sharp: true }), kelch,
    guarda(600, 1), guarda(780, -1),
    boneco("baecker", BKF[0], BKF[1], FD, BKH, bkRig, { sharp: true, caminho: anda(BKF[0], BKF[1]) }),
    T("BÄCKER", bkFace[0] + MARCHA * 0.6, bkFace[1] - px(240, FD), FD - 0.05, 56, 75.6, PLACA),
    lente(camB, 2.5, <Wipe t0={76.98} t1={CUT_B} entra />, { from: 76.97 })] };

// =====================================================================================================================
// sC · sakristei, a gravura de Cranach (77,23 → 81,77)
// =====================================================================================================================
const C1T = fr(2453);                                       // 81,77
const CRW = Wp(CR[0], CR[1], DBD);
const camC: Key[] = [
  K(CUT_B, lookW(...CRW, DBD, 24, 540, 560), 24), K(77.5, lookW(...CRW, DBD, 24.05, 540, 560), 24.05, 0, "l"),
  K(79.85, lookW(...CRW, DBD, 24.15, 540, 560), 24.15, 0, "l"),                                // travada: «Herodes feiert…enthauptet»
  K(80.3, lookW(...CRW, DBD, 22, 540, 470), 22, 0, "o"), K(C1T, lookW(...CRW, DBD, 21.95, 540, 470), 21.95, 0, "l"),   // «Zwei Feste, zwei Tote»
];
// as duas taças de papel (presas sob a gravura) aparecem em «Zwei Feste», caem em «zwei Tote» e quebram no fim de «Tote»
const QUEBRA = 81.59;
const Fall: React.FC<{ w: number; h: number; t0: number; cai: number; lado: 1 | -1 }> = ({ w, h, t0, cai, lado }) => {
  const t = useNow();
  if (t < t0) return null;
  const q = clamp((t - cai) / (QUEBRA - cai)), dy = q * q * h * 0.9, rot = q * 30 * lado;
  if (t < QUEBRA) return <div style={{ width: w, height: h, transform: `translateY(${dy}px) rotate(${rot}deg) scale(${pop(t, t0)})` }}><Becher w={w} h={h} /></div>;
  const k = t - QUEBRA;
  return (
    <svg viewBox="0 0 60 90" width={w} height={h} style={{ overflow: "visible", transform: `translateY(${h * 0.9}px)` }}>
      {[[-1, -1.4, 20], [1, -1.6, -30], [-1.6, -0.6, 50], [1.5, -0.8, -60], [-0.4, -2, 80], [0.5, -1.9, -15], [0.1, -0.5, 35]].map(([vx, vy, r], i) => (
        <path key={i} d={["M0 0 L14 2 L6 12 Z", "M0 0 L12 -4 L10 9 Z", "M0 0 L9 0 L4 14 Z"][i % 3]} fill={i % 2 ? AMBAR : FACE} stroke={TINTA} strokeWidth="3"
          transform={`translate(${30 + vx * 60 * k * 3} ${45 + vy * 60 * k * 3 + 260 * k * k}) rotate(${r * k * 8})`} />
      ))}
    </svg>
  );
};
const camCfim: V2 = lookW(...CRW, DBD, 22, 540, 470);
const becherC = (sx: number, t0: number, cai: number, lado: 1 | -1): Layer => {
  const [x, y] = tela(sx, 1290, DBD - 0.02, camCfim, 22);
  return H((w, h) => <Fall w={w} h={h} t0={t0} cai={cai} lado={lado} />, x, y, DBD - 0.02, px(220, DBD - 22), px(330, DBD - 22), { from: t0 });
};
const sC: Shot = { a: CUT_B, b: C1T, fade: 0, focus: 30, hits: [QUEBRA], cam: camC, atmos: { poeira: 10, seed: 43, raios: { x: 0.82, ang: -16, forca: 0.25 } },
  layers: [...nitido(BGP("sakristei")), ...tafel(true),
    becherC(300, 80.28, 81.2, -1), becherC(780, 80.55, 81.3, 1),
    lente(camC, 25.5, <Wipe t0={CUT_B} t1={77.5} entra={false} />, { to: 77.52 })] };

// =====================================================================================================================
// sD · sakristei, Origenes (81,77 → 88,50)
// =====================================================================================================================
const CUT_D = fr(2655);
const OF = Wp(610, 968, ZD), OH = px(780, ZD);
const orRig = pose([
  [0, { expr: "nachdenklich", vira: true, olhar: [14, -6], cab: -3 }],
  [83.21, { expr: "wissend", olhar: [-6, -4] }], ...pulo(83.21, 22),
  [84.62, { expr: "ehrfuerchtig", bd1: -38, bd2: -12, olhar: [10, 14], cab: -6 }],
  [85.97, { expr: "skeptisch", olhar: [12, -4] }],
]);
// o rolo: desenrola da mão para a esquerda, perto da lente, no terço de cima
const Rolle: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), q = outC(lin(t, 84.62, 85.05)) * (1 - outC(lin(t, 86.95, 87.25))), rod = h * 0.07;
  return (
    <div style={{ width: w, height: h, position: "relative", clipPath: `inset(-8% 0 -8% ${(1 - q) * 97}%)` }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: rod * 0.5, bottom: rod * 0.5, background: FOLHA, borderLeft: `6px solid ${TINTA}`, borderRight: `6px solid ${TINTA}`,
        boxShadow: "0 14px 0 rgba(0,0,0,.4)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "Anton", color: TINTA, lineHeight: 1.04 }}>
        <div style={{ fontSize: h * 0.1, color: RUBI, letterSpacing: 2 }}>SINNGEMÄSS:</div>
        <div style={{ fontSize: h * 0.24, whiteSpace: "nowrap" }}>NUR SÜNDER FEIERN</div>
        <div style={{ fontSize: h * 0.26, color: RUBI }}>GEBURTSTAG</div>
        <div style={{ fontSize: h * 0.08, letterSpacing: 2 }}>— ORIGENES</div>
      </div>
      {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: -w * 0.02, right: -w * 0.02, top: i ? undefined : 0, bottom: i ? 0 : undefined, height: rod,
        background: "#6b4a22", border: `5px solid ${TINTA}`, borderRadius: rod }} />)}
    </div>
  );
};
const DW0: V2 = [0, 0], DZ0 = 1.0, DSC: V2 = [-30, 30], DZS = 1.6;
const ROL_D = 5.5;
const [ROX, ROY] = tela(540, 1322, ROL_D, DSC, DZS);
// o cartão «2. SPUR» voa da cortiça para perto da lente (d = 6,5) em «Spur» e a câmera mergulha no papel dele (FACE chapado)
const VOA = 87.43, FLY_D = 6.5, DSC2: V2 = [DSC[0] + 4, DSC[1]], DZ2 = DZS + 0.05;
const FLY: V2 = tela(430, 560, FLY_D, DSC2, DZ2), FLYW = px(600, FLY_D - DZ2), FLYH = px(410, FLY_D - DZ2);
const proj = ([x, y]: V2, d: number, [cx, cy]: V2, z: number): V2 => [540 + ((x - cx) * F) / (d - z), 960 + ((y - cy) * F) / (d - z)];
const C2T = proj(Wp(C2[0], C2[1], DBD), DBD, DSC2, DZ2), C2W = (C2S[0] * PX * DBD) / (DBD - DZ2);
const voaC2 = (t: number): Mv => {
  const q = outC(lin(t, VOA, VOA + 0.28)), k = (FLY_D - DZ2) / FLY_D, s0 = C2W / 600;
  return { dx: (C2T[0] - 430) * k * (1 - q), dy: (C2T[1] - 560) * k * (1 - q), s: s0 + (1 - s0) * q, rot: -8 * (1 - q) };
};
const AIM2: V2 = [FLY[0], FLY[1] + 0.14 * FLYH];             // metade de baixo, em branco (o título fica na de cima)
const camD: Key[] = [
  K(C1T, lookW(...CRW, DBD, 22.45, 540, 470), 22.45), K(81.85, lookW(...CRW, DBD, 22.4, 540, 470), 22.4, 0, "l"),
  K(82.5, DW0, DZ0, 0, "o"), K(84.4, [DW0[0], DW0[1] - 6], DZ0 + 0.05, 0, "l"),                // «Origenes folgerte»
  K(84.85, DSC, DZS, 0, "o"), K(87.75, DSC2, DZ2, 0, "l"),                                   // o rolo; «Zweite Spur»: o cartão voa
  ...mergulho(87.75, CUT_D, DSC2, DZ2, AIM2, FLY_D, 2400 * (1 - 6.2 / FLY_D)).slice(1),
];
const sD: Shot = { a: C1T, b: CUT_D, fade: 0, focus: 20, cam: camD, atmos: { poeira: 12, seed: 44, raios: { x: 0.82, ang: -16, forca: 0.25 } },
  layers: [...nitido(BGP("sakristei")), ...tafel(true, VOA),
    boneco("origenes", OF[0], OF[1], ZD, OH, orRig, { sharp: true, schild: false }),
    T("ORIGENES · UM 240", ...tela(330, 875, 12, DW0, DZ0), 12, 52, 82.6, CARTAO, 0, 84.5),
    H((w, h) => <Rolle w={w} h={h} />, ROX, ROY, ROL_D, px(980, ROL_D - DZS), px(350, ROL_D - DZS), { from: 84.6, to: 87.3 }),
    H((w, h) => <Zettel w={w} h={h} top="2. SPUR" />, FLY[0], FLY[1], FLY_D, FLYW, FLYH, { from: VOA, mv: voaC2 })] };

// =====================================================================================================================
// sE · o arquivo: Chronograph von 354 (88,50 → 97,45) e sF (97,45 → 101,40)
// =====================================================================================================================
const E1 = fr(2924), B4 = fr(Q[4]);                         // 97,47
const PAG_Y = -440, S1Y = 330, S2Y = 1010, SUN: V2 = [0, 660], SUN_D = 10.4, SUN_R = 330;
const parede = H((w, h) => <div style={{ width: w, height: h, background: "radial-gradient(ellipse at 50% 40%, #5a3a14 0%, #2a1b0a 50%, #110b04 100%)" }} />,
  0, 500, 16, 2600, 5200);
const Blatt: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "#e9e4d8", border: `6px solid ${TINTA}`, boxSizing: "border-box", boxShadow: "0 16px 0 rgba(0,0,0,.45)" }}>
    <Img src={staticFile("glaube/arquivo/chronograph-354-dezember.png")} maxRetries={10} style={{ width: "100%", height: "100%", display: "block", objectFit: "fill" }} />
  </div>
);
const Etikett: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), on = t >= 89.31, k = on ? 1 + 0.25 * (1 - clamp((t - 89.31) / 0.25)) : 1;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", transform: "rotate(-2deg)" }}>
      <div style={{ ...CARTAO, fontSize: h * 0.62, lineHeight: 1.15, whiteSpace: "nowrap" }}>ABSCHRIFT · ROM{" "}
        <span style={{ display: "inline-block", color: on ? AMBAR : FACE, transform: `scale(${k})` }}>354</span></div>
    </div>
  );
};
const Streifen: React.FC<{ w: number; h: number; a: string; b: React.ReactNode; c?: string; from: number }> = ({ w, h, a, b, c, from }) => {
  const t = useNow(), k = pop(t, from);
  return (
    <div style={{ width: w, height: h, transform: `scale(${k}) rotate(${c ? -1.2 : 1}deg)` }}>
      <div style={{ width: w, height: h, background: FOLHA, border: `7px solid ${TINTA}`, boxSizing: "border-box", boxShadow: "0 14px 0 rgba(0,0,0,.45)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "Anton", color: TINTA, lineHeight: 1.12, letterSpacing: 1.5 }}>
        <div style={{ fontSize: h * 0.27 }}>{a}</div>
        <div style={{ fontSize: h * 0.25, whiteSpace: "nowrap" }}>{b}</div>
        {c ? <div style={{ fontSize: h * 0.15, color: RUBI }}>{c}</div> : null}
      </div>
    </div>
  );
};
const Christus: React.FC = () => {
  const t = useNow(), on = t >= 93.31;
  return <span style={{ color: on ? RUBI : TINTA, display: "inline-block", transform: `scale(${on ? 1 + 0.2 * (1 - clamp((t - 93.31) / 0.25)) : 1})` }}>CHRISTUS</span>;
};
// o disco do sol de papel (sem rosto): sobe atrás das tiras até o impacto; em «nicht aus der Bibel» fica vermelho
const Sonne: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), r = clamp((t - 100.5) / 0.35);
  const mix = (a: number, b: number) => Math.round(a + (b - a) * r);
  const cor = `rgb(${mix(0xf7, 0x8e)}, ${mix(0xc9, 0x1b)}, ${mix(0x48, 0x1b)})`;
  return (
    <svg viewBox="-100 -100 200 200" width={w} height={h} style={{ overflow: "visible" }}>
      {Array.from({ length: 16 }, (_, i) => <path key={i} d="M-9 -76 L0 -98 L9 -76 Z" fill={cor} stroke={TINTA} strokeWidth="3" transform={`rotate(${i * 22.5 + t * 6})`} />)}
      <circle r="75" fill={cor} stroke={TINTA} strokeWidth="4" />
      <circle r="62" fill="none" stroke={TINTA} strokeWidth="2" opacity={0.35 * (1 - r)} />
    </svg>
  );
};
const sunMv = (t: number): Mv => {
  const q = outC(lin(t, 95.6, 97.22)), b = t > 97.22 ? -26 * Math.sin((t - 97.22) * 18) * Math.exp(-(t - 97.22) * 9) : 0;
  return { dy: 1500 * (1 - q) + b };
};
const sonne = H((w, h) => <Sonne w={w} h={h} />, SUN[0], SUN[1], SUN_D, SUN_R * 2 * 1.3, SUN_R * 2 * 1.3, { from: 95.5, mv: sunMv });
const camE: Key[] = [
  K(CUT_D, [0, 58], 9.5), K(88.62, [0, 58], 9.5, 0, "l"),
  K(89.12, [0, 0], 0.5, 0, "o"), K(90.6, [0, -8], 0.55, 0, "l"),                             // a página, «354»
  K(91.1, [0, 615], 0.5, 0, "o"), K(94.3, [0, 622], 0.53, 0, "l"),                          // tira 1
  K(94.78, [0, 660], 0, 0, "o"), K(E1, [0, 662], -0.02, 0, "l"),                            // as duas tiras; o sol sobe
];
const SAI = 100.45;
const sai = (lado: 1 | -1, on: boolean) => (t: number): Mv => (on ? { dx: lado * 1500 * Math.pow(lin(t, SAI, SAI + 0.22), 2) } : {});
const arquivo = (fim = false): Layer[] => [
  parede,
  H((w, h) => <div style={{ width: w, height: h, background: FACE, border: `6px solid ${TINTA}`, boxSizing: "border-box", boxShadow: "0 18px 0 rgba(0,0,0,.4)" }} />,
    0, PAG_Y + 30, 10.03, 760, 1120),
  H((w, h) => <Blatt w={w} h={h} />, 0, PAG_Y, 10, 620, 823),
  H((w, h) => <Etikett w={w} h={h} />, 0, PAG_Y - 395, 9.97, 620, 72),
  sonne,
  H((w, h) => <Streifen w={w} h={h} a="VIII KAL. IAN." b={<>NATUS <Christus /> IN BETLEEM</>} c="25. DEZEMBER" from={90.75} />, 0, S1Y, 10, 960, 230, { from: 90.75, mv: sai(-1, fim) }),
  H((w, h) => <Streifen w={w} h={h} a="VIII KAL. IAN." b="N · INVICTI · C · M · XXX" from={94.45} />, 0, S2Y, 10, 960, 230, { from: 94.45, mv: sai(1, fim) }),
  { ...T("GLEICHES BUCH, ZWEITE LISTE", -110, S2Y - 132, 9.97, 44, 94.6, CARTAO), mv: sai(1, fim) },
];
// o Konrad no terço de baixo do arquivo (abaixo da legenda, sem cobrir tira), preso à câmera: de lado para a página, com uma
// lupa de papel; ergue a lupa em «354», aponta a tira em «Christus», desce abaixo da 2ª tira (94,0) e vira para o sol no impacto;
// depois que o colega entra, sai pelo pé do quadro
const KD = 6, KX = 250, KH = 560, KDIST0 = KD - 0.5;
const kSy = (t: number) => 1760 + 260 * outC(lin(t, 94.0, 94.4)) + 760 * Math.pow(lin(t, 97.9, 98.3), 2) + 760 * (1 - outC(lin(t, 88.95, 89.3)));
const konRig = pose([
  [0, { expr: "nachdenklich", boca: "fala", olhar: [16, -14], cab: 6, bd1: -100, bd2: -30 }],
  [89.31, { expr: "aha", bd1: -140, bd2: -10, olhar: [14, -20], cab: 4 }], ...pulo(89.31, 24),
  [91.81, { expr: "wissend", bd1: -115, bd2: -20, olhar: [16, -16] }],
  [93.31, { expr: "aha", bd1: -148, bd2: -6, olhar: [12, -22], cab: 3 }], ...pulo(93.31, 18),
  [94.45, { expr: "skeptisch", bd1: -95, bd2: -35, olhar: [16, -8], cab: 6 }],
  [96.21, { expr: "nachdenklich", olhar: [8, -22], cab: -4 }],
  [97.31, { expr: "schock", bd1: -118, bd2: -20, be1: 135, be2: 20, olhar: [6, -24], cab: -6 }], ...pulo(97.31, 22),
  [97.85, { expr: "wissend", be1: 6, be2: 4, olhar: [18, -6], cab: 0 }],
]);
const Lupa: React.FC<{ rig: (t: number) => Rig }> = ({ rig }) => {
  const r = rig(useNow()), a1 = ((r.bd1 ?? 0) * Math.PI) / 180, a12 = a1 + ((r.bd2 ?? 0) * Math.PI) / 180;
  const ex = 50 - 105 * Math.sin(a1), ey = -330 + 105 * Math.cos(a1);
  const hx = ex - 101 * Math.sin(a12), hy = ey + 101 * Math.cos(a12) - (r.dy ?? 0), ux = -Math.sin(a12), uy = Math.cos(a12);
  const cx = hx + ux * 64, cy = hy + uy * 64;
  return (
    <svg viewBox="-300 -680 600 760" width="100%" height="100%" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <line x1={hx} y1={hy} x2={hx + ux * 26} y2={hy + uy * 26} stroke={TINTA} strokeWidth={14} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={42} fill="rgba(247,201,72,.35)" stroke={TINTA} strokeWidth={9} />
      <path d={`M${cx - 20} ${cy - 16} q8 -12 24 -10`} stroke={FACE} strokeWidth={6} fill="none" strokeLinecap="round" />
    </svg>
  );
};
const konradArq = (cam: Key[], from: number, to: number): Layer => {
  const L = boneco("konrad", 0, 0, KD, px(KH, KDIST0), konRig, { sharp: true, from, to, caminho: (t) => {
    const c = camAt(cam, t), dist = KD - c[3];
    return { x: c[1] + ((KX - 540) * dist) / F, y: c[2] + ((kSy(t) - 960) * dist) / F, k: dist / KDIST0 };
  } });
  return { ...L, html: <div style={{ position: "relative", width: "100%", height: "100%" }}>{L.html}<Lupa rig={konRig} /></div> };
};
const sE: Shot = { a: CUT_D, b: E1, fade: 0, focus: 10, hits: [97.31], cam: camE, atmos: { poeira: 8, seed: 45 }, layers: [...arquivo(), konradArq(camE, 88.95, E1)] };

// sF: o colega entra pela direita e aponta; «25.12» em «Datum», «ROM» em «Rom» e a seta; o sol vermelho enche a lente
const FC: V2 = [0, 1150], FZ = -1.0;
const ZFF: V2 = tela(860, 1880, 8, FC, FZ), ZFH = px(700, 8 - FZ);
const zeugeF = pose([
  [0, { expr: "wissend", vira: true, olhar: [14, -10] }], ...andar(97.6, 0.84, 0.28),
  [99.26, { expr: "aha", bd1: -138, bd2: -12, olhar: [12, -18], cab: -4 }],
  [100.49, { expr: "nachdenklich", bd1: -6, bd2: -4, cab: 6, olhar: [8, -12] }],
]);
const Pfeil: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const q = outC(lin(useNow(), 99.9, 100.25));
  return (
    <svg viewBox="0 0 300 80" width={w} height={h} style={{ overflow: "visible" }}>
      <path d="M6 54 Q150 -6 268 40" fill="none" stroke={RUBI} strokeWidth="14" strokeLinecap="round" strokeDasharray="300" strokeDashoffset={300 * (1 - q)} />
      {q > 0.95 ? <path d="M250 18 L292 44 L246 62 Z" fill={RUBI} stroke={TINTA} strokeWidth="4" /> : null}
    </svg>
  );
};
const camF: Key[] = [
  K(E1, [0, 662], 0.29), K(97.55, [0, 662], 0.29, 0, "l"),
  K(98.05, FC, FZ, 0, "o"), K(100.62, [FC[0], FC[1] + 3], FZ + 0.04, 0, "l"),                // o colega, a seta; as tiras saem de lado
  ...mergulho(100.62, B4, [FC[0], FC[1] + 3], FZ + 0.04, SUN, SUN_D, 2400 * (1 - 8.2 / SUN_D)).slice(1),   // o sol vermelho enche a lente
];
const sF: Shot = { a: E1, b: B4, fade: 0, focus: 10, cam: camF, atmos: { poeira: 8, seed: 46 }, layers: [
  ...arquivo(true), konradArq(camF, E1, 98.32),
  boneco("zeuge", ZFF[0], ZFF[1], 8, ZFH, zeugeF, { sharp: true, caminho: vem(97.6, 0.84, [ZFF[0] + 330, ZFF[1]], ZFF) }),
  T("25.12.", ...tela(800, 520, 9.9, FC, FZ), 9.9, 62, 99.26, { ...PLACA, background: RUBI, color: FACE }, 0, 100.5),
  T("ROM", ...tela(290, 520, 10.3, FC, FZ), 10.3, 66, 99.83, PLACA, 0, 100.5),
  H((w, h) => <Pfeil w={w} h={h} />, ...tela(545, 500, 10.2, FC, FZ), 10.2, px(330, 10.2 - FZ), px(90, 10.2 - FZ), { from: 99.88, to: 100.5 }),
] };

export const CAP4: Shot[] = [sA, sB, sC, sD, sE, sF];
