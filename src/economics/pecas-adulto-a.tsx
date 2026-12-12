// Peças da amostra adulta, VERSÃO A («Bonecos adultos», 11/12/2026): o dono do canal reprovou o 1º episódio por parecer
// infantil e por o boneco se mexer e encostar nos números (Ilha EO12). Tudo aqui é sóbrio: paleta curta (carvão, papel
// quente, verde fundo, latão), tipografia limpa (Inter para números, Source Serif 4 para documento, IBM Plex Mono para
// fonte miúda), impacto só como soco de zoom de 7 % (sem tremor, sem negativo, sem linhas de velocidade), legenda em frases
// curtas numa tarja escura. Cópias próprias do que o motor tem (LayerView, ShotView, Film) para não editar motor.tsx.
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
  const h = delayRender("fontes adulto-a");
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
export const ANUNCIO = { w: 500, h: 510, n287: [20, 172, 456, 82], n77: [20, 334, 400, 82] };
export const Anuncio: React.FC<{ t287: number; t77: number; tFonte: number; tOpiniao: number }> = ({ t287, t77, tFonte, tOpiniao }) => {
  const NOW = useNow(), op = outC(lin(NOW, tOpiniao, tOpiniao + 0.3));
  const num: React.CSSProperties = { left: 20, fontFamily: NUM, fontWeight: 800, fontSize: 100, lineHeight: 1, color: TINTA, letterSpacing: -2.5, whiteSpace: "nowrap" };
  return (
    <div style={{ width: ANUNCIO.w, height: ANUNCIO.h, position: "relative" }}>
      <Folha w={ANUNCIO.w} h={ANUNCIO.h}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 30, textAlign: "center", fontFamily: SERIFA, fontWeight: 600, fontSize: 54, letterSpacing: 8, color: TINTA }}>FOR SALE</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 94, textAlign: "center", fontFamily: SERIFA, fontStyle: "italic", fontSize: 21, color: CINZA }}>Coin laundry · inquire at the counter</div>
        <div style={{ position: "absolute", left: 20, right: 20, top: 128, height: 1.5, background: TINTA }} />
        <div style={{ position: "absolute", left: 20, top: 140, ...cap(20) }}>Asking price</div>
        {op > 0 ? <div style={{ position: "absolute", right: 20, top: 140, opacity: op, ...cap(20, { color: "#7a5a1e" }) }}>an opinion</div> : null}
        {op > 0 ? <div style={{ position: "absolute", left: 10, top: 166, width: 480 * op, height: 104, border: `3px solid ${LATAO}`, borderRadius: 4, boxSizing: "border-box" }} /> : null}
        <Entra t0={t287} style={{ ...num, top: 168 }}>$287,000</Entra>
        <div style={{ position: "absolute", left: 20, right: 20, top: 292, height: 1.5, background: TINTA }} />
        <div style={{ position: "absolute", left: 20, top: 304, ...cap(20) }}>Paid to the owner · a year</div>
        <Entra t0={t77} style={{ ...num, top: 330 }}>$77,000</Entra>
        <Entra t0={tFonte} dur={0.35} style={{ left: 20, right: 20, top: 446, fontFamily: MONO, fontWeight: 500, fontSize: 18, lineHeight: 1.35, color: "#4c4840", whiteSpace: "nowrap" }}>
          <div style={{ height: 1, background: "rgba(36,34,31,.35)", marginBottom: 6 }} />
          BizBuySell · median of laundromats<br />sold in 2025</Entra>
      </Folha>
    </div>
  );
};

