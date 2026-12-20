// ECS9 · capítulo A (0 → T_B = 34,833 s · gancho, origen, encargo), preso às palavras da voz final (palavras.json).
//   HOY   quadro 0 = hoy0() (0–6,07): a câmera entra devagar; a visitante desce a escada DE FRENTE, 9 degraus alternando
//         visita-frente-1/-2 (1,74–4,98), os pés presos ao degrau pintado (pisa: projeta o pé no chão da fatia certa);
//         pousa nela em «bajas» 5,08 → a câmera sobe à fachada e mergulha numa janela (íris sépia) → 1910
//   1910  a rua no nível da base (6,07–10,17): seta dourada subindo os degraus em «subía»; cartão real 1915; Boari na rua
//         (mira → mira-b → mira-c); «hundirse» 9,51 o prédio inteiro desce um palmo (impacto) → dissolução no mesmo lugar
//   1913  a obra parada (10,17–11,17): Boari vai embora com a mala (maleta-1/-2 alternando) → dissolução no mesmo lugar
//   1934  o palácio pronto (11,17–13,0): a multidão olha para cima; «sigue ahí abajo» a câmera desce ao chão da praça e
//         mergulha numa íris no piso → o lodo
//   LODO  (13,0–14,33): água brilhando; «abajo» 13,57 impacto suave; a mancha escura vira tinta que se espalha e mostra
//         o estúdio (portal em forma de borrão)
//   EST   o estúdio de 1904 (14,33–34,83): a janela para a cidade (pílula «CIUDAD DE MÉXICO · 1904»), Boari na prancheta
//         (faixa do nome), Porfirio Díaz aponta a planta (faixa), «1910» impacto; 18 folhas caem em pilha, contador 1 → 18;
//         «$ 4.200.000»; «Plazo: cuatro años» impacto → mergulho na folha de cima da pilha (íris com o cen-corte vazio) → B
import "./medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME } from "../vertical/motor";
import { camAt } from "./motor";
import type { Key, Layer, Mv } from "./motor";
import type { Cartao } from "./cartoes";
import type { Rotulo } from "./rotulos";
import { F, mergulhoJanela, outC, clamp } from "../vertical/kit";
import { cena, Wc, pxc, fatias, nitido, FONT, lin, Janela, useNow } from "../vertical/camadas";
import type { Cena, V2 } from "../vertical/camadas";
import { L, Hc, KV, ver, dP, mvs, aparece, PecaImg, brilho } from "./pecas";
import type { Pc, Cam } from "./pecas";
import { VIS0 } from "./quadro0";
import { OURO, T_B, U, q } from "./tempos";

// ---------- costuras internas ----------
const T_10 = q(182), T_13 = q(305), T_34 = q(335), T_LO = q(390), T_ES = q(430);

// ---------- cenas (profundidades de PECAS.md) ----------
const C10 = cena("cen-1910", [40, 40, 19.92, 17.76, 6.0], 1024, 1536);
const C13 = cena("cen-1913", [40, 30.74, 24.94, 16.98, 6.0], 1024, 1536);
const C34 = cena("cen-1934", [40, 40, 19.15, 13.06, 6.0], 1024, 1536);
const LODO = cena("cen-lodo", [40, 20.93, 11.82, 7.88, 6.0], 1024, 1536);
const EST = cena("cen-estudio", [40, 25.81, 14.05, 8.31, 6.0], 1024, 1536);
const CORTE = cena("cen-corte2", [14, 14, 14, 14, 14], 1024, 1536); // conserto 1: o corte novo (rua a ≈ 45% da altura)

