import { t, fim, SEC } from "./cinco-base";
// Capítulo 2 de «A 5x2 e a Gol» (Quem Paga?, em pé, filme em camadas, quarta 16/12): SEC.p4.start → SEC.p8.start (p4–p7).
// M · mesa de negociação (p4, fria): entra no ar (o capítulo 1 mergulha na página da emenda); quem narra (A) entra andando e
//     pergunta; F (a empresa, sem marca) e a representante do sindicato sobem de trás das cadeiras. «Pode,»: a urna fechada
//     com os bonés em volta brota na ponta da mesa e os dois copilotos entram. «A mesma Constituição»: a página sai do livrão
//     e voa até a câmera (art. 7º, VI), a caneta vermelha circula «salvo» (impacto). «Quem a empresa ainda precisa»: F entrega
//     o holerite inteiro «COPILOTO»; «por enquanto», a ampulheta vira. Chicote com borrão.
// R · foto real (p4, «Quem sobra trabalha metade e leva metade»): o contracheque cortado ao meio, câmera lenta entrando;
//     «COPILOTO» e «≥ 50% do salário · 1 ano» por código (impacto em «metade»). Uma meia folha desenhada cai rente à lente e
//     a câmera chicoteia para a bomba.
// Q · bomba de querosene à noite (p5–p7, laranja): A ouve a objeção; o tio B pula de baixo na frente da câmera e grita, na voz
//     dele, «Não é a 5x2, é o querosene! E ninguém foi demitido!» (poses na palavra; impacto em «querosene»; o galão
//     «QUEROSENE» acende). A assente; o painel da bomba rola de R$ 3,592 para R$ 6,742 por litro (papel da Agência Brasil).
//     O copiloto vira a escala de voo (etiqueta da Lei 13.475, art. 41). «A primeira oferta»: a folha velha «PROPOSTA 1» desliza
//     sobre a bomba; a representante do sindicato entra; «zero» (impacto); «metade parece vitória», ela ergue a meia folha.
//     Saída: o mostrador da bomba apaga e mostra a prensa (cen-divisao, z = 0, ninguém dentro): mergulho até SEC.p8.start.
// Limites de fato: a Gol não demitiu e não culpou a 5x2; nenhum logotipo; «Gol» não aparece escrito neste capítulo.
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt, FRAME, naTela } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, BG, mergulhoJanela, outC, clamp } from "./kit";
import { cena, Wc, fatias, nitido, FONT, H, useNow, lin, janelaL, DIM, asp, pxc } from "./camadas";
import type { V2, Cena } from "./camadas";
import { BALOO, pw, mira, soma, mvW, Doc, borrao, duas } from "./pix-pecas";
import BORDAS from "./bordas.json";

// =====================================================================================================================
// tempos (todos da narração; fixos só o começo e o fim)
// =====================================================================================================================
const A2 = SEC.p4.start, B2 = SEC.p8.start;
const T_PODE_Q = t("p4", "pode"), T_PODE = t("p4", "pode", 2), T_COPS = t("p4", "copilotos"), F_APROV = fim("p4", "aprovarem");
const T_CONST = t("p4", "Constituição"), T_SALVO = t("p4", "salvo"), F_COLET = fim("p4", "coletivo");
const T_QUEM = t("p4", "Quem"), T_PRECISA = t("p4", "precisa"), T_HOLER = t("p4", "holerite"), T_ENQ = t("p4", "enquanto"), F_ENQ = fim("p4", "enquanto");
const T_SOBRA = t("p4", "sobra"), T_METADE = t("p4", "metade"), F_METADE2 = fim("p4", "metade", 2);
const T_OBJ = t("p5", "objeção"), T_OUCO = t("p5", "ouço");
const T_B = SEC.p6.start, T_B52 = t("p6", "5x2"), T_BQ = t("p6", "querosene"), T_BE = t("p6", "E"), T_BDEM = t("p6", "demitido"), F_BDEM = fim("p6", "demitido");
const T_AVIAO = t("p7", "avião"), T_DOBROU = t("p7", "dobrou"), F_DOBROU = fim("p7", "dobrou"), T_VERDADE = t("p7", "verdade");
const T_COPILOTO = t("p7", "copiloto"), F_NADA = fim("p7", "nada"), T_LEI = t("p7", "lei"), F_ISSO = fim("p7", "isso");
const T_NING = t("p7", "ninguém"), F_DEM7 = fim("p7", "demitido"), T_PRIM = t("p7", "primeira"), T_SIND = t("p7", "sindicato");
const T_LIC = t("p7", "licença"), F_SAL = fim("p7", "salário"), T_PERTO = t("p7", "Perto"), T_ZERO = t("p7", "zero"), T_MET7 = t("p7", "metade");
// cortes entre os planos
const T_FOTO = F_ENQ + 0.03;          // chicote: a foto real entra no pico do borrão (≈ 34,62)
const T_BOM = T_OUCO + 0.06;          // a meia folha cruza a lente; a bomba entra (≈ 37,71)

