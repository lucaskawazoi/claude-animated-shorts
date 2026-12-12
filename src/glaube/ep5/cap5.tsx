// Küster Konrad ep. 5, capítulo 5 (quadros 3332 → 4209, 111,07 → 140,3 s): o cético, a locomotiva, Wichern; a 3ª pista: Roma e Gregor.
// S1 studio    111,07 → 118,75  abre em FACE chapado (a folha cai); SKEPTIKER «NICHT URALT?»; o Konrad concorda em «ehrlich»; uma locomotiva
//                               de papel de 1835 cruza o palco na frente da coroa; «Deutschland» (impacto 117,66): placas 1835 e 1839.
// S2 studio    118,75 → 121,93  «HEIDNISCH?» riscada e tomba; no letreiro de lâmpadas o retrato «WICHERN · EV. THEOLOGE»; o letreiro vira a
//                               sacristia e a câmera mergulha nele.
// S3 sakristei 121,93 → 125,57  o Konrad aponta o cartão «ROM?» no quadro de cortiça; «4 SONNTAGE?» e o fio; mergulho no «ROM?».
// S4 lateran   125,57 → 140,3   «ROM · UM 600»; no códice do atril, o calendário de 6 semanas; GREGOR DER GROSSE (sobe por trás do atril) bate o
//                               ÚNICO carimbo do episódio «4 SONNTAGE» (impacto 132,85) e duas colunas caem; «MAILAND: 6»; a «alte Deutung»
//                               (quatro marcos «1000», de ADAM até a coroa); a fita vermelha do códice sobe e enche a lente: RUBI em 4209.
// Peças novas (só aqui): Lok (locomotiva de 1835), Heid (placa riscada), Retrato (Wichern no letreiro), PortalMQ, Quadro (cortiça),
// PortalROM, Kalender (calendário do Advento), Stempel (carimbo de mão), Fita e FitaTela (a fita do códice).
import React from "react";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { camAt } from "../../ponzi/motor";
import { AMBAR, BGP, CARTAO, Cena, DS, F, FACE, FOLHA, H, K, PLACA, PX, RUBI, T, TINTA, Wp, backOut, clamp, lin, mergulho, nitido, outC, useNow } from "../kit";
import type { V2 } from "../kit";
import { Boneco, andar, boneco, pose, pulo, rosto, vem } from "../boneco";
import type { Rig } from "../boneco";
import { Kranz, Q } from "./comum";