// ---------- ajudantes (copiados do ECS8, capítulo A) ----------
const desf = (a: number) => (t: number) => lin(t, a + 0.1, a + 0.7);
const img = (s: string) => staticFile(FRAME.dir + (/\.(png|jpg)$/.test(s) ? s : s + ".png"));
const Faixa: React.FC<{ w: number; h: number; t: string; from: number; cor?: string; fs?: number; lado?: number }> = ({ w, h, t, from, cor = "#fff", fs = 0.6, lado = 0.3 }) => {
  const NOW = useNow(), k = 0.7 + 0.3 * outC((NOW - from) / 0.15);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "rgba(18,10,4,.88)", border: `${h * 0.06 * fs / 0.6}px solid ${OURO}`, borderRadius: h * 0.16 * Math.min(1, fs / 0.6), padding: `${h * 0.04}px ${h * lado}px 0`,
        fontFamily: "Baloo", fontSize: h * fs, lineHeight: fs < 0.6 ? 1.12 : 1.3, color: cor, whiteSpace: "pre", textAlign: "center", transform: `scale(${k})`, letterSpacing: h * 0.02 * fs / 0.6 }}>{t}</div>
    </div>
  );
};
// portal redondo (íris): nasce em t0 e abre até cobrir a janela 9:16 em t1
const Iris: React.FC<{ w: number; h: number; t0: number; t1: number; children: React.ReactNode }> = ({ w, h, t0, t1, children }) => {
  const NOW = useNow(), r = 34.8 * outC(lin(NOW, t0, t0 + 0.3)) + 36.4 * outC(lin(NOW, t1 - 0.4, t1));
  return <div style={{ width: w, height: h, clipPath: `circle(${r.toFixed(2)}% at 50% 50%)` }}>{children}</div>;
};
type Port = { alvo: V2; hp: number; d: number };
const iris = (host: Cena, [px, py]: V2, d: number, ph: number, t0: number, t1: number, nx: Cena, dentro?: React.ReactNode, sepia?: [number, number]) => {
  const [xw, yw] = Wc(host, px, py, d), hp = ph * pxc(host), w = (hp * 9) / 16;
  const layer: Layer = { html: <Iris w={w} h={hp} t0={t0} t1={t1}><Janela c={nx} figs={[]} w={w} h={hp} moldura="nenhuma" dentro={dentro} sepia={sepia} /></Iris>,
    w, h: hp, x: (xw * F) / d, y: (yw * F) / d, d, sharp: true, from: t0 };
  return { layer, alvo: [xw, yw] as V2, hp, d };
};
const mergulho = (t0: number, t1: number, de: Cam, P: Port) =>
  [KV(t0, de, 0, "io"), ...mergulhoJanela(t0, t1, [de[0], de[1]], de[2], P.alvo, P.d, P.hp).slice(1)];

