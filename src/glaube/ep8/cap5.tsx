// Küster Konrad ep. 8, capítulo 5 (quadros 2593 → 3173, 86,43 → 105,80 s): o cético, Justiniano, Orígenes.
// S1 studio 86,43 → 92,90  TINTA chapado; as luzes acendem no SKEPTIKER atrás do púlpito vermelho; «Stück» mostra a página furada;
//                          «Aufgeräumt» varre os papéis do púlpito; «553» se escreve no letreiro de lâmpadas (câmera travada),
//                          «KONZIL» acende; o letreiro vira o salão do trono e a câmera mergulha nele.
// S2 thron  92,90 → 95,83  o salão inteiro; viagem até JUSTINIAN e o mosaico de Ravenna (prova real) pendurado por correntes;
//                          ele aponta o mosaico, ergue o decreto; o selo «KETZER» bate no decreto (IMPACTO 7, 95,23).
// S3 thron  95,83 → 105,80 desliza de lado até a lápide de Orígenes (gravura de Thevet, prova real) coberta de pó, que um sopro limpa
//                          em «Origenes»; recua: o boneco ORIGENES ensina, a alma (ponto âmbar) espera sobre o corpo de papel e entra
//                          nele em «Körper»; sobe até a balança que desce e oscila sem pender («UMSTRITTEN»); o prato vira pergaminho
//                          e enche a lente: FACE chapado no quadro 3174.
// Peças novas (só aqui): Luz (preto → luzes), PaginaFurada, Papeis (varridos), Letreiro (553/KONZIL), PortalMQ, Mosaico, Dekret (+ selo),
// Stele (lápide com a gravura e o pó), Corpo + Seele (o mecanismo), Waage (a balança), Pergaminho, Boden (chão que continua sob a pintura).
import React from "react";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { camAt } from "../../ponzi/motor";
import { Img, staticFile } from "remotion";
import { AMBAR, BGP, Cena, DS, F, FACE, FOLHA, FRAKTUR, H, K, PLACA, RUBI, T, TINTA, Wp, backOut, lin, mergulho, nitido, outC, useNow } from "../kit";
import type { V2 } from "../kit";
import { boneco, pose, pulo, rosto, vem } from "../boneco";
import { Q } from "./comum";

const A = Q[4] / 30, B = Q[5] / 30;                 // 86,433 e 105,80
const CUT1 = 2787 / 30;                              // 92,90: fim do mergulho no letreiro (→ thron)
const T23 = 2875 / 30;                               // 95,83: fim do plano do impacto (a ampliação do impacto não segue na viagem)
const px = (tela: number, d: number) => (tela * d) / F;
const ponto = (w: V2, d: number, z: number, [sx, sy]: V2): V2 => [w[0] - ((sx - 540) * (d - z)) / F, w[1] - ((sy - 960) * (d - z)) / F];
const mundo = (c: V2, d: number, z: number, [sx, sy]: V2): V2 => [c[0] + ((sx - 540) * (d - z)) / F, c[1] + ((sy - 960) * (d - z)) / F];

type Pos = { sx: number; sy: number; k?: number; rot?: number; o?: number };
const naTela = (cam: Key[], d: number, w: number, h: number, node: React.ReactNode, at: (t: number) => Pos, extra: Partial<Layer> = {}): Layer => ({
  html: node, w, h, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => {
    const c = camAt(cam, t), dist = d - c[3], s = F / dist, p = at(t);
    return { dx: (((p.sx - 540) / s + c[1]) * F) / d, dy: (((p.sy - 960) / s + c[2]) * F) / d, s: ((p.k ?? 1) * dist) / d, rot: p.rot, o: p.o };
  },
});
const noMundo = (c: V2, z: number, d: number, s: V2, w: number, h: number, render: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => {
  const m = mundo(c, d, z, s);
  return H(render, m[0], m[1], d, px(w, d - z), px(h, d - z), extra);
};
const centro: React.CSSProperties = { width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" };

// =====================================================================================================================
// S1 · studio
// =====================================================================================================================
const DT = DS.studio ?? [40, 40, 25.58, 11.84, 6];
const PD = DT[2] + 0.9, PHh = px(700, PD), uS = PHh / 627;      // o SKEPTIKER atrás do púlpito vermelho (à direita)
const [SX, SY] = Wp(738, 680, PD), fS = rosto(SX, SY, PHh);
const DMQ = 39.8, MQ = Wp(512, 268, DMQ), HPM = 809;              // o letreiro de lâmpadas (interior x 340–685, y 180–355 da pintura)
const Z1 = 8.5, C1 = ponto(fS, PD, Z1, [560, 470]);              // o cético de perto
const Z2 = 4.0, C2 = ponto(MQ, DMQ, Z2, [360, 330]);             // o letreiro à esquerda, o cético à direita (câmera travada no 553)
const C2b: V2 = [C2[0] + 4, C2[1] - 2];

// preto chapado → as luzes acendem (piscam uma vez)
const Luz: React.FC = () => {
  const t = useNow();
  const o = t < 86.56 ? 1 : t < 86.6 ? 0.3 : t < 86.64 ? 0.85 : 1 - lin(t, 86.64, 86.74);
  return <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, background: TINTA, opacity: o }} />;
};