const A = Q[4] / 30, B = Q[5] / 30;                 // 111,067 e 140,3
const CUT1 = 3658 / 30, CUT2 = 3767 / 30;            // fim do mergulho no letreiro (→ sakristei) e no cartão «ROM?» (→ lateran)
const T12 = 118.75;                                  // estúdio: plano 1 → plano 2 (depois do impacto; o mergulho fica no plano 2)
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
const Pop: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const t = useNow(), q = backOut((t - from) / 0.22, 2), sai = lin(t, to - 0.15, to);
  return <div style={{ transform: `scale(${(0.5 + 0.5 * q) * (1 - 0.15 * sai)})`, opacity: t < from ? 0 : 1 - sai }}>{children}</div>;
};
const cartao = (cam: Key[], txt: string, from: number, to: number, sy: number, size = 84, estilo: React.CSSProperties = CARTAO): Layer =>
  naTela(cam, 5.5, 1000, 200, <div style={{ width: 1000, height: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <Pop from={from} to={to}><div style={{ ...estilo, fontSize: size, whiteSpace: "nowrap", lineHeight: 1.1 }}>{txt}</div></Pop></div>, () => ({ sx: 540, sy }), { from, to: to + 0.05 });

// =====================================================================================================================
// studio
// =====================================================================================================================
const DT = DS.studio ?? [40, 40, 25.58, 11.84, 6];
const PD = DT[2] + 0.9, PHh = px(700, PD);                        // SKEPTIKER atrás do púlpito vermelho (como no ep. 4)
const [SX, SY] = Wp(756, 680, PD), fS = rosto(SX, SY, PHh);
const KD = DT[3] - 0.02, KHW = pin(420, KD);                      // Konrad no chão espelhado da frente (p3)
const [KX, KY] = Wp(300, 1180, KD), fK = rosto(KX, KY, KHW);
const DKR = DT[2] - 0.03, KRW = pin(230, DKR), KRH = KRW * 0.683;  // a coroa no palco, entre os púlpitos (anel assenta em y 870)
const KR = Wp(512, 801, DKR);
const DLO = 20.0;                                                // a locomotiva corre num trilho de papel na frente dos púlpitos, à altura do peito do cético

// enquadramentos (alvo, z)
const Z1 = 8.5, C1s = ponto(fS, PD, Z1, [760, 490]);              // o cético de perto
const Z2 = 2.5, C2s = ponto(fS, PD, Z2, [826, 500]);              // o cético e a coroa
const Z3 = 6.0, C3s = ponto(fK, KD, Z3, [540, 700]);              // o Konrad de frente e perto
const Z4 = 2.5, C4s = ponto(fS, PD, Z4, [737, 410]);             // o palco: cético no alto, trilho no peito dele, coroa embaixo
const Z5 = 5.5, C5s = ponto(fS, PD, Z5, [700, 560]);              // o cético e «HEIDNISCH?»
const DMQ = 39.8, MQ = Wp(512, 268, DMQ);                          // o letreiro de lâmpadas (interior x 340–685, y 180–355 da pintura)
const Z6 = 0.5, C6s = ponto(MQ, DMQ, Z6, [495, 420]);

// ---------- a folha FACE que cai (chapada no quadro 3332, igual ao fim do cap. 4) ----------
const folha = (cam: Key[]): Layer => naTela(cam, Z1 + 0.9, 1500, 2400, <div style={{ width: 1500, height: 2400, background: FACE, boxShadow: "0 0 70px rgba(0,0,0,.55)" }} />,
  (t) => { const q = clamp((t - 111.22) / 0.75); return { sx: 540 + 120 * q * Math.sin(q * 5) + 150 * q, sy: 960 + 2900 * q * q, rot: 16 * q }; }, { to: 112.05 });

// ---------- a locomotiva de 1835 (2-2-2, chaminé alta, uma roda grande, plataforma aberta), papel preto ----------
// 660 px de largura na tomada do palco (61 % do quadro), rodas em y 976 (acima da faixa da legenda; o topo fica sob o queixo do cético), a frente (chaminé) à esquerda:
// entra pela direita em «Eisenbahn», para no meio, e depois do impacto sai pela esquerda (cruza o palco inteiro)
const LW = px(660, DLO - Z4), LH = px(429, DLO - Z4);
const LYB = mundo(C4s, DLO, Z4, [0, 976])[1], LY = LYB - LH * (255 / 260 - 0.5);
const LX1 = mundo(C4s, DLO, Z4, [560, 0])[0], LX0 = mundo(C4s, DLO, Z4, [1500, 0])[0], LX2 = mundo(C4s, DLO, Z4, [-440, 0])[0];
const locoX = (t: number) => t < 118.45 ? LX0 + (LX1 - LX0) * backOut(lin(t, 116.98, 117.55), 1.1) : LX1 + (LX2 - LX1) * Math.pow(lin(t, 118.45, 118.74), 2);
const Lok: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), giro = ((LX0 - locoX(t)) / (LW * 0.16)) * 57.3, anda = (t > 116.98 && t < 117.6) || t > 118.45;
  const roda = (cx: number, r: number, k: number) => (
    <g key={k} transform={`rotate(${giro * (62 / r)} ${cx} ${255 - r})`}>
      <circle cx={cx} cy={255 - r} r={r} fill={TINTA} />
      <circle cx={cx} cy={255 - r} r={r - 7} fill="none" stroke={FACE} strokeWidth={3} />
      {Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5;
        return <line key={i} x1={cx} y1={255 - r} x2={cx + (r - 8) * Math.cos(a)} y2={255 - r + (r - 8) * Math.sin(a)} stroke={FACE} strokeWidth={2.5} />; })}
      <circle cx={cx} cy={255 - r} r={r * 0.2} fill={RUBI} stroke={TINTA} strokeWidth={3} />
    </g>
  );
  const fum = Array.from({ length: 5 }, (_, i) => {
    const t0 = 116.98 + i * 0.13, a = t - t0;
    if (a < 0 || a > 0.9) return null;
    const k = a / 0.9;
    return <circle key={i} cx={350 + 25 * k} cy={6 - 55 * k} r={10 + 18 * k} fill={FACE} stroke={TINTA} strokeWidth={3} opacity={1 - k} />;
  });
  return (
    <svg viewBox="0 0 400 260" width={w} height={h} style={{ overflow: "visible" }}><g transform="translate(400 0) scale(-1 1)">
      <rect x="60" y="168" width="330" height="14" fill={TINTA} />
      <rect x="150" y="96" width="210" height="68" rx="30" fill={TINTA} />
      {[190, 250, 310].map((x) => <line key={x} x1={x} y1="100" x2={x} y2="160" stroke={FACE} strokeWidth={3} />)}
      <rect x="230" y="78" width="26" height="22" rx="8" fill={TINTA} />
      <path d="M338 100 L338 34 L326 10 L372 10 L360 34 L360 100 Z" fill={TINTA} />
      <line x1="331" y1="18" x2="367" y2="18" stroke={FACE} strokeWidth={3} />
      <rect x="352" y="90" width="26" height="76" rx="6" fill={TINTA} />
      <rect x="380" y="150" width="16" height="10" fill={TINTA} /><rect x="380" y="172" width="16" height="10" fill={TINTA} />
      <rect x="66" y="112" width="84" height="56" fill="none" stroke={TINTA} strokeWidth={7} />
      <line x1="66" y1="132" x2="150" y2="132" stroke={TINTA} strokeWidth={4} />
      <rect x="98" y="150" width="20" height="18" fill={RUBI} stroke={TINTA} strokeWidth={3} />
      {roda(110, 38, 0)}{roda(330, 38, 1)}{roda(222, 62, 2)}
      <line x1={110 + 20 * Math.cos(giro / 57.3)} y1={217 + 20 * Math.sin(giro / 57.3)} x2={222 + 34 * Math.cos(giro / 57.3)} y2={193 + 34 * Math.sin(giro / 57.3)} stroke={FACE} strokeWidth={6} strokeLinecap="round" />
      {anda ? fum : null}
    </g></svg>
  );
};
const loco = H((w, h) => <Lok w={w} h={h} />, LX1, LY, DLO, LW, LH, { from: 116.9, to: 118.76, mv: (t) => ({ dx: ((locoX(t) - LX1) * F) / DLO }) });
const Trilho: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: h * 0.4, background: TINTA }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.4, bottom: 0, background: `repeating-linear-gradient(90deg, ${TINTA} 0 ${h * 0.7}px, rgba(0,0,0,0) ${h * 0.7}px ${h * 2.6}px)` }} />
  </div>
);
const trilho = H((w, h) => <Trilho w={w} h={h} />, C4s[0], LYB + px(9, DLO - Z4), DLO + 0.02, px(3400, DLO - Z4), px(20, DLO - Z4), { from: 116.88 });
const coroaPalco = (ex: Partial<Layer>) => H((w, h) => <Kranz w={w} h={h} luz={() => 1} id="k5s" />, KR[0], KR[1], DKR, KRW, KRH, ex);
const KRS: V2 = [540 + ((KR[0] - C4s[0]) * F) / (DKR - Z4), 960 + ((KR[1] - C4s[1]) * F) / (DKR - Z4)];
const P1839 = mundo(C4s, DKR - 0.2, Z4, [KRS[0], KRS[1] + (KRH * F) / (DKR - Z4) / 2 + 62]);
const P1835 = [LX1 + px(-91, DLO - Z4), LY - px(10, DLO - Z4)];
const PNU = mundo(C2s, PD - 0.3, Z2, [370, 400]);

