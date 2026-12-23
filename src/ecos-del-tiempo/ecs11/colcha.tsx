// ECS11: a assinatura do vídeo. A mesma cama vista exatamente de cima; a coberta é o mapa de Disturnell (1846) e a fronteira
// é um fio vermelho costurado nela. O fio se descostura e desliza por cima de quem dorme; a câmera mergulha na coberta
// (mapa → vale → casa → cama) e cai na mesma cama, anos depois. Tudo em px do desenho da cama (1024×1536); a tela é uma
// janela que mede `w` px da cama de largura, centrada em (cx, cy).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

const DIR = "edt/ecs11/";
export const img = (s: string) => staticFile(DIR + s);
export const CW = 1024, CH = 1536, MAO: [number, number] = [522, 612], ALVO: [number, number] = [522, 716]; // mãos dadas; ALVO = o povoado no mapa, um palmo abaixo
export const cl = (v: number) => Math.max(0, Math.min(1, v));
export const lin = (t: number, a: number, b: number) => cl((t - a) / (b - a));
export const io = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
export const out = (p: number) => 1 - Math.pow(1 - cl(p), 3);
export const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
export const VERMELHO = "#d3202a";

// ---------- o fio ----------
// Y(t) = altura da linha. Passando pelas mãos dadas ele enrosca (estica em V) e se solta com um tranco.
export type Fio = { de: number; ate: number; t0: number; t1: number; solta?: number; vib?: [number, number, number] }; // vib = [de, até, amplitude]: treme no lugar · sai de `de`, chega em `ate`; solta = segundo em que escapa das mãos
export const N = 90;
export const linha = (f: Fio, t: number, fase = 0): [number, number][] => {
  const L = f.t1 - f.t0;
  return Array.from({ length: N + 1 }, (_, i) => {
    const x = -30 + (i / N) * (CW + 60), u = x / CW;
    // descostura da esquerda para a direita: cada ponto sai um pouco depois do anterior
    const p = lin(t, f.t0 + u * L * 0.28, f.t0 + L * 0.72 + u * L * 0.28), e = io(p);
    let y = f.de + (f.ate - f.de) * e;
    const mov = Math.sin(Math.PI * cl(p));
    y += mov * 20 * Math.sin(u * 9 + t * 11) + 5 * Math.sin(u * 13 + 1 + fase) + 3 * Math.sin(u * 31 + fase);
    if (f.vib && t > f.vib[0] && t < f.vib[1]) y += f.vib[2] * Math.min(1, (t - f.vib[0]) / 0.3) * Math.min(1, (f.vib[1] - t) / 0.35) * Math.sin(u * 22) * Math.sin(t * 58);
    if (f.solta !== undefined && t > f.t0 && y > MAO[1] - 8) { // enrosca
      const d = Math.abs(x - MAO[0]), w = 150 + 0.55 * Math.max(0, y - MAO[1]), k = Math.exp(-((d / w) ** 2) * 1.6);
      const s = t < f.solta ? 1 : Math.max(0, 1 - (t - f.solta) / 0.09), mola = t < f.solta ? 0 : 46 * Math.exp(-(t - f.solta) / 0.16) * Math.sin((t - f.solta) * 38);
      y = y - (y - (MAO[1] - 8)) * k * s + mola * k;
    }
    return [x, y];
  });
};
const caminho = (P: [number, number][]) => "M " + P.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ");
// quanto o fio está costurado (1) ou solto (0) em cada ponta: volta a se costurar da esquerda para a direita depois de t1
const FioSvg: React.FC<{ f: Fio; t: number; esp?: number }> = ({ f, t, esp = 11 }) => {
  const P = linha(f, t), d = caminho(P), d0 = caminho(linha(f, f.t0 - 1));
  const solto = lin(t, f.t0, f.t0 + 0.22), pontos = lin(t, f.t1 - 0.1, f.t1 + 0.55), mexe = t > f.t0 && t < f.t1 + 0.55;
  const furos = t > f.t0 ? 0.55 * (1 - lin(t, f.t0 + 1.6, f.t0 + 2.6)) : 0;
  const TOT = CW + 60, T = 34, G = 15; // ponto e vão
  return (
    <svg width={CW} height={CH} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      {/* os furos que a costura deixou */}
      {furos > 0 ? <path d={d0} fill="none" stroke="#2a1710" strokeWidth={esp * 0.7} strokeLinecap="round" strokeDasharray={`0.1 ${T + G}`} opacity={furos} /> : null}
      <g style={{ filter: `drop-shadow(0px ${mexe ? 9 : 3}px ${mexe ? 5 : 2}px rgba(20,5,0,.55))` }}>
        {/* linha corrida (solta), depois os pontos */}
        <path d={d} fill="none" stroke="#7d0d14" strokeWidth={esp} strokeLinecap="round" opacity={mexe ? 1 - pontos * 0.999 : 1 - 0.999 * (1 - solto)} />
        <path d={d} fill="none" stroke={VERMELHO} strokeWidth={esp * 0.7} strokeLinecap="round" opacity={mexe ? 1 - pontos * 0.999 : 1 - 0.999 * (1 - solto)} />
        {(["#7d0d14", VERMELHO, "#ff7a6e"] as const).map((c, i) => (
          <path key={c} d={d} fill="none" stroke={c} strokeWidth={[esp, esp * 0.72, esp * 0.2][i]} strokeLinecap="round" transform={i === 2 ? "translate(0,-2)" : undefined}
            strokeDasharray={`${T} ${G}`} opacity={t <= f.t0 ? 1 : t < f.t1 - 0.1 ? 1 - solto : 1}
            style={t > f.t1 - 0.1 ? { clipPath: `inset(-200px ${(100 - 100 * pontos).toFixed(2)}% -200px -60px)` } : undefined} pathLength={TOT} />
        ))}
      </g>
    </svg>
  );
};

