import { t, fim, SEC } from "./mega-base";
// Capítulo 2 de «A Mega e as bets» (Quem Paga?, em pé, filme em camadas, terça 15/12): SEC.p3.start → SEC.p7.start (p3–p6).
// Cada mergulho mais frio: repartição → máquina de divisão → rua gelada estrangeira; chicote de volta à lotérica quente.
// R · repartição (p3–p4): o painel de LED acende «GOVERNO FEDERAL»; quem narra (A) entra andando, F sobe atrás do vidro do
//     guichê 3. Em «Comitê Olímpico» uma medalha passa pendurada entre os dois; em «Quero saber» A tira o volante e, em
//     «volante» (impacto), bate o volante no balcão. «Tá na justificativa de vocês»: A aponta, F ergue o papel e ele voa até a
//     câmera (EXM nº 2569/2026, § 1); F lê «Recompor, em parte, a receita.» na voz dele (impacto) e a caneta vermelha circula
//     «recompor, em parte,». O vidro do guichê 4 apaga e mostra a máquina de divisão: mergulho.
// D · máquina de divisão (p5–p6): «ESPORTE» na caixa grande; o cano «BETS» com corrente e cadeado, que fecha em «bets» e o cano
//     escurece; F entra e gira o registro; o cano «MEGA» passa a pingar moedas na caixa do esporte (papel EXM § 3, caneta em
//     «loteria de prognósticos numéricos»); em «quem joga no outro» a câmera corre o cano para cima até a janela redonda do
//     fundo, onde se vê a fila da lotérica (impacto). «Tem estreante»: do cano «MEGA» brota um cano novo com a etiqueta
//     «EMBRATUR · ESTREIA» até um bocal; ao lado, a derivação seca do cano das bets, empoeirada, com a etiqueta «EMBRATUR»
//     (papel MP 1.407 j) 0,83% e EXM § 2 Embratur 5,60%). Uma moeda corre pelo cano novo e a câmera mergulha no bocal.
// S · rua gelada (p6, «Você aposta na lotérica da»): a moeda cola no outdoor da praia, «EMBRATUR» acende na base; dois turistas
//     de casaco, um aponta e a outra tira foto (flash); neve; chicote com borrão em «esquina».
// L · lotérica (fim do p6): o entregador (E) na fila preenche o volante e paga; o painel «MEGA DA VIRADA · MAIS DE R$ 1 BILHÃO»
//     intacto; o vidro do guichê da esquerda apaga e mostra a repartição (cen-reparticao-guiche, ninguém dentro, z = 0): o
//     mergulho enche o quadro em SEC.p7.start (portal do capítulo 3).
// Impactos: «volante», «Recompor», «outro» («estreante» fica 0,6 s depois de «outro»: vira estalo sem tremor).
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt, FRAME, naTela } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, BG, mergulhoJanela, outC, clamp } from "./kit";
import { cena, Wc, fatias, nitido, FONT, H, useNow, lin, janelaL, Janela, figP, figura, DIM, asp, pxc } from "./camadas";
import type { V2, Cena, Fig } from "./camadas";
import { BALOO, pw, mira, ponto, soma, mvW, Hw, Hz, borrao, duas } from "./pix-pecas";
import BORDAS from "./bordas.json";
import { LACO } from "./mega1";

// =====================================================================================================================
// tempos (todos da narração; fixos só o começo e o fim)
// =====================================================================================================================
const A2 = SEC.p3.start, B2 = SEC.p7.start;
const T_EU = t("p3", "eu"), T_COMITE = t("p3", "Comitê"), F_OLIMP = fim("p3", "Olímpico"), F_BETS3 = fim("p3", "bets");
const T_QUERO = t("p3", "Quero"), T_VOL = t("p3", "volante"), T_TA = t("p3", "Tá"), T_JUST = t("p3", "justificativa"), F_JUST = fim("p3", "justificativa");
const T_RECOMP = t("p4", "Recompor"), F_RECEITA4 = fim("p4", "receita");
const T_ESPORTE = t("p5", "esporte"), T_BETS5 = t("p5", "bets"), F_BETS5 = fim("p5", "bets"), T_PROIB2 = t("p5", "Proibiram", 2);
const T_MANDARAM = t("p5", "mandaram"), T_PRA5 = t("p5", "pra"), T_OUTRO = t("p5", "outro");
const T_TEM = SEC.p6.start, T_ESTREANTE = t("p6", "estreante"), T_EMBRATUR = t("p6", "Embratur"), T_TAMBEM = t("p6", "também");
const T_VOCE6 = t("p6", "Você"), T_ESQUINA = t("p6", "esquina"), T_PAGAR = t("p6", "pagar"), T_ANUNCIO = t("p6", "anúncio");
// cortes entre os planos
const T_DIV = 24.85;                 // fim do mergulho no vidro do guichê 4 (a máquina enche o quadro)
const T_RUA = T_VOCE6 - 0.86;        // fim do mergulho no bocal da Embratur (≈ 33,72)
const T_LOT = T_ESQUINA - 0.02;      // chicote: a lotérica entra no pico do borrão

// =====================================================================================================================
// cenas e utilitários
// =====================================================================================================================
const REP = cena("cen-reparticao-guiche", [40, 28.42, 19.14, 14.19, 6.0], 1024, 1536);
const DIV = cena("cen-divisao", [40, 36.85, 22.32, 13.87, 6.0], 1024, 1536);
const LOT = cena("cen-loterica", [40, 35.54, 24.98, 9.72, 6.0], 1024, 1536);
const RUA = cena("cen-rua-inverno", [], 1024, 1536);
// fatias nítidas até `tt` (o corte de entrada mostra a pintura como a janela do plano anterior); depois, com desfoque
const fundo = (c: Cena, tt: number): Layer[] => [...nitido(fatias(c)).map((l) => ({ ...l, to: tt })), ...fatias(c).map((l) => ({ ...l, from: tt, sharp: false }))];
// limites da câmera medidos nas fatias (bordas.json): cada fatia com pintura encostada num lado limita o quanto a câmera anda
// para aquele lado: |cx| ≤ 26·d + 54·z (lados) e 24·d + 96·z (cima e baixo), enquanto a fatia está na frente da câmera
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
// ponto da pintura → mundo, com tamanho (px da pintura) → [x, y, largura, altura] de mundo
const naPint = (c: Cena, px: number, py: number, d: number, pW: number, pH: number): [number, number, number, number] => {
  const [x, y] = Wc(c, px, py, d);
  return [x, y, pw(c, pW, d), pw(c, pH, d)];
};
const HP = (c: Cena, el: (w: number, h: number) => React.ReactNode, px: number, py: number, d: number, pW: number, pH: number, extra: Partial<Layer> = {}) => {
  const [x, y, ww, hh] = naPint(c, px, py, d, pW, pH);
  return H(el, x, y, d, ww, hh, extra);
};
// camada que surge em 0,4 s a partir de t0 (peças por cima da pintura logo depois de um corte de portal)
const nasce = (L: Layer, t0: number): Layer => ({ ...L, mv: (tt) => { const m = L.mv?.(tt) ?? {}; return { ...m, o: (m.o ?? 1) * clamp(lin(tt, t0, t0 + 0.4)) }; } });
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const W = () => 2 * FRAME.W2, HQ = () => 2 * FRAME.H2;

// pessoa de pé no ponto (px, py) da pintura c, na profundidade d; a troca de pose mantém a cabeça no x da âncora
type Pose = [number, string][];
const qual = (poses: Pose, tt: number) => { let s = poses[0][1]; for (const [a, n] of poses) if (tt >= a) s = n; return s; };
const gente = (c: Cena, poses: Pose, px: number, py: number, d: number, ph: number, o: Partial<Layer> & { anda?: (tt: number) => Mv } = {}): Layer => {
  const { anda, ...resto } = o;
  const P = Wc(c, px, py, d), Hh = pw(c, ph, d), fl = o.flip ? -1 : 1;
  const cab = (src: string) => -fl * (DIM[src].head![0] - 0.5) * Hh * asp(src);
  return {
    src: poses[0][1] + ".png", x: (P[0] * F) / d, y: (P[1] * F) / d, h: (Hh * F) / d, d, base: true, life: 1, shadow: true,
    swap: poses.slice(1).map(([a, n]) => [a, n + ".png"] as [number, string]),
    ...resto,
    mv: mvW(d, (tt) => { const m = anda?.(tt) ?? {}; return { ...m, dx: cab(qual(poses, tt)) + (m.dx ?? 0) }; }),
  };
};
// entra andando (dx0 de mundo até 0, com o passo) e sobe de baixo (dy0 até 0)
const entra = (t0: number, t1: number, dx0: number) => (tt: number): Mv => {
  const p = lin(tt, t0, t1);
  return { dx: dx0 * (1 - outC(p)), dy: p > 0 && p < 1 ? -Math.abs(Math.sin((tt - t0) * 11)) * 16 : 0, rot: p > 0 && p < 1 ? 2.5 * Math.sin((tt - t0) * 11) : 0 };
};
const sobe = (t0: number, t1: number, dy0: number) => (tt: number): Mv => ({ dy: dy0 * (1 - outC(lin(tt, t0, t1))) });
// fração (fx, fy) do quadro onde cai o ponto de mundo p na profundidade d, com a câmera c
const tela = (p: V2, d: number, c: Key): V2 => {
  const s = F / (d - c[3]);
  return [(FRAME.W2 + (p[0] - c[1]) * s) / W(), (FRAME.H2 + (p[1] - c[2]) * s) / HQ()];
};

