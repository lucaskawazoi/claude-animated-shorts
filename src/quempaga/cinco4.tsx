import { t, fim, SEC } from "./cinco-base";
// Capítulo 4 de «A 5x2 e a Gol» (Quem Paga?, em pé, filme em camadas): SEC.p10.start → SEC.p12.end + 0,39 (o laço).
// A · o cofre (p10, o mais escuro): entra na pintura em z = 0 (o portal do capítulo 3 é a porta do cofre); o contrato
//     «CRÉDITO ÀS AÉREAS · ATÉ R$ 3 BILHÕES · OPERADOR: BANCO DO BRASIL» desce pendurado por correntes diante da porta e
//     quem narra sobe de baixo lendo a cópia dele; «três» (impacto) acende a linha do valor; «União»: a caneta circula
//     «FIADOR: UNIÃO»; 0,3 s de silêncio; «você» (impacto): risco em «UNIÃO» e carimbo «VOCÊ», quem narra aponta para o
//     contrato; «Sem assinar nada»: a linha de assinatura em branco, a caneta parada no ar sobre ela, quem narra dá de ombros.
//     Chicote com borrão para a direita.
// B · a repartição (p11–p12): quem narra (A) no balcão, o entregador (E) e o rapaz de moletom (C) com placas sobre a cabeça;
//     o holerite deitado no balcão. «você e o patrão»: acende «VOCÊ E O PATRÃO» sobre E; «Congresso» (impacto): acende
//     «O CONGRESSO» sobre C. Sérios, ninguém ri. «Guarda esse holerite»: as placas sobem, A pega o holerite do balcão e o
//     devolve a E (q-a-devolve), falando com ele; E passa a segurá-lo (q-e-holerite). A câmera fecha no papel; «mais cara»
//     (impacto): a linha «VALOR DA HORA» sobe um degrau («▲ +4,8%», conta nossa · 44 ÷ 42). «a partir de»: mergulho no papel.
// C · a rua do bairro (o laço): sai de dentro do mesmo papel (o holerite do capítulo 1, tirado do LACO dele) e recua até o
//     quadro 0 do filme: as camadas do 1º plano do capítulo 1 no relógio dele, o carimbo «42 h» descendo.
// Impactos: «três», «você», «Congresso», «cara» (≥ 3,4 s entre eles).
import React from "react";
import { FPS, FRAME, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, clamp, outC } from "./kit";
import { cena, fatias, nitido, Wc, useNow, lin, DIM, asp, Stamp } from "./camadas";
import type { Cena, V2 } from "./camadas";
import { BALOO, pw, mira, ponto, soma, mvW, Hw, Hz } from "./pix-pecas";
import { Freeze, Img, staticFile, useCurrentFrame } from "remotion";
import { LACO } from "./cinco1";
import BORDAS from "./bordas.json";

// =====================================================================================================================
// tempos (todos da narração; fixos só o começo e o fim)
// =====================================================================================================================
const A4 = SEC.p10.start;
export const FIM4 = SEC.p12.end + 0.39;
const T_FECHAR = t("p10", "fechar"), T_GOV = t("p10", "governo"), T_TRES = t("p10", "três");
const T_UNIAO = t("p10", "União"), T_SE = t("p10", "Se", 2), T_VOCE = t("p10", "você"), F_VOCE = fim("p10", "você");
const T_SEM = t("p10", "Sem"), F_NADA = fim("p10", "nada");
const T_HORAS = t("p11", "horas"), T_VOCE11 = t("p11", "você"), T_CONG = t("p11", "Congresso"), F_CONG = fim("p11", "Congresso");
const T_P12 = SEC.p12.start, F_HOL = fim("p12", "holerite"), T_PRO = t("p12", "Pro"), T_MAIS = t("p12", "mais");
const T_CARA = t("p12", "cara"), T_PARTIR = t("p12", "partir");
// cortes entre os planos
const T_AB = F_NADA + 0.06;            // cofre → repartição (chicote com borrão)
const T_BC = T_PARTIR + 0.27;          // repartição → rua (mergulho no papel: o mesmo papel enche o quadro nos dois lados)

// =====================================================================================================================
// cenas (fatias e profundidades: <cen>-prof.json, 4º número de cada faixa)
// =====================================================================================================================
const COF = cena("cen-cofre", [40, 38.65, 29.9, 15.99, 6.0], 1024, 1536);
const REP = cena("cen-reparticao-guiche", [40, 28.42, 19.14, 14.19, 6.0], 1024, 1536);
const RUA = cena("cen-rua-bairro", [40, 30.71, 19.28, 10.63, 6.0], 1024, 1536);
// fatias nítidas até tt (o 1º quadro é a pintura do portal do capítulo 3, nítida); depois, com o desfoque do foco
const fundo = (c: Cena, tt?: number): Layer[] =>
  tt === undefined ? fatias(c) : [...nitido(fatias(c)).map((l) => ({ ...l, to: tt })), ...fatias(c).map((l) => ({ ...l, from: tt, sharp: false }))];