const konS = pose([
  [A, { expr: "nachdenklich", olhar: [14, -8], cab: 3, boca: "fala" }],
  [114.83, { expr: "wissend", olhar: [0, 0], cab: 0 }],
  [115.0, { cab: 6 }, 0.12], [115.14, { cab: -4 }, 0.12], [115.28, { cab: 3 }, 0.12], [115.42, { cab: 0 }],   // «ehrlich»: concorda
  [115.95, { expr: "aha", bd1: -100, bd2: -35 }],                                                          // «Er ist jünger»
  [116.49, { expr: "wissend" }],
]);
const skS1 = pose([
  [A, { expr: "skeptisch", olhar: [-12, 0], cab: -3, bd1: -40, bd2: -100, be1: 40, be2: 100 }],
  [111.71, { expr: "wissend", bd1: -130, bd2: -25, be1: 6, be2: 4, cab: 4 }], ...pulo(111.71, 22),         // «Skeptiker»: dedo em riste
  [112.84, { expr: "skeptisch", olhar: [-16, 10], bd1: -6, bd2: -4 }],
  [113.16, { be1: 55, be2: 10, olhar: [-18, 14] }],                                                         // «Kranz»: aponta a coroa
  [113.71, { expr: "wuetend", bd1: -135, bd2: -20, olhar: [-6, -4] }], ...pulo(113.71, 24),                 // «uralt»
  [114.6, { expr: "skeptisch", bd1: -40, bd2: -100, be1: 40, be2: 100, olhar: [-12, 4] }],
  [116.98, { expr: "ueberrascht", olhar: [-16, 14], cab: -4 }],                                             // «Eisenbahn»
  [117.66, { expr: "schock", olhar: [-14, 12] }], ...pulo(117.66, 20),                                      // «Deutschland»
]);
const cam1: Key[] = [
  K(A, C1s, Z1), K(112.55, [C1s[0] + 10, C1s[1] - 6], Z1 + 0.12, 0, "l"),
  K(112.9, C2s, Z2, 0, "o"), K(114.55, [C2s[0] - 10, C2s[1]], Z2 + 0.12, 0, "l"),
  K(114.85, C3s, Z3, 0, "o"), K(115.9, [C3s[0], C3s[1] + 6], Z3 + 0.06, 0, "l"),
  K(116.2, C4s, Z4, 0, "o"), K(T12, [C4s[0] + 12, C4s[1]], Z4 + 0.12, 0, "l"),
];
const s1: Shot = { a: A, b: T12, fade: 0, hits: [117.66], atmos: { poeira: 16, seed: 51 },
  focus: (t) => (t < 114.7 ? PD : t < 116.1 ? KD : DKR), cam: cam1,
  layers: [...BGP("studio"),
    coroaPalco({ to: 114.56 }), coroaPalco({ from: 116.1 }), trilho, loco,      // a coroa sai do quadro nos dois chicotes (senão as chamas cruzam a legenda)
    boneco("skeptiker", SX, SY, PD, PHh, skS1, { sharp: true }),
    boneco("konrad", KX, KY, KD, KHW, konS, { sharp: true, from: 114.8, to: 115.95, caminho: (t) => ({ o: lin(t, 114.8, 114.86) * (1 - lin(t, 115.88, 115.94)) }) }),
    T("NICHT URALT?", PNU[0], PNU[1], PD - 0.3, 76, 113.53, PLACA, 0, 114.85),
    { ...T("1835", P1835[0], P1835[1], DLO - 0.05, 72, 117.29, PLACA), mv: (t: number) => ({ dx: ((locoX(t) - LX1) * F) / (DLO - 0.05) }), to: 118.76 },
    T("1839", P1839[0], P1839[1], DKR - 0.2, 72, 117.47, PLACA),
    folha(cam1)] };

