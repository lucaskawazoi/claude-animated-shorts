// Trecho t6 do ep. 4 «What If You Were Born With Infinite IQ?» (filme inteiro, voz v2): «Then it gets bigger», a rachadura
// da esquina, 9 anos. 189,14 → 266,022 s (falas c01–c09). Plano visual em videos/quiet-armor-camadas/ep4/PLANO.md § 5 «t6».
//   A   189,14 → 194,15  sala do 4º ano (abre no portal do t5, [0, 0], fatias nítidas); a câmera anda até a janela; «nine»:
//                        «você» entra seco na carteira; pousa nele com a janela; atravessa o vidro (dissolução em movimento)
//   B   194,15 → 196,35  a esquina vista de cima («BUSIEST CORNER») e a câmera desce para a rua
//   C   196,35 → 209,55  a esquina no nível da rua (foto inteira: o retângulo serrado ficava rasgado entre p3 e p4): o garoto
//                        anda e para; anel no semáforo + «GREEN» (e a lâmpada verde acende); o sedã entra seco e para no
//                        retângulo; o olhar contorna o retângulo («RECTANGLE»); liga do retângulo ao semáforo
//   D1  209,55 → 213,20  de volta ao alto: anel no retângulo; ⚡ «crack» (211,80): medida ao longo da rachadura, «CRACK»
//   D2  213,20 → 216,75  👁 plano fechado do rosto (de cima, olhando a janela): «90 S» no canto do olho em «90» (215,58)
//   D3  216,75 → 226,90  alto: «NO CAR» → a fila, conta 0 → 40 «CARS» → ⚡ «nobody» (222,18): anel na rua vazia, «0»;
//                        «can't feel»: a liga do retângulo ao semáforo se parte na rachadura, «BLIND»; «90 S» piscando
//   E1  226,90 → 228,95  pelo vidro de volta à sala: o garoto com o caderno no colo
//   E2  228,95 → 231,65  o caderno de perto: três anéis (tempos, contagens, o desenho da rachadura), sem rótulo
//   E3  231,65 → 233,35  plano aberto: a professora no quadro, «Eyes on the board, please.»; ele olha a janela
//   E4  233,35 → 243,78  ela com o caderno ao lado dele (balão; vira a página 2 vezes); ⏸ o rosto seco dele; a câmera vai
//                        para a janela
//   G   243,78 → 262,66  ⚡ «suit»: corte seco para a rua, o engenheiro e o garoto; ele agacha («loop detector»); a bobina
//                        se desenha no retângulo (cartão REAL FHWA 245,2 → 251,6); o sedã para, a bobina acende e liga ao
//                        semáforo; a rachadura corta a bobina; ⚡ «half» (257,34): «+50%»; «6 YEARS»; «So how did you even
//                        spot it?»; a câmera sobe para uma janela da escola
//   H1  262,66 → 264,50  de volta à sala: câmera travada no rosto seco dele (sem rótulo)
//   H2  264,50 → 266,022 o caderno: a câmera desce e mergulha no desenho da rachadura (portal com a cozinha + o mapa);
//                        o contador gira DAY 3,287 → DAY 4,383
// Impactos: 211,80 · 222,18 · 243,78 · 257,34. Cenários: sala de aula fatiada (DS_AULA, abaixo; ../e4/comum ainda não tem
// os cenários novos), esquina de cima e esquina da rua em foto inteira. Pancadas e efeitos: ep4/efeitos-t6.json.
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { BG, BGP, CIANO, F, K, TOM, mergulho, outC } from "../kit";
import { H, PX, Wp, asp, boneco, face, lin, nitido, seca, useNow } from "../camadas";
import type { Luz, V2 } from "../camadas";
import { anel, balao, conta, liga, medida, olho, rotulo, rotuloCss } from "../pecas";
import type { CartaoReal } from "../pecas";
import type { Dia } from "../e4/dia";
import { COZ, MapaNaMesa } from "./t7"; // a costura de saída: o mapa na mesa da cozinha, como o t7 abre

export const FIM = 266.022; // o t7 abre aqui (quadro 7981)

// ---------- ajudantes (de ../e4/t3.tsx) ----------
const alt = (px: number, d: number) => (px * PX * d) / F; // tamanho em mundo de algo com px na foto, na fatia d
// câmera: põe o ponto de mundo P (profundidade d) no deslocamento o da tela, com ampliação m da camada d
const kam = (t: number, P: V2, d: number, m: number, o: V2 = [0, 0], r = 0, e?: Key[5]): Key => {
  const z = d * (1 - 1 / m);
  return K(t, [P[0] - (o[0] * (d - z)) / F, P[1] - (o[1] * (d - z)) / F], z, r, e);
};
// câmera centrada no ponto (px, py) da foto, ampliação m da fatia d
const kf = (t: number, px: number, py: number, d: number, m: number, e?: Key[5], r = 0): Key => kam(t, Wp(px, py, d), d, m, [0, 0], r, e);
// recorte posto pela tela: altura Hs (px, câmera em z = 0), o ponto ipt da imagem no ponto s da tela (desvio do centro)
type Pl = { src: string; iw: number; ih: number; d: number; Hs: number; c: V2 };
const pl = (src: string, iw: number, ih: number, d: number, Hs: number, ipt: V2, s: V2): Pl => {
  const k = Hs / ih;
  return { src, iw, ih, d, Hs, c: [s[0] - (ipt[0] - iw / 2) * k, s[1] - (ipt[1] - ih / 2) * k] };
};
const plL = (p: Pl, extra: Partial<Layer> = {}): Layer => ({ src: p.src + ".png", x: p.c[0], y: p.c[1], h: p.Hs, d: p.d, ...extra });
const isc = (p: Pl, ix: number, iy: number): V2 => { const k = p.Hs / p.ih; return [p.c[0] + (ix - p.iw / 2) * k, p.c[1] + (iy - p.ih / 2) * k]; };
const mundo = (s: V2, d: number): V2 => [(s[0] * d) / F, (s[1] * d) / F]; // ponto da tela (z = 0) → mundo na profundidade d
const ip = (p: Pl, ix: number, iy: number, d = p.d): V2 => mundo(isc(p, ix, iy), d);