// limites da câmera para nenhuma beirada de fatia aparecer (bordas.json); lineares em (x, y, z) (cópia do mega4)
const BD = BORDAS as Record<string, number[]>;
const lims = (c: Cena, z: number) => {
  let x0 = -1e9, x1 = 1e9, y0 = -1e9, y1 = 1e9;
  c.ds.forEach((d, i) => {
    const dist = d - z;
    if (dist < 0.3) return;
    const b = i === 0 ? [1, 1, 1, 1] : BD[`${c.nome}-p${i}`] ?? [1, 1, 1, 1], hh = (c.h * d) / 2, ww = (c.h * (c.W / c.H) * d) / 2, m = 8 * dist;
    if (b[0] > 0.02) y0 = Math.max(y0, (FRAME.H2 * dist + m - hh) / F);
    if (b[2] > 0.02) y1 = Math.min(y1, (hh - FRAME.H2 * dist - m) / F);
    if (b[3] > 0.02) x0 = Math.max(x0, (FRAME.W2 * dist + m - ww) / F);
    if (b[1] > 0.02) x1 = Math.min(x1, (ww - FRAME.W2 * dist - m) / F);
  });
  return { x0, x1, y0, y1 };
};
const cabe = (c: Cena, [x, y]: V2, z: number): V2 => { const L = lims(c, z); return [Math.max(L.x0, Math.min(L.x1, x)), Math.max(L.y0, Math.min(L.y1, y))]; };
const KC = (c: Cena) => (tt: number, p: V2, z: number, r = 0, e?: Key[5]): Key => K(tt, cabe(c, p, z), z, r, e);
const KF = KC(COF), KR = KC(REP), KU = KC(RUA);

// =====================================================================================================================
// peças (cópias do mega4: fonte + filtro do chicote, véu, gente, círculo da caneta)
// =====================================================================================================================
const FONTE = `@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`;
const FonteFiltro: React.FC<{ id: string; borrao: (tt: number) => number }> = ({ id, borrao }) => {
  const NOW = useNow(), b = Math.max(0, borrao(NOW));
  return (
    <>
      <style>{FONTE}</style>
      <svg width={1} height={1} style={{ position: "absolute", overflow: "hidden" }}>
        <filter id={id} x="-40%" y="-10%" width="180%" height="120%" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation={`${b.toFixed(1)} ${(b * 0.05).toFixed(2)}`} />
        </filter>
      </svg>
    </>
  );
};
const segue = (keys: Key[], d: number) => (tt: number): Mv => { const c = camAt(keys, tt); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d }; };
// `off`: o plano tem relógio deslocado (clock = t − off): a camada segue a câmera no tempo do episódio
const fonteL = (id: string, keys: Key[], borrao: (tt: number) => number = () => 0, off = 0): Layer =>
  ({ html: <FonteFiltro id={id} borrao={borrao} />, w: 1, h: 1, x: 0, y: 0, d: 60, sharp: true, mv: (lt) => segue(keys, 60)(lt + off) });
const sino = (tt: number, a: number, b: number, c: number, pico: number) =>
  tt < a || tt > c ? 0 : tt < b ? pico * Math.sin((Math.PI / 2) * lin(tt, a, b)) : pico * Math.cos((Math.PI / 2) * lin(tt, b, c));

// ---------- gente ----------
type Pose = [number, string][];
type Gente = Partial<Layer> & { sobe?: number; anda?: (tt: number) => number; pula?: (tt: number) => number; quieto?: number };
type P3 = [number, number, number];
// pessoa com o pé no ponto (px, py) da pintura c, na profundidade d, ph px de pintura de altura; a troca de pose mantém a
// cabeça no x da âncora; `quieto` = a partir desse tempo sem respiração (segura um papel que é outra camada)
const gente = (c: Cena, poses: Pose, [px, py, ph]: P3, d: number, o: Gente = {}): Layer => {
  const { sobe, anda, pula, quieto, ...resto } = o;
  const P = Wc(c, px, py, d), Hh = pw(c, ph, d), k = (px * 0.37 + py * 0.11) % 6.28;
  const cab = (src: string) => { const hx = DIM[src].head?.[0] ?? 0.5; return -((resto.flip ? 1 - hx : hx) - 0.5) * Hh * asp(src); };
  const qual = (tt: number) => { let s = poses[0][1]; for (const [a, n] of poses) if (tt >= a) s = n; return s; };
  return {
    src: poses[0][1] + ".png", x: (P[0] * F) / d, y: (P[1] * F) / d, h: (Hh * F) / d, d, base: true, life: 0, shadow: true,
    swap: poses.slice(1).map(([a, n]) => [a, n + ".png"] as [number, string]),
    mv: mvW(d, (tt) => {
      const vivo = quieto !== undefined && tt >= quieto ? 0 : 1;
      return { dx: cab(qual(tt)) + (anda ? pw(c, anda(tt), d) : 0),
        dy: (sobe !== undefined ? (1 - outC(lin(tt, sobe, sobe + 0.45))) * 1300 : 0) - (pula ? pw(c, pula(tt), d) : 0),
        rot: vivo * 1.1 * Math.sin(tt * 2.6 + k), s: 1 + vivo * 0.012 * Math.sin(tt * 5.2 + k) };
    }),
    ...resto,
  };
};
// ponto (fx, fy) da imagem de quem está em gente(c, [[0, src]], [px, py, ph], d) (mundo)
const naImg = (c: Cena, src: string, [px, py, ph]: P3, d: number, fx: number, fy: number): V2 => {
  const hx = DIM[src].head?.[0] ?? 0.5, w = ph * asp(src);
  return Wc(c, px + (fx - hx) * w, py - ph + fy * ph, d);
};
const rosto = (c: Cena, src: string, P: P3, d: number): V2 => naImg(c, src, P, d, DIM[src].head?.[0] ?? 0.5, DIM[src].head?.[1] ?? 0.2);
const passo = (t0: number, t1: number) => (tt: number) => (tt > t0 && tt < t1 ? Math.abs(Math.sin((tt - t0) * 9)) * 9 : 0);

