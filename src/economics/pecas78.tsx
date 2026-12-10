// Peças dos capítulos 7 (o veredito) e 8 (o fecho) do episódio da lavanderia («The Economics Of», 10/12/2026): a geometria
// de pose copiada de amostra.tsx (para os dois capítulos), o seletor-medidor com parada de vez, o visor da lavadora, o
// guardanapo da Regra nº 2 escrito no tempo da voz, o papel do Brody e o do Frank, e as peças da parede do Max (cartão da
// pergunta, vaga «YOUR PICK», avião de papel, adesivo de curtir) e a moldura da tela final.
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME, camAt } from "./motor";
import type { Key, Layer } from "./motor";
import { BGP, F, clamp, outC } from "./kit";
import { PX, Wp, pt, Pg, H as H0, lin, DIM, asp, useNow } from "./camadas";
import type { Fig, V2 } from "./camadas";
import { Mostrador } from "./mostrador";
import { CREME, OURO, PETROLEO, PETROLEO_E, VERMELHO } from "./pecas";
import CX from "./caixas.json";

const src = (s: string) => staticFile(FRAME.dir + s);
const BAL = "Baloo", MAO = "Caveat, Baloo", TINTA = "#1d2f8a", MONO = "'Courier New', Courier, monospace";
const bate = (NOW: number, t0: number, k = 1.3, dur = 0.12) => 1 + k * (1 - outC((NOW - t0) / dur));

// ---------- geometria das pinturas e das poses (cópia de amostra.tsx) ----------
// Cena: linha do horizonte (px da pintura) e altura da câmera da pintura (m): quem tem H m e pisa na linha y mede (y − hor)·H/cam px.
export type Cena = { hor: number; cam: number };
// altura da IMAGEM de cada pose em metros (braço erguido ou cadeira mudam a altura da imagem, não a da pessoa)
export const MT = (s: string) => s === "brody-placa" ? 1.3 : s === "brody-dorme" ? 1.25 : s === "frank-pega" ? 1.67 : s === "max-surge" ? 2.1
  : s.startsWith("brody") ? 1.85 : s.startsWith("frank") ? 1.55 : s.startsWith("max") ? 1.75 : 1;
export type Pos = { src: string; x: number; y: number; d: number; hw: number; flip?: boolean };
const mPx = (c: Cena, py: number) => (py - c.hor) / c.cam;
export const pos = (c: Cena, s: string, px: number, py: number, d: number, m = MT(s), flip = false): Pos => {
  const [x, y] = Wp(px, py, d); return { src: s, x, y, d, hw: (m * mPx(c, py) * PX * d) / F, flip };
};
export const como = (p: Pos, s: string, flip = p.flip, x = p.x): Pos => ({ ...p, src: s, flip, x, hw: (p.hw * MT(s)) / MT(p.src) });
export const ponto = (p: Pos, fx: number, fy: number): V2 => pt(p.src, p.x, fx, fy, p.hw, p.y, p.flip);
const FACES: Record<string, [number, number]> = { "frank-pega": [0.42, 0.14], "max-surge": [0.5, 0.27], "max-escreve": [0.42, 0.1] };
export const rosto = (p: Pos): V2 => { const f = FACES[p.src] ?? DIM[p.src].head ?? [0.5, 0.15]; return ponto(p, f[0], f[1]); };
// desloca em x para que o ponto (fx, fy) da pose caia em x = alvo
export const encosta = (p: Pos, fx: number, fy: number, ax: number): Pos => ({ ...p, x: p.x + ax - ponto(p, fx, fy)[0] });
export const larg = (p: Pos) => p.hw * asp(p.src);
export const em = (p: Pos, extra: Partial<Layer> = {}): Layer => ({ ...Pg(p.src, p.x, p.y, p.d, p.hw, { flip: p.flip }), caixa: [0, 0, 1, 1, asp(p.src)], ...extra });
export const fig = (p: Pos): Fig => ({ src: p.src, x: p.x, yF: p.y, d: p.d, hw: p.hw, flip: p.flip });
const CXS = CX as Record<string, number[]>;
export const fatias = (nome: string, ds: number[], extra: (i: number) => Partial<Layer> = () => ({})): Layer[] =>
  BGP("prof/" + nome, ds).map((L, i) => ({ ...L, ...(i > 0 && CXS[`${nome}-p${i}`] ? { caixa: [...CXS[`${nome}-p${i}`], 1.5] as Layer["caixa"] } : {}), ...extra(i) }));