// a página da Bíblia com o buraco («fehlt das Stück»)
const PaginaFurada: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), q = backOut(lin(t, 87.94, 88.16), 1.8), sai = lin(t, 88.78, 88.95), pu = t >= 88.53 ? 1 + 0.08 * Math.exp(-(t - 88.53) / 0.1) : 1;
  const linhas = Array.from({ length: 9 }, (_, i) => <div key={i} style={{ height: h * 0.028, margin: `${h * 0.032}px 0`, background: "rgba(17,17,17,.55)", width: `${70 + ((i * 37) % 30)}%` }} />);
  return (
    <div style={{ ...centro, opacity: t < 87.94 ? 0 : 1 }}>
      <div style={{ position: "relative", width: w, height: h, boxSizing: "border-box", background: FOLHA, border: `${w * 0.02}px solid ${TINTA}`, padding: `${h * 0.06}px ${w * 0.07}px`,
        boxShadow: `0 ${h * 0.04}px 0 rgba(0,0,0,.45)`, transform: `translateY(${sai * sai * 700}px) scale(${(0.4 + 0.6 * q) * pu}) rotate(${-5 + 12 * sai}deg)` }}>
        <div style={{ fontFamily: FRAKTUR, fontSize: h * 0.13, lineHeight: 1, color: TINTA, textAlign: "center" }}>Die Bibel</div>
        {linhas}
        <svg viewBox="0 0 100 100" style={{ position: "absolute", left: "38%", top: "40%", width: "38%", height: "40%", overflow: "visible" }}>
          <path d="M18 10 L34 2 L46 14 L63 4 L74 20 L92 26 L84 46 L96 62 L78 74 L70 94 L50 84 L30 96 L22 76 L4 66 L14 46 L2 28 Z" fill={TINTA} stroke="#7a6a4a" strokeWidth={2} />
        </svg>
      </div>
    </div>
  );
};

// os papéis no tampo do púlpito, varridos em «Aufgeräumt» (89,47 → 90,1)
const Papeis: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow();
  const folha = (i: number, x: number, y: number, r0: number) => {
    const p = lin(t, 89.47 + i * 0.04, 90.05 + i * 0.05), e = outC(p);
    const dx = e * (520 + i * 140), dy = -Math.sin(p * Math.PI) * (160 + i * 60) + p * p * 900, r = r0 + e * (220 + i * 90);
    return <rect key={i} x={x + dx - 70} y={y + dy - 9} width={140} height={18} fill={FOLHA} stroke={TINTA} strokeWidth={4} transform={`rotate(${r} ${x + dx} ${y + dy})`} />;
  };
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{ overflow: "visible", display: "block" }}>
      {folha(0, w * 0.32, h * 0.62, -4)}{folha(1, w * 0.52, h * 0.58, 6)}{folha(2, w * 0.68, h * 0.64, -9)}
    </svg>
  );
};

