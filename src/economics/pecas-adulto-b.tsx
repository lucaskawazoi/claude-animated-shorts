// Versão B da amostra adulta do «The Economics Of» («Mesa e documentos», 11/12/2026). Tudo o que esta versão desenha:
// o motor em camadas copiado SEM o que deixava o filme infantil (respiração, pulo na troca de pose, tremor, negativo,
// linhas de velocidade), e as peças: papéis tipografados (anúncio, bloco, contrato, livro-caixa), a parede de anúncios,
// a placa FOR SALE, o portal da lente, a legenda em frases, a etiqueta de quem fala e o aviso.
// Mesma câmera de furo do ./motor (escala = F / (d - z)). Impacto sóbrio: soco de zoom de 7 % que some em ≈ 0,4 s.
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { FPS, FRAME, camAt } from "./motor";
import type { Key, Layer } from "./motor";

export const F = 10;
export const DIR = "economics/adulto-b/";
export const img = (s: string) => staticFile(DIR + s);
export const clamp = (v: number) => Math.max(0, Math.min(1, v));
export const lin = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const outC = (p: number) => 1 - Math.pow(1 - clamp(p), 3);
export const inC = (p: number) => Math.pow(clamp(p), 3);
export const useNow = () => useCurrentFrame() / FPS;

// ---------- paleta: carvão, papel quente, verde fundo, um acento de latão ----------
export const CARVAO = "#141413", TINTA = "#202427", CINZA = "#5f6964", VERDE = "#24443a", LATAO = "#b8914a", LATAO_C = "#d6b26a";
export const COR_FALA: Record<string, string> = { M: "#ffffff", D: "#d9b773", G: "#aebfcc" };

// ---------- fontes: Inter (números), IBM Plex Mono (corpo dos papéis), EB Garamond (contrato) ----------
export const FONTES = `
@font-face { font-family: InterB; src: url(${img("fonts/Inter-var.ttf")}); font-weight: 100 900; }
@font-face { font-family: PlexB; src: url(${img("fonts/IBM_Plex_Mono-400-latin.woff2")}); font-weight: 400; }
@font-face { font-family: PlexB; src: url(${img("fonts/IBM_Plex_Mono-500-latin.woff2")}); font-weight: 500; }
@font-face { font-family: PlexB; src: url(${img("fonts/IBM_Plex_Mono-600-latin.woff2")}); font-weight: 600; }
@font-face { font-family: GaramondB; src: url(${img("fonts/EBGaramond-Regular.ttf")}); font-weight: 400; }
@font-face { font-family: GaramondB; src: url(${img("fonts/EBGaramond-SemiBold.ttf")}); font-weight: 600; }`;
export const NUM: React.CSSProperties = { fontFamily: "InterB", fontWeight: 640, fontVariantNumeric: "tabular-nums lining-nums", letterSpacing: "-0.015em",
  color: TINTA, lineHeight: 1, whiteSpace: "nowrap" };
export const ROT: React.CSSProperties = { fontFamily: "InterB", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: CINZA, whiteSpace: "nowrap", lineHeight: 1 };
export const MONO: React.CSSProperties = { fontFamily: "PlexB", fontWeight: 500, color: TINTA, whiteSpace: "nowrap", lineHeight: 1.2 };

// =====================================================================================================================
// O motor (cópia sóbria de ./motor)
// =====================================================================================================================
export type LB = Layer & { filtro?: string; borra?: number; mezcla?: React.CSSProperties["mixBlendMode"]; semCorte?: boolean };
// filtro CSS extra; borra = desfoque fixo (px da camada); mezcla = mix-blend-mode na própria camada (dentro da peça ele só
// misturaria com o grupo isolado pelo transform/opacity e sairia opaco)
export type Shot = { a: number; b: number; cam: Key[]; focus: number | ((t: number) => number); layers: LB[]; fade?: number;
  hits?: number[]; dof?: number };
const BLUR_K = 60, BLUR_MAX = 16;