// =====================================================================================================================
// cenas e utilitários (de mega2.tsx)
// =====================================================================================================================
const MESA = cena("cen-mesa-negociacao", [40, 28.37, 13.27, 9.26, 6.0], 1024, 1536);
const BOM = cena("cen-bomba-querosene", [40, 40, 15.34, 9.22, 6.0], 1024, 1536);
const DIV = cena("cen-divisao", [40, 36.85, 22.32, 13.87, 6.0], 1024, 1536);
const FOTO = cena("real-holerite-tesoura", [], 1024, 1536);
const fundo = (c: Cena, tt: number): Layer[] => [...nitido(fatias(c)).map((l) => ({ ...l, to: tt })), ...fatias(c).map((l) => ({ ...l, from: tt, sharp: false }))];
const cabeEm = (c: Cena, folga = 6) => ([x, y]: V2, z: number): V2 => {
  let x0 = -1e9, x1 = 1e9, y0 = -1e9, y1 = 1e9;
  c.ds.forEach((d, i) => {
    if (i === 0 || z > d - 0.3) return;
    const b = (BORDAS as Record<string, number[]>)[`${c.nome}-p${i}`] ?? [1, 1, 1, 1];
    const hx = ((c.h * c.W) / c.H / 2) * d / F - (FRAME.W2 * (d - z)) / F, hy = (c.h / 2) * d / F - (FRAME.H2 * (d - z)) / F;
    if (b[1] > 0.02) x1 = Math.min(x1, hx - folga);
    if (b[3] > 0.02) x0 = Math.max(x0, -hx + folga);
    if (b[0] > 0.02) y0 = Math.max(y0, -hy + folga);
    if (b[2] > 0.02) y1 = Math.min(y1, hy - folga);
  });
  return [Math.max(x0, Math.min(x1, x)), Math.max(y0, Math.min(y1, y))];
};
const KC = (c: Cena) => (tt: number, p: V2, z: number, r = 0, e?: Key[5]) => K(tt, cabeEm(c)(p, z), z, r, e);
const HP = (c: Cena, el: (w: number, h: number) => React.ReactNode, px: number, py: number, d: number, pW: number, pH: number, extra: Partial<Layer> = {}) => {
  const [x, y] = Wc(c, px, py, d);
  return H(el, x, y, d, pw(c, pW, d), pw(c, pH, d), extra);
};
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const W = () => 2 * FRAME.W2, HQ = () => 2 * FRAME.H2;
const cabX = (src: string) => (DIM[src]?.head ? DIM[src].head![0] : 0.5);

type Pose = [number, string][];
const qual = (poses: Pose, tt: number) => { let s = poses[0][1]; for (const [a, n] of poses) if (tt >= a) s = n; return s; };
const gente = (c: Cena, poses: Pose, px: number, py: number, d: number, ph: number, o: Partial<Layer> & { anda?: (tt: number) => Mv } = {}): Layer => {
  const { anda, ...resto } = o;
  const P = Wc(c, px, py, d), Hh = pw(c, ph, d), fl = o.flip ? -1 : 1;
  const cab = (src: string) => -fl * (cabX(src) - 0.5) * Hh * asp(src);
  return {
    src: poses[0][1] + ".png", x: (P[0] * F) / d, y: (P[1] * F) / d, h: (Hh * F) / d, d, base: true, life: 1, shadow: true,
    swap: poses.slice(1).map(([a, n]) => [a, n + ".png"] as [number, string]),
    ...resto,
    mv: mvW(d, (tt) => { const m = anda?.(tt) ?? {}; return { ...m, dx: cab(qual(poses, tt)) + (m.dx ?? 0) }; }),
  };
};
const entra = (t0: number, t1: number, dx0: number) => (tt: number): Mv => {
  const p = lin(tt, t0, t1);
  return { dx: dx0 * (1 - outC(p)), dy: p > 0 && p < 1 ? -Math.abs(Math.sin((tt - t0) * 11)) * 16 : 0, rot: p > 0 && p < 1 ? 2.5 * Math.sin((tt - t0) * 11) : 0 };
};
const sobe = (t0: number, t1: number, dy0: number) => (tt: number): Mv => ({ dy: dy0 * (1 - outC(lin(tt, t0, t1))) });
const tela = (p: V2, d: number, c: Key): V2 => {
  const s = F / (d - c[3]);
  return [(FRAME.W2 + (p[0] - c[1]) * s) / W(), (FRAME.H2 + (p[1] - c[2]) * s) / HQ()];
};
const presa = (keys: Key[], L: Layer, path: (tt: number) => { x: number; y: number; h: number; rot?: number; o?: number }): Layer => ({
  ...L, mv: (tt: number) => {
    const c = camAt(keys, tt), s = F / (L.d - c[3]), p = path(tt);
    const wx = (p.x - FRAME.W2) / s + c[1], wy = (p.y - FRAME.H2) / s + c[2];
    return { dx: (wx * F) / L.d - L.x, dy: (wy * F) / L.d - L.y, s: p.h / (((L.h * L.d) / F) * s), rot: p.rot ?? 0, o: p.o ?? 1 };
  } });
const Filtro: React.FC<{ id: string; b: (tt: number) => number }> = ({ id, b }) => {
  const NOW = useNow(), v = Math.max(0, b(NOW));
  return (
    <svg width={1} height={1} style={{ position: "absolute", overflow: "hidden" }}>
      <filter id={id} x="-40%" y="-10%" width="180%" height="120%" colorInterpolationFilters="sRGB">
        <feGaussianBlur stdDeviation={`${v.toFixed(1)} ${(v * 0.05).toFixed(2)}`} />
      </filter>
    </svg>
  );
};
const segue = (keys: Key[], d: number) => (tt: number): Mv => { const c = camAt(keys, tt); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d }; };
const filtroL = (id: string, keys: Key[], b: (tt: number) => number): Layer => ({ html: <Filtro id={id} b={b} />, w: 1, h: 1, x: 0, y: 0, d: 60, sharp: true, mv: segue(keys, 60) });
const sino = (tt: number, a: number, b: number, c: number, pico: number) =>
  tt < a || tt > c ? 0 : tt < b ? pico * Math.sin((Math.PI / 2) * lin(tt, a, b)) : pico * Math.cos((Math.PI / 2) * lin(tt, b, c));
