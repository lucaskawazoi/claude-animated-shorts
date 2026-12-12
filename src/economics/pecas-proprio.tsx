// Peças da amostra «bonecos com estilo próprio» (12/12/2026, 3ª rodada da abertura da lavanderia). Ponto de partida: as
// peças da versão A (pecas-adulto-a.tsx, que fica como registro do que o Lucas viu): paleta curta (carvão, papel quente,
// verde fundo, latão), tipografia limpa (Inter, Source Serif 4, IBM Plex Mono; as fontes vêm de public/economics/adulto-a/),
// soco de zoom sóbrio, legenda em frases curtas. Novo aqui, no fim do arquivo: o Palito, o boneco-palito do estilo S
// desenhado por código (SVG com juntas resolvidas por IK de dois ossos; as poses se interpolam na palavra).
// Pedido: videos/economics-of-lavanderia/pedidos/amostra-estilo-proprio.md (worktree the-economics-of-camadas do my-hub).
import React from "react";
import { AbsoluteFill, Img, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { FPS, FRAME, camAt } from "./motor";
import type { Key, Layer, Shot } from "./motor";

export const useNow = () => useCurrentFrame() / FPS;
export const clamp = (v: number) => Math.max(0, Math.min(1, v));
export const lin = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const outC = (p: number) => 1 - Math.pow(1 - clamp(p), 3);

// ---------- paleta e tipos ----------
export const CARVAO = "#1c1e1d", PAPEL = "#efe7d6", PAPEL_D = "#e3d8c1", TINTA = "#24221f", VERDE = "#244437", VERDE_C = "#3d6a57",
  LATAO = "#a8823d", LATAO_C = "#d2ac62", CINZA = "#6f6a60";
export const NUM = "InterA", SERIFA = "SerifA", MONO = "MonoA";
const DIR = "economics/adulto-a/";
const FONTES: [string, string, FontFaceDescriptors][] = [
  [NUM, "inter-latin-600-normal.woff2", { weight: "600" }], [NUM, "inter-latin-800-normal.woff2", { weight: "800" }],
  [SERIFA, "source-serif-4-latin-600-normal.woff2", { weight: "600" }], [SERIFA, "source-serif-4-latin-400-italic.woff2", { weight: "400", style: "italic" }],
  [MONO, "ibm-plex-mono-latin-500-normal.woff2", { weight: "500" }],
];
// as fontes entram antes do 1º quadro (sem isso o quadro parado pode sair na fonte de reserva)
export const carregaFontes = () => {
  if (typeof document === "undefined") return;
  const h = delayRender("fontes proprio");
  Promise.all(FONTES.map(([fam, arq, desc]) => new FontFace(fam, `url(${staticFile(DIR + arq)})`, desc).load().then((f) => { document.fonts.add(f); })))
    .then(() => continueRender(h)).catch((e) => { console.error(e); continueRender(h); });
};

// «≈» desenhado (o recorte latino das fontes não tem o caractere): duas ondas, na altura de um algarismo
export const Aprox: React.FC<{ s: number; cor?: string }> = ({ s, cor = "currentColor" }) => (
  <svg viewBox="0 0 60 44" style={{ width: s * 0.5, height: s * 0.37, display: "inline-block", marginRight: s * 0.1, overflow: "visible", alignSelf: "center" }}>
    {[12, 32].map((y) => <path key={y} d={`M4 ${y} C14 ${y - 9} 22 ${y - 9} 30 ${y} S46 ${y + 9} 56 ${y}`} fill="none" stroke={cor} strokeWidth={7} strokeLinecap="round" />)}
  </svg>
);

// entrada sóbria de um número ou rótulo: aparece e sobe 6 px em 0,22 s (nada pisca, nada pula)
export const Entra: React.FC<{ t0: number; dur?: number; sai?: [number, number]; style?: React.CSSProperties; children: React.ReactNode }> =
  ({ t0, dur = 0.22, sai, style, children }) => {
    const NOW = useNow(), p = outC(lin(NOW, t0, t0 + dur)), q = sai ? 1 - lin(NOW, sai[0], sai[1]) : 1;
    if (p <= 0 || q <= 0) return null;
    return <div style={{ position: "absolute", opacity: p * q, transform: `translateY(${(1 - p) * 6}px)`, ...style }}>{children}</div>;
  };

// ---------- motor: cópia do LayerView/ShotView/Film com impacto sóbrio ----------
const BLUR_K = 60, BLUR_MAX = 14;
export type LayerA = Layer & { asp?: number; estica?: boolean; filtro?: string };
const CamadaA: React.FC<{ L: LayerA; t: number; cam: Key; focus: number }> = ({ L, t, cam, focus }) => {
  if ((L.from !== undefined && t < L.from) || (L.to !== undefined && t >= L.to)) return null;
  const [, cx, cy, cz] = cam;
  const m = L.mv?.(t) ?? {};
  const d = L.d, dist = d - cz;
  if (dist < 0.25) return null;
  const s = 10 / dist;
  const wx = ((L.x + (m.dx ?? 0)) * d) / 10, wy = ((L.y + (m.dy ?? 0)) * d) / 10;
  const { W2, H2 } = FRAME;
  let sx = W2 + (wx - cx) * s, sy = H2 + (wy - cy) * s;
  let h = ((L.h * d) / 10) * s * (m.s ?? 1);
  if (L.cover) {
    const w = h * L.cover, Lx = sx - w / 2, Rx = sx + w / 2, Ty = sy - h / 2, By = sy + h / 2;
    const k = Math.max(1, Lx > 0 ? W2 / (W2 - Lx) : 1, Rx < 2 * W2 ? W2 / (Rx - W2) : 1, Ty > 0 ? H2 / (H2 - Ty) : 1, By < 2 * H2 ? H2 / (By - H2) : 1);
    sx = W2 + (sx - W2) * k; sy = H2 + (sy - H2) * k; h *= k;
  }
  // fora do quadro não desenha (com a largura real: a parede panorâmica tem 3,6 : 1)
  const asp = L.html ? (L.w ?? L.h) / L.h : (L.cover ?? L.asp ?? 4);
  const bw = h * asp, bcy = L.base ? sy - h / 2 : sy;
  if (sx + bw / 2 < -80 || sx - bw / 2 > 2 * W2 + 80 || bcy + h / 2 < -80 || bcy - h / 2 > 2 * H2 + 80) return null;
  const blur = L.sharp ? 0 : Math.min(BLUR_MAX, Math.abs(1 / dist - 1 / Math.max(0.3, focus - cz)) * BLUR_K);
  const tf = `translate(-50%, ${L.base ? "-100%" : "-50%"}) rotate(${m.rot ?? 0}deg) scale(${L.flip ? -1 : 1}, 1)`;
  const st: React.CSSProperties = { position: "absolute", left: sx, top: sy, height: h, transform: tf, transformOrigin: L.base ? "50% 100%" : "50% 50%",
    filter: [blur > 0.4 ? `blur(${blur.toFixed(1)}px)` : "", L.filtro ?? ""].join(" ").trim() || undefined, opacity: m.o ?? 1 };
  if ((m.o ?? 1) <= 0) return null;
  if (L.html) {
    const k = h / L.h;
    return <div style={{ ...st, height: L.h, width: L.w, transform: `${tf} scale(${k})`, transformOrigin: "50% 50%" }}>{L.html}</div>;
  }
  return <Img src={staticFile(FRAME.dir + L.src)} style={L.estica ? { ...st, width: h * (L.asp ?? 1) } : st} maxRetries={10} />;
};

// impacto sóbrio: só um soco de zoom de 7 % que assenta em ≈ 0,35 s (entrada seca, sem tremor, sem negativo, sem linhas)
export const SOCO = 0.07;
export const socoK = (hits: number[] | undefined, t: number) => { let k = 0; for (const h of hits ?? []) if (t >= h) k = Math.max(k, Math.exp(-(t - h) / 0.12)); return k; };

// t = relógio da câmera; tl = relógio das camadas (no portal, a câmera fica parada no 1º quadro do plano seguinte)
export const ShotA: React.FC<{ S: Shot; t: number; tl?: number }> = ({ S, t, tl = t }) => {
  const cam = camAt(S.cam, t);
  const ordered = [...(S.layers as LayerA[])].sort((p, q) => q.d - p.d);
  const focus = typeof S.focus === "number" ? S.focus : S.focus(t);
  const k = socoK(S.hits, t);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: k > 0.001 ? `scale(${1 + SOCO * k})` : undefined, filter: S.tone || undefined }}>
        {ordered.map((L, i) => <CamadaA key={i} L={L} t={tl} cam={cam} focus={focus} />)}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// planos em sequência; o corte no fim de cada mergulho não se vê (o portal já mostrava o plano seguinte)