const LayerView: React.FC<{ L: LB; t: number; cam: Key; focus: number; dof: number }> = ({ L, t, cam, focus, dof }) => {
  if ((L.from !== undefined && t < L.from) || (L.to !== undefined && t >= L.to)) return null;
  const [, cx, cy, cz] = cam;
  const m = L.mv?.(t) ?? {};
  if ((m.o ?? 1) <= 0.003) return null;
  const d = L.d, dist = d - cz;
  if (dist < 0.25) return null;
  const s = F / dist;
  const wx = ((L.x + (m.dx ?? 0)) * d) / F, wy = ((L.y + (m.dy ?? 0)) * d) / F;
  const { W2, H2 } = FRAME;
  let sx = W2 + (wx - cx) * s, sy = H2 + (wy - cy) * s;
  let h = ((L.h * d) / F) * s * (m.s ?? 1);
  if (L.cover) {
    const w = h * L.cover, Lx = sx - w / 2, Rx = sx + w / 2, Ty = sy - h / 2, By = sy + h / 2;
    const k = Math.max(1, Lx > 0 ? W2 / (W2 - Lx) : 1, Rx < 2 * W2 ? W2 / (Rx - W2) : 1, Ty > 0 ? H2 / (H2 - Ty) : 1, By < 2 * H2 ? H2 / (By - H2) : 1);
    sx = W2 + (sx - W2) * k; sy = H2 + (sy - H2) * k; h *= k;
  }
  // a câmera já passou por ela (mergulho): desenhar 20.000 px trava o Chrome. semCorte = a folha onde o mergulho termina,
  // que ainda forra a tela (sem filtro nem desfoque: o Chrome só pinta o pedaço visível)
  if (h > 9000 && !L.cover && !L.semCorte) return null;
  const bw = L.html ? (L.w ?? L.h) * (h / L.h) : h * (L.cover ?? 4), bcy = L.base ? sy - h / 2 : sy, R = Math.hypot(bw, h) / 2 + 0.3 * W2;
  if (sx + R < 0 || sx - R > 2 * W2 || bcy + R < 0 || bcy - R > 2 * H2) return null;
  const blur = (L.sharp ? 0 : Math.min(BLUR_MAX, Math.abs(1 / dist - 1 / Math.max(0.3, focus - cz)) * BLUR_K * dof)) + (L.borra ?? 0);
  const tf = `translate(-50%, ${L.base ? "-100%" : "-50%"}) rotate(${m.rot ?? 0}deg)`;
  const filtro = [blur > 0.4 ? `blur(${blur.toFixed(1)}px)` : "", L.filtro ?? ""].join(" ").trim();
  const st: React.CSSProperties = {
    position: "absolute", left: sx, top: sy, height: h, transform: tf, transformOrigin: L.base ? "50% 100%" : "50% 50%",
    filter: filtro || undefined, opacity: m.o ?? 1, mixBlendMode: L.mezcla,
  };
  if (L.html) {
    const k = h / L.h;
    return <div style={{ ...st, height: L.h, width: L.w, transform: `${tf} scale(${k})`, transformOrigin: "50% 50%" }}>{L.html}</div>;
  }
  return <Img src={img(L.src!)} style={st} maxRetries={10} />;
};

// soco sóbrio: 7 % na batida, volta em ≈ 0,4 s (sem tremor, negativo ou linhas)
export const soco = (hits: number[] | undefined, t: number) => {
  let k = 0;
  for (const h of hits ?? []) if (t >= h && t < h + 0.9) k = Math.max(k, Math.exp(-(t - h) / 0.13));
  return k;
};
export const ShotView: React.FC<{ S: Shot; t: number }> = ({ S, t }) => {
  const cam = camAt(S.cam, t);
  const ordered = [...S.layers].sort((p, q) => q.d - p.d);
  const focus = typeof S.focus === "number" ? S.focus : S.focus(t);
  const k = soco(S.hits, t);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: k > 0.001 ? `scale(${1 + 0.07 * k})` : undefined }}>
        {ordered.map((L, i) => <LayerView key={i} L={L} t={t} cam={cam} focus={focus} dof={S.dof ?? 1} />)}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
// planos entram por dissolução em movimento (fade s) sobre o anterior, que segue andando; fade 0 = corte (portal)
export const Film: React.FC<{ shots: Shot[]; fundo?: string }> = ({ shots, fundo = CARVAO }) => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ background: fundo }}>
      {shots.map((S, i) => {
        const fade = S.fade ?? 0.3;
        const next = shots[i + 1];
        const until = next ? next.a + (next.fade ?? 0.3) / 2 : Infinity;
        if (t < S.a - fade / 2 || t >= until) return null;
        const o = i === 0 ? 1 : fade <= 0.001 ? (t >= S.a ? 1 : 0) : clamp((t - (S.a - fade / 2)) / fade);
        if (o <= 0) return null;
        return <AbsoluteFill key={i} style={{ opacity: o }}><ShotView S={S} t={t} /></AbsoluteFill>;
      })}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 60%, rgba(6,7,7,.42) 100%)" }} />
    </AbsoluteFill>
  );
};

// camada HTML com centro (x, y) de mundo na profundidade d e tamanho (w, h) de mundo
export const H = (node: React.ReactNode, x: number, y: number, d: number, w: number, h: number, extra: Partial<LB> = {}): LB =>
  ({ html: node, w: (w * F) / d, h: (h * F) / d, x: (x * F) / d, y: (y * F) / d, d, sharp: true, ...extra });
// imagem (recorte) com centro (x, y) de mundo e altura h de mundo
export const I = (src: string, x: number, y: number, d: number, h: number, extra: Partial<LB> = {}): LB =>
  ({ src, x: (x * F) / d, y: (y * F) / d, h: (h * F) / d, d, sharp: true, ...extra });