// o gráfico da parede (900 × 540): anos até o dinheiro voltar, a lavanderia contra a bolsa
export const GRAF = { w: 900, h: 540, base: 468, u: 13, nA: [96, 286, 330, 104], nB: [470, 64, 400, 104], rot: [100, 246] };
export const Grafico: React.FC<{ tA: number; tB: number; tPaga: number }> = ({ tA, tB, tPaga }) => {
  const NOW = useNow(), gA = outC(lin(NOW, tA, tA + 0.3)), gB = outC(lin(NOW, tB, tB + 0.35)), pg = outC(lin(NOW, tPaga, tPaga + 0.3));
  const { base, u } = GRAF;
  const num: React.CSSProperties = { fontFamily: NUM, fontWeight: 800, fontSize: 140, lineHeight: 0.75, color: TINTA, letterSpacing: -3, whiteSpace: "nowrap", display: "flex", alignItems: "baseline" };
  return (
    <div style={{ width: GRAF.w, height: GRAF.h, position: "relative" }}>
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
        <Entra t0={tB + 0.12} dur={0.35} style={{ left: 702, top: base - 112, width: 196, fontFamily: MONO, fontWeight: 500, fontSize: 20, lineHeight: 1.3, color: "#4c4840" }}>
          S&amp;P 500<br />price ÷<br />earnings <span style={{ whiteSpace: "nowrap" }}><Aprox s={22} cor="#4c4840" />28</span><br />Jan 2026</Entra>
        {/* a-4, «buyers won't pay much more than four years»: rótulo de latão sobre o 4 e um fio sob a coluna */}
        {pg > 0 ? <div style={{ position: "absolute", left: GRAF.rot[0], top: GRAF.rot[1], opacity: pg, ...cap(28, { color: "#7a5a1e", letterSpacing: 3 }) }}>what buyers pay</div> : null}
        {pg > 0 ? <div style={{ position: "absolute", left: 120, top: base + 48, width: 170 * pg, height: 4, background: LATAO }} /> : null}
      </Folha>
    </div>
  );
};

// a folha das quatro linhas e o contrato fechado ao lado (700 × 530): folha em x 0–440, contrato em x 490–680.
// portal = caixa [x, y, w, h] na folha, acima da 1ª régua, onde a câmera mergulha na conta da 1ª linha
export const LINHAS = { w: 700, h: 530, regua: [175, 280, 385, 490], portal: [120, 66, 190, 107], num: [34, 104, 60, 395] };
export const LinhasLease: React.FC<{ tN: number; tLinha: number; portal?: React.ReactNode }> = ({ tN, tLinha, portal }) => {
  const NOW = useNow(), q = outC(lin(NOW, tLinha, tLinha + 0.45));
  return (
    <div style={{ width: LINHAS.w, height: LINHAS.h, position: "relative" }}>
      <Folha w={440} h={LINHAS.h}>
        {LINHAS.regua.map((y, i) => (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: 104, width: 306, top: y, height: i === 3 && q > 0 ? 3 : 1.5, background: i === 3 && q > 0 ? LATAO : "rgba(36,34,31,.55)" }} />
            <Entra t0={tN + 0.1 * i} style={{ left: 34, top: y - 58, fontFamily: NUM, fontWeight: 800, fontSize: 76, lineHeight: 0.75, color: TINTA }}>{i + 1}</Entra>
          </React.Fragment>
        ))}
        {portal ? <div style={{ position: "absolute", left: LINHAS.portal[0], top: LINHAS.portal[1], width: LINHAS.portal[2], height: LINHAS.portal[3] }}>{portal}</div> : null}
      </Folha>
      <div style={{ position: "absolute", left: 490, top: 150, width: 190, height: 290 }}>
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
          <path d="M410 491 C452 491 458 422 490 412" fill="none" stroke={LATAO} strokeWidth={3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - q} />
          <circle cx={490} cy={412} r={5 * q} fill={LATAO} />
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
export const EtiquetaA: React.FC<{ nome: string; papel: string; x: number; y: number; de: number; ate: number }> = ({ nome, papel, x, y, de, ate }) => {
  const NOW = useNow(), o = Math.min(lin(NOW, de, de + 0.25), 1 - lin(NOW, ate - 0.25, ate));
  if (o <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: o, display: "flex", alignItems: "baseline", gap: 10, padding: "6px 14px 7px 12px",
      background: "rgba(14,17,16,.72)", borderLeft: `3px solid ${LATAO_C}`, whiteSpace: "nowrap" }}>
      <span style={{ fontFamily: NUM, fontWeight: 800, fontSize: 32, letterSpacing: 3, color: "#f3eee3" }}>{nome}</span>
      <span style={{ fontFamily: SERIFA, fontStyle: "italic", fontSize: 32, color: "rgba(243,238,227,.86)" }}>{papel}</span>
    </div>
  );
};