// ---------- letra bordada ----------
export type Bordado = { txt: string; x: number; y: number; fs: number; cor: string; borda: string; t0?: number; t1?: number; w?: number; cae?: number }; // cae = segundo em que se descostura e cai da cobija
const Letrero: React.FC<{ b: Bordado; t: number; id: string }> = ({ b, t, id }) => {
  const p = b.t0 === undefined ? 1 : lin(t, b.t0, b.t0 + 0.55), s = b.t1 === undefined ? 0 : lin(t, b.t1, b.t1 + 0.3);
  const c = b.cae === undefined ? 0 : Math.max(0, t - b.cae); if (p <= 0 || s >= 1 || c > 1.1) return null;
  return (
    <svg width={CW} height={CH} style={{ position: "absolute", inset: 0, overflow: "visible", transformOrigin: `${b.x}px ${b.y}px`, transform: c > 0 ? `translateY(${(1500 * c * c).toFixed(1)}px) rotate(${(16 * c * (b.y % 2 ? 1 : -1)).toFixed(2)}deg)` : undefined, clipPath: c > 0 ? undefined : `inset(0 ${(100 - 100 * p).toFixed(2)}% 0 ${(100 * s).toFixed(2)}%)` }}>
      <defs>
        <pattern id={id} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(58)">
          <rect width="7" height="7" fill={b.cor} /><rect width="7" height="2.4" fill="rgba(0,0,0,.26)" /><rect y="3.4" width="7" height="1.6" fill="rgba(255,255,255,.28)" />
        </pattern>
      </defs>
      <g fontFamily="Baloo" fontWeight={800} fontSize={b.fs} textAnchor="middle" style={{ filter: "drop-shadow(0px 5px 3px rgba(30,10,0,.6))" }}>
        <text x={b.x} y={b.y} fill="none" stroke={b.borda} strokeWidth={b.fs * 0.17} strokeLinejoin="round" textLength={b.w} lengthAdjust="spacingAndGlyphs">{b.txt}</text>
        <text x={b.x} y={b.y} fill={`url(#${id})`} textLength={b.w} lengthAdjust="spacingAndGlyphs">{b.txt}</text>
        <text x={b.x} y={b.y} fill="none" stroke="rgba(30,20,10,.35)" strokeWidth={2} strokeDasharray="9 5" strokeLinejoin="round" textLength={b.w} lengthAdjust="spacingAndGlyphs">{b.txt}</text>
      </g>
    </svg>
  );
};