const poeira = (n: number, seed: number, a: number, b: number, cor = "255,240,210", ds = [5, 8, 13]): Layer[] => Array.from({ length: n }, (_, i) => {
  const d = ds[i % ds.length], r = 3 + r01(i, seed + 1) * 7, X = (2.5 * FRAME.W2 * d) / 8, Y = (2.78 * FRAME.H2 * d) / 8;
  return { html: <div style={{ width: r * 2, height: r * 2, borderRadius: "50%", background: `radial-gradient(circle, rgba(${cor},.9), rgba(${cor},0) 70%)` }} />,
    w: r * 2, h: r * 2, d, x: ((r01(i, seed + 2) - 0.5) * X * F) / d, y: ((r01(i, seed + 3) - 0.5) * Y * F) / d, from: a, to: b,
    mv: (tt) => ({ dx: Math.sin(tt * 0.4 + i) * 40, dy: -((tt * 18 + i * 37) % 300) + 150,
      o: clamp(lin(tt, a, a + 0.6)) * (1 - lin(tt, b - 0.3, b)) * (0.35 + 0.65 * Math.abs(Math.sin(tt * 0.9 + i))) }) } as Layer;
});
// quanto um retângulo da camada está dentro da faixa que se lê (10–80% da altura, bordas laterais) (mega2.tsx)
type R4 = [number, number, number, number];
const visivel = (L: Layer, keys: Key[], tt: number, r: R4 = [0, 0, 1, 1], folga = 24) => {
  const p = naTela(L, tt, camAt(keys, tt));
  if (!p) return 0;
  const w = (L.w ?? L.h) * (p.h / L.h), x0 = p.sx - w / 2, y0 = L.base ? p.sy - p.h : p.sy - p.h / 2;
  const m = Math.min(x0 + r[0] * w - 12, W() - 12 - (x0 + r[2] * w), y0 + r[1] * p.h - 0.1 * HQ(), 0.8 * HQ() - (y0 + r[3] * p.h));
  return clamp(m / folga);
};
const comVis = (keys: Key[], mk: (vis: (tt: number) => number) => Layer): Layer => {
  let L: Layer | null = null;
  L = mk((tt) => (L ? visivel(L, keys, tt) : 1));
  return L;
};
// objeto recortado (imagem) com a base no ponto (px, py) da pintura; `estilo` = transformação CSS no tempo
const Obj: React.FC<{ src: string; w: number; h: number; estilo?: (now: number) => React.CSSProperties }> = ({ src, w, h, estilo }) => {
  const NOW = useNow(), iw = h * asp(src);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <Img src={staticFile(FRAME.dir + src + ".png")} maxRetries={10} style={{ position: "absolute", left: (w - iw) / 2, top: 0, width: iw, height: h,
        filter: "drop-shadow(0 6px 5px rgba(0,0,0,.5))", ...(estilo ? estilo(NOW) : {}) }} />
    </div>
  );
};
const objP = (c: Cena, src: string, px: number, py: number, d: number, ph: number, estilo?: (now: number) => React.CSSProperties, extra: Partial<Layer> = {}) =>
  HP(c, (w, h) => <Obj src={src} w={w} h={h} estilo={estilo} />, px, py - ph / 2, d, ph * asp(src), ph, extra);
// surge com um pulo de escala (0 → 1,12 → 1)
const pula = (t0: number) => (now: number): React.CSSProperties => {
  const a = now - t0, s = a <= 0 ? 0 : a < 0.16 ? 1.12 * outC(a / 0.16) : 1 + 0.12 * Math.exp(-(a - 0.16) / 0.08) * Math.cos((a - 0.16) * 30);
  return { transform: `scale(${s})`, transformOrigin: "50% 100%" };
};

// ---------- papéis de prova: folha clara, cabeçalho, frase exata, caneta vermelha de quem narra circulando ----------
const Circulo: React.FC<{ t0: number; dur?: number; A?: number }> = ({ t0, dur = 0.5, A = 2.8 }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / dur);
  if (p <= 0) return null;
  const fi = ((200 + 360 * p) * Math.PI) / 180, rr = 1 / Math.sqrt(Math.pow(Math.sin(fi) / A, 2) + Math.pow(Math.cos(fi), 2));
  const ux = 50 + 50 * (rr * Math.sin(fi)) / A, uy = 50 - 50 * rr * Math.cos(fi);
  const mask = `conic-gradient(from 200deg, #000 ${p * 360}deg, transparent 0)`;
  return (
    <>
      <div style={{ position: "absolute", left: "-6%", top: "-22%", width: "112%", height: "144%", borderRadius: "50%", border: "7px solid #d41e1e",
        boxSizing: "border-box", transform: "rotate(-3deg)", WebkitMaskImage: mask, maskImage: mask }} />
      {p < 1 ? (
        <div style={{ position: "absolute", left: `${-6 + 1.12 * ux}%`, top: `${-22 + 1.44 * uy}%`, width: 0, height: 0 }}>
          <svg width={40} height={170} viewBox="0 0 40 170" style={{ position: "absolute", left: -6, top: -164, transform: "rotate(28deg)", transformOrigin: "6px 164px" }}>
            <polygon points="6,164 0,140 12,140" fill="#2a1a1a" />
            <rect x={0} y={20} width={14} height={120} rx={4} fill="#c81e1e" stroke="#5a0a0a" strokeWidth={2} />
            <rect x={0} y={4} width={14} height={20} rx={3} fill="#efe6cf" />
          </svg>
        </div>
      ) : null}
    </>
  );
};
const Marca: React.FC<{ t0: number; dur?: number; A?: number; children: React.ReactNode }> = ({ t0, dur, A, children }) => (
  <span style={{ position: "relative", display: "inline-block" }}>{children}<Circulo t0={t0} dur={dur} A={A} /></span>
);
const FOLHA: React.CSSProperties = { ...BALOO, boxSizing: "border-box", background: "linear-gradient(#fbf8f0, #efe9da)", borderRadius: 8, color: "#1c1a17",
  boxShadow: "0 22px 50px rgba(0,0,0,.6), inset 0 0 0 2px rgba(120,100,60,.25)" };