export const FilmA: React.FC<{ shots: Shot[]; fundo?: string }> = ({ shots, fundo = CARVAO }) => {
  const t = useCurrentFrame() / FPS;
  let i = 0;
  for (let j = 0; j < shots.length; j++) if (t >= shots[j].a) i = j;
  return (
    <AbsoluteFill style={{ background: fundo }}>
      <ShotA S={shots[i]} t={t} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 62%, rgba(10,14,12,.30) 100%)" }} />
    </AbsoluteFill>
  );
};

// portal: o plano seguinte (quadro inteiro, 16 : 9) desenhado em miniatura dentro de um objeto; a câmera mergulha até ele
// encher o quadro e o corte para o plano seguinte não se vê. tCam = instante do plano seguinte cuja câmera aparece.
export const Janela: React.FC<{ S: () => Shot; tCam: number; w: number; h: number; aparece?: [number, number]; fundo?: string }> = ({ S, tCam, w, h, aparece, fundo }) => {
  const NOW = useNow(), o = aparece ? lin(NOW, aparece[0], aparece[1]) : 1;
  if (o <= 0) return null;
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden", opacity: o, background: fundo }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 2 * FRAME.W2, height: 2 * FRAME.H2, transform: `scale(${w / (2 * FRAME.W2)})`, transformOrigin: "0 0" }}>
        <ShotA S={S()} t={tCam} tl={NOW} />
      </div>
    </div>
  );
};

// ---------- papel no mundo ----------
// folha presa na parede: papel liso, traço de nanquim fino, sombra chapada num tom, um alfinete de latão
export const Folha: React.FC<{ w: number; h: number; children?: React.ReactNode; cor?: string; pino?: boolean }> = ({ w, h, children, cor = PAPEL, pino = true }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, background: cor, border: `1.5px solid ${TINTA}`, boxSizing: "border-box",
    boxShadow: "7px 9px 0 rgba(8,18,13,.32)" }}>
    {children}
    {pino ? <div style={{ position: "absolute", left: w / 2 - 7, top: 9, width: 14, height: 14, borderRadius: "50%", background: LATAO, border: `1.5px solid ${TINTA}`, boxSizing: "border-box" }} /> : null}
  </div>
);

const cap = (s: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: NUM, fontWeight: 600, fontSize: s, letterSpacing: s * 0.22, textTransform: "uppercase", color: "#6b5427", ...extra });

// o anúncio da loja (500 × 510): «FOR SALE», preço pedido e o que a loja paga ao dono; os números entram quando a voz diz.
// caixas dos números em px da folha [x, y, w, h] (para a conferência do número-estrela)
// opiniao = o selo «AN OPINION» (passada 2: frase-virada com tamanho de número), colado por cima do «FOR SALE», girado
// passada 3: números a 94 px (o $287,000 ficava a 20 px da borda); cada rótulo entra junto do seu número (nada de molde
// vazio); anel = o círculo de caneta em volta do $77,000 e lucro = o carimbo «NOT PROFIT», os dois do 1º plano da conta
// retoque: o círculo cruzava os dígitos do $77,000 → sublinhado ≥ 20 px abaixo da tinta dos dígitos; a fonte sobe para uma
// linha sob o $287,000 e o carimbo desce para ≥ 30 px do sublinhado (a folha cresce 56 px, sem invadir as máquinas)
export const ANUNCIO = { w: 500, h: 566, n287: [20, 170, 432, 78], n77: [20, 324, 392, 78], opiniao: [24, 14, 452, 108], fonte: [20, 266, 430, 16], sub: 442,
  anel: [12, 324, 412, 126], lucro: [60, 479, 380, 76] };
