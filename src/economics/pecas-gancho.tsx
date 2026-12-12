// Peças da amostra «gancho» do «The Economics Of» (12/12/2026): o filme de adulto esperto com energia de edição que
// substitui o sóbrio que deu sono (v4). Pedido: videos/economics-of-lavanderia/pedidos/amostra-gancho.md (worktree
// the-economics-of-camadas do my-hub). Tudo aqui é genérico; os planos ficam em gancho.tsx.
//   · câmera 2D com paralaxe por camada (p = quanto a camada acompanha a câmera), empurrão com freio, soco de zoom seco
//   · impacto de anime: clarão de 2 quadros, entrada 1,35 → 1,0 em 5 quadros, tremida de ≤ 5 quadros só na placa
//   · número-estrela em Baloo 2 ExtraBold com contorno grosso e sombra dura (a caixa sai das métricas da fonte, sem medir
//     no navegador), carimbo, legenda, selo, notas e moedas caindo, raios, armadilha que fecha, mandíbulas sobre o quadro
//   · boneco recortado com boca e piscada por código (cópia do Boneco do proprio.tsx), respiração, pulinho de entrada,
//     tom de neon (multiplicar azul pela máscara do próprio recorte) e aura magenta desenhada (nada de drop-shadow)
import React from "react";
import { AbsoluteFill, Img, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { FPS } from "./motor";

export const useT = () => useCurrentFrame() / FPS;
export const c01 = (v: number) => Math.max(0, Math.min(1, v));
export const lin = (t: number, a: number, b: number) => c01((t - a) / (b - a));
export const outC = (p: number) => 1 - Math.pow(1 - c01(p), 3);
export const ioC = (p: number) => { const q = c01(p); return q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2; };
export const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
export const DIR = "economics/gancho/";
export const DIR_R = "economics/proprio-r/";

// ---------- paleta ----------
export const COR = {
  creme: "#FFF6DC", marrom: "#3A1E0E", laranja: "#FF7A1A",            // manhã: número, contorno, palavra de apoio
  amarelo: "#FFF36B", magenta: "#FF3FD0", ciano: "#5EF3FF", roxo: "#24093F", // neon
  legChaveDia: "#FFD23F", legChaveNeon: "#FF5BD8", vermelho: "#D7282E",
  dan: "#8EBBEA", banco: "#22424F", verde: "#3BAA5E", ouro: "#F2B33D",
};
export type Tema = "dia" | "neon";

// ---------- fonte ----------
export const BALOO = "BalooGancho";
export const carregaFonte = () => {
  if (typeof document === "undefined") return;
  const h = delayRender("fonte gancho");
  new FontFace(BALOO, `url(${staticFile("fonts/Baloo2-800.woff2")})`, { weight: "800" }).load()
    .then((f) => { document.fonts.add(f); continueRender(h); }).catch((e) => { console.error(e); continueRender(h); });
};
// métricas por caractere (milésimos do corpo): [avanço, x0, x1, y0, y1] da tinta (fontTools, Baloo2-800.ttf)
export const MET: Record<string, [number, number, number, number, number]> = {'$': [565, 44, 525, -94, 703], '0': [606, 35, 571, -16, 623], '1': [393, 10, 325, -8, 615], '2': [522, 35, 487, 0, 623], '3': [518, 25, 483, -16, 623], '4': [602, 31, 587, -8, 615], '5': [522, 45, 500, -16, 608], '6': [558, 35, 526, -16, 623], '7': [482, 20, 472, -8, 608], '8': [560, 31, 535, -18, 625], '9': [558, 32, 523, -16, 623], ',': [243, -10, 219, -115, 178], '.': [238, 22, 216, -17, 179], '−': [505, 30, 475, 222, 356], '-': [354, 30, 324, 186, 323], '÷': [525, 30, 495, 41, 538], '%': [799, 29, 770, -8, 617], '?': [498, 24, 463, -17, 636], '!': [298, 53, 245, -18, 635], "'": [219, 25, 191, 368, 635], ' ': [200, 0, 0, 0, 0], 'A': [627, 23, 610, -11, 616], 'B': [619, 65, 585, -16, 623], 'C': [571, 35, 543, -18, 625], 'D': [666, 65, 631, -16, 623], 'E': [548, 65, 510, -3, 606], 'F': [531, 65, 509, -8, 606], 'G': [664, 35, 614, -18, 625], 'H': [672, 65, 607, -8, 617], 'I': [305, 65, 240, -8, 617], 'J': [412, 21, 350, -15, 617], 'K': [615, 65, 598, -11, 617], 'L': [513, 65, 488, -3, 617], 'M': [797, 52, 751, -8, 610], 'N': [679, 65, 614, -8, 617], 'O': [703, 35, 668, -18, 625], 'P': [581, 65, 557, -8, 623], 'Q': [705, 35, 705, -158, 625], 'R': [609, 65, 581, -10, 623], 'S': [551, 40, 521, -18, 625], 'T': [556, 18, 536, -8, 606], 'U': [664, 62, 602, -18, 617], 'V': [634, 17, 611, -10, 609], 'W': [863, 25, 832, -8, 610], 'X': [601, 23, 580, -8, 612], 'Y': [574, 5, 562, -8, 609], 'Z': [560, 34, 530, 0, 609], '·': [238, 22, 216, 173, 369], '(': [305, 42, 303, -136, 668], ')': [305, 3, 264, -136, 668], '&': [673, 36, 649, -16, 623], ':': [258, 32, 232, -17, 493]};
// typo (fsSelection USE_TYPO_METRICS): ascender 1078, descender 524 → com line-height 1 a linha de base fica a 0,777 do corpo
export const BASE = 0.5 + (1.078 - 0.524) / 2;
export type Caixa = [number, number, number, number];
// caixa de tinta de um texto de corpo s cuja caixa de linha começa em (left, top)
export const tinta = (txt: string, s: number, left: number, top: number) => {
  let x = 0, a = 1e9, b = -1e9, lo = 1e9, hi = -1e9;
  for (const ch of txt) {
    const m = MET[ch] ?? MET["0"];
    if (m[1] !== m[2]) { a = Math.min(a, x + m[1]); b = Math.max(b, x + m[2]); lo = Math.min(lo, m[3]); hi = Math.max(hi, m[4]); }
    x += m[0];
  }
  const k = s / 1000, bl = top + BASE * s;
  return { adv: x * k, box: [left + a * k, bl - hi * k, (b - a) * k, (hi - lo) * k] as Caixa };
};
export const avanco = (txt: string, s: number) => tinta(txt, s, 0, 0).adv;
export const uniao = (cs: Caixa[]): Caixa => { const x0 = Math.min(...cs.map((c) => c[0])), y0 = Math.min(...cs.map((c) => c[1])), x1 = Math.max(...cs.map((c) => c[0] + c[2])), y1 = Math.max(...cs.map((c) => c[1] + c[3]));
  return [x0, y0, x1 - x0, y1 - y0]; };
export const infla = (c: Caixa, m: number): Caixa => [c[0] - m, c[1] - m, c[2] + 2 * m, c[3] + 2 * m];

// ---------- câmera ----------
// a câmera olha o ponto (960 + x, 540 + y) do layout com zoom z; uma camada de paralaxe p acompanha p vezes (placa ao
// fundo ≈ 0,6; boneco 1; peça de primeiro plano 1,3). Repouso = {1, 0, 0}: é nele que as caixas dos números são medidas.
export type Cam = { z: number; x: number; y: number };
export const CAM0: Cam = { z: 1, x: 0, y: 0 };
export const camMix = (a: Cam, b: Cam, p: number): Cam => ({ z: a.z + (b.z - a.z) * p, x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p });
// empurrão: de `de` até `para` em n quadros, com freio no fim (sai rápido, assenta), depois parado
export const empurra = (t: number, t0: number, de: Cam, para: Cam = CAM0, n = 7) => camMix(de, para, outC((t - t0) / (n / FPS)));
// mergulho: acelera e freia em `dur` s (≤ 0,5 s)
export const mergulha = (t: number, t0: number, dur: number, de: Cam, para: Cam) => camMix(de, para, ioC((t - t0) / dur));
export const Camada: React.FC<{ cam: Cam; p?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ cam, p = 1, children, style }) => {
  const zp = 1 + (cam.z - 1) * p, tx = 960 + cam.x * p, ty = 540 + cam.y * p;
  return <AbsoluteFill style={{ transformOrigin: "0 0", transform: `translate(960px, 540px) scale(${zp}) translate(${-tx}px, ${-ty}px)`, ...style }}>{children}</AbsoluteFill>;
};
// soco de zoom: salto seco de escala em torno do rosto (ou de outro ponto), com 2 quadros de passada; vale até o fim do plano
export type Soco = [number, number, number, number];   // [instante, escala, x, y]
export const socoEm = (socos: Soco[], t: number) => {
  let s: Soco | null = null;
  for (const x of socos) if (t >= x[0]) s = x;
  if (!s) return { k: 1, x: 960, y: 540 };
  const f = (t - s[0]) * FPS, extra = f < 1 ? 0.045 : f < 2 ? 0.015 : 0;
  return { k: s[1] * (1 + extra), x: s[2], y: s[3] };
};
export const Socado: React.FC<{ socos: Soco[]; children: React.ReactNode }> = ({ socos, children }) => {
  const t = useT(), s = socoEm(socos, t);
  if (s.k === 1) return <>{children}</>;
  return <AbsoluteFill style={{ transformOrigin: `${s.x}px ${s.y}px`, transform: `scale(${s.k})` }}>{children}</AbsoluteFill>;
};