// portal (a pintura seguinte numa camada 1,5:1) com centro c de mundo, altura hp vista com a câmera em z = 0
export const portalH = (node: (w: number, h: number) => React.ReactNode, c: V2, d: number, hp: number, extra: Partial<Layer> = {}): Layer =>
  ({ html: node(hp * 1.5, hp), w: hp * 1.5, h: hp, x: (c[0] * F) / d, y: (c[1] * F) / d, d, sharp: true, ...extra });
// instante em que a câmera passa de z (para tirar camadas que ela atravessa)
export const quando = (ks: Key[], z: number, desde: number) => { for (let i = 1; i < ks.length; i++) if (ks[i][0] >= desde && ks[i][3] >= z && ks[i - 1][3] < z) { const a = ks[i - 1], b = ks[i]; return a[0] + ((z - a[3]) / (b[3] - a[3] || 1)) * (b[0] - a[0]); } return 1e9; };
// pulo de entrada (escala) na troca de pose
export const pulo = (t0: number) => (t: number) => ({ s: 1 + 0.18 * (1 - outC((t - t0) / 0.16)) * (t >= t0 ? 1 : 0) });
export const add = (v: V2, dx: number, dy: number): V2 => [v[0] + dx, v[1] + dy];
// peça em HTML com centro c de mundo
export const H = (node: (w: number, h: number) => React.ReactNode, c: V2, d: number, ww: number, hw: number, extra: Partial<Layer> = {}): Layer => H0(node, c[0], c[1], d, ww, hw, extra);
// poses em sequência: [início, pose, flip?] → camadas com «to» exclusivo e pulo na troca (a 1ª pose entra em «de»)
export type Troca = [number, string, boolean?];
export const seq = (base: Pos, trocas: Troca[], fim = 1e9, de?: number, extra: Partial<Layer> = {}): Layer[] =>
  trocas.map(([t0, s, fl], i) => {
    const p = como(base, s, fl ?? base.flip);
    return em(p, { from: i === 0 ? de : t0, to: i + 1 < trocas.length ? trocas[i + 1][0] : fim, mv: i === 0 && de === undefined ? undefined : pulo(t0), ...extra });
  });
// a pose que vale no instante t (para apontar a câmera e prender peças na mão)
export const poseEm = (base: Pos, trocas: Troca[], t: number): Pos => {
  let k = 0; for (let i = 0; i < trocas.length; i++) if (t >= trocas[i][0]) k = i;
  return como(base, trocas[k][1], trocas[k][2] ?? base.flip);
};

// ---------- o seletor-medidor: o mostrador da lavadora com parada de vez ----------
// face medida no recorte (mostrador.tsx, 10/12): centro (0,491; 0,498) da imagem, raio 0,375 da largura
const FACE_C: [number, number] = [0.491, 0.498], FACE_R = 0.375;
export const MOSTRADOR78 = (c: V2, d: number, hw: number, valor: (t: number) => number, tremor: (t: number) => number, extra: Partial<Layer> = {}): Layer[] => {
  const m = DIM["mostrador"], ww = (hw * m.w) / m.h, D = 2 * FACE_R * ww;
  const cx = c[0] + (FACE_C[0] - 0.5) * ww, cy = c[1] + (FACE_C[1] - 0.5) * hw;
  return [{ src: "mostrador.png", x: (c[0] * F) / d, y: (c[1] * F) / d, h: (hw * F) / d, d, sharp: true, ...extra },
    H0((w, h) => <MostradorT w={w} h={h} valor={valor} tremor={tremor} />, cx, cy, d - 0.01, D, D, { ...extra })];
};
const MostradorT: React.FC<{ w: number; h: number; valor: (t: number) => number; tremor: (t: number) => number }> = ({ w, h, valor, tremor }) => {
  const NOW = useNow();
  return <Mostrador w={w} h={h} valor={valor(NOW)} tremor={tremor(NOW)} />;
};