// pé preso ao chão pintado: a camada fica na profundidade p.d (à frente de tudo), mas o pé cai, a cada quadro, no ponto
// (px, py) da fatia do chão em que ele pisa (df), com o tamanho que teria lá. Na câmera em z = 0 é a posição pintada exata.
type Pisa = { px: number; py: number; df: number; g: number };
const pisa = (c: Cena, p: Pc, keys: Key[], at: (t: number) => Pisa) => (t: number): Mv => {
  const k = camAt(keys, t), cx = k[1], cy = k[2], cz = k[3];
  const { px, py, df, g } = at(t), [xf, yf] = Wc(c, px, py, df), sF = F / (df - cz), sL = F / (p.d - cz), k0 = pxc(c);
  const xL = ((cx + ((xf - cx) * sF) / sL) * F) / p.d, yL = ((cy + ((yf - cy) * sF) / sL) * F) / p.d;
  return { dx: xL - (p.px - c.W / 2) * k0, dy: yL - (p.py - c.H / 2) * k0, s: (g * df) / (df - cz) / (p.d / (p.d - cz)) };
};
// sombra de contato (elipse escura suave)
const Sombra: React.FC<{ w: number; h: number }> = ({ w, h }) =>
  <div style={{ width: w, height: h, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(20,10,5,.5), rgba(20,10,5,0) 70%)" }} />;

// =====================================================================================================================
// HOY · 0 → 6,07 · «Hoy, del lado del Eje Central, la banqueta queda más arriba que Bellas Artes: para llegar, primero
// bajas. Cuando lo empezaron,» Quadro 0 = hoy0() exato (a visitante numa camada à frente de tudo dá o mesmo quadro em
// z = 0: nenhum pixel da fatia p4 cai na caixa dela). Ela desce 9 degraus de frente, alternando os dois desenhos a cada
// passo; a câmera entra, acompanha, pousa nela em «bajas» e sobe à fachada para mergulhar numa janela que mostra 1910.
// =====================================================================================================================
// Conserto 1: a escada inteira (p3 e p4) numa profundidade só (11,79). Com a p4 a 6,0, qualquer câmera que aproximasse e
// centrasse a visitante abria um degrau entre as duas fatias (a p4 deslizava 250 px da pintura sobre a p3). Em z = 0 as
// profundidades não mudam nada: o quadro 0 continua igual ao hoy0().
const HOYc = cena("cen-hoy-eje", [40, 24.56, 16.19, 11.79, 11.79], 1024, 1536);
// passos de verdade: a cada troca de desenho o pé desce UM degrau pintado (bordas dos degraus em y 1255, 1283, 1313, 1342,
// 1372, 1400; patamar em 1417), com o corpo subindo e descendo no passo. Seis degraus na janela da animação pontual
// (1,70–4,70, câmera parada), um sétimo passo até o patamar em «bajas» (5,08).
const VTS = [1.7, 2.2, 2.7, 3.2, 3.7, 4.2, 4.7, 5.08];
const VYS = [1240, 1270, 1299, 1328, 1357, 1386, 1410, 1430];
const VN = VTS.length - 1, VT0 = VTS[0], VFIM = VTS[VN];
const vx = (y: number) => 450 + 0.3 * Math.min(y - 1240, 170) + 0.25 * Math.max(0, y - 1410); // segue a diagonal da escada
const passo = (t: number) => {
  let k = 0;
  for (let i = 0; i < VN; i++) if (t >= VTS[i]) k = i;
  const u = t < VT0 ? 0 : t >= VFIM ? 1 : (t - VTS[k]) / (VTS[k + 1] - VTS[k]);
  return { k, u, andando: t >= VT0 && t < VFIM };
};
const visAt = (t: number): Pisa => {
  const { k, u, andando } = passo(t), e = u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u);
  const y = VYS[k] + (VYS[k + 1] - VYS[k]) * e;
  return { px: vx(y), py: y - (andando ? 9 * Math.sin(Math.PI * u) : 0), df: 11.79, g: 1 };
};
// desenho do momento: frente-1 parada no alto (= VIS0); a cada degrau troca (o 1º passo já é frente-2); frente-2 parada embaixo
const desenho1 = (t: number) => { const { k, andando } = passo(t); return t < VT0 ? true : andando ? k % 2 === 1 : false; };
const WIN: V2 = [640, 880]; // janela escura da fachada, entre colunas (fatia p2)
const VIS: Pc = { ...VIS0, d: 11.7 };
// 1910 no 1º quadro (o que a janela mostra): Boari na rua
const BM: Pc = { src: "boari-mira", px: 760, py: 1350, ph: 380, d: 5.95, base: true };
const WW = iris(HOYc, WIN, 16.15, 150, 5.3, T_10 - U, C10, <PecaImg p={BM} />, [5.62, 5.98]);
// conserto 1: o mergulho sai direto do enquadramento em que ela pousou (sem o giro até a janela, em que ela ficava
// cortada na borda ≈ 0,4 s): o mergulho acelera e ela sai por baixo em poucos quadros
const KP: Cam = ver(HOYc, [492, 1106], 11.79, 1.45);
// 0 → 1,70 entra devagar até ela ficar com ≈ 29% da altura; 1,70–4,70 PARADA (quase): ela no meio da escada, inteira,
// rosto entre 41% e 61% da altura (acima da legenda, abaixo da frase do gancho); 5,08 pousa nela no patamar; sobe à janela
const camHOY: Key[] = [KV(0, [0, 0, 0]), KV(VT0, ver(HOYc, [475, 1097], 11.79, 1.4), 0, "io"), KV(4.7, ver(HOYc, [477, 1099], 11.79, 1.41), 0, "l"),
  KV(5.08, ver(HOYc, [490, 1108], 11.79, 1.44), 0, "io"), KV(5.55, KP, 0, "l"),
  ...mergulho(5.55, T_10 - U, KP, WW).slice(1)];
const respira = (t: number): Mv => ({ dy: 1.5 * Math.sin(t * 1.3) * (t < VT0 || t >= VFIM ? 1 : 0) });
const ginga = (t: number): Mv => { const { k, u, andando } = passo(t); return { rot: andando ? (k % 2 ? 1.8 : -1.8) * Math.sin(Math.PI * u) : 0 }; };
const movVis = mvs(pisa(HOYc, VIS, camHOY, visAt), ginga, respira);
const sHOY = { a: 0, b: T_10, fade: 0, focus: 10, desf: () => 0,
  layers: [FONT, ...nitido(fatias(HOYc)),
    Hc(HOYc, (w, h) => <Sombra w={w} h={h} />, [VIS.px, VIS.py], 11.72, 96, 18, { mv: mvs(pisa(HOYc, { ...VIS, d: 11.72 }, camHOY, visAt), (t) => ({ o: lin(t, 0.2, 0.6) })) }),
    L(HOYc, VIS, { mv: mvs(movVis, (t) => ({ o: desenho1(t) ? 1 : 0 })) }),
    L(HOYc, { ...VIS, src: "visita-frente-2" }, { mv: mvs(movVis, (t) => ({ o: desenho1(t) ? 0 : 1 })) }),
    WW.layer],
  cam: camHOY };