// ---------- impacto ----------
const ruido = (t: number, k: number) => Math.sin(t * 91.7 + k) * 0.6 + Math.sin(t * 37.3 + k * 2.1) * 0.4;
// tremida da placa: ≤ 5 quadros depois de cada batida, amplitude que cai a zero
export const tremor = (hits: number[], t: number, amp = 16, n = 5) => {
  let x = 0, y = 0;
  for (const h of hits) { const f = (t - h) * FPS; if (f >= 0 && f < n) { const a = amp * (1 - f / n); x += ruido(t, h) * a; y += ruido(t, h + 3) * a; } }
  return { x, y };
};
// escala de entrada de número ou carimbo: 1,35 → 1,0 em 5 quadros, passando um pouco e voltando; depois imóvel
const ENTRA_K = [1.35, 1.17, 1.04, 0.97, 1.0];
export const entraK = (t: number, t0: number) => { const f = Math.floor((t - t0) * FPS + 1e-6); return f < 0 ? 0 : f >= ENTRA_K.length ? 1 : ENTRA_K[f]; };
// clarão de 2 quadros sobre o quadro inteiro
export const Clarao: React.FC<{ hits: number[]; cor?: string }> = ({ hits, cor = "#FFF8E8" }) => {
  const t = useT();
  let o = 0;
  for (const h of hits) { const f = Math.floor((t - h) * FPS + 1e-6); if (f === 0) o = Math.max(o, 0.82); else if (f === 1) o = Math.max(o, 0.34); }
  return o > 0 ? <AbsoluteFill style={{ background: cor, opacity: o }} /> : null;
};