const VELHA: React.CSSProperties = { ...FOLHA, background: "linear-gradient(#e9dcb8, #d2c095)", color: "#2a2012", boxShadow: "0 22px 50px rgba(0,0,0,.65), inset 0 0 40px rgba(110,80,30,.45)" };
const Linhas: React.FC<{ fs: number; l: React.ReactNode[]; cor?: string }> = ({ fs, l, cor }) => (
  <div style={{ fontSize: fs, lineHeight: 1.18, color: cor }}>{l.map((x, i) => <div key={i} style={{ whiteSpace: "nowrap" }}>{x}</div>)}</div>
);
const Fio: React.FC<{ h?: number; m?: string; c?: string }> = ({ h = 4, m = "8px 0 10px", c = "#1c1a17" }) => <div style={{ height: h, background: c, margin: m }} />;
// Constituição, art. 7º, VI (Planalto)
const CF_W = 760, CF_H = 400;
const Cf7: React.FC = () => (
  <div style={{ ...FOLHA, width: CF_W, height: CF_H, padding: "16px 36px" }}>
    <div style={{ fontSize: 40, lineHeight: 1.08, textAlign: "center", whiteSpace: "nowrap" }}>CONSTITUIÇÃO FEDERAL</div>
    <div style={{ fontSize: 27, lineHeight: 1.25, textAlign: "center", whiteSpace: "nowrap", color: "#5b5446" }}>art. 7º, VI · Planalto</div>
    <Fio />
    <Linhas fs={40} l={[
      "VI - irredutibilidade do salário,",
      <><Marca t0={T_SALVO + 0.02} dur={0.45} A={2.2}>salvo</Marca> o disposto em</>,
      "convenção ou acordo coletivo;",
    ]} />
  </div>
);
// o holerite do copiloto (o mesmo papel do filme, com «COPILOTO»)
const HOL_W = 620, HOL_H = 360;
const Holerite: React.FC<{ sal: string }> = ({ sal }) => (
  <div style={{ ...FOLHA, width: HOL_W, height: HOL_H, padding: "14px 32px" }}>
    <div style={{ fontSize: 38, lineHeight: 1.1, textAlign: "center", whiteSpace: "nowrap", letterSpacing: 3 }}>HOLERITE</div>
    <Fio h={3} m="6px 0 10px" />
    <Linhas fs={36} l={["EMPREGADO: COPILOTO", "JORNADA SEMANAL: INTEIRA", <span key="s" style={{ color: "#0d6b33" }}>SALÁRIO: {sal}</span>]} />
    <div style={{ fontSize: 24, lineHeight: 1.6, color: "#5b5446", whiteSpace: "nowrap" }}>VALOR DA HORA ........ IGUAL</div>
  </div>
);
// Agência Brasil, 01/12/2026
const AB_W = 700, AB_H = 250;
const AgBr: React.FC = () => (
  <div style={{ ...FOLHA, width: AB_W, height: AB_H, padding: "14px 32px" }}>
    <div style={{ fontSize: 34, lineHeight: 1.1, textAlign: "center", whiteSpace: "nowrap" }}>AGÊNCIA BRASIL · 01/12/2026</div>
    <Fio h={3} m="7px 0 9px" />
    <Linhas fs={38} l={["«Desde março, o preço do", <>combustível subiu <Marca t0={F_DOBROU + 0.05} dur={0.45} A={2.0}>87,7%</Marca>.»</>]} />
  </div>
);
// Lei 13.475 (Lei do Aeronauta), art. 41: a etiqueta presa na escala
const LEI_W = 560, LEI_H = 130;
const Lei: React.FC = () => (
  <div style={{ ...FOLHA, width: LEI_W, height: LEI_H, padding: "10px 26px", background: "linear-gradient(#fdfbf2, #e9f4e6)", border: "4px solid #1d5a2c" }}>
    <div style={{ fontSize: 30, lineHeight: 1.15, whiteSpace: "nowrap", color: "#1d4f2c" }}>LEI 13.475 (AERONAUTA), art. 41</div>
    <div style={{ fontSize: 46, lineHeight: 1.15, whiteSpace: "nowrap" }}>176 h por mês</div>
  </div>
);
// a folha velha: a primeira oferta (Brasil em Folhas, 12/12/2026, citando o sindicato)
const PR_W = 760, PR_H = 470;
const Proposta1: React.FC = () => (
  <div style={{ ...VELHA, width: PR_W, height: PR_H, padding: "16px 34px" }}>
    <div style={{ fontSize: 48, lineHeight: 1.1, textAlign: "center", whiteSpace: "nowrap", letterSpacing: 2 }}>PROPOSTA 1</div>
    <Fio c="#2a2012" />
    <Linhas fs={40} l={["LICENÇA NÃO REMUNERADA", <>SALÁRIO: <Marca t0={T_LIC + 0.05} dur={0.5} A={2.4}>R$ 0,00</Marca></>]} />
    <Fio h={3} m="12px 0 8px" c="#6d5a3a" />
    <div style={{ fontSize: 25, lineHeight: 1.25, whiteSpace: "nowrap", color: "#4a3c26" }}>Brasil em Folhas, 12/12/2026, citando o sindicato:</div>
    <Linhas fs={28} cor="#4a3c26" l={["«a negociação busca evitar a adoção de", "licenças não remuneradas compulsórias»"]} />
  </div>
);
// papel que entra voando e sai antes de a câmera andar (mega2.tsx)
const voa = (d: number, a: number, b: number, lado: 1 | -1) => mvW(d, (tt) => {
  const q = 1 - outC(lin(tt, a, a + 0.22)), e = Math.pow(lin(tt, b, b + 0.26), 2);
  return { dx: lado * (q * 110 + e * 90), dy: q * 50 - e * 140, rot: lado * (q * 14 + e * 10), o: 1 - lin(tt, b + 0.05, b + 0.26) };
});
const papel = (keys: Key[], el: React.ReactNode, dw: number, dh: number, d: number, fy: number, a: number, b: number, lado: 1 | -1, fx = 0.5) =>
  presa(keys, { html: <Doc w={dw} h={dh} dw={dw} dh={dh}>{el}</Doc>, w: dw, h: dh, x: 0, y: 0, d, sharp: true, from: a, to: b + 0.3 }, (tt) => {
    const q = 1 - outC(lin(tt, a, a + 0.22)), e = Math.pow(lin(tt, b, b + 0.26), 2);
    return { x: fx * W() + lado * (q * 160 + e * 130), y: fy * HQ() + q * 70 - e * 200, h: dh, rot: lado * (q * 14 + e * 10), o: clamp(lin(tt, a, a + 0.05)) * (1 - lin(tt, b + 0.05, b + 0.26)) };
  });