// =====================================================================================================================
// 1910 · 6,07 → 10,17 · «se subía. Y no, no lo diseñaron así. El hombre que lo dibujó lo vio hundirse,» A rua no nível
// da base: seta dourada subindo os degraus em «subía»; cartão real 1915 (depois que a frase do gancho sai); a câmera
// pousa em Boari em «hombre»; «hundirse» (9,51): o prédio inteiro (fatias p0–p3) desce um palmo, a rua (p4) fica (impacto).
// =====================================================================================================================
const SUBIA = 6.29, HUNDE = 9.51;
const Seta: React.FC<{ w: number; h: number; t0: number; t1: number }> = ({ w, h, t0, t1 }) => {
  const NOW = useNow(), p = outC(lin(NOW, t0, t0 + 0.32)), o = 1 - lin(NOW, t1 - 0.25, t1);
  if (NOW < t0 || o <= 0) return null;
  return (
    <svg width={w} height={h} viewBox="0 0 100 160" style={{ overflow: "visible", opacity: o }}>
      <path d="M50 152 L50 34" fill="none" stroke="#000" strokeWidth={24} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} />
      <path d="M50 152 L50 34" fill="none" stroke={OURO} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} />
      {p > 0.85 ? <path d="M16 46 L50 6 L84 46 Z" fill={OURO} stroke="#000" strokeWidth={6} strokeLinejoin="round" /> : null}
    </svg>
  );
};
const afunda = (t: number): Mv => ({ dy: dP(C10, 44) * outC(lin(t, HUNDE, HUNDE + 0.22)) });
const K10b: Cam = ver(C10, [700, 1060], 6.0, 1.3);
// o prédio nítido enquanto ele é o assunto («se subía», o cartão); depois Boari e o prédio meio a meio («hundirse»)
const s1910 = { a: T_10, b: T_13, fade: 0, hits: [HUNDE], linhas: false, focus: (t: number) => 18.5 - 7.5 * lin(t, 8.5, 8.9), desf: desf(T_10),
  layers: [...fatias(C10).map((l, i) => (i <= 3 ? { ...l, mv: afunda } : l)),
    Hc(C10, (w, h) => <Seta w={w} h={h} t0={SUBIA} t1={7.9} />, [600, 1050], 17.7, 96, 200, { from: SUBIA, to: 7.9, mv: afunda }),
    L(C10, BM, { life: 1, shadow: true, swap: [[8.95, "boari-mira-b.png"], [9.66, "boari-mira-c.png"]] })],
  cam: [KV(T_10, [0, 0, 0]), KV(6.75, ver(C10, [560, 1000], 6.0, 1.15), 0, "io"), KV(8.3, ver(C10, [610, 1004], 6.0, 1.2), 0, "l"),
    KV(8.85, ver(C10, [735, 1105], 6.0, 1.45), 0, "io"), KV(9.48, ver(C10, [737, 1102], 6.0, 1.47), 0, "l"), KV(T_13 + 0.15, K10b, 0, "io")] };

// =====================================================================================================================
// 1913 · 10,17 → 11,17 · «se fue sin terminarlo,» Dissolução no mesmo lugar (os anos passam na mesma fachada); a cúpula
// de ferro, céu cinza; Boari vai embora para a esquerda com a mala, alternando maleta-1/-2 a cada passo.
// =====================================================================================================================
const BMA: Pc = { src: "boari-maleta-1", px: 760, py: 1350, ph: 380, d: 5.95, base: true };
const ANDA0 = 10.12, ANDA1 = 11.3, PASSO_M = 0.25;
const andaM = (t: number): Mv => { const u = lin(t, ANDA0, ANDA1), f = (t - ANDA0) / PASSO_M;
  return { dx: -dP(C13, 180) * u, dy: -dP(C13, 6) * Math.abs(Math.sin(Math.PI * f)), rot: 1.2 * Math.sin(Math.PI * f) }; };