// camada presa na tela: centro (x, y) em px do quadro e altura h, qualquer que seja a câmera (pix1.tsx)
const presa = (keys: Key[], L: Layer, path: (tt: number) => { x: number; y: number; h: number }): Layer => ({
  ...L, mv: (tt: number) => {
    const c = camAt(keys, tt), s = F / (L.d - c[3]), p = path(tt);
    const wx = (p.x - FRAME.W2) / s + c[1], wy = (p.y - FRAME.H2) / s + c[2];
    return { dx: (wx * F) / L.d - L.x, dy: (wy * F) / L.d - L.y, s: p.h / (((L.h * L.d) / F) * s), o: (L.mv?.(tt).o ?? 1) };
  } });
// quanto um retângulo da camada (frações da caixa) está dentro da faixa que se lê (10–80% da altura, bordas laterais)
type R4 = [number, number, number, number];
const visivel = (L: Layer, keys: Key[], tt: number, r: R4 = [0, 0, 1, 1], folga = 24) => {
  const p = naTela(L, tt, camAt(keys, tt));
  if (!p) return 0;
  const w = (L.w ?? L.h) * (p.h / L.h), x0 = p.sx - w / 2, y0 = L.base ? p.sy - p.h : p.sy - p.h / 2;
  const m = Math.min(x0 + r[0] * w - 12, W() - 12 - (x0 + r[2] * w), y0 + r[1] * p.h - 0.1 * HQ(), 0.8 * HQ() - (y0 + r[3] * p.h));
  return clamp(m / folga);
};
type Vis = (tt: number) => number;
// como `visivel`, e também fora da faixa da legenda (66–76 %): a placa some suave ao cruzá-la
const comLeg = (keys: Key[], L: Layer, folga = 24): Layer => ({ ...L, mv: (tt) => {
  const m = L.mv?.(tt) ?? {}, p = naTela(L, tt, camAt(keys, tt));
  if (!p) return { ...m, o: 0 };
  const y0 = L.base ? p.sy - p.h : p.sy - p.h / 2, y1 = y0 + p.h, leg = Math.max(0.66 * HQ() - y1, y0 - 0.76 * HQ());
  return { ...m, o: (m.o ?? 1) * Math.min(visivel(L, keys, tt, [0, 0, 1, 1], folga), clamp(leg / folga)) };
} });
const comVis = (keys: Key[], mk: (vis: (r: R4) => Vis) => Layer): Layer => {
  let L: Layer | null = null;
  const vis = (r: R4) => (tt: number) => (L ? visivel(L, keys, tt, r) : 1);
  L = mk(vis);
  return L;
};
// filtro de borrão horizontal do chicote (o tom do plano aponta para ele: tone "url(#id)"); a camada segue a câmera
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
// poeira com começo e fim (a do motor não tem fim: no mergulho raso ela passaria rente à lente)
const poeira = (n: number, seed: number, a: number, b: number, cor = "255,240,210", ds = [5, 8, 13]): Layer[] => Array.from({ length: n }, (_, i) => {
  const d = ds[i % ds.length], r = 3 + r01(i, seed + 1) * 7, X = (2.5 * FRAME.W2 * d) / 8, Y = (2.78 * FRAME.H2 * d) / 8;
  return { html: <div style={{ width: r * 2, height: r * 2, borderRadius: "50%", background: `radial-gradient(circle, rgba(${cor},.9), rgba(${cor},0) 70%)` }} />,
    w: r * 2, h: r * 2, d, x: ((r01(i, seed + 2) - 0.5) * X * F) / d, y: ((r01(i, seed + 3) - 0.5) * Y * F) / d, from: a, to: b,
    mv: (tt) => ({ dx: Math.sin(tt * 0.4 + i) * 40, dy: -((tt * 18 + i * 37) % 300) + 150,
      o: clamp(lin(tt, a, a + 0.6)) * (1 - lin(tt, b - 0.3, b)) * (0.35 + 0.65 * Math.abs(Math.sin(tt * 0.9 + i))) }) } as Layer;
});
// neve: flocos em profundidades diferentes caindo de viés
const neve = (n: number, seed: number, a: number, b: number): Layer[] => Array.from({ length: n }, (_, i) => {
  const d = 2.4 + r01(i, seed) * 8, r = 4 + r01(i, seed + 1) * 7, X = 2.6 * FRAME.W2, Y = 2.2 * HQ();
  const x0 = ((r01(i, seed + 2) - 0.5) * X * d) / F, y0 = ((r01(i, seed + 3) - 0.5) * Y * d) / F, v = 90 + r01(i, seed + 4) * 120;
  return { html: <div style={{ width: r * 2, height: r * 2, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,.95), rgba(235,245,255,0) 72%)" }} />,
    w: r * 2, h: r * 2, d, x: (x0 * F) / d, y: (y0 * F) / d, from: a, to: b, sharp: false,
    mv: (tt) => ({ dx: Math.sin(tt * 1.3 + i) * 50 - (tt - a) * 30, dy: (((tt - a) * v + r01(i, seed + 5) * 1600) % 1600) - 800 - (y0 * F) / d * 0.0,
      o: clamp(lin(tt, a, a + 0.45)) }) } as Layer;
});
// raios de luz de janela/porta (faixas difusas que descem do lado `lado`)
const Raios: React.FC<{ w: number; h: number; cor: string; lado: 1 | -1; a: number; b?: number }> = ({ w, h, cor, lado, a, b }) => {
  const NOW = useNow(), o = clamp(lin(NOW, a, a + 0.6)) * (b === undefined ? 1 : 1 - lin(NOW, b - 0.4, b));
  return (
    <div style={{ width: w, height: h, position: "relative", mixBlendMode: "screen", opacity: o }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} style={{ position: "absolute", [lado > 0 ? "left" : "right"]: w * (0.02 + i * 0.075), top: -h * 0.08, width: w * (0.05 + 0.03 * (i % 2)), height: h * 1.3,
          transform: `rotate(${-lado * (34 + i * 3)}deg)`, transformOrigin: "50% 0", filter: `blur(${w * 0.014}px)`, opacity: 0.45 + 0.18 * Math.sin(NOW * 1.1 + i * 1.7),
          background: `linear-gradient(rgba(${cor},.7), rgba(${cor},.22) 55%, rgba(${cor},0))` }} />
      ))}
    </div>
  );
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
const Linhas: React.FC<{ fs: number; l: React.ReactNode[] }> = ({ fs, l }) => (
  <div style={{ fontSize: fs, lineHeight: 1.18 }}>{l.map((x, i) => <div key={i} style={{ whiteSpace: "nowrap" }}>{x}</div>)}</div>
);
// EXM nº 2569/2026, § 1 (Planalto): a justificativa que F ergue
// (largura de projeto 760 = 70% do quadro em tamanho real: o texto fica nos 2/3 do meio)
const EXM1_W = 760, EXM1_H = 500;
const Exm1: React.FC = () => (
  <div style={{ ...FOLHA, width: EXM1_W, height: EXM1_H, padding: "16px 36px" }}>
    <div style={{ fontSize: 38, lineHeight: 1.08, textAlign: "center", whiteSpace: "nowrap" }}>EXPOSIÇÃO DE MOTIVOS</div>
    <div style={{ fontSize: 27, lineHeight: 1.25, textAlign: "center", whiteSpace: "nowrap", color: "#5b5446" }}>EXM nº 2569/2026 · Brasília, 03/12/2026</div>
    <div style={{ height: 4, background: "#1c1a17", margin: "8px 0 10px" }} />
    <Linhas fs={37} l={[
      "1. A proposta tem por fundamento",
      <><Marca t0={T_RECOMP + 0.04} dur={0.55} A={3.6}>recompor, em parte,</Marca> a receita</>,
      "que essas entidades deixaram de",
      "receber em consequência da",
      "Medida Provisória nº 1.394, de",
      "25 de setembro de 2026, que",
      "proibiu a exploração de apostas",
      "de quota fixa (…)",
    ]} />
  </div>
);
// EXM § 3: para onde foi a conta
const T_EXM3 = T_MANDARAM - 0.45, T_SAI3 = T_PRA5 - 0.02, EXM3_W = 760, EXM3_H = 320;
const Exm3: React.FC = () => (
  <div style={{ ...FOLHA, width: EXM3_W, height: EXM3_H, padding: "16px 34px" }}>
    <div style={{ fontSize: 36, lineHeight: 1.1, textAlign: "center", whiteSpace: "nowrap" }}>EXM nº 2569/2026 · § 3</div>
    <div style={{ height: 4, background: "#1c1a17", margin: "8px 0 10px" }} />
    <Linhas fs={35} l={[
      "(…) Ela trata somente do efeito",
      "da proibição sobre o financiamento",
      "das entidades e transfere parte",
      "da receita suprimida para a",
      <Marca t0={T_EXM3 + 0.55} dur={0.55} A={4.6}>loteria de prognósticos numéricos</Marca>,
    ]} />
  </div>
);
// MP nº 1.407/2026, art. 1º (a estreia) e EXM § 2 (o que a Embratur já tirava das bets, sobre outra base)
const T_MP = T_ESTREANTE - 0.05, T_SAI_MP = T_TAMBEM - 0.2, MP_W = 760, MP_H = 420;
const Mp1407: React.FC = () => (
  <div style={{ ...FOLHA, width: MP_W, height: MP_H, padding: "14px 34px" }}>
    <div style={{ fontSize: 35, lineHeight: 1.1, textAlign: "center", whiteSpace: "nowrap" }}>MP nº 1.407/2026 · art. 1º</div>
    <div style={{ height: 4, background: "#1c1a17", margin: "7px 0 8px" }} />
    <Linhas fs={35} l={[
      <>j) <Marca t0={T_MP + 0.45} dur={0.45} A={2.0}>0,83%</Marca> (oitenta e três</>,
      "centésimos por cento) para a",
      "Agência Brasileira de Promoção",
      "Internacional do Turismo – Embratur",
    ]} />
    <div style={{ height: 3, background: "#8a7f68", margin: "9px 0 7px" }} />
    <div style={{ fontSize: 26, lineHeight: 1.2, whiteSpace: "nowrap", color: "#5b5446" }}>EXM nº 2569/2026 · § 2 · antes, das bets:</div>
    <Linhas fs={32} l={["(…) apostas de quota fixa (…)", "e à Embratur (5,60%)"]} />
  </div>
);