// ---------- cenários ----------
const AULA = "e4-cen-sala-aula", ALTO = "e4-cen-esquina-alto", RUA = "e4-cen-esquina-rua";
// Sala de aula fatiada: p0 parede do fundo, quadro, relógio (fundo borrado à esquerda) · p1 vidraça da direita, mural, mesa da
// professora, carteiras do fundo · p2 vidraça do meio, a carteira da janela (tampo e pés), carteiras do meio · p3 a vidraça da
// esquerda, o aquecedor, a cadeira da carteira da janela e o chão de py ≈ 736–906 · p4 o pé da parede e o chão da frente.
export const DS_AULA = [18, 14.5, 12.2, 10.9, 10];
const aula = (sharp = false): Layer[] => { const L = BGP("prof/" + AULA, DS_AULA); return sharp ? nitido(L) : L; };
const foto = (nome: string): Layer[] => [BG(nome, 10)]; // esquina de cima e da rua: foto inteira em d = 10

// ---------- peças em HTML ----------
// recorte com máscara (furo) e espelho; a camada HTML do motor ancora no centro
const Recorte: React.FC<{ src: string; w: number; h: number; mask?: string; flip?: boolean }> = ({ src, w, h, mask, flip }) => (
  <div style={{ width: w, height: h, WebkitMaskImage: mask, maskImage: mask, WebkitMaskSize: "100% 100%", maskSize: "100% 100%",
    WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat" }}>
    <Img src={staticFile(`quiet/${src}.png`)} maxRetries={10} style={{ width: w, height: h, display: "block", transform: flip ? "scaleX(-1)" : undefined }} />
  </div>
);
// e4-v9-carteira veio com o fundo cinza opaco entre as pernas (≈ 13,5 mil px): furo em polígono (px da imagem 576 × 1133,
// medido pelo componente cinza conexo; a borda já inclui 2 px de folga)
const FURO = "241,710 242,718 243,726 244,734 244,742 244,750 244,758 244,766 244,774 244,782 243,790 242,798 242,806 241,814 241,822 " +
  "240,830 239,838 238,846 237,854 237,862 236,870 236,878 238,886 241,894 242,902 239,910 234,918 232,926 236,934 239,942 237,950 " +
  "237,958 234,966 234,974 235,982 235,990 236,998 238,1006 239,1014 239,1022 243,1030 244,1038 245,1046 261,1046 266,1038 278,1030 " +
  "283,1022 292,1014 295,1006 300,998 307,990 311,982 305,974 303,966 301,958 306,950 308,942 303,934 298,926 295,918 297,910 299,902 " +
  "299,894 297,886 295,878 293,870 291,862 289,854 287,846 285,838 283,830 281,822 280,814 278,806 275,798 273,790 271,782 268,774 " +
  "266,766 263,758 261,750 259,742 257,734 254,726 252,718 249,710";
const MASCARA = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 576 1133' preserveAspectRatio='none'><path fill-rule='evenodd' d='M0 0H576V1133H0Z M${FURO.split(" ").join(" L")}Z'/></svg>`)}")`;
// de pé (ou sentado) com os pés em (xw, yF) na profundidade d, altura hw
const fig = (src: string, xw: number, yF: number, d: number, hw: number, extra: Partial<Layer> = {}, mask?: string, flip?: boolean): Layer =>
  H((w, h) => <Recorte src={src} w={w} h={h} mask={mask} flip={flip} />, xw, yF - hw / 2, d, hw * asp(src), hw, { sharp: false, ...extra });

// o caderno (o recorte único e4-caderno), esticado na caixa (esmagado no colo); vira a página por um scaleX seco em cada
// instante de `vira` (0,2 s)
const Caderno: React.FC<{ w: number; h: number; vira?: number[] }> = ({ w, h, vira = [] }) => {
  const NOW = useNow();
  let sx = 1;
  for (const v of vira) { const u = (NOW - v) / 0.2; if (u >= 0 && u <= 1) sx = Math.min(sx, Math.abs(Math.cos(Math.PI * u))); }
  return <Img src={staticFile("quiet/e4-caderno.png")} maxRetries={10}
    style={{ width: w, height: h, display: "block", transform: `scaleX(${Math.max(0.04, sx).toFixed(3)})` }} />;
};
const caderno = (c: V2, d: number, ww: number, hw: number, extra: Partial<Layer> = {}, vira?: number[]): Layer =>
  H((w, h) => <Caderno w={w} h={h} vira={vira} />, c[0], c[1], d, ww, hw, { sharp: false, ...extra });

// rótulo do olhar (amarelo Anton) que entra seco e pulsa nos instantes `pulsos` (de t3), ou pisca em ciclo de `per` s
const Lbl: React.FC<{ txt: string; px: number; from: number; pulsos: number[]; per?: number }> = ({ txt, px, from, pulsos, per }) => {
  const NOW = useNow(), q = lin(NOW, from, from + 0.08);
  let s = 0.86 + 0.14 * outC(q);
  for (const p of pulsos) if (NOW >= p) s += 0.42 * Math.exp(-(NOW - p) / 0.13);
  const o = per ? (Math.floor((NOW - from) / per) % 2 === 0 ? 1 : 0.18) : 1;
  return <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%, -50%) scale(${s})`, opacity: o, ...rotuloCss(px) }}>{txt}</div>;
};
const lbl = (txt: string, p: V2, d: number, tam: number, from: number, to?: number, pulsos: number[] = [], per?: number): Layer =>
  H((w, h) => <div style={{ position: "relative", width: w, height: h }}><Lbl txt={txt} px={(tam * F) / d} from={from} pulsos={pulsos} per={per} /></div>,
    p[0], p[1], d, txt.length * 0.5 * tam + tam, tam * 1.6, { from, to });

// desenho do olhar em coordenadas de mundo (svg com viewBox de mundo, preso ao mundo na profundidade d), de t2
const brilho = (px: number) => `drop-shadow(0 0 ${px.toFixed(1)}px rgba(63,230,255,.95)) drop-shadow(0 0 ${(px * 3).toFixed(1)}px rgba(63,230,255,.4))`;
type Bx = { x0: number; y0: number; ww: number; hh: number };
const bx = (pts: V2[], m: number): Bx => {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = Math.min(...xs) - m, y0 = Math.min(...ys) - m;
  return { x0, y0, ww: Math.max(...xs) + m - x0, hh: Math.max(...ys) + m - y0 };
};
const svgMundo = (b: Bx, d: number, esp: number, el: React.ReactNode, from?: number, to?: number, glow = true): Layer =>
  H((w, h) => (
    <svg viewBox={`${b.x0} ${b.y0} ${b.ww} ${b.hh}`} width={w} height={h}
      style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: glow ? brilho(Math.max(1.5, ((esp * w) / b.ww) * 1.3)) : undefined }}>{el}</svg>
  ), b.x0 + b.ww / 2, b.y0 + b.hh / 2, d, b.ww, b.hh, { from, to });
const caminho = (pts: V2[], fecha = false) => `M ${pts.map((q) => `${q[0].toFixed(2)} ${q[1].toFixed(2)}`).join(" L ")}${fecha ? " Z" : ""}`;

// contorno de um polígono do chão (o retângulo serrado), desenhado em 0,3 s
const Contorno: React.FC<{ pts: V2[]; esp: number; from: number }> = ({ pts, esp, from }) => {
  const p = outC(lin(useNow(), from, from + 0.3));
  return <path d={caminho(pts, true)} stroke={CIANO} strokeWidth={esp} fill="none" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />;
};
// ponto do quadrilátero Q = [TL, TR, BR, BL] em (u, v) ∈ [0, 1]² (interpolação bilinear: segue a perspectiva da foto)
const bil = (Q: V2[], u: number, v: number): V2 => {
  const [a, b, c, e] = Q, t: V2 = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], s: V2 = [e[0] + (c[0] - e[0]) * u, e[1] + (c[1] - e[1]) * u];
  return [t[0] + (s[0] - t[0]) * v, t[1] + (s[1] - t[1]) * v];
};
// a bobina de fio: espiral retangular achatada dentro do retângulo (n voltas)
const espiral = (Q: V2[], n = 4, e0 = 0.1, de = 0.085): V2[] => {
  const pts: V2[] = [bil(Q, e0, e0)];
  for (let i = 0; i < n; i++) { const e = e0 + i * de; pts.push(bil(Q, 1 - e, e), bil(Q, 1 - e, 1 - e), bil(Q, e, 1 - e), bil(Q, e, e + de)); }
  return pts;
};
// a bobina se desenha em 0,6 s; acende (traço mais grosso, miolo claro) quando o carro para; apaga na quebra
const Bobina: React.FC<{ pts: V2[]; esp: number; from: number; aceso: number; quebra: number }> = ({ pts, esp, from, aceso, quebra }) => {
  const NOW = useNow(), p = outC(lin(NOW, from, from + 0.6)), lig = NOW >= aceso && NOW < quebra, morto = lin(NOW, quebra, quebra + 0.3);
  const flash = NOW >= aceso ? Math.exp(-(NOW - aceso) / 0.25) : 0;
  const d = caminho(pts);
  return (
    <g opacity={1 - 0.72 * morto}>
      <path d={d} stroke={CIANO} strokeWidth={esp * (lig ? 1.5 + flash : 1)} fill="none" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
      {lig ? <path d={d} stroke="#eaffff" strokeWidth={esp * 0.5} fill="none" strokeLinejoin="round" opacity={0.6 + 0.4 * flash} /> : null}
    </g>
  );
};
// a rachadura abrindo por cima da bobina: traço escuro (cor do asfalto rachado) desenhado em 0,15 s, sem brilho
const Racha: React.FC<{ pts: V2[]; esp: number; from: number }> = ({ pts, esp, from }) => {
  const p = outC(lin(useNow(), from, from + 0.15));
  return <path d={caminho(pts)} stroke="rgba(32,30,28,.96)" strokeWidth={esp} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />;
};
// liga que se parte: tracejado de a a b com o ponto de luz andando; na quebra abre um vão no ponto c (fração f) e o trecho
// depois do vão apaga; o ponto de luz passa a morrer no vão
const LigaQ: React.FC<{ a: V2; b: V2; esp: number; from: number; quebra: number; f: number }> = ({ a, b, esp, from, quebra, f }) => {
  const NOW = useNow(), p = outC(lin(NOW, from, from + 0.3)), L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const at = (u: number): V2 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
  const g = outC(lin(NOW, quebra, quebra + 0.15)) * 0.05, apaga = lin(NOW, quebra, quebra + 0.45);
  const fim = Math.min(p, NOW >= quebra ? f - g : 1), ini2 = f + g;
  const tr = (u0: number, u1: number, o = 1) => u1 > u0 ? <path d={caminho([at(u0), at(u1)])} stroke={CIANO} strokeWidth={esp} fill="none" opacity={o}
    strokeDasharray={`${L * 0.035} ${L * 0.025}`} /> : null;
  const cyc = ((NOW - from - 0.3) / 0.7) % 1, u = p >= 1 ? (NOW >= quebra ? cyc * f : cyc) : -1;
  return (<>
    {tr(0, fim)}
    {NOW >= quebra ? tr(ini2, 1, 1 - 0.85 * apaga) : null}
    <circle cx={a[0]} cy={a[1]} r={esp * 1.6} fill={CIANO} />
    {p >= 1 ? <circle cx={b[0]} cy={b[1]} r={esp * 1.6} fill={CIANO} opacity={1 - 0.85 * apaga} /> : null}
    {u >= 0 ? <circle cx={at(u)[0]} cy={at(u)[1]} r={esp * 2.2} fill="#eaffff" /> : null}
  </>);
};
// a lâmpada do semáforo que acende (peça do mundo: brilho redondo por cima da lâmpada da foto)
const Lampada: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const q = lin(useNow(), from, from + 0.08);
  if (q <= 0) return null;
  return <div style={{ width: w, height: h, borderRadius: "50%", opacity: q,
    background: "radial-gradient(circle, rgba(225,255,235,.98) 0, rgba(70,255,150,.92) 26%, rgba(40,235,120,.45) 50%, rgba(40,235,120,0) 72%)" }} />;
};

// ---------- a saída: o desenho da rachadura no caderno vira o portal da cozinha com o mapa (t7 abre aí) ----------
// O 1º quadro do t7 é a cozinha em fatias nítidas com o mapa deitado no tampo ENTRE p2 e p3 (a cadeira da frente tapa o meio
// dele), câmera [0, 0]. O portal desenha a mesma coisa numa caixa 1,5 : 1: as fatias p0–p2, o <MapaNaMesa /> exportado pelo
// t7 e as fatias p3–p4 (com a câmera em z = 0 as fatias coincidem com a foto). Começa recortado para dentro do retângulo
// desenhado (insets ix/iy em %) e transparente; durante o mergulho abre até a borda e no fim é o 1º quadro do t7 (sem filtro).
const fatiaCoz = (i: number) => <Img key={i} src={staticFile(`quiet/prof/${COZ}-p${i}.png`)} maxRetries={10}
  style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} />;
const JanelaMapa: React.FC<{ w: number; h: number; from: number; t0: number; t1: number; ix: number; iy: number }> = ({ w, h, from, t0, t1, ix, iy }) => {
  const NOW = useNow(), a = outC(lin(NOW, t0, t1 - 0.1)), ent = lin(NOW, from, from + 0.35), fim = a >= 0.999;
  const k = h / 1024, clip = fim ? undefined : `inset(${(iy * (1 - a)).toFixed(2)}% ${(ix * (1 - a)).toFixed(2)}%)`;
  return (
    <div style={{ width: w, height: h, overflow: "hidden", position: "relative", clipPath: clip, WebkitClipPath: clip, opacity: fim ? 1 : ent }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${k})`, transformOrigin: "0 0",
        filter: fim ? undefined : `brightness(${(1 + 0.16 * (1 - a)).toFixed(3)}) saturate(${(1 + 0.18 * (1 - a)).toFixed(3)})` }}>
        {[0, 1, 2].map(fatiaCoz)}
        <MapaNaMesa />
        {[3, 4].map(fatiaCoz)}
      </div>
    </div>
  );
};