// ---------- placas ----------
// placa 1536 × 1024 escalada k vezes, com o ponto (ax, ay) da placa no ponto (sx, sy) do layout; véu = cor por cima
export type PlacaDef = { src: string; k: number; ax?: number; ay?: number; sx?: number; sy?: number; veu?: string };
export const Placa: React.FC<{ d: PlacaDef; treme?: { x: number; y: number } }> = ({ d, treme = { x: 0, y: 0 } }) => {
  const { src, k, ax = 768, ay = 512, sx = 960, sy = 540, veu } = d;
  return (
    <>
      <Img src={staticFile(DIR + src)} style={{ position: "absolute", left: sx - ax * k + treme.x, top: sy - ay * k + treme.y, width: 1536 * k, height: 1024 * k }} maxRetries={10} />
      {veu ? <div style={{ position: "absolute", left: -400, top: -400, width: 2720, height: 1880, background: veu }} /> : null}
    </>
  );
};
// fundo chapado quente com raios girando devagar (por código)
export const Raios: React.FC<{ tema?: Tema; t0: number; treme?: { x: number; y: number } }> = ({ tema = "dia", t0, treme = { x: 0, y: 0 } }) => {
  const t = useT(), a = (t - t0) * 6;
  const [c1, c2, fundo] = tema === "dia" ? ["#FFB531", "#FF9B22", "#F08A1C"] : ["#3A0E66", "#250848", "#1A0636"];
  return (
    <AbsoluteFill style={{ background: fundo, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: -1040 + treme.x, top: -1460 + treme.y, width: 4000, height: 4000, transform: `rotate(${a}deg)`,
        background: `repeating-conic-gradient(from 0deg at 50% 50%, ${c1} 0deg 9deg, ${c2} 9deg 18deg)` }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 46%, rgba(255,236,190,.38) 0%, rgba(255,236,190,0) 46%, rgba(70,24,4,.38) 100%)" }} />
    </AbsoluteFill>
  );
};

// ---------- texto ----------
const TXT: React.CSSProperties = { position: "absolute", fontFamily: BALOO, fontWeight: 800, lineHeight: 1, whiteSpace: "nowrap", fontKerning: "none", fontVariantLigatures: "none", letterSpacing: 0 };
export type NumDef = {
  id: string; plano: string; tipo: "numero" | "carimbo" | "rotulo";
  t0: number;                       // entra (com impacto, quando `impacto` não é false)
  corte: number;                    // fim do plano em que está (a janela fecha 3 quadros antes)
  txt: string; s: number; x: number; y: number; ancora?: "esq" | "centro";   // x = esquerda ou centro do avanço; y = topo da caixa de linha
  tema?: Tema; cor?: string; impacto?: boolean; rot?: number;
  apoio?: { txt: string; s: number; dy: number; cor?: string };   // palavra de apoio embaixo, centrada na tinta do número (dy = topo da linha)
  fonte?: { txt: string; dy: number };                              // a prova (fonte da pesquisa), letra pequena embaixo
  pad?: [number, number];                                           // carimbo: folga da moldura
  ox?: number;                                                      // origem do pulo de entrada na largura da tinta (0,5 = centro)
};
export const sw = (s: number) => Math.round(s * 0.1);               // contorno (centrado: metade fica para fora)
export const somb = (s: number): [number, number] => [Math.round(s * 0.032), Math.round(s * 0.046)];
export const leftDe = (d: { txt: string; s: number; x: number; ancora?: string }) => (d.ancora === "centro" ? d.x - avanco(d.txt, d.s) / 2 : d.x);
// caixa do número (a da regra dos 60 px): tinta + metade do contorno + sombra dura
export const caixaNum = (d: NumDef): Caixa => {
  const { box } = tinta(d.txt, d.s, leftDe(d), d.y), m = sw(d.s) / 2, [dx, dy] = somb(d.s);
  return [box[0] - m, box[1] - m, box[2] + 2 * m + dx, box[3] + 2 * m + dy];
};
export const caixaApoio = (d: NumDef): Caixa | null => {
  if (!d.apoio) return null;
  const c = tinta(d.txt, d.s, leftDe(d), d.y).box, cx = c[0] + c[2] / 2, a = d.apoio, l = cx - avanco(a.txt, a.s) / 2, b = tinta(a.txt, a.s, l, d.y + a.dy).box, m = sw(a.s) / 2, [dx, dy] = somb(a.s);
  return [b[0] - m, b[1] - m, b[2] + 2 * m + dx, b[3] + 2 * m + dy];
};
export const janelaDe = (d: NumDef): [number, number] => [d.t0, Math.min(d.t0 + 0.8, d.corte - 3 / FPS)];

// o texto grande com contorno e sombra dura (duas cópias: a sombra deslocada embaixo, a letra em cima)
export const Grande: React.FC<{ txt: string; s: number; left: number; top: number; cor: string; contorno: string; sombra: string; brilho?: string }> = ({ txt, s, left, top, cor, contorno, sombra, brilho }) => {
  const [dx, dy] = somb(s), w = sw(s);
  const base: React.CSSProperties = { ...TXT, fontSize: s, WebkitTextStroke: `${w}px ${contorno}`, paintOrder: "stroke fill" };
  return (
    <>
      <div style={{ ...base, left: left + dx, top: top + dy, color: sombra, WebkitTextStroke: `${w}px ${sombra}` }}>{txt}</div>
      <div style={{ ...base, left, top, color: cor, textShadow: brilho }}>{txt}</div>
    </>
  );
};
export const estilo = (tema: Tema, apoio = false, cor?: string) => tema === "dia"
  ? { cor: cor ?? (apoio ? COR.laranja : COR.creme), contorno: COR.marrom, sombra: "#2A1408", brilho: undefined as string | undefined }
  : { cor: cor ?? (apoio ? COR.ciano : COR.amarelo), contorno: COR.roxo, sombra: "#120424",
      brilho: `0 0 18px ${apoio ? "rgba(94,243,255,.9)" : "rgba(255,63,208,.95)"}, 0 0 46px ${apoio ? "rgba(94,243,255,.55)" : "rgba(255,63,208,.6)"}` as string | undefined };