// deslocamento de mundo → deslocamento de camada (mv.dx/dy são em unidades da camada)
export const mvMundo = (d: number, f: (t: number) => { dx?: number; dy?: number; o?: number; rot?: number }) => (t: number) => {
  const r = f(t); return { ...r, dx: ((r.dx ?? 0) * F) / d, dy: ((r.dy ?? 0) * F) / d };
};
// chave de câmera pela escala s das camadas em d = 10 (z = 10 − 10/s)
export const Ks = (t: number, [x, y]: [number, number], s: number, e?: Key[5]): Key => [t, x, y, 10 - 10 / s, 0, e];
// ponto de mundo (x, y, d) → tela com a câmera c
export const tela = (c: Key, x: number, y: number, d: number): [number, number] => {
  const s = F / (d - c[3]);
  return [FRAME.W2 + (x - c[1]) * s, FRAME.H2 + (y - c[2]) * s];
};

// =====================================================================================================================
// Texto que entra
// =====================================================================================================================
// digita: segmentos [texto, de, até]; cada caractere aparece no seu instante (a linha não se mexe: os ainda não digitados
// ficam invisíveis no lugar)
export const Digita: React.FC<{ seg: [string, number, number][]; style?: React.CSSProperties }> = ({ seg, style }) => {
  const NOW = useNow();
  const out: React.ReactNode[] = [];
  seg.forEach(([txt, a, b], j) => {
    const n = [...txt].length;
    [...txt].forEach((c, i) => {
      const at = n <= 1 || b <= a ? a : a + ((b - a) * i) / (n - 1);
      out.push(<span key={j + "-" + i} style={{ visibility: NOW >= at ? "visible" : "hidden" }}>{c}</span>);
    });
  });
  return <span style={style}>{out}</span>;
};
// aparece seco em a (e some em ate)
export const Seco: React.FC<{ a: number; ate?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ a, ate = 1e9, children, style }) => {
  const NOW = useNow();
  return <div style={{ ...style, visibility: NOW >= a && NOW < ate ? "visible" : "hidden" }}>{children}</div>;
};
// surge em dur s a partir de a; some entre [some, some + 0,25]
export const Surge: React.FC<{ a: number; dur?: number; some?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ a, dur = 0.2, some = 1e9, children, style }) => {
  const NOW = useNow(), o = Math.min(lin(NOW, a, a + dur), 1 - lin(NOW, some, some + 0.25));
  return <div style={{ ...style, opacity: o }}>{children}</div>;
};
// some em dur s a partir de em
export const Some: React.FC<{ em: number; dur?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ em, dur = 0.12, children, style }) => {
  const NOW = useNow();
  return <div style={{ ...style, opacity: 1 - lin(NOW, em, em + dur) }}>{children}</div>;
};
// régua que se desenha da esquerda para a direita entre [a, b]
export const Regua: React.FC<{ a: number; b: number; style: React.CSSProperties }> = ({ a, b, style }) => {
  const NOW = useNow(), p = lin(NOW, a, b);
  return <div style={{ ...style, clipPath: `inset(0 ${((1 - p) * 100).toFixed(2)}% 0 0)` }} />;
};

// =====================================================================================================================
// Papéis
// =====================================================================================================================
// folha: foto de papel em branco + sombra de contato em box-shadow (nada de filter: drop-shadow) + tom por multiply
export const Folha: React.FC<{ w: number; h: number; rot?: number; tom?: string; sombra?: number; children?: React.ReactNode }> =
  ({ w, h, rot = 0, tom, sombra = 1, children }) => (
    <div style={{ width: w, height: h, position: "relative", transform: rot ? `rotate(${rot}deg)` : undefined }}>
      <div style={{ position: "absolute", inset: 0, boxShadow: `0 ${8 * sombra}px ${26 * sombra}px rgba(0,0,0,${0.5 * sombra}), 0 1px 3px rgba(0,0,0,.4)` }} />
      <Img src={img("b-papel.jpg")} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h, objectFit: "cover" }} />
      {tom ? <div style={{ position: "absolute", inset: 0, background: tom, mixBlendMode: "multiply" }} /> : null}
      <div style={{ position: "absolute", inset: 0 }}>{children}</div>
    </div>
  );
const abs = (l: number, t: number, st: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left: l, top: t, ...st });