// ---------- S2: «HEIDNISCH?» riscada, Wichern no letreiro, mergulho ----------
const Heid: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), q = backOut(lin(t, 118.85, 119.07), 2), s = outC(lin(t, 119.37, 119.52)), tip = lin(t, 119.95, 120.17);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", perspective: 900 }}>
      <div style={{ ...PLACA, fontSize: 62, position: "relative", whiteSpace: "nowrap", transformOrigin: "50% 100%", opacity: t < 118.85 ? 0 : 1,
        transform: `scale(${0.5 + 0.5 * q}) rotateX(${tip * tip * 92}deg) rotate(${-3 + 9 * s}deg)` }}>
        HEIDNISCH?
        <div style={{ position: "absolute", left: "3%", top: "44%", width: `${94 * s}%`, height: 13, background: RUBI, borderRadius: 6, transform: "rotate(-7deg)", transformOrigin: "0 50%" }} />
      </div>
    </div>
  );
};
const PHE = mundo(C5s, PD - 0.3, Z5, [290, 470]);
const wichR = pose([[110, { expr: "wissend", olhar: [0, 6] }], [120.71, { expr: "aha", cab: 4 }], [120.95, { expr: "wissend", cab: 0 }]]);
// retrato de papel no interior do letreiro: o boneco Wichern do peito para cima, «WICHERN · EV. THEOLOGE»
const Retrato: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), q = backOut(lin(t, 120.12, 120.34), 1.8);
  return (
    <div style={{ width: w, height: h, background: FOLHA, border: `${h * 0.03}px solid ${TINTA}`, boxSizing: "border-box", position: "relative", overflow: "hidden",
      transform: `scaleX(${Math.max(0.02, q)})`, opacity: t < 120.12 ? 0 : 1 }}>
      <div style={{ position: "absolute", left: 0.76 * w - 0.625 * h, top: -0.0417 * h, width: 1.25 * h, height: 1.583 * h }}>
        <Boneco figur="wichern" rig={wichR} schild={false} sombra={false} />
      </div>
      <div style={{ position: "absolute", left: 0.03 * w, width: 0.5 * w, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",
        fontFamily: "Anton", lineHeight: 1.05 }}>
        <div style={{ fontSize: 0.25 * h, color: TINTA }}>WICHERN</div>
        <div style={{ fontSize: 0.155 * h, color: RUBI, marginTop: 0.03 * h, whiteSpace: "nowrap" }}>EV. THEOLOGE</div>
      </div>
    </div>
  );
};
// o letreiro vira a sacristia: um cartão 2:3 (cobre o interior do letreiro) que cresce até a imagem inteira enquanto a câmera mergulha
const HPM = 809;
const PortalMQ: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), fl = backOut(lin(t, 121.08, 121.24), 1.6), g = Math.pow(lin(t, 121.25, CUT1), 1.3);
  return (
    <div style={{ width: w, height: h, transform: `scaleX(${Math.max(0.02, fl)})`, clipPath: `inset(${33 * (1 - g)}% 0 ${33.2 * (1 - g)}% 0)` }}>
      <Cena bg="sakristei" w={w} h={h} />
    </div>
  );
};
const skS2 = pose([
  [T12, { expr: "schock", olhar: [-14, 12], bd1: -40, bd2: -100, be1: 40, be2: 100 }],
  [118.59, { expr: "skeptisch", olhar: [-18, -6], cab: -4 }],                                              // «Erfunden»
  [118.89, { be1: 120, be2: 20 }],                                                                          // mostra a placa
  [119.37, { expr: "verwirrt", be1: 6, be2: 4, cab: 6 }], ...pulo(119.37, 16),                              // «Heide»: riscada
  [120.19, { expr: "ueberrascht", olhar: [-12, -18], cab: -6 }],                                            // «evangelischer»: olha o letreiro
  [120.71, { expr: "nachdenklich", olhar: [-10, -16] }],
]);
const MQ0: V2 = [C6s[0], C6s[1] - 10];
const cam2: Key[] = [
  K(T12, [C4s[0] + 12, C4s[1]], Z4 + 0.12), K(119.05, C5s, Z5, 0, "o"), K(119.9, [C5s[0] - 8, C5s[1]], Z5 + 0.15, 0, "l"),
  K(120.2, C6s, Z6, 0, "o"), K(121.25, MQ0, Z6 + 0.25, 0, "l"),
  ...mergulho(121.25, CUT1, MQ0, Z6 + 0.25, MQ, DMQ, HPM).slice(1),
];
const s2: Shot = { a: T12, b: CUT1, fade: 0.05, atmos: { poeira: 14, seed: 52 }, cam: cam2,
  focus: (t) => (t < 120.0 ? PD : DMQ),
  layers: [...BGP("studio"),
    coroaPalco({}),
    boneco("skeptiker", SX, SY, PD, PHh, skS2, { sharp: true }),
    H((w, h) => <Heid w={w} h={h} />, PHE[0], PHE[1], PD - 0.3, px(640, PD - 0.3), px(170, PD - 0.3), { from: 118.85, to: 120.2 }),
    H((w, h) => <Retrato w={w} h={h} />, MQ[0], MQ[1], DMQ + 0.05, pin(414, DMQ + 0.05), pin(210, DMQ + 0.05), { from: 120.1, to: 121.26 }),
    H((w, h) => <PortalMQ w={w} h={h} />, MQ[0], MQ[1], DMQ, px((HPM * 2) / 3, DMQ), px(HPM, DMQ), { from: 121.07 })] };