// número-estrela: entra com 1,35 → 1,0 em 5 quadros (em torno do centro da tinta) e fica imóvel
export const NumG: React.FC<{ d: NumDef }> = ({ d }) => {
  const t = useT(), k = d.impacto === false ? (t >= d.t0 ? 1 : 0) : entraK(t, d.t0);
  if (k <= 0 || t >= d.corte) return null;
  const tema = d.tema ?? "dia", left = leftDe(d), c = tinta(d.txt, d.s, left, d.y).box, cx = c[0] + c[2] / 2, cy = c[1] + c[3] / 2;
  const e = estilo(tema, false, d.cor);
  let apoio: React.ReactNode = null;
  if (d.apoio) {
    const a = d.apoio, ea = estilo(tema, true, a.cor);
    apoio = <Grande txt={a.txt} s={a.s} left={cx - avanco(a.txt, a.s) / 2} top={d.y + a.dy} cor={ea.cor} contorno={ea.contorno} sombra={ea.sombra} brilho={a.cor ? undefined : ea.brilho} />;
  }
  let fonte: React.ReactNode = null;
  if (d.fonte) {
    fonte = (
      <div style={{ ...TXT, left: cx, top: d.y + d.fonte.dy, transform: "translateX(-50%)", padding: "6px 18px 8px", borderRadius: 8,
        background: tema === "dia" ? "rgba(42,20,8,.8)" : "rgba(18,4,36,.82)", fontSize: 30, color: tema === "dia" ? "#FFF1D6" : "#CFFBFF", letterSpacing: 0.5 }}>{d.fonte.txt}</div>
    );
  }
  return (
    <AbsoluteFill style={{ transformOrigin: `${c[0] + c[2] * (d.ox ?? 0.5)}px ${cy}px`, transform: `scale(${k}) rotate(${d.rot ?? 0}deg)` }}>
      <Grande txt={d.txt} s={d.s} left={left} top={d.y} cor={e.cor} contorno={e.contorno} sombra={e.sombra} brilho={e.brilho} />
      {apoio}{fonte}
    </AbsoluteFill>
  );
};

// carimbo: texto vermelho com moldura, girado; entra com o mesmo impacto. x, y = centro
const CAR_H = (s: number) => s * 0.72;
export const caixaCarimbo = (d: NumDef): Caixa => {
  const w = avanco(d.txt, d.s) + 2 * (d.pad?.[0] ?? 34), h = CAR_H(d.s) + 2 * (d.pad?.[1] ?? 22), r = Math.abs((d.rot ?? 0) * Math.PI / 180);
  const W = w * Math.cos(r) + h * Math.sin(r) + 8, H = w * Math.sin(r) + h * Math.cos(r) + 10;   // + a sombra dura
  return [d.x - (W - 8) / 2, d.y - (H - 10) / 2, W, H];
};
export const Carimbo: React.FC<{ d: NumDef }> = ({ d }) => {
  const t = useT(), k = entraK(t, d.t0);
  if (k <= 0 || t >= d.corte) return null;
  const px = d.pad?.[0] ?? 34, py = d.pad?.[1] ?? 22, w = avanco(d.txt, d.s) + 2 * px, h = CAR_H(d.s) + 2 * py, cor = d.cor ?? COR.vermelho, b = Math.round(d.s * 0.09);
  // a linha de base do texto fica no pé da caixa de altura de maiúscula (0,62 do corpo)
  const top = py - b + 0.62 * d.s - BASE * d.s + (CAR_H(d.s) - 0.62 * d.s) / 2;
  return (
    <div style={{ position: "absolute", left: d.x - w / 2, top: d.y - h / 2, width: w, height: h, transform: `rotate(${d.rot ?? 0}deg) scale(${k})`, transformOrigin: "50% 50%",
      border: `${b}px solid ${cor}`, borderRadius: d.s * 0.14, boxSizing: "border-box", background: "rgba(255,246,228,.92)", boxShadow: "8px 10px 0 rgba(42,20,8,.55)" }}>
      <div style={{ ...TXT, left: px - b, top, fontSize: d.s, color: cor }}>{d.txt}</div>
    </div>
  );
};