export const Anuncio: React.FC<{ t287: number; t77: number; tFonte: number; tOpiniao: number; tAnel?: number; tLucro?: number }> = ({ t287, t77, tFonte, tOpiniao, tAnel = 1e9, tLucro = 1e9 }) => {
  const NOW = useNow(), op = outC(lin(NOW, tOpiniao, tOpiniao + 0.3)), an = outC(lin(NOW, tAnel, tAnel + 0.35)), lu = outC(lin(NOW, tLucro, tLucro + 0.25));
  const num: React.CSSProperties = { left: 20, fontFamily: NUM, fontWeight: 800, fontSize: 94, lineHeight: 1, color: TINTA, letterSpacing: -2.5, whiteSpace: "nowrap" };
  const selo = (c: number[], p: number, rot: number, fs: number, txt: string) => p > 0 ? <div style={{ position: "absolute", left: c[0], top: c[1], width: c[2], height: c[3], opacity: 0.94 * p,
    transform: `rotate(${rot}deg) scale(${1.3 - 0.3 * p})`, border: "6px solid #a3392a", borderRadius: 10, boxSizing: "border-box", display: "flex", alignItems: "center",
    justifyContent: "center", fontFamily: NUM, fontWeight: 800, fontSize: fs, letterSpacing: -1, color: "#a3392a", whiteSpace: "nowrap", background: "#f3ecdb", boxShadow: "3px 4px 0 rgba(8,18,13,.25)" }}>{txt}</div> : null;
  return (
    <div style={{ width: ANUNCIO.w, height: ANUNCIO.h, position: "relative" }}>
      <Folha w={ANUNCIO.w} h={ANUNCIO.h}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 30, textAlign: "center", fontFamily: SERIFA, fontWeight: 600, fontSize: 54, letterSpacing: 8, color: TINTA }}>FOR SALE</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 94, textAlign: "center", fontFamily: SERIFA, fontStyle: "italic", fontSize: 21, color: CINZA }}>Coin laundry · inquire at the counter</div>
        <div style={{ position: "absolute", left: 20, right: 20, top: 128, height: 1.5, background: TINTA }} />
        <Entra t0={t287} style={{ left: 20, top: 140, ...cap(20) }}>Asking price</Entra>
        <Entra t0={t287} style={{ ...num, top: 168 }}>$287,000</Entra>
        {selo(ANUNCIO.opiniao, op, -4, 74, "AN OPINION")}
        <Entra t0={tFonte} dur={0.35} style={{ left: ANUNCIO.fonte[0], top: ANUNCIO.fonte[1], fontFamily: MONO, fontWeight: 500, fontSize: 15, lineHeight: 1, color: "#4c4840", whiteSpace: "nowrap" }}>
          BizBuySell · median of laundromats sold in 2025</Entra>
        <div style={{ position: "absolute", left: 20, right: 20, top: 288, height: 1.5, background: TINTA }} />
        <Entra t0={t77} style={{ left: 20, top: 297, ...cap(20) }}>Paid to the owner · a year</Entra>
        <Entra t0={t77} style={{ ...num, top: 322 }}>$77,000</Entra>
        {an > 0 ? <svg style={{ position: "absolute", left: 0, top: 0, width: ANUNCIO.w, height: ANUNCIO.h, overflow: "visible" }} viewBox={`0 0 ${ANUNCIO.w} ${ANUNCIO.h}`}>
          <path d={`M 16 ${ANUNCIO.sub + 1} C 140 ${ANUNCIO.sub + 4}, 290 ${ANUNCIO.sub - 3}, 420 ${ANUNCIO.sub}`} fill="none" stroke="#a3392a" strokeWidth={7} strokeLinecap="round"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - an} /></svg> : null}
        {selo(ANUNCIO.lucro, lu, 1.5, 60, "NOT PROFIT")}
      </Folha>
    </div>
  );
};

// o gráfico da parede (900 × 540): anos até o dinheiro voltar, a lavanderia contra a bolsa
export const GRAF = { w: 900, h: 540, base: 468, u: 13, nA: [96, 286, 330, 104], nB: [470, 88, 400, 104], rot: [100, 222] };
export const Grafico: React.FC<{ tA: number; tB: number; tPaga: number }> = ({ tA, tB, tPaga }) => {
  const NOW = useNow(), gA = outC(lin(NOW, tA, tA + 0.3)), gB = outC(lin(NOW, tB, tB + 0.35)), pg = outC(lin(NOW, tPaga, tPaga + 0.3));
  const { base, u } = GRAF;
  const num: React.CSSProperties = { fontFamily: NUM, fontWeight: 800, fontSize: 140, lineHeight: 0.75, color: TINTA, letterSpacing: -3, whiteSpace: "nowrap", display: "flex", alignItems: "baseline" };
  // passada 3: a folha inteira entra junto da barra do ≈ 4 (antes era um gráfico vazio na parede)
  return (
    <div style={{ width: GRAF.w, height: GRAF.h, position: "relative" }}>
      <Entra t0={tA} style={{ left: 0, top: 0, width: GRAF.w, height: GRAF.h }}>
      <Folha w={GRAF.w} h={GRAF.h}>
        <div style={{ position: "absolute", left: 40, top: 26, fontFamily: NUM, fontWeight: 600, fontSize: 32, color: CINZA }}>Years until the money comes back</div>
        <div style={{ position: "absolute", left: 40, right: 40, top: base, height: 2, background: TINTA }} />
        <div style={{ position: "absolute", left: 120, width: 170, top: base - 4 * u * gA, height: 4 * u * gA, background: VERDE, outline: gA > 0 ? `1.5px solid ${TINTA}` : undefined }} />
        <div style={{ position: "absolute", left: 520, width: 170, top: base - 20 * u * gB, height: 20 * u * gB, background: LATAO, outline: gB > 0 ? `1.5px solid ${TINTA}` : undefined,
          clipPath: "polygon(0 5%, 12% 0, 25% 4%, 38% 0, 50% 5%, 62% 0, 75% 4%, 88% 0, 100% 5%, 100% 100%, 0 100%)" }} />
        <Entra t0={tA + 0.12} style={{ left: GRAF.nA[0], top: GRAF.nA[1], ...num }}><Aprox s={140} cor={TINTA} />4<span style={{ fontSize: 42, fontWeight: 600, letterSpacing: 0, marginLeft: 14 }}>years</span></Entra>
        <Entra t0={tB + 0.12} style={{ left: GRAF.nB[0], top: GRAF.nB[1], ...num }}>20+<span style={{ fontSize: 42, fontWeight: 600, letterSpacing: 0, marginLeft: 14 }}>years</span></Entra>
        <div style={{ position: "absolute", left: 96, top: base + 8, fontFamily: SERIFA, fontStyle: "italic", fontSize: 32, color: TINTA }}>this laundromat</div>
        <div style={{ position: "absolute", left: 500, top: base + 8, fontFamily: SERIFA, fontStyle: "italic", fontSize: 32, color: TINTA }}>the stock market</div>
        <Entra t0={tB + 0.12} style={{ left: 702, top: base - 112, width: 196, fontFamily: MONO, fontWeight: 500, fontSize: 20, lineHeight: 1.3, color: "#4c4840" }}>
          S&amp;P 500<br />price ÷<br />earnings <span style={{ whiteSpace: "nowrap" }}><Aprox s={22} cor="#4c4840" />28</span><br />Jan 2026</Entra>
        {/* a-4, «buyers won't pay much more than four years»: rótulo de latão sobre o 4 e um fio sob a coluna */}
        {pg > 0 ? <div style={{ position: "absolute", left: GRAF.rot[0], top: GRAF.rot[1], opacity: pg, ...cap(28, { color: "#7a5a1e", letterSpacing: 3 }) }}>what buyers pay</div> : null}
        {pg > 0 ? <div style={{ position: "absolute", left: 120, top: base + 48, width: 170 * pg, height: 4, background: LATAO }} /> : null}
      </Folha>
      </Entra>
    </div>
  );
};