// o letreiro: «553» se escreve (90,08 → 90,83), «KONZIL» acende em 91,37
const Letreiro: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), p = lin(t, 90.08, 90.83), k = t >= 91.37 ? backOut(lin(t, 91.37, 91.57), 2) : 0;
  const brilho = `0 0 ${h * 0.06}px rgba(247,201,72,.75)`;
  return (
    <div style={{ ...centro, flexDirection: "column", width: w, height: h, fontFamily: "Anton", lineHeight: 1 }}>
      <div style={{ fontSize: h * 0.26, color: FACE, letterSpacing: h * 0.02, transform: `scale(${0.4 + 0.6 * k})`, opacity: k > 0 ? 1 : 0, textShadow: brilho }}>KONZIL</div>
      <div style={{ fontSize: h * 0.6, color: AMBAR, WebkitTextStroke: `${h * 0.025}px ${TINTA}`, paintOrder: "stroke fill", textShadow: brilho,
        clipPath: `inset(-20% ${(1 - p) * 100}% -20% -5%)` }}>553</div>
    </div>
  );
};
// o letreiro vira o salão do trono (o cartão 2:3 cresce até a imagem inteira enquanto a câmera mergulha)
const PortalMQ: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), fl = backOut(lin(t, 91.98, 92.12), 1.6), g = Math.pow(lin(t, 92.12, CUT1), 1.3);
  return (
    <div style={{ width: w, height: h, transform: `scaleX(${Math.max(0.02, fl)})`, clipPath: `inset(${33 * (1 - g)}% 0 ${33.2 * (1 - g)}% 0)` }}>
      <Cena bg="thron" w={w} h={h} />
    </div>
  );
};

const skP = pose([
  [A, { expr: "skeptisch", olhar: [-10, 4], cab: -3, bd1: -40, bd2: -100, be1: 40, be2: 100 }],
  [86.66, { olhar: [-4, -2] }],                                                                              // «Jetzt»
  [87.01, { expr: "wissend", olhar: [0, -2], cab: 0, bd1: -135, bd2: -20, be1: 6, be2: 4 }],               // «Skeptiker»: dedo em riste
  [87.94, { expr: "skeptisch", boca: "fala", olhar: [-14, -4], be1: 128, be2: 22, bd1: -6, bd2: -4 }],       // «Natürlich»: ergue a página
  [88.53, { expr: "aha", olhar: [-16, -8], cab: -5 }], ...pulo(88.53, 14),                                  // «Stück»
  [88.95, { be1: 6, be2: 4, expr: "wissend", olhar: [-4, 0], cab: 0 }],
  [89.3, { bd1: 32, bd2: -30 }],                                                                             // prepara a varrida
  [89.47, { bd1: -104, bd2: -8, expr: "skeptisch", olhar: [12, 6] }, 0.16],                                  // «Aufgeräumt»: varre
  [90.08, { expr: "wissend", olhar: [-16, -16], cab: -6, be1: 150, be2: -12, bd1: -6, bd2: -4 }],            // «553»: aponta o letreiro
  [91.37, { expr: "skeptisch", olhar: [-10, -10] }], ...pulo(91.37, 12),                                    // «Konzil»
  [91.89, { boca: undefined }],
]);

const cam1: Key[] = [
  K(A, C1, Z1), K(88.95, [C1[0] + 6, C1[1] - 3], Z1 + 0.06, 0, "l"),
  K(89.4, C2, Z2, 0, "o"), K(92.0, C2b, Z2 + 0.05, 0, "l"),
  ...mergulho(92.0, CUT1, C2b, Z2 + 0.05, MQ, DMQ, HPM).slice(1),
];
const PAG = mundo(C1, PD - 0.7, Z1, [250, 600]);
const PAP = Wp(752, 512, DT[2] - 0.05);                           // tampo do púlpito vermelho
const s1: Shot = { a: A, b: CUT1, fade: 0, atmos: { poeira: 12, seed: 85, raios: { x: 0.12, ang: -18, cor: "rgba(150,205,255,.42)", forca: 0.35 } }, cam: cam1,
  focus: (t) => (t < 89.2 ? PD : t < 92.0 ? DMQ : DMQ),
  layers: [...BGP("studio"),
    H((w, h) => <Letreiro w={w} h={h} />, MQ[0], MQ[1], DMQ - 0.1, px(539, DMQ - 0.1), px(273, DMQ - 0.1), { from: 90.0, to: 91.99 }),
    H((w, h) => <PortalMQ w={w} h={h} />, MQ[0], MQ[1], DMQ - 0.05, px((HPM * 2) / 3, DMQ - 0.05), px(HPM, DMQ - 0.05), { from: 91.98 }),
    boneco("skeptiker", SX, SY, PD, PHh, skP, { sharp: true, caminho: vem(91.92, 0.22, [SX, SY], [SX, SY + 700 * uS * 1.4], 1, 1, (p) => p * p) }),
    H((w, h) => <Papeis w={w} h={h} />, PAP[0], PAP[1] - px(30, DT[2]), DT[2] - 0.05, px(260, DT[2] - 0.05), px(120, DT[2] - 0.05), { from: A, to: 90.4 }),
    H((w, h) => <PaginaFurada w={w} h={h} />, PAG[0], PAG[1], PD - 0.7, px(380, PD - 0.7 - Z1), px(300, PD - 0.7 - Z1), { from: 87.92, to: 88.96 }),
    naTela(cam1, Z1 + 0.5, 1080, 1920, <Luz />, () => ({ sx: 540, sy: 960 }), { to: 86.76 })] };

