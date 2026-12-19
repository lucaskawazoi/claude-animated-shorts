// ECA1 · capítulo E do filme inteiro (T_E 357,4 → T_F 530,6) · falas 42–63 do roteiro, cap. 3 «La manta con flores».
// Montador E, 19/12/2026. Pedido: E/MONTADOR-2.md (+ E/MONTADOR.md); peças: E/PECAS-b2.md; entrega: E/MONTAGEM-e.md.
// Nenhuma letra na tela: só os contadores dourados «1» (Uno), «2» (el segundo), «3» (Tres) e a prova real (Códice Mendoza
// 64r «dos» e 61r, o casamento) como papel. Impactos: «Uno», «chile», «Tres», «caro». Vida em cena (marca 9): ninguém
// em quadro com o mesmo desenho por mais de 4 s (trocas defasadas, reagindo à fala); gestos em 2+ desenhos.
// Cabelo do Tochtli (PECAS-b2): tufo de lado até «Mío» (junco-espera, tobillos, cae-agua, pelo-solo, corte-lado); depois do
// corte, curto sem mecha (manta-recibe, manta-anda, yaotl-hombro); a partir de «Al año» (f52), o rapaz do ECS7 com tranzinha.
// Tempos das palavras: palavras-full.json corrigido pelo envelope da voz (o reconhecedor põe o começo da palavra no fim da
// anterior quando há pausa): «Uno» 396,30 · «padre» 397,24 · «Entero» 398,05 · «Mío» 398,95–399,35 · «Me cortaron» 401,58.
// Costuras: abre em cen-campo-orilla (Hs 1400, câmera [0,0,0], ninguém por 0,3 s); fecha mergulhando na água do lago, ao fundo
// do mercado, num portal com cen-<CEN_F> que enche o quadro em T_F − U (Hs 1400). CEN_F = o cenário de abertura do cap. F.
import "./medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { FRAME, camAt } from "../../ponzi/motor";
import { BGP, F, clamp, outC } from "../kit";
import { H, Pg, asp, lin, nitido, useNow } from "../camadas";
import BORDAS from "./bordas.json";
import { OURO, T_E, T_F, U, q } from "./tempos";

// cenário de abertura do capítulo F (a cidade à beira do lago): se o montador F abrir noutro, troque só este nome
export const CEN_F = "palacio-axayacatl"; // confirmado pelo montador F (19/12): abre aqui, Hs 1400, vazio até 531,0
const HS_F = 1400;

type V2 = [number, number];
type Cam = [number, number, number];
type Cena = { n: string; Hs: number };
type Fg = { src: string; px: number; py: number; d: number; hp: number; flip?: boolean };
type Mv = { dx?: number; dy?: number; rot?: number; s?: number; o?: number };

// ---------- cenários (profundidade de cada fatia: prof/cen-*-prof.json) ----------
const DS: Record<string, number[]> = {
  "campo-orilla": [40, 40, 12.45, 9.99, 6.0], "mercado-tlatelolco": [40, 27.55, 12.63, 8.57, 6.0], escuela: [40, 31.57, 20.95, 11.77, 6.0],
  "colegio-1561": [40, 37.09, 27.95, 9.17, 6.0],
  juncos: [40, 27.02, 14.92, 11.24, 6.0], "casa-boda": [40, 33.49, 21.49, 12.87, 6.0],
};
// bordas das fatias novas enquanto não entram em bordas.json (medidas por fatias.py bordas em 19/12 18h30, as mesmas que a
// junção vai gravar): [cima, direita, baixo, esquerda], fração da beirada com pintura encostada
const BD_LOCAL: Record<string, number[]> = {
  "cen-juncos-p1": [0.17, 0.252, 0.0, 0.0], "cen-juncos-p2": [0.21, 0.692, 0.0, 0.0], "cen-juncos-p3": [0.111, 0.71, 0.0, 0.791], "cen-juncos-p4": [0.0, 0.214, 1.0, 0.268],
  "cen-casa-boda-p1": [0.257, 0.493, 0.0, 0.0], "cen-casa-boda-p2": [0.905, 0.401, 0.0, 0.0], "cen-casa-boda-p3": [1.0, 0.365, 0.0, 0.792], "cen-casa-boda-p4": [0.0, 0.18, 1.0, 0.266],
};
const BD: Record<string, number[]> = { ...BD_LOCAL, ...(BORDAS as Record<string, number[]>) };
const kp = (c: Cena) => c.Hs / 1024;
const Wp = (c: Cena, px: number, py: number, d: number): V2 => [((px - 768) * kp(c) * d) / F, ((py - 512) * kp(c) * d) / F];
const cen = (c: Cena, nit = false) => { const L = BGP(`prof/cen-${c.n}`, DS[c.n], c.Hs); return nit ? nitido(L) : L; };
// câmera dentro do que as fatias cobrem (mesma conta do confere.ts)
const lim = (c: Cena, x: number, y: number, z: number): V2 => {
  let xl = -1e9, xh = 1e9, yl = -1e9, yh = 1e9;
  DS[c.n].forEach((d, i) => {
    if (d - z < 0.3) return;
    const b = i === 0 ? [1, 1, 1, 1] : BD[`cen-${c.n}-p${i}`] ?? [1, 1, 1, 1];
    const sx = 0.075 * c.Hs * d, sy = 0.05 * c.Hs * d, mx = 96 * (d - z), my = 54 * (d - z);
    if (b[3] > 0.02) xl = Math.max(xl, mx - sx + 4);
    if (b[1] > 0.02) xh = Math.min(xh, sx - mx - 4);
    if (b[0] > 0.02) yl = Math.max(yl, my - sy + 4);
    if (b[2] > 0.02) yh = Math.min(yh, sy - my - 4);
  });
  return [Math.max(xl, Math.min(xh, x)), Math.max(yl, Math.min(yh, y))];
};
const kc = (c: Cena, t: number, p: V2, z: number, e?: Key[5]): Key => { const [x, y] = lim(c, p[0], p[1], z); return [t, x, y, z, 0, e]; };
const cam3 = (k: Key): Cam => [k[1], k[2], k[3]];
// z da câmera para que `vis` px da pintura (na profundidade d) encham a altura do quadro
const zV = (c: Cena, d: number, vis: number) => Math.max(0, d - (vis * kp(c) * d) / 1080);
// mergulho até o portal (altura hp em z = 0, profundidade d) encher o quadro na altura Hs do cenário seguinte
const merg = (t0: number, t1: number, de: Cam, alvo: V2, d: number, hp: number, Hs: number, n = 9): Key[] => {
  const zEnd = d * (1 - hp / Hs), d0 = d - de[2], d1 = d - zEnd;
  return Array.from({ length: n }, (_, i) => {
    const u = Math.pow(i / (n - 1), 1.35), dist = d0 * Math.pow(d1 / d0, u), p = (d0 - dist) / (d0 - d1);
    return [t0 + (i / (n - 1)) * (t1 - t0), de[0] + (alvo[0] - de[0]) * p, de[1] + (alvo[1] - de[1]) * p, d - dist, 0, "l"] as Key;
  });
};

// ---------- gente ----------
const fig = (c: Cena, f: Fg, extra: Partial<Layer> = {}): Layer => {
  const [x, y] = Wp(c, f.px, f.py, f.d);
  return Pg(f.src, x, y, f.d, (f.hp * kp(c) * f.d) / F, { flip: f.flip, life: 0, ...extra });
};
// ponto (fx, fy da imagem SEM espelho) de quem está em f, em mundo
const em = (c: Cena, f: Fg, fx: number, fy: number): V2 => {
  const h = f.hp, w = h * asp(f.src);
  return Wp(c, f.px - w / 2 + (f.flip ? 1 - fx : fx) * w, f.py - h + fy * h, f.d);
};
const at = (f: Fg, px: number, src?: string): Fg => ({ ...f, px, src: src ?? f.src });
const passo = (c: Cena, t: number, t0: number, t1: number, x0: number, x1: number, amp = 7, fr = 7.5): Mv => {
  const mov = t > t0 && t < t1;
  return { dx: (x0 + (x1 - x0) * lin(t, t0, t1)) * kp(c), dy: mov ? -Math.abs(Math.sin(t * fr)) * amp * kp(c) : 0, rot: mov ? 1.6 * Math.sin(t * fr) : 0 };
};
const soma = (...fs: ((t: number) => Mv)[]) => (t: number): Mv => fs.reduce((m: Mv, f) => {
  const n = f(t);
  return { dx: (m.dx ?? 0) + (n.dx ?? 0), dy: (m.dy ?? 0) + (n.dy ?? 0), rot: (m.rot ?? 0) + (n.rot ?? 0), s: (m.s ?? 1) * (n.s ?? 1), o: (m.o ?? 1) * (n.o ?? 1) };
}, {});
const vida = (cut: number, k: number, a = 1.1) => (t: number): Mv => { const e = lin(t, cut, cut + 0.7); return { rot: e * a * Math.sin(t * 2.6 + k), s: 1 + e * 0.01 * Math.sin(t * 5.2 + k) }; };
// dois desenhos alternados (passo, puxão); ciclo com mais desenhos (andar devagar: base → 3 → 2 → 3)
const alterna = (t0: number, t1: number, per: number, a: string, b: string): [number, string][] => {
  const out: [number, string][] = [];
  for (let t = t0, i = 0; t < t1; t += per, i++) out.push([+t.toFixed(3), i % 2 ? a : b]);
  out.push([t1, a]);
  return out;
};
const ciclo = (t0: number, t1: number, per: number, seq: string[]): [number, string][] => {
  const out: [number, string][] = [];
  for (let t = t0, i = 0; t < t1; t += per, i++) out.push([+t.toFixed(3), seq[i % seq.length]]);
  out.push([t1, seq[0]]);
  return out;
};
const png = (l: [number, string][]): [number, string][] => l.map(([t, s]) => [t, s.endsWith(".png") ? s : s + ".png"]);