// ---------- tempos (src/quiet/e4c/palavras.json) ----------
const T0 = 189.14, T_ENTRA = 190.9, T_BUSIEST = 194.64;
const T_EVERY = 199.42, T_SIDE = 200.58, T_GREEN = 201.82, T_AFTER = 202.34, T_RECT = 204.34, T_SO = 206.38;
const T_RECT3 = 210.08, T_CRACK = 211.8, T_90 = 215.58, T_NO = 217.24, T_ALL = 218.18, T_NOBODY = 222.18;
const T_LIGHT = 222.76, T_FEEL = 223.54, T_TIMES = 229.16, T_COUNTS = 230.0, T_CRACK4 = 231.22;
const T_EYES = 231.86, T_EYES_FIM = 232.8, T_WHAT = 233.4, T_WHAT_FIM = 236.2, T_PAGE1 = 236.94, T_PAGE2 = 237.68, T_SUIT = 243.78;
const T_THATS = 244.44, T_COIL = 246.84, T_A_CAR = 248.92, T_HOW = 250.16, T_WHEN = 251.74, T_BREAKS = 252.58, T_AND8 = 255.3;
const T_HALF = 257.34, T_THIS = 258.92, T_SIX = 260.06, T_SPOT = 261.16, T_SPOT_FIM = 262.45, T_FROM = 262.66;
// cortes
const C_A1 = 189.6, C_B = 194.3, C_C = 196.35, C_D1 = 209.55, C_D2 = 213.2, C_D3 = 216.75, C_E1 = 226.9, C_E2 = 228.95,
  C_E3 = 231.65, C_E4 = 233.35, C_H2 = 264.5;