// =====================================================================================================================
// M · MESA DE NEGOCIAÇÃO (A2 → T_FOTO)
// =====================================================================================================================
const D3 = 9.26 - 0.01, D2 = 13.27 - 0.01;
const T_A_ENTRA = A2 + 0.32, T_FS_SOBE = A2 + 0.55, T_COP_ENTRA = T_PODE - 0.1;
const aMesa = gente(MESA, [[0, "a-anda"], [T_PODE_Q - 0.02, "a-pergunta"], [T_CONST - 0.05, "a-le"], [T_SALVO - 0.25, "a-circula"], [T_QUEM - 0.03, "a-aponta"]],
  345, 1170, D3, 430, { from: T_A_ENTRA, anda: entra(T_A_ENTRA, T_A_ENTRA + 0.6, -pw(MESA, 420, D3)) });
const fMesa = gente(MESA, [[0, "f-linha"], [T_PRECISA - 0.2, "f-entrega"]], 745, 1040, D3, 410,
  { from: T_FS_SOBE, anda: entra(T_FS_SOBE, T_FS_SOBE + 0.55, pw(MESA, 360, D3)) });
const sMesa = gente(MESA, [[0, "q-sindicato-a"]], 215, 965, D2, 360,
  { from: T_FS_SOBE + 0.1, shadow: false, anda: sobe(T_FS_SOBE + 0.1, T_FS_SOBE + 0.5, pw(MESA, 260, D2)) });
const copA = gente(MESA, [[0, "q-copiloto-a"]], 612, 1195, D3, 420, { from: T_COP_ENTRA, anda: entra(T_COP_ENTRA, T_COP_ENTRA + 0.55, pw(MESA, 460, D3)) });
const copB = gente(MESA, [[0, "q-copiloto-b"]], 812, 1178, D3, 370, { from: T_COP_ENTRA + 0.12, anda: entra(T_COP_ENTRA + 0.12, T_COP_ENTRA + 0.7, pw(MESA, 420, D3)) });
// a urna fechada com três bonés em volta, na ponta da mesa
const T_URNA = T_COPS - 0.05;
const URNA = objP(MESA, "q-urna", 532, 748, D2 - 0.03, 125, pula(T_URNA), { from: T_URNA });
const BONES = [[478, 752, -14, 0.08], [590, 752, 12, 0.16], [540, 764, 4, 0.24]].map(([x, y, r, k]) =>
  objP(MESA, "q-bone-copiloto", x, y, D2 - 0.04, 48, (now) => ({ ...pula(T_URNA + k)(now), transform: `${pula(T_URNA + k)(now).transform} rotate(${r}deg)` }), { from: T_URNA + k }));
const LIVRO = objP(MESA, "q-livro-grosso", 438, 752, D2 - 0.02, 80, undefined, {});
// a ampulheta vira em «por enquanto»
const AMPU = objP(MESA, "q-ampulheta", 628, 752, D2 - 0.02, 76, (now) => {
  const p = 0.5 - 0.5 * Math.cos(Math.PI * lin(now, T_ENQ, T_ENQ + 0.4));
  return { transform: `translateY(${-Math.sin(Math.PI * p) * 18}px) rotate(${180 * p}deg)`, transformOrigin: "50% 50%" };
});
// ---------- câmera da mesa ----------
const kM = KC(MESA);
const URNA_P = Wc(MESA, 532, 690, D2), A_CAB = Wc(MESA, 345, 790, D3), F_CAB = Wc(MESA, 745, 700, D3), COP_P = Wc(MESA, 640, 860, D3);
const MEIO = Wc(MESA, 512, 760, D3);
const camM: Key[] = [
  K(A2, [0, 0], 0, 0),
  kM(T_PODE, mira(MEIO, D3, 0.7, 0.5, 0.5), 0.7, 0, "io"),                     // A entra e pergunta; F e a sindicalista sobem
  kM(F_APROV, mira(URNA_P, D2, 1.9, 0.5, 0.5), 1.9, 0.6, "o"),                   // a urna e os bonés; os copilotos entram
  kM(T_CONST + 0.1, mira(A_CAB, D3, 1.6, 0.45, 0.55), 1.6, -0.4, "io"),          // a página sai do livrão e voa até a câmera
  kM(T_SALVO, soma(mira(A_CAB, D3, 1.6, 0.45, 0.55), [14, 8]), 1.8, 0, "l"),
  kM(F_COLET, soma(mira(A_CAB, D3, 1.6, 0.45, 0.55), [24, 12]), 1.9, 0.3, "l"),
  kM(T_PRECISA + 0.1, mira(F_CAB, D3, 1.7, 0.5, 0.45), 1.7, -0.5, "io"),          // F entrega o holerite inteiro
  kM(T_ENQ - 0.05, mira(COP_P, D3, 1.9, 0.5, 0.55), 1.9, 0, "io"),              // o copiloto com o holerite; a ampulheta vira
  kM(F_ENQ - 0.12, soma(mira(COP_P, D3, 1.9, 0.5, 0.55), [10, 4]), 1.95, 0, "l"),
  kM(T_FOTO, soma(mira(COP_P, D3, 1.9, 0.5, 0.55), [-260, 0]), 1.95, -6, "i"),       // chicote
];
const CF = papel(camM, <Cf7 />, CF_W, CF_H, 5.5, 0.25, F_APROV + 0.1, F_COLET, -1);
const HOL = papel(camM, <Holerite sal="INTEIRO" />, HOL_W, HOL_H, 5.5, 0.24, T_HOLER - 0.1, F_ENQ - 0.2, 1);
const sMesaShot: Shot = {
  a: A2, b: T_FOTO, fade: 0, hits: [T_SALVO], focus: D3, cam: camM, tone: "url(#c5c2m)",
  layers: [filtroL("c5c2m", camM, (tt) => sino(tt, T_FOTO - 0.22, T_FOTO, T_FOTO + 1, 46)),
    FONT, ...fatias(MESA), ...poeira(14, 31, A2 + 0.2, T_FOTO, "210,230,255", [7, 11, 16]),
    fMesa, sMesa, LIVRO, URNA, ...BONES, AMPU, copB, copA, aMesa, CF, HOL,
  ],
};