// ---------- o visor da lavadora (no painel de cima): «HELD BY:» e quem segura a impressora ----------
// estados: [início, texto, cor]; o último texto que já começou é o que aparece, com um piscar na troca
export const Visor: React.FC<{ w: number; h: number; estados: [number, string, string][] }> = ({ w, h, estados }) => {
  const NOW = useNow();
  let k = -1;
  for (let i = 0; i < estados.length; i++) if (NOW >= estados[i][0]) k = i;
  const pisca = k >= 0 && NOW - estados[k][0] < 0.24 ? (Math.floor((NOW - estados[k][0]) * 25) % 2 === 0 ? 0.35 : 1) : 1;
  return (
    <div style={{ width: w, height: h, borderRadius: h * 0.12, background: "linear-gradient(#0c1a17, #13281f)", boxShadow: `inset 0 0 ${h * 0.25}px #000, 0 0 0 ${h * 0.05}px #4b5559`,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontWeight: 700, lineHeight: 1, overflow: "hidden" }}>
      <div style={{ fontSize: h * 0.26, color: "#7fe3a6", letterSpacing: h * 0.02, opacity: 0.85 }}>HELD BY:</div>
      {k >= 0 ? <div style={{ fontSize: h * 0.42, color: estados[k][2], marginTop: h * 0.06, letterSpacing: h * 0.02, opacity: pisca, whiteSpace: "nowrap" }}>{estados[k][1]}</div> : null}
    </div>
  );
};

// ---------- texto escrito à mão (marcador) e traços que se desenham ----------
// Cada trecho se escreve da esquerda para a direita a partir do seu tempo; x, y e size em fração da peça (size da altura).
export type Trecho = { txt: string; t: number; dur: number; x: number; y: number; size: number; cor?: string; peso?: number; fonte?: string; ate?: number };
const Escrito: React.FC<{ T: Trecho; w: number; h: number }> = ({ T, w, h }) => {
  const NOW = useNow();
  if (NOW < T.t || (T.ate !== undefined && NOW >= T.ate)) return null;
  const p = T.dur > 0 ? clamp((NOW - T.t) / T.dur) : 1;
  return (
    <div style={{ position: "absolute", left: T.x * w, top: T.y * h, fontFamily: T.fonte ?? MAO, fontWeight: T.peso ?? 700, fontSize: T.size * h, color: T.cor ?? TINTA,
      whiteSpace: "nowrap", lineHeight: 1, clipPath: `inset(-30% ${(1 - p) * 104 - 4}% -30% -4%)` }}>{T.txt}</div>
  );
};
export type Marca = { d: string; t: number; dur: number; cor?: string; esp?: number };
const Traco: React.FC<{ M: Marca; w: number; h: number }> = ({ M, w, h }) => {
  const NOW = useNow();
  if (NOW < M.t) return null;
  return (
    <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "visible" }}>
      <path d={M.d} fill="none" stroke={M.cor ?? VERMELHO} strokeWidth={(M.esp ?? 0.012) * h} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke"
        pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp((NOW - M.t) / M.dur)} />
    </svg>
  );
};
// elipse à mão em volta do retângulo (x0, y0)–(x1, y1) em milésimos da peça
export const oval = (x0: number, y0: number, x1: number, y1: number) => {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = (x1 - x0) / 2, ry = (y1 - y0) / 2;
  return `M ${cx - rx * 0.9} ${cy - ry * 0.75} C ${cx - rx * 0.2} ${cy - ry * 1.25} ${cx + rx * 1.15} ${cy - ry * 1.05} ${cx + rx * 1.02} ${cy + ry * 0.1} ` +
    `C ${cx + rx * 0.95} ${cy + ry * 1.15} ${cx - rx * 1.1} ${cy + ry * 1.2} ${cx - rx * 1.04} ${cy + ry * 0.05} C ${cx - rx * 1.0} ${cy - ry * 0.6} ${cx - rx * 0.5} ${cy - ry * 0.95} ${cx - rx * 0.1} ${cy - ry * 1.02}`;
};
// caixa à mão (retângulo torto) e sublinhado
export const caixaMao = (x0: number, y0: number, x1: number, y1: number) =>
  `M ${x0 + 6} ${y0 + 4} L ${x1 - 3} ${y0 - 4} L ${x1 + 4} ${y1 - 2} L ${x0 - 4} ${y1 + 5} L ${x0 + 2} ${y0 - 6}`;