// ---------- a cama ----------
export type Cama = { n: string; fios: Fio[]; tinta?: { fio: number; cor: string; lado: "norte" | "sul" }[]; letras: Bordado[]; vida?: number; luz?: string; salta?: (t: number) => number };
export const CamaView: React.FC<{ c: Cama; t: number; children?: React.ReactNode; frente?: React.ReactNode }> = ({ c, t, children, frente }) => {
  const pulo = c.salta?.(t) ?? 0, resp = Math.sin(t * 1.9), v = c.vida ?? 1, mask = `url(${img(c.n + "-mapa.png")})`;
  const mk: React.CSSProperties = { WebkitMaskImage: mask, maskImage: mask, WebkitMaskSize: "100% 100%", maskSize: "100% 100%" };
  return (
    <div style={{ position: "absolute", inset: 0, filter: c.luz }}>
      <Img src={img(c.n + ".jpg")} maxRetries={10} style={{ position: "absolute", width: CW, height: CH }} />
      {/* a coberta respira com quem dorme */}
      <div style={{ position: "absolute", inset: 0, isolation: "isolate", filter: "brightness(1.36)", transform: `scale(${1 + 0.0035 * v * resp})`, transformOrigin: "50% 62%" }}>
        <Img src={img(c.n + "-mapa.png")} maxRetries={10} style={{ position: "absolute", width: CW, height: CH }} />
        <div style={{ position: "absolute", inset: 0, ...mk }}>
          {(c.tinta ?? []).map((k, i) => {
            const P = linha(c.fios[k.fio], t), d = k.lado === "norte" ? `M -40 -40 L ${P.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ")} L ${CW + 40} -40 Z`
              : `M -40 ${CH + 40} L ${P.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ")} L ${CW + 40} ${CH + 40} Z`;
            return <svg key={i} width={CW} height={CH} style={{ position: "absolute", inset: 0, mixBlendMode: "multiply" }}><path d={d} fill={k.cor} /></svg>;
          })}
          {c.letras.map((b, i) => <Letrero key={i} b={b} t={t} id={`bd-${c.n}-${i}`} />)}
        </div>
        <Img src={img(c.n + "-luz.png")} maxRetries={10} style={{ position: "absolute", width: CW, height: CH, mixBlendMode: "multiply" }} />
      </div>
      {children}
      {c.fios.map((f, i) => <FioSvg key={i} f={f} t={t} />)}
      <Img src={img(c.n + "-gente.png")} maxRetries={10} style={{ position: "absolute", width: CW, height: CH, transform: `translateY(${(1.6 * v * resp - pulo).toFixed(2)}px) scale(${1 + 0.0025 * v * resp})`, transformOrigin: "50% 30%" }} />
      {frente}
    </div>
  );
};