// =====================================================================================================================
// R · REPARTIÇÃO (A2 → T_DIV)
// =====================================================================================================================
const D_CH = 14.19 - 0.01;   // chão da repartição (p3)
const D_F = 20.5;            // F atrás do balcão do guichê 3 (entre o vidro, p1 28,42, e o balcão, p2 19,14), como no capítulo 3
const A_P = { px: 330, py: 1062, ph: 440 }, F_P = { px: 525, py: 975, ph: 345 };
const T_A_ENTRA = A2 + 0.34, T_F_SOBE = A2 + 0.42, T_GOV = A2 + 0.15;
const A_POSES: Pose = [[0, "a-anda"], [T_EU - 0.06, "a-explica"], [T_QUERO - 0.04, "a-volante"], [T_VOL, "a-encara"], [T_TA - 0.03, "a-aponta"]];
const F_POSES: Pose = [[0, "f-linha"], [F_JUST - 0.6, "f-le"]];
const aRep0 = gente(REP, A_POSES, A_P.px, A_P.py, D_CH, A_P.ph, { from: T_A_ENTRA, anda: entra(T_A_ENTRA, T_A_ENTRA + 0.62, -pw(REP, 520, D_CH)) });
const aRep: Layer = { ...aRep0, mv: (tt) => { const m = aRep0.mv!(tt); return { ...m, o: (m.o ?? 1) * (1 - lin(tt, T_JUST - 0.02, T_JUST + 0.22)) }; } };
const fRep = gente(REP, F_POSES, F_P.px, F_P.py, D_F, F_P.ph, { from: T_F_SOBE, shadow: false, anda: sobe(T_F_SOBE, T_F_SOBE + 0.4, pw(REP, 300, D_F)) });
// a plaquinha do guichê 3 (por cima do «3» pintado): o mesmo desenho e lugar do capítulo 3; some perto da borda (não sai cortada)
const GovPlaca: React.FC<{ vis: Vis }> = ({ vis }) => {
  const NOW = useNow();
  return (
    <div style={{ ...BALOO, width: 360, height: 64, background: "#0f2a4a", border: "5px solid #c9d3de", borderRadius: 8, boxSizing: "border-box", opacity: vis(NOW),
      display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 38, letterSpacing: 1, whiteSpace: "nowrap" }}>GOVERNO FEDERAL</div>
  );
};
const D_GOV = 19.1;
// a medalha do «Comitê Olímpico» passa pendurada numa fita, balançando como pêndulo (entra pela esquerda, sai pela direita)
const T_MED0 = T_COMITE - 0.18, T_MED1 = F_BETS3 + 0.25;
const Medalha: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), a = NOW - T_MED0;
  const entra = -48 * Math.pow(1 - clamp(a / 0.45), 2), sai = 62 * Math.pow(clamp((NOW - (T_MED1 - 0.4)) / 0.4), 2);
  const ang = entra + 10 * Math.exp(-1.6 * Math.max(0, a - 0.45)) * Math.sin(5.2 * Math.max(0, a - 0.45) + 1.2) + sai;
  const iw = h * asp("obj-medalha");
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `rotate(${ang}deg)`, transformOrigin: `50% ${-h * 1.4}px` }}>
      <div style={{ position: "absolute", left: w / 2 - 3, top: -h * 2.6, width: 6, height: h * 2.62, background: "linear-gradient(90deg, #1d6b3a, #f2cf3a, #1d6b3a)" }} />
      <Img src={staticFile(FRAME.dir + "obj-medalha.png")} maxRetries={10} style={{ position: "absolute", left: (w - iw) / 2, top: 0, height: h, width: iw }} />
    </div>
  );
};
const MEDALHA = HP(REP, (w, h) => <Medalha w={w} h={h} />, 430, 690, 17, 88, 180, { from: T_MED0, to: T_MED1 + 0.05, sharp: true });
// o volante que A bate no balcão em «volante»: cai deitado (perspectiva) com um quique
const Volante: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / 0.12), q = NOW - t0 - 0.12;
  const pulo = q > 0 ? Math.abs(Math.sin(q * 18)) * Math.exp(-q * 9) * h * 0.25 : 0;
  return (
    <div style={{ width: w, height: h, perspective: w * 3, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
      <Img src={staticFile(FRAME.dir + "obj-volante.png")} maxRetries={10} style={{ width: w * 0.9, transform: `translateY(${-(1 - p) * h * 1.6 - pulo}px) rotateX(${20 + 42 * p}deg) rotate(-8deg)`,
        transformOrigin: "50% 100%", filter: "drop-shadow(0 6px 4px rgba(0,0,0,.45))" }} />
    </div>
  );
};
const VOLANTE = HP(REP, (w, h) => <Volante w={w} h={h} t0={T_VOL - 0.06} />, 422, 778, 19.1, 92, 74, { from: T_VOL - 0.06, sharp: true });

// o guichê 4 (do carimbo): o vidro apaga e mostra a máquina de divisão (janela em pé na escala do plano seguinte)
const D_P4 = 28.42 - 0.03, P4_C = Wc(REP, 753, 647, D_P4), P4_HP = 236 * pxc(REP) * (D_P4 / 28.42);
const T_APAGA4 = F_RECEITA4 - 0.55, T_MERG_R = F_RECEITA4 + 0.03;
const VidroEscuro: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), o = 0.97 * outC(lin(NOW, t0, t0 + 0.4));
  return <div style={{ width: w, height: h, background: `rgba(2,5,10,${o})`, boxShadow: `0 0 ${40 * o}px ${12 * o}px rgba(60,110,200,${0.35 * o})` }} />;
};