// a folha das quatro linhas e o contrato fechado ao lado (780 × 530): folha em x 0–520, contrato em x 570–760.
// portal = caixa [x, y, w, h] na folha, na ponta direita da 1ª linha, onde a câmera mergulha na conta da 1ª linha.
// passada 3: cada linha tem nome (2 a 4 palavras, do roteiro: One, Two, Three e a linha do contrato) e a folha entra
// inteira com os números (antes eram quatro linhas vazias)
export const LINHAS = { w: 780, h: 530, regua: [175, 280, 385, 490], portal: [318, 72, 180, 101], num: [34, 104, 450, 395],
  nomes: ["the $77,000", "quarters, no receipts", "the lender's number", "one line in the lease"] };
export const LinhasLease: React.FC<{ tN: number; tLinha: number; portal?: React.ReactNode }> = ({ tN, tLinha, portal }) => {
  const NOW = useNow(), q = outC(lin(NOW, tLinha, tLinha + 0.45));
  return (
    <div style={{ width: LINHAS.w, height: LINHAS.h, position: "relative" }}>
      <Entra t0={tN} style={{ left: 0, top: 0, width: 520, height: LINHAS.h }}>
      <Folha w={520} h={LINHAS.h}>
        {LINHAS.regua.map((y, i) => (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: 104, width: 386, top: y, height: i === 3 && q > 0 ? 3 : 1.5, background: i === 3 && q > 0 ? LATAO : "rgba(36,34,31,.55)" }} />
            <Entra t0={tN + 0.1 * i} style={{ left: 34, top: y - 58, fontFamily: NUM, fontWeight: 800, fontSize: 76, lineHeight: 0.75, color: TINTA }}>{i + 1}</Entra>
            <Entra t0={tN + 0.1 * i} style={{ left: 104, top: y - 44, fontFamily: NUM, fontWeight: 600, fontSize: 34, lineHeight: 1, color: i === 3 && q > 0 ? "#7a5a1e" : TINTA, whiteSpace: "nowrap" }}>{LINHAS.nomes[i]}</Entra>
          </React.Fragment>
        ))}
        {portal ? <div style={{ position: "absolute", left: LINHAS.portal[0], top: LINHAS.portal[1], width: LINHAS.portal[2], height: LINHAS.portal[3] }}>{portal}</div> : null}
      </Folha>
      </Entra>
      <div style={{ position: "absolute", left: 570, top: 150, width: 190, height: 290 }}>
        <Folha w={190} h={290} cor={PAPEL_D} pino={false}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 46, textAlign: "center", fontFamily: SERIFA, fontWeight: 600, fontSize: 17, letterSpacing: 3, color: TINTA, lineHeight: 1.3 }}>COMMERCIAL<br />LEASE</div>
          <div style={{ position: "absolute", left: 30, right: 30, top: 104, height: 1.2, background: TINTA }} />
          {[132, 150, 168, 186, 204, 222].map((y, i) => <div key={y} style={{ position: "absolute", left: 30, width: [130, 118, 126, 96, 122, 70][i], top: y, height: 5, background: "rgba(36,34,31,.22)" }} />)}
          <div style={{ position: "absolute", left: 30, top: 252, width: 80, height: 1.2, background: "rgba(36,34,31,.5)" }} />
        </Folha>
        <div style={{ position: "absolute", left: 70, top: -10, width: 50, height: 22, background: CARVAO, borderRadius: 3, border: `1.5px solid ${TINTA}`, boxSizing: "border-box" }} />
      </div>
      {q > 0 ? (
        <svg style={{ position: "absolute", left: 0, top: 0, width: LINHAS.w, height: LINHAS.h, overflow: "visible" }} viewBox={`0 0 ${LINHAS.w} ${LINHAS.h}`}>
          <path d="M490 491 C532 491 538 422 570 412" fill="none" stroke={LATAO} strokeWidth={3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - q} />
          <circle cx={570} cy={412} r={5 * q} fill={LATAO} />
        </svg>
      ) : null}
    </div>
  );
};

// ---------- sobre a tela ----------
// legenda: frases de 2 a 5 palavras, branca, a palavra-chave no latão, tarja escura discreta no terço de baixo
export type Wd = { text: string; start: number; end: number; quem: string };
export type Frase = { ws: Wd[]; a: number; b: number; chave: number };
const CHAVES = ["sale", "opinion", "retiring", "twenty", "four", "earn", "listing", "lease", "life", "home", "isn't", "earnings", "paycheck", "loan",
  "machines", "ten", "rest", "forty-four", "minus", "thirty-three", "money", "time", "nineteen", "seventy-seven", "eighty-seven", "wrong", "price", "week"];