// =====================================================================================================================
// sakristei
// =====================================================================================================================
const DSK = DS.sakristei ?? [40, 38.72, 27.85, 17.49, 6];
const DB = DSK[1] - 0.12;                                        // cartões no quadro de cortiça (parede p1)
const KD3 = DSK[3] - 0.02, KH3 = pin(470, KD3), [KX3, KY3] = Wp(300, 1200, KD3);
const Z7 = 0.8, C7s = ponto(Wp(497, 407, DB), DB, Z7, [560, 520]);
const Z8 = 12, C8s = ponto(Wp(500, 450, DB), DB, Z8, [540, 560]);
const CARDS = { ham: { x: 400, y: 290, w: 176, h: 78 }, q4: { x: 505, y: 415, w: 212, h: 88 }, rom: { x: 590, y: 540, w: 150, h: 92 } };
const Quadro: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow();
  const fio = (a: { x: number; y: number }, b: { x: number; y: number }, t0: number) => {
    const p = outC(lin(t, t0, t0 + 0.3));
    return p > 0 ? <g>
      <line x1={a.x} y1={a.y - 30} x2={a.x + (b.x - a.x) * p} y2={a.y - 30 + (b.y - a.y) * p} stroke={AMBAR} strokeWidth={7} strokeLinecap="round" opacity={0.5 * (1 - lin(t, t0 + 0.3, t0 + 0.8))} />
      <line x1={a.x} y1={a.y - 30} x2={a.x + (b.x - a.x) * p} y2={a.y - 30 + (b.y - a.y) * p} stroke={RUBI} strokeWidth={3.5} strokeLinecap="round" />
    </g> : null;
  };
  const card = (c: { x: number; y: number; w: number; h: number }, t0: number, pulso: number, children: React.ReactNode) => {
    if (t < t0) return null;
    const k = 0.6 + 0.4 * backOut((t - t0) / 0.22, 2), pu = 1 + 0.1 * Math.exp(-Math.max(0, t - pulso) / 0.08) * (t >= pulso ? 1 : 0);
    return <g transform={`translate(${c.x} ${c.y}) scale(${k * pu}) rotate(${(c.x % 7) - 3})`}>
      <rect x={-c.w / 2 + 5} y={-c.h / 2 + 6} width={c.w} height={c.h} fill="rgba(0,0,0,.35)" />
      <rect x={-c.w / 2} y={-c.h / 2} width={c.w} height={c.h} fill={FOLHA} stroke={TINTA} strokeWidth={4} />
      {children}
      <circle cx={0} cy={-c.h / 2 + 6} r={7} fill={RUBI} stroke={TINTA} strokeWidth={2.5} />
    </g>;
  };
  const brilho = (c: { x: number; y: number; w: number; h: number }, t0: number) => {
    const o = (1 - lin(t, t0 + 0.1, t0 + 0.7)) * (t >= t0 ? 1 : 0);
    return o > 0 ? <rect x={c.x - c.w / 2 - 10} y={c.y - c.h / 2 - 10} width={c.w + 20} height={c.h + 20} fill="none" stroke={AMBAR} strokeWidth={8} opacity={o} /> : null;
  };
  return (
    <svg viewBox="0 0 1024 1536" width={w} height={h} style={{ display: "block", overflow: "visible" }}>
      {fio(CARDS.ham, CARDS.q4, 123.8)}{fio(CARDS.q4, CARDS.rom, 124.15)}
      {brilho(CARDS.rom, 122.69)}
      {card(CARDS.ham, 122.0, 0, <>
        <text x={-20} y={12} textAnchor="middle" fontFamily="Anton" fontSize={34} fill={TINTA}>HAMBURG</text>
        <path d="M54 -6 l9 13 l18 -28" fill="none" stroke={RUBI} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></>)}
      {card(CARDS.rom, 122.12, 122.69, <text x={0} y={20} textAnchor="middle" fontFamily="Anton" fontSize={56} fill={TINTA}>ROM?</text>)}
      {card(CARDS.q4, 123.75, 123.75, <text x={0} y={14} textAnchor="middle" fontFamily="Anton" fontSize={40} fill={RUBI}>4 SONNTAGE?</text>)}
    </svg>
  );
};
const ROMW = Wp(CARDS.rom.x, CARDS.rom.y, DB - 0.02), HPR = 600;
const PortalROM: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), u = lin(t, 124.72, CUT2), r = 26 * outC(lin(t, 124.45, 124.7)) + 0.8 * h * Math.pow(u, 2.2);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {r > 1 ? <div style={{ position: "absolute", inset: 0, clipPath: `circle(${r}px at 50% 50%)` }}><Cena bg="lateran" w={w} h={h} /></div> : null}
      {r > 1 && r < 0.55 * h ? <div style={{ position: "absolute", left: w / 2 - r - 4, top: h / 2 - r - 4, width: 2 * r + 8, height: 2 * r + 8, borderRadius: "50%", boxSizing: "border-box",
        border: `7px solid ${AMBAR}`, opacity: 1 - lin(r, 0.25 * h, 0.55 * h) }} /> : null}
    </div>
  );
};
const konSK = pose([
  [CUT1, { expr: "wissend", olhar: [14, -16], cab: 4, boca: "fala" }],
  [122.29, { expr: "nachdenklich" }],                                                                       // «Spur»
  [122.69, { expr: "aha", bd1: -120, bd2: -30 }], ...pulo(122.69, 18),                                      // «noch»: aponta o «ROM?»
  [123.28, { expr: "verwirrt", bd1: -6, bd2: -4, cab: 7 }],                                                 // «Warum»
]);
const C8e: V2 = [C8s[0] + 8, C8s[1] + 6];
const cam3: Key[] = [
  K(CUT1, [0, 0], 0), K(122.35, C7s, Z7, 0, "o"), K(123.25, [C7s[0] + 6, C7s[1] - 4], Z7 + 0.2, 0, "l"),
  K(123.6, C8s, Z8, 0, "o"), K(124.72, C8e, Z8 + 0.4, 0, "l"),
  ...mergulho(124.72, CUT2, C8e, Z8 + 0.4, ROMW, DB - 0.02, HPR).slice(1),
];
const s3: Shot = { a: CUT1, b: CUT2, fade: 0, atmos: { poeira: 10, seed: 53, raios: { x: 0.8, ang: 18, forca: 0.28 } }, focus: DB, cam: cam3,
  layers: [...nitido(BGP("sakristei")),
    H((w, h) => <Quadro w={w} h={h} />, 0, 0, DB, pin(1024, DB), pin(1536, DB)),
    H((w, h) => <PortalROM w={w} h={h} />, ROMW[0], ROMW[1], DB - 0.02, px((HPR * 2) / 3, DB - 0.02), px(HPR, DB - 0.02), { from: 124.4 }),
    boneco("konrad", KX3, KY3, KD3, KH3, konSK, { sharp: true, from: 122.05, to: 123.7, caminho: vem(122.05, 0.32, [KX3, KY3 + 700], [KX3, KY3]) })] };

// =====================================================================================================================
// lateran
// =====================================================================================================================
const DL = DS.lateran ?? [40, 35.59, 23.46, 11.87, 6];
const D4 = DL[4];                                                // atril, códice e fita (p4)
const DC = D4 - 0.02;                                            // o calendário deitado no códice
const DKL = D4 - 0.02, KHL = pin(640, DKL), [KXL, KYL] = Wp(430, 1530, DKL);   // Konrad em primeiro plano, do peito para cima
const DG = 7.0, GU = 0.5, GHW = GU * 627;                       // Gregor atrás do atril (entre o atril p4 e o chão p3), pés escondidos
// o calendário: centro KAL (mundo, d DC), KW × KH de mundo; em toda tomada da mesa ele fica com o centro em y 1318 (faixa 1150–1500)
const BOOK0: V2 = [314.25 + ((580 - 540) * (D4 - 3)) / F, -42 + ((1318 - 960) * (D4 - 3)) / F];
const KAL: V2 = [BOOK0[0], BOOK0[1]], KW = 262, KH = 98;
// câmera da mesa: z e x (x ≤ 480 − 540·(6 − z)/10, senão a ponta da fatia do atril entra no quadro e aparece o pedaço solto do p3)
const CL = (z: number, cx: number): V2 => [cx, KAL[1] - ((1318 - 960) * (DC - z)) / F];
const GX = KAL[0] + 20, GY = -218 + 509 * GU;                    // pés de Gregor (o rosto em y ≈ 520 na tomada C1)
const F10: V2 = [40, -60];