// ---------- quem está na sala ----------
const dV = DS_AULA[3] - 0.05; // a cadeira da carteira da janela é da fatia p3; quem senta fica logo à frente dela
const [VX, VY] = Wp(345, 805, dV), VH = alt(411, dV); // sentado: pés no chão (py 805), cabeça em py ≈ 450, diante da vidraça
const LUZ_AULA: Luz = { ang: 40, comp: 0.3, forca: 0.3 }; // sol da janela à esquerda: sombra para a direita
const ATM_AULA = { poeira: 6, raios: { x: 0.05, ang: -28, forca: 0.34 } };
const garoto = (extra: Partial<Layer> = {}): Layer[] => [
  boneco("e4-v9-carteira", VX, VY, dV, VH, { luz: LUZ_AULA, from: extra.from, mv: extra.mv })[0],
  fig("e4-v9-carteira", VX, VY, dV, VH, extra, MASCARA)];
// o caderno no colo dele (sobre as coxas, esmagado: visto de lado), um pouco girado
const colo = (extra: Partial<Layer> = {}): Layer => caderno(Wp(362, 614, dV - 0.01), dV - 0.01, alt(130, dV), alt(52, dV), { mv: () => ({ rot: -6 }), ...extra });

// ===== A · 189,14 → 194,15 · «Then it gets bigger. You're nine, … next to the window, right above the busiest corner» =====
const camA: Key[] = [K(T0, [0, 0], 0, 0), kf(190.7, 520, 482, dV, 1.32, "io"), kf(191.6, 432, 472, dV, 1.72, "o"),
  kf(193.2, 420, 466, dV, 1.8, "l"), kf(194.35, 292, 205, DS_AULA[2], 2.5, "io"), kf(194.6, 290, 200, DS_AULA[2], 2.6, "l")];
const voceA = garoto({ from: T_ENTRA, mv: seca(T_ENTRA, dV, alt(70, dV)) });
// o 1º plano (= o portal do t5): fatias nítidas, sem atmosfera, ninguém; o 2º só acende a atmosfera (mesma câmera)
const a0: Shot = { a: T0, b: C_A1, fade: 0, tone: TOM, focus: dV, cam: camA, layers: aula(true) };
const a1: Shot = { a: C_A1, b: C_B, fade: 0.4, tone: TOM, focus: dV, cam: camA, atmos: ATM_AULA, layers: [...aula(), ...voceA] };