// =====================================================================================================================
// R · A FOTO REAL (T_FOTO → T_BOM): o contracheque cortado ao meio
// =====================================================================================================================
const camR: Key[] = [
  K(T_FOTO, [170, 10], 0.15, 5),
  K(T_FOTO + 0.3, [-10, 0], 0.15, 0, "o"),
  K(T_METADE, [-4, 30], 0.75, 0, "io"),
  K(T_OBJ, [6, 40], 0.95, 0, "l"),
  K(T_BOM, [8, 120], 1.2, 0, "i"),
];
const Etq: React.FC<{ w: number; h: number; txt: string; t0: number; cor: string; fundo: string; rot: number }> = ({ w, h, txt, t0, cor, fundo, rot }) => {
  const NOW = useNow(), a = NOW - t0, s = a <= 0 ? 1.6 : 1 + 0.6 * Math.exp(-a / 0.07), o = clamp(a / 0.06);
  const fs = Math.min(h * 0.62, (w * 0.9) / (txt.length * 0.56));
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", opacity: o, transform: `scale(${s}) rotate(${rot}deg)`,
      border: `${h * 0.08}px solid ${cor}`, borderRadius: h * 0.16, background: fundo, boxSizing: "border-box" }}>
      <div style={{ ...BALOO, fontSize: fs, lineHeight: 1, color: cor, whiteSpace: "nowrap", letterSpacing: fs * 0.04 }}>{txt}</div>
    </div>
  );
};
const T_ETQ1 = T_SOBRA - 0.05, T_ETQ2 = T_METADE + 0.02;
const COPIL = HP(FOTO, (w, h) => <Etq w={w} h={h} txt="COPILOTO" t0={T_ETQ1} cor="#1d3a6b" fundo="rgba(255,255,255,.88)" rot={-6} />, 400, 395, 9.99, 270, 62, { from: T_ETQ1 });
const METADE = HP(FOTO, (w, h) => <Etq w={w} h={h} txt="≥ 50% do salário · 1 ano" t0={T_ETQ2} cor="#c81e1e" fundo="rgba(255,255,255,.9)" rot={-4} />, 525, 905, 9.99, 430, 58, { from: T_ETQ2 });
// a meia folha desenhada que cai rente à lente no corte (presa na tela, a mesma conta nos dois planos)
const MeiaFolha: React.FC = () => (
  <div style={{ ...FOLHA, width: 900, height: 560, padding: "24px 44px", clipPath: "polygon(0 0, 100% 0, 100% 92%, 80% 100%, 60% 93%, 40% 100%, 20% 93%, 0 100%)" }}>
    <div style={{ fontSize: 60, lineHeight: 1.1, letterSpacing: 4 }}>HOLERITE</div>
    <Fio h={5} />
    <Linhas fs={54} l={["EMPREGADO: COPILOTO", "JORNADA: METADE"]} />
  </div>
);
const T_CAI0 = T_BOM - 0.3, T_CAI1 = T_BOM + 0.3;
const caiPath = (tt: number) => {
  const p = lin(tt, T_CAI0, T_CAI1);
  return { x: W() * (0.42 + 0.16 * p), y: -700 + p * (HQ() + 1400), h: 1350, rot: -18 + 30 * p, o: p > 0 && p < 1 ? 1 : 0 };
};
const cai = (keys: Key[]): Layer => presa(keys, { html: <MeiaFolha />, w: 900, h: 560, x: 0, y: 0, d: 3, sharp: false, from: T_CAI0, to: T_CAI1 }, caiPath);
const sFoto: Shot = {
  a: T_FOTO, b: T_BOM, fade: 0, hits: [T_METADE], focus: 10, cam: camR, tone: "url(#c5c2r)",
  layers: [filtroL("c5c2r", camR, (tt) => sino(tt, T_FOTO - 1, T_FOTO, T_FOTO + 0.25, 46) + sino(tt, T_BOM - 0.2, T_BOM, T_BOM + 1, 30)),
    FONT, { ...BG(FOTO.nome, 10, FOTO.h, 0, FOTO.W / FOTO.H), sharp: true }, COPIL, METADE, cai(camR),
  ],
};

// =====================================================================================================================
// Q · BOMBA DE QUEROSENE (T_BOM → B2)
// =====================================================================================================================
const Q3 = 9.22 - 0.01, Q2 = 15.34 - 0.02, Q4 = 6.0 - 0.01;
// A ouve a objeção, assente, pergunta
const aBom = gente(BOM, [[0, "a-olhatras"], [F_BDEM + 0.05, "a-explica"], [T_VERDADE - 0.05, "a-tantofaz"], [T_NING - 0.03, "a-pergunta"], [T_LIC - 0.1, "a-aponta"]],
  450, 1105, Q3, 430, {});