// ---------- o calendário do Advento (SVG 960 × 359) ----------
const CW = 960, CH = Math.round((CW * KH) / KW);
const AP = [128.0, 128.22, 128.44, 128.66, 128.88, 129.1];      // as seis colunas entram
const STONES = [137.07, 137.45, 137.85, 138.32];                 // os quatro marcos «1000»
const IMP = 132.85;
const IMPXY: V2 = [722, 46];                                      // centro do carimbo no calendário (px do SVG)
const Kalender: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), ap = backOut(lin(t, 127.5, 127.74), 1.6), slide = outC(lin(t, 133.3, 133.55)), alt = t >= 136.41;
  const col = (i: number) => {
    const cx0 = 30 + 75 + 150 * i;
    if (t < AP[i]) return null;
    const q = backOut((t - AP[i]) / 0.2, 2);
    let dy = 0, rot = 0, cx = cx0;
    if (i < 2) { const p = lin(t, 132.92 + 0.07 * i, 133.3 + 0.07 * i); if (p >= 1) return null; dy = 560 * p * p; rot = (i ? 16 : -20) * p; }
    else cx = cx0 - 150 * slide;
    const n = i < 2 || t < 133.6 ? i + 1 : i - 1, pn = t >= 133.6 && i >= 2 ? backOut((t - 133.6) / 0.18, 2) : 1;
    const j = i - 2, st = i >= 2 && t >= STONES[j] ? backOut((t - STONES[j]) / 0.2, 2.2) : 0;
    return (
      <g key={i} transform={`translate(${cx} ${200 + dy}) rotate(${rot}) scale(${0.4 + 0.6 * q}) translate(0 -200)`}>
        {st < 0.3 ? <text x={0} y={150} textAnchor="middle" fontFamily="Anton" fontSize={68} fill={TINTA} transform={`translate(0 128) scale(${pn}) translate(0 -128)`}>{n}</text> : null}
        {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-11} y={172 + k * 22} width={18} height={18} fill="none" stroke={TINTA} strokeWidth={3} />)}
        <rect x={-9} y={314} width={18} height={36} fill={FACE} stroke={TINTA} strokeWidth={3} />
        <path d="M0 296 C7 304 6 311 0 312 C-6 311 -7 304 0 296 Z" fill={AMBAR} stroke={TINTA} strokeWidth={2} />
        {st > 0 ? <g transform={`translate(0 130) scale(${st}) translate(0 -130)`}>
          <path d="M-66 174 L-66 116 Q-66 84 0 84 Q66 84 66 116 L66 174 Z" fill={FACE} stroke={TINTA} strokeWidth={6} />
          <text x={0} y={155} textAnchor="middle" fontFamily="Anton" fontSize={52} fill={TINTA}>1000</text>
        </g> : null}
      </g>
    );
  };
  const ip = t >= IMP ? 1 + 0.28 * Math.exp(-(t - IMP) / 0.06) : 0;
  const adam = backOut(lin(t, 136.6, 136.8), 2), linha = lin(t, 139.3, 139.7), kr = backOut(lin(t, 138.32, 138.54), 2);
  const hdr = alt ? backOut(lin(t, 136.41, 136.6), 2) : 1;
  return (
    <svg viewBox={`0 0 ${CW} ${CH}`} width={w} height={h} style={{ overflow: "visible", opacity: t < 127.5 ? 0 : 1 }}>
      <g transform={`translate(${CW / 2} ${CH / 2}) scale(${0.4 + 0.6 * ap}) translate(${-CW / 2} ${-CH / 2})`}>
        <rect x={10} y={12} width={CW} height={CH} fill="rgba(0,0,0,.35)" />
        <rect x={0} y={0} width={CW} height={CH} fill={FOLHA} stroke={TINTA} strokeWidth={8} />
        <line x1={20} y1={86} x2={CW - 20} y2={86} stroke={TINTA} strokeWidth={4} />
        <g transform={`translate(30 64) scale(1 ${hdr}) translate(-30 -64)`}>
          <text x={30} y={66} fontFamily="Anton" fontSize={60} fill={alt ? RUBI : TINTA}>{alt ? "ALTE DEUTUNG" : "ADVENT"}</text>
        </g>
        {t >= 129.52 ? <text x={CW - 30} y={64} textAnchor="end" fontFamily="Anton" fontSize={60} fill={TINTA} opacity={t >= IMP ? 0.22 : 1}
          transform={`translate(${CW - 150} 46) scale(${backOut((t - 129.52) / 0.2, 2)}) translate(${150 - CW} -46)`}>6 WOCHEN</text> : null}
        {alt && linha > 0 ? <line x1={190} y1={130} x2={190 + 600 * linha} y2={130} stroke={TINTA} strokeWidth={5} strokeDasharray="14 10" /> : null}
        {[0, 1, 2, 3, 4, 5].map(col)}
        {t >= 138.32 ? <g transform={`translate(855 200) scale(${kr}) translate(-855 -200)`}><g transform="translate(785 120)"><Kranz w={140} h={110} luz={() => 1} id="k5c" /></g></g> : null}
        {t >= 136.6 ? <g transform={`translate(105 140) scale(${adam}) translate(-105 -140)`}>
          <rect x={30} y={98} width={150} height={72} fill={FACE} stroke={TINTA} strokeWidth={5} />
          <text x={105} y={153} textAnchor="middle" fontFamily="Anton" fontSize={52} fill={TINTA}>ADAM</text></g> : null}
        {ip > 0 ? <g transform={`translate(${IMPXY[0]} ${IMPXY[1]}) rotate(-6) scale(${ip})`} opacity={0.95}>
          <rect x={-200} y={-42} width={400} height={84} rx={8} fill="none" stroke={RUBI} strokeWidth={9} />
          <text x={0} y={22} textAnchor="middle" fontFamily="Anton" fontSize={60} fill={RUBI} letterSpacing={2}>4 SONNTAGE</text>
        </g> : null}
      </g>
    </svg>
  );
};
const kalender = H((w, h) => <Kalender w={w} h={h} />, KAL[0], KAL[1], DC, KW, KH, { from: 127.45 });