// ---------- a folha do anúncio (560 × 725): preço e lucro do dono, com a fonte ----------
// os números entram inteiros, de uma vez (nada de $2 → $28 → $287 no caminho)
export type TAnuncio = { preco: number; lucro: number; marca: [number, number]; fonte: [number, number] };
export const Anuncio: React.FC<{ T: TAnuncio }> = ({ T }) => {
  const NOW = useNow();
  const fo = clamp(1 - lin(NOW, T.fonte[0], T.fonte[0] + 0.12) + lin(NOW, T.fonte[1], T.fonte[1] + 0.3));
  return (
    <Folha w={560} h={725} rot={-1}>
      <div style={abs(40, 38, { ...MONO, fontWeight: 600, fontSize: 21, letterSpacing: "0.16em" })}>BUSINESS FOR SALE</div>
      <div style={abs(40, 70, { ...MONO, fontSize: 16, color: CINZA })}>Self-service laundromat · owner retiring</div>
      <div style={abs(40, 104, { width: 480, height: 2, background: TINTA })} />
      <div style={abs(40, 150, { ...ROT, fontSize: 19 })}>Asking price</div>
      <Regua a={T.marca[0]} b={T.marca[0] + 0.001} style={abs(40, 176, { width: 178, height: 4, background: LATAO })} />
      <Seco a={T.preco} style={abs(36, 196, { ...NUM, fontSize: 104 })}>$287,000</Seco>
      <div style={abs(40, 350, { ...ROT, fontSize: 19 })}>Owner’s earnings</div>
      <Regua a={T.marca[1]} b={T.marca[1] + 0.001} style={abs(40, 376, { width: 232, height: 4, background: LATAO })} />
      <Seco a={T.lucro} style={abs(36, 396, { ...NUM, fontSize: 88, display: "flex", alignItems: "baseline", gap: 14 })}>
        <span>$77,000</span>
        <span style={{ fontFamily: "InterB", fontWeight: 500, fontSize: 40, color: TINTA }}>a year</span>
      </Seco>
      <div style={abs(40, 528, { width: 480, height: 1, background: "rgba(32,36,39,.45)" })} />
      <div style={abs(40, 544, { ...MONO, fontSize: 17, color: "#3b4240", opacity: fo })}>
        BizBuySell · median of laundromats sold in 2025
      </div>
    </Folha>
  );
};
// ---------- a distribuição das 855 vendas (22–24 s): só dado real ----------
// price ÷ owner's earnings, BizBuySell 2021–2025: um quarto abaixo de 2.7×, mediana 3.5×, média 3.65×, um quarto acima de
// 4.5×; o anúncio do Gene ($287,000 ÷ $77,000) marcado em 3.7×. Os números e a marca entram inteiros no «four».
const XM = (m: number) => 120 + (m - 2) * 487;   // eixo: 2.0× → 120 px, 5.0× → 1581 px
export const DIST_W = 1700, DIST_H = 580;
export const Distribuicao: React.FC<{ a: number; k: number }> = ({ a, k }) => {
  const NOW = useNow(), vis = NOW >= a ? "visible" : "hidden";
  const PEQ: React.CSSProperties = { ...MONO, fontSize: 24, color: "#3f4845", textAlign: "center", width: 360 };
  return (
    <div style={{ width: DIST_W * k, height: DIST_H * k }}>
      <div style={{ transform: `scale(${k})`, transformOrigin: "0 0" }}>
        <Folha w={DIST_W} h={DIST_H} sombra={0.9}>
          <div style={abs(60, 32, { ...ROT, fontSize: 24, color: TINTA })}>What 855 laundromats sold for · price ÷ owner’s earnings</div>
          <div style={abs(60, 70, { width: 1580, height: 2, background: TINTA })} />
          {/* as caudas somem nas pontas (sem inventar mínimo nem máximo); a metade do meio em verde; a mediana */}
          <div style={abs(XM(2), 280, { width: XM(2.7) - XM(2), height: 6, background: "linear-gradient(90deg, rgba(36,68,58,0), rgba(36,68,58,.7))" })} />
          <div style={abs(XM(4.5), 280, { width: XM(5) - XM(4.5), height: 6, background: "linear-gradient(90deg, rgba(36,68,58,.7), rgba(36,68,58,0))" })} />
          <div style={abs(XM(2.7), 250, { width: XM(4.5) - XM(2.7), height: 66, boxSizing: "border-box", background: "rgba(36,68,58,.2)", border: `3px solid ${VERDE}` })} />
          <div style={abs(XM(3.5) - 3, 236, { width: 6, height: 94, background: TINTA })} />
          <div style={abs(XM(2.35) - 180, 350, PEQ)}>a quarter sold below</div>
          <div style={abs(XM(3.5) - 374, 350, { ...PEQ, textAlign: "right" })}>median</div>
          <div style={abs(XM(4.75) - 180, 350, PEQ)}>a quarter sold above</div>
          {([["2.7×", 2.7], ["3.5×", 3.5], ["4.5×", 4.5]] as [string, number][]).map(([s, m]) => (
            <div key={s} style={abs(XM(m) - 200, 96, { width: 400, textAlign: "center", ...NUM, fontSize: 136, visibility: vis })}>{s}</div>
          ))}
          {/* o anúncio do Gene */}
          <div style={abs(XM(3.7) - 3, 318, { width: 6, height: 84, background: LATAO, visibility: vis })} />
          <div style={abs(XM(3.7) - 260, 404, { width: 520, textAlign: "center", fontFamily: "InterB", fontWeight: 650, fontSize: 42, color: "#8a6a2e",
            whiteSpace: "nowrap", visibility: vis })}>Gene’s listing · 3.7×</div>
          <div style={abs(60, 512, { ...MONO, fontSize: 25, color: "#2f3533" })}>Source: BizBuySell · 855 laundromats sold, 2021–2025 · mean 3.65×</div>
        </Folha>
      </div>
    </div>
  );
};