// ---------- câmera da repartição ----------
const kR = KC(REP);
const F_CAB = Wc(REP, 525, 650, D_F), F_PAPEL = Wc(REP, 525, 735, D_F);
const A_CAB = Wc(REP, 330, 691, D_CH), VOL_P = Wc(REP, 422, 778, 19.1), DUO = Wc(REP, 440, 700, 17), MED_P = Wc(REP, 430, 700, 17);
const Z_DOC = 8.6, D_DOC = 14.0;
const camR: Key[] = [
  K(A2, [0, 0], 0, 0),
  kR(A2 + 0.9, mira(DUO, 17, 1.2, 0.5, 0.5), 1.2, 0, "io"),               // a plaquinha acende; A entra, F sobe
  kR(T_COMITE + 0.2, mira(MED_P, 17, 4.6, 0.5, 0.42), 4.6, -0.6, "io"),   // entra na sala: os dois e a medalha
  kR(F_BETS3, soma(mira(MED_P, 17, 4.6, 0.5, 0.42), [10, 8]), 4.8, 0, "l"),
  kR(T_QUERO + 0.36, mira(A_CAB, D_CH, 7.0, 0.36, 0.3), 7.0, 0.8, "o"),  // A, de perto, tira o volante
  kR(T_VOL, mira(VOL_P, 19.1, 7.6, 0.47, 0.56), 7.6, 0, "o"),               // bate no balcão (impacto)
  kR(T_TA, soma(mira(VOL_P, 19.1, 7.6, 0.47, 0.56), [8, -6]), 7.8, -0.4, "l"),
  kR(T_JUST + 0.28, mira(F_CAB, D_F, 8.6, 0.5, 0.25), 8.6, 0, "io"),     // F ergue o papel; o papel voa até a câmera
  kR(T_RECOMP, soma(mira(F_CAB, D_F, 8.6, 0.5, 0.25), [4, 6]), 8.9, 0, "l"),
  kR(F_RECEITA4 - 0.05, soma(mira(F_CAB, D_F, 8.6, 0.5, 0.25), [8, 12]), 9.2, 0, "l"),
];
const cR0 = camAt(camR, T_MERG_R);
camR.push(...mergulhoJanela(T_MERG_R, T_DIV - 0.03, [cR0[1], cR0[2]], cR0[3], P4_C, D_P4, P4_HP, 10)
  .map((k, i, a) => [k[0], k[1], k[2], k[3], 2.4 * Math.sin((Math.PI * i) / (a.length - 1)), "l"] as Key));
const focoR = (tt: number) => (tt >= T_MERG_R ? borrao(camR, D_P4, T_MERG_R, T_DIV - 0.03, 3)(tt) : D_CH);

// o papel sai das mãos de F (onde ele está na tela) e vem crescendo até a câmera; depois sobe e sai antes do mergulho
const T_DOC0 = F_JUST + 0.01, T_DOC1 = T_DOC0 + 0.32, T_DOC_SAI = F_RECEITA4 - 0.1;
const DOC_FY = 0.475, DOC_H = EXM1_H;
const docBase = Hz(<Exm1 />, ponto([0, 440, Z_DOC], D_DOC, 0.5, DOC_FY), D_DOC, EXM1_W, EXM1_H, Z_DOC, { from: T_DOC0, to: T_DOC_SAI + 0.3 });
const DOC = presa(camR, docBase, (tt) => {
  const c = camAt(camR, tt), [px, py] = tela(F_PAPEL, D_F, c), p = outC(lin(tt, T_DOC0, T_DOC1)), e = Math.pow(lin(tt, T_DOC_SAI, T_DOC_SAI + 0.28), 2);
  const h0 = (pw(REP, 34, D_F) * F) / (D_F - c[3]); // altura do papel na mão de F, na tela
  return { x: px * W() + (0.5 * W() - px * W()) * p - e * 260, y: py * HQ() + (DOC_FY * HQ() - py * HQ()) * p - e * 900, h: h0 + (DOC_H - h0) * p };
});
const DOC_L: Layer = { ...DOC, mv: (tt) => ({ ...DOC.mv!(tt), rot: (1 - outC(lin(tt, T_DOC0, T_DOC1))) * -10 - Math.pow(lin(tt, T_DOC_SAI, T_DOC_SAI + 0.28), 2) * 14,
  o: clamp(lin(tt, T_DOC0, T_DOC0 + 0.06)) * (1 - lin(tt, T_DOC_SAI + 0.1, T_DOC_SAI + 0.28)) }) };

const sRep: Shot = {
  a: A2, b: T_DIV, fade: 0, hits: [T_VOL, T_RECOMP], focus: focoR, cam: camR,
  layers: [FONT, ...fundo(REP, T_MERG_R), ...poeira(16, 23, A2, T_MERG_R, "220,235,255", [11, 16, 24]),
    H((w, h) => <Raios w={w} h={h} cor="190,235,255" lado={1} a={A2} b={T_MERG_R + 0.2} />, -2228, -707, 25, 3533, 6250),
    comVis(camR, (vis) => Hw(<GovPlaca vis={vis([0, 0, 1, 1])} />, Wc(REP, 592, 523, D_GOV), D_GOV, pw(REP, 196, D_GOV), pw(REP, 35, D_GOV), 360, 64,
      { sharp: true, mv: (tt) => ({ o: clamp(lin(tt, T_GOV, T_GOV + 0.4)) }) })),
    fRep,
    HP(REP, (w, h) => <VidroEscuro w={w} h={h} t0={T_APAGA4} />, 753, 647, D_P4 + 0.01, 168, 240, { from: T_APAGA4, sharp: true }),
    ...duas(janelaL(DIV, [], P4_C[0], P4_C[1], D_P4, P4_HP, 0.7, { moldura: "nenhuma", from: T_APAGA4 + 0.05,
      mv: (tt) => ({ o: clamp(lin(tt, T_APAGA4 + 0.1, T_APAGA4 + 0.45)) }) }), T_MERG_R),
    VOLANTE, MEDALHA, aRep, DOC_L,
  ],
};