// =====================================================================================================================
// S2 + S3 · thron (o salão do trono bizantino). A fatia da frente (p4, só chão) vai para d = 15 para a câmera poder entrar.
// =====================================================================================================================
const DTH = DS.thron ?? [40, 30.77, 23.53, 15.79, 6];
const DTH2 = [DTH[0], DTH[1], DTH[2], DTH[3], 15.0];
const DF = 14.97;                                                // a gente e as peças no chão (à frente da p4 movida)
const sc = (z: number) => F / (DF - z);                          // mundo → tela na profundidade DF
// pousos (centro de câmera em mundo, z)
const ZJ = 6, CJ = Wp(300, 1104, DF), CJb: V2 = [CJ[0] + 5, CJ[1] - 3];   // JUSTINIAN + mosaico
const ZO = 6, CO = Wp(600, 1104, DF), COb: V2 = [CO[0] - 4, CO[1] - 2];   // a lápide de Orígenes
// gente
const HJ = 860, JF = mundo(CJ, DF, ZJ, [330, 1250]), hwJ = px(HJ, DF - ZJ);
const HO = 760, OF = mundo(CO, DF, ZO, [880, 1250]), hwO = px(HO, DF - ZO);
const ZM = 3.5, CM = ponto(OF, DF, ZM, [600, 1190]), CMb: V2 = [CM[0] + 4, CM[1] - 2];  // recuo: ORIGENES + o corpo e a alma
const KF = mundo(CM, DF, ZM, [880, 1190]), HK = 600;                                   // o corpo de papel (pés), altura na tela do recuo
const DB = 14.9, BAL = Wp(700, 600, DB), ZW = 5, CW = ponto(BAL, DB, ZW, [540, 600]), CWb: V2 = [CW[0], CW[1] - 3];   // a balança
const PANL = mundo(CW, DB, ZW, [250, 905]);                      // o prato esquerdo (o pergaminho sai dele)

// o chão que continua sob a pintura (a câmera perto mostra além da borda de baixo da fatia p4)
const Boden: React.FC<{ w: number; h: number }> = ({ w, h }) => <div style={{ width: w, height: h, background: "linear-gradient(#2c1f0c, #120c05 35%)" }} />;
const BODY = Wp(512, 1515, 15.02);

// o mosaico de Ravenna (prova real) num painel com moldura, pendurado por correntes
const Mosaico: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const b = w * 0.022;
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      {[0.2, 0.8].map((x) => <div key={x} style={{ position: "absolute", left: w * x - b * 0.5, bottom: h - b, width: b, height: h * 2.2,
        background: `repeating-linear-gradient(${TINTA} 0 ${b * 1.4}px, #6b5320 ${b * 1.4}px ${b * 2}px)` }} />)}
      <div style={{ position: "absolute", inset: 0, boxSizing: "border-box", border: `${b}px solid ${TINTA}`, outline: `${b * 0.5}px solid ${AMBAR}`,
        outlineOffset: -b * 1.5, boxShadow: `0 ${h * 0.02}px 0 rgba(0,0,0,.45)`, overflow: "hidden", background: TINTA }}>
        <Img src={staticFile("glaube/arquivo/justinian-ravenna.jpg")} maxRetries={10} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
      </div>
      <div style={{ ...PLACA, position: "absolute", left: "50%", top: -h * 0.035, transform: "translateX(-50%)", fontSize: w * 0.075, padding: `${w * 0.01}px ${w * 0.04}px`,
        border: `${b * 0.6}px solid ${TINTA}`, whiteSpace: "nowrap" }}>RAVENNA · VOR 547</div>
    </div>
  );
};