// ---------- a caneta vermelha (desenho) e o círculo que ela traça ----------
const Caneta: React.FC<{ rot: number; esc?: number }> = ({ rot, esc = 1 }) => (
  <svg width={40 * esc} height={170 * esc} viewBox="0 0 40 170" style={{ position: "absolute", left: -6 * esc, top: -164 * esc, transform: `rotate(${rot}deg)`,
    transformOrigin: `${6 * esc}px ${164 * esc}px`, overflow: "visible", filter: "drop-shadow(0 10px 8px rgba(0,0,0,.45))" }}>
    <polygon points="6,164 0,140 12,140" fill="#2a1a1a" />
    <rect x={0} y={20} width={14} height={120} rx={4} fill="#c81e1e" stroke="#5a0a0a" strokeWidth={2} />
    <rect x={0} y={4} width={14} height={20} rx={3} fill="#efe6cf" />
  </svg>
);
const Circulo: React.FC<{ t0: number; dur?: number; rot?: number }> = ({ t0, dur = 0.45, rot = -4 }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / dur);
  if (p <= 0) return null;
  const fi = ((200 + 360 * p) * Math.PI) / 180, A = 3.2, rr = 1 / Math.sqrt(Math.pow(Math.sin(fi) / A, 2) + Math.pow(Math.cos(fi), 2));
  const ux = 50 + 50 * (rr * Math.sin(fi)) / A, uy = 50 - 50 * rr * Math.cos(fi);
  const mask = `conic-gradient(from 200deg, #000 ${p * 360}deg, transparent 0)`;
  return (
    <>
      <div style={{ position: "absolute", left: "-8%", top: "-24%", width: "116%", height: "148%", borderRadius: "50%", border: "6px solid #d41e1e",
        boxSizing: "border-box", transform: `rotate(${rot}deg)`, WebkitMaskImage: mask, maskImage: mask }} />
      {p < 1 ? <div style={{ position: "absolute", left: `${-8 + 1.16 * ux}%`, top: `${-24 + 1.48 * uy}%`, width: 0, height: 0 }}><Caneta rot={28} /></div> : null}
    </>
  );
};
const FOLHA: React.CSSProperties = { ...BALOO, boxSizing: "border-box", background: "linear-gradient(#fbf8f0, #efe9da)", borderRadius: 8, color: "#1c1a17",
  boxShadow: "0 22px 50px rgba(0,0,0,.65), inset 0 0 0 2px rgba(120,100,60,.25)" };
const linha = (top: number, fs: number, extra: React.CSSProperties = {}): React.CSSProperties =>
  ({ position: "absolute", left: 0, right: 0, top, fontSize: fs, lineHeight: 1.1, textAlign: "center", whiteSpace: "nowrap", ...extra });