// ---------- o bloco pautado (560 × 800): as duas barras (a-2) e as quatro linhas em branco (a-4) ----------
// números das barras em 72 px da folha: a parada dos 4 e 20 anos fica em 2,0× com os dígitos ≥ 9 % da tela; barra e número
// entram inteiros, de uma vez
export type TBloco = { b4: number; b20: number; linhas: number[] };
export const W20 = 140;   // barra de 20 anos, em px da folha (a de 4 anos é 1/5)
export const Bloco: React.FC<{ T: TBloco }> = ({ T }) => {
  const NOW = useNow(), v = (a: number) => (NOW >= a ? "visible" : "hidden");
  return (
    <Folha w={560} h={800} rot={0.8} tom="#f4ecd9">
      {Array.from({ length: 22 }, (_, i) => <div key={i} style={abs(0, 300 + i * 34, { width: 560, height: 1, background: "rgba(70,110,120,.18)" })} />)}
      <div style={abs(28, 30, { ...ROT, fontSize: 15 })}>Years to earn back the price</div>
      <div style={abs(28, 66, { ...MONO, fontSize: 18, color: CINZA })}>Laundromat</div>
      <div style={abs(28, 106, { width: W20 / 5, height: 44, background: LATAO, visibility: v(T.b4) })} />
      <div style={abs(28 + W20 / 5 + 18, 92, { ...NUM, fontSize: 72, visibility: v(T.b4) })}>≈ 4 years</div>
      <div style={abs(28, 182, { ...MONO, fontSize: 18, color: CINZA })}>Stock market</div>
      <div style={abs(28, 222, { width: W20, height: 44, background: VERDE, visibility: v(T.b20) })} />
      <div style={abs(28 + W20 + 18, 208, { ...NUM, fontSize: 72, visibility: v(T.b20) })}>20+ years</div>
      <div style={abs(28, 306, { ...MONO, fontSize: 14, color: "#4a524f" })}>S&amp;P 500 price ÷ earnings ≈ 28 · Jan 2026</div>
      {/* as quatro linhas em branco, numeradas (sem a palavra «reasons») */}
      {[0, 1, 2, 3].map((i) => {
        const a = T.linhas[i];
        return (
          <React.Fragment key={i}>
            <Seco a={a} style={abs(30, 370 + i * 88, { ...NUM, fontSize: 64 })}>{i + 1}</Seco>
            <Regua a={a} b={a + 0.12} style={abs(96, 424 + i * 88, { width: 430, height: i === 3 ? 4 : 2, background: i === 3 ? LATAO : "rgba(32,36,39,.7)" })} />
          </React.Fragment>
        );
      })}
    </Folha>
  );
};

// ---------- o contrato de aluguel, fechado (430 × 560), com a aba de latão de UMA linha ----------
export const Contrato: React.FC<{ aba: number }> = ({ aba }) => {
  const NOW = useNow(), p = outC(lin(NOW, aba, aba + 0.25));
  return (
    <div style={{ width: 430, height: 560, position: "relative" }}>
      <div style={abs(398 + 34 * p - 34, 268, { width: 70, height: 26, background: LATAO_C, boxShadow: "0 2px 4px rgba(0,0,0,.4)", opacity: p > 0 ? 1 : 0 })} />
      {[8, 5].map((o, i) => <div key={i} style={abs(o, o, { width: 430 - o, height: 560 - o, background: "#e9e1cf", boxShadow: "0 2px 5px rgba(0,0,0,.35)" })} />)}
      <div style={abs(0, 0, { width: 430, height: 560 })}>
        <Folha w={430} h={560} tom="#efe6d0">
          <div style={abs(0, 92, { width: 430, textAlign: "center", fontFamily: "GaramondB", fontWeight: 600, fontSize: 38, letterSpacing: "0.12em", color: TINTA })}>COMMERCIAL</div>
          <div style={abs(0, 136, { width: 430, textAlign: "center", fontFamily: "GaramondB", fontWeight: 600, fontSize: 38, letterSpacing: "0.12em", color: TINTA })}>LEASE</div>
          <div style={abs(115, 196, { width: 200, height: 1.5, background: TINTA })} />
          <div style={abs(0, 214, { width: 430, textAlign: "center", fontFamily: "GaramondB", fontStyle: "italic", fontSize: 21, color: "#3b4240" })}>Premises: self-service laundromat</div>
          {["Landlord", "Tenant", "Term", "Renewal"].map((r, i) => (
            <div key={r} style={abs(52, 300 + i * 44, { display: "flex", alignItems: "flex-end", gap: 10, width: 326 })}>
              <span style={{ ...MONO, fontSize: 15, color: "#3b4240" }}>{r}</span>
              <span style={{ flex: 1, height: 1, background: "rgba(32,36,39,.55)", marginBottom: 4 }} />
            </div>
          ))}
        </Folha>
      </div>
    </div>
  );
};