const limpa = (s: string) => s.toLowerCase().replace(/[^a-z0-9'-]/g, "");
export const frases = (W: Wd[]): Frase[] => {
  const blocos: Wd[][] = []; let cur: Wd[] = [];
  W.forEach((w, i) => {
    cur.push(w);
    const fim = /[.,?!:]$/.test(w.text) || i === W.length - 1 || W[i + 1].quem !== w.quem || W[i + 1].start - w.end > 0.35;
    if (fim) { blocos.push(cur); cur = []; }
  });
  const div: Wd[][] = [];
  for (const b of blocos) { const n = Math.ceil(b.length / 5), k = Math.ceil(b.length / n); for (let i = 0; i < b.length; i += k) div.push(b.slice(i, i + k)); }
  const out: Wd[][] = [];
  for (const b of div) {
    const prev = out[out.length - 1];
    if (prev && !/[.?!]$/.test(prev[prev.length - 1].text) && (b.length === 1 || prev.length === 1) && prev.length + b.length <= 5 && prev[0].quem === b[0].quem && b[0].start - prev[prev.length - 1].end < 0.6) prev.push(...b);
    else out.push([...b]);
  }
  // palavra sozinha que não coube para trás («One.»): junta com a frase seguinte e reparte ao meio — nunca legenda de uma palavra
  for (let i = 0; i < out.length - 1; i++) {
    const a = out[i], b = out[i + 1];
    if (a.length !== 1 || a[0].quem !== b[0].quem || b[0].start - a[0].end > 0.6) continue;
    const t = [...a, ...b];
    if (t.length <= 5) out.splice(i, 2, t); else { const k = Math.ceil(t.length / 2); out.splice(i, 2, t.slice(0, k), t.slice(k)); }
  }
  return out.map((ws, i) => {
    const nx = out[i + 1];
    const b = Math.min(nx ? nx[0].start - 0.05 : 1e9, ws[ws.length - 1].end + 0.45);
    let chave = -1;
    for (const c of CHAVES) { const j = ws.findIndex((w) => limpa(w.text) === c); if (j >= 0) { chave = j; break; } }
    return { ws, a: ws[0].start - 0.05, b, chave };
  });
};
export const LEGENDA_TOPO = 948;
// «a legenda some se competir com o número»: em cada janela de número (t0 → t1) ela sai em 0,15 s e volta depois
export const Legenda: React.FC<{ F: Frase[]; fora?: [number, number][] }> = ({ F, fora = [] }) => {
  const NOW = useNow();
  const f = F.find((x) => NOW >= x.a && NOW < x.b);
  const o = Math.min(1, ...fora.map(([a, b]) => clamp(Math.max((a - NOW) / 0.15, (NOW - b) / 0.15))));
  // frase que começa logo antes ou durante a janela: espera a janela acabar (nada de aparecer apagada e sumir)
  const espera = f ? fora.some(([a, b]) => f.a >= a - 0.4 && f.a <= b && NOW < b) : false;
  if (!f || o <= 0 || espera) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", opacity: o }}>
      <div style={{ position: "absolute", top: LEGENDA_TOPO, padding: "7px 20px 9px", background: "rgba(14,17,16,.66)", borderRadius: 6, fontFamily: NUM, fontWeight: 600, fontSize: 62,
        lineHeight: 1.12, color: "#f3eee3", whiteSpace: "nowrap", letterSpacing: 0.2 }}>
        {f.ws.map((w, i) => <span key={i} style={{ color: i === f.chave ? LATAO_C : undefined }}>{(i ? " " : "") + (i === f.ws.length - 1 ? w.text.replace(/[,.:]$/, "") : w.text)}</span>)}
      </div>
    </AbsoluteFill>
  );
};

// aviso fixo do canal, pequeno, no canto de cima à esquerda, o tempo todo
export const AvisoA: React.FC = () => (
  <div style={{ position: "absolute", left: 40, top: 30, padding: "5px 12px 6px", background: "rgba(14,17,16,.55)", borderRadius: 4, fontFamily: NUM, fontWeight: 600,
    fontSize: 19, color: "rgba(243,238,227,.86)", letterSpacing: 0.4 }}>Fictional characters · real numbers</div>
);
// quem fala, na 1ª vez: etiqueta sóbria (nome em versalete, papel em itálico, fio de latão à esquerda)
// `onde` (opcional): posição em função do tempo, para a etiqueta acompanhar a cabeça quando a câmera anda
export const EtiquetaA: React.FC<{ nome: string; papel: string; x: number; y: number; de: number; ate: number; onde?: (t: number) => [number, number] }> = ({ nome, papel, x: x0, y: y0, de, ate, onde }) => {
  const NOW = useNow(), o = Math.min(lin(NOW, de, de + 0.25), 1 - lin(NOW, ate - 0.25, ate));
  if (o <= 0) return null;
  const [x, y] = onde ? onde(NOW) : [x0, y0];
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: o, display: "flex", alignItems: "baseline", gap: 10, padding: "6px 14px 7px 12px",
      background: "rgba(14,17,16,.72)", borderLeft: `3px solid ${LATAO_C}`, whiteSpace: "nowrap" }}>
      <span style={{ fontFamily: NUM, fontWeight: 800, fontSize: 32, letterSpacing: 3, color: "#f3eee3" }}>{nome}</span>
      <span style={{ fontFamily: SERIFA, fontStyle: "italic", fontSize: 32, color: "rgba(243,238,227,.86)" }}>{papel}</span>
    </div>
  );
};

// ---------- o Palito: o boneco-palito do estilo S, desenhado por código ----------
// Não é o palito de caderno: traço de nanquim grosso e arredondado, cabeça redonda clara com olho de ponto e sobrancelha
// que dá a atitude, tronco e membros em linha, mão de bolinha, e UM bloco de cor por personagem, que pega o tronco e as
// mangas (a camisa azul do Dan, de manga dobrada; o cardigã verde do Gene, até o punho). Objeto de cada um: a pasta e a
// folha do Dan; os óculos e as chaves do Gene. Uma borda de papel em volta de tudo: o boneco é recortado do mesmo papel das
// folhas pregadas na parede, e o traço escuro não some no verde.
// Coordenadas da figura (unidades): chão em y = 0, alto da cabeça em y ≈ -935; x positivo = para onde ele olha.
type P2 = [number, number];
export type PoseP = {
  bacia: P2; tronco: number; cabeca: number;      // bacia (x, y); inclinação do tronco e da cabeça, graus (+ = para a frente)
  olha: number; olhoY: number;                    // rosto: 0 de frente … 1 de perfil para a frente; olhar -1 sobe … 1 desce
  sob: [number, number]; sobY: [number, number];  // sobrancelha de trás e da frente: ângulo (+ = ponta de dentro desce) e altura (+ = sobe)
  boca: number;                                   // -1 cantos para baixo … 0 reta (nunca o sorriso aberto)
  maoT: P2; maoF: P2; cotT?: 1 | -1; cotF?: 1 | -1; // mão de trás e da frente (alvo do IK) e para que lado dobra o cotovelo
  peT: P2; peF: P2;                               // tornozelos
  pasta?: boolean; folha?: boolean; oculosMao?: boolean; chavesMao?: boolean;
};
export const PL = { tronco: 285, pescoco: 10, r: 94, ombro: 36, braco: 185, ante: 172, coxa: 224, canela: 212, sapato: 50, tinta: 27, borda: 10, mao: 26 };
export const PALITO_TOPO = 940;                   // do chão ao alto da cabeça, de pé, com o contorno e a borda de papel
const add = (a: P2, b: P2, k = 1): P2 => [a[0] + b[0] * k, a[1] + b[1] * k];
const mix = (a: P2, b: P2, p: number): P2 => [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p];
const dirG = (g: number): P2 => [Math.sin((g * Math.PI) / 180), -Math.cos((g * Math.PI) / 180)]; // para cima, inclinado g graus para a frente
// IK de dois ossos: raiz A, alvo T; s = +1 dobra a junta no sentido horário da tela (cotovelo para trás e para baixo)
const ik = (A: P2, T: P2, a: number, b: number, s: number): [P2, P2] => {
  const dx = T[0] - A[0], dy = T[1] - A[1], d = Math.max(Math.abs(a - b) + 1, Math.min(a + b - 0.5, Math.hypot(dx, dy)));
  const th = Math.atan2(dy, dx), al = Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d))));
  return [[A[0] + a * Math.cos(th + s * al), A[1] + a * Math.sin(th + s * al)], [A[0] + d * Math.cos(th), A[1] + d * Math.sin(th)]];
};
export const esqueleto = (P: PoseP) => {
  const B = P.bacia, u = dirG(P.tronco), v: P2 = [-u[1], u[0]];   // u sobe pela coluna, v aponta para a frente
  const N = add(B, u, PL.tronco), S = add(B, u, PL.tronco - PL.ombro), C = add(N, dirG(P.tronco + P.cabeca), PL.pescoco + PL.r);
  const ST = add(S, [-8, 0]);
  const [cT, mT] = ik(ST, P.maoT, PL.braco, PL.ante, P.cotT ?? 1);
  const [cF, mF] = ik(S, P.maoF, PL.braco, PL.ante, P.cotF ?? 1);
  const [jT, tT] = ik(add(B, [-6, 0]), P.peT, PL.coxa, PL.canela, -1);
  const [jF, tF] = ik(add(B, [6, 0]), P.peF, PL.coxa, PL.canela, -1);
  return { B, u, v, N, S, ST, C, cT, mT, cF, mF, jT, tT, jF, tF };
};
const FOLHA = { w: 128, h: 166, dy: -64, rot: 8 };
// caixa da figura [x0, y0, x1, y1] em unidades, com a borda de papel (para a conferência dos números)
export const extensao = (P: PoseP): [number, number, number, number] => {
  const e = esqueleto(P), m = PL.tinta / 2 + PL.borda + PL.mao;
  const pts: P2[] = [e.B, e.N, e.cT, e.mT, e.cF, e.mF, e.jT, e.tT, e.jF, e.tF, add(e.tT, [PL.sapato, 0]), add(e.tF, [PL.sapato, 0]),
    add(e.C, [-PL.r, -PL.r]), add(e.C, [PL.r, PL.r])];
  if (P.folha) { const c = add(mix(e.mT, e.mF, 0.5), [0, FOLHA.dy]); pts.push(add(c, [-FOLHA.w * 0.6, -FOLHA.h * 0.6]), add(c, [FOLHA.w * 0.6, FOLHA.h * 0.6])); }
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  return [Math.min(...xs) - m, Math.min(...ys) - m, Math.max(...xs) + m, Math.max(...ys) + m];
};