// o decreto erguido por Justiniano e o selo «KETZER» (desce 95,0 → bate 95,23 → sobe)
const Dekret: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), q = backOut(lin(t, 94.42, 94.64), 1.8);
  const desce = outC(lin(t, 94.98, 95.2)), sobe = Math.pow(lin(t, 95.36, 95.62), 2);
  const sy = -h * 1.6 * (1 - desce) - h * 1.8 * sobe, marca = t >= 95.22;
  const linhas = Array.from({ length: 6 }, (_, i) => <div key={i} style={{ height: h * 0.03, margin: `${h * 0.045}px 0`, background: "rgba(17,17,17,.5)", width: `${62 + ((i * 29) % 34)}%` }} />);
  return (
    <div style={{ position: "relative", width: w, height: h, opacity: t < 94.42 ? 0 : 1, transform: `scale(${0.4 + 0.6 * q}) rotate(-4deg)` }}>
      <div style={{ position: "absolute", inset: 0, boxSizing: "border-box", background: FOLHA, border: `${w * 0.025}px solid ${TINTA}`, padding: `${h * 0.06}px ${w * 0.09}px`,
        boxShadow: `0 ${h * 0.03}px 0 rgba(0,0,0,.45)` }}>
        <div style={{ fontFamily: FRAKTUR, fontSize: h * 0.11, lineHeight: 1, color: TINTA, textAlign: "center" }}>Dekret</div>
        {linhas}
      </div>
      {marca ? <div style={{ position: "absolute", left: "50%", top: "58%", transform: `translate(-50%, -50%) rotate(-12deg) scale(${1 + 0.25 * Math.exp(-(t - 95.22) / 0.06)})`,
        fontFamily: "Anton", fontSize: w * 0.2, lineHeight: 1, color: RUBI, border: `${w * 0.025}px solid ${RUBI}`, padding: `${w * 0.01}px ${w * 0.04}px`, background: "rgba(251,244,226,.6)" }}>KETZER</div> : null}
      {t >= 94.98 && t < 95.62 ? <div style={{ position: "absolute", left: "50%", top: "58%", transform: `translate(-50%, ${sy - h * 0.5}px) rotate(-12deg)`, width: w * 0.8, height: h * 0.55 }}>
        <div style={{ position: "absolute", left: "35%", top: 0, width: "30%", height: "55%", background: TINTA, borderRadius: w * 0.04 }} />
        <div style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: "45%", background: RUBI, border: `${w * 0.02}px solid ${TINTA}`, boxSizing: "border-box" }} />
      </div> : null}
    </div>
  );
};

// a lápide de Orígenes: pedra com o nome, a gravura de Thevet (prova real) e o pó que um sopro limpa em «Origenes» (97,45 → 97,95)
const Stele: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), lim = outC(lin(t, 97.42, 97.95));
  const gw = w * 0.9, gh = gw * (1723 / 1452), gx = (w - gw) / 2, gy = h * 0.135;
  const po = Array.from({ length: 90 }, (_, i) => {
    const x = ((i * 53) % 97) / 97, y = ((i * 31) % 89) / 89, r = 4 + ((i * 7) % 9);
    return <circle key={i} cx={x * gw} cy={y * gh} r={r * (w / 700)} fill="#cdbf9e" opacity={0.6} />;
  });
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      <div style={{ position: "absolute", inset: 0, background: "#4a4237", borderRadius: `${w * 0.5}px ${w * 0.5}px ${w * 0.02}px ${w * 0.02}px / ${w * 0.22}px ${w * 0.22}px ${w * 0.02}px ${w * 0.02}px`,
        border: `${w * 0.018}px solid ${TINTA}`, boxSizing: "border-box", boxShadow: `inset 0 0 ${w * 0.08}px rgba(0,0,0,.6), 0 ${h * 0.012}px 0 rgba(0,0,0,.5)` }} />
      <div style={{ position: "absolute", left: 0, width: w, top: h * 0.035, textAlign: "center", fontFamily: "Anton", fontSize: w * 0.1, lineHeight: 1, color: FACE,
        letterSpacing: w * 0.008, textShadow: `0 ${w * 0.005}px 0 ${TINTA}` }}>ORIGENES</div>
      <div style={{ position: "absolute", left: gx, top: gy, width: gw, height: gh, border: `${w * 0.012}px solid ${TINTA}`, boxSizing: "border-box", overflow: "hidden", background: TINTA }}>
        <Img src={staticFile("glaube/arquivo/origenes-thevet.jpg")} maxRetries={10} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        <svg viewBox={`0 0 ${gw} ${gh}`} width={gw} height={gh} style={{ position: "absolute", left: 0, top: 0, clipPath: `inset(0 0 0 ${lim * 100}%)`, opacity: 1 - 0.3 * lim }}>
          <rect x={0} y={0} width={gw} height={gh} fill="#9a8c70" opacity={0.78} />{po}
        </svg>
      </div>
    </div>
  );
};