const pe1 = (t: number) => Math.floor(Math.max(0, t - ANDA0) / PASSO_M) % 2 === 0;
const s1913 = { a: T_13, b: T_34, fade: 0.3, focus: 9.0,
  layers: [...fatias(C13),
    L(C13, BMA, { shadow: true, mv: mvs(andaM, (t) => ({ o: pe1(t) ? 1 : 0 })) }),
    L(C13, { ...BMA, src: "boari-maleta-2" }, { mv: mvs(andaM, (t) => ({ o: pe1(t) ? 0 : 1 })) })],
  cam: [KV(T_13 - 0.15, ver(C13, [700, 1060], 6.0, 1.3)), KV(T_34 + 0.15, ver(C13, [615, 1058], 6.0, 1.34), 0, "l")] };

// =====================================================================================================================
// 1934 · 11,17 → 13,0 · «y nunca lo vio abierto. Y lo que lo hundió sigue ahí abajo.» O palácio pronto, manhã: a multidão
// (de costas, ninguém de barba) olha para cima; a câmera sobe à cúpula em «abierto», desce ao chão em «hundió» e mergulha
// numa íris no piso da praça → o lodo.
// =====================================================================================================================
const MUL: Pc = { src: "multitud-1934", px: 520, py: 1330, ph: 200, d: 5.95, base: true };
const PISO: V2 = [700, 1450]; // à direita da multidão: no mergulho ela sai pela esquerda em vez de crescer na frente
const WF = iris(C34, PISO, 5.98, 80, 12.5, T_LO - U, LODO);
const KF: Cam = ver(C34, [640, 1100], 6.0, 1.42);
const s1934 = { a: T_34, b: T_LO, fade: 0.3, focus: (t: number) => 16 - 10 * lin(t, 12.45, 12.7), // o palácio nítido em «abierto»
  layers: [...fatias(C34),
    L(C34, MUL, { life: 0.6, shadow: true, mv: (t: number): Mv => ({ dy: -dP(C34, 3) * Math.max(0, Math.sin((t - 11.9) * 7)) * lin(t, 11.9, 12.0) * (1 - lin(t, 12.4, 12.5)) }) }),
    WF.layer],
  cam: [KV(T_34 - 0.15, ver(C34, [600, 1058], 6.0, 1.33)), KV(12.05, ver(C34, [580, 990], 6.0, 1.22), 0, "io"), KV(12.45, ver(C34, [578, 994], 6.0, 1.23), 0, "l"),
    KV(12.68, KF, 0, "io"), ...mergulho(12.68, T_LO - U, KF, WF).slice(1)] };

// =====================================================================================================================
// LODO · 13,0 → 14,33 · «(sigue ahí) abajo.» O lodo escuro com água brilhando; «abajo» (13,57) impacto suave; a câmera
// desce e a mancha escura vira tinta: um borrão que se espalha e mostra o estúdio de 1904.
// =====================================================================================================================
const ABAJO = 13.57;
const Borrao: React.FC<{ w: number; h: number; t0: number; t1: number; children: React.ReactNode }> = ({ w, h, t0, t1, children }) => {
  const NOW = useNow(), R = 0.36 * outC(lin(NOW, t0, t0 + 0.3)) + 0.8 * outC(lin(NOW, t1 - 0.45, t1));
  const pts = Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * 2 * Math.PI, r = R * (1 + 0.16 * Math.sin(3 * a + 1 + NOW * 2) + 0.09 * Math.sin(5 * a + NOW * 3));
    return `${(50 + 50 * r * Math.cos(a) * (h / w) * 0.75).toFixed(2)}% ${(50 + 50 * r * Math.sin(a) * 0.75).toFixed(2)}%`; });
  return <div style={{ width: w, height: h, clipPath: `polygon(${pts.join(", ")})` }}>{children}</div>;
};
// o estúdio no 1º quadro: Boari atrás da prancheta (as fatias da frente redesenhadas por cima dele)
const BOA: Pc = { src: "boari-planos", px: 300, py: 1010, ph: 560, d: 10.3, base: true, flip: true };
const EstFoto: React.FC = () => <>
  <PecaImg p={BOA} />
  {[3, 4].map((i) => <Img key={i} src={img(`prof/cen-estudio-p${i}.png`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1024, height: 1536 }} />)}