export type Quem = "dan" | "gene";
const COR_P = { dan: "#8fa9c4", gene: "#4f7e5f" }, COR_SOMBRA = { dan: "#7690ab", gene: "#3f6a4f" };
const TINTA_P = "#201e1b", CABECA_P = "#f5efe3", CABELO = { dan: "#3b2b21", gene: "#9d988f" }, CABELO_S = "#7c776f", PASTA_P = "#c8a266", LATAO_P = "#c39a45";
const pl = (pts: P2[]) => pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
const LN = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const Palito: React.FC<{ quem: Quem; P: PoseP; vira?: boolean }> = ({ quem, P, vira }) => {
  const e = esqueleto(P), { B, u, v, N, S, ST, C } = e, r = PL.r, T = PL.tinta, bd = PL.borda, cor = COR_P[quem];
  const gene = quem === "gene";
  // o bloco de cor do tronco: camisa (Dan, enfiada na calça) ou cardigã aberto que desce além da bacia (Gene)
  const bloco: P2[] = gene
    ? [add(add(S, u, 6), v, -68), add(N, v, -22), add(N, v, 22), add(add(S, u, 6), v, 68), add(add(B, u, -62), v, 74), add(add(B, u, -62), v, -74)]
    : [add(add(S, u, 10), v, -70), add(N, v, -24), add(N, v, 24), add(add(S, u, 10), v, 70), add(add(B, u, 40), v, 48), add(add(B, u, -6), v, 52), add(add(B, u, -6), v, -52), add(add(B, u, 40), v, -48)];
  const ate = gene ? 0.86 : 0.4;                   // manga até o punho (cardigã) ou dobrada no meio do antebraço (camisa)
  const manga = (s0: P2, c: P2, m: P2) => [s0, c, mix(c, m, ate)] as P2[];
  // a pasta apertada contra o peito pelo antebraço da frente (a mão segura a borda de baixo)
  const pasta = P.pasta ? { c: add(mix(e.cF, e.mF, 0.5), [0, -78]), rot: -7 } : null;
  const folhaC = P.folha ? add(mix(e.mT, e.mF, 0.5), [0, FOLHA.dy]) : null;
  const chaves = (c: P2, k = 1) => (
    <g>
      {[78, 96, 114].map((a, i) => { const q = add(c, [Math.cos((a * Math.PI) / 180) * (40 + i * 5) * k, Math.sin((a * Math.PI) / 180) * (40 + i * 5) * k]);
        return <React.Fragment key={a}><polyline points={pl([add(c, [0, 10 * k]), q])} {...LN} stroke={TINTA_P} strokeWidth={14 * k} /><polyline points={pl([add(c, [0, 10 * k]), q])} {...LN} stroke={LATAO_P} strokeWidth={7 * k} /></React.Fragment>; })}
      <circle cx={c[0]} cy={c[1]} r={13 * k} fill="none" stroke={TINTA_P} strokeWidth={11 * k} />
      <circle cx={c[0]} cy={c[1]} r={13 * k} fill="none" stroke={LATAO_P} strokeWidth={5 * k} />
    </g>
  );
  // ---- rosto (desenhado com a cabeça reta e girado junto com ela)
  const f = P.olha, sg = f >= 0 ? 1 : -1, fx = f * 0.3 * r;
  const sp = 0.54 * r * (1 - 0.25 * Math.abs(f)), ey = C[1] + 0.04 * r + P.olhoY * 0.07 * r;
  const olhos: P2[] = [[C[0] + fx - sp / 2, ey], [C[0] + fx + sp / 2, ey]];
  const sobLarg = gene ? 18 : 15;
  const sobs = olhos.map(([ox], i) => {
    const hl = (i === (sg > 0 ? 1 : 0) ? 0.2 : 0.16) * r, cy = ey - 0.36 * r - P.sobY[i] * 0.1 * r, a = i === 0 ? P.sob[0] : -P.sob[1];
    return <line key={i} x1={ox - hl} y1={cy} x2={ox + hl} y2={cy} transform={`rotate(${a} ${ox} ${cy})`} stroke={gene ? "#6a665e" : TINTA_P} strokeWidth={sobLarg} strokeLinecap="round" />;
  });
  const mx = C[0] + fx * 1.05, my = C[1] + 0.5 * r, mw = 0.16 * r * (1 - 0.2 * Math.abs(f));
  const ox = C[0] - sg * 0.58 * r + fx * 0.2, oy = C[1] + 0.12 * r;
  const cab = (pts: number[][], frente: number) => pl(pts.map(([a, b]) => [C[0] + sg * a * r + (a > frente ? fx * 0.5 : 0), C[1] + b * r] as P2));
  const id = `cab-${quem}`;
  const lente = (cx: number, w: number) => <rect x={cx - w / 2} y={ey - 0.13 * r} width={w} height={0.32 * r} rx={0.07 * r} fill="none" stroke={TINTA_P} strokeWidth={6} />;
  const lw = 0.44 * r;
  const cabeca = (
    <g transform={`rotate(${P.tronco + P.cabeca} ${C[0]} ${C[1]})`}>
      <defs><clipPath id={id}><circle cx={C[0]} cy={C[1]} r={r} /></clipPath></defs>
      <circle cx={C[0]} cy={C[1]} r={r} fill={CABECA_P} />
      <g clipPath={`url(#${id})`}>
        {gene ? (
          <>
            {/* grisalho: a coroa careca, uma franja grossa e ondulada atrás e sobre a orelha, um tufo na têmpora */}
            <polyline points={cab([[-0.98, 0.38], [-1.0, 0.05], [-0.92, -0.3], [-0.72, -0.58], [-0.42, -0.74]], 2)} {...LN} stroke={CABELO.gene} strokeWidth={0.5 * r} />
            <polyline points={cab([[-0.98, 0.3], [-0.86, -0.36], [-0.5, -0.72]], 2)} {...LN} stroke={CABELO_S} strokeWidth={7} />
            <polyline points={cab([[0.88, -0.36], [0.98, 0.02]], 0)} {...LN} stroke={CABELO.gene} strokeWidth={0.26 * r} />
          </>
        ) : (
          <polygon points={cab([[-1.3, 0.22], [-1.3, -1.3], [1.3, -1.3], [1.3, -0.5], [0.86, -0.56], [0.5, -0.5], [0.22, -0.64], [-0.08, -0.5], [-0.36, -0.38], [-0.48, -0.12], [-0.54, 0.22]], -0.4)} fill={CABELO.dan} />
        )}
      </g>
      <circle cx={C[0]} cy={C[1]} r={r} fill="none" stroke={TINTA_P} strokeWidth={19} />
      <path d={`M${ox + sg * 0.03 * r} ${oy - 0.14 * r} C${ox - sg * 0.14 * r} ${oy - 0.16 * r} ${ox - sg * 0.14 * r} ${oy + 0.16 * r} ${ox + sg * 0.03 * r} ${oy + 0.14 * r}`} {...LN} stroke={TINTA_P} strokeWidth={9} />
      {olhos.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={gene ? 8.5 : 11} fill={TINTA_P} />)}
      {sobs}
      <path d={`M${mx - mw} ${my} Q${mx} ${my + P.boca * 0.12 * r} ${mx + mw} ${my}`} {...LN} stroke={TINTA_P} strokeWidth={10} />
      {gene && !P.oculosMao ? (
        <>
          {lente(olhos[0][0], lw * (sg > 0 ? 0.78 : 1))}{lente(olhos[1][0], lw * (sg > 0 ? 1 : 0.78))}
          <line x1={olhos[0][0] + (lw * (sg > 0 ? 0.78 : 1)) / 2} y1={ey} x2={olhos[1][0] - (lw * (sg > 0 ? 1 : 0.78)) / 2} y2={ey} stroke={TINTA_P} strokeWidth={6} />
          <line x1={olhos[sg > 0 ? 0 : 1][0] - (sg * lw * 0.78) / 2} y1={ey} x2={ox + sg * 0.02 * r} y2={ey - 0.04 * r} stroke={TINTA_P} strokeWidth={6} strokeLinecap="round" />
        </>
      ) : null}
    </g>
  );
  const linha = (pts: P2[], w = T, c = TINTA_P) => <polyline points={pl(pts)} {...LN} stroke={c} strokeWidth={w} />;
  const perna = (j: P2, t: P2, b: P2) => <>{linha([b, j, t])}{linha([t, add(t, [PL.sapato, 0])], T * 1.15)}</>;
  const braco = (s0: P2, c: P2, m: P2) => {
    const fim = mix(c, m, ate), d = [m[0] - c[0], m[1] - c[1]], L = Math.hypot(d[0], d[1]) || 1, n: P2 = [-d[1] / L, d[0] / L];
    return (
      <>
        <polyline points={pl(manga(s0, c, m))} fill="none" stroke={cor} strokeWidth={44} strokeLinejoin="round" strokeLinecap="butt" />
        <circle cx={s0[0]} cy={s0[1]} r={22} fill={cor} />
        {/* a manga dobrada (Dan) ou o punho do cardigã (Gene): um traço curto atravessado */}
        <polyline points={pl([add(fim, n, 24), add(fim, n, -24)])} {...LN} stroke={TINTA_P} strokeWidth={7} />
        {linha([s0, c, m])}
        <circle cx={m[0]} cy={m[1]} r={PL.mao} fill={TINTA_P} />
      </>
    );
  };
  // a borda de papel: a mesma silhueta, mais larga, por baixo de tudo
  const W = T + 2 * bd;
  const borda = (
    <g stroke={PAPEL} fill={PAPEL} strokeLinecap="round" strokeLinejoin="round">
      <polyline points={pl([add(B, [-6, 0]), e.jT, e.tT, add(e.tT, [PL.sapato, 0])])} fill="none" strokeWidth={W * 1.1} />
      <polyline points={pl([add(B, [6, 0]), e.jF, e.tF, add(e.tF, [PL.sapato, 0])])} fill="none" strokeWidth={W * 1.1} />
      <polyline points={pl([ST, e.cT, e.mT])} fill="none" strokeWidth={50 + 2 * bd} />
      <polyline points={pl([S, e.cF, e.mF])} fill="none" strokeWidth={50 + 2 * bd} />
      <circle cx={e.mT[0]} cy={e.mT[1]} r={PL.mao + bd} /><circle cx={e.mF[0]} cy={e.mF[1]} r={PL.mao + bd} />
      <polygon points={pl(bloco)} strokeWidth={30 + 2 * bd} />
      <polyline points={pl([B, N, C])} fill="none" strokeWidth={W} />
      <circle cx={C[0]} cy={C[1]} r={r + T * 0.46 + bd} />
      {pasta ? <rect x={-62} y={-88} width={124} height={176} rx={6} strokeWidth={9 + 2 * bd} transform={`translate(${pasta.c[0]} ${pasta.c[1]}) rotate(${pasta.rot})`} /> : null}
      {folhaC ? <rect x={-FOLHA.w / 2} y={-FOLHA.h / 2} width={FOLHA.w} height={FOLHA.h} strokeWidth={8 + 2 * bd} transform={`translate(${folhaC[0]} ${folhaC[1]}) rotate(${FOLHA.rot})`} /> : null}
    </g>
  );
  return (
    <svg viewBox="-450 -1040 900 1100" style={{ width: "100%", height: "100%", overflow: "visible", transform: vira ? "scaleX(-1)" : undefined }}>
      {borda}
      {perna(e.jT, e.tT, add(B, [-6, 0]))}
      {braco(ST, e.cT, e.mT)}
      {perna(e.jF, e.tF, add(B, [6, 0]))}
      <polygon points={pl(bloco)} fill={cor} stroke={cor} strokeWidth={30} strokeLinejoin="round" />
      {/* uma sombra chapada no bloco, do lado de trás */}
      <polygon points={pl(gene ? [bloco[0], bloco[1], add(N, u, -40), add(B, u, -60), bloco[5]] : [bloco[7], bloco[0], bloco[1], add(N, u, -40), add(B, u, -6), bloco[6]])} fill={COR_SOMBRA[quem]} opacity={0.55} />
      {/* o cardigã aberto: três botões ao lado da coluna; a camisa: a gola em V */}
      {gene ? [110, 165, 220].map((k) => { const q = add(add(N, u, -k), v, 24); return <circle key={k} cx={q[0]} cy={q[1]} r={8} fill={TINTA_P} />; }) : null}
      <polyline points={pl([add(N, v, -30), add(N, u, gene ? -60 : -36), add(N, v, 30)])} {...LN} stroke={TINTA_P} strokeWidth={8} />
      {linha([B, N, add(N, dirG(P.tronco + P.cabeca), PL.pescoco + 10)])}
      {gene && !P.chavesMao ? chaves(add(add(B, v, 40), u, -22), 0.9) : null}
      {pasta ? (
        <g transform={`translate(${pasta.c[0]} ${pasta.c[1]}) rotate(${pasta.rot})`}>
          <rect x={-62} y={-88} width={124} height={176} rx={6} fill={PASTA_P} stroke={TINTA_P} strokeWidth={9} />
          <line x1={-62} y1={-60} x2={62} y2={-60} stroke={TINTA_P} strokeWidth={6} />
        </g>
      ) : null}
      {cabeca}
      {braco(S, e.cF, e.mF)}
      {folhaC ? (
        <>
          <g transform={`translate(${folhaC[0]} ${folhaC[1]}) rotate(${FOLHA.rot})`}>
            <rect x={-FOLHA.w / 2} y={-FOLHA.h / 2} width={FOLHA.w} height={FOLHA.h} rx={3} fill="#fbf8f0" stroke={TINTA_P} strokeWidth={8} />
            {[-48, -24, 0, 24].map((y, i) => <line key={y} x1={-42} x2={[40, 28, 36, 14][i]} y1={y} y2={y} stroke="rgba(32,30,27,.45)" strokeWidth={6} strokeLinecap="round" />)}
          </g>
          <circle cx={e.mT[0]} cy={e.mT[1]} r={PL.mao} fill={TINTA_P} /><circle cx={e.mF[0]} cy={e.mF[1]} r={PL.mao} fill={TINTA_P} />
        </>
      ) : null}
      {P.oculosMao ? (
        <g transform={`translate(${e.mF[0] + 22} ${e.mF[1] - 18}) rotate(-14)`}>
          <rect x={-34} y={-10} width={30} height={21} rx={5} fill="rgba(255,255,255,.35)" stroke={TINTA_P} strokeWidth={6} />
          <rect x={6} y={-10} width={30} height={21} rx={5} fill="rgba(255,255,255,.35)" stroke={TINTA_P} strokeWidth={6} />
          <line x1={-4} y1={-2} x2={6} y2={-2} stroke={TINTA_P} strokeWidth={5} />
        </g>
      ) : null}
      {P.chavesMao ? chaves(add(e.mF, [6, 20])) : null}
    </svg>
  );
};