// ---------- a placa FOR SALE colada no vidro da fachada (sobre a da foto, nítida no close) ----------
export const Placa: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative", background: "linear-gradient(170deg, #f4f1ea, #e6e1d6)", boxShadow: "0 0 0 1px rgba(0,0,0,.25)" }}>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      fontFamily: "InterB", fontWeight: 800, fontSize: h * 0.31, lineHeight: 1.02, letterSpacing: "0.01em", color: "#151515" }}>
      <span>FOR</span><span>SALE</span>
    </div>
    {/* vidro por cima: reflexo frio do céu e um pouco da luz de dentro */}
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(115deg, rgba(150,170,200,.16), rgba(255,255,255,0) 45%, rgba(255,226,170,.10))" }} />
  </div>
);

// ---------- a luz da luminária sobre o balcão (camada com mezcla multiply: escurece longe dela) ----------
export const Luz: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h,
    background: "radial-gradient(ellipse 75% 85% at 22% 18%, rgb(255,248,235) 0%, rgb(240,228,208) 45%, rgb(196,178,156) 100%)" }} />
);
// a borda de trás do balcão (top-down): a madeira termina num filete claro e depois escuro
export const BordaBalcao: React.FC<{ w: number }> = ({ w }) => (
  <div style={{ width: w, height: 60, background: "linear-gradient(rgba(8,7,6,0) 0%, rgba(8,7,6,.0) 40%, rgba(120,90,60,.5) 52%, rgba(10,8,7,.95) 62%, rgb(10,8,7) 100%)" }} />
);