export const sublinha = (x0: number, x1: number, y: number) => `M ${x0} ${y + 3} C ${(x0 * 2 + x1) / 3} ${y - 6} ${(x0 + x1 * 2) / 3} ${y + 8} ${x1} ${y - 2}`;
export const xis = (x0: number, y0: number, x1: number, y1: number) => `M ${x0} ${y0} L ${x1} ${y1} M ${x1} ${y0 + 10} L ${x0 + 8} ${y1}`;

// ---------- o guardanapo da Regra nº 2 ----------
// guardanapo.png esticado na camada, com os trechos escritos, as marcas, a conta de água presa no canto e o selo datilografado
export const GuardanapoConta: React.FC<{ w: number; h: number; trechos: Trecho[]; marcas: Marca[]; conta?: number; selo?: [number, string[]]; bate?: number; sai?: [number, number] }> =
  ({ w, h, trechos, marcas, conta, selo, bate: tb, sai }) => {
    const NOW = useNow();
    const s = tb !== undefined && NOW >= tb ? bate(NOW, tb, 0.25, 0.14) : 1;
    // sai: o guardanapo descola e voa para cima e para a direita (abre o vidro, que é o portal)
    const u = sai ? clamp((NOW - sai[0]) / (sai[1] - sai[0])) : 0;
    if (u >= 1) return null;
    const tf = u > 0 ? ` translate(${u * u * w * 1.6}px, ${-u * h * 1.4}px) rotate(${u * 50}deg)` : "";
    return (
      <div style={{ width: w, height: h, position: "relative", transform: `scale(${s}) rotate(-1.2deg)${tf}`, opacity: 1 - u * u }}>
        <Img src={src("guardanapo.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h }} />
        {[[-0.04, -0.03, -32], [0.87, -0.03, 30]].map(([x, y, r], i) => (
          <div key={i} style={{ position: "absolute", left: x * w, top: y * h, width: 0.17 * w, height: 0.065 * h, background: "rgba(246,236,190,.82)",
            transform: `rotate(${r}deg)` }} />
        ))}
        {trechos.map((T, i) => <Escrito key={i} T={T} w={w} h={h} />)}
        {marcas.map((M, i) => <Traco key={"m" + i} M={M} w={w} h={h} />)}
        {conta !== undefined && NOW >= conta ? (
          <div style={{ position: "absolute", left: 0.77 * w, top: 0.23 * h, width: 0.2 * w, height: 0.2 * w * 1161 / 789,
            transform: `rotate(9deg) scale(${bate(NOW, conta, 0.9, 0.13)})`, opacity: clamp((NOW - conta) / 0.05) }}>
            <Img src={src("conta-agua.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
            <div style={{ position: "absolute", left: 0, right: 0, top: "2.5%", textAlign: "center", fontFamily: BAL, fontSize: 0.036 * w, color: "#fff", lineHeight: 1 }}>WATER BILL</div>
            <svg viewBox="0 0 100 100" style={{ position: "absolute", left: "22%", top: "32%", width: "70%", height: "60%", overflow: "visible" }}>
              <path d="M10 52 L40 80 L94 14" fill="none" stroke="#1f9a55" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round"
                pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp((NOW - conta - 0.12) / 0.25)} />
            </svg>
          </div>
        ) : null}
        {selo && NOW >= selo[0] ? (
          <div style={{ position: "absolute", left: 0.1 * w, right: 0.1 * w, bottom: 0.05 * h, background: "#fbf8ef", boxShadow: "0 2px 4px rgba(0,0,0,.3)",
            padding: `${0.01 * h}px ${0.02 * w}px`, fontFamily: MONO, fontWeight: 700, color: "#33414a", fontSize: 0.03 * h, lineHeight: 1.25,
            transform: "rotate(0.8deg)", opacity: clamp((NOW - selo[0]) / 0.2) }}>
            {selo[1].map((l, i) => <div key={i}>{l}</div>)}
          </div>
        ) : null}
      </div>
    );
  };

// ---------- texto escrito num papel que a pose segura (o contrato do Brody, o do Frank) ----------
export const PapelTexto: React.FC<{ w: number; h: number; linhas: Trecho[]; marcas?: Marca[]; rot?: number }> = ({ w, h, linhas, marcas = [], rot = 0 }) => (
  <div style={{ width: w, height: h, position: "relative", transform: `rotate(${rot}deg)` }}>
    {linhas.map((T, i) => <Escrito key={i} T={T} w={w} h={h} />)}
    {marcas.map((M, i) => <Traco key={"m" + i} M={M} w={w} h={h} />)}
  </div>
);

// ---------- carimbo grande (texto) que bate ----------
export const Carimbo: React.FC<{ w: number; h: number; txt: string; from: number; rot?: number }> = ({ w, h, txt, from, rot = -8 }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const k = 1 + 1.4 * (1 - outC((NOW - from) / 0.12));
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: BAL, fontSize: h * 0.62, lineHeight: 1, color: "#c81e1e", border: `${h * 0.07}px solid #c81e1e`, borderRadius: h * 0.12,
        padding: `${h * 0.08}px ${h * 0.18}px 0`, background: "rgba(255,248,236,.92)", transform: `rotate(${rot}deg) scale(${k})`, opacity: clamp((NOW - from) / 0.04),
        whiteSpace: "nowrap", letterSpacing: h * 0.03 }}>{txt}</div>
    </div>
  );
};