// ---------- Gregor e o carimbo de mão ----------
const gregP = pose([
  [127.7, { expr: "nachdenklich", olhar: [-8, 16], cab: -3 }], [127.72, { dy: 0 }],
  [129.52, { expr: "skeptisch", olhar: [-6, 18] }],                                                         // «sechs Wochen»
  [130.55, { expr: "wissend", olhar: [0, 0], cab: 0 }],                                                     // «Papst»
  [130.99, { expr: "ehrfuerchtig" }],                                                                       // «der Große»
  [131.37, { expr: "wissend", bd1: -120, bd2: -55, olhar: [10, -6], cab: 3 }],                              // «legt»: ergue o carimbo
  [132.13, { olhar: [8, 18], cab: 4 }],                                                                     // «Sonntage»
  [132.63, { bd1: -35, bd2: -10 }, 0.2],                                                                    // desce
  [IMP, { expr: "aha" }], ...pulo(IMP, 10),
  [133.3, { expr: "wissend", bd1: -6, bd2: -4, olhar: [0, 6], cab: 0 }],
  [133.79, { expr: "nachdenklich", olhar: [-16, -10], cab: -5 }],                                           // «Mailand»: olha o cartão
  [134.97, { expr: "wissend", cab: 0, olhar: [-6, 4] }],
  [135.89, { expr: "ehrfuerchtig", olhar: [-4, 18], cab: 3 }],                                              // «Deutung»
  [139.13, { expr: "aha", olhar: [-10, 16] }],                                                              // «Adam»
  [139.5, { expr: "ueberrascht", olhar: [-6, 12] }],
]);
// mão direita (tela: lado direito) de um boneco em (xw, yF) com u = hw/627, no rig r
const maoD = (r: Rig, xw: number, yF: number, u: number): V2 => {
  const a1 = ((r.bd1 ?? -6) * Math.PI) / 180, a2 = (((r.bd1 ?? -6) + (r.bd2 ?? -4)) * Math.PI) / 180;
  const ex = 50 - 105 * Math.sin(a1), ey = -330 + 105 * Math.cos(a1), hx = ex - 101 * Math.sin(a2), hy = ey + 101 * Math.cos(a2);
  return [xw + hx * u, yF + (hy - 19 - (r.dy ?? 0)) * u];
};
const Stempel: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg viewBox="0 0 100 140" width={w} height={h} style={{ overflow: "visible" }}>
    <circle cx="50" cy="16" r="15" fill={TINTA} />
    <rect x="40" y="24" width="20" height="58" rx="6" fill={TINTA} />
    <rect x="12" y="80" width="76" height="40" rx="6" fill={AMBAR} stroke={TINTA} strokeWidth="6" />
    <rect x="8" y="118" width="84" height="14" rx="3" fill={RUBI} stroke={TINTA} strokeWidth="5" />
  </svg>
);

// ---------- a fita vermelha do códice (sobrepõe a pintada; vira para cima e enche a lente) ----------
const DF = D4 - 0.03, RA = Wp(829, 916, DF), FW = pin(72, DF), FL = pin(340, DF);
const flip = (t: number) => Math.cos(Math.PI * outC(lin(t, 139.45, 139.82)));     // 1 pendurada … −1 para cima
const FitaDes: React.FC<{ w: number; l: number }> = ({ w, l }) => (
  <svg viewBox={`0 0 ${w} ${l}`} width={w} height={l} style={{ display: "block", overflow: "visible" }}>
    <path d={`M0 0 L${w} 0 L${w} ${l * 0.9} L${w / 2} ${l * 0.8} L0 ${l * 0.9} Z`} fill={RUBI} stroke={TINTA} strokeWidth={Math.max(2, w * 0.06)} />
    {[0.16, 0.38, 0.6].map((f) => <path key={f} d={`M${w / 2} ${l * f - w * 0.22} v${w * 0.44} M${w * 0.32} ${l * f - w * 0.05} h${w * 0.36}`} stroke={AMBAR} strokeWidth={w * 0.09} />)}
  </svg>
);
const Fita: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), k = flip(t);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: h / 2, width: w, height: h / 2, transformOrigin: "50% 0", transform: `scaleY(${k})` }}><FitaDes w={w} l={h / 2} /></div>
    </div>
  );
};