// o mecanismo: o corpo de papel (sem rosto) e a alma (ponto âmbar) que espera acima e entra nele em «Körper» (101,95 → 102,3)
const Corpo: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), g = outC(lin(t, 102.22, 102.5));
  return (
    <svg viewBox="0 0 300 640" width={w} height={h} style={{ overflow: "visible", display: "block" }}>
      <defs><radialGradient id="c5alma"><stop offset="0%" stopColor={AMBAR} stopOpacity={1} /><stop offset="100%" stopColor={AMBAR} stopOpacity={0} /></radialGradient></defs>
      <g fill={TINTA} stroke={FACE} strokeWidth={6} strokeDasharray="18 10" strokeLinejoin="round">
        <circle cx={150} cy={70} r={58} />
        <path d="M95 140 L205 140 L240 330 L205 330 L195 260 L190 380 L210 630 L165 630 L150 420 L135 630 L90 630 L110 380 L105 260 L95 330 L60 330 Z" />
      </g>
      {g > 0 ? <ellipse cx={150} cy={250} rx={90 + 60 * g} ry={160 + 80 * g} fill="url(#c5alma)" opacity={0.85 * g} /> : null}
    </svg>
  );
};
const Seele: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), ap = backOut(lin(t, 100.62, 100.85), 2), cai = Math.pow(lin(t, 101.95, 102.3), 2);
  const bob = Math.sin((t - 100.6) * 4.2) * 10 * (1 - cai), pu = t >= 101.31 ? 1 + 0.35 * Math.exp(-(t - 101.31) / 0.12) : 1;
  const y = 120 + bob + cai * 560, k = ap * pu * (1 - 0.5 * cai);
  const rotulo = lin(t, 101.31, 101.45) * (1 - lin(t, 101.9, 102.0));
  return (
    <svg viewBox="0 0 300 800" width={w} height={h} style={{ overflow: "visible", display: "block", opacity: t < 100.62 || t > 102.34 ? 0 : 1 }}>
      <defs><radialGradient id="c5seele"><stop offset="0%" stopColor={FOLHA} /><stop offset="35%" stopColor={AMBAR} /><stop offset="100%" stopColor={AMBAR} stopOpacity={0} /></radialGradient></defs>
      <circle cx={150} cy={y} r={70 * k} fill="url(#c5seele)" />
      <circle cx={150} cy={y} r={18 * k} fill={FOLHA} stroke={AMBAR} strokeWidth={5} />
      <text x={150} y={40} textAnchor="middle" fontFamily="Anton" fontSize={64} fill={AMBAR} stroke={TINTA} strokeWidth={10} paintOrder="stroke" opacity={rotulo}>SEELE</text>
    </svg>
  );
};