// ---------- peças em HTML ----------
const doQuadro = (sx: number, sy: number, d: number, c: Cam): V2 => [c[0] + ((sx - 960) * (d - c[2])) / F, c[1] + ((sy - 540) * (d - c[2])) / F];
const htmlS = (r: (w: number, h: number) => React.ReactNode, sx: number, sy: number, d: number, Ws: number, Hs: number, c: Cam, extra: Partial<Layer> = {}) => {
  const [x, y] = doQuadro(sx, sy, d, c);
  return H(r, x, y, d, (Ws * (d - c[2])) / F, (Hs * (d - c[2])) / F, extra);
};
// HTML com centro no ponto (px, py) da pintura e tamanho (wp, hp) em px da pintura
const htmlP = (c: Cena, r: (w: number, h: number) => React.ReactNode, px: number, py: number, d: number, wp: number, hp: number, extra: Partial<Layer> = {}) => {
  const [x, y] = Wp(c, px, py, d);
  return H(r, x, y, d, (wp * kp(c) * d) / F, (hp * kp(c) * d) / F, extra);
};
const FONTE: Layer = { html: <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>, w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };
// contador (cor é texto: dourado = levado vivo): disco escuro com aro; entra com soco
const Num: React.FC<{ w: number; h: number; a: number; txt: string; cor: string; sai?: number }> = ({ w, h, a, txt, cor, sai }) => {
  const NOW = useNow();
  if (NOW < a) return null;
  const k = 1 + 0.55 * (1 - outC((NOW - a) / 0.2)), o = sai === undefined ? 1 : 1 - lin(NOW, sai, sai + 0.25);
  return (
    <div style={{ width: w, height: h, borderRadius: "50%", boxSizing: "border-box", background: "radial-gradient(circle at 50% 38%, #4a3019, #160c05)",
      border: `${h * 0.075}px solid ${cor}`, boxShadow: `0 0 ${h * 0.22}px rgba(255,190,60,.85)`, opacity: o,
      display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k})` }}>
      <span style={{ fontFamily: "Baloo", fontSize: h * 0.74, lineHeight: 1, color: cor, WebkitTextStroke: `${h * 0.035}px #000`, paintOrder: "stroke fill", marginTop: h * 0.1 }}>{txt}</span>
    </div>
  );
};
const num = (txt: string, a: number, sai: number, sx: number, sy: number, S: number, c: Cam, d: number) =>
  htmlS((w, h) => <Num w={w} h={h} a={a} txt={txt} cor={OURO} sai={sai} />, sx, sy, d, S, S, c, { from: a, to: sai + 0.3 });