// ===== B · 194,15 → 196,35 · a esquina vista de cima =====
const dA = 9.99; // o olhar e os rótulos por cima da foto
const b0: Shot = { a: C_B, b: C_C, fade: 0.4, tone: TOM, focus: 10,
  layers: [...foto(ALTO), rotulo("BUSIEST CORNER", Wp(762, 330, dA), dA, T_BUSIEST, 196.25, alt(46, dA))],
  cam: [kf(C_B, 770, 300, 10, 1.6), kf(195.0, 765, 440, 10, 1.18, "o"), kf(195.85, 755, 468, 10, 1.22, "l"), kf(196.65, 430, 640, 10, 1.75, "i")] };

// ===== C · 196,35 → 209,55 · a esquina no nível da rua =====
const dR = 9.97, dCar = 9.985, dL = 9.995; // gente · o sedã (atrás de quem está mais perto) · linhas do chão (atrás de todos)
const LUZ_RUA: Luz = { ang: 34, comp: 0.5, forca: 0.42 }; // sol baixo atrás e à esquerda: sombra para a direita e para a câmera
const [GX, GY] = Wp(165, 562, dR), GH = alt(325, dR); // o garoto na calçada da esquina, perto do poste
const anda = (t: number) => { const u = Math.min(1, Math.max(0, (t - C_C) / 1.95)); return { dx: (-alt(205, dR) * Math.pow(1 - u, 2) * F) / dR }; };
// semáforo da rua lateral: lâmpadas vermelha (306, 101), amarela (306, 132), verde (306, 162), raio ≈ 14 px da foto
const SEMAFORO = Wp(302, 132, dR), VERDE = Wp(306, 162, dR - 0.003);
// o retângulo serrado no asfalto (cantos em px da foto: TL, TR, BR, BL) e a rachadura que o atravessa
const RET_RUA: V2[] = [[480, 675], [960, 622], [1435, 770], [690, 905]].map(([x, y]) => Wp(x, y, dL));
const RACHA_RUA: V2[] = [[805, 663], [855, 690], [900, 720], [950, 748], [1000, 775], [1032, 805], [1060, 835]].map(([x, y]) => Wp(x, y, dL - 0.001));
// o sedã parado em cima do retângulo: roda da frente no chão em (1050, 715) da foto (fração 0,52 × 0,99 do recorte)
const CH = alt(400, dCar), CW = CH * asp("e4-sedan"), [CX0, CY0] = Wp(1050, 750, dCar), CX = CX0 + (0.5 - 0.52) * CW, CY = CY0 + 0.01 * CH;
// Sombra do sedã desenhada no chão pela pegada das 4 rodas (px do recorte, 1348 × 618), esticada para a câmera e para a
// direita (o sol da rua). A sombra espelhada do boneco serve para gente de pé; num carro em 3/4 ela começa abaixo dos pneus
// e o carro parece flutuar (crítico da v4, 12/12). Cantos: frente de lá, frente de lá + sol, frente de cá + sol, traseira
// de cá + sol, traseira de cá, traseira de lá (escondida atrás do carro).
const LANCADA: V2[] = [[80, 583], [150, 638], [680, 682], [1390, 566], [1320, 511], [790, 467]];
const PEGADA: V2[] = [[80, 583], [610, 627], [1320, 511], [790, 467]]; // só debaixo do carro: mais escuro (as duas se somam)
const SOMBRA_H = 0.7, SOMBRA_W = 1.3; // caixa da sombra em frações da altura e da largura do carro (cabe a pegada + o borrado)
const SombraSedan: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const ph = h / SOMBRA_H, k = ph / 618, ox = w / 2 - 674 * k, oy = h / 2 - ph; // o centro da caixa é o pé do recorte (674, 618)
  const P = (v: V2[]) => `polygon(${v.map(([x, y]) => `${(ox + x * k).toFixed(1)}px ${(oy + y * k).toFixed(1)}px`).join(", ")})`;
  return (
    <div style={{ width: w, height: h, position: "relative", filter: `blur(${(ph * 0.016).toFixed(1)}px)` }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, clipPath: P(LANCADA), background: "rgba(10,7,4,.58)" }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, clipPath: P(PEGADA), background: "rgba(10,7,4,.6)" }} />
    </div>
  );
};
const sedan = (mv: Layer["mv"], from: number, to?: number) => [
  H((w, h) => <SombraSedan w={w} h={h} />, CX, CY, dCar + 0.004, CW * SOMBRA_W, CH * SOMBRA_H, { mv, from, to, sharp: false }),
  ...boneco("e4-sedan", CX, CY, dCar, CH, { luz: null, mv, from, to })];
const T_PARA = 203.32;
const camC: Key[] = [kf(C_C, 560, 330, 10, 1.35), kf(197.3, 470, 420, 10, 1.6, "o"), kf(198.45, 452, 425, 10, 1.62, "io"),
  kf(199.35, 452, 423, 10, 1.64, "l"), kf(200.25, 470, 300, 10, 1.78, "io"), kf(202.3, 476, 302, 10, 1.82, "l"),
  kf(203.0, 885, 615, 10, 1.1, "io"), kf(205.9, 880, 620, 10, 1.14, "l"), kf(206.8, 705, 440, 10, 1.02, "io"),
  kf(208.95, 706, 442, 10, 1.05, "l"), kf(209.85, 760, 330, 10, 1.45, "i")];
const c0: Shot = { a: C_C, b: C_D1, fade: 0.5, tone: TOM, focus: 10, cam: camC, atmos: { poeira: 4 },
  layers: [...foto(RUA),
    ...boneco([[-1e9, "e4-v9-anda"], [T_EVERY, "e4-v9"]], GX, GY, dR, GH, { luz: LUZ_RUA, mv: anda }),
    anel(SEMAFORO, dR - 0.004, alt(78, dR), T_SIDE, undefined, T_AFTER + 0.3),
    H((w, h) => <Lampada w={w} h={h} from={T_GREEN} />, VERDE[0], VERDE[1], dR - 0.003, alt(44, dR), alt(44, dR), { from: T_GREEN }),
    rotulo("GREEN", Wp(415, 118, dR - 0.005), dR - 0.005, T_GREEN, T_AFTER + 0.3, alt(34, dR)),
    ...sedan(seca(T_AFTER + 0.28, dCar, alt(1300, dCar), 0, T_PARA - T_AFTER - 0.28), T_AFTER + 0.2),
    svgMundo(bx(RET_RUA, alt(10, dL)), dL, alt(4, dL), <Contorno pts={RET_RUA} esp={alt(4, dL)} from={T_RECT} />, T_RECT),
    rotulo("RECTANGLE", Wp(520, 862, dR - 0.005), dR - 0.005, T_RECT + 0.2, T_SO, alt(34, dR)),
    liga(Wp(640, 800, dL), Wp(300, 168, dL), dL, T_SO + 0.12, C_D1 + 0.3, { esp: alt(3.2, dL) })] };