// =====================================================================================================================
// A · o cofre (A4 → T_AB): o contrato pendurado diante da porta, quem narra embaixo à esquerda
// =====================================================================================================================
// o contrato (projeto 580 × 750): linhas em posições fixas (a câmera mira nelas)
const CT_W = 580, CT_H = 750;
const Y_VALOR = 176, Y_FIADOR = 334, Y_ASSIN = 515;
const Contrato: React.FC = () => {
  const NOW = useNow(), g3 = NOW >= T_TRES ? Math.exp(-(NOW - T_TRES) / 0.45) : 0, aceso = NOW >= T_TRES ? 1 : 0;
  const risca = clamp((NOW - (T_VOCE - 0.12)) / 0.14);
  // a caneta desce até 34 px acima da linha de assinatura e fica parada no ar (balança 3 px)
  const cn = outC(clamp((NOW - (T_SEM - 0.2)) / 0.25)), cy = Y_ASSIN - 34 - (1 - cn) * 260 + Math.sin(NOW * 4) * 3;
  return (
    <div style={{ ...FOLHA, width: CT_W, height: CT_H, position: "relative" }}>
      {/* correntes que prendem o contrato na porta do cofre */}
      <svg width={CT_W} height={CT_H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <line x1={110} y1={-1400} x2={120} y2={10} stroke="#7d8796" strokeWidth={8} strokeDasharray="14 7" />
        <line x1={470} y1={-1400} x2={460} y2={10} stroke="#7d8796" strokeWidth={8} strokeDasharray="14 7" />
        <circle cx={120} cy={16} r={9} fill="#3a4250" /><circle cx={460} cy={16} r={9} fill="#3a4250" />
      </svg>
      <div style={linha(26, 26, { color: "#5b6e62" })}>CONTRATO DE CRÉDITO</div>
      <div style={{ position: "absolute", left: 30, right: 30, top: 64, height: 4, background: "#1c1a17" }} />
      <div style={linha(86, 44)}>CRÉDITO ÀS AÉREAS</div>
      <div style={linha(Y_VALOR - 28, 50, { color: aceso ? "#0d5c2e" : "#1c1a17", transform: `scale(${1 + 0.14 * g3})`,
        textShadow: g3 > 0.02 ? `0 0 ${36 * g3}px rgba(255,200,60,${g3})` : undefined })}>ATÉ R$ 3 BILHÕES</div>
      <div style={linha(222, 26, { color: "#3a3a3a" })}>OPERADOR: BANCO DO BRASIL</div>
      <div style={{ position: "absolute", left: 50, right: 50, top: 278, height: 2, background: "rgba(28,26,23,.35)" }} />
      <div style={{ ...linha(Y_FIADOR - 32, 56), display: "flex", justifyContent: "center", gap: 18 }}>
        <span>FIADOR:</span>
        <span style={{ position: "relative", display: "inline-block" }}>
          <span style={{ color: risca > 0 ? "#6d6a63" : "#1c1a17" }}>UNIÃO</span>
          <Circulo t0={T_UNIAO + 0.02} dur={0.5} />
          <div style={{ position: "absolute", left: -8, top: "52%", height: 7, width: `${(104 * risca).toFixed(1)}%`, background: "#c81e1e", borderRadius: 4, transform: "rotate(-4deg)" }} />
          {NOW >= T_VOCE ? <div style={{ position: "absolute", left: -40, top: -64, width: 280, height: 120 }}><Stamp txt="VOCÊ" from={T_VOCE} rot={-8} w={280} h={120} /></div> : null}
        </span>
      </div>
      <div style={linha(Y_ASSIN - 92, 24, { color: "#5b6e62" })}>ASSINATURA DO FIADOR</div>
      <div style={{ position: "absolute", left: 34, top: Y_ASSIN - 44, fontSize: 40, lineHeight: 1, color: "#1c1a17" }}>X</div>
      <div style={{ position: "absolute", left: 80, right: 50, top: Y_ASSIN, height: 4, background: "#1c1a17" }} />
      {cn > 0 ? <div style={{ position: "absolute", left: 420, top: cy, width: 0, height: 0 }}><Caneta rot={62} esc={1.5} /></div> : null}
      <div style={{ position: "absolute", left: 24, right: 24, top: 640, fontSize: 20, lineHeight: 1.25, color: "#5b6e62", textAlign: "center", whiteSpace: "nowrap" }}>
        <div>Agência Brasil, 03/12/2026: «serão operadas pelo</div>
        <div>Banco do Brasil com garantia da União»</div>
      </div>
    </div>
  );
};
// quem narra: chão da p3 do cofre (d 15,99), embaixo à esquerda; sobe de baixo em «fechar?»
const D_AC = 15.98, NAR: P3 = [300, 1190, 560];
const narC = gente(COF, [[0, "a-le"], [T_VOCE - 0.05, "a-aponta"], [T_SEM - 0.05, "a-tantofaz"]], NAR, D_AC, { from: T_FECHAR, sobe: T_FECHAR });
const ROSTO_A = rosto(COF, "a-le", NAR, D_AC);
const Z_CO = 2.6, C_CO = cabe(COF, mira(ROSTO_A, D_AC, Z_CO, 0.2, 0.585), Z_CO);
// o contrato: à direita de quem narra, no alto, em tamanho real com a câmera em Z_CO; desce pendurado em A4 + 0,4
const D_CT = 11.5, CT_P = ponto([C_CO[0], C_CO[1], Z_CO], D_CT, 0.585, 0.31);
const noCT = (xd: number, yd: number): V2 => soma(CT_P, [((xd - CT_W / 2) * (D_CT - Z_CO)) / F, ((yd - CT_H / 2) * (D_CT - Z_CO)) / F]);
const T_CT = A4 + 0.4;
const CONTRATO = Hz(<Contrato />, CT_P, D_CT, CT_W, CT_H, Z_CO, { from: T_CT,
  mv: mvW(D_CT, (tt) => { const q = 1 - outC(lin(tt, T_CT, T_CT + 0.45)); return { dy: -q * 900, rot: 6 * q * Math.sin(tt * 9) }; }) });
const Z_TRES = 4.4, C_TRES = mira(noCT(CT_W / 2, Y_VALOR), D_CT, Z_TRES, 0.5, 0.3);
const Z_UNI = 4.8, C_UNI = mira(noCT(CT_W / 2 + 60, Y_FIADOR), D_CT, Z_UNI, 0.5, 0.36);
const Z_W2 = 2.2, C_W2 = cabe(COF, mira(ROSTO_A, D_AC, Z_W2, 0.22, 0.585), Z_W2);
const Z_VOC = 3.0, C_VOC = cabe(COF, mira(noCT(CT_W / 2 - 60, Y_FIADOR), D_CT, Z_VOC, 0.62, 0.42), Z_VOC);
const Z_SIG = 5.0, C_SIG = mira(noCT(CT_W / 2, Y_ASSIN - 40), D_CT, Z_SIG, 0.5, 0.42);
const camA: Key[] = [
  K(A4, [0, 0], 0, 0),
  KF(A4 + 0.5, [30, 70], 0.7, 0, "i"),
  KF(T_GOV - 0.1, C_CO, Z_CO, 0, "o"),                          // «E se a conta… não fechar?»: chega no contrato e em quem narra
  KF(T_TRES - 0.12, soma(C_CO, [8, -6]), Z_CO + 0.2, 0, "l"),   // segura: o contrato inteiro, legível
  KF(T_TRES + 0.35, C_TRES, Z_TRES, 0, "o"),                     // «três bilhões»
  KF(T_UNIAO - 0.3, soma(C_TRES, [-24, 60]), Z_TRES + 0.5, 0, "l"),      // desce devagar pelo contrato
  KF(T_UNIAO + 0.15, C_UNI, Z_UNI, 0, "io"),                     // «com a União de fiadora»: a caneta circula
  KF(T_SE - 0.05, soma(C_UNI, [6, 0]), Z_UNI + 0.15, 0, "l"),    // silêncio
  KF(T_SE + 0.5, C_W2, Z_W2, 0, "o"),                            // «Se a aérea não pagar»: recua (quem narra e o contrato)
  KF(T_VOCE - 0.1, soma(C_W2, [10, -8]), Z_W2 + 0.35, 0, "l"),
  KF(T_VOCE + 0.3, C_VOC, Z_VOC, 0, "o"),                        // «você»: o carimbo; quem narra aponta
  KF(T_SEM - 0.12, soma(C_VOC, [6, 4]), Z_VOC + 0.12, 0, "l"),
  KF(T_SEM + 0.35, C_SIG, Z_SIG, 0, "o"),                        // «Sem assinar nada»: a linha em branco, a caneta no ar
  KF(T_AB - 0.25, soma(C_SIG, [4, 2]), Z_SIG + 0.1, 0, "l"),
  KF(T_AB + 0.08, soma(C_SIG, [640, 0]), Z_SIG + 0.1, 3, "i"),   // chicote para a direita
];
const sA: Shot = {
  a: A4, b: T_AB, fade: 0, cam: camA, hits: [T_TRES, T_VOCE], tone: "url(#c4a)",
  focus: (tt) => (tt < T_CT + 0.3 ? 40 : D_CT),
  atmos: { poeira: 18, seed: 441, de: A4, raios: { x: 0.5, ang: 0, cor: "rgba(150,190,255,.45)", forca: 0.4 } },
  layers: [fonteL("c4a", camA, (tt) => sino(tt, T_AB - 0.3, T_AB, T_AB + 1, 46)), ...fundo(COF, A4 + 0.3), narC, CONTRATO],
};

// =====================================================================================================================
// o holerite: o MESMO papel do capítulo 1 (o elemento da camada dele no LACO), no balcão, nas mãos de E e na rua
// =====================================================================================================================
// LACO.s1 = o 1º plano do capítulo 1; a camada do filtro (d 60, 1 × 1) fica de fora; o papel é a camada HTML em D_E − 0,01
const ehFiltro = (L: Layer) => L.d === 60 && L.w === 1 && L.h === 1;
const HOL1L = LACO.s1.layers.find((L) => L.html && !ehFiltro(L) && Math.abs(L.d - 10.62) < 0.005) as Layer;
const HOL1 = (HOL1L.html as React.ReactElement<{ children: React.ReactNode }>).props.children;
const HL_W = 540, HL_H = 750;
// a escadinha do «VALOR DA HORA» (projeto 480 × 170), por cima das linhas cinzas do papel: em «mais cara» o 4º degrau sobe
const Degrau: React.FC<{ em: number }> = ({ em }) => {
  const NOW = useNow(), dg = outC(clamp((NOW - em) / 0.2)), pk = NOW >= em ? Math.exp(-(NOW - em) / 0.3) : 0;
  return (
    <div style={{ ...BALOO, width: 480, height: 170, position: "relative", background: "#fbf8ef" }}>
      <svg width={200} height={110} style={{ position: "absolute", left: 270, top: 0, overflow: "visible" }}>
        {[34, 46, 58].map((h, i) => <rect key={i} x={i * 48} y={100 - h} width={40} height={h} rx={4} fill="#8a857b" />)}
        <rect x={144} y={100 - 80 * dg} width={40} height={80 * dg} rx={4} fill="#c81e1e" />
      </svg>
      {dg > 0 ? (
        <div style={{ position: "absolute", left: 0, top: 6, opacity: dg, transform: `scale(${1 + 0.18 * pk})`, transformOrigin: "0 50%" }}>
          <div style={{ fontSize: 62, lineHeight: 1, color: "#c81e1e", whiteSpace: "nowrap" }}>▲ +4,8%</div>
          <div style={{ display: "inline-block", marginTop: 14, fontSize: 28, lineHeight: 1.2, padding: "3px 12px", borderRadius: 8, background: "#c0161b", color: "#fff", whiteSpace: "nowrap" }}>conta nossa · 44 ÷ 42</div>
        </div>
      ) : null}
    </div>
  );
};
// o papel nas mãos de quem segura q-e-holerite: a mesma conta do capítulo 1 (centro em 0,636 × 0,374 do recorte; 0,19 × 0,264 da altura)
const papelDeE = (c: Cena, P: P3, d: number, extra: Partial<Layer> = {}) => {
  const C = naImg(c, "q-e-holerite", P, d, 0.636, 0.374), hp = pw(c, P[2], d), hw = 0.264 * hp;
  return { C, hw, L: Hw(<>{HOL1}</>, C, d - 0.03, 0.19 * hp, hw, HL_W, HL_H, extra) };
};
// câmera que põe o ponto (xd, yd) do papel no meio do quadro; z para o papel ter `alto` px de altura na tela
const noPapel = (C: V2, hw: number, xd: number, yd: number): V2 => soma(C, [((xd - HL_W / 2) / HL_H) * hw, ((yd - HL_H / 2) / HL_H) * hw]);
const zPapel = (hw: number, d: number, alto: number) => d - (hw * F) / alto;
// o mergulho termina dentro de «EMPREGADO: VOCÊ» (igual nos dois capítulos; o «44 h», o «IGUAL» e o carimbo, que mudam,
// ficam fora do quadro): papel com 8000 px de altura na tela
const MX = 200, MY = 110, ALTO_M = 8000;

// =====================================================================================================================
// B · a repartição (T_AB → T_BC): A no balcão, E e C com as placas; o holerite volta para E
// =====================================================================================================================
const D_R = 14.12;
const T_VOO = F_CONG + 0.02, T_MAO = T_P12 + 0.22;   // o holerite voa do balcão até a mão de A
const A_R: P3 = [235, 1240, 500], E_R: P3 = [450, 1245, 500], C_R: P3 = [725, 1240, 500];
const narR = gente(REP, [[0, "a-pergunta"], [T_MAO, "q-a-devolve"], [F_HOL, "a-explica"]], A_R, D_R - 0.02);
const eR = gente(REP, [[0, "e-conta"], [F_HOL, "q-e-holerite"]], E_R, D_R, { quieto: F_HOL });   // sem o volante da Mega (terça)
const cR = gente(REP, [[0, "c-celular"]], C_R, D_R - 0.01);
// placas (obj-placa, tábua lisa) acima da cabeça, atrás dela; acendem na palavra e sobem em «Guarda»
const TABUA = { x: 0.07, y: 0.075, w: 0.86, h: 0.34 };
const Placa: React.FC<{ linhas: string[]; on: number; cor: string; fs: number }> = ({ linhas, on, cor, fs }) => {
  const NOW = useNow(), aceso = NOW >= on, k = aceso ? Math.exp(-(NOW - on) / 0.25) : 0;
  return (
    <div style={{ ...BALOO, width: 715, height: 949, position: "relative" }}>
      <Img src={staticFile(`${FRAME.dir}obj-placa.png`)} style={{ position: "absolute", left: 0, top: 0, width: 715, height: 949, filter: aceso ? `brightness(${1.05 + 0.3 * k})` : "brightness(.8)" }} maxRetries={10} />
      <div style={{ position: "absolute", left: TABUA.x * 715, top: TABUA.y * 949, width: TABUA.w * 715, height: TABUA.h * 949, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", fontSize: fs, lineHeight: 1.0, color: cor, opacity: aceso ? 1 : 0, transform: `rotate(-2deg) scale(${1 + 0.08 * k})`,
        whiteSpace: "nowrap", textShadow: aceso ? `0 0 ${16 + 40 * k}px ${cor}` : undefined }}>
        {linhas.map((l) => <div key={l}>{l}</div>)}
      </div>
    </div>
  );
};
const PL_W = 165;
const placaSobre = (linhas: string[], fs: number, cor: string, on: number, p: P3, src: string) => {
  const cab = rosto(REP, src, p, D_R), d = D_R + 0.03, hw = pw(REP, PL_W, d) * (949 / 715);
  const m = mvW(d, (tt) => ({ dy: -pw(REP, 22, d) * outC(lin(tt, on - 0.1, on + 0.12)) - Math.pow(lin(tt, T_P12 - 0.05, T_P12 + 0.5), 2) * 1600 }));
  return Hw(<Placa linhas={linhas} fs={fs} on={on} cor={cor} />, soma(cab, [0, -pw(REP, 135, d)]), d, pw(REP, PL_W, d), hw, 715, 949, { to: T_P12 + 0.5, mv: m });
};
const placaE = placaSobre(["VOCÊ E", "O PATRÃO"], 104, "#0d5c2e", T_VOCE11, E_R, "e-conta");
const placaC = placaSobre(["O", "CONGRESSO"], 80, "#1d3f8a", T_CONG, C_R, "c-celular");
// o holerite deitado no balcão (tampo em y ≈ 818 da pintura, entre E e C, atrás deles); em «Guarda» voa até a mão de A
const D_BAL = 14.17, BAL_C = Wc(REP, 592, 818, D_BAL);
const MAO_A = naImg(REP, "q-a-devolve", A_R, D_R, 656 / 801, 548 / 1383);
const papelBal = (d: number, extra: Partial<Layer>) => Hw(<div style={{ position: "relative", width: HL_W, height: HL_H, transform: "perspective(900px) rotateX(58deg) rotate(-12deg)", transformOrigin: "50% 60%" }}>{HOL1}</div>,
  Wc(REP, 592, 818, d), d, pw(REP, 84, d), pw(REP, 84, d) * (HL_H / HL_W), HL_W, HL_H, extra);
const HOL_BAL = papelBal(D_BAL, { to: T_VOO });
// fica na mão de A (por cima da folha lisa da pose q-a-devolve) até E pegar o papel em F_HOL
const HOL_VOO = papelBal(D_R - 0.05, { from: T_VOO, to: F_HOL,
  mv: mvW(D_R - 0.05, (tt) => { const u = outC(lin(tt, T_VOO, T_MAO)); return { dx: (MAO_A[0] - BAL_C[0]) * u, dy: (MAO_A[1] - BAL_C[1]) * u - 50 * Math.sin(Math.PI * u), rot: -30 * u }; }) });
const PE = papelDeE(REP, E_R, D_R, { from: F_HOL });
// a escadinha por cima das linhas cinzas do papel (projeto do papel: x 30–510, y 575–745)
const DEGRAU = Hw(<Degrau em={T_CARA} />, noPapel(PE.C, PE.hw, 270, 660), D_R - 0.05, PE.hw * (480 / HL_H), PE.hw * (170 / HL_H), 480, 170, { from: F_HOL });
// câmeras: os três (A, E, C); E e a placa; C e a placa; A e E; o papel; o mergulho no papel
const R_A = rosto(REP, "a-pergunta", A_R, D_R), R_E = rosto(REP, "e-volante", E_R, D_R), R_C = rosto(REP, "c-celular", C_R, D_R);   // R_E: a mira da câmera ficou a de antes (E agora em e-conta)
const meio = (a: V2, b: V2): V2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const Z_3 = 0.5, C_3 = mira(meio(R_A, R_C), D_R, Z_3, 0.5, 0.5);
const Z_PE = 2.4, C_PE = mira(R_E, D_R, Z_PE, 0.5, 0.52);
const Z_PC = 2.5, C_PC = mira(R_C, D_R, Z_PC, 0.5, 0.52);
// z 5,8: a fatia da frente (as cadeiras, d 6) fica atrás da câmera e não vira mancha desfocada na tela
const Z_AE = 5.8, C_AE = mira(meio(R_A, R_E), D_R, Z_AE, 0.5, 0.4);
const Z_HL = zPapel(PE.hw, D_R, 800), C_HL = mira(noPapel(PE.C, PE.hw, HL_W / 2, HL_H / 2), D_R, Z_HL, 0.5, 0.42);
const Z_MR = zPapel(PE.hw, D_R, ALTO_M), C_MR = noPapel(PE.C, PE.hw, MX, MY);
const camB: Key[] = [
  KR(T_AB - 0.08, soma(C_3, [-520, 0]), Z_3 - 0.2, -3),
  KR(T_AB + 0.4, C_3, Z_3, 0, "o"),                                // os três, as placas apagadas, o holerite no balcão
  KR(T_HORAS - 0.1, soma(C_3, [8, -6]), Z_3 + 0.25, 0, "l"),
  KR(T_VOCE11 + 0.2, C_PE, Z_PE, 0, "io"),                          // «você e o patrão»: E e a placa
  KR(T_CONG - 0.28, soma(C_PE, [10, -4]), Z_PE + 0.1, 0, "l"),
  KR(T_CONG + 0.1, C_PC, Z_PC, 0, "o"),                             // «Congresso»: C e a placa
  KR(T_VOO, soma(C_PC, [6, 0]), Z_PC + 0.1, 0, "l"),
  KR(T_MAO + 0.15, C_AE, Z_AE, 0, "io"),                            // «Guarda esse holerite»: segue o papel até A, que o devolve a E
  KR(F_HOL + 0.05, soma(C_AE, [8, -4]), Z_AE + 0.15, 0, "l"),
  K(T_PRO + 0.5, C_HL, Z_HL, 0, "io"),                              // «Pro seu patrão»: o papel nas mãos de E
  K(T_PARTIR - 0.02, soma(C_HL, [4, -6]), Z_HL + 0.35, 0, "l"),
  K(T_BC, C_MR, Z_MR, 0, "i"),                                      // «a partir de»: mergulho no papel
];
const sB: Shot = {
  a: T_AB, b: T_BC, fade: 0, cam: camB, hits: [T_CONG, T_CARA], tone: "url(#c4b)",
  focus: (tt) => (tt < T_PRO ? D_R : D_R - 0.03),
  atmos: { poeira: 16, seed: 442, raios: { x: 0.12, ang: 18, cor: "rgba(190,215,255,.4)", forca: 0.35 } },
  layers: [fonteL("c4b", camB, (tt) => sino(tt, T_AB - 1, T_AB, T_AB + 0.35, 46)), ...fundo(REP), HOL_BAL, HOL_VOO, placaE, placaC, narR, eR, cR, PE.L, DEGRAU],
};

// =====================================================================================================================
// C · a rua do bairro (T_BC → FIM4): sai de dentro do papel e recua até o quadro 0 do filme (o LACO do capítulo 1)
// =====================================================================================================================
// O plano usa o relógio do capítulo 1 (clock = t − T_LAST): no último quadro do filme as camadas estão no tempo 0, o do
// quadro 0 (o carimbo «42 h» descendo). As camadas HTML do capítulo 1 leem o quadro do Remotion: vão atrasadas pelo Freeze.
// A câmera entra no trecho de câmera que abre o filme (chaves de −0,49 s e 0,35 s do capítulo 1) deslocado para T_LAST.
const N_LAST = Math.round(FIM4 * FPS) - 1, T_LAST = N_LAST / FPS;
const Atrasa: React.FC<{ children: React.ReactNode }> = ({ children }) => <Freeze frame={useCurrentFrame() - N_LAST}>{children}</Freeze>;
const L1 = LACO.s1.layers.filter((L) => !ehFiltro(L)).map((L) => (L.html ? { ...L, html: <Atrasa>{L.html}</Atrasa> } : L));
// o papel do capítulo 1 no instante do corte (com o balanço dele nesse tempo)
const mvH = HOL1L.mv?.(T_BC - T_LAST) ?? {};
const PU_C: V2 = [((HOL1L.x + (mvH.dx ?? 0)) * HOL1L.d) / F, ((HOL1L.y + (mvH.dy ?? 0)) * HOL1L.d) / F], PU_H = (HOL1L.h * HOL1L.d) / F;
const Z_MU = zPapel(PU_H, HOL1L.d, ALTO_M), C_MU = noPapel(PU_C, PU_H, MX, MY);
const k0 = LACO.camS1;
const camC: Key[] = [
  K(T_BC, C_MU, Z_MU, 0),
  K(T_LAST + k0[1][0], [k0[1][1], k0[1][2]], k0[1][3], k0[1][4], "io"),  // sai de dentro do papel até a chave −0,49 do capítulo 1
  K(T_LAST + k0[2][0], [k0[2][1], k0[2][2]], k0[2][3], k0[2][4], k0[2][5]), // e segue o trecho dele: no último quadro, a câmera do quadro 0
];
const foco1 = (lt: number) => (typeof LACO.s1.focus === "number" ? LACO.s1.focus : LACO.s1.focus(lt));
const sC: Shot = {
  a: T_BC, b: FIM4, fade: 0, cam: camC, clock: (tt) => tt - T_LAST, focus: (tt) => foco1(tt - T_LAST), atmos: LACO.s1.atmos,
  layers: [fonteL("c4c", camC, () => 0, T_LAST), ...L1],
};

export const SHOTS: Shot[] = [sA, sB, sC];