// =====================================================================================================================
// D · MÁQUINA DE DIVISÃO (T_DIV → T_RUA)
// =====================================================================================================================
const D_M = 13.87 - 0.02;    // plano dos canos, caixas e máquina (p3)
// F entra pela esquerda e para na frente da caixa 2, girando o registro (a roda vermelha dele vira a válvula do cano novo)
const F_D = { px: 400, py: 1035, ph: 430 }, T_F_ENTRA = T_PROIB2 - 0.62, T_GIRA0 = T_PROIB2 + 0.02, T_GIRA1 = T_MANDARAM + 0.05;
const FG = { cx: 361 / 765, cy: 590 / 1336, r: 222 / 1336 };    // centro e raio da roda no recorte c2-f-registro
const FGira: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), ang = 330 * (lin(NOW, T_GIRA0, T_GIRA1) < 1 ? 0.5 - 0.5 * Math.cos(Math.PI * lin(NOW, T_GIRA0, T_GIRA1)) : 1);
  const R = FG.r * h, ri = R * 0.72, iw = h * asp("c2-f-registro"), ox = (w - iw) / 2;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <Img src={staticFile(FRAME.dir + "c2-f-registro.png")} maxRetries={10} style={{ position: "absolute", left: ox, top: 0, width: iw, height: h }} />
      <svg width={2 * ri} height={2 * ri} viewBox={`${-ri} ${-ri} ${2 * ri} ${2 * ri}`} style={{ position: "absolute", left: ox + FG.cx * iw - ri, top: FG.cy * h - ri, overflow: "visible" }}>
        <defs><radialGradient id="c2-terno"><stop offset="0" stopColor="#5a5a5e" /><stop offset="1" stopColor="#3b3b3f" /></radialGradient></defs>
        <circle r={ri} fill="url(#c2-terno)" />
        <g transform={`rotate(${ang})`}>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={-R * 0.065} y={-ri * 1.04} width={R * 0.13} height={ri * 1.04} rx={R * 0.03} fill="#c33a2d" stroke="#1d0a08" strokeWidth={R * 0.03}
              transform={`rotate(${i * 72})`} />
          ))}
          <circle r={R * 0.24} fill="#c33a2d" stroke="#1d0a08" strokeWidth={R * 0.035} />
          <circle r={R * 0.1} fill="#6a6a70" stroke="#1d0a08" strokeWidth={R * 0.03} />
        </g>
      </svg>
    </div>
  );
};
const fDiv = (() => {
  const [x, yF] = Wc(DIV, F_D.px, F_D.py, D_M), hw = pw(DIV, F_D.ph, D_M), ww = hw * asp("c2-f-registro");
  return H((w, h) => <FGira w={w} h={h} />, x, yF - hw / 2, D_M, ww, hw, { from: T_F_ENTRA, sharp: false,
    mv: mvW(D_M, (tt) => {
      const e = entra(T_F_ENTRA, T_F_ENTRA + 0.55, -pw(DIV, 420, D_M))(tt), g = lin(tt, T_GIRA0, T_GIRA1);
      return { ...e, rot: (e.rot ?? 0) + (g > 0 && g < 1 ? 4 * Math.sin(g * Math.PI * 3) : 0) + 1.0 * Math.sin(tt * 2.6) };
    }) });
})();
// placas de latão (texto gravado), que brilham na palavra
const Plaqueta: React.FC<{ w: number; h: number; txt: string; acende?: number; ferrugem?: boolean }> = ({ w, h, txt, acende, ferrugem }) => {
  const NOW = useNow(), k = acende !== undefined && NOW >= acende ? Math.exp(-(NOW - acende) / 0.35) : 0;
  const fs = Math.min(h * 0.64, (w * 0.86) / (txt.length * 0.6));
  return (
    <div style={{ width: w, height: h, borderRadius: h * 0.14, boxSizing: "border-box", border: `${h * 0.07}px solid ${ferrugem ? "#3e2a1c" : "#5a3e12"}`,
      background: ferrugem ? "linear-gradient(#9a8064, #6d5640 60%, #4e3c2c)" : "linear-gradient(#f6e2a4, #caa046 55%, #8a6420)",
      display: "flex", alignItems: "center", justifyContent: "center",
      boxShadow: `0 ${h * 0.1}px ${h * 0.25}px rgba(0,0,0,.55), 0 0 ${h * 1.2 * k}px ${h * 0.2 * k}px rgba(255,214,110,${0.9 * k})`, transform: `scale(${1 + 0.15 * k})` }}>
      <div style={{ ...BALOO, fontSize: fs, lineHeight: 1, color: ferrugem ? "#2a1d12" : "#2a1a06", whiteSpace: "nowrap", letterSpacing: fs * 0.05,
        textShadow: ferrugem ? "none" : "0 1px 0 rgba(255,240,200,.6)" }}>{txt}</div>
    </div>
  );
};
const ESPORTE = HP(DIV, (w, h) => <Plaqueta w={w} h={h} txt="ESPORTE" acende={T_ESPORTE} />, 715, 885, D_M - 0.01, 124, 40, { sharp: true });
const MEGA = HP(DIV, (w, h) => <Plaqueta w={w} h={h} txt="MEGA" acende={T_MANDARAM} />, 512, 612, D_M - 0.01, 74, 32, { sharp: true });
const BETS = HP(DIV, (w, h) => <Plaqueta w={w} h={h} txt="BETS" acende={T_BETS5} />, 697, 602, D_M - 0.01, 84, 34, { sharp: true });
// o cano das bets escurece quando o cadeado fecha (as notas param, o cano fica seco)
const T_FECHA = T_BETS5 + 0.12;
const Seca: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = outC(lin(NOW, T_FECHA, T_FECHA + 0.45));
  return (
    <svg width={w} height={h} viewBox="540 400 230 440" style={{ overflow: "visible", opacity: o }}>
      <path d="M 572 440 C 640 452, 692 505, 697 590 L 697 812" fill="none" stroke="rgba(8,14,24,.62)" strokeWidth={98} strokeLinecap="round" style={{ filter: "blur(6px)" }} />
    </svg>
  );
};
const SECA = HP(DIV, (w, h) => <Seca w={w} h={h} />, 655, 620, D_M - 0.005, 230, 440, { sharp: true });
// corrente em volta do cano e o cadeado (o do p1), que fecha em «bets»
const Cadeado: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), p = clamp((NOW - T_FECHA) / 0.07), a = NOW - T_FECHA, tr = a > 0 && a < 0.3 ? Math.sin(a * 70) * 6 * (1 - a / 0.3) : 0;
  const elo = (x: number, y: number, r: number, k: string) => <ellipse key={k} cx={x} cy={y} rx={15} ry={9} fill="none" stroke="#9aa0a8" strokeWidth={6} transform={`rotate(${r} ${x} ${y})`} />;
  return (
    <svg width={w} height={h} viewBox="0 0 240 260" style={{ overflow: "visible" }}>
      <defs><linearGradient id="c2-latao" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6d98a" /><stop offset=".5" stopColor="#b8862b" /><stop offset="1" stopColor="#6a4810" /></linearGradient></defs>
      {Array.from({ length: 10 }, (_, i) => elo(8 + i * 25, 34 + i * 13, 26, `a${i}`))}
      {Array.from({ length: 10 }, (_, i) => elo(8 + i * 25, 151 - i * 13, -26, `b${i}`))}
      <g transform={`rotate(${tr} 120 150)`}>
        <path d={`M 98 150 V 114 A 22 22 0 0 1 142 114 V ${150 - (1 - p) * 26}`} fill="none" stroke="#c9ced6" strokeWidth={11} strokeLinecap="round" />
        <rect x={84} y={146} width={72} height={78} rx={12} fill="url(#c2-latao)" stroke="#4a3008" strokeWidth={5} />
        <circle cx={120} cy={178} r={9} fill="#3a2406" /><rect x={116} y={180} width={8} height={22} rx={3} fill="#3a2406" />
      </g>
    </svg>
  );
};
const CADEADO = HP(DIV, (w, h) => <Cadeado w={w} h={h} />, 697, 722, D_M - 0.01, 118, 128, { sharp: true });
// o cano do registro: da roda de F, atravessa o cano «MEGA» (tê de latão) e desce num bico sobre a caixa do esporte
const CANO_Y = 778;
const Registro: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), aberto = NOW >= T_GIRA1 - 0.25;
  return (
    <svg width={w} height={h} viewBox="420 740 220 90" style={{ overflow: "visible" }}>
      <defs><linearGradient id="c2-canoH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2d88e" /><stop offset=".45" stopColor="#b8862b" /><stop offset="1" stopColor="#5e3f10" /></linearGradient></defs>
      <rect x={436} y={CANO_Y - 8} width={184} height={16} fill="url(#c2-canoH)" stroke="#4a3008" strokeWidth={2} />
      <rect x={498} y={CANO_Y - 14} width={28} height={28} rx={4} fill="url(#c2-canoH)" stroke="#4a3008" strokeWidth={2} />
      <path d={`M 612 ${CANO_Y - 8} Q 628 ${CANO_Y - 8} 628 ${CANO_Y + 8} L 628 792 L 612 792 L 612 ${CANO_Y + 8} Z`} fill="url(#c2-canoH)" stroke="#4a3008" strokeWidth={2} />
      <rect x={608} y={786} width={24} height={9} rx={2} fill="#7a5418" stroke="#4a3008" strokeWidth={2} />
      {aberto ? <circle cx={620} cy={796} r={5} fill="#ffe27a" opacity={0.7 + 0.3 * Math.sin(NOW * 30)} /> : null}
    </svg>
  );
};
const REGISTRO = HP(DIV, (w, h) => <Registro w={w} h={h} />, 530, 785, D_M - 0.012, 220, 90, { sharp: true });
// moedas pingando do bico para dentro da caixa (somem na borda da caixa)
const T_PINGA = T_MANDARAM + 0.08;
const Pingos: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), m: React.ReactNode[] = [], c = w * 0.62;
  for (let k = 0; k < 60; k++) {
    const a = NOW - (T_PINGA + k * 0.15), q = a / 0.24;
    if (q < 0 || q > 1) continue;
    m.push(<div key={k} style={{ position: "absolute", left: (w - c) / 2 + (r01(k, 3) - 0.5) * w * 0.16, top: -c * 0.5 + q * q * (h + c * 0.2), width: c, height: c * (0.4 + 0.6 * Math.abs(Math.cos(a * 30 + k))),
      borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #fff2b0, #e2b33c 50%, #8a6414)", border: "1px solid #6a4a0e" }} />);
  }
  return <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>{m}</div>;
};
const PINGOS = HP(DIV, (w, h) => <Pingos w={w} h={h} />, 620, 811, D_M - 0.013, 30, 30, { from: T_PINGA, sharp: true });
// a janela redonda do fundo (parede, p0): por ela se vê a fila da lotérica, que alimenta a máquina
const Escotilha: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), k = NOW >= T_OUTRO ? Math.exp(-(NOW - T_OUTRO) / 0.4) : 0;
  const img = staticFile(FRAME.dir + LOT.nome + ".jpg"), pe = (s: string, x: number, hh: number) => {
    const ww = hh * asp(s);
    return <Img key={s} src={staticFile(FRAME.dir + s + ".png")} maxRetries={10} style={{ position: "absolute", left: x - ww / 2, top: w * 0.94 - hh, height: hh, width: ww }} />;
  };
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", inset: -w * 0.09, borderRadius: "50%", background: "radial-gradient(circle, #f2d88e 60%, #b8862b 78%, #4a3008 100%)",
        boxShadow: `0 0 ${w * 0.4 * k}px ${w * 0.1 * k}px rgba(255,200,90,${0.8 * k})` }} />
      {Array.from({ length: 8 }, (_, i) => <div key={i} style={{ position: "absolute", left: w / 2 + Math.cos((i * Math.PI) / 4) * w * 0.545 - 5, top: h / 2 + Math.sin((i * Math.PI) / 4) * w * 0.545 - 5,
        width: 10, height: 10, borderRadius: "50%", background: "#5e3f10" }} />)}
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", overflow: "hidden", background: "#d9a640" }}>
        <Img src={img} maxRetries={10} style={{ position: "absolute", left: -w * 0.62, top: -w * 1.62, width: w * 2.3, height: w * 3.45 }} />
        {pe("d-volante", w * 0.26, w * 0.62)}{pe("g-volante", w * 0.5, w * 0.6)}{pe("b-volante", w * 0.74, w * 0.64)}
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle, rgba(255,210,120,.1) 50%, rgba(80,50,10,.45) 100%)" }} />
      </div>
    </div>
  );
};
const ESC_P = Wc(DIV, 322, 338, 39.9);
const ESCOTILHA = HP(DIV, (w, h) => <Escotilha w={w} h={h} />, 322, 338, 39.9, 160, 160, { sharp: true });
// o cano novo da Embratur: brota do cano «MEGA» em «estreante» e sobe até o bocal; a derivação seca do cano das bets chega
// ao mesmo bocal por baixo (empoeirada, com teia); as duas etiquetas «EMBRATUR»
const T_BROTA = T_ESTREANTE - 0.02, T_MOEDA = T_TAMBEM - 0.15;
const OUT = { px: 680, py: 322, r: 66 };
const Canos: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), g = outC(lin(NOW, T_BROTA, T_BROTA + 0.38)), L = 330;
  const poeira = NOW >= T_TAMBEM ? clamp((NOW - T_TAMBEM) / 0.6) : 0;
  // moeda correndo no cano novo (de T_MOEDA até entrar no bocal)
  const u = lin(NOW, T_MOEDA, T_MOEDA + 0.42), bz = (p: number) => {
    const P0 = [528, 498], P1 = [600, 500], P2 = [628, 420], P3 = [OUT.px - 40, OUT.py + 24];
    const q = 1 - p; return [q * q * q * P0[0] + 3 * q * q * p * P1[0] + 3 * q * p * p * P2[0] + p * p * p * P3[0], q * q * q * P0[1] + 3 * q * q * p * P1[1] + 3 * q * p * p * P2[1] + p * p * p * P3[1]];
  };
  const [mx, my] = bz(u);
  return (
    <svg width={w} height={h} viewBox="480 230 300 330" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="c2-cano" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f2d88e" /><stop offset=".5" stopColor="#b8862b" /><stop offset="1" stopColor="#6a4810" /></linearGradient>
        <linearGradient id="c2-ferr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a3c28" /><stop offset=".5" stopColor="#8a6448" /><stop offset="1" stopColor="#4a3020" /></linearGradient>
      </defs>
      {/* derivação seca do cano das bets: do cotovelo do cano até o bocal, por baixo */}
      <path d={`M 712 486 C 712 450, 700 420, ${OUT.px + 8} ${OUT.py + 52}`} fill="none" stroke="url(#c2-ferr)" strokeWidth={20} />
      <rect x={697} y={438} width={30} height={14} rx={3} fill="#3e2a1c" transform="rotate(-12 712 445)" />
      <path d="M 700 470 l 26 -22 M 702 452 l 24 12 M 713 440 v 34" stroke="rgba(230,230,230,.45)" strokeWidth={1.4} />
      {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={714 + (r01(i, 5) - 0.5) * 40 + poeira * (r01(i, 6) - 0.5) * 30} cy={455 - poeira * (10 + 30 * r01(i, 7))} r={2 + 3 * r01(i, 8)}
        fill="rgba(200,190,170,.55)" opacity={poeira > 0 ? 1 - poeira : 0} />)}
      {/* o cano novo, que cresce do cano «MEGA» até o bocal */}
      <path d={`M 528 498 C 600 500, 628 420, ${OUT.px - 40} ${OUT.py + 24}`} fill="none" stroke="url(#c2-cano)" strokeWidth={22} strokeLinecap="round"
        strokeDasharray={L} strokeDashoffset={L * (1 - g)} />
      <path d={`M 528 492 C 600 494, 624 414, ${OUT.px - 44} ${OUT.py + 18}`} fill="none" stroke="rgba(255,245,210,.55)" strokeWidth={5} strokeLinecap="round"
        strokeDasharray={L} strokeDashoffset={L * (1 - g)} />
      <rect x={518} y={486} width={20} height={26} rx={4} fill="url(#c2-cano)" stroke="#4a3008" strokeWidth={2} opacity={g > 0 ? 1 : 0} />
      {u > 0 && u < 1 ? <circle cx={mx} cy={my} r={10} fill="#ffd75e" stroke="#7a5410" strokeWidth={3} /> : null}
    </svg>
  );
};
const CANOS = HP(DIV, (w, h) => <Canos w={w} h={h} />, 630, 395, D_M - 0.02, 300, 330, { sharp: true });
// etiqueta pendurada num barbante: a nova («EMBRATUR · ESTREIA», cai em «estreante») e a velha, empoeirada
const Etiqueta: React.FC<{ w: number; h: number; t0: number; linhas: [string, string?]; velha?: boolean; balanca?: number }> = ({ w, h, t0, linhas, velha, balanca }) => {
  const NOW = useNow(), a = Math.max(0, NOW - t0), b = balanca !== undefined && NOW >= balanca ? NOW - balanca : -1;
  const desce = (1 - outC(clamp(a / 0.22))) * -h * 1.4, rot = 12 * Math.exp(-2.4 * a) * Math.sin(9 * a) + (b >= 0 ? 8 * Math.exp(-3 * b) * Math.sin(10 * b) : 0) + 2 * Math.sin(NOW * 1.7);
  const fs = Math.min(h * 0.34, (w * 0.84) / (linhas[0].length * 0.6));
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `translateY(${desce}px) rotate(${rot}deg)`, transformOrigin: `50% ${-h * 0.5}px`, opacity: clamp(a / 0.05) }}>
      <div style={{ position: "absolute", left: w / 2 - 1.5, top: -h * 0.5, width: 3, height: h * 0.52, background: velha ? "#8a7a62" : "#3a2a1a" }} />
      <div style={{ ...BALOO, position: "absolute", inset: 0, borderRadius: h * 0.14, boxSizing: "border-box", border: `${h * 0.05}px solid ${velha ? "#7a6a52" : "#1d5a2c"}`,
        background: velha ? "linear-gradient(#cfc3a8, #a8977a)" : "linear-gradient(#fdfbf2, #e9f4e6)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        boxShadow: "0 8px 18px rgba(0,0,0,.5)", filter: velha ? "saturate(.6)" : undefined }}>
        <div style={{ fontSize: fs, lineHeight: 1.05, color: velha ? "#4a3e2c" : "#1d4f2c", whiteSpace: "nowrap", letterSpacing: fs * 0.03 }}>{linhas[0]}</div>
        {linhas[1] ? <div style={{ fontSize: fs * 0.72, lineHeight: 1.1, color: "#fff", background: "#d43a1e", borderRadius: fs * 0.2, padding: `0 ${fs * 0.3}px`, marginTop: h * 0.04, whiteSpace: "nowrap" }}>{linhas[1]}</div> : null}
      </div>
    </div>
  );
};
const TAG_NOVA = HP(DIV, (w, h) => <Etiqueta w={w} h={h} t0={T_BROTA + 0.2} linhas={["EMBRATUR", "ESTREIA"]} balanca={T_EMBRATUR} />, 588, 548, D_M - 0.025, 150, 72,
  { from: T_BROTA + 0.2, sharp: true });