// ---------- a conta na mesa (34 → 59 s): papéis e objetos sobre o balcão, não uma página em tela cheia ----------
// o cartão da razão 1 (840 × 460): $77,000 inteiro; «≠ profit»; «= profit + the owner's paycheck» por palavra; as ressalvas
export type TCartao = { r77: number; naoLucro: [number, number]; rotEarn: number; eq: [string, number][]; resLoan: number; resMaq: number };
export const CARTAO_W = 840, CARTAO_H = 460;
export const Cartao: React.FC<{ T: TCartao }> = ({ T }) => (
  <Folha w={CARTAO_W} h={CARTAO_H} tom="#e9efe2" sombra={1}>
    <div style={abs(36, 20, { ...NUM, fontSize: 56, color: VERDE })}>1</div>
    <Surge a={T.rotEarn} style={abs(100, 42, { ...ROT, fontSize: 24 })}>Owner’s earnings</Surge>
    <div style={abs(36, 98, { width: 768, height: 3, background: VERDE })} />
    <Seco a={T.r77} style={abs(28, 120, { ...NUM, fontSize: 160 })}>$77,000</Seco>
    <Seco a={T.naoLucro[0]} ate={T.naoLucro[1]} style={abs(36, 300, { fontFamily: "InterB", fontWeight: 500, fontSize: 60, color: TINTA, whiteSpace: "nowrap", lineHeight: 1 })}>≠ profit</Seco>
    <div style={abs(36, 306, { fontFamily: "InterB", fontWeight: 500, fontSize: 44, color: TINTA, whiteSpace: "nowrap", lineHeight: 1 })}>
      <Digita seg={T.eq.map(([w, a]) => [w, a, a] as [string, number, number])} />
    </div>
    <Surge a={T.resLoan} style={abs(40, 374, { ...MONO, fontSize: 28, color: "#3f4845" })}>· before the loan</Surge>
    <Surge a={T.resMaq} style={abs(40, 410, { ...MONO, fontSize: 28, color: "#3f4845" })}>· before the machines wear out</Surge>
  </Folha>
);
// o cheque do Dan (720 × 300): o «10%» entra inteiro com o cheque já pousado e a mão parada
export const CHEQUE_W = 720, CHEQUE_H = 300;
export const Cheque: React.FC<{ a: number }> = ({ a }) => (
  <Folha w={CHEQUE_W} h={CHEQUE_H} tom="#dbe6dc" sombra={0.9}>
    <div style={abs(28, 22, { ...MONO, fontWeight: 600, fontSize: 20, letterSpacing: "0.14em" })}>DAN · CHECKING</div>
    <div style={abs(28, 64, { ...MONO, fontSize: 17, color: CINZA })}>PAY TO THE ORDER OF</div>
    <div style={abs(250, 56, { fontFamily: "GaramondB", fontStyle: "italic", fontSize: 30, color: TINTA })}>the seller</div>
    <div style={abs(250, 92, { width: 270, height: 1, background: "rgba(32,36,39,.6)" })} />
    <div style={abs(548, 54, { border: "2px solid rgba(32,36,39,.7)", padding: "4px 10px", ...MONO, fontSize: 21, color: TINTA })}>$28,700.00</div>
    <Seco a={a} style={abs(24, 124, { ...NUM, fontSize: 160 })}>10%</Seco>
    <div style={abs(410, 214, { ...MONO, fontSize: 20, color: CINZA })}>memo: down payment</div>
    <div style={abs(410, 262, { width: 280, height: 1, background: "rgba(32,36,39,.6)" })} />
  </Folha>
);
// o envelope do banco (600 × 404, foto): o 44,000 entra inteiro; o selo SBA cai depois da janela, como um carimbo
export const ENV_W = 600, ENV_H = 404;
export const Envelope: React.FC<{ a: number; selo: number }> = ({ a, selo }) => {
  const NOW = useNow(), ps = lin(NOW, selo, selo + 0.1);
  return (
    <div style={{ width: ENV_W, height: ENV_H, position: "relative" }}>
      <div style={{ position: "absolute", inset: 8, boxShadow: "0 8px 26px rgba(0,0,0,.5), 0 1px 3px rgba(0,0,0,.4)" }} />
      <Img src={img("b-envelope.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: ENV_W, height: ENV_H }} />
      <div style={abs(44, 36, { ...MONO, fontWeight: 600, fontSize: 25, letterSpacing: "0.16em", color: "#2b2620" })}>THE BANK</div>
      <div style={abs(44, 72, { ...MONO, fontSize: 21, color: "#4a3f33" })}>loan payments · a year</div>
      <Seco a={a} style={abs(0, 128, { width: ENV_W, textAlign: "center", ...NUM, fontSize: 156, color: "#1f1b16" })}>44,000</Seco>
      {ps > 0 ? (
        <div style={abs(292, 318, { opacity: ps, transform: `scale(${1.25 - 0.25 * ps})`, transformOrigin: "50% 50%", ...MONO, fontSize: 17,
          color: "#3f2f22", border: `2px solid ${LATAO}`, padding: "4px 10px", lineHeight: 1.3, whiteSpace: "nowrap" })}>
          SBA 7(a) loan · 90% financed<br />10 years · rate cap 11.75%
        </div>
      ) : null}
    </div>
  );
};
// a conta (680 × 620): cada linha entra inteira na sua palavra; rótulo pequeno em cima de cada número
export const TALAO_W = 680, TALAO_H = 620;
export const Talao: React.FC<{ l77: number; menos: number; l44: number; r33: number }> = (T) => {
  const LBL: React.CSSProperties = { ...MONO, fontSize: 22, color: CINZA, letterSpacing: "0.08em" };
  const val = (a: number, y: number, txt: string) =>
    <Seco a={a} style={abs(0, y, { width: 650, textAlign: "right", ...NUM, fontSize: 156 })}>{txt}</Seco>;
  return (
    <Folha w={TALAO_W} h={TALAO_H} tom="#f4ecd9" sombra={1}>
      <Seco a={T.l77} style={abs(30, 20, LBL)}>OWNER’S EARNINGS</Seco>
      {val(T.l77, 46, "77,000")}
      <Seco a={T.l44} style={abs(30, 212, LBL)}>LOAN PAYMENTS</Seco>
      <Seco a={T.menos} style={abs(12, 236, { ...NUM, fontSize: 156 })}>−</Seco>
      {val(T.l44, 238, "44,000")}
      <Seco a={T.r33} style={abs(24, 404, { width: 632, height: 5, background: TINTA })}>{null}</Seco>
      <Seco a={T.r33} style={abs(30, 418, LBL)}>LEFT OVER</Seco>
      {val(T.r33, 442, "33,000")}
    </Folha>
  );
};
// rótulo de papel sobre a mesa («Dan's money», «Dan's time»): entra seco na palavra
export const Rotulo: React.FC<{ txt: string; w: number; a: number }> = ({ txt, w, a }) => (
  <Seco a={a}>
    <Folha w={w} h={84} tom="#f4ecd9" sombra={0.7}>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "InterB",
        fontWeight: 600, fontSize: 50, color: TINTA, whiteSpace: "nowrap" }}>{txt}</div>
    </Folha>
  </Seco>
);
// escala uma peça HTML por dentro (para uma folha maior na tela sem mudar o tamanho de projeto)
export const Escala: React.FC<{ k: number; w: number; h: number; children: React.ReactNode }> = ({ k, w, h, children }) => (
  <div style={{ width: w * k, height: h * k }}><div style={{ transform: `scale(${k})`, transformOrigin: "0 0" }}>{children}</div></div>
);