// ===== D1 · 209,55 → 213,20 · «But the rectangle under your window has a crack straight across it» =====
const RET_ALTO = Wp(730, 743, dA);
const d1: Shot = { a: C_D1, b: C_D2, fade: 0.5, tone: TOM, focus: 10, hits: [T_CRACK],
  layers: [...foto(ALTO),
    anel(RET_ALTO, dA, alt(190, dA), T_RECT3, undefined, C_D2 + 0.2),
    medida(Wp(752, 676, dA - 0.002), Wp(719, 790, dA - 0.002), dA - 0.002, T_CRACK - 0.2, "CRACK", C_D2 + 0.2, { esp: alt(3, dA), tam: alt(30, dA), lado: -1 })],
  cam: [kf(C_D1, 760, 560, 10, 1.3), kf(210.15, 735, 700, 10, 1.5, "o"), kf(211.75, 733, 714, 10, 1.62, "l"), kf(213.4, 733, 720, 10, 1.72, "l")] };

// ===== D2 · 213,20 → 216,75 · 👁 «that light gives the side street a green every 90 seconds» =====
// o rosto de cima (e4-v9-rosto, 805 × 951), espelhado para olhar para a janela (à esquerda); cabeça à direita do quadro
const DN = 3.5;
const ROSTO = pl("e4-v9-rosto", 805, 951, DN, 1250, [805 * (1 - 0.537), 951 * 0.268], [200, -60]);
const OLHO_E = isc(ROSTO, 805 * (1 - 0.684), 951 * 0.36); // o olho que fica à esquerda na tela (espelhado), na tela
const d2: Shot = { a: C_D2, b: C_D3, fade: 0.3, tone: TOM, focus: DN, atmos: { poeira: 5 },
  layers: [...aula(), plL(ROSTO, { flip: true, sharp: true }), olho(mundo(OLHO_E, DN), DN, "", T_90, C_D3 + 0.2, { tam: 24 }),
    // o rótulo fica na janela desfocada, longe do rosto (texto nunca sobre o rosto)
    rotulo("90 S", mundo([OLHO_E[0] - 560, OLHO_E[1] - 140], DN), DN - 0.004, T_90, C_D3 + 0.2, 30)],
  cam: [kam(C_D2, mundo(OLHO_E, DN), DN, 1.0, OLHO_E), kam(C_D3 + 0.2, mundo(OLHO_E, DN), DN, 1.1, OLHO_E, 0, "l")] };

// ===== D3 · 216,75 → 226,90 · «Car or no car» → 40 carros → ⚡ «nobody» → «can't feel» → «changes every time» =====
const SEM_ALTO = Wp(238, 340, dA); // o semáforo do poste da esquina de baixo à esquerda (o que serve a rua lateral)
// a liga do retângulo ao semáforo cruza a rachadura em (745, 696): fração 0,172 a partir do retângulo
const LIG_A = Wp(850, 768, dA - 0.001), LIG_B = Wp(240, 335, dA - 0.001);
const d3: Shot = { a: C_D3, b: C_E1, fade: 0.3, tone: TOM, focus: 10, hits: [T_NOBODY],
  layers: [...foto(ALTO),
    rotulo("NO CAR", Wp(735, 905, dA), dA, T_NO, T_ALL, alt(36, dA)),
    conta(Wp(870, 222, dA), dA, 0, 40, 218.45, 0.85, 221.42, { tam: alt(40, dA), depois: " CARS" }),
    anel(RET_ALTO, dA, alt(170, dA), T_NOBODY - 0.25, "0", T_LIGHT, { tam: alt(70, dA) }),
    svgMundo(bx([LIG_A, LIG_B], alt(12, dA)), dA - 0.001, alt(3, dA),
      <LigaQ a={LIG_A} b={LIG_B} esp={alt(3, dA)} from={T_LIGHT + 0.1} quebra={T_FEEL} f={0.172} />, T_LIGHT + 0.1, C_E1 + 0.4),
    rotulo("BLIND", Wp(372, 288, dA), dA, T_FEEL + 0.06, 225.0, alt(36, dA)),
    lbl("90 S", Wp(372, 288, dA), dA, alt(36, dA), 225.06, C_E1 + 0.4, [], 0.33)],
  cam: [kf(C_D3, 738, 770, 10, 1.75), kf(218.15, 740, 765, 10, 1.8, "l"), kf(219.0, 860, 265, 10, 1.5, "io"), kf(221.4, 865, 268, 10, 1.55, "l"),
    kf(222.05, 735, 735, 10, 1.75, "io"), kf(222.8, 735, 737, 10, 1.78, "l"), kf(223.6, 600, 520, 10, 1.22, "io"),
    kf(226.3, 602, 520, 10, 1.26, "l"), kf(227.2, 640, 500, 10, 1.15, "o")] };

// ===== E1 · 226,90 → 228,95 · «By Friday, you've filled half a notebook»: pelo vidro de volta à sala =====
const e1: Shot = { a: C_E1, b: C_E2, fade: 0.6, tone: TOM, focus: dV, atmos: ATM_AULA, layers: [...aula(), ...garoto(), colo()],
  cam: [kf(C_E1, 292, 255, DS_AULA[2], 2.4), kf(227.9, 425, 520, dV, 1.75, "o"), kf(229.2, 432, 535, dV, 1.9, "l")] };