const TAG_VELHA = HP(DIV, (w, h) => <Etiqueta w={w} h={h} t0={T_DIV - 1} linhas={["EMBRATUR"]} velha balanca={T_TAMBEM} />, 752, 520, D_M - 0.022, 112, 40, { sharp: true });
// o bocal da Embratur: anel de latão, túnel escuro e, no fundo, a rua gelada (janela em pé na escala do plano seguinte)
const OUT_D = D_M - 0.03, OUT_C = Wc(DIV, OUT.px, OUT.py, OUT_D), OUT_DW = 300, JAN_H = 236, JAN_W = (JAN_H * 9) / 16;
const OUT_K = (pw(DIV, 2 * OUT.r, OUT_D) * F) / OUT_D / OUT_DW;     // px de tela (z = 0) por px de projeto do bocal
const OUT_HP = JAN_H * OUT_K;
// os turistas da rua (mesmas posições no bocal e no plano da rua)
const TUR_F = figP(RUA, "c2-turista-foto", 392, 1122, 10, 388), TUR_O = figP(RUA, "c2-turista-olha", 772, 1142, 10, 396, true);
const Bocal: React.FC = () => (
  <div style={{ width: OUT_DW, height: OUT_DW, position: "relative" }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle, #f2d88e 0, #b8862b 72%, #5e3f10 100%)", boxShadow: "0 10px 30px rgba(0,0,0,.6)" }} />
    <div style={{ position: "absolute", left: 24, top: 24, width: 252, height: 252, borderRadius: "50%", background: "radial-gradient(circle, #13283a 0%, #07121b 55%, #010405 100%)" }} />
    {[220, 186].map((d) => <div key={d} style={{ position: "absolute", left: (OUT_DW - d) / 2, top: (OUT_DW - d) / 2, width: d, height: d, borderRadius: "50%", border: "3px solid rgba(160,210,255,.18)", boxSizing: "border-box" }} />)}
    <div style={{ position: "absolute", left: (OUT_DW - JAN_W) / 2, top: (OUT_DW - JAN_H) / 2, width: JAN_W, height: JAN_H, boxShadow: "0 0 26px 8px rgba(150,200,255,.35)" }}>
      <Janela c={RUA} figs={[TUR_F, TUR_O]} w={JAN_W} h={JAN_H} moldura="nenhuma" />
    </div>
  </div>
);
const BOCAL = Hw(<Bocal />, OUT_C, OUT_D, pw(DIV, 2 * OUT.r, OUT_D), pw(DIV, 2 * OUT.r, OUT_D), OUT_DW, OUT_DW);

// ---------- câmera da máquina ----------
const kD = KC(DIV);
const ESP_P = Wc(DIV, 715, 885, D_M), BETS_P = Wc(DIV, 697, 640, D_M), FREG_P = Wc(DIV, 540, 820, D_M);
const TAG_P = Wc(DIV, 640, 420, D_M);   // o meio do bocal, dos dois canos e das etiquetas (y 256–584 da pintura)
const C_F = mira(FREG_P, D_M, 1.5, 0.5, 0.50);
const camD: Key[] = [
  K(T_DIV, [0, 0], 0, 0),
  kD(T_ESPORTE + 1.0, mira(ESP_P, D_M, 1.5, 0.6, 0.57), 1.5, 0.6, "io"),     // a caixa do esporte e o cano das bets
  kD(T_BETS5, mira(BETS_P, D_M, 2.2, 0.58, 0.42), 2.2, 0, "io"),              // sobe pelo cano até o cadeado, que fecha
  kD(F_BETS5 + 0.08, soma(mira(BETS_P, D_M, 2.2, 0.58, 0.42), [3, 3]), 2.25, 0, "l"),
  kD(T_PROIB2 + 0.42, C_F, 1.5, -0.8, "io"),                                   // F entra e gira o registro
  kD(T_PRA5 - 0.05, soma(C_F, [18, -16]), 1.72, 0, "l"),                       // pinga na caixa do esporte; o papel
  kD(T_OUTRO, mira(ESC_P, 39.9, 1.6, 0.4, 0.3), 1.6, 1.2, "io"),             // corre o cano até a janela da lotérica (impacto)
  kD(T_TEM - 0.02, soma(mira(ESC_P, 39.9, 1.6, 0.4, 0.3), [-4, -3]), 1.68, 0, "l"),
  kD(T_ESTREANTE + 0.36, mira(TAG_P, D_M, 1.9, 0.5, 0.26), 1.9, -0.8, "o"),  // o cano novo brota; a etiqueta cai; o papel embaixo
  kD(T_MOEDA - 0.05, soma(mira(TAG_P, D_M, 1.9, 0.5, 0.26), [10, 8]), 2.05, 0, "l"), // a derivação seca; a moeda corre
];
const T_MERG_D = T_TAMBEM + 0.1;
const cD0 = camAt(camD, T_MERG_D);
camD.push(...mergulhoJanela(T_MERG_D, T_RUA - 0.03, [cD0[1], cD0[2]], cD0[3], OUT_C, OUT_D, OUT_HP, 9)
  .map((k, i, a) => [k[0], k[1], k[2], k[3], -2.2 * Math.sin((Math.PI * i) / (a.length - 1)), "l"] as Key));
const focoD = (tt: number) => (tt >= T_MERG_D ? borrao(camD, OUT_D, T_MERG_D, T_RUA - 0.03, 3)(tt) : D_M);
// papéis de prova: entram voando e saem antes de a câmera andar
const voa = (d: number, a: number, b: number, lado: 1 | -1) => mvW(d, (tt) => {
  const q = 1 - outC(lin(tt, a, a + 0.22)), e = Math.pow(lin(tt, b, b + 0.26), 2);
  return { dx: lado * (q * 110 + e * 90), dy: q * 50 - e * 140, rot: lado * (q * 14 + e * 10), o: 1 - lin(tt, b + 0.05, b + 0.26) };
});
const cEx3 = camAt(camD, (T_EXM3 + T_SAI3) / 2), cMp = camAt(camD, (T_MP + T_SAI_MP) / 2);
const EXM3 = Hz(<Exm3 />, ponto([cEx3[1], cEx3[2], cEx3[3]], 8.6, 0.5, 0.215), 8.6, EXM3_W, EXM3_H, cEx3[3], { from: T_EXM3, to: T_SAI3 + 0.3, mv: voa(8.6, T_EXM3, T_SAI3, 1) });
const MP = Hz(<Mp1407 />, ponto([cMp[1], cMp[2], cMp[3]], 8.6, 0.5, 0.505), 8.6, MP_W, MP_H, cMp[3], { from: T_MP, to: T_SAI_MP + 0.3, mv: voa(8.6, T_MP, T_SAI_MP, -1) });

const sDiv: Shot = {
  a: T_DIV, b: T_RUA, fade: 0, hits: [T_OUTRO], focus: focoD, cam: camD,
  layers: [FONT, ...fundo(DIV, T_MERG_D), ...poeira(14, 61, T_DIV, T_MERG_D + 0.1, "215,235,255"),
    ...[ESCOTILHA, SECA, BETS, CADEADO, comLeg(camD, ESPORTE), comLeg(camD, MEGA), REGISTRO, CANOS, comLeg(camD, TAG_VELHA), BOCAL].map((L) => nasce(L, T_DIV + 0.12)),
    PINGOS, TAG_NOVA, fDiv, EXM3, MP,
  ],
};

// =====================================================================================================================
// S · RUA GELADA (T_RUA → T_LOT)
// =====================================================================================================================
const T_COLA = T_RUA + 0.42, T_FLASH = T_RUA + 1.2;
const MOEDA_P = Wc(RUA, 598, 556, 9.98);
// a moeda que veio pelo cano: cruza do pé da lente até o outdoor e cola (gira e assenta)
const Moeda: React.FC<{ w: number; h: number; gira?: boolean }> = ({ w, h, gira }) => {
  const NOW = useNow(), a = NOW - T_RUA, sx = gira ? Math.abs(Math.cos(a * 22)) * 0.75 + 0.25 : 1;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ ...BALOO, width: w, height: h, borderRadius: "50%", transform: `scaleX(${sx})`, background: "radial-gradient(circle at 35% 32%, #fff4c0, #f0c040 45%, #a8780e 80%, #6a4a08)",
        border: `${w * 0.06}px solid #7a5410`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", color: "#7a5410", fontSize: h * 0.36,
        boxShadow: "0 4px 10px rgba(0,0,0,.45)" }}>R$</div>
    </div>
  );
};
const kS = (tt: number, p: V2, z: number, r = 0, e?: Key[5]) => K(tt, [Math.max(-250 - 54 * z, Math.min(250 + 54 * z, p[0])), Math.max(-230 - 96 * z, Math.min(230 + 96 * z, p[1]))], z, r, e);
const C_TUR: V2 = [Wc(RUA, 580, 900, 10)[0], -20];
const camS: Key[] = [
  K(T_RUA, [0, 0], 0, 0),
  kS(T_COLA + 0.12, mira(MOEDA_P, 9.98, 1.3, 0.5, 0.38), 1.3, 0.5, "o"),       // a moeda cola no outdoor
  kS(T_FLASH - 0.2, soma(mira(MOEDA_P, 9.98, 1.3, 0.5, 0.38), [-6, 8]), 1.38, 0, "l"),
  kS(T_FLASH + 0.25, C_TUR, 0.62, -0.6, "io"),                                  // os turistas: um aponta, a outra fotografa
  kS(T_LOT - 0.2, soma(C_TUR, [-12, 4]), 0.7, 0, "l"),
  kS(T_LOT, soma(C_TUR, [250, -30]), 1.1, 7, "i"),                               // chicote
];
const MOEDA_VOA = presa(camS, { html: <Moeda w={120} h={120} gira />, w: 120, h: 120, x: 0, y: 0, d: 6, sharp: false, from: T_RUA, to: T_COLA }, (tt) => {
  const c = camAt(camS, tt), [fx, fy] = tela(MOEDA_P, 9.98, c), p = Math.pow(lin(tt, T_RUA, T_COLA), 0.8), alvo = (pw(RUA, 48, 9.98) * F) / (9.98 - c[3]);
  return { x: (0.5 + (fx - 0.5) * p) * W() + Math.sin(p * Math.PI) * 120, y: (0.92 + (fy - 0.92) * p) * HQ(), h: 420 + (alvo - 420) * p };
});
const MOEDA_COLA = H((w, h) => <Moeda w={w} h={h} />, MOEDA_P[0], MOEDA_P[1], 9.98, pw(RUA, 48, 9.98), pw(RUA, 48, 9.98), { from: T_COLA, sharp: true,
  mv: (tt) => ({ s: 1 + 0.35 * Math.exp(-(tt - T_COLA) / 0.08) * Math.cos((tt - T_COLA) * 40) }) });