// as poses (todas olhando para a direita; vira = espelha). Mãos e pés são alvos: o IK acha cotovelo e joelho.
export const POSES_P: Record<string, PoseP> = {
  // cético, a pasta presa sob o braço da frente, a outra mão no bolso
  "dan-pasta": { bacia: [-6, -430], tronco: -2, cabeca: -4, olha: 0.62, olhoY: 0, sob: [12, -10], sobY: [-0.25, 0.9], boca: -0.25,
    maoT: [-34, -418], maoF: [104, -522], peT: [-56, 0], peF: [64, 0], pasta: true },
  // fazendo a conta na folha: cabeça baixa, sobrancelhas juntas
  "dan-papel": { bacia: [0, -432], tronco: 5, cabeca: 13, olha: 0.55, olhoY: 0.9, sob: [16, 16], sobY: [-0.35, -0.35], boca: -0.35,
    maoT: [78, -582], maoF: [150, -570], peT: [-50, 0], peF: [58, 0], folha: true },
  // braços cruzados, seco
  "dan-bracos": { bacia: [0, -432], tronco: -3, cabeca: -3, olha: 0.6, olhoY: 0, sob: [12, -4], sobY: [-0.1, 0.5], boca: -0.3,
    maoT: [95, -600], maoF: [-35, -592], cotF: -1, peT: [-52, 0], peF: [60, 0] },
  // atrás do balcão, as duas mãos no tampo (y = -540), cansado e seco
  // (debruçado, os dois antebraços deitados no tampo: o cotovelo e a mão na altura do balcão, y = -505)
  "gene-balcao": { bacia: [-40, -432], tronco: 10, cabeca: 2, olha: 0.4, olhoY: 0.25, sob: [-9, -9], sobY: [-0.45, -0.45], boca: -0.45,
    maoT: [196, -505], maoF: [243, -505], peT: [-55, 0], peF: [50, 0] },
  // tira os óculos e segura abaixo do queixo; o outro antebraço no tampo
  "gene-oculos": { bacia: [-30, -432], tronco: 6, cabeca: 9, olha: 0.4, olhoY: 0.65, sob: [-10, -10], sobY: [-0.3, -0.3], boca: -0.3,
    maoT: [200, -505], maoF: [104, -742], peT: [-55, 0], peF: [50, 0], oculosMao: true },
  // as chaves na mão, à altura do peito
  "gene-chaves": { bacia: [-30, -432], tronco: 4, cabeca: 2, olha: 0.45, olhoY: 0.2, sob: [-8, -8], sobY: [-0.4, -0.4], boca: -0.35,
    maoT: [200, -505], maoF: [128, -650], peT: [-55, 0], peF: [50, 0], chavesMao: true },
};
const ioP = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const lerpPose = (a: PoseP, b: PoseP, p: number): PoseP => {
  const n = (x: number, y: number) => x + (y - x) * p, n2 = (x: P2, y: P2): P2 => [n(x[0], y[0]), n(x[1], y[1])], q = p < 0.5 ? a : b;
  return { ...q, bacia: n2(a.bacia, b.bacia), tronco: n(a.tronco, b.tronco), cabeca: n(a.cabeca, b.cabeca), olha: n(a.olha, b.olha), olhoY: n(a.olhoY, b.olhoY),
    sob: n2(a.sob, b.sob), sobY: n2(a.sobY, b.sobY), boca: n(a.boca, b.boca), maoT: n2(a.maoT, b.maoT), maoF: n2(a.maoF, b.maoF), peT: n2(a.peT, b.peT), peF: n2(a.peF, b.peF) };
};
// o boneco com a sua trilha de poses: na hora de cada chave ele passa à pose nova em `dur` s (juntas interpoladas, sem fusão)
export const PalitoT: React.FC<{ quem: Quem; trilha: [number, string][]; vira?: boolean; dur?: number }> = ({ quem, trilha, vira, dur = 0.3 }) => {
  const NOW = useNow();
  let i = 0;
  for (let j = 0; j < trilha.length; j++) if (NOW >= trilha[j][0]) i = j;
  const P = POSES_P[trilha[i][1]], t = trilha[i][0];
  const pose = i > 0 && NOW < t + dur ? lerpPose(POSES_P[trilha[i - 1][1]], P, ioP((NOW - t) / dur)) : P;
  return <Palito quem={quem} P={pose} vira={vira} />;
};