// ---------- portal da lente: a foto do plano seguinte recortada pelo furo da própria lente (máscara tirada do recorte
// dos óculos, um pouco por baixo do aro). Não cresce: quando o aro sai do quadro, o furo já cobre a tela. ----------
export const PortalLente: React.FC<{ w: number; h: number; foto: string; mascara: string; aparece: [number, number] }> =
  ({ w, h, foto, mascara, aparece }) => {
    const NOW = useNow();
    const o = lin(NOW, aparece[0], aparece[1]);
    if (o <= 0) return null;
    const m = `url(${img(mascara)})`;
    return (
      <div style={{ width: w, height: h, position: "relative", opacity: o, WebkitMaskImage: m, maskImage: m, WebkitMaskSize: "100% 100%",
        maskSize: "100% 100%", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat" }}>
        <Img src={img(foto)} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h }} />
      </div>
    );
  };

// =====================================================================================================================
// Legenda em frases (2 a 5 palavras), quem fala pela cor; aviso; etiqueta
// =====================================================================================================================
export type Wd = { text: string; start: number; end: number; quem: string };
export const LEG_TOP = 940;
// ocultas = frases (pelo índice da 1ª palavra) que repetiriam palavra por palavra o que está entrando na tela
const NOME: Record<string, string> = { D: "DAN", G: "GENE" };
export const Legenda: React.FC<{ W: Wd[]; frases: number[][]; ocultas?: number[] }> = ({ W, frases, ocultas = [] }) => {
  const t = useCurrentFrame() / FPS;
  let f = -1;
  for (let k = 0; k < frases.length; k++) if (t >= W[frases[k][0]].start - 0.06) f = k;
  if (f < 0) return null;
  const [i0, i1, k0, k1] = frases[f];
  if (ocultas.includes(i0)) return null;
  const nxt = frases[f + 1];
  const fim = Math.min(W[i1].end + 0.35, nxt ? W[nxt[0]].start - 0.06 : 1e9);
  if (t > fim) return null;
  const quem = W[i0].quem, base = COR_FALA[quem] ?? "#fff";
  const o = Math.min(lin(t, W[i0].start - 0.06, W[i0].start + 0.04), 1 - lin(t, fim - 0.06, fim));
  const pal = W.slice(i0, i1 + 1).map((w, j) => {
    const i = i0 + j, kw = k0 >= 0 && i >= k0 && i <= k1;
    const cor = quem === "M" ? (kw ? LATAO_C : "#fff") : base;
    return <span key={i} style={{ color: cor, fontWeight: kw ? 640 : 480 }}>{w.text.replace(/'/g, "’")}{j < i1 - i0 ? " " : ""}</span>;
  });
  return (
    <AbsoluteFill style={{ top: LEG_TOP, height: 80, alignItems: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, opacity: o, background: "rgba(12,13,13,.7)", padding: "8px 30px 12px", borderRadius: 3 }}>
        {NOME[quem] ? <div style={{ fontFamily: "InterB", fontSize: 34, fontWeight: 650, letterSpacing: "0.12em", color: base }}>{NOME[quem]}</div> : null}
        <div style={{ fontFamily: "InterB", fontSize: 62, lineHeight: 1.12, whiteSpace: "nowrap" }}>{pal}</div>
      </div>
    </AbsoluteFill>
  );
};
export const Aviso: React.FC = () => (
  <div style={{ position: "absolute", left: 44, top: 32, fontFamily: "InterB", fontWeight: 500, fontSize: 22, letterSpacing: "0.06em",
    color: "rgba(243,236,221,.8)", textShadow: "0 1px 4px rgba(0,0,0,.7)", whiteSpace: "nowrap" }}>Fictional characters · real numbers</div>
);
export const Etiqueta: React.FC<{ nome: string; papel: string; cor: string; de: number; ate: number; fs?: number }> = ({ nome, papel, cor, de, ate, fs = 26 }) => {
  const NOW = useNow(), o = Math.min(lin(NOW, de, de + 0.2), 1 - lin(NOW, ate - 0.2, ate));
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: fs * 0.5, opacity: o, background: "rgba(12,13,13,.78)", padding: `${fs * 0.34}px ${fs * 0.7}px`,
      borderLeft: `${fs * 0.16}px solid ${cor}`, fontFamily: "InterB", fontSize: fs, whiteSpace: "nowrap", lineHeight: 1 }}>
      <span style={{ color: "#fff", fontWeight: 650, letterSpacing: "0.1em" }}>{nome}</span>
      <span style={{ color: "rgba(243,236,221,.85)", fontWeight: 450 }}>· {papel}</span>
    </div>
  );
};
// etiqueta presa à tela, no alto à direita (o aviso fica no alto à esquerda)
export const EtiquetaTela: React.FC<{ nome: string; papel: string; cor: string; de: number; ate: number }> = (p) => (
  <div style={{ position: "absolute", right: 44, top: 28 }}><Etiqueta {...p} fs={30} /></div>
);