</>;
const TINTA: V2 = [540, 900];
const WI = (() => {
  const d = 11.8, [xw, yw] = Wc(LODO, TINTA[0], TINTA[1], d), hp = 120 * pxc(LODO), w = (hp * 9) / 16;
  const layer: Layer = { html: <Borrao w={w} h={hp} t0={13.78} t1={T_ES - U}><Janela c={EST} figs={[]} w={w} h={hp} moldura="nenhuma" dentro={<EstFoto />} sepia={[13.8, 14.1]} /></Borrao>,
    w, h: hp, x: (xw * F) / d, y: (yw * F) / d, d, sharp: true, from: 13.78 };
  return { layer, alvo: [xw, yw] as V2, hp, d };
})();
const KI: Cam = ver(LODO, TINTA, 11.82, 1.3);
const GLINT: [number, number, number][] = [[300, 520, 13.2], [700, 700, 13.45], [430, 860, 13.1], [820, 1080, 13.6], [250, 1200, 13.35]];
const sLODO = { a: T_LO, b: T_ES, fade: 0, hits: [ABAJO], flash: [], linhas: false, focus: 11.82, desf: desf(T_LO), tone: "brightness(1.08)",
  layers: [...fatias(LODO),
    ...GLINT.map(([x, y, t0]) => Hc(LODO, brilho("170,215,255"), [x, y], 11.6, 90, 90, { from: t0, mv: aparece(t0, 0.2) })),
    WI.layer],
  cam: [KV(T_LO, [0, 0, 0]), KV(13.6, ver(LODO, [520, 820], 11.82, 1.14), 0, "io"), KV(13.85, KI, 0, "io"), ...mergulho(13.85, T_ES - U, KI, WI).slice(1)] };