const konL = pose([
  [CUT2, { expr: "ehrfuerchtig", olhar: [10, -18], cab: 4, boca: "fala" }],
  [125.93, { expr: "aha", bd1: -115, bd2: -30, olhar: [6, -16] }],                                          // «Rom»
  [126.67, { expr: "wissend", bd1: -6, bd2: -4 }],
  [127.23, { expr: "ehrfuerchtig", olhar: [14, -14] }],                                                     // «sechshundert»
]);
const camL: Key[] = [
  K(CUT2, [0, 0], 0),
  K(126.05, F10, 0.45, 0, "o"), K(127.5, [F10[0] + 10, F10[1] - 8], 0.55, 0, "l"),
  K(127.78, CL(3.0, 316), 3.0, 0, "o"), K(130.35, CL(3.03, 316), 3.03, 0, "l"),                            // C1: o calendário de 6 semanas
  K(130.6, CL(3.1, 322), 3.1, 0, "o"), K(131.95, CL(3.12, 322), 3.12, 0, "l"),                              // C2: «Papst Gregor der Große»
  K(132.3, CL(3.05, 319), 3.05, 0, "o"), K(133.5, CL(3.06, 319), 3.06, 0, "l"),                             // C3: o carimbo
  K(133.8, CL(2.8, 305), 2.8, 0, "o"), K(135.5, CL(2.83, 306), 2.83, 0, "l"),                               // C4: «Mailand»
  K(135.85, CL(3.15, 324), 3.15, 0, "o"), K(137.55, CL(3.18, 324), 3.18, 0, "l"),                           // C5: a alte Deutung
  K(137.8, CL(3.0, 317), 3.0, 0, "o"), K(139.45, CL(3.04, 317), 3.04, 0, "l"),
  K(B, CL(3.3, 322), 3.3, 0, "i"),                                                                          // C6: a fita
];
// o carimbo de mão: na mão até a descida, depois vai ao ponto do calendário onde o carimbo marca (a base pousa no papel em IMP)
const STW = 60, STH = 84, DST = DG - 0.06;
const IMPW: V2 = [KAL[0] + ((IMPXY[0] - CW / 2) / CW) * KW, KAL[1] + ((IMPXY[1] - CH / 2) / CH) * KH];
const IMPS = proj(camL, IMP, IMPW, DC), camI = camAt(camL, IMP);
const STGT = mundo([camI[1], camI[2]], DST, camI[3], [IMPS[0], IMPS[1] - ((STH / 2) * F) / (DST - camI[3]) + 6]);
const stempelAt = (t: number): V2 => {
  const m = maoD(gregP(t), GX, GY, GU), c: V2 = [m[0], m[1] + STH * 0.42], w = Math.pow(lin(t, 132.63, IMP), 2);
  return [c[0] + (STGT[0] - c[0]) * w, c[1] + (STGT[1] - c[1]) * w];
};
const ST0 = stempelAt(131.4);
// a fita que toma a lente: começa exatamente como a fita virada (no mundo) e cresce até cobrir o quadro
const FitaTela: React.FC = () => {
  const t = useNow(), [ax, ay] = proj(camL, t, RA, DF), c = camAt(camL, t), s = F / (DF - c[3]), fw = FW * s, fl = FL * s;
  const g = Math.pow(lin(t, 139.82, 140.2), 1.7);
  const L = ax - fw / 2 - g * 1700, R = ax + fw / 2 + g * 1700, top = ay - fl - g * 1900, bot = ay + g * 900;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d={`M${L} ${bot} L${R} ${bot} L${R} ${top + (R - L) * 0.1} L${(L + R) / 2} ${top + (R - L) * 0.2} L${L} ${top + (R - L) * 0.1} Z`} fill={RUBI} stroke={TINTA} strokeWidth={Math.max(3, fw * 0.06)} />
        {[0.25, 0.55, 0.85].map((f) => { const y = bot + (top - bot) * f, cw = (R - L) * 0.09;
          return <path key={f} d={`M${(L + R) / 2} ${y - cw * 2.4} v${cw * 4.8} M${(L + R) / 2 - cw * 2} ${y - cw * 0.6} h${cw * 4}`} stroke={AMBAR} strokeWidth={cw} opacity={1 - g} />; })}
      </svg>
    </div>
  );
};
const s4: Shot = { a: CUT2, b: 139.8, fade: 0, hits: [IMP], atmos: { poeira: 14, seed: 54, raios: { x: 0.45, ang: -14, forca: 0.32 } }, focus: DC, cam: camL,
  layers: [...nitido(BGP("lateran")),
    boneco("konrad", KXL, KYL, DKL, KHL, konL, { sharp: true, from: 125.6, to: 127.51,
      caminho: (t) => ({ ...vem(125.6, 0.3, [KXL, KYL + 760], [KXL, KYL])(t), o: 1 - lin(t, 127.44, 127.5) }) }),
    cartao(camL, "ROM · UM 600", 125.93, 127.5, 330, 84),
    boneco("gregor", GX, GY, DG, GHW, gregP, { sharp: true, from: 127.76,      // surge inteiro (2 quadros) e assenta subindo um palmo: rosto e crachá sempre acima da faixa da legenda
      caminho: (t) => ({ ...vem(127.76, 0.24, [GX, GY + 40], [GX, GY], 1, 1, outC)(t), o: lin(t, 127.76, 127.82) }) }),
    H((w, h) => <Stempel w={w} h={h} />, ST0[0], ST0[1], DST, STW, STH, { from: 131.3, to: IMP + 0.01,
      mv: (t) => { const p = stempelAt(t); return { dx: ((p[0] - ST0[0]) * F) / DST, dy: ((p[1] - ST0[1]) * F) / DST }; } }),
    kalender,
    naTela(camL, 5.5, 600, 200, <div style={{ width: 600, height: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ ...CARTAO, fontSize: 76, whiteSpace: "nowrap", lineHeight: 1.1 }}>MAILAND: 6</div></div>,
      (t) => ({ sx: -260 + 500 * outC(lin(t, 133.79, 134.05)) - 520 * lin(t, 135.3, 135.5) ** 2, sy: 330 }), { from: 133.79, to: 135.5 }),
    H((w, h) => <div style={{ width: w, height: h, background: "#070503" }} />, Wp(829, 1088, DF + 0.005)[0], Wp(829, 1088, DF + 0.005)[1], DF + 0.005, pin(84, DF), pin(350, DF), { from: 139.45 }),
    H((w, h) => <Fita w={w} h={h} />, RA[0], RA[1], DF, FW, 2 * FL, { from: 139.45, to: 139.83 }),
    naTela(camL, 2.5 + 3.0, 1080, 1920, <FitaTela />, () => ({ sx: 540, sy: 960 }), { from: 139.82 }),
    naTela(camL, 5.5, 1500, 2400, <div style={{ width: 1500, height: 2400, background: RUBI }} />, () => ({ sx: 540, sy: 960 }), { from: 140.19 })] };

// o último trecho sem poeira nem raios (os raios clareavam o RUBI chapado); o mesmo impacto mantém os 3 % de ampliação
const s5: Shot = { ...s4, a: 139.8, b: B, atmos: undefined };

export const CAP5: Shot[] = [s1, s2, s3, s4, s5];