// a base do outdoor ganha a assinatura de quem paga o anúncio
const Assina: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), p = outC(lin(NOW, T_COLA + 0.1, T_COLA + 0.4));
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", clipPath: `inset(0 ${50 * (1 - p)}% 0 ${50 * (1 - p)}%)`,
      background: "linear-gradient(#0f7a3c, #0a5a2c)", borderTop: `${h * 0.08}px solid #ffd23f`, borderBottom: `${h * 0.08}px solid #ffd23f`, boxSizing: "border-box" }}>
      <div style={{ ...BALOO, color: "#ffd23f", fontSize: h * 0.62, lineHeight: 1, letterSpacing: h * 0.06, whiteSpace: "nowrap", textShadow: "0 2px 0 rgba(0,0,0,.35)" }}>EMBRATUR</div>
    </div>
  );
};
const ASSINA = HP(RUA, (w, h) => <Assina w={w} h={h} />, 614, 340, 9.98, 310, 54, { from: T_COLA, sharp: true });
const Flash: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), a = NOW - T_FLASH, o = a < 0 ? 0 : a < 0.05 ? a / 0.05 : Math.exp(-(a - 0.05) / 0.09);
  return <div style={{ width: w, height: h, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,1), rgba(230,240,255,.55) 35%, rgba(255,255,255,0) 70%)", opacity: o }} />;
};
const turF = figura(TUR_F, T_RUA, 0.4), turO = figura(TUR_O, T_RUA, 1.9);
const FLASH = (() => { const [x, y] = Wc(RUA, 480, 800, 9.9); return H((w, h) => <Flash w={w} h={h} />, x, y, 9.9, 900, 900, { from: T_FLASH - 0.01, to: T_FLASH + 0.5, sharp: true }); })();
const sRua: Shot = {
  a: T_RUA, b: T_LOT, fade: 0, focus: 9.98, cam: camS, tone: "url(#c2chS)",
  layers: [filtroL("c2chS", camS, (tt) => sino(tt, T_LOT - 0.24, T_LOT, T_LOT + 1, 48)),
    FONT, { ...BG(RUA.nome, 10, RUA.h, 0, RUA.W / RUA.H), sharp: true }, ASSINA, MOEDA_COLA, turF, turO, FLASH, ...neve(30, 71, T_RUA, T_LOT + 0.1), MOEDA_VOA,
  ],
};