// ===== E2 · 228,95 → 231,65 · «with times, car counts, and a drawing of the crack»: o caderno de perto =====
// e4-caderno (1092 × 822): página da direita com tempos (pontilhado, em cima à direita), contagens (pauzinhos) e o desenho do
// retângulo rachado (686–846 × 328–456 por dentro) ao lado do semáforo desenhado
const NB = pl("e4-caderno", 1092, 822, DN, 1100, [546, 411], [0, 0]);
const dX = DN - 0.02, kN = (1100 / 822) * DN / F; // px da imagem do caderno → mundo
const e2: Shot = { a: C_E2, b: C_E3, fade: 0.35, tone: TOM, focus: DN,
  layers: [...aula(), plL(NB, { sharp: true }),
    anel(ip(NB, 930, 155, dX), dX, 95 * kN, T_TIMES - 0.05),
    anel(ip(NB, 690, 172, dX), dX, 100 * kN, T_COUNTS - 0.05),
    anel(ip(NB, 766, 392, dX), dX, 102 * kN, T_CRACK4 - 0.05)],
  cam: [kam(C_E2, ip(NB, 690, 285), DN, 1.8), kam(231.8, ip(NB, 688, 288), DN, 1.86, [0, 0], 0, "l")] };

// ===== E3 · 231,65 → 233,35 · «Eyes on the board, please.» =====
const dP = 15; // entre o quadro (p0) e a mesa dela (p1): a mesa tapa a saia, o braço aponta o quadro por cima
const [PX1, PY1] = Wp(700, 458, dP), PH1 = alt(282, dP), PCAB = face("e4-prof", PX1, PH1, PY1);
const e3: Shot = { a: C_E3, b: C_E4, fade: 0.3, tone: TOM, focus: dV, atmos: ATM_AULA,
  layers: [...aula(), ...boneco("e4-prof", PX1, PY1, dP, PH1, { luz: LUZ_AULA }), ...garoto(), colo(),
    // a ponta ao lado da cabeça, na altura do rosto: o balão cabe no quadro e não cobre o rosto
    balao("Eyes on the board, please.", [PCAB[0] + PH1 * 0.28, PCAB[1] + PH1 * 0.02], dP, T_EYES, T_EYES_FIM, "d", { tam: alt(27, dP), larg: 18 })],
  cam: [kf(C_E3, 676, 420, dV, 1.04), kf(233.5, 676, 418, dV, 1.07, "l")] };

// ===== E4 · 233,35 → 243,78 · ela pega o caderno; «reads every page, twice»; ⏸ ele seco; «calls a man in a suit» =====
const dP2 = dV - 0.002, [PX2, PY2] = Wp(585, 812, dP2), PH2 = alt(640, dP2), PCAB2 = face("e4-prof-caderno", PX2, PH2, PY2);
const e4: Shot = { a: C_E4, b: T_SUIT, fade: 0.25, tone: TOM, focus: dV, atmos: ATM_AULA,
  layers: [...aula(), ...boneco("e4-prof-caderno", PX2, PY2, dP2, PH2, { luz: LUZ_AULA }), ...garoto(),
    caderno(Wp(700, 310, dP2 - 0.01), dP2 - 0.01, alt(150, dP2), alt(113, dP2), { mv: () => ({ rot: 5 }) }, [T_PAGE1, T_PAGE2]),
    balao("And what is this, are these... traffic lights?", [PCAB2[0] - PH2 * 0.19, PCAB2[1]], dP2, T_WHAT, T_WHAT_FIM, "e",
      { tam: alt(17, dP2), larg: 18 })],
  cam: [kf(C_E4, 560, 300, dV, 1.85), kf(236.3, 570, 296, dV, 1.95, "l"), kf(236.9, 690, 320, dV, 2.4, "io"), kf(238.6, 695, 318, dV, 2.45, "l"),
    kf(239.3, 360, 470, dV, 2.4, "io"), kf(241.95, 362, 468, dV, 2.48, "l"), kf(T_SUIT, 270, 250, DS_AULA[2], 3.1, "i")] };

// ===== G · 243,78 → 262,66 · o engenheiro na esquina =====
const dE = 9.96; // mais perto que o garoto (os pés dele estão em py 866)
const [EX, EY] = Wp(670, 866, dE), EH = alt(700, dE), EHC = alt(455, dE); // de pé (1,78 m) e agachado
const ECAB = face("e4-eng-agacha", EX, EHC, EY), ECAB_P = face("e4-eng", EX, EH, EY, true);
const balE = (txt: string, a: number, b: number) =>
  balao(txt, [ECAB[0] - EHC * 0.24, ECAB[1] + EHC * 0.06], dE, a, b, "e", { tam: alt(24, dE), larg: 22 }); // à esquerda do rosto, na altura dele