// a balança de papel: desce do alto (102,62 → 102,98) e oscila sem pender; pratos «JA» × «NEIN»
const Waage: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), a = (6 * Math.sin(((t - 102.9) * 2 * Math.PI) / 1.35) * Math.min(1, lin(t, 102.9, 103.3) + 0.3) * Math.PI) / 180;
  const P: V2 = [400, 110], L = 300, R = 250;
  const ends: V2[] = [[P[0] - L * Math.cos(a), P[1] - L * Math.sin(a)], [P[0] + L * Math.cos(a), P[1] + L * Math.sin(a)]];
  const prato = ([x, y]: V2, txt: string, k: number) => (
    <g key={k}>
      <line x1={x} y1={y} x2={x - 105} y2={y + R} stroke={TINTA} strokeWidth={6} />
      <line x1={x} y1={y} x2={x + 105} y2={y + R} stroke={TINTA} strokeWidth={6} />
      <circle cx={x} cy={y} r={12} fill={AMBAR} stroke={TINTA} strokeWidth={5} />
      <rect x={x - 95} y={y + R - 118} width={190} height={110} fill={FOLHA} stroke={TINTA} strokeWidth={7} />
      <text x={x} y={y + R - 36} textAnchor="middle" fontFamily="Anton" fontSize={70} fill={k ? TINTA : RUBI}>{txt}</text>
      <path d={`M${x - 125} ${y + R} Q${x} ${y + R + 60} ${x + 125} ${y + R} Z`} fill={TINTA} stroke={AMBAR} strokeWidth={5} />
    </g>
  );
  return (
    <svg viewBox="0 0 800 700" width={w} height={h} style={{ overflow: "visible", display: "block" }}>
      <rect x={393} y={-2400} width={14} height={2400 + P[1]} fill={TINTA} />
      <line x1={ends[0][0]} y1={ends[0][1]} x2={ends[1][0]} y2={ends[1][1]} stroke={TINTA} strokeWidth={24} strokeLinecap="round" />
      <line x1={ends[0][0]} y1={ends[0][1]} x2={ends[1][0]} y2={ends[1][1]} stroke={AMBAR} strokeWidth={6} strokeLinecap="round" opacity={0.75} />
      <path d={`M${P[0]} ${P[1] + 70} L${P[0] + 22} ${P[1]} L${P[0] - 22} ${P[1]} Z`} fill={AMBAR} stroke={TINTA} strokeWidth={5} />
      <circle cx={P[0]} cy={P[1]} r={24} fill={AMBAR} stroke={TINTA} strokeWidth={7} />
      {prato(ends[0], "JA", 0)}{prato(ends[1], "NEIN", 1)}
    </svg>
  );
};

// o pergaminho que sobe do prato esquerdo e enche a lente (105,32 → 105,62), FACE chapado até 105,80
const Pergaminho: React.FC = () => {
  const t = useNow(), p = Math.pow(lin(t, 105.32, 105.62), 1.6);
  const cx = 250 + (540 - 250) * outC(lin(t, 105.3, 105.8)), cy = 760 + (960 - 760) * outC(lin(t, 105.3, 105.8));
  const w = 190 + (2600 - 190) * p, h = 110 + (3600 - 110) * p;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} fill={FACE} stroke={TINTA} strokeWidth={10 * (1 - p)} transform={`rotate(${-6 * (1 - p)} ${cx} ${cy})`} />
    </svg>
  );
};

const juP = pose([
  [CUT1, { expr: "neutral", olhar: [10, -2] }],
  [93.75, { expr: "wissend", olhar: [16, -4], bd1: -96, bd2: -6 }],                                         // «Justinian»: aponta o mosaico
  [94.41, { expr: "skeptisch", olhar: [-10, -14], be1: 166, be2: 10 }],                                     // «einen»: ergue o decreto
  [95.23, { expr: "wuetend", olhar: [-12, -16], cab: -4 }], ...pulo(95.23, 14),                             // «Ketzer»: o selo
  [95.9, { expr: "skeptisch", cab: 0, bd1: -6, bd2: -4 }],
]);
const orP = pose([
  [T23, { expr: "nachdenklich", olhar: [-16, -4], cab: -4 }],
  [97.45, { expr: "wissend", olhar: [-4, -2], cab: 0 }],                                                    // «Origenes»
  [98.65, { expr: "ehrfuerchtig", olhar: [-2, -8], be1: 40, be2: 118 }],                                    // «großer Denker»
  [100.44, { expr: "wissend", olhar: [14, -4], bd1: -98, bd2: -10, be1: 6, be2: 4 }],                       // «lehrte»: mostra o corpo
  [101.31, { expr: "ehrfuerchtig", olhar: [16, -18], cab: 5 }],                                             // «Seele»: olha a alma
  [102.17, { expr: "aha", olhar: [16, 4], cab: 0 }], ...pulo(102.17, 16),                                   // «Körper»
]);