// ---------- legenda ----------
// entradas escritas à mão: [início, texto, palavra-chave]; cada uma fica no ar até a próxima (nunca some)
export type Leg = [number, string, string?];
export const LEG_TOPO = 952, LEG_S = 84;
export const Legenda: React.FC<{ L: Leg[]; neon: (t: number) => boolean }> = ({ L, neon }) => {
  const t = useT();
  let i = -1;
  for (let k = 0; k < L.length; k++) if (t >= L[k][0]) i = k;
  if (i < 0) return null;
  const [t0, txt, chave = ""] = L[i], pop = Math.min(1, (t - t0) * FPS / 3), nz = neon(t);
  // «@NOME»: a frase é só o número grande na tela; no lugar dela, a etiqueta de quem fala (não é legenda de fala)
  if (txt.startsWith("@")) {
    const nome = txt.slice(1), cor = nome === "DAN" ? COR.dan : "#7DCB86";
    return (
      <AbsoluteFill style={{ alignItems: "center" }}>
        <div style={{ ...TXT, position: "absolute", top: LEG_TOPO + 8, fontSize: 56, padding: "10px 30px 12px", borderRadius: 40, background: cor, color: "#1E0F06",
          border: "6px solid #1E0F06", boxShadow: "5px 7px 0 #1E0F06", letterSpacing: 4, transform: `scale(${0.9 + 0.1 * pop})` }}>{nome}</div>
      </AbsoluteFill>
    );
  }
  const j = chave ? txt.indexOf(chave) : -1;
  const partes = j >= 0 ? [txt.slice(0, j), chave, txt.slice(j + chave.length)] : [txt, "", ""];
  return (
    <AbsoluteFill style={{ alignItems: "center" }}>
      <div style={{ ...TXT, top: LEG_TOPO, fontSize: LEG_S, color: "#FFFBF0", WebkitTextStroke: "14px #1E0F06", paintOrder: "stroke fill",
        textShadow: "5px 7px 0 #1E0F06", transform: `scale(${0.9 + 0.1 * pop})`, transformOrigin: "50% 50%" }}>
        {partes[0]}<span style={{ color: nz ? COR.legChaveNeon : COR.legChaveDia }}>{partes[1]}</span>{partes[2]}
      </div>
    </AbsoluteFill>
  );
};
// caixa da legenda (para a conferência): centrada, tinta das maiúsculas + metade do contorno + sombra
export const caixaLegenda = (txt: string): Caixa => { const a = avanco(txt, LEG_S), b = tinta(txt, LEG_S, 960 - a / 2, LEG_TOPO).box; return [b[0] - 7, b[1] - 7, b[2] + 19, b[3] + 21]; };
// selo do canal, pequeno, num canto
export const Selo: React.FC<{ de: number; ate: number }> = ({ de, ate }) => {
  const t = useT();
  if (t < de || t >= ate) return null;
  return <div style={{ ...TXT, left: 40, top: 34, fontSize: 30, padding: "8px 18px 10px", borderRadius: 10, background: "rgba(30,14,6,.72)", color: "#FFF1D6", letterSpacing: 0.6 }}>Fictional characters. Real numbers.</div>;
};