// papel com a prova real (arquivo/<s>.jpg), troca de imagem no lugar; entra subindo, sai para a esquerda
const Papel: React.FC<{ w: number; h: number; troca: [number, string][]; a: number; sai?: number; corte?: [number, number, number, number] }> = ({ w, h, troca, a, sai, corte }) => {
  const NOW = useNow(), e = outC((NOW - a) / 0.3), x = sai === undefined ? 0 : Math.pow(lin(NOW, sai, sai + 0.35), 2);
  let s = troca[0][1];
  for (const [t, nm] of troca) if (NOW >= t) s = nm;
  return (
    <div style={{ width: w, height: h, padding: h * 0.03, boxSizing: "border-box", background: "#efe2c2", borderRadius: h * 0.012,
      boxShadow: "0 14px 40px rgba(20,10,0,.5)", opacity: clamp((NOW - a) / 0.12) * (1 - x), transform: `translate(${-x * w * 1.2}px, ${(1 - e) * h * 0.25}px) scale(${0.92 + 0.08 * e}) rotate(${-1.2 + 0.4 * Math.sin(NOW * 1.3)}deg)` }}>
      {corte ? (
        <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
          <Img src={staticFile(`${FRAME.dir}arquivo/${s}.jpg`)} maxRetries={10} style={{ position: "absolute", width: `${100 / (corte[2] - corte[0])}%`, height: `${100 / (corte[3] - corte[1])}%`,
            left: `${(-100 * corte[0]) / (corte[2] - corte[0])}%`, top: `${(-100 * corte[1]) / (corte[3] - corte[1])}%` }} />
        </div>
      ) : <Img src={staticFile(`${FRAME.dir}arquivo/${s}.jpg`)} maxRetries={10} style={{ width: "100%", height: "100%", display: "block", objectFit: "contain" }} />}
    </div>
  );
};
// portal: a pintura do cenário seguinte (com quem já estará nele), numa poça/flor/chama; a borda abre até cobrir tudo em t1
// fatias = n: desenha as fatias prof/cen-*-p0…p(n−1) em vez do jpg inteiro (o cenário do cap. F só existe fatiado; em
// câmera [0,0,0] as fatias nítidas coincidem com o 1º quadro do plano seguinte)
const Portal: React.FC<{ w: number; h: number; c: Cena; figs: Fg[]; t0: number; t1: number; rx: number; ry: number; borda: string; fatias?: number }> =
  ({ w, h, c, figs, t0, t1, rx, ry, borda, fatias }) => {
    const NOW = useNow(), o = lin(NOW, t0, t0 + 0.3), g = Math.pow(lin(NOW, t1 - 0.45, t1), 1.6);
    const RX = rx + (82 - rx) * g, RY = ry + (82 - ry) * g, k = w / 1536;
    return (
      <div style={{ width: w, height: h, position: "relative", opacity: o }}>
        <div style={{ position: "absolute", inset: 0, clipPath: `ellipse(${RX + 5}% ${RY + 7}% at 50% 50%)`, background: borda, opacity: 1 - g }} />
        <div style={{ position: "absolute", inset: 0, clipPath: `ellipse(${RX}% ${RY}% at 50% 50%)`, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${k})`, transformOrigin: "0 0" }}>
            {fatias ? Array.from({ length: fatias }, (_, i) => (
              <Img key={"f" + i} src={staticFile(`${FRAME.dir}prof/cen-${c.n}-p${i}.png`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} />
            )) : <Img src={staticFile(`${FRAME.dir}cen-${c.n}.jpg`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} />}
            {figs.map((f, i) => {
              const ph = f.hp, pw = ph * asp(f.src);
              return (
                <React.Fragment key={i}>
                  <div style={{ position: "absolute", left: f.px - ph * 0.21, top: f.py - ph * 0.03, width: ph * 0.42, height: ph * 0.05,
                    background: "radial-gradient(ellipse, rgba(20,10,5,.45), rgba(20,10,5,0) 70%)" }} />
                  <Img src={staticFile(`${FRAME.dir}${f.src}.png`)} maxRetries={10}
                    style={{ position: "absolute", left: f.px - pw / 2, top: f.py - ph, height: ph, width: pw, transform: f.flip ? "scaleX(-1)" : undefined }} />
                </React.Fragment>
              );
            })}
          </div>
          <div style={{ position: "absolute", inset: 0, opacity: 0.55 * (1 - g), background: "linear-gradient(170deg, rgba(255,255,255,.45), rgba(255,255,255,0) 45%, rgba(120,90,60,.35))" }} />
        </div>
      </div>
    );
  };
const portalW = (p: V2, d: number, hp: number, node: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer =>
  ({ html: node(hp * 1.5, hp), w: hp * 1.5, h: hp, x: (p[0] * F) / d, y: (p[1] * F) / d, d, sharp: true, ...extra });
const AGUA_B = "radial-gradient(ellipse, rgba(30,60,70,0) 55%, rgba(30,60,70,.7) 72%, rgba(30,60,70,0) 100%)";
const LAMA_B = "radial-gradient(ellipse, rgba(40,28,16,0) 55%, rgba(48,34,20,.85) 70%, rgba(48,34,20,0) 100%)";
// ondinhas na água parada (os juncos): anéis que nascem e se abrem devagar
const Ondas: React.FC<{ w: number; h: number; n?: number; seed?: number }> = ({ w, h, n = 7, seed = 1 }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {Array.from({ length: n }, (_, i) => {
        const r = (k: number) => ((Math.sin((i + seed) * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
        const p = (NOW * (0.22 + 0.18 * r(1)) + r(2)) % 1, x = 0.08 + 0.84 * r(3), y = 0.15 + 0.7 * r(4), s = w * 0.11 * (0.25 + p);
        return <div key={i} style={{ position: "absolute", left: `${x * 100}%`, top: `${y * 100}%`, width: s, height: s * 0.26, transform: "translate(-50%,-50%)",
          borderRadius: "50%", border: `${Math.max(1.2, w * 0.0025)}px solid rgba(226,214,186,${0.42 * (1 - p)})` }} />;
      })}
    </div>
  );
};
// respingo da queda na água
const Salpico: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = (NOW - t0) / 0.8;
  if (p < 0 || p > 1) return null;
  return (
    <svg width={w} height={h} viewBox="0 0 100 60">
      {Array.from({ length: 18 }, (_, i) => {
        const a = Math.PI * (0.12 + 0.76 * (i / 17)), v = 26 + 30 * (((i * 37) % 7) / 7);
        const x = 50 + Math.cos(a) * v * p, y = 56 - Math.sin(a) * v * p * 1.1 + 62 * p * p;
        return <ellipse key={i} cx={x} cy={y} rx={1.2 + (i % 3) * 0.4} ry={1.7 + (i % 3) * 0.5} fill={`rgba(206,196,168,${0.9 * (1 - p)})`} />;
      })}
      <ellipse cx={50} cy={56} rx={18 + 26 * p} ry={3 + 4 * p} fill="none" stroke={`rgba(220,210,185,${0.7 * (1 - p)})`} strokeWidth={1.2} />
    </svg>
  );
};
// folha deitada na mesa do frei (traços de pena que crescem; nenhuma letra) — a mesma do capítulo A
const Folha: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = ((NOW - t0) * 0.07 + 0.35) % 1;
  return (
    <svg width={w} height={h} viewBox="0 0 100 60" style={{ overflow: "visible" }}>
      <defs><filter id="sombraFolhaE" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="1.6" /></filter></defs>
      <polygon points="15,31 87,29 99,59 1,60" fill="rgba(30,18,8,.55)" filter="url(#sombraFolhaE)" />
      <polygon points="14,28 86,26 98,56 2,57" fill="#efe6d2" stroke="rgba(90,70,50,.35)" strokeWidth={0.8} />
      <g transform="translate(0,26) scale(1,0.55)">
        {[0, 1, 2, 3, 4].map((i) => {
          const f = clamp(p * 5 - i), y = 10 + i * 10;
          return <path key={i} d={`M ${14 - i * 1.5} ${y} q 4 -3 8 0 t 8 0 t 8 0 t 8 0 t 8 0 t 8 0 t 8 0 t 8 0 t 8 0`} fill="none" stroke="#2b1d12" strokeWidth={1.3}
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - f} strokeLinecap="round" />;
        })}
      </g>
    </svg>
  );
};
const Recorte: React.FC<{ w: number; h: number; src: string; y0: number }> = ({ w, h, src, y0 }) => (
  <Img src={staticFile(FRAME.dir + src)} maxRetries={10} style={{ width: w, height: h, display: "block", clipPath: `inset(${y0 * 100}% 0 0 0)` }} />
);

const S: Shot[] = [];

// =====================================================================================================================
// E1 · T_E → 366,9 · «La siguiente guerra fue contra Tlaxcala. Los demás corrieron al frente, gritando. Yo me quedé atrás,
// en los carrizos…» Abre no campo da margem vazio (câmera [0,0,0]); 0,3 s depois a coluna mexica entra pela esquerda (cada
// um em dois desenhos); em «Tlaxcala» a câmera vai aos tlaxcaltecas no fundo; «corrieron» a coluna carrega para a direita;
// «en los carrizos» a câmera volta à esquerda e mergulha numa poça ao pé dos juncos → os juncos de Tlaxcala.
// =====================================================================================================================
const C1: Cena = { n: "campo-orilla", Hs: 1400 };
const T2 = q(11007); // 366,9 · fim de «carrizos»
const C2: Cena = { n: "juncos", Hs: 1400 };
// ---- os juncos (E2): Tochtli escondido na lama da margem direita, de olho à direita, de onde o tlaxcalteca vem fugindo
// da fumaça; tlaxcalteca, queda e cabelo espelhados (fogem para a esquerda, longe da batalha), como sugere PECAS-b2 ----
// toda a ação na lama e na água da frente (fatia p4, d 6, cobre y > ≈ 820), na frente dela: atrás, a fatia da frente subia
// por cima dos pés quando a câmera chegava perto (a 1ª montagem pôs o tlaxcalteca na água do meio, 11,24)
const D_JUN = 5.85, D_TLX = 5.95, D_ACT = 5.9;
const JUN: Fg = { src: "junco-espera", px: 800, py: 905, d: D_JUN, hp: 470 };
const TLX: Fg = { src: "tlax-huye", px: 0, py: 888, d: D_TLX, hp: 400, flip: true };
const ACT: Fg = { src: "tobillos", px: 505, py: 896, d: D_ACT, hp: 330, flip: true };
{
  const R2 = (t: number) => (t < 362.3 ? 90 + 470 * lin(t, 357.7, 362.3) : 560 + 1190 * lin(t, 362.3, 364.4));
  const R3 = (t: number) => (t < 362.3 ? -120 + 470 * lin(t, 357.7, 362.3) : 350 + 1300 * lin(t, 362.3, 364.6));
  const R1 = (t: number) => (t < 362.3 ? -400 + 500 * lin(t, 357.7, 362.3) : 100 + 1500 * lin(t, 362.3, 364.9));
  const corre = (f: (t: number) => number, t0: number) => (t: number): Mv => {
    const run = t >= 362.3, a = run ? 12 : 6, fr = run ? 13 : 7.5;
    return { dx: f(t) * kp(C1), dy: t > t0 ? -Math.abs(Math.sin(t * fr)) * a * kp(C1) : 0, rot: t > t0 ? (run ? 3.5 : 1.6) * Math.sin(t * fr) : 0 };
  };
  const gait = (a: string, b: string, k: number) => png([...alterna(357.7 + k, 362.3, 0.42, a, b), ...alterna(362.3 + k * 0.5, 365.2, 0.22, b, a)]);
  const CAP2: Fg = { src: "capitan-2", px: 0, py: 806, d: 9.8, hp: 450 };
  const CAP3: Fg = { src: "capitan-3", px: 0, py: 800, d: 9.75, hp: 425, flip: true };
  const GUE: Fg = { src: "guerreros-mercado", px: 0, py: 812, d: 9.7, hp: 400 };
  const TA: Fg = { src: "tlax-1", px: 840, py: 556, d: 12.3, hp: 160, flip: true };
  const TB: Fg = { src: "tlax-2", px: 950, py: 562, d: 12.3, hp: 155, flip: true };
  const POCA: V2 = Wp(C1, 690, 864, 5.7), PH = 118;
  const K1z = kc(C1, 366.1, Wp(C1, 690, 840, 5.8), 2.3, "io");
  S.push({ a: T_E, b: T2, fade: 0, focus: (t) => (t > 359.6 && t < 362.0 ? 12.3 : 9.8), atmos: { poeira: 8, seed: 51 },
    cam: [kc(C1, T_E - U, [0, 0], 0), kc(C1, 358.9, Wp(C1, 600, 620, 9.8), 1.0, "io"), kc(C1, 360.4, Wp(C1, 850, 470, 12.3), 1.5, "io"),
      kc(C1, 361.3, Wp(C1, 856, 474, 12.3), 1.55, "l"), kc(C1, 362.4, Wp(C1, 640, 600, 9.8), 1.0, "io"), kc(C1, 363.6, Wp(C1, 760, 600, 9.8), 1.2, "l"),
      kc(C1, 364.6, Wp(C1, 780, 600, 9.8), 1.25, "l"), kc(C1, 365.6, Wp(C1, 700, 740, 9.8), 1.5, "io"), K1z,
      ...merg(366.15, T2 - U, cam3(K1z), POCA, 5.7, PH, C2.Hs)],
    layers: [
      ...cen(C1, true),
      // os tlaxcaltecas no fundo, espelhados para encarar a coluna; cada um troca de desenho no seu tempo
      fig(C1, TA, { from: 357.75, swap: png([[360.4, "tlax-2"], [362.8, "tlax-1"], [365.0, "tlax-2"]]), mv: vida(357.75, 1) }),
      fig(C1, TB, { from: 357.75, swap: png([[361.2, "tlax-1"], [363.6, "tlax-2"]]), mv: vida(357.75, 2) }),
      fig(C1, GUE, { from: 357.7, semPop: true, swap: gait("guerreros-mercado", "guerreros-mercado-2", 0.2), mv: corre(R1, 357.7) }),
      fig(C1, CAP3, { from: 357.7, semPop: true, swap: gait("capitan-3", "capitan-3-2", 0.1), mv: corre(R3, 357.7) }),
      fig(C1, CAP2, { from: 357.7, semPop: true, swap: gait("capitan-2", "capitan-2-2", 0), mv: corre(R2, 357.7) }),
      portalW(POCA, 5.7, PH, (w, h) => <Portal w={w} h={h} c={C2} figs={[JUN]} t0={365.75} t1={T2 - U} rx={44} ry={24} borda={LAMA_B} />, { from: 365.75 }),
    ] });
}

// =====================================================================================================================
// E2 · 366,9 → 397,2 · «metido en el lodo hasta las rodillas, con el agua fría. Y esperé. Esperé tanto…» a câmera espera com
// ele (planos que seguram, a água, a luz caindo: E2b dissolve sobre E2a mais escuro); «pasó uno» o tlaxcalteca entra pela
// direita correndo (2 desenhos), para e olha para trás, segue; «Nunca miró para abajo» passa por trás do Tochtli; câmera
// PARADA 386,2–389,6 (lugar da animação pontual): «Lo agarré de los tobillos» (2 desenhos) «Cayó al agua» (respingo)
// «se levantó» «del pelo»; «nadie más en cien pasos» a câmera abre; «Uno» o «1» dourado (impacto). Corte seco a 1561.
// =====================================================================================================================
const T3 = q(11916); // 397,2 · «padre»
{
  const tx = (t: number) => (t < 378.6 ? 1700 - 600 * outC(lin(t, 377.45, 378.6)) : t < 382.9 ? 1100 : 1100 - 750 * lin(t, 382.9, 386.45));
  const TLXt = (t: number) => at(TLX, tx(t));
  const PEL = { ...ACT, src: "pelo-solo" };
  const LAG = { px: 700, py: 745, d: 11.1 };
  const Kz = (t: number, e: Key[5] = "l") => kc(C2, t, Wp(C2, 560, 720, D_ACT), zV(C2, D_ACT, 600), e);
  const cam: Key[] = [
    kc(C2, T2 - U, [0, 0], 0), kc(C2, 368.0, em(C2, JUN, 0.55, 0.78), zV(C2, D_JUN, 330), "io"), kc(C2, 369.0, em(C2, JUN, 0.53, 0.8), zV(C2, D_JUN, 320), "l"),
    kc(C2, 369.9, Wp(C2, 700, 770, 11.1), zV(C2, 11.1, 330), "io"), kc(C2, 370.9, em(C2, JUN, 0.7, 0.34), zV(C2, D_JUN, 270), "io"),
    kc(C2, 372.5, em(C2, JUN, 0.69, 0.35), zV(C2, D_JUN, 262), "l"), kc(C2, 375.4, em(C2, JUN, 0.6, 0.5), zV(C2, D_JUN, 520), "io"),
    kc(C2, 376.4, em(C2, JUN, 0.58, 0.5), zV(C2, D_JUN, 540), "l"), kc(C2, 377.4, Wp(C2, 1120, 700, D_TLX), zV(C2, D_TLX, 600), "io"),
    kc(C2, 378.8, em(C2, TLXt(378.8), 0.45, 0.42), zV(C2, D_TLX, 540), "io"), kc(C2, 379.6, em(C2, TLXt(379.6), 0.45, 0.42), zV(C2, D_TLX, 530), "l"),
    kc(C2, 380.5, Wp(C2, 950, 520, 14.9), 0.35, "io"), kc(C2, 381.4, em(C2, TLXt(381.4), 0.43, 0.3), zV(C2, D_TLX, 420), "io"),
    kc(C2, 382.8, em(C2, TLXt(382.8), 0.43, 0.3), zV(C2, D_TLX, 412), "l"), kc(C2, 383.85, em(C2, JUN, 0.62, 0.42), zV(C2, D_JUN, 400), "io"),
    kc(C2, 384.9, em(C2, JUN, 0.6, 0.42), zV(C2, D_JUN, 410), "l"), Kz(386.1, "io"), Kz(386.2), Kz(389.6),
    kc(C2, 390.6, em(C2, PEL, 0.5, 0.4), zV(C2, D_ACT, 440), "io"), kc(C2, 391.9, em(C2, PEL, 0.5, 0.4), zV(C2, D_ACT, 430), "l"),
    kc(C2, 394.1, Wp(C2, 600, 640, D_ACT), zV(C2, D_ACT, 760), "io"), kc(C2, 395.3, Wp(C2, 606, 640, D_ACT), zV(C2, D_ACT, 750), "l"),
    kc(C2, 396.25, em(C2, PEL, 0.55, 0.42), zV(C2, D_ACT, 520), "io"), kc(C2, T3, em(C2, PEL, 0.55, 0.42), zV(C2, D_ACT, 505), "l"),
  ];
  const K1 = cam3(camAt(cam, 396.3));
  const L = (): Layer[] => [
    FONTE,
    ...cen(C2, true),
    htmlP(C2, (w, h) => <Ondas w={w} h={h} n={8} seed={3} />, LAG.px, LAG.py, LAG.d, 760, 120),
    htmlP(C2, (w, h) => <Ondas w={w} h={h} n={5} seed={9} />, 760, 935, 5.99, 420, 60),
    fig(C2, JUN, { to: 386.47, swap: png([[369.6, "junco-espera-2"], [372.6, "junco-espera"], [375.2, "junco-espera-2"], [378.2, "junco-espera"],
      [381.2, "junco-espera-2"], [383.0, "junco-espera"], [383.85, "junco-espera-2"]]), mv: soma(vida(T2, 2, 0.6), (t) => ({ s: 1 + 0.012 * Math.sin(t * 1.9) })) }),
    fig(C2, TLX, { from: 377.4, to: 386.47, semPop: true,
      swap: png([...alterna(377.45, 378.6, 0.2, "tlax-huye-2", "tlax-huye"), [378.6, "tlax-huye"], [381.5, "tlax-huye-2"], ...alterna(382.9, 386.47, 0.26, "tlax-huye", "tlax-huye-2")]),
      mv: (t) => {
        const m = passo(C2, t, 377.45, 378.6, 0, 0, 11, 13), r = t > 382.9 ? passo(C2, t, 382.9, 386.45, 0, 0, 8, 10) : {};
        return { dx: tx(t) * kp(C2), dy: (m.dy ?? 0) + (r.dy ?? 0) + (t > 378.6 && t < 382.9 ? -3 * Math.abs(Math.sin(t * 6)) * kp(C2) : 0), rot: (m.rot ?? 0) + (r.rot ?? 0) };
      } }),
    // o agarrar e a queda (um recorte por tempo, todos com a mesma altura de cabeça)
    fig(C2, ACT, { from: 386.48, semPop: false, swap: png([[386.95, "tobillos-2"], [387.55, "cae-agua"], [389.25, "cae-agua-2"], [391.1, "pelo-solo"],
      [392.98, "pelo-solo-2"], [396.3, "pelo-solo"]]),
      mv: (t) => ({ rot: t > 386.48 && t < 386.95 ? -1.5 * Math.sin((t - 386.48) * 20) : 0 }) }),
    htmlP(C2, (w, h) => <Salpico w={w} h={h} t0={387.55} />, 394, 836, D_ACT - 0.02, 260, 150, { from: 387.5, to: 388.5 }),
    num("1", 396.3, 400.0, 520, 270, 210, K1, K1[2] + 3.2),
  ];
  const E2a: Shot = { a: T2, b: 375.9, fade: 0, focus: (t) => (t > 377 && t < 383.4 ? D_TLX : D_JUN), atmos: { poeira: 6, seed: 61 }, cam, layers: L() };
  S.push(E2a);
  // a espera: a luz cai devagar (dissolve de 0,8 s para o mesmo plano, mais escuro)
  S.push({ ...E2a, a: 375.9, b: T3, fade: 0.8, hits: [396.3], tone: "brightness(0.84) saturate(0.86) sepia(0.06)",
    focus: (t) => (t > 377 && t < 383.4 ? D_TLX : t < 386.3 ? D_JUN : D_ACT), layers: L() });
}

// =====================================================================================================================
// 1561 · a sala do colégio (voltas curtas, corte seco): o velho a um palmo do frei, o escriba ao lado; mesma marcação do
// capítulo A. Tinteiro é peça (obj-tinteiro) apoiada na mesa com sombra; a folha deitada na mesa.
// =====================================================================================================================
const CS: Cena = { n: "colegio-1561", Hs: 1400 };
const VIE: Fg = { src: "viejo-habla", px: 461, py: 819, d: 9.0, hp: 375 };
const FRA: Fg = { src: "sahagun-escribe", px: 822, py: 819, d: 9.0, hp: 360 };
const ESC: Fg = { src: "escriba", px: 1106, py: 812, d: 9.05, hp: 345 };
const VF = em(CS, VIE, 0.573, 0.16), FF = em(CS, FRA, 0.399, 0.135), EF = em(CS, ESC, 0.454, 0.192);
const mid = (a: V2, b: V2, f = 0.5): V2 => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
const off = (p: V2, dx: number, dy: number): V2 => [p[0] + dx, p[1] + dy];
const escreve = (amp: number, ritmo: (t: number) => number) => (t: number): Mv => ({ rot: amp * ritmo(t) * Math.sin(t * (9 + 6 * ritmo(t))), dy: -amp * ritmo(t) * Math.abs(Math.sin(t * 11)) });
const pisoColegio = (): Layer => ({ html: <Recorte w={2100} h={1400} src="prof/cen-colegio-1561-p4.png" y0={0.8} />, w: 2100, h: 1400, x: 0, y: 0, d: DS["colegio-1561"][4] });
type Sala = { vie: [number, string][]; fra: [number, string][]; esc: [number, string][]; t0: number; escr?: (t: number) => number };
const sala = (o: Sala): Layer[] => {
  const ritmo = o.escr ?? ((t: number) => 0.7 + 0.3 * Math.sin(t * 0.9));
  return [
    FONTE,
    ...cen(CS).slice(0, 4),
    pisoColegio(),
    fig(CS, { src: "obj-tinteiro", px: 606, py: 557, d: 9.17, hp: 74 }, { shadow: true }),
    htmlP(CS, (w, h) => <Folha w={w} h={h} t0={o.t0} />, 722, 560, 9.168, 58, 28),
    fig(CS, ESC, { life: 0.5, swap: png(o.esc), mv: escreve(1.1, ritmo) }),
    fig(CS, FRA, { life: 0.4, swap: png(o.fra), mv: escreve(1.3, (t) => (o.fra.reduce((s, [a, n]) => (t >= a ? n : s), "sahagun-escribe").includes("rie") ? 0 : ritmo(t))) }),
    fig(CS, VIE, { life: 0.5, swap: png(o.vie) }),
  ];
};

// E3 · 397,2 → 401,53 · «padre. Entero. Mío.» o velho com o dedo erguido (um), inclina, ri de orgulho; o frei para e olha,
// volta a escrever. 399,4 → 401,5 sem fala: o lugar da animação de curtir (plano calmo, câmera derivando).
const T4 = q(12046); // 401,53
S.push({ a: T3, b: T4, fade: 0, focus: 9.0, atmos: { poeira: 10, seed: 71 },
  cam: [kc(CS, T3, off(mid(VF, FF, 0.4), 0, 40), 4.3), kc(CS, 398.4, off(VF, 24, 16), 6.0, "io"), kc(CS, 399.35, off(VF, 26, 18), 6.1, "l"),
    kc(CS, T4, off(mid(VF, FF, 0.3), 0, 36), 4.9, "io")],
  layers: sala({ t0: T3, vie: [[0, "viejo-habla"], [398.6, "viejo-inclina"], [399.25, "viejo-rie"]],
    fra: [[0, "sahagun-escribe-2"], [398.75, "sahagun-escribe"], [400.6, "sahagun-escribe-3"]], esc: [[0, "escriba-3"], [399.0, "escriba"], [400.8, "escriba-2"]] }) });

// =====================================================================================================================
// E4 · 401,53 → 407,33 · a escola (corte seco): «Me cortaron el mechón de lado» o veterano corta o tufo (2 desenhos, lâmina);
// «Me dieron la manta con flores» no mesmo lugar ele recebe a manta dobrada e a amarra no ombro (manta-recibe espelhada,
// para o veterano ficar do mesmo lado do corte); a câmera entra numa flor da manta → o mercado de Tlatelolco.
// =====================================================================================================================
const C4: Cena = { n: "escuela", Hs: 1600 };
const T5 = q(12220); // 407,33 · «Y esa tarde»
const C5: Cena = { n: "mercado-tlatelolco", Hs: 1400 };
const TOC5: Fg = { src: "manta-anda", px: 0, py: 838, d: 8.4, hp: 420 };
const tx5 = (t: number) => 300 + 57 * (t - T5);
const MUJ5: Fg = { src: "mujer-tortillas", px: 0, py: 640, d: 8.45, hp: 250 };
const mx5 = (t: number) => 600 + 48 * (t - T5);
const HOM5: Fg = { src: "hombre-guajolote", px: 0, py: 742, d: 8.43, hp: 350 };
const hx5 = (t: number) => 540 + 68 * (t - T5);
const XOC5: Fg = { src: "xochitl-flores", px: 470, py: 702, d: 8.44, hp: 330 };
{
  const CL: Fg = { src: "corte-lado", px: 640, py: 812, d: 11.5, hp: 440 };
  const MR: Fg = { src: "manta-recibe", px: 637, py: 812, d: 11.5, hp: 440, flip: true };
  const MR2: Fg = { ...MR, src: "manta-recibe-2" };
  const FLOR = em(C4, MR2, 0.07, 0.5), FD = 11.35, FH = 48;
  const K4z = kc(C4, 405.95, FLOR, zV(C4, 11.5, 300), "io");
  S.push({ a: T4, b: T5, fade: 0, focus: 11.5, atmos: { poeira: 10, seed: 81, raios: { x: 0.85, ang: -14, forca: 0.3 } },
    cam: [kc(C4, T4, em(C4, CL, 0.5, 0.45), zV(C4, 11.5, 560)), kc(C4, 402.4, em(C4, CL, 0.72, 0.3), zV(C4, 11.5, 330), "io"),
      kc(C4, 403.3, em(C4, CL, 0.7, 0.3), zV(C4, 11.5, 320), "l"), kc(C4, 404.0, em(C4, CL, 0.8, 0.31), zV(C4, 11.5, 250), "io"),
      kc(C4, 404.8, em(C4, MR, 0.5, 0.45), zV(C4, 11.5, 520), "io"), kc(C4, 405.5, em(C4, MR, 0.5, 0.45), zV(C4, 11.5, 505), "l"), K4z,
      ...merg(406.2, T5 - U, cam3(K4z), FLOR, FD, FH, C5.Hs)],
    layers: [
      ...cen(C4),
      fig(C4, CL, { to: 404.13, swap: png([[402.9, "corte-lado-2"]]), mv: soma(vida(T4, 4), (t) => ({ rot: -2 * Math.exp(-Math.pow((t - 402.95) / 0.1, 2)) })) }),
      fig(C4, MR, { from: 404.14, swap: png([[405.3, "manta-recibe-2"]]), mv: vida(404.14, 5) }),
      portalW(FLOR, FD, FH, (w, h) => <Portal w={w} h={h} c={C5} figs={[at(TOC5, tx5(T5)), at(MUJ5, mx5(T5)), at(HOM5, hx5(T5)), XOC5]} t0={405.9} t1={T5 - U} rx={30} ry={44}
        borda="radial-gradient(ellipse, rgba(200,30,30,0) 50%, rgba(200,30,30,.9) 66%, rgba(200,30,30,0) 100%)" />, { from: 405.9 }),
    ] });
}

// =====================================================================================================================
// E5 · 407,33 → 415,43 · «Y esa tarde caminé por el mercado de Tlatelolco despacito, para que me vieran. Como Yáotl.»
// Tochtli de manta andando devagar, queixo erguido (ciclo de 3 desenhos); a mulher das tortilhas e o homem do peru passam;
// «para que me vieran» Xóchitl, na banca de flores, ri com a mão na boca; «Como Yáotl» o rosto dele, imitando.
// =====================================================================================================================
const T6 = q(12463); // 415,43 · «Ya ve»
{
  const walk = (f: Fg, x: (t: number) => number, per: number, a: string, b: string, k: number) =>
    fig(C5, f, { semPop: true, swap: png(alterna(T5 - 0.2 + k, T6 + 0.2, per, a, b)), mv: (t) => ({ ...passo(C5, t, T5 - 1, T6 + 1, x(T5 - 1), x(T6 + 1), 4, 7) }) });
  S.push({ a: T5, b: T6, fade: 0, focus: 8.4, atmos: { poeira: 8, seed: 91 },
    cam: [kc(C5, T5 - U, [0, 0], 0), kc(C5, 408.3, em(C5, at(TOC5, tx5(408.3)), 0.5, 0.36), zV(C5, 8.4, 560), "io"),
      kc(C5, 409.6, Wp(C5, 780, 460, 12.6), 0.9, "io"), kc(C5, 410.6, em(C5, at(TOC5, tx5(410.6)), 0.5, 0.62), zV(C5, 8.4, 440), "io"),
      kc(C5, 411.3, em(C5, at(TOC5, tx5(411.3)), 0.5, 0.62), zV(C5, 8.4, 430), "l"), kc(C5, 412.2, em(C5, XOC5, 0.4, 0.3), zV(C5, 8.44, 430), "io"),
      kc(C5, 413.2, em(C5, XOC5, 0.42, 0.3), zV(C5, 8.44, 420), "l"), kc(C5, 413.9, em(C5, at(TOC5, tx5(413.9)), 0.54, 0.16), zV(C5, 8.4, 300), "io"),
      kc(C5, T6, em(C5, at(TOC5, tx5(T6)), 0.54, 0.16), zV(C5, 8.4, 292), "l")],
    layers: [
      ...cen(C5, true),
      walk(MUJ5, mx5, 0.4, "mujer-tortillas", "mujer-tortillas-2", 0.13),
      fig(C5, XOC5, { swap: png([[409.9, "xochitl-flores-2"], [410.9, "xochitl-flores"], [412.15, "xochitl-flores-2"], [414.4, "xochitl-flores"]]), mv: vida(T5, 6) }),
      walk(HOM5, hx5, 0.38, "hombre-guajolote", "hombre-guajolote-2", 0.05),
      fig(C5, TOC5, { semPop: true, swap: png(ciclo(T5, T6 + 0.3, 0.42, ["manta-anda", "manta-anda-3", "manta-anda-2", "manta-anda-3"])),
        mv: (t) => ({ ...passo(C5, t, T5 - 1, T6 + 1, tx5(T5 - 1), tx5(T6 + 1), 4, 7.5), rot: 0.8 * Math.sin(t * 7.5) }) }),
    ] });
}

// =====================================================================================================================
// E6 · 415,43 → 421,1 · 1561 (corte seco): «Ya ve. Uno se pasa la vida odiando cómo camina otro, y al final camina igual.»
// =====================================================================================================================
const T7 = q(12633); // 421,1
S.push({ a: T6, b: T7, fade: 0, focus: 9.0, atmos: { poeira: 10, seed: 101 },
  cam: [kc(CS, T6, off(mid(FF, EF, 0.4), 0, 60), 3.4), kc(CS, 416.2, off(mid(FF, EF, 0.4), -12, 60), 3.5, "l"), kc(CS, 417.0, off(FF, -14, 14), 5.9, "io"),
    kc(CS, 417.8, off(FF, -16, 14), 6.0, "l"), kc(CS, 418.6, off(VF, 30, 20), 5.6, "io"), kc(CS, 419.4, off(VF, 32, 20), 5.7, "l"),
    kc(CS, 420.2, off(mid(VF, FF, 0.45), 0, 44), 3.7, "io"), kc(CS, T7, off(mid(VF, FF, 0.45), 6, 44), 3.8, "l")],
  layers: sala({ t0: T6, vie: [[0, "viejo-encoge"], [416.9, "viejo-habla"], [418.1, "viejo-senala"], [420.2, "viejo-rie"]],
    fra: [[0, "sahagun-escribe-3"], [417.3, "sahagun-escribe-4"], [420.25, "sahagun-rie"]], esc: [[0, "escriba-2"], [417.6, "escriba-4"], [419.6, "escriba"]] }) });

// =====================================================================================================================
// E7 · 421,1 → 435,1 · o mercado (corte seco): «Yáotl me alcanzó…» Yáotl chega por trás de mão no ar, Tochtli desconfiado;
// «Me puso la mano en el hombro» «Ya caminas como yo, Conejo» «Y se rió» (Yáotl e Tochtli trocam no seu tempo); «Desde ese
// día fuimos a la guerra juntos» a câmera abre; mergulho na água do canal → o campo da margem, um ano depois.
// =====================================================================================================================
const C7: Cena = { n: "mercado-tlatelolco", Hs: 1600 };
const T8 = q(13053); // 435,1 · «Al año»
const C8: Cena = { n: "campo-orilla", Hs: 1400 };
const AGA: Fg = { src: "rapaz-agarra", px: 700, py: 805, d: 9.8, hp: 440 };
const CUE: Fg = { src: "rapaz-cuexteca", px: 637, py: 805, d: 9.8, hp: 452 };
{
  const YH: Fg = { src: "yaotl-hombro-0", px: 760, py: 842, d: 8.4, hp: 440 };
  const MUJ7: Fg = { src: "mujer-tortillas", px: 0, py: 600, d: 8.46, hp: 225 };
  const HOM7: Fg = { src: "hombre-guajolote", px: 0, py: 615, d: 8.45, hp: 240, flip: true };
  const mx = (t: number) => 290 + 13 * (t - T7), hx = (t: number) => 1215 - 14 * (t - T7);
  const AG = { px: 1300, py: 905, d: 5.7, hp: 140 };
  const K7z = kc(C7, 434.5, Wp(C7, AG.px - 60, AG.py - 40, AG.d), 2.0, "io");
  S.push({ a: T7, b: T8, fade: 0, focus: 8.4, atmos: { poeira: 8, seed: 111 },
    cam: [kc(C7, T7, em(C7, YH, 0.5, 0.45), zV(C7, 8.4, 600)), kc(C7, 422.6, em(C7, YH, 0.5, 0.4), zV(C7, 8.4, 500), "io"),
      kc(C7, 423.9, em(C7, YH, 0.74, 0.17), zV(C7, 8.4, 280), "io"), kc(C7, 424.9, em(C7, YH, 0.73, 0.17), zV(C7, 8.4, 274), "l"),
      kc(C7, 425.8, em(C7, YH, 0.55, 0.3), zV(C7, 8.4, 360), "io"), kc(C7, 426.6, em(C7, YH, 0.55, 0.3), zV(C7, 8.4, 352), "l"),
      kc(C7, 427.4, em(C7, YH, 0.3, 0.17), zV(C7, 8.4, 280), "io"), kc(C7, 429.8, em(C7, YH, 0.31, 0.17), zV(C7, 8.4, 272), "l"),
      kc(C7, 430.6, em(C7, YH, 0.52, 0.3), zV(C7, 8.4, 420), "io"), kc(C7, 431.9, em(C7, YH, 0.52, 0.3), zV(C7, 8.4, 410), "l"),
      kc(C7, 433.0, Wp(C7, 760, 560, 8.4), 1.1, "io"), kc(C7, 434.0, Wp(C7, 770, 560, 8.4), 1.15, "l"), K7z,
      ...merg(434.55, T8 - U, cam3(K7z), Wp(C7, AG.px, AG.py, AG.d), AG.d, AG.hp, C8.Hs)],
    layers: [
      ...cen(C7),
      fig(C7, MUJ7, { semPop: true, swap: png(alterna(T7, T8, 0.5, "mujer-tortillas", "mujer-tortillas-2")), mv: (t) => passo(C7, t, T7 - 1, T8 + 1, mx(T7 - 1), mx(T8 + 1), 2.5, 6.3) }),
      fig(C7, HOM7, { semPop: true, swap: png(alterna(T7 + 0.1, T8, 0.5, "hombre-guajolote", "hombre-guajolote-2")), mv: (t) => passo(C7, t, T7 - 1, T8 + 1, hx(T7 - 1), hx(T8 + 1), 2.5, 6.3) }),
      fig(C7, YH, { swap: png([[425.05, "yaotl-hombro"], [428.9, "yaotl-hombro-2"], [430.45, "yaotl-hombro"], [431.34, "yaotl-hombro-2"], [433.8, "yaotl-hombro"]]),
        mv: soma(vida(T7, 7), (t) => ({ rot: 1.5 * Math.exp(-Math.pow((t - 425.1) / 0.12, 2)) })) }),
      portalW(Wp(C7, AG.px, AG.py, AG.d), AG.d, AG.hp, (w, h) => <Portal w={w} h={h} c={C8} figs={[AGA]} t0={434.2} t1={T8 - U} rx={42} ry={24} borda={AGUA_B} />, { from: 434.2 }),
    ] });
}

// =====================================================================================================================
// E8 · 435,1 → 445,6 · «Al año traje el segundo» Tochtli (tranzinha do ECS7) com o cativo pelo cabelo; «2» dourado EXATO em
// «segundo»; «Me dieron el traje rojo» a câmera sobe ao vulcão e desce: ele já está de vermelho (troca escondida pela
// câmera); «el gorro en punta» o gorro; o papel real do Códice Mendoza 64r (o de dois cativos) ao lado; «¿Que cómo me
// veía?» ri de si; «Como un chile» (impacto) peito estufado; «muy orgulloso».
// =====================================================================================================================
const T9 = q(13368); // 445,6
{
  const K8a = kc(C8, 435.8, em(C8, AGA, 0.45, 0.42), zV(C8, 9.8, 640), "io");
  const K8w = kc(C8, 437.5, em(C8, AGA, 0.4, 0.5), 0, "io");
  S.push({ a: T8, b: T9, fade: 0, focus: 9.8, hits: [442.43], atmos: { poeira: 6, seed: 121 },
    cam: [kc(C8, T8 - U, [0, 0], 0), K8a, kc(C8, 437.0, em(C8, AGA, 0.45, 0.42), zV(C8, 9.8, 630), "l"), K8w, [439.3, K8w[1], K8w[2], 0.06, 0, "l"],
      kc(C8, 440.1, em(C8, CUE, 0.5, 0.45), zV(C8, 9.8, 640), "io"), kc(C8, 440.8, em(C8, CUE, 0.5, 0.25), zV(C8, 9.8, 480), "io"),
      kc(C8, 441.9, em(C8, CUE, 0.5, 0.25), zV(C8, 9.8, 472), "l"), kc(C8, 442.3, em(C8, CUE, 0.5, 0.4), zV(C8, 9.8, 560), "io"), kc(C8, 443.3, em(C8, CUE, 0.5, 0.3), zV(C8, 9.8, 470), "o"),
      kc(C8, 444.4, em(C8, CUE, 0.5, 0.3), zV(C8, 9.8, 462), "l"), kc(C8, T9, em(C8, CUE, 0.5, 0.33), zV(C8, 9.8, 520), "io")],
    layers: [
      FONTE,
      ...cen(C8, true),
      fig(C8, AGA, { to: 437.6, mv: soma(vida(T8, 8), (t) => ({ rot: -1.4 * Math.exp(-Math.pow((t - 435.6) / 0.12, 2)) + 1.2 * Math.exp(-Math.pow((t - 436.4) / 0.12, 2)) })) }),
      fig(C8, CUE, { from: 437.62, swap: png([[441.0, "rapaz-cuexteca-3"], [442.43, "rapaz-cuexteca-2"], [444.0, "rapaz-cuexteca-3"]]),
        mv: soma(vida(437.62, 9), (t) => ({ s: 1 + 0.025 * outC(lin(t, 442.43, 442.63)) * (1 - lin(t, 443.6, 444.0)) })) }),
      num("2", 436.13, 437.3, 520, 250, 190, cam3(K8a), K8a[3] + 3.2),
      htmlS((w, h) => <Papel w={w} h={h} troca={[[0, "codice-64r-dos"]]} a={437.45} sai={439.4} corte={[0.14, 0, 1, 1]} />, 900, 600, 5.6, 680, 776, cam3(K8w), { from: 437.45, to: 439.8 }),
    ] });
}

// E9 · 445,6 → 449,5 · 1561 (corte seco): «Y entonces el padre de Xóchitl ya no pudo decir nada.» (graça seca)
const T10 = q(13485); // 449,5
S.push({ a: T9, b: T10, fade: 0, focus: 9.0, atmos: { poeira: 10, seed: 131 },
  cam: [kc(CS, T9, off(VF, -60, 30), 5.2), kc(CS, 446.6, off(VF, -50, 30), 5.3, "l"), kc(CS, 447.5, off(mid(VF, FF, 0.5), 0, 46), 4.0, "io"),
    kc(CS, 448.3, off(mid(VF, FF, 0.5), 4, 46), 4.1, "l"), kc(CS, 449.0, off(FF, -10, 14), 5.8, "io"), kc(CS, T10, off(FF, -12, 14), 5.9, "l")],
  layers: sala({ t0: T9, vie: [[0, "viejo-inclina"], [447.7, "viejo-encoge"], [448.85, "viejo-rie"]],
    fra: [[0, "sahagun-escribe"], [446.9, "sahagun-escribe-2"], [448.95, "sahagun-rie"]], esc: [[0, "escriba-4"], [447.9, "escriba-3"]] }) });

// =====================================================================================================================
// E10a · 449,5 → 468,53 · a casa à noite, arrumada para o casamento (corte seco): «Vinieron las viejas casamenteras,
// hablaron con las familias» as duas velhas negociam (2 desenhos); «y una noche nos sentaron juntos en un petate» o casal na
// esteira; «nos ataron mi manta con su huipil» o nó; sorriem; «También está dibujado» o papel real do Códice Mendoza 61r
// (o casamento), legível; troca para o detalhe do nó; «en el mismo libro» a câmera entra no papel → a mesma casa, mais tarde.
// =====================================================================================================================
const CB: Cena = { n: "casa-boda", Hs: 1600 };
const CB2: Cena = { n: "casa-boda", Hs: 1400 };
const T10b = q(14056); // 468,53 · «Esa noche»
// E10a: casamenteras e casal no chão da frente (fatia p4, d 6, y > ≈ 820), na frente dela (atrás, o chão subia por cima dos
// pés com a câmera perto); E10b: o pai e Xóchitl no chão do meio (p3, 12,87), com a câmera mirando do peito para cima
const D_CAS = 5.9, D_PET = 5.92;
const PAD: Fg = { src: "boda-padre", px: 1050, py: 812, d: 12.6, hp: 430 };
const XOC: Fg = { src: "xochitl-cose", px: 380, py: 815, d: 12.61, hp: 300 };
{
  const CAS: Fg = { src: "boda-casamenteras", px: 430, py: 930, d: D_CAS, hp: 480 };
  const PET: Fg = { src: "boda-petate", px: 900, py: 948, d: D_PET, hp: 360 };
  const KP = kc(CB, 465.3, em(CB, PET, 0.62, 0.35), zV(CB, D_PET, 520), "io");
  const PAP = doQuadro(1290, 520, 5.5, cam3(KP)), PH = 150;
  const KPz = kc(CB, 466.95, PAP, KP[3] + 0.35, "io");
  S.push({ a: T10, b: T10b, fade: 0, focus: (t) => (t < 455.4 ? D_CAS : D_PET), atmos: { poeira: 7, seed: 141 },
    cam: [kc(CB, T10, em(CB, CAS, 0.45, 0.4), zV(CB, D_CAS, 520)), kc(CB, 450.4, em(CB, CAS, 0.48, 0.32), zV(CB, D_CAS, 420), "io"),
      kc(CB, 452.1, em(CB, CAS, 0.5, 0.32), zV(CB, D_CAS, 410), "l"), kc(CB, 453.0, em(CB, CAS, 0.62, 0.3), zV(CB, D_CAS, 440), "io"),
      kc(CB, 454.6, em(CB, CAS, 0.64, 0.3), zV(CB, D_CAS, 430), "l"), kc(CB, 456.4, em(CB, PET, 0.5, 0.45), zV(CB, D_PET, 460), "io"),
      kc(CB, 458.3, em(CB, PET, 0.5, 0.45), zV(CB, D_PET, 450), "l"), kc(CB, 459.3, em(CB, PET, 0.5, 0.4), zV(CB, D_PET, 250), "io"),
      kc(CB, 461.7, em(CB, PET, 0.5, 0.4), zV(CB, D_PET, 244), "l"), kc(CB, 462.6, em(CB, PET, 0.5, 0.35), zV(CB, D_PET, 400), "io"),
      kc(CB, 463.9, Wp(CB, 690, 760, D_PET), zV(CB, D_PET, 640), "io"), KP, kc(CB, 466.3, em(CB, PET, 0.62, 0.35), zV(CB, D_PET, 510), "l"), KPz,
      ...merg(467.0, T10b - U, cam3(KPz), PAP, 5.5, PH, CB2.Hs)],
    layers: [
      ...cen(CB),
      fig(CB, CAS, { to: 466.0, swap: png([[452.4, "boda-casamenteras-2"], [454.6, "boda-casamenteras"], [458.0, "boda-casamenteras-2"], [461.4, "boda-casamenteras"], [464.6, "boda-casamenteras-2"]]), mv: vida(T10, 10) }),
      fig(CB, PET, { from: T10, swap: png([[452.9, "boda-petate-2"], [455.6, "boda-petate"], [458.9, "boda-petate-2"], [460.4, "boda-petate"], [461.8, "boda-petate-2"], [464.0, "boda-petate"], [466.6, "boda-petate-2"]]), mv: soma(vida(T10, 11, 0.5), (t) => ({ rot: t > 458.9 && t < 459.6 ? 0.8 * Math.sin((t - 458.9) * 9) : 0 })) }),
      htmlS((w, h) => <Papel w={w} h={h} troca={[[0, "codice-61r-boda"], [466.0, "codice-61r-petate"]]} a={464.1} />, 1290, 520, 5.5, 640, 466, cam3(KP), { from: 464.1 }),
      { html: <Portal w={PH * 1.5} h={PH} c={CB2} figs={[PAD, XOC]} t0={467.25} t1={T10b - U} rx={30} ry={36}
        borda="radial-gradient(ellipse, rgba(239,226,194,0) 58%, rgba(239,226,194,.95) 70%, rgba(239,226,194,0) 100%)" />,
        w: PH * 1.5, h: PH, x: (PAP[0] * F) / 5.5, y: (PAP[1] * F) / 5.5, d: 5.5, sharp: true, from: 467.25 },
    ] });
}

// =====================================================================================================================
// E10b · 468,53 → 485,1 · a mesma casa: «Esa noche su padre me dio la mano… «Bienvenido, chile»» o pai e o Tochtli (2);
// Xóchitl costura junto do fogo o tempo todo (agulha sobe/desce, 2 desenhos); «Ella me cosió florecitas por dentro de la
// manta» a câmera POUSA na mão costurando (o motivo do fim); foto antiga; «primero fuiste Conejo» o rosto dela; a câmera vai à
// tocha e mergulha na chama → a escola ao pôr do sol.
// =====================================================================================================================
const T11 = q(14553); // 485,1 · «El tercero»
const C11: Cena = { n: "escuela", Hs: 1400 };
const BRA: Fg = { src: "brazo-venda", px: 820, py: 812, d: 11.5, hp: 440 };
{
  const TOCHA = { px: 1182, py: 246, d: 21.3, hp: 52 }; // a tocha da direita, na fatia p2 (21,49)
  const K10z = kc(CB2, 483.95, Wp(CB2, TOCHA.px, TOCHA.py + 30, TOCHA.d), zV(CB2, TOCHA.d, 380), "io");
  S.push({ a: T10b, b: T11, fade: 0, focus: (t) => (t < 474.6 ? PAD.d : XOC.d), atmos: { poeira: 7, seed: 151 },
    cam: [kc(CB2, T10b - U, [0, 0], 0), kc(CB2, 469.4, em(CB2, PAD, 0.5, 0.4), zV(CB2, PAD.d, 520), "io"), kc(CB2, 470.4, em(CB2, PAD, 0.5, 0.42), zV(CB2, PAD.d, 505), "l"),
      kc(CB2, 471.3, em(CB2, PAD, 0.3, 0.17), zV(CB2, PAD.d, 290), "io"), kc(CB2, 472.5, em(CB2, PAD, 0.3, 0.17), zV(CB2, PAD.d, 284), "l"),
      kc(CB2, 473.2, em(CB2, PAD, 0.5, 0.3), zV(CB2, PAD.d, 400), "io"), kc(CB2, 474.5, em(CB2, PAD, 0.5, 0.3), zV(CB2, PAD.d, 390), "l"),
      kc(CB2, 475.5, em(CB2, XOC, 0.5, 0.45), zV(CB2, XOC.d, 420), "io"), kc(CB2, 476.4, em(CB2, XOC, 0.42, 0.42), zV(CB2, XOC.d, 210), "io"),
      kc(CB2, 478.4, em(CB2, XOC, 0.42, 0.43), zV(CB2, XOC.d, 204), "l"), kc(CB2, 481.3, em(CB2, XOC, 0.5, 0.26), zV(CB2, XOC.d, 260), "io"),
      kc(CB2, 483.4, em(CB2, XOC, 0.5, 0.27), zV(CB2, XOC.d, 252), "l"), K10z,
      ...merg(484.3, T11 - U, cam3(K10z), Wp(CB2, TOCHA.px, TOCHA.py, TOCHA.d), TOCHA.d, TOCHA.hp, C11.Hs)],
    layers: [
      ...cen(CB2, true),
      fig(CB2, XOC, { semPop: true, swap: png(alterna(T10b, T11, 0.5, "xochitl-cose-2", "xochitl-cose")), mv: vida(T10b, 12, 0.5) }),
      fig(CB2, PAD, { swap: png([[470.3, "boda-padre-2"], [471.5, "boda-padre"], [473.18, "boda-padre-2"], [476.2, "boda-padre"], [479.6, "boda-padre-2"], [483.0, "boda-padre"]]),
        mv: soma(vida(T10b, 13), (t) => ({ dy: t > 470.0 && t < 471.3 ? 2.5 * Math.sin((t - 470.0) * 14) * kp(CB2) : 0 })) }),
      portalW(Wp(CB2, TOCHA.px, TOCHA.py, TOCHA.d), TOCHA.d, TOCHA.hp, (w, h) => <Portal w={w} h={h} c={C11} figs={[BRA]} t0={483.9} t1={T11 - U} rx={30} ry={42}
        borda="radial-gradient(ellipse, rgba(255,170,60,0) 45%, rgba(255,170,60,.95) 64%, rgba(255,120,30,0) 100%)" />, { from: 483.9 }),
    ] });
}

// =====================================================================================================================
// E11 · 485,1 → 498,2 · a escola ao pôr do sol: «El tercero me costó más. Me abrió el brazo con una piedra» o braço
// enfaixado (careta / braço mostrado); foto da cicatriz; «Pero lo traje» orgulho; «Y me dieron esto» troca de roupa NO
// LUGAR: a insígnia de borboleta (cabeça baixa, recebendo) com o capitão que entrega; «La insignia de la espalda» olha as
// asas; «Tres» o «3» dourado EXATO (impacto). Corte seco a 1561.
// =====================================================================================================================
const T12 = q(14946); // 498,2 · na pausa depois de «padre» (497,75–498,11 na voz)
{
  const CAPI: Fg = { src: "capitan-1", px: 1130, py: 812, d: 11.5, hp: 455 };
  const K3 = kc(C11, 496.6, em(C11, BRA, 0.5, 0.5), zV(C11, 11.5, 600), "io");
  S.push({ a: T11, b: T12, fade: 0, focus: 11.5, hits: [497.36], atmos: { poeira: 9, seed: 161, raios: { x: 0.86, ang: -16, forca: 0.32 } },
    cam: [kc(C11, T11 - U, [0, 0], 0), kc(C11, 486.0, em(C11, BRA, 0.5, 0.42), zV(C11, 11.5, 520), "io"), kc(C11, 486.9, em(C11, BRA, 0.5, 0.42), zV(C11, 11.5, 505), "l"),
      kc(C11, 487.7, em(C11, BRA, 0.5, 0.42), zV(C11, 11.5, 300), "io"), kc(C11, 488.9, em(C11, BRA, 0.5, 0.4), zV(C11, 11.5, 292), "l"),
      kc(C11, 491.3, em(C11, BRA, 0.5, 0.4), zV(C11, 11.5, 470), "io"), kc(C11, 492.1, em(C11, BRA, 0.5, 0.2), zV(C11, 11.5, 300), "io"),
      kc(C11, 492.6, em(C11, BRA, 0.5, 0.2), zV(C11, 11.5, 294), "l"), kc(C11, 493.9, Wp(C11, 960, 600, 11.5), zV(C11, 11.5, 600), "io"),
      kc(C11, 494.6, Wp(C11, 965, 600, 11.5), zV(C11, 11.5, 590), "l"), kc(C11, 495.3, em(C11, BRA, 0.5, 0.3), zV(C11, 11.5, 340), "io"),
      kc(C11, 496.2, em(C11, BRA, 0.5, 0.3), zV(C11, 11.5, 332), "l"), K3, kc(C11, T12, em(C11, BRA, 0.5, 0.5), zV(C11, 11.5, 590), "l")],
    layers: [
      FONTE,
      ...cen(C11, true),
      fig(C11, BRA, { swap: png([[487.56, "brazo-venda-2"], [488.36, "brazo-venda"], [491.74, "brazo-venda-2"], [493.36, "rapaz-insignia-2"],
        [494.86, "rapaz-insignia-3"], [497.36, "rapaz-insignia"]]), mv: vida(T11, 14) }),
      fig(C11, CAPI, { from: 492.4, semPop: false, swap: png([[493.4, "capitan-1-2"], [495.0, "capitan-1"], [496.7, "capitan-1-2"]]), mv: vida(492.4, 15) }),
      num("3", 497.36, 499.1, 560, 260, 200, cam3(K3), K3[3] + 3.2),
    ] });
}

// E12 · 498,2 → 501,43 · 1561 (corte seco na pausa depois de «padre»): o «3» ainda aceso; «Me faltaba uno para el jaguar. Uno.»
const T13 = q(15043); // 501,43 · «Ese año»
const K12 = kc(CS, T12, off(mid(VF, FF, 0.5), 0, 70), 2.6);
S.push({ a: T12, b: T13, fade: 0, focus: 9.0, atmos: { poeira: 10, seed: 171 },
  cam: [K12, kc(CS, 498.6, off(mid(VF, FF, 0.5), 8, 70), 2.7, "l"), kc(CS, 499.5, off(VF, 20, 16), 6.2, "io"),
    kc(CS, T13, off(VF, 24, 18), 6.35, "l")],
  layers: [...sala({ t0: T12, vie: [[0, "viejo-senala"], [498.8, "viejo-manos"], [499.9, "viejo-habla"]],
    fra: [[0, "sahagun-escribe-4"], [499.4, "sahagun-escribe-2"]], esc: [[0, "escriba"], [499.2, "escriba-3"]], escr: (t) => (t < 499.4 ? 0.2 : 0.8) }),
    num("3", 497.36, 499.1, 470, 250, 190, [K12[1], K12[2], K12[3]], K12[3] + 3.0)] });

// =====================================================================================================================
// E13 · 501,43 → T_F · o mercado ao fim da tarde (corte seco): «Ese año, que para nosotros fue Uno Caña» a vida do mercado;
// (o grupo do mercado já conversa) «llegaron noticias de la costa» o mensageiro chega correndo e para de braços abertos («casas que flotaban», «venados sin
// cuernos»); o grupo ouve espantado e reage; «Yo, que ya tenía tres…» Tochtli com a insígnia; «Que el cuarto venía caminando
// hacia mí» «Y vino. Pero fue el más caro de todos.» (impacto em «caro», cabeça baixa); E13b: a câmera vai à água do lago ao
// fundo e mergulha → o cenário de abertura do cap. F.
// =====================================================================================================================
const C13: Cena = { n: "mercado-tlatelolco", Hs: 1600 };
const T13b = q(15855); // 528,5
{
  const MEN: Fg = { src: "mensajero", px: 0, py: 838, d: 8.4, hp: 420 };
  const GRP: Fg = { src: "noticia-grupo", px: 985, py: 842, d: 8.41, hp: 395 };
  const TOC: Fg = { src: "rapaz-insignia-3", px: 470, py: 868, d: 8.3, hp: 450 };
  const nx = (t: number) => -160 + 540 * outC(lin(t, 504.2, 505.2));
  const LAGO = Wp(C13, 1300, 486, 12.5), LH = 62;
  const KT = kc(C13, 527.9, em(C13, TOC, 0.5, 0.2), zV(C13, 8.3, 300), "l");
  const cam: Key[] = [
    kc(C13, T13, Wp(C13, 760, 600, 8.45), 1.0), kc(C13, 502.6, em(C13, GRP, 0.5, 0.42), zV(C13, 8.41, 640), "io"), kc(C13, 503.6, em(C13, GRP, 0.45, 0.4), zV(C13, 8.41, 560), "io"),
    kc(C13, 504.2, em(C13, GRP, 0.44, 0.4), zV(C13, 8.41, 552), "l"), kc(C13, 504.9, em(C13, at(MEN, 300), 0.55, 0.4), zV(C13, 8.4, 600), "io"),
    kc(C13, 505.5, em(C13, at(MEN, 380), 0.55, 0.4), zV(C13, 8.4, 560), "io"), kc(C13, 506.8, em(C13, at(MEN, 380), 0.55, 0.4), zV(C13, 8.4, 548), "l"),
    kc(C13, 507.5, em(C13, at(MEN, 380), 0.55, 0.2), zV(C13, 8.4, 320), "io"), kc(C13, 508.7, em(C13, at(MEN, 380), 0.55, 0.2), zV(C13, 8.4, 312), "l"),
    kc(C13, 509.6, em(C13, GRP, 0.5, 0.4), zV(C13, 8.41, 520), "io"), kc(C13, 511.0, em(C13, GRP, 0.48, 0.4), zV(C13, 8.41, 505), "l"),
    kc(C13, 512.0, em(C13, GRP, 0.3, 0.3), zV(C13, 8.41, 380), "io"), kc(C13, 513.3, em(C13, GRP, 0.32, 0.3), zV(C13, 8.41, 372), "l"),
    kc(C13, 514.2, em(C13, GRP, 0.8, 0.3), zV(C13, 8.41, 380), "io"), kc(C13, 516.2, em(C13, GRP, 0.82, 0.3), zV(C13, 8.41, 370), "l"),
    kc(C13, 517.2, em(C13, TOC, 0.5, 0.35), zV(C13, 8.3, 480), "io"), kc(C13, 519.2, em(C13, TOC, 0.5, 0.35), zV(C13, 8.3, 470), "l"),
    kc(C13, 520.0, em(C13, TOC, 0.5, 0.3), zV(C13, 8.3, 400), "io"), kc(C13, 520.9, Wp(C13, 730, 620, 8.4), zV(C13, 8.4, 640), "io"),
    kc(C13, 522.4, Wp(C13, 740, 620, 8.4), zV(C13, 8.4, 630), "l"), kc(C13, 523.3, em(C13, TOC, 0.5, 0.2), zV(C13, 8.3, 310), "io"), KT,
  ];
  const L = (): Layer[] => [
    ...cen(C13),
    fig(C13, { ...GRP, src: "noticia-grupo-2" }, { // o grupo inteiro é uma imagem só: trocar a cada ≈ 1–2 s (antes 3,6–3,7 s parado; crítico de movimento 19/12)
      swap: png([[504.9, "noticia-grupo"], [506.7, "noticia-grupo-2"], [507.6, "noticia-grupo"], [508.5, "noticia-grupo-2"], [510.3, "noticia-grupo"],
      [511.3, "noticia-grupo-2"], [512.2, "noticia-grupo"], [513.3, "noticia-grupo-2"], [515.1, "noticia-grupo"], [516.2, "noticia-grupo-2"],
      [517.0, "noticia-grupo"], [518.9, "noticia-grupo-2"], [520.0, "noticia-grupo"], [520.8, "noticia-grupo-2"], [522.7, "noticia-grupo"],
      [523.6, "noticia-grupo-2"], [524.6, "noticia-grupo"], [526.3, "noticia-grupo-2"], [527.2, "noticia-grupo"], [528.0, "noticia-grupo-2"]]), mv: vida(T13, 16) }),
    fig(C13, MEN, { from: 504.15, to: 510.4, semPop: true, swap: png([[505.2, "mensajero-2"], [507.45, "mensajero"], [507.95, "mensajero-2"]]),
      mv: (t) => ({ dx: nx(t) * kp(C13), dy: t < 505.2 ? -Math.abs(Math.sin(t * 13)) * 12 * kp(C13) : 0, rot: t < 505.2 ? 3 * Math.sin(t * 13) : 1.1 * Math.sin(t * 2.6) }) }),
    fig(C13, TOC, { from: 516.3, swap: png([[519.9, "rapaz-insignia"], [523.4, "rapaz-insignia-3"], [526.4, "rapaz-insignia"], [527.72, "rapaz-insignia-2"]]), mv: vida(516.3, 17) }),
    portalW(LAGO, 12.5, LH, (w, h) => <Portal w={w} h={h} c={{ n: CEN_F, Hs: HS_F }} figs={[]} t0={528.9} t1={T_F - U} rx={44} ry={22} borda={AGUA_B} fatias={5} />, { from: 528.9 }),
  ];
  S.push({ a: T13, b: T13b, fade: 0, focus: 8.4, hits: [527.72], atmos: { poeira: 8, seed: 181 }, cam, layers: L() });
  // E13b · 528,3 → T_F · sem o resto do impacto (o motor deixa a imagem 3 % maior depois dele): a câmera compensa em z e
  // vai do rosto à água do lago ao fundo do mercado; mergulho até o portal encher em T_F − U
  const de: Cam = [KT[1], KT[2], KT[3] + 0.029 * (8.3 - KT[3])];
  const K13z = kc(C13, 529.15, Wp(C13, 1240, 520, 12.5), 3.0, "io");
  S.push({ a: T13b, b: T_F, fade: 0, focus: (t) => (t < 529.0 ? 8.3 : 12.5), atmos: { poeira: 8, seed: 181 }, layers: L(),
    cam: [[T13b, de[0], de[1], de[2], 0, "l"], K13z, ...merg(529.25, T_F - U, cam3(K13z), LAGO, 12.5, LH, HS_F)] });
}

export const SHOTS_E: Shot[] = S;