const thronLayers: Layer[] = [
  ...nitido(BGP("thron", DTH2)),
  H((w, h) => <Boden w={w} h={h} />, 0, BODY[1] + 1250, 15.02, 6000, 2500),
  noMundo(CJ, ZJ, DF + 0.02, [734, 518], 650, 880, (w, h) => <Mosaico w={w} h={h} />),
  boneco("justinian", JF[0], JF[1], DF, hwJ, juP, { sharp: true }),
  noMundo(CJ, ZJ, DF - 0.02, [150, 335], 230, 300, (w, h) => <Dekret w={w} h={h} />, { from: 94.4 }),
  noMundo(CO, ZO, DF + 0.01, [360, 640], 720, 1220, (w, h) => <Stele w={w} h={h} />),
  boneco("origenes", OF[0], OF[1], DF - 0.01, hwO, orP, { sharp: true }),
  (() => { const hk = px(HK, DF - ZM), wk = (hk * 300) / 640; return H((w, h) => <Corpo w={w} h={h} />, KF[0], KF[1] - hk / 2, DF - 0.01, wk, hk); })(),
  (() => { const hk = px(HK, DF - ZM); return H((w, h) => <Seele w={w} h={h} />, KF[0], KF[1] - 0.98 * hk, DF - 0.03, 0.397 * hk, 1.058 * hk, { from: 100.6, to: 102.36 }); })(),
  (() => { const m = mundo(CM, DF - 0.02, ZM, [880, 1330]); return T("KÖRPER", m[0], m[1], DF - 0.02, 56, 102.17, PLACA, 0, 102.62); })(),
  noMundo(CW, ZW, DB, [540, 600], 800, 700, (w, h) => <Waage w={w} h={h} />, { from: 102.6, mv: (t) => ({ dy: -2600 * Math.pow(1 - outC(lin(t, 102.62, 102.98)), 1) }) }),
  (() => { const m = mundo(CW, DB - 0.02, ZW, [540, 290]); return { ...T("UMSTRITTEN", m[0], m[1], DB - 0.02, 92, 105.05, PLACA), mv: (t: number) => ({ dy: -700 * (1 - outC(lin(t, 105.05, 105.22))) }) }; })(),
];
const atmosT = { poeira: 16, seed: 93, raios: { x: 0.5, ang: 8, forca: 0.32 } };

const cam2: Key[] = [K(CUT1 - 1 / 30, [0, 0], 0), K(93.14, [0, 0], 0, 0, "l"), K(93.62, CJ, ZJ, 0, "o"), K(T23, CJb, ZJ + 0.06, 0, "l")];
const s2: Shot = { a: CUT1, b: T23, fade: 0, cam: cam2, focus: DF, hits: [95.23], atmos: atmosT, layers: thronLayers };

const PANZ = ZW + 3.2;
const cam3: Key[] = [
  K(T23, CJb, ZJ + 0.06), K(96.02, [CJb[0] + 1, CJb[1]], ZJ + 0.07, 0, "l"),
  K(96.62, CO, ZO, 0, "o"), K(99.95, COb, ZO + 0.08, 0, "l"),                    // desliza de lado até a lápide
  K(100.45, CM, ZM, 0, "o"), K(102.6, CMb, ZM + 0.06, 0, "l"),                   // recua: o corpo e a alma
  K(103.12, CW, ZW, 0, "o"), K(105.3, CWb, ZW + 0.06, 0, "l"),                   // sobe até a balança
  K(B, ponto(PANL, DB, PANZ, [540, 960]), PANZ, 0, "i"),                         // empurra para o prato: o pergaminho toma a lente
];
const s3: Shot = { a: T23, b: B, fade: 0, cam: cam3, focus: DF, atmos: atmosT,
  layers: [...thronLayers, naTela(cam3, PANZ + 0.6, 1080, 1920, <Pergaminho />, () => ({ sx: 540, sy: 960 }), { from: 105.3 })] };

export const CAP5: Shot[] = [s1, s2, s3];