// ---------- gente ----------
// boca e olhos em fração da imagem (do proprio.tsx: boca.py e olhos.py): boca fechada [x, y, largura]; olhos [x, y, w, h]
export type RImg = { boca?: [number, number, number]; olhos?: [number, number, number, number][] };
const PELE: Record<string, string> = { DAN: "#fdede0", GENE: "#fde9d8" };
export type Palavra = { text: string; start: number; end: number; quem: string };
export const abreBoca = (W: Palavra[], quem: string, t: number) => {
  for (const w of W) if (w.quem === quem && t >= w.start && t < w.end) {
    const d = w.end - w.start, n = Math.max(1, Math.round(d / 0.17)), u = ((t - w.start) / d) * n;
    return Math.pow(Math.sin(Math.PI * (u % 1)), 0.8);
  }
  return 0;
};
export type AtorDef = {
  src: string; dir?: string; asp: number;     // arquivo (sem .png), pasta (padrão: gancho), largura/altura do recorte
  h: number; x: number; pe: number;           // altura na tela, centro x da imagem, y da base da imagem (o pé)
  flip?: boolean; fala?: string; quem?: string; r?: RImg; // espelhado; quem fala (boca); de quem é (piscar); boca e olhos
  neon?: boolean; aura?: boolean;             // tom azulado de neon e aura magenta atrás
  pul?: number;                               // instante do pulinho de entrada (5 quadros)
  pulForte?: boolean;                         // pulo de escala maior («I'm retiring!»)
  respira?: boolean; dx?: (t: number) => number; // respiração; deslocamento x no tempo (andar)
  de?: number; ate?: number;
  dentro?: (w: number, h: number) => React.ReactNode; // desenho preso ao recorte (o «FOR SALE» na placa do Gene)
  sombra?: number;                            // sombra desenhada no chão (elipse), largura em fração do recorte
};
export const caixaAtor = (a: AtorDef, t = 0): Caixa => { const w = a.h * a.asp, x = a.x + (a.dx ? a.dx(t) : 0); return [x - w / 2, a.pe - a.h, w, a.h]; };
// piscar: instantes fixos por personagem (sorteio determinístico), 4 quadros
const PISCADAS: Record<string, number[]> = {};
for (const [q, s0, per] of [["DAN", 0.6, 3.0], ["GENE", 1.7, 3.6]] as [string, number, number][]) {
  const v: number[] = []; let t = s0, i = 0;
  while (t < 70) { v.push(t); i++; t += per * (0.75 + 0.5 * r01(i, s0 * 7.1)); }
  PISCADAS[q] = v;
}
const piscaEm = (quem: string, t: number) => {
  for (const b of PISCADAS[quem] ?? []) if (t >= b && t < b + 0.14) { const u = (t - b) / 0.14; return u < 0.25 || u >= 0.75 ? 0.55 : 1; }
  return 0;
};
// parado(t) = dentro de uma janela de número (ou no quadro congelado): sem respiração, sem piscar, sem andar
export const Ator: React.FC<{ a: AtorDef; W: Palavra[]; parado: (t: number) => boolean }> = ({ a, W, parado }) => {
  const t = useT();
  if ((a.de !== undefined && t < a.de) || (a.ate !== undefined && t >= a.ate)) return null;
  const para = parado(t);
  const w = a.h * a.asp, h = a.h, x = a.x + (a.dx ? a.dx(t) : 0);
  const src = staticFile((a.dir ?? DIR) + a.src + ".png");
  // pulinho: 5 quadros; respiração: 0,8 % da altura a partir do pé
  let k = 1;
  if (a.pul !== undefined) { const f = (t - a.pul) * FPS; if (f >= 0 && f < 5) k = 1 + (a.pulForte ? 0.14 : 0.07) * (1 - f / 5); }
  const sy = a.respira && !para ? 1 + 0.008 * Math.sin((t / 3.1) * 2 * Math.PI + a.x / 200) : 1;
  const lw = 0.0058 * h, ab = a.fala && a.r?.boca ? abreBoca(W, a.fala, t) : 0, pi = a.quem && a.r?.olhos && !para ? piscaEm(a.quem, t) : 0;
  let boca: React.ReactNode = null;
  if (a.r?.boca && ab > 0.08) {
    const rb = a.r.boca, bw = rb[2] * w * 1.1, bh = Math.max(lw * 2.2, ab * rb[2] * w * 0.62);
    boca = (
      <div style={{ position: "absolute", left: rb[0] * w - bw / 2, top: rb[1] * h - lw, width: bw, height: bh, borderRadius: `${bw / 2}px / ${bh * 0.45}px ${bh * 0.45}px ${bh * 0.6}px ${bh * 0.6}px`,
        background: "#4b1f18", border: `${lw}px solid #2b1912`, boxSizing: "border-box", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: "22%", right: "22%", bottom: 0, height: "38%", borderRadius: "50% 50% 0 0", background: "#b4574c" }} />
      </div>
    );
  }
  const palpebras = pi > 0 && a.r?.olhos ? a.r.olhos.map(([ox, oy, ow, oh], i) => {
    const L = (ox - ow * 0.2) * w, T = (oy - oh * 0.15) * h, PW = ow * 1.4 * w, PH = oh * 1.4 * h * pi;
    return <div key={i} style={{ position: "absolute", left: L, top: T, width: PW, height: PH, background: PELE[a.quem ?? ""] ?? "#fdece0",
      borderBottom: `${lw}px solid #2b1912`, borderRadius: `0 0 ${PW / 2}px ${PW / 2}px / 0 0 ${PH * 0.5}px ${PH * 0.5}px`, boxSizing: "border-box" }} />;
  }) : null;
  return (
    <>
      {a.aura ? <div style={{ position: "absolute", left: x - w * 0.95, top: a.pe - h * 1.08, width: w * 1.9, height: h * 1.2,
        background: "radial-gradient(ellipse at 50% 45%, rgba(255,63,208,.6) 0%, rgba(255,63,208,.25) 42%, rgba(255,63,208,0) 70%)" }} /> : null}
      {a.sombra ? <div style={{ position: "absolute", left: x - (w * a.sombra) / 2, top: a.pe - h * 0.03, width: w * a.sombra, height: h * 0.06, borderRadius: "50%",
        background: a.neon ? "radial-gradient(ellipse, rgba(10,0,30,.6), rgba(10,0,30,0) 70%)" : "radial-gradient(ellipse, rgba(50,20,5,.5), rgba(50,20,5,0) 70%)" }} /> : null}
      <div style={{ position: "absolute", left: x - w / 2, top: a.pe - h, width: w, height: h, transformOrigin: "50% 100%", transform: `scale(${(a.flip ? -1 : 1) * k}, ${k * sy})` }}>
        <Img src={src} style={{ width: w, height: h, display: "block" }} maxRetries={10} />
        {a.neon ? <div style={{ position: "absolute", inset: 0, background: "#2C3FCF", mixBlendMode: "multiply", opacity: 0.45,
          WebkitMaskImage: `url(${src})`, WebkitMaskSize: "100% 100%", maskImage: `url(${src})`, maskSize: "100% 100%" }} /> : null}
        {palpebras}{boca}{a.dentro ? a.dentro(w, h) : null}
      </div>
    </>
  );
};