// =====================================================================================================================
// EST · 14,33 → 34,83 · origen + encargo no estúdio de Boari em 1904. Boari atrás da prancheta à esquerda (as fatias da
// mesa o cobrem da cintura para baixo); Díaz atrás da mesa à direita (a partir de 21,3, fora de quadro quando nasce).
// =====================================================================================================================
const BOARI_W = 19.14, PRES = 21.55, DIAZ_W = 22.04, MIL1910 = 25.15, DIECIOCHO = 29.04, CUATRO = 33.63;
const DIA: Pc = { src: "diaz-senala", px: 690, py: 1010, ph: 575, d: 10.6, base: true };
// 18 folhas caem em pilha no centro da mesa (a última pousa em «dieciocho»)
const TF = Array.from({ length: 18 }, (_, i) => DIECIOCHO - 0.25 - (17 - i) * 0.04);
const r01 = (i: number, s: number) => { const v = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return v - Math.floor(v); };
const Pilha: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), fw = w * 0.62, fh = (fw * 871) / 748;
  const caidas = TF.filter((a) => NOW >= a + 0.25).length;
  return (
    <div style={{ width: w, height: h, position: "relative", perspective: w * 2.2 }}>
      <div style={{ position: "absolute", left: w * 0.12, width: w * 0.76, top: h * 0.8, height: h * 0.14, borderRadius: "50%", opacity: Math.min(1, caidas / 3),
        background: "radial-gradient(ellipse, rgba(25,12,5,.55), rgba(25,12,5,0) 70%)" }} />
      {TF.map((a, i) => {
        if (NOW < a) return null;
        const u = outC(lin(NOW, a, a + 0.25)), rz = (r01(i, 1) - 0.5) * 16, ox = (r01(i, 2) - 0.5) * w * 0.08;
        return <Img key={i} src={img("obj-hoja")} maxRetries={10} style={{ position: "absolute", left: (w - fw) / 2 + ox, top: h * 0.86 - fh - i * h * 0.006 - (1 - u) * h * 0.9, width: fw, height: fh, opacity: clamp(u / 0.3),
          transformOrigin: "50% 100%", transform: `rotateX(${(24 + 50 * u).toFixed(1)}deg) rotateZ(${(rz * (0.4 + 0.6 * u) + (1 - u) * 25).toFixed(1)}deg)`,
          filter: "drop-shadow(0 2px 2px rgba(0,0,0,.35))" }} />;
      })}
    </div>
  );
};
// contador redondo que conta as folhas que já pousaram (1 → 18) e dá o soco no 18
const Conta: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), n = TF.filter((a) => NOW >= a + 0.25).length;
  if (n === 0) return null;
  const k = n === 18 ? 1 + 0.3 * (1 - outC((NOW - DIECIOCHO) / 0.22)) : 1;
  return (
    <div style={{ width: w, height: h, borderRadius: "50%", boxSizing: "border-box", background: "radial-gradient(circle at 50% 38%, #3b4046, #101215)",
      border: `${h * 0.075}px solid ${OURO}`, boxShadow: `0 0 ${h * 0.22}px rgba(255,190,60,.85), 0 ${h * 0.05}px 0 rgba(0,0,0,.5)`,
      display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k})`, opacity: 1 - lin(NOW, 29.85, 30.05) }}>
      <span style={{ fontFamily: "Baloo", fontSize: h * 0.7, lineHeight: 1, color: OURO, WebkitTextStroke: `${h * 0.035}px #000`, paintOrder: "stroke fill", marginTop: h * 0.1 }}>{n}</span>
    </div>
  );
};
// «$ 4.200.000»: 0 → 4.000.000 em «cuatro millones», → 4.200.000 em «doscientos mil», soco em «mil»
const D0 = 30.91, D1 = 31.45, D2 = 31.52, D3 = 32.02, DSAI = 32.72;
const Dinheiro: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  if (NOW < D0) return null;
  const e = (p: number) => 1 - Math.pow(1 - clamp(p), 2.2);
  const v = NOW < D2 ? 4000000 * e((NOW - D0) / (D1 - D0)) : 4000000 + 200000 * e((NOW - D2) / (D3 - D2));
  const r = Math.round(v / 10000) * 10000, txt = "$ " + String(r).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const k = NOW >= D3 ? 1 + 0.22 * (1 - clamp((NOW - D3) / 0.22)) : 1 + 0.12 * (1 - clamp((NOW - D0) / 0.18));
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(#1d140d, #2b1d12)",
      border: `${h * 0.06}px solid ${OURO}`, borderRadius: h * 0.14, boxShadow: "0 10px 26px rgba(0,0,0,.6), inset 0 0 24px rgba(0,0,0,.8)",
      transform: `scale(${k})`, opacity: 1 - lin(NOW, DSAI - 0.2, DSAI) }}>
      <span style={{ fontFamily: "Baloo", fontSize: h * 0.62, lineHeight: 1, color: OURO, WebkitTextStroke: `${h * 0.035}px #000`, paintOrder: "stroke fill",
        marginTop: h * 0.1, letterSpacing: h * 0.01, whiteSpace: "nowrap", textShadow: "0 0 20px rgba(255,200,60,.55)" }}>{txt}</span>
    </div>
  );
};
const PILHA: V2 = [490, 812]; // conserto 1: a pilha no meio do tampo (antes na beirada da frente, parecia flutuar)
const WS = iris(EST, [PILHA[0], PILHA[1] - 8], 8.15, 60, 34.05, T_B - U, CORTE);
const KS: Cam = ver(EST, [512, 772], 10, 1.005);
const sEST = { a: T_ES, b: T_B, fade: 0, hits: [MIL1910, CUATRO], linhas: false, desf: desf(T_ES),
  focus: (t: number) => (t < 17.2 ? 10.3 + 12 * (lin(t, 15.2, 15.9) - lin(t, 17.2, 17.8)) : t > 21.4 && t < 28 ? 10.6 : 10.3),
  layers: [...fatias(EST),
    L(EST, BOA, { life: 1, swap: [[15.19, "boari-planos-b.png"], [17.39, "boari-planos.png"], [BOARI_W, "boari-planos-b.png"], [PRES, "boari-mira-b.png"],
      [23.92, "boari-planos.png"], [26.55, "boari-planos-b.png"], [27.95, "boari-planos.png"], [32.85, "boari-mira-c.png"]] }),
    L(EST, DIA, { life: 1, from: 21.3, swap: [[MIL1910, "diaz-senala-b.png"], [27.27, "diaz-senala.png"], [32.76, "diaz-senala-b.png"]] }),
    Hc(EST, (w, h) => <Faixa w={w} h={h} t={"ADAMO BOARI\n40 AÑOS"} from={18.93} fs={0.3} lado={0.12} />, [300, 650], 10.2, 300, 110,
      { from: 18.93, mv: aparece(18.93, 0.001, 21.2, 0.2) }),
    Hc(EST, (w, h) => <Faixa w={w} h={h} t={"PORFIRIO DÍAZ\nPRESIDENTE"} from={DIAZ_W} fs={0.3} lado={0.12} />, [690, 655], 10.5, 310, 110,
      { from: DIAZ_W, mv: aparece(DIAZ_W, 0.001, 24.0, 0.2) }),
    Hc(EST, (w, h) => <Pilha w={w} h={h} />, [PILHA[0], PILHA[1] - 60], 8.28, 260, 240, { from: TF[0] }),
    Hc(EST, (w, h) => <Conta w={w} h={h} />, [512, 372], 9.0, 170, 170, { from: TF[0] + 0.25, to: 30.1 }),
    Hc(EST, (w, h) => <Dinheiro w={w} h={h} />, [512, 372], 9.0, 440, 112, { from: D0, to: DSAI }),
    WS.layer],
  cam: [KV(T_ES, [0, 0, 0]), KV(15.05, ver(EST, [505, 770], 8.31, 1.04), 0, "io"),
    KV(16.15, ver(EST, [512, 690], 25.81, 1.02), 0, "io"), KV(17.2, ver(EST, [518, 684], 25.81, 1.035), 0, "l"),          // a janela: a cidade
    KV(18.0, ver(EST, [330, 700], 10.3, 1.36), 0, "io"), KV(19.5, ver(EST, [324, 692], 10.3, 1.5), 0, "io"),             // Boari + faixa
    KV(20.75, ver(EST, [316, 700], 10.3, 1.56), 0, "io"), KV(21.35, ver(EST, [318, 702], 10.3, 1.58), 0, "l"),          // «el encargo de su vida» (Díaz nasce fora de quadro: m ≥ 1,54)
    KV(21.95, ver(EST, [690, 680], 10.6, 1.5), 0, "io"), KV(23.1, ver(EST, [692, 678], 10.6, 1.53), 0, "l"),            // Díaz + faixa
    KV(24.2, ver(EST, [710, 770], 8.31, 1.5), 0, "io"),                                                                 // «de mármol»: a planta
    KV(25.4, ver(EST, [700, 645], 10.6, 1.6), 0, "o"), KV(26.6, ver(EST, [698, 648], 10.6, 1.63), 0, "l"),              // «1910» (impacto)
    KV(27.95, ver(EST, [310, 690], 10.3, 1.5), 0, "io"),                                                                // Boari («Independencia»)
    KV(28.75, [0, 0, 0], 0, "io"), KV(32.62, ver(EST, [512, 772], 10, 1.03), 0, "l"),                                    // as folhas + contadores
    KV(33.3, ver(EST, [690, 670], 10.6, 1.5), 0, "io"), KV(33.95, ver(EST, [692, 668], 10.6, 1.53), 0, "l"),            // «Plazo: cuatro años»
    KV(34.2, ver(EST, [512, 772], 10, 1.0), 0, "io"), KV(34.52, KS, 0, "l"),                                   // os dois inteiros antes do mergulho (curto: saem rápido)
    ...mergulho(34.52, T_B - U, KS, WS).slice(1)] };