// ---------- a moeda que vai da mão do Brody para a fenda (some no fim) ----------
export const moedaVoa = (de: V2, ate: V2, d: number, t0: number, t1: number, tam: number): Layer => ({
  src: "moeda.png", x: (de[0] * F) / d, y: (de[1] * F) / d, h: (tam * F) / d, d, from: t0, to: t1, sharp: true,
  mv: (t) => { const u = outC(lin(t, t0, t1)); const x = (ate[0] - de[0]) * u, y = (ate[1] - de[1]) * u - 120 * Math.sin(u * Math.PI);
    return { dx: (x * F) / d, dy: (y * F) / d, rot: (t - t0) * 600, s: 1 - 0.45 * u }; },
});

// camada presa à câmera (cobre a tela inteira na profundidade d)
export const hud = (cam: Key[], d: number, node: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html: node(2200, 1300), w: 2200, h: 1300, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d, s: (d - c[3]) / d }; },
});

// =====================================================================================================================
// Parede do Max (capítulo 8)
// =====================================================================================================================
// cartão da pergunta (o cartão de fichário do canal), escrito no tempo da voz
export const CartaoPergunta: React.FC<{ w: number; h: number; from: number; trechos: Trecho[]; marcas: Marca[] }> = ({ w, h, from, trechos, marcas }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const s = bate(NOW, from, 1.0, 0.14), r = 2 - 7 * (1 - outC((NOW - from) / 0.14));
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${s}) rotate(${r}deg)` }}>
      <Img src={src("cartao-caso.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h }} />
      {trechos.map((T, i) => <Escrito key={i} T={T} w={w} h={h} />)}
      {marcas.map((M, i) => <Traco key={"m" + i} M={M} w={w} h={h} />)}
    </div>
  );
};
// a vaga do melhor comentário: contorno tracejado «YOUR PICK» e o alfinete dourado que cai no «pinned»
export const Vaga: React.FC<{ w: number; h: number; from: number; pino: number }> = ({ w, h, from, pino }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const o = clamp((NOW - from) / 0.25), q = clamp((NOW - pino + 0.16) / 0.16);
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      <div style={{ position: "absolute", inset: 0, border: `${h * 0.03}px dashed rgba(251,246,232,.95)`, borderRadius: h * 0.04, background: "rgba(20,30,28,.35)",
        display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", fontFamily: BAL, color: "#fbf6e8", lineHeight: 1 }}>
        <div style={{ fontSize: h * 0.21, letterSpacing: 3 }}>YOUR PICK</div>
        <div style={{ fontSize: h * 0.1, marginTop: h * 0.06, letterSpacing: 1 }}>best comment goes here</div>
      </div>
      {NOW >= pino - 0.16 ? (
        <div style={{ position: "absolute", left: w * 0.5 - h * 0.11, top: -h * 0.17 - (1 - outC(q)) * h * 0.9, width: h * 0.22, height: h * 0.3,
          transform: `scale(${NOW >= pino ? bate(NOW, pino, 0.4, 0.12) : 1})` }}>
          <svg viewBox="0 0 40 56" style={{ width: "100%", height: "100%", overflow: "visible" }}>
            <ellipse cx={22} cy={16} rx={15} ry={13} fill="rgba(0,0,0,.3)" />
            <ellipse cx={20} cy={14} rx={15} ry={13} fill="#e9b53c" stroke="#7a5316" strokeWidth={2} />
            <ellipse cx={15} cy={10} rx={5} ry={4} fill="#fff3c4" opacity={0.8} />
            <rect x={14} y={24} width={12} height={12} rx={3} fill="#c8902a" stroke="#7a5316" strokeWidth={2} />
            <path d="M20 36 L20 54" stroke="#9aa0a4" strokeWidth={3} strokeLinecap="round" />
          </svg>
        </div>
      ) : null}
    </div>
  );
};
// avião de papel (o ícone de «enviar»), na mão do Frank e depois voando em arco para fora do quadro, na direção da câmera
export const Aviao: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg viewBox="0 0 120 80" style={{ width: w, height: h, overflow: "visible" }}>
    <path d="M10 46 L122 12 L76 80 Z" fill="rgba(0,0,0,.25)" />
    <path d="M4 40 L116 6 L70 74 Z" fill="#fbf8ef" stroke="#40505a" strokeWidth={3} strokeLinejoin="round" />
    <path d="M116 6 L44 50 L70 74" fill="#e2dccb" stroke="#40505a" strokeWidth={3} strokeLinejoin="round" />
    <path d="M44 50 L40 70 L58 58" fill="#cfc7b2" stroke="#40505a" strokeWidth={3} strokeLinejoin="round" />
  </svg>
);
export const aviaoVoo = (mao: V2, d: number, de: number, t0: number, t1: number, tam: number, alvo: V2): Layer => ({
  html: <Aviao w={tam * 1.5} h={tam} />, w: tam * 1.5, h: tam, x: (mao[0] * F) / d, y: (mao[1] * F) / d, d, sharp: true, from: de, to: t1,
  mv: (t) => {
    if (t < t0) return { rot: -14 + 4 * Math.sin(t * 6), s: outC(lin(t, de, de + 0.15)) };
    const u = lin(t, t0, t1), e = u * u * (3 - 2 * u);
    const x = (alvo[0] - mao[0]) * e, y = (alvo[1] - mao[1]) * e - 220 * Math.sin(e * Math.PI);
    return { dx: (x * F) / d, dy: (y * F) / d, rot: -14 - 16 * Math.sin(e * Math.PI) + 12 * e, s: 1 + 2.4 * e * e };
  },
});
// adesivo de curtir: o selo dourado (adesivo.png) com a mão de joinha desenhada e «LIKE»
export const AdesivoLike: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const s = bate(NOW, t0, 1.2, 0.13);
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: clamp((NOW - t0) / 0.04), transform: `rotate(-8deg) scale(${s})` }}>
      <Img src={src("adesivo.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h }} />
      <svg viewBox="0 0 100 100" style={{ position: "absolute", left: "26%", top: "14%", width: "48%", height: "48%" }}>
        <path d="M30 46 L44 18 C48 10 58 12 57 22 L55 38 L78 38 C86 38 90 45 88 52 L82 78 C80 85 75 88 68 88 L30 88 Z" fill="#fff8e1" stroke="#5a3a06" strokeWidth={5} strokeLinejoin="round" />
        <rect x={10} y={44} width={20} height={46} rx={4} fill="#fff8e1" stroke="#5a3a06" strokeWidth={5} />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: "63%", textAlign: "center", fontFamily: BAL, fontSize: h * 0.2, color: "#5a3a06", letterSpacing: 3, lineHeight: 1 }}>LIKE</div>
    </div>
  );
};

// ---------- a tela final (fora do mundo, em px da tela): as duas áreas livres para os elementos do Studio ----------
// retângulo 16:9 com 40 % da largura à direita (vídeo) e o círculo embaixo à esquerda (inscrição), de 380 s a 396 s.
// A moldura fica POR FORA do retângulo; o miolo (petróleo + o nome do outro vídeo) é o que o elemento do Studio cobre.
export const RET = { x: 1092, y: 196, w: 768, h: 432 }, CIRC = { cx: 250, cy: 812, r: 140 };
export const TelaFinal: React.FC<{ de: number; ate: number; nome: number }> = ({ de, ate, nome }) => {
  const NOW = useNow();
  const o = Math.min(clamp((NOW - de) / 0.35), 1 - clamp((NOW - ate + 0.3) / 0.3));
  if (o <= 0) return null;
  const n = clamp((NOW - nome) / 0.2);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: o, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: RET.x - 12, top: RET.y - 12, width: RET.w + 24, height: RET.h + 24, borderRadius: 20, border: `7px solid ${OURO}`,
        boxShadow: "0 14px 34px rgba(0,0,0,.55)", background: `linear-gradient(135deg, ${PETROLEO}, ${PETROLEO_E})`, boxSizing: "border-box",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: BAL, color: CREME, lineHeight: 1 }}>
        <div style={{ fontSize: 40, letterSpacing: 2, opacity: 0.85 }}>another one on the channel</div>
        <div style={{ fontSize: 92, letterSpacing: 4, marginTop: 20, color: OURO, opacity: n, transform: `scale(${0.7 + 0.3 * outC(n)})` }}>THE CAR WASH</div>
      </div>
      <div style={{ position: "absolute", left: CIRC.cx - CIRC.r - 10, top: CIRC.cy - CIRC.r - 10, width: 2 * CIRC.r + 20, height: 2 * CIRC.r + 20, borderRadius: "50%",
        border: `7px solid ${OURO}`, background: `radial-gradient(circle, ${PETROLEO} 0, ${PETROLEO_E} 100%)`, boxSizing: "border-box", boxShadow: "0 10px 26px rgba(0,0,0,.5)" }} />
    </div>
  );
};