// o tio B pula de baixo na frente da câmera e fala, na voz dele (boca e dedo na palavra), depois sai pela esquerda
const B_POSES: Pose = [[0, "q-b-objecao"], [T_B52, "b-grita"], [T_BQ - 0.12, "q-b-objecao"], [T_BQ, "b-grita"], [T_BE, "q-b-objecao"], [T_BDEM, "b-grita"], [F_BDEM + 0.1, "b-conta"]];
const FALAS = [[T_B, t("p6", "a")], [T_B52, fim("p6", "5x2")], [T_BQ, fim("p6", "querosene")], [T_BE, fim("p6", "ninguém")], [T_BDEM, F_BDEM]];
const T_B_PULA = T_B - 0.28, T_B_SAI = T_COPILOTO - 0.2;
const bBom = gente(BOM, B_POSES, 330, 1425, Q4, 800, { from: T_B_PULA, to: T_B_SAI + 0.7, anda: (tt) => {
  const p = lin(tt, T_B_PULA, T_B_PULA + 0.26), pulo = p < 1 ? (1 - outC(p)) * 520 - Math.sin(Math.PI * p) * 60 : 0;
  const fala = FALAS.some(([a, b]) => tt >= a && tt <= b) ? -Math.abs(Math.sin((tt - T_B) * 19)) * 10 : 0;
  const sai = Math.pow(lin(tt, T_B_SAI, T_B_SAI + 0.6), 2) * -900;
  return { dy: pulo + fala, dx: sai, rot: fala * 0.25 };
} });
// o galão «QUEROSENE» no pé da bomba: acende na palavra
const Galao: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), k = NOW >= T_BQ ? Math.exp(-(NOW - T_BQ) / 0.5) : 0, iw = h * asp("q-galao");
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${1 + 0.12 * k})`, transformOrigin: "50% 100%" }}>
      <Img src={staticFile(FRAME.dir + "q-galao.png")} maxRetries={10} style={{ position: "absolute", left: (w - iw) / 2, top: 0, width: iw, height: h, filter: "drop-shadow(0 6px 5px rgba(0,0,0,.6))" }} />
      <div style={{ ...BALOO, position: "absolute", left: w * 0.02, right: w * 0.02, top: h * 0.42, height: h * 0.2, background: "#f3ead2", border: `${h * 0.012}px solid #2a1a0a`,
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: h * 0.11, color: "#2a1a0a", boxShadow: `0 0 ${h * 0.3 * k}px ${h * 0.05 * k}px rgba(255,170,60,${k})` }}>QUEROSENE</div>
    </div>
  );
};
const GALAO = HP(BOM, (w, h) => <Galao w={w} h={h} />, 598, 815, Q2, 150, 130, {});
// o painel de preço em cima da bomba: rola de R$ 3,592 para R$ 6,742 por litro em «quase dobrou»
const PRECO_P = { px: 640, py: 390 }, T_ROLA0 = fim("p7", "avião") + 0.02, T_ROLA1 = F_DOBROU + 0.1;
const Preco: React.FC<{ w: number; h: number; vis: (tt: number) => number }> = ({ w, h, vis }) => {
  const NOW = useNow(), op = clamp(lin(NOW, T_PRECO, T_PRECO + 0.3)) * (NOW >= T_APAGA ? 1 : vis(NOW)) * (1 - lin(NOW, T_NING - 0.1, T_NING + 0.15) + lin(NOW, T_ZERO + 0.15, T_ZERO + 0.4)), p = 0.5 - 0.5 * Math.cos(Math.PI * lin(NOW, T_ROLA0, T_ROLA1)), v = 3.592 + (6.742 - 3.592) * p;
  const txt = v.toFixed(3).replace(".", ","), rolando = p > 0 && p < 1;
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: op }}>
      <div style={{ position: "absolute", left: w * 0.47, top: h * 0.9, width: w * 0.06, height: h * 0.9, background: "linear-gradient(90deg,#4a4038,#8a7a68,#4a4038)" }} />
      <div style={{ ...BALOO, position: "absolute", inset: 0, background: "#141210", border: `${h * 0.05}px solid #c9c2b4`, borderRadius: h * 0.08, boxSizing: "border-box",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: "0 0 40px rgba(255,150,40,.35)" }}>
        <div style={{ fontSize: h * 0.17, lineHeight: 1, color: "#f3ead2", whiteSpace: "nowrap", letterSpacing: h * 0.01 }}>QUEROSENE DE AVIAÇÃO</div>
        <div style={{ fontSize: h * 0.46, lineHeight: 1.05, color: "#ffb040", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums",
          textShadow: "0 0 18px rgba(255,150,40,.8)", filter: rolando ? "blur(1.2px)" : undefined }}>R$ {txt}</div>
        <div style={{ fontSize: h * 0.15, lineHeight: 1, color: "#f3ead2", whiteSpace: "nowrap" }}>POR LITRO</div>
      </div>
    </div>
  );
};
// a escala de voo pendurada na bomba: o copiloto a vira em «a lei do aeronauta» (atrás, cinza; na frente, as folgas verdes)
const T_VIRA = F_NADA + 0.02;
const ESCALA = objP(BOM, "q-escala-voo", 712, 800, Q2 - 0.02, 175, (now) => {
  const p = lin(now, T_VIRA, T_VIRA + 0.35), sx = Math.cos(Math.PI * (1 - p));
  return { transform: `scaleX(${sx})`, filter: p < 0.5 ? "brightness(.25) saturate(0) drop-shadow(0 6px 5px rgba(0,0,0,.5))" : "drop-shadow(0 6px 5px rgba(0,0,0,.5))" };
}, { from: T_COPILOTO - 0.4 });
const T_COP_ENTRA7 = T_COPILOTO - 0.35;
const copBom = gente(BOM, [[0, "q-copiloto-a"]], 565, 1010, Q3, 400, { from: T_COP_ENTRA7, flip: true, anda: entra(T_COP_ENTRA7, T_COP_ENTRA7 + 0.6, pw(BOM, 420, Q3)) });
// a representante do sindicato entra em «diz o sindicato» e ergue a meia folha em «metade parece vitória»
const T_SIND_ENTRA = T_SIND - 0.35;
const sBom = gente(BOM, [[0, "q-sindicato-a"], [T_MET7 - 0.04, "q-sindicato-b"]], 270, 1095, Q3, 430,
  { from: T_SIND_ENTRA, anda: entra(T_SIND_ENTRA, T_SIND_ENTRA + 0.6, -pw(BOM, 380, Q3)) });