// ---------- coisas por código ----------
// nota de dólar verde (sem texto: retângulo, moldura, medalhão)
export const Nota: React.FC<{ w: number }> = ({ w }) => (
  <div style={{ width: w, height: w * 0.46, borderRadius: w * 0.04, background: "linear-gradient(160deg, #8FD18A 0%, #5DB35E 55%, #4C9C4F 100%)", border: `${Math.max(2, w * 0.025)}px solid #1F4D25`,
    boxSizing: "border-box", position: "relative", boxShadow: `${w * 0.04}px ${w * 0.05}px 0 rgba(20,40,20,.35)` }}>
    <div style={{ position: "absolute", left: "8%", right: "8%", top: "14%", bottom: "14%", border: `${Math.max(1.5, w * 0.014)}px solid rgba(31,77,37,.6)`, borderRadius: w * 0.03 }} />
    <div style={{ position: "absolute", left: "38%", width: "24%", top: "22%", bottom: "22%", borderRadius: "50%", background: "#C9EBC2", border: `${Math.max(1.5, w * 0.014)}px solid rgba(31,77,37,.7)` }} />
  </div>
);
// chuva de notas: n notas caindo, girando, desde t0; x em [x0, x1]
export const Notas: React.FC<{ t0: number; n: number; x0?: number; x1?: number; w?: [number, number]; seed?: number; vel?: number }> = ({ t0, n, x0 = 0, x1 = 1920, w = [90, 170], seed = 1, vel = 520 }) => {
  const t = useT(), u = t - t0;
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const ww = w[0] + (w[1] - w[0]) * r01(i, seed + 1), v = vel * (0.75 + 0.5 * r01(i, seed + 2)), y = -220 + ((u * v + r01(i, seed + 3) * 1400) % 1400);
        const x = x0 + (x1 - x0) * r01(i, seed + 4) + Math.sin(u * 2.2 + i) * 40, rot = (r01(i, seed + 5) - 0.5) * 80 + Math.sin(u * 3 + i * 1.3) * 25;
        return <div key={i} style={{ position: "absolute", left: x - ww / 2, top: y, transform: `rotate(${rot}deg) scaleY(${0.75 + 0.25 * Math.cos(u * 4 + i)})` }}><Nota w={ww} /></div>;
      })}
    </>
  );
};
// moeda (o recorte moeda-r6) girando no próprio eixo
export const Moeda: React.FC<{ w: number; giro?: number; filtro?: string }> = ({ w, giro = 1, filtro }) => (
  <Img src={staticFile(DIR + "moeda-r6.png")} style={{ width: w, height: w * 637 / 592, display: "block", transform: `scaleX(${giro})`, filter: filtro }} maxRetries={10} />
);
// chuva de moedas numa faixa [x0, x1], de cima até yFim (some ali: a fenda, a bandeja); para de nascer depois de `ate`
export const ChuvaMoedas: React.FC<{ t0: number; n: number; x0: number; x1: number; yFim: number; w?: [number, number]; seed?: number; vel?: number; ate?: number; filtro?: string }> = ({ t0, n, x0, x1, yFim, w = [70, 120], seed = 3, vel = 1300, ate = 1e9, filtro }) => {
  const t = useT(), u = t - t0;
  if (u < 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: yFim, overflow: "hidden" }}>
      {Array.from({ length: n }, (_, i) => {
        const nasce = r01(i, seed) * 1.2, ww = w[0] + (w[1] - w[0]) * r01(i, seed + 1), v = vel * (0.8 + 0.4 * r01(i, seed + 2));
        const ciclo = (yFim + 300) / v, k = Math.floor((u - nasce) / ciclo), tk = nasce + k * ciclo;
        if (u < nasce || t0 + tk > ate) return null;
        const y = -150 + (u - tk) * v, x = x0 + (x1 - x0) * r01(i + k * 17, seed + 4);
        return <div key={i} style={{ position: "absolute", left: x - ww / 2, top: y }}><Moeda w={ww} giro={Math.cos(u * 9 + i)} filtro={filtro} /></div>;
      })}
    </div>
  );
};
// a armadilha fechada, desenhada por código no mesmo traço (a arte só tem a aberta): as duas mandíbulas em pé,
// encostadas, formando um arco sobre a base, com os dentes se cruzando na linha do meio; corrente à direita
const ArmadilhaFechada: React.FC<{ w: number }> = ({ w }) => {
  const W = 898, H = 585, cx = 0.46 * W, cy = 0.8 * H, rx = 0.31 * W, ry = 0.64 * H;
  const arco = `M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 1 ${cx + rx} ${cy}`;
  const dentes: string[] = [];
  for (let i = 0; i <= 22; i++) {
    const th = Math.PI - (i / 22) * Math.PI, nx = Math.cos(th) / rx, ny = -Math.sin(th) / ry, nn = Math.hypot(nx, ny), o = (i % 2 ? 1 : -1) * 30;
    dentes.push(`${cx + rx * Math.cos(th) + (nx / nn) * o},${cy - ry * Math.sin(th) + (ny / nn) * o}`);
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0, width: w, height: w * H / W, overflow: "visible" }}>
      <ellipse cx={cx} cy={cy + 8} rx={0.37 * W} ry={0.075 * H} fill="#7D838A" stroke="#2A1408" strokeWidth={14} />
      <path d={arco} fill="none" stroke="#2A1408" strokeWidth={112} strokeLinecap="round" />
      <path d={arco} fill="none" stroke="#9AA0A7" strokeWidth={88} strokeLinecap="round" />
      <path d={`M ${cx - rx + 26} ${cy - 10} A ${rx - 26} ${ry - 26} 0 0 1 ${cx + rx - 26} ${cy - 10}`} fill="none" stroke="#C9CED3" strokeWidth={12} strokeLinecap="round" />
      <polyline points={dentes.join(" ")} fill="none" stroke="#2A1408" strokeWidth={34} strokeLinejoin="miter" />
      <polyline points={dentes.join(" ")} fill="none" stroke="#C1572F" strokeWidth={20} strokeLinejoin="miter" />
      <ellipse cx={cx} cy={cy - 6} rx={58} ry={26} fill="#8E949B" stroke="#2A1408" strokeWidth={12} />
      {[[0.84, 0.86], [0.9, 0.94]].map(([a, b], i) => <ellipse key={i} cx={a * W} cy={b * H} rx={30} ry={18} fill="none" stroke="#2A1408" strokeWidth={22} transform={`rotate(${i ? 60 : 20} ${a * W} ${b * H})`} />)}
      {[[0.84, 0.86], [0.9, 0.94]].map(([a, b], i) => <ellipse key={i} cx={a * W} cy={b * H} rx={30} ry={18} fill="none" stroke="#9AA0A7" strokeWidth={10} transform={`rotate(${i ? 60 : 20} ${a * W} ${b * H})`} />)}
    </svg>
  );
};
// armadilha: o recorte aberto; fecha = 0 aberta … 1 fechada (até a metade as mandíbulas sobem e se estreitam; da metade
// em diante é a fechada desenhada, com um pulo de escala no estalo)
export const Armadilha: React.FC<{ w: number; fecha?: number; abre?: number }> = ({ w, fecha = 0, abre = 1 }) => {
  const h = w * 585 / 898, src = staticFile(DIR + "armadilha-r6.png"), q = c01(fecha), sx = 1 - 0.5 * c01(q * 2), lift = -0.06 * h * c01(q * 2), cx = 0.47;
  if (abre <= 0) return null;
  if (q >= 0.5) {
    const pop = 1 + 0.1 * (1 - c01((q - 0.5) * 2));
    return (
      <div style={{ position: "relative", width: w, height: h, transform: `scale(${abre * pop})`, transformOrigin: "50% 80%" }}>
        <div style={{ position: "absolute", left: w * 0.08, top: h * 0.8, width: w * 0.78, height: h * 0.18, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(20,8,4,.45), rgba(20,8,4,0) 70%)" }} />
        <ArmadilhaFechada w={w} />
      </div>
    );
  }
  const meia = (lado: 0 | 1) => (
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, clipPath: lado === 0 ? `inset(0 ${(1 - cx) * 100}% 0 0)` : `inset(0 0 0 ${cx * 100}%)`,
      transformOrigin: `${cx * 100}% 72%`, transform: `translateY(${lift}px) scaleX(${sx}) rotate(${(lado === 0 ? 1 : -1) * 16 * q}deg)` }}>
      <Img src={src} style={{ width: w, height: h, display: "block" }} maxRetries={10} />
    </div>
  );
  return (
    <div style={{ position: "relative", width: w, height: h, transform: `scale(${abre})`, transformOrigin: "50% 60%" }}>
      <div style={{ position: "absolute", left: w * 0.12, top: h * 0.78, width: w * 0.76, height: h * 0.2, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(20,8,4,.4), rgba(20,8,4,0) 70%)" }} />
      {meia(0)}{meia(1)}
    </div>
  );
};
// mandíbulas sobre o quadro inteiro: 0 abertas (fora) … 1 fechadas (dentes se encontrando no meio)
export const Mandibulas: React.FC<{ fecha: number }> = ({ fecha }) => {
  const q = c01(fecha);
  if (q <= 0) return null;
  const n = 9, dente = 1920 / n, alt = 210, banda = 360;
  const lado = (cima: boolean) => {
    // y0 = raiz dos dentes; fechado, as pontas passam 20 px do meio (os dentes se cruzam)
    const y0 = cima ? (-alt - 50) + q * (560 - alt - (-alt - 50)) : (1080 + alt + 50) + q * (520 + alt - (1080 + alt + 50));
    const off = cima ? 0 : dente / 2, pts: string[] = [];
    for (let i = -1; i <= n; i++) { const x = i * dente + off; pts.push(`${x},${y0}`, `${x + dente / 2},${cima ? y0 + alt : y0 - alt}`); }
    pts.push(`${n * dente + dente + off},${y0}`);
    const metal = cima ? `M -200 ${y0 - banda} L 2120 ${y0 - banda} L 2120 ${y0 + 4} L -200 ${y0 + 4} Z` : `M -200 ${y0 - 4} L 2120 ${y0 - 4} L 2120 ${y0 + banda} L -200 ${y0 + banda} Z`;
    return (
      <g>
        <polygon points={pts.join(" ")} fill="#C1572F" stroke="#2A1408" strokeWidth={10} strokeLinejoin="round" />
        <path d={metal} fill="#8E949B" stroke="#2A1408" strokeWidth={12} />
        <path d={cima ? `M -200 ${y0 - 60} L 2120 ${y0 - 60}` : `M -200 ${y0 + 60} L 2120 ${y0 + 60}`} stroke="#C9CED3" strokeWidth={16} />
      </g>
    );
  };
  return (
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, overflow: "visible" }}>
      {lado(true)}{lado(false)}
    </svg>
  );
};
// Zzz subindo
export const Zzz: React.FC<{ x: number; y: number; t0: number }> = ({ x, y, t0 }) => {
  const t = useT();
  return (
    <>
      {[0, 1, 2].map((i) => {
        const u = ((t - t0) * 0.9 + i / 3) % 1, s = 64 + i * 22;
        return <div key={i} style={{ ...TXT, left: x + u * 130 + i * 30, top: y - u * 180 - i * 40, fontSize: s, color: COR.ciano, WebkitTextStroke: `9px ${COR.roxo}`, paintOrder: "stroke fill",
          opacity: Math.min(1, u * 5) * (1 - u * 0.5), textShadow: "0 0 18px rgba(94,243,255,.9)" }}>Z</div>;
      })}
    </>
  );
};
// rótulo simples (barras, linhas): Baloo com contorno, sem impacto
export const Rotulo: React.FC<{ txt: string; s: number; x: number; y: number; cor?: string; ancora?: "esq" | "centro" | "dir"; tema?: Tema; o?: number }> = ({ txt, s, x, y, cor, ancora = "esq", tema = "dia", o = 1 }) => {
  const a = avanco(txt, s), left = ancora === "centro" ? x - a / 2 : ancora === "dir" ? x - a : x, e = estilo(tema, false, cor);
  if (o <= 0) return null;
  return <div style={{ position: "absolute", inset: 0, opacity: o }}><Grande txt={txt} s={s} left={left} top={y} cor={e.cor} contorno={e.contorno} sombra={e.sombra} brilho={e.brilho} /></div>;
};
export const caixaRotulo = (txt: string, s: number, x: number, y: number, ancora: "esq" | "centro" | "dir" = "esq"): Caixa => {
  const a = avanco(txt, s), left = ancora === "centro" ? x - a / 2 : ancora === "dir" ? x - a : x, b = tinta(txt, s, left, y).box, m = sw(s) / 2, [dx, dy] = somb(s);
  return [b[0] - m, b[1] - m, b[2] + 2 * m + dx, b[3] + 2 * m + dy];
};