// =====================================================================================================================
// L · LOTÉRICA (T_LOT → B2): o entregador na fila; o vidro do guichê da esquerda vira a janela para a repartição
// =====================================================================================================================
const D_LP3 = 9.72 - 0.01, D_LP2 = 24.98 - 0.01;
const E_P = { px: 730, py: 962, ph: 292 }, G_P = { px: 592, py: 952, ph: 286 };
const eLot = gente(LOT, [[0, "e-volante"], [T_PAGAR - 0.04, "e-conta"]], E_P.px, E_P.py, D_LP2, E_P.ph, {});
const gLot = gente(LOT, [[0, "g-volante"]], G_P.px, G_P.py, D_LP2, G_P.ph, {});
// o painel «MEGA DA VIRADA · MAIS DE R$ 1 BILHÃO»: a mesma camada do capítulo 1 (o número nunca muda), como no capítulo 4
const PAINEL1 = LACO.s1.layers.find((L) => L.d === 39.9 && L.html);
if (!PAINEL1) throw new Error("painel do capítulo 1 não achado");
// o vidro do guichê da esquerda (pintura 280–500 × 510–672, p1): apaga e mostra a repartição, ninguém dentro
const D_GL = 35.54 - 0.03, GL_C = Wc(LOT, 390, 591, D_GL), GL_HP = 158 * pxc(LOT) * (D_GL / 35.54), T_CHEIO = B2 - 0.06; // cheio já no quadro 1153
const T_APAGA_L = T_ANUNCIO - 0.3, T_MERG_L = T_ANUNCIO + 0.28;
// ---------- câmera da lotérica (a fatia p3 tem pintura encostada em cima: a câmera não olha muito para o alto) ----------
const kL = KC(LOT);
const E_CAB = Wc(LOT, 730, 740, D_LP2), ALTO = -5000;          // ALTO: o cabeEm põe a câmera no limite de cima
const C_E: V2 = [mira(E_CAB, D_LP2, 1.2, 0.55, 0.5)[0], ALTO], C_GL: V2 = [mira(GL_C, D_GL, 1.6, 0.45, 0.5)[0], ALTO];
const camL: Key[] = [
  kL(T_LOT, soma(C_E, [-260, 0]), 0.9, -6),
  kL(T_LOT + 0.32, C_E, 1.2, 0, "o"),                       // chicote de volta: o entregador no balcão, preenchendo o volante
  kL(T_PAGAR + 0.1, C_E, 1.55, 0, "io"),                    // paga
  kL(T_MERG_L - 0.25, C_GL, 1.6, 0, "io"),                  // o vidro do guichê apaga; o painel intacto no alto
  kL(T_MERG_L, soma(C_GL, [-3, 0]), 1.65, 0, "l"),
];
const cL0 = camAt(camL, T_MERG_L);
camL.push(...mergulhoJanela(T_MERG_L, T_CHEIO, [cL0[1], cL0[2]], cL0[3], GL_C, D_GL, GL_HP, 10)
  .map((k, i, a) => [k[0], k[1], k[2], k[3], 2.0 * Math.sin((Math.PI * i) / (a.length - 1)), "l"] as Key));
const focoL = (tt: number) => (tt >= T_MERG_L ? borrao(camL, D_GL, T_MERG_L, T_CHEIO, 3)(tt) : D_LP2);
const sLot: Shot = {
  a: T_LOT, b: B2, fade: 0, focus: focoL, cam: camL, tone: "url(#c2chL)",
  layers: [filtroL("c2chL", camL, (tt) => sino(tt, T_LOT - 1, T_LOT, T_LOT + 0.3, 48)),
    FONT, ...fundo(LOT, T_MERG_L), ...poeira(18, 81, T_LOT, T_MERG_L + 0.1, "255,236,200"),
    PAINEL1,
    HP(LOT, (w, h) => <VidroEscuro w={w} h={h} t0={T_APAGA_L} />, 390, 591, D_GL + 0.01, 130, 162, { from: T_APAGA_L, sharp: true }),
    ...duas(janelaL(REP, [], GL_C[0], GL_C[1], D_GL, GL_HP, 0.8, { moldura: "nenhuma", from: T_APAGA_L + 0.05,
      mv: (tt) => ({ o: clamp(lin(tt, T_APAGA_L + 0.1, T_APAGA_L + 0.42)) }) }), T_MERG_L),
    gLot,
    H((w, h) => <Raios w={w} h={h} cor="255,214,150" lado={1} a={T_LOT} />, -3735, -1245, 34, 5395, 9545),
    eLot,
  ],
};

export const SHOTS: Shot[] = [sRep, sDiv, sRua, sLot];
// para a sonda de conferência (o filme não usa)
export const SONDA = { camR, camD, camS, camL, T_DIV, T_RUA, T_LOT, B2, A2, P4_C, OUT_C, GL_C, ESC_P, MOEDA_P, F_CAB, A_CAB };