export const SHOTS_A = [sHOY, s1910, s1913, s1934, sLODO, sEST] as unknown as import("./motor").Shot[];
// o cartão de 1915 entra quando a frase do gancho sai (6,8): em 5,7 ele cobria «ANTES SE SUBÍA» no alto
export const CARTOES_A: Cartao[] = [
  { src: "obra-1915", a: 6.8, b: 8.42, w: 600, titulo: "FOTO REAL · 1915", rot: -2.5, lado: "e", foco: [0.5, 0.62] },
];
export const ROTULOS_A: Rotulo[] = [
  { a: 8.95, b: 10.15, txt: "LO VIO HUNDIRSE" },
  { a: 11.3, b: 12.52, txt: "NUNCA LO VIO ABIERTO" },
  { a: 13.22, b: 14.2, txt: "SIGUE AHÍ ABAJO", cor: "cinza" },
  { a: 16.2, b: 17.95, txt: "CIUDAD DE MÉXICO · 1904" },
  { a: 23.11, b: 24.32, txt: "UN TEATRO DE MÁRMOL", cor: "ouro" },
  { a: MIL1910, b: 28.05, txt: "1910 · 100 AÑOS" },
  { a: 33.1, b: 34.3, txt: "4 AÑOS" }, // conserto 1: depois do gesto de Díaz (32,76): ninguém troca enquanto o número está na tela
];
export const SHOTS = SHOTS_A; // para o confere.ts