// o mostrador da bomba apaga e mostra a prensa (a janela em pé na escala do plano seguinte)
const DISP = { px: 640, py: 386 }, D_DISP = 15.34 - 0.04, DISP_C = Wc(BOM, DISP.px, DISP.py, D_DISP), DISP_HP = 96 * pxc(BOM) * (D_DISP / 15.34);
const T_APAGA = T_MET7 + 0.1, T_MERG = fim("p7", "parece") - 0.1;
const Tela: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), o = 0.97 * outC(lin(NOW, t0, t0 + 0.35));
  return <div style={{ width: w, height: h, background: `rgba(3,6,10,${o})`, borderRadius: w * 0.05, boxShadow: `0 0 ${40 * o}px ${10 * o}px rgba(255,170,70,${0.4 * o})` }} />;
};
// ---------- câmera da bomba ----------
const kB = KC(BOM);
const A_CABB = Wc(BOM, 450, 720, Q3), B_CAB = Wc(BOM, 330, 740, Q4), PRECO_W = Wc(BOM, 640, 430, Q2), ESC_W = Wc(BOM, 680, 740, Q2);
const S_CAB = Wc(BOM, 280, 760, Q3), DISP_W = Wc(BOM, 700, 560, Q2);
const C_A = mira(A_CABB, Q3, 1.0, 0.5, 0.4);
const camB: Key[] = [
  kB(T_BOM, soma(C_A, [-260, 0]), 0.8, -6),
  kB(T_BOM + 0.3, C_A, 1.0, 0, "o"),                                            // chicote: A olha para trás
  kB(T_B + 0.15, mira(B_CAB, Q4, 0.9, 0.48, 0.3), 0.9, 0.5, "o"),               // o tio B pula na frente da câmera
  kB(T_BQ, mira(B_CAB, Q4, 1.6, 0.5, 0.3), 1.6, -0.6, "o"),                      // «querosene!» (impacto)
  kB(F_BDEM, soma(mira(B_CAB, Q4, 1.6, 0.5, 0.3), [12, 6]), 1.75, 0, "l"),
  kB(T_AVIAO + 0.05, mira(PRECO_W, Q2, 2.4, 0.6, 0.27), 2.4, 0.4, "io"),        // A assente; o painel rola
  kB(T_VERDADE + 0.1, soma(mira(PRECO_W, Q2, 2.4, 0.6, 0.27), [-10, 8]), 2.6, 0, "l"),
  kB(T_COPILOTO + 0.35, mira(ESC_W, Q2, 2.4, 0.5, 0.4), 2.4, -0.4, "io"),       // o copiloto e a escala
  kB(F_ISSO, soma(mira(ESC_W, Q2, 2.4, 0.5, 0.4), [8, 6]), 2.7, 0, "l"),
  kB(T_PRIM + 0.2, mira(A_CABB, Q3, 1.4, 0.5, 0.55), 1.4, 0.4, "io"),           // «E ninguém demitido?» A pergunta; a folha velha
  kB(T_PERTO, soma(mira(A_CABB, Q3, 1.4, 0.5, 0.55), [-14, 6]), 1.55, 0, "l"),
  kB(T_ZERO + 0.25, mira(S_CAB, Q3, 1.8, 0.45, 0.5), 1.8, -0.4, "o"),           // a sindicalista; «zero» (impacto)
  kB(T_MERG, [-60, -109], 1.5, 0, "io"),   // ergue a meia folha; o painel apaga
];
const cB0 = camAt(camB, T_MERG);
camB.push(...mergulhoJanela(T_MERG, B2 - 0.03, [cB0[1], cB0[2]], cB0[3], DISP_C, D_DISP, DISP_HP, 9)
  .map((k, i, a) => [k[0], k[1], k[2], k[3], 1.8 * Math.sin((Math.PI * i) / (a.length - 1)), "l"] as Key));
const T_PRECO = F_BDEM + 0.08;   // o painel acende quando a voz de quem narra volta («O querosene»)
const PRECO = comVis(camB, (vis) => HP(BOM, (w, h) => <Preco w={w} h={h} vis={vis} />, PRECO_P.px, PRECO_P.py, Q2 - 0.01, 250, 118, { from: T_PRECO }));
const focoB = (tt: number) => (tt >= T_MERG ? borrao(camB, D_DISP, T_MERG, B2 - 0.03, 3)(tt) : tt < T_B ? Q3 : tt < F_BDEM ? Q4 : tt < T_NING ? 11 : Q3);
const AGBR = papel(camB, <AgBr />, AB_W, AB_H, 5.5, 0.56, F_DOBROU - 0.1, T_COPILOTO - 0.3, -1);
const LEI = papel(camB, <Lei />, LEI_W, LEI_H, 5.5, 0.585, T_LEI - 0.15, F_ISSO + 0.05, 1);
const PROP = papel(camB, <Proposta1 />, PR_W, PR_H, 5.5, 0.29, T_PRIM - 0.1, T_PERTO - 0.05, 1);
const sBomba: Shot = {
  a: T_BOM, b: B2, fade: 0, hits: [T_BQ, T_ZERO], focus: focoB, cam: camB, tone: "url(#c5c2q)",
  layers: [filtroL("c5c2q", camB, (tt) => sino(tt, T_BOM - 1, T_BOM, T_BOM + 0.3, 40)),
    FONT, ...fundo(BOM, T_MERG), ...poeira(14, 47, T_BOM, T_MERG + 0.1, "255,190,110", [6, 9, 14]),
    PRECO, ESCALA, GALAO,
    HP(BOM, (w, h) => <Tela w={w} h={h} t0={T_APAGA} />, DISP.px, DISP.py, D_DISP + 0.005, 236, 106, { from: T_APAGA, sharp: true }),
    ...duas(janelaL(DIV, [], DISP_C[0], DISP_C[1], D_DISP, DISP_HP, 9 / 16, { moldura: "nenhuma", from: T_APAGA + 0.05,
      mv: (tt) => ({ o: clamp(lin(tt, T_APAGA + 0.1, T_APAGA + 0.4)) }) }), T_MERG),
    copBom, aBom, sBom, bBom, cai(camB), AGBR, LEI, PROP,
  ],
};
void DISP_W; void F_SAL; void F_DEM7; void F_METADE2;

export const SHOTS: Shot[] = [sMesaShot, sFoto, sBomba];
export const SONDA = { camM, camR, camB, A2, B2, T_FOTO, T_BOM, DISP_C };