// ---------- o mergulho ----------
// medidas em px da cama de fora: vale = 1024/6 de largura, casa = vale/7, e a cama de dentro cabe na claraboia da casa
export const W_VALE = CW / 6, W_CASA = W_VALE / 7;
const CASA_K = 0.62;                       // casa.jpg = 62% centrais do desenho, para a claraboia ficar maior
const CLAR = { cx: 0.5, cy: 0.5, w: 0.107 }; // claraboia dentro de casa.jpg (frações); a cama de dentro tem esta largura
export const W_CAMA2 = W_CASA * CLAR.w;
export const RAZAO = CW / W_CAMA2;
// janela da câmera no mergulho: u = 0 (vendo a cama de fora) → 1 (vendo a de dentro do mesmo jeito)
export const VISTA = { w: 864, cx: 512, cy: 768 };
export const camera = (u: number, de = VISTA) => {
  const w1 = de.w / RAZAO, w = de.w * Math.exp(-u * Math.log(RAZAO));
  // o centro anda em linha reta com a largura: o ponto fixo do mergulho não treme
  const c1: [number, number] = [ALVO[0] + ((de.cx - 512) / CW) * W_CAMA2, ALVO[1] + ((de.cy - 768) / CW) * W_CAMA2], k = (w - w1) / (de.w - w1);
  return { w, cx: c1[0] + (de.cx - c1[0]) * k, cy: c1[1] + (de.cy - c1[1]) * k };
};
type Cam = { w: number; cx: number; cy: number };
// um retângulo do mundo (em px da cama de fora) desenhado no tamanho natural `nw` e escalado
const Peca: React.FC<{ cam: Cam; cx: number; cy: number; w: number; nw: number; nh: number; o?: number; children: React.ReactNode }> = ({ cam, cx, cy, w, nw, nh, o = 1, children }) => {
  const S = 1080 / cam.w, k = (w / nw) * S, x = 540 + (cx - cam.cx) * S, y = 960 + (cy - cam.cy) * S;
  if (o <= 0 || w * S < 3) return null;
  return <div style={{ position: "absolute", left: 0, top: 0, width: nw, height: nh, transformOrigin: "0 0", transform: `translate(${x - (nw * k) / 2}px, ${y - (nh * k) / 2}px) scale(${k})`, opacity: o }}>{children}</div>;
};
const macio = "radial-gradient(ellipse 50% 50% at 50% 50%, #000 52%, transparent 98%)";
export const Mergulho: React.FC<{ u: number; fora: React.ReactNode; dentro: React.ReactNode; vale?: string; casa?: string; tomVale?: string; tomCasa?: string; sobre?: React.ReactNode }> = ({ u, fora, dentro, vale = "valle-1.jpg", casa = "casa-1.jpg", tomVale, tomCasa, sobre }) => {
  const cam = camera(u), z = VISTA.w / cam.w; // z = quantas vezes já ampliou
  const oMapa = lin(Math.log(z), Math.log(1.6), Math.log(2.6)), oVale = lin(Math.log(z), Math.log(2.6), Math.log(5)), oCasa = lin(Math.log(z), Math.log(16), Math.log(34));
  const T: [number, number] = ALVO, wDentro = W_CAMA2;
  const cheioVale = z > 9, cheioCasa = z > 66;
  return (
    <AbsoluteFill style={{ background: "#120c08", overflow: "hidden" }}>
      {!cheioVale ? <Peca cam={cam} cx={CW / 2} cy={CH / 2} w={CW} nw={CW} nh={CH}>{fora}</Peca> : null}
      {!cheioVale ? <Peca cam={cam} cx={T[0]} cy={T[1]} w={400} nw={1600} nh={1600} o={oMapa}><Img src={img("mapa-perto.jpg")} maxRetries={10} style={{ width: 1600, height: 1600, WebkitMaskImage: macio, maskImage: macio }} /></Peca> : null}
      {!cheioCasa ? <Peca cam={cam} cx={T[0]} cy={T[1]} w={W_VALE} nw={1024} nh={1536} o={oVale}><Img src={img(vale)} maxRetries={10} style={{ width: 1024, height: 1536, filter: tomVale, WebkitMaskImage: macio, maskImage: macio }} /></Peca> : null}
      <Peca cam={cam} cx={T[0]} cy={T[1]} w={W_CASA} nw={1024} nh={1536} o={oCasa}><Img src={img(casa)} maxRetries={10} style={{ width: 1024, height: 1536, filter: tomCasa, WebkitMaskImage: macio, maskImage: macio }} /></Peca>
      {z > 30 ? <Peca cam={cam} cx={T[0]} cy={T[1]} w={wDentro} nw={CW} nh={CH}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>{dentro}
          <div style={{ position: "absolute", inset: 0, boxShadow: `inset 0 0 180px 60px rgba(0,0,0,.9)`, background: "rgba(5,3,8,.45)", opacity: 1 - lin(Math.log(z), Math.log(RAZAO * 0.35), Math.log(RAZAO * 0.95)) }} /></div>
      </Peca> : null}
      {sobre}
    </AbsoluteFill>
  );
};