const QG = RET_RUA, BOB = espiral(QG);
const T_SAI = 255.15; // o semáforo troca (o carro sai) depois de «change every time,»
const carG = (t: number) => {
  const s = seca(T_A_CAR, dCar, alt(1300, dCar), 0, 0.58)(t), u = Math.max(0, t - T_SAI);
  return { dx: s.dx - (alt(1900, dCar) * Math.pow(u / 0.7, 2) * F) / dCar };
};
const g0: Shot = { a: T_SUIT, b: T_FROM, fade: 0, tone: TOM, focus: 10, hits: [T_SUIT, T_HALF], atmos: { poeira: 4 },
  layers: [...foto(RUA),
    ...boneco("e4-v9", GX, GY, dR, GH, { luz: LUZ_RUA }),
    ...boneco("e4-eng", EX, EY, dE, EH, { flip: true, luz: LUZ_RUA, to: T_THATS }),
    ...boneco("e4-eng-agacha", EX, EY, dE, EHC, { luz: LUZ_RUA, from: T_THATS, to: T_SPOT }),
    ...boneco("e4-eng", EX, EY, dE, EH, { flip: true, luz: LUZ_RUA, from: T_SPOT }),
    ...sedan(carG, T_A_CAR - 0.05, T_SAI + 0.8),
    svgMundo(bx(QG, alt(10, dL)), dL, alt(3.4, dL), <Bobina pts={BOB} esp={alt(3.4, dL)} from={T_COIL} aceso={249.55} quebra={T_BREAKS} />, T_COIL),
    svgMundo(bx(RACHA_RUA, alt(8, dL)), dL - 0.001, alt(7, dL), <Racha pts={RACHA_RUA} esp={alt(7, dL)} from={T_BREAKS} />, T_BREAKS, undefined, false),
    liga(Wp(900, 800, dL), Wp(300, 168, dL), dL, T_HOW, T_BREAKS, { esp: alt(3.2, dL) }),
    conta(Wp(905, 330, dE - 0.01), dE - 0.01, 0, 50, T_HALF - 0.5, 0.5, T_THIS, { tam: alt(62, dE), antes: "+", depois: "%" }),
    rotulo("6 YEARS", Wp(1150, 905, dE - 0.01), dE - 0.01, T_SIX, T_SPOT, alt(40, dE)),
    balE("That's a loop detector, kid,", T_THATS, 246.2),
    balE("a coil of wire under the road.", 246.7, 248.5),
    balE("A car sitting on it is how the light knows somebody's waiting.", T_A_CAR, T_WHEN),
    balE("When one breaks, we set the light to change every time,", T_WHEN, 255.2),
    balE("and the delay at that corner can go up by...", T_AND8, T_HALF - 0.52), // sai antes do «+50%» (um texto por vez)
    balao("So how did you even spot it?", [ECAB_P[0] + EH * 0.06, ECAB_P[1] - EH * 0.08], dE, T_SPOT, T_SPOT_FIM, "d", { tam: alt(24, dE), larg: 16 })],
  cam: [kf(T_SUIT, 680, 520, 10, 1.05), kf(244.35, 680, 522, 10, 1.07, "l"),
    // m ≤ 1,3 com o centro em py ≤ 602: a cabeça do agachado (py ≈ 364), o balão à esquerda e o retângulo cabem juntos
    kf(244.9, 750, 570, 10, 1.28, "io"), kf(246.5, 752, 572, 10, 1.3, "l"),
    kf(247.2, 790, 600, 10, 1.22, "io"), kf(248.7, 792, 602, 10, 1.25, "l"),
    kf(249.5, 790, 585, 10, 1.2, "io"), kf(250.3, 700, 470, 10, 1.05, "io"), kf(251.7, 700, 470, 10, 1.07, "l"),
    kf(252.4, 785, 600, 10, 1.25, "io"), kf(254.7, 787, 602, 10, 1.29, "l"),
    kf(255.6, 700, 520, 10, 1.07, "io"), kf(258.5, 705, 520, 10, 1.1, "l"),
    kf(259.2, 860, 650, 10, 1.27, "io"), kf(260.9, 862, 650, 10, 1.3, "l"),
    kf(261.5, 590, 400, 10, 1.25, "io"), kf(262.4, 592, 398, 10, 1.27, "l"),
    kf(262.95, 1110, 215, 10, 2.2, "i")] };

// ===== H1 · 262,66 → 264,50 · «From a window, with a pencil, during fractions.» =====
const h1: Shot = { a: T_FROM, b: C_H2, fade: 0.5, tone: TOM, focus: dV, atmos: ATM_AULA, layers: [...aula(), ...garoto(), colo()],
  cam: [kf(T_FROM, 300, 260, DS_AULA[2], 2.6), kf(263.4, 372, 470, dV, 2.35, "o"), kf(264.35, 374, 474, dV, 2.4, "l"), kf(264.75, 374, 560, dV, 2.4, "i")] };

// ===== H2 · 264,50 → 266,022 · o mergulho no desenho da rachadura → a cozinha com o mapa (12 anos) =====
// portal = o miolo do retângulo desenhado (686–846 × 328–456 da imagem): caixa de 128 px de altura da imagem e 1,5 : 1
// (192 px), recortada 8,3 % de cada lado no começo. HP·D_P/1400 = 0,43.
const D_P = DN - 0.01, HP = 128 * (1100 / 822), P_PORTAL = mundo(isc(NB, 766, 392), D_P);
const T_MG = 264.9, T_CHEIO = 265.93;
const k2 = kam(T_MG, ip(NB, 766, 392), DN, 2.3, [0, 0], 0, "io");
const mg = mergulho(T_MG, T_CHEIO, [k2[1], k2[2]], k2[3], P_PORTAL, D_P, HP);
const camH2: Key[] = [kam(C_H2, ip(NB, 640, 330), DN, 2.0), k2, ...mg.slice(1), [FIM + 0.05, ...mg[mg.length - 1].slice(1)] as Key];
const h2: Shot = { a: C_H2, b: FIM + 0.05, fade: 0.3, tone: TOM, focus: DN,
  layers: [...aula(), plL(NB, { sharp: true }),
    { html: <JanelaMapa w={HP * 1.5} h={HP} from={264.95} t0={T_MG} t1={T_CHEIO} ix={8.3} iy={0} />, w: HP * 1.5, h: HP,
      x: (P_PORTAL[0] * F) / D_P, y: (P_PORTAL[1] * F) / D_P, d: D_P, sharp: true, from: T_MG }],
  cam: camH2 };

export const SHOTS: Shot[] = [a0, a1, b0, c0, d1, d2, d3, e1, e2, e3, e4, g0, h1, h2];
// a frase honesta do FATOS-completo (PLANO § 4); a foto é a fig. 5-7 do FHWA-HRT-06-139 (licença em real/e4-fhwa-laco.licenca.txt)
export const CARTOES: CartaoReal[] = [{ src: "real/e4-fhwa-laco.jpg", a: 245.2, b: 251.6, w: 470, h: 480, tam: 28,
  fonte: "FHWA, 2006: this is a loop detector, wire set in a slot sawed into the road. When one fails, the light is often set to change every cycle, and delay can rise 50% or more." }];
// DAY 3,287 (9 anos) vem do mergulho do t5 e fica até 191,5; no mergulho de saída gira até DAY 4,383 (12 anos), que o t7 segura
export const DIAS: Dia[] = [{ a: 189.06, b: 191.5, de: 3287, ate: 3287, t0: 188.0, t1: 188.5 },
  { a: 264.75, b: FIM + 0.1, de: 3287, ate: 4383, t0: T_MG, t1: 265.95 }];
