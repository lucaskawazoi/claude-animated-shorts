// Capítulo 3 do roteiro v2 (87,44–141,18), «la torre» B. UMA câmera que atravessa: a fachada do Crillon (fatiada) com os
// seis chegando → a cor vira sépia, 1925 → 1919, bandeiras americanas e a delegação subindo a escada → o brilho da porta →
// o salão fatiado em sépia (aperto de mão, a pomba) → a cor volta e os delegados viram os seis e o Conde («Señores…») →
// a torre na janela, «CHATARRA» → bocas abertas → o sonho do Poisson numa bolha (mergulho) → a esposa estoura a bolha →
// a casa dos Poisson → a foto na parede (mergulho) → o bar: o Conde PARA («hizo algo que nadie esperaba»), a confissão, o
// bolso vazio, «SOBORNO», o maço passa de mão → mergulho no quadro dourado que é o quadro-negro do capítulo 4.
// Reaproveita os planos e as imagens c2-* de cap2.tsx (v1), retimados para palavras-v2.json.
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../ponzi/motor";
import type { Key, Layer, Shot } from "../ponzi/motor";
import { BGP, F, K, O, STAMP, T, YELLOW, clamp, mergulho, outC } from "./kit";
import { DIM, PX, Wp, pt, Pg, H, useNow, lin, figura, nitido, FONT, DS_SAL, Retrato, portalL, Stamp, STAMPL, GOLD } from "./camadas";
import type { Fig, V2 } from "./camadas";

// ---------- mira ----------
const FACE3: Record<string, V2> = {
  "conde-apresenta": [0.583, 0.181], "conde-calmo": [0.508, 0.191], "conde-confessa": [0.419, 0.22], "conde-documento": [0.427, 0.19],
  "conde-segredo": [0.532, 0.2], "conde-sorriso": [0.55, 0.2], "conde-sussurro": [0.596, 0.212], "conde-pensa": [0.579, 0.208],
  "c2-poisson-ansioso": [0.506, 0.222], "c2-poisson-boca": [0.485, 0.288], "c2-poisson-encolhido": [0.49, 0.225],
  "c2-poisson-paga": [0.308, 0.225], "c2-poisson-cartola": [0.561, 0.265],
  "c2-madame-bracos": [0.548, 0.215], "c2-madame-aponta": [0.365, 0.213], "c2-madame-desconfia": [0.624, 0.221],
};
// ponto da pintura (px, py) onde a pessoa pisa, na fatia d → figura
const fig = (src: string, px: number, py: number, d: number, hw: number, flip = false): Fig => { const [x, yF] = Wp(px, py, d); return { src, x, yF, d, hw, flip }; };
const at = (f: Fig, fx: number, fy: number, src = f.src): V2 => pt(src, f.x, fx, fy, f.hw, f.yF, f.flip);
const fc = (f: Fig, src = f.src): V2 => { const [fx, fy] = FACE3[src] ?? DIM[src].head ?? [0.5, 0.2]; return at(f, fx, fy, src); };
// chave que põe o ponto p (na profundidade d) no pixel (sx, sy) da tela com a câmera avançada em z
const aim = (t: number, p: V2, d: number, z: number, sx = 960, sy = 420, r = 0, e?: Key[5]): Key => {
  const s = F / (d - z);
  return [t, p[0] + (960 - sx) / s, p[1] + (540 - sy) / s, z, r, e];
};
const rack = (...pts: [number, number][]) => (t: number) => {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) { const [t0, f0] = pts[i - 1], [t1, f1] = pts[i]; if (t < t1) return f0 + (f1 - f0) * outC((t - t0) / (t1 - t0)); }
  return pts[pts.length - 1][1];
};
const P3 = (f: Fig, extra: Partial<Layer> = {}): Layer => Pg(f.src, f.x, f.yF, f.d, f.hw, { flip: f.flip, ...extra });
const slam = (from: number, k = 0.7, dur = 0.14) => (t: number) => ({ s: t < from ? 1 : 1 + k * (1 - outC((t - from) / dur)) });
// andar: desloca (em mundo) de dx0 até 0 entre t0 e t1, com balanço de passo
const anda = (d: number, dx0: number, t0: number, t1: number, bob = 10) => (t: number) => {
  const p = lin(t, t0, t1), x = dx0 * (1 - p), y = p > 0 && p < 1 ? -Math.abs(Math.sin((t - t0) * 8.5)) * bob : 0;
  return { dx: (x * F) / d, dy: (y * F) / d };
};
// camada presa à câmera (vinheta, clarão, estouro): sempre o quadro inteiro; dH tem de ficar entre a câmera e o que cobre
const hud = (node: React.ReactNode, cam: Key[], dH: number, o: (t: number) => number = () => 1, extra: Partial<Layer> = {}): Layer => ({
  html: node, w: 1920, h: 1080, x: 0, y: 0, d: dH, sharp: true,
  mv: (t) => { const c = camAt(cam, t); return { dx: ((c[1] as number) * F) / dH, dy: ((c[2] as number) * F) / dH, s: (dH - (c[3] as number)) / dH, o: o(t) }; }, ...extra,
});
// mantém a câmera dentro da pintura fatiada: cada fatia diz em que faixa de altura da pintura ela encosta na borda esquerda
// e na direita, e se encosta em cima/embaixo (medido no alfa dos PNG); se essa borda está na vista, o centro visível não passa
// da meia largura/altura vista (com folga do tremor) daquela borda
type Fat = { d: number; esq?: [number, number]; dir?: [number, number]; topo?: boolean; baixo?: boolean };
const dentro = (keys: Key[], fats: Fat[], folga = 1.12): Key[] => keys.map((k) => {
  const z = k[3] as number; let x = k[1] as number, y = k[2] as number;
  for (const f of fats) {
    if (f.d - z < 0.25) continue;
    const s = (f.d * PX) / F, hw = ((702 * (f.d - z)) / f.d) * folga, hh = ((395 * (f.d - z)) / f.d) * folga;
    const mx = Math.max(0, (768 - hw) * s), my = Math.max(0, (512 - hh) * s);
    if (f.topo) y = Math.max(-my, y);
    if (f.baixo) y = Math.min(my, y);
    const pc = 512 + y / s, vis = (b?: [number, number]) => !!b && pc + hh >= b[0] && pc - hh <= b[1];
    if (vis(f.esq)) x = Math.max(-mx, x);
    if (vis(f.dir)) x = Math.min(mx, x);
  }
  return [k[0], x, y, k[3], k[4], k[5]] as Key;
});
// junta chaves e termina num mergulho que parte de onde a câmera está em t0; com fim > t1, o portal já enche a tela em t1 e
// a câmera segue entrando devagar até o corte (o último quadro do plano fica cheio, e o tamanho no corte muda < 1%)
const comMergulho = (keys: Key[], t0: number, t1: number, alvo: V2, d: number, hp: number, fim = t1): Key[] => {
  const c = camAt(keys, t0), m = mergulho(t0, t1, [c[1] as number, c[2] as number], c[3] as number, alvo, d, hp).slice(1);
  const z1 = m[m.length - 1][3], extra: Key[] = fim > t1 ? [[fim + 0.25, alvo[0], alvo[1], z1 + (d - z1) * 0.008 * ((fim + 0.25 - t1) / (fim - t1)), 0, "l"]] : [];
  return [...keys.filter((k) => k[0] < t0), [t0, c[1], c[2], c[3], 0, "l"] as Key, ...m, ...extra];
};

// ---------- peças em HTML ----------
const Vinheta: React.FC<{ c?: string; at?: string; r?: number }> = ({ c = "rgba(6,3,2,.85)", at: a = "50% 42%", r = 30 }) => (
  <div style={{ width: "100%", height: "100%", background: `radial-gradient(ellipse at ${a}, rgba(0,0,0,0) ${r}%, ${c} 82%)` }} />
);
const Clarao: React.FC = () => <div style={{ width: "100%", height: "100%", background: "radial-gradient(circle at 50% 50%, #fffaf0 0, #ffeec8 45%, #ffdc9a 100%)" }} />;
// a bolha estoura: flash branco com linhas que saem do centro e estrelinhas
const Estouro: React.FC<{ t0: number }> = ({ t0 }) => {
  const k = useNow() - t0;
  return (
    <div style={{ width: "100%", height: "100%", position: "relative", background: "radial-gradient(circle, #ffffff 0, #fff8e6 40%, #ffeccc 100%)" }}>
      <svg viewBox="-960 -540 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        {Array.from({ length: 18 }, (_, i) => {
          const a = (i / 18) * Math.PI * 2, r0 = 60 + Math.max(0, k) * 1400, r1 = r0 + 160;
          return <path key={i} d={`M${Math.cos(a) * r0} ${Math.sin(a) * r0} L${Math.cos(a) * r1} ${Math.sin(a) * r1}`} stroke="#ffd84a" strokeWidth={14} strokeLinecap="round" />;
        })}
      </svg>
    </div>
  );
};
const Estrela: React.FC<{ from: number }> = ({ from }) => {
  const k = useNow() - from, s = k < 0 ? 0 : outC(k / 0.18) * (1 + 0.25 * Math.sin(k * 14));
  return <svg viewBox="-50 -50 100 100" style={{ width: "100%", height: "100%", transform: `scale(${s}) rotate(${k * 90}deg)` }}>
    <path d="M0,-48 C6,-8 8,-6 48,0 C8,6 6,8 0,48 C-6,8 -8,6 -48,0 C-8,-6 -6,-8 0,-48Z" fill="#fff7c8" stroke="#ffd84a" strokeWidth={4} />
  </svg>;
};
const Placa: React.FC<{ txt: string; from: number; w: number; h: number }> = ({ txt, from, w, h }) => {
  const k = useNow() - from, pop = k < 0 ? 0 : 0.5 + 0.5 * outC(k / 0.16);
  return <div style={{ width: w, height: h, transform: `scale(${pop})`, boxSizing: "border-box", borderRadius: h * 0.13, border: `${h * 0.035}px solid #6a4a12`,
    background: "linear-gradient(180deg, #fff0a8 0%, #e8b93c 45%, #b9861c 100%)", boxShadow: "0 10px 24px rgba(0,0,0,.5), inset 0 3px 0 rgba(255,255,255,.6)",
    display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Baloo", fontSize: h * 0.56, color: "#3d2606", letterSpacing: 1, whiteSpace: "nowrap",
    textShadow: "0 2px 0 rgba(255,240,180,.7)" }}>{txt}</div>;
};
const Etiqueta: React.FC<{ n: number; from: number; w: number; h: number }> = ({ n, from, w, h }) => {
  const k = useNow() - from, pop = k < 0 ? 0 : 0.4 + 0.6 * outC(k / 0.14);
  return <div style={{ width: w, height: h, borderRadius: "50%", transform: `scale(${pop})`, background: "radial-gradient(circle at 40% 35%, #fff3b0, #f1c232 60%, #b8860b)",
    border: `${h * 0.07}px solid #4a3006`, boxShadow: "0 6px 14px rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: "Baloo", fontSize: h * 0.72, lineHeight: 1, color: "#3d2606", paddingTop: h * 0.06, boxSizing: "border-box" }}>{n}</div>;
};
// 1925 → 1919: o ano roda para trás, um número por vez
const Ano: React.FC<{ t0: number; t1: number; w: number; h: number }> = ({ t0, t1, w, h }) => {
  const NOW = useNow(), p = lin(NOW, t0, t1), k = Math.min(6, Math.floor(p * 6.999)), tk = t0 + (k / 6.999) * (t1 - t0);
  const pop = 1 + 0.2 * (1 - outC((NOW - tk) / 0.12)), on = outC((NOW - t0 + 0.3) / 0.3);
  return <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", opacity: on }}>
    <div style={{ fontFamily: "Baloo", fontSize: h * 0.78, lineHeight: 1, whiteSpace: "nowrap", ...GOLD, transform: `scale(${pop * (0.7 + 0.3 * on)})` }}>{1925 - k}</div>
  </div>;
};
// bandeira americana de 1919 pendurada na sacada (na vertical: listras de pé, cantão em cima à esquerda), desenrola de cima
const Bandeira: React.FC<{ w: number; h: number; from: number; k: number }> = ({ w, h, from, k }) => {
  const NOW = useNow(), p = outC((NOW - from) / 0.5), sw = Math.sin(NOW * 2.2 + k) * 2.5 * p;
  const stars: React.ReactNode[] = [];
  for (let c = 0; c < 6; c++) for (let r = 0; r < 8; r++) stars.push(<circle key={`${c}-${r}`} cx={0.6 + c * 1.16} cy={0.62 + r * 1.16} r={0.26} fill="#f6f1e2" />);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, clipPath: `inset(0 0 ${(1 - p) * 100}% 0)`, transform: `skewX(${sw}deg)`, transformOrigin: "50% 0" }}>
        <svg viewBox="0 0 13 24" preserveAspectRatio="none" style={{ width: "100%", height: "100%", display: "block" }}>
          {Array.from({ length: 13 }, (_, i) => <rect key={i} x={i} y={0} width={1.03} height={24} fill={i % 2 ? "#f4efe4" : "#b3232e"} />)}
          <rect x={0} y={0} width={7} height={9.6} fill="#2b3a67" />
          {stars}
        </svg>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `repeating-linear-gradient(90deg, rgba(0,0,0,.22) 0, rgba(255,255,255,.14) ${w * 0.2}px, rgba(0,0,0,.22) ${w * 0.4}px)`,
          backgroundPositionX: (NOW * w * 0.3 + k * 20) % (w * 0.4) }} />
      </div>
      <div style={{ position: "absolute", left: -w * 0.08, top: -h * 0.035, width: w * 1.16, height: h * 0.045, background: "linear-gradient(#f0d27a, #8a6418)", borderRadius: h * 0.03 }} />
    </div>
  );
};
// a nuvem do pensamento do Poisson: o sonho dentro (o salão com os magnatas e ele de cartola), borda de nuvem por fora
const TOM_SONHO = "sepia(.5) saturate(1.25) brightness(1.06)";
const Bolha: React.FC<{ w: number; h: number; from: number; figs: Fig[] }> = ({ w, h, from, figs }) => {
  const NOW = useNow(), p = outC((NOW - from) / 0.26);
  const puffs: [number, number, number][] = [];
  for (let i = 0; i < 9; i++) { puffs.push([w * (i / 8), -h * 0.04, h * (0.16 + 0.05 * (i % 3))]); puffs.push([w * (i / 8), h * 1.04, h * (0.15 + 0.05 * ((i + 1) % 3))]); }
  for (let i = 1; i < 5; i++) { puffs.push([-w * 0.03, h * (i / 5), h * (0.17 + 0.04 * (i % 2))]); puffs.push([w * 1.03, h * (i / 5), h * (0.16 + 0.04 * ((i + 1) % 2))]); }
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${p})`, opacity: clamp((NOW - from) / 0.06) }}>
      {puffs.map(([x, y, r], i) => <div key={i} style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: "#fffaf0",
        boxShadow: "0 5px 16px rgba(60,30,10,.35)" }} />)}
      <div style={{ position: "absolute", inset: -h * 0.06, background: "#fffaf0", borderRadius: h * 0.1 }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "hidden", filter: TOM_SONHO }}>
        <Retrato bg="cen-crillon-salao" figs={figs} w={w} h={h} moldura="foto" />
      </div>
    </div>
  );
};
const Bolinha: React.FC<{ from: number }> = ({ from }) => {
  const k = useNow() - from, s = k < 0 ? 0 : outC(k / 0.14);
  return <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "#fffaf0", boxShadow: "0 4px 10px rgba(60,30,10,.35)", transform: `scale(${s})` }} />;
};
const Traca: React.FC<{ from: number }> = ({ from }) => {
  const k = useNow() - from;
  if (k < 0) return null;
  const f = Math.abs(Math.sin(k * 26));
  return <svg viewBox="-60 -40 120 80" style={{ width: "100%", height: "100%", transform: `rotate(${Math.sin(k * 5) * 18}deg)` }}>
    <ellipse cx={-26} cy={-4} rx={30} ry={22 * (0.25 + 0.75 * f)} fill="#b9ac98" stroke="#4a3a2a" strokeWidth={4} />
    <ellipse cx={26} cy={-4} rx={30} ry={22 * (0.25 + 0.75 * f)} fill="#b9ac98" stroke="#4a3a2a" strokeWidth={4} />
    <ellipse cx={0} cy={2} rx={7} ry={16} fill="#5b4a38" />
  </svg>;
};
const Poeira: React.FC<{ from: number }> = ({ from }) => {
  const k = useNow() - from;
  if (k < 0 || k > 1.6) return null;
  return <svg viewBox="-100 -100 200 200" style={{ width: "100%", height: "100%", overflow: "visible" }}>
    <defs><radialGradient id="v3po"><stop offset="0" stopColor="#d8cfc0" stopOpacity={0.9} /><stop offset="1" stopColor="#d8cfc0" stopOpacity={0} /></radialGradient></defs>
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const a = -Math.PI / 2 + (i - 2.5) * 0.45, d = 20 + outC(k / 1.2) * 70;
      return <circle key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d + 30} r={10 + k * 26} fill="url(#v3po)" opacity={0.7 * (1 - k / 1.6)} />;
    })}
  </svg>;
};
const img = (src: string) => <Img src={staticFile("ecos/" + src + ".png")} maxRetries={10} style={{ width: "100%", height: "100%" }} />;

// =====================================================================================================================
// 1 · fachada do Crillon fatiada (87,44 → 95,97). Cor: os seis chegam («1…6»), «HÔTEL DE CRILLON» se escreve no friso, a câmera
// sobe às bandeiras. Sépia (dissolução com a mesma câmera, 92,3): 1925 → 1919, bandeiras americanas desenrolam na sacada, a
// delegação vai até a escada, a câmera entra no brilho da porta.
// =====================================================================================================================
const DS_FAC = [40, 40, 18.65, 15.29, 6.0];
const FAC = "prof/cen-crillon-fachada";
const DF = 15.29; // fatia do chão da praça e da escada
const yRua = Wp(0, 800, DF)[1], yEsc = Wp(0, 772, DF)[1];
const WALK0 = 87.75, WALK1 = 89.9;
const MB = { src: "c2-sucateiros-b-calmo", x: Wp(1000, 800, DF)[0], yF: yRua, d: DF, hw: 520 } as Fig;
const MP = { src: "c2-poisson-ansioso", x: Wp(870, 800, DF)[0], yF: yRua, d: DF, hw: 490 } as Fig;
const MA = { src: "c2-sucateiros-a-calmo", x: Wp(660, 800, DF)[0], yF: yRua, d: DF, hw: 480 } as Fig;
// entram juntos pela borda esquerda (cada um sai de fora do quadro) e se espalham até a porta do hotel
const INI: Record<string, number> = { "c2-sucateiros-b-calmo": -60, "c2-poisson-ansioso": -110, "c2-sucateiros-a-calmo": -175 };
const walkMv = (f: Fig) => anda(DF, (INI[f.src] - (768 + f.x / (PX * DF / F))) * PX * DF / F, WALK0, WALK1);
// cabeças dos seis (fração da imagem de cada grupo) para as etiquetas 1…6
const HEADS: [Fig, number, number][] = [[MA, 0.17, 0.02], [MA, 0.49, 0.02], [MA, 0.8, 0.0], [MP, 0.5, 0.0], [MB, 0.27, 0.0], [MB, 0.71, 0.0]];
const FRISO = Wp(1012, 432, 18.65), BAND = Wp(1300, 200, 18.65), ANO = Wp(1060, 262, 18.65), SACADA = Wp(1015, 470, 18.65);
const JANELA = Wp(975, 602, 18.65); // a janela do meio, acesa: a câmera entra nela
const FAT_FAC: Fat[] = [{ d: 40, esq: [0, 706], topo: true }, { d: 18.65, esq: [415, 728], dir: [0, 668], topo: true },
  { d: 15.29, esq: [416, 875], dir: [96, 885] }, { d: 6, esq: [815, 1023], dir: [825, 1023], baixo: true }];
const DEL = { src: "v3-delegados-andam", x: Wp(1150, 772, DF)[0], yF: yEsc, d: DF, hw: 430 } as Fig;
const DEL_MV = anda(DF, -620 * PX * DF / F, 93.9, 95.55, 8);

const camFAC: Key[] = [...dentro([
  K(87.44, [0, 0], 0, 0), K(88.4, [-90, 90], 1.7, 0, "io"), K(89.2, [120, 40], 2.3, 0, "l"),
  aim(89.95, FRISO, 18.65, 4.2, 960, 480, 0, "io"), aim(90.65, FRISO, 18.65, 4.5, 990, 470, 0, "l"),
  aim(91.6, BAND, 18.65, 6.1, 1450, 380, 0, "io"), aim(92.75, BAND, 18.65, 6.4, 1430, 390, 0, "l"),
  aim(93.65, ANO, 18.65, 6.0, 1000, 420, 0, "io"), aim(94.2, ANO, 18.65, 6.1, 1010, 430, 0, "l"),
  aim(94.95, SACADA, 18.65, 5.0, 960, 420, 0, "io"), aim(95.4, JANELA, 18.65, 7.5, 960, 500, 0, "io"),
], FAT_FAC), aim(95.97, JANELA, 18.65, 14.4, 960, 540, 0, "i")];
const fachada = (): Layer[] => [FONT, ...nitido(BGP(FAC, DS_FAC)),
  T("HÔTEL DE CRILLON", FRISO[0], FRISO[1], 18.6, 46, 89.62, GOLD, 0.5)];
const sFac1: Shot = { a: 87.44, b: 92.3, fade: 0, focus: DF, atmos: { raios: { x: 0.04, ang: -28, forca: 0.32 } },
  layers: [...fachada(),
    P3(MA, { mv: walkMv(MA) }), P3(MP, { mv: walkMv(MP) }), P3(MB, { mv: walkMv(MB) }),
    ...HEADS.map(([f, fx, fy], i) => {
      const [hx, hy] = at(f, fx, fy);
      return H((w, h) => <Etiqueta n={i + 1} from={88.45 + i * 0.12} w={w} h={h} />, hx, hy - 60, DF - 0.02, 64, 64, { from: 88.4, to: 89.8, mv: walkMv(f) });
    })],
  cam: camFAC };
const sFac2: Shot = { a: 92.3, b: 95.97, fade: 0.7, focus: DF, tone: "sepia(.92) contrast(1.06) brightness(.97)",
  layers: [...fachada(),
    H((w, h) => <Ano t0={92.85} t1={93.85} w={w} h={h} />, ANO[0], ANO[1], 18.5, 560, 220),
    ...[[846, 0], [1188, 1.7]].map(([px, k]) => { const [x, y] = Wp(px, 402, 18.6); return H((w, h) => <Bandeira w={w} h={h} from={94.35 + k * 0.08} k={k} />, x, y + 150, 18.6, 130, 300); }),
    { ...P3(DEL), mv: DEL_MV },
    hud(<Clarao />, camFAC, 15.0, (t) => lin(t, 95.45, 95.95))],
  cam: camFAC };

// =====================================================================================================================
// 2 · salão do Crillon fatiado (95,97 → 107,0). Sépia, 1919: a delegação, o aperto de mão, a pomba («la paz»). A cor volta e os
// delegados viram os seis e o Conde (dissolução com a mesma câmera, 98,55): «Señores», «secreto» (shh), impacto em «Estado» e
// o carimbo, o documento, a câmera vai à torre da janela e «CHATARRA» bate nela.
// =====================================================================================================================
const SAL = "prof/cen-crillon-salao", DS3 = 12.12;
const SAL_DEL = fig("v3-delegados-mesa", 768, 772, DS3, 470);
const APERTO = at(SAL_DEL, 0.285, 0.5);
const SB = fig("c2-sucateiros-b-calmo", 390, 772, DS3, 500), SP = fig("c2-poisson-ansioso", 800, 772, DS3, 470), SA = fig("c2-sucateiros-a-calmo", 1150, 772, DS3, 460);
const FAT_SAL: Fat[] = [{ d: 37.16, dir: [0, 543], topo: true }, { d: 21.27, esq: [0, 729], dir: [442, 735], topo: true },
  { d: 12.12, esq: [669, 876], dir: [674, 885] }, { d: 6, esq: [815, 1023], dir: [825, 1023], baixo: true }];
const CD = 9.3, CONDE_S: Fig = { src: "conde-apresenta", x: ((620 - 960) * CD) / F, yF: ((985 - 540) * CD) / F, d: CD, hw: 545 };
const FCS = fc(CONDE_S, "conde-segredo"), FCA = fc(CONDE_S, "conde-apresenta"), FCD = fc(CONDE_S, "conde-documento");
const TOR = Wp(1015, 240, 40);
const camSAL1: Key[] = dentro([
  aim(95.97, at(SAL_DEL, 0.5, 0.3), DS3, 1.0, 960, 470), aim(97.95, APERTO, DS3, 3.3, 960, 560, 0, "io"), aim(98.45, APERTO, DS3, 3.45, 960, 560, 0, "l"),
  K(99.25, Wp(720, 560, DS3), 0.5, 0, "io"), K(99.75, Wp(700, 555, DS3), 0.8, 0, "l"),
  aim(100.85, FCA, CD, 3.9, 1000, 410, 0, "io"), aim(101.8, FCS, CD, 4.15, 990, 410, 0, "l"),
  aim(101.98, FCS, CD, 4.75, 960, 400, 0, "o"), aim(102.6, FCS, CD, 4.85, 940, 400, 0, "l"),
  aim(103.0, FCD, CD, 4.4, 860, 420, 0, "io"), aim(103.55, FCD, CD, 4.3, 830, 425, 0, "l"),
  aim(104.1, TOR, 40, 7.2, 960, 640, 0, "io"), aim(104.95, TOR, 40, 20.5, 960, 560, 0, "io"), aim(106.6, TOR, 40, 21.6, 960, 545, 0, "l"),
  aim(106.75, TOR, 40, 22.6, 960, 540, 0, "o"), aim(107.4, TOR, 40, 23.0, 960, 540, 0, "l"),
], FAT_SAL);
const salao = (): Layer[] => [FONT, ...BGP(SAL, DS_SAL)];
const pomba = (t0: number): Layer => O("v3-pomba", -1000, 40, 7.4, 170, { from: t0, to: t0 + 1.9, mv: (t) => {
  const k = t - t0; return { dx: (k * 1150 * F) / 7.4, dy: ((-k * 70 + Math.sin(k * 9) * 18) * F) / 7.4, rot: Math.sin(k * 9) * 6 }; } });
const sSal1: Shot = { a: 95.97, b: 98.55, fade: 0, tone: "sepia(.92) contrast(1.06) brightness(.97)", atmos: { poeira: 18, seed: 31 },
  focus: DS3,
  layers: [...salao(), figura(SAL_DEL, 96.0, 0.7), pomba(96.4),
    hud(<Clarao />, camSAL1, 5.0, (t) => 1 - lin(t, 95.97, 96.45))],
  cam: camSAL1 };
const sSal2: Shot = { a: 98.55, b: 107.0, fade: 0.6, atmos: { poeira: 18, seed: 31 },
  focus: rack([99.2, DS3], [100.4, CD], [103.85, CD], [104.4, 40]),
  hits: [101.83],
  layers: [...salao(),
    P3(SB, { life: 0.6 }), P3(SP, { life: 0.6 }), P3(SA, { life: 0.6 }),
    P3(CONDE_S, { swap: [[101.07, "conde-segredo.png"], [102.79, "conde-documento.png"]] }),
    { ...T("SECRETO DE ESTADO", FCS[0] + 205, FCS[1] + 120, CD - 0.05, 30, 102.45, STAMP, 0, 103.4), mv: slam(102.45, 0.8, 0.12) },
    STAMPL("CHATARRA", TOR[0] * 36 / 40, (TOR[1] + 40) * 36 / 40, 36, 1300, 106.66, -10)],
  cam: camSAL1 };

// =====================================================================================================================
// 3 · os seis de boca aberta (107,0 → 114,33): rosto a rosto, impacto em «abierta» no Poisson, a xícara cai, «¿La torre?»,
// «¿La de verdad?»; «Uno de ellos, André Poisson» (vinheta + placa); «soñaba» — a bolha do sonho, a câmera mergulha nela.
// =====================================================================================================================
const SBb = { ...SB, src: "c2-sucateiros-b-boca" }, SAb = { ...SA, src: "c2-sucateiros-a-boca" };
const FB = [at(SBb, 0.27, 0.178), at(SBb, 0.7, 0.152)], FA = [at(SAb, 0.17, 0.245), at(SAb, 0.488, 0.225), at(SAb, 0.797, 0.237)];
const FPB = fc(SP, "c2-poisson-boca"), FPA = fc(SP, "c2-poisson-ansioso");
const SON_MAG = fig("c2-magnatas", 470, 772, DS3, 520), SON_CART = fig("c2-poisson-cartola", 1030, 772, DS3, 520);
const BOLHA_D = 12.0, BOLHA: V2 = [FPA[0] + 250, FPA[1] - 300], BOLHA_HP = 210, T_BOLHA = 114.33;
const camSAL2a: Key[] = dentro([
  aim(106.8, FB[0], DS3, 2.8, 840, 430, 0), aim(107.0, FB[0], DS3, 3.0, 860, 430, 0, "l"), aim(107.6, FB[1], DS3, 3.2, 960, 430, 0, "io"), aim(108.35, FPB, DS3, 3.4, 960, 440, 0, "io"),
  aim(108.71, FPB, DS3, 4.5, 960, 430, 0, "o"), aim(109.35, FPB, DS3, 4.6, 960, 430, 0, "l"),
  aim(109.85, FA[1], DS3, 3.9, 940, 430, 0, "io"), aim(110.45, FA[1], DS3, 4.0, 955, 430, 0, "l"),
  aim(110.95, FA[2], DS3, 3.9, 960, 430, 0, "io"), aim(111.6, FA[2], DS3, 4.0, 970, 430, 0, "l"),
  aim(112.4, FPA, DS3, 3.3, 820, 520, 0, "io"), aim(113.3, FPA, DS3, 3.5, 800, 560, 0, "l"),
  aim(113.72, BOLHA, BOLHA_D, 3.6, 960, 470, 0, "io"),
], FAT_SAL);
const camSAL2 = comMergulho(camSAL2a, 113.78, T_BOLHA - 0.08, BOLHA, BOLHA_D, BOLHA_HP, T_BOLHA);
const xicara = (t0: number): Layer => { const [x, y] = at(SP, 0.5, 0.55, "c2-poisson-boca"); return O("c2-xicara", x - 40, y, 11.6, 60, { from: t0, to: t0 + 1.0, mv: (t) => {
  const k = t - t0; return { dy: (k * k * 2600 * F) / 11.6, dx: (k * 140 * F) / 11.6, rot: k * 420 }; } }); };
const sBoca: Shot = { a: 107.0, b: T_BOLHA, fade: 0.3, atmos: { poeira: 14, seed: 37 }, hits: [108.71],
  focus: rack([111.9, DS3], [113.8, BOLHA_D]),
  layers: [...salao(),
    P3(SB, { life: 0.6, swap: [[107.3, "c2-sucateiros-b-boca.png"], [111.9, "c2-sucateiros-b-calmo.png"]] }),
    P3(SP, { swap: [[107.3, "c2-poisson-boca.png"], [111.9, "c2-poisson-ansioso.png"]] }),
    P3(SA, { life: 0.6, swap: [[107.42, "c2-sucateiros-a-boca.png"], [111.9, "c2-sucateiros-a-calmo.png"]] }),
    P3(CONDE_S, { src: "conde-documento.png" }),
    xicara(108.8),
    T("?", FA[1][0] + 110, FA[1][1] - 95, DS3 - 0.1, 110, 109.82, YELLOW, 0, 110.9),
    T("?", FA[2][0] + 110, FA[2][1] - 95, DS3 - 0.1, 110, 111.04, YELLOW, 0, 111.9),
    H((w, h) => <Placa txt="ANDRÉ POISSON" from={112.7} w={w} h={h} />, FPA[0] + 300, FPA[1] + 40, DS3 - 0.1, 330, 66, { from: 112.7 }),
    ...[[60, -95, 20, 113.22], [120, -170, 30, 113.32], [175, -235, 42, 113.42]].map(([dx, dy, r, t0]) =>
      H(() => <Bolinha from={t0} />, FPA[0] + dx, FPA[1] + dy, BOLHA_D + 0.02, r, r, { from: t0 })),
    portalL((w, h) => <Bolha w={w} h={h} from={113.45} figs={[SON_MAG, SON_CART]} />, BOLHA[0], BOLHA[1], BOLHA_D, BOLHA_HP, { from: 113.45 }),
    hud(<Vinheta c="rgba(8,4,2,.72)" at="45% 48%" />, camSAL2, 5.5, (t) => lin(t, 111.9, 112.4) * (1 - lin(t, 113.4, 113.75)))],
  cam: camSAL2 };

// =====================================================================================================================
// 4 · o sonho (114,33 → 118,45): o salão dourado, os magnatas brindam, o Poisson de cartola; «oportunidad» — estrelas nos
// olhos; «Pero» — a bolha estoura (clarão) e caímos na casa dos Poisson.
// =====================================================================================================================
const T_POP = 118.42;
const FCART = fc(SON_CART);
const camSonho: Key[] = dentro([
  K(T_BOLHA, [0, 0], 0, 0), aim(115.5, at(SON_MAG, 0.5, 0.3), DS3, 2.6, 960, 470, 0, "io"), aim(116.35, at(SON_MAG, 0.55, 0.3), DS3, 2.8, 940, 470, 0, "l"),
  aim(117.0, FCART, DS3, 3.4, 960, 430, 0, "io"), aim(117.6, FCART, DS3, 4.5, 960, 420, 0, "o"), aim(T_POP + 0.1, FCART, DS3, 4.9, 960, 420, 0, "l"),
], FAT_SAL);
const sSonho: Shot = { a: T_BOLHA, b: T_POP, fade: 0, tone: TOM_SONHO, atmos: { poeira: 22, seed: 41 },
  focus: DS3,
  layers: [...nitido(BGP(SAL, DS_SAL)), FONT, figura(SON_MAG, T_BOLHA, 0.3), figura(SON_CART, T_BOLHA, 1.3),
    ...[0, 1, 2, 3, 4, 5].map((i) => H(() => <Estrela from={114.6 + i * 0.22} />, -520 + i * 230, -330 + (i % 2) * 90, DS3 - 0.2, 34, 34)),
    ...[-1, 1].map((s) => H(() => <Estrela from={117.54} />, FCART[0] + s * 17, FCART[1] - 6, DS3 - 0.05, 22, 22, { from: 117.54 })),
    hud(<Vinheta c="rgba(255,226,160,.55)" r={45} />, camSonho, 5.7, (t) => lin(t, T_BOLHA, T_BOLHA + 0.4)),
    hud(<Estouro t0={T_POP - 0.12} />, camSonho, 5.6, (t) => lin(t, T_POP - 0.2, T_POP))],
  cam: camSonho };

// =====================================================================================================================
// 5 · a casa dos Poisson (118,42 → 125,7): a esposa de braços cruzados; «¿Un funcionario con tanta prisa? ¿Reuniones en un
// hotel?» (aponta o papel), o Poisson encolhido; «Ese hombre me da mala espina» (olho apertado); a câmera vai à foto na
// parede, que é o bar com o Conde, e mergulha nela.
// =====================================================================================================================
const CASA_D = 9.0, BAR_D = 9.47; // pés no chão da casa e do bar = fatia p3 de cada um
const CASA = "prof/cen-casa-poisson", DS_CASA = [40, 31.21, 27.17, 9.0, 6.0];
const FAT_CASA: Fat[] = [{ d: 31.21, esq: [0, 515], topo: true }, { d: 27.17, esq: [87, 559], dir: [0, 528], topo: true },
  { d: 9.0, esq: [316, 944], dir: [232, 962] }, { d: 6, esq: [518, 1023], dir: [898, 1023], baixo: true }];
const BAR = "prof/cen-bar-hotel", DS_BAR = [40, 33.97, 21.62, 9.47, 6.0];
const FAT_BAR: Fat[] = [{ d: 33.97, esq: [0, 296], topo: true }, { d: 21.62, esq: [0, 342], dir: [0, 838], topo: true },
  { d: 9.47, esq: [253, 878], dir: [449, 911] }, { d: 6, esq: [460, 1023], dir: [479, 1023], baixo: true }];
const CASA_POI: Fig = fig("c2-poisson-encolhido", 560, 885, CASA_D, 450);
const MAD: Fig = fig("c2-madame-bracos", 1000, 895, CASA_D, 560);
const FMB = fc(MAD, "c2-madame-bracos"), FMA = fc({ ...MAD, flip: true }, "c2-madame-aponta"), FMD = fc(MAD, "c2-madame-desconfia"), FPE = fc(CASA_POI);
const PAPEL = at({ ...MAD, flip: true }, 0.807, 0.338, "c2-madame-aponta");
const T_BAR = 125.7, FOTO_D = 27.0, FOTO: V2 = Wp(1307, 123, FOTO_D), FOTO_HP = 146 * PX; // na frente das fatias da parede
const BAR_CONDE: Fig = fig("conde-pensa", 560, 805, BAR_D, 540);
const camCasa0: Key[] = dentro([
  aim(T_POP, FMB, CASA_D, 1.4, 960, 450, 0), aim(118.95, FMB, CASA_D, 2.7, 960, 420, 0, "o"), aim(119.3, FMB, CASA_D, 2.8, 960, 420, 0, "l"),
  aim(119.9, FMB, CASA_D, 4.1, 960, 410, 0, "io"), aim(120.3, FMB, CASA_D, 4.2, 960, 410, 0, "l"),
  aim(120.9, Wp(800, 600, CASA_D), CASA_D, 1.5, 960, 470, 0, "io"), aim(121.75, Wp(820, 590, CASA_D), CASA_D, 1.7, 960, 470, 0, "l"),
  aim(122.6, FPE, CASA_D, 3.6, 960, 430, 0, "io"), aim(122.95, FPE, CASA_D, 3.7, 960, 430, 0, "l"),
  aim(123.35, PAPEL, CASA_D, 3.4, 900, 470, 0, "io"), aim(123.8, PAPEL, CASA_D, 3.5, 900, 470, 0, "l"),
  aim(124.35, FMD, CASA_D, 4.5, 960, 420, 0, "io"), aim(124.85, FMD, CASA_D, 4.6, 960, 420, 0, "l"),
], FAT_CASA);
const camCasa = comMergulho(camCasa0, 125.0, T_BAR - 0.08, FOTO, FOTO_D, FOTO_HP, T_BAR);
const sCasa: Shot = { a: T_POP, b: T_BAR, fade: 0, atmos: { poeira: 16, seed: 43, raios: { x: 0.1, ang: -22, forca: 0.35 } },
  focus: rack([T_POP, CASA_D], [124.9, CASA_D], [125.25, FOTO_D]),
  layers: [FONT, ...BGP(CASA, DS_CASA),
    P3(CASA_POI),
    P3(MAD, { to: 120.36 }),
    P3({ ...MAD, src: "c2-madame-aponta", flip: true }, { from: 120.36, to: 123.87, mv: slam(120.36, 0.06, 0.15) }),
    P3({ ...MAD, src: "c2-madame-desconfia" }, { from: 123.87, mv: slam(123.87, 0.06, 0.15) }),
    T("?", PAPEL[0] - 60, PAPEL[1] - 110, CASA_D - 0.3, 100, 121.77, YELLOW, 0, 123.0),
    T("?", PAPEL[0] - 60, PAPEL[1] - 110, CASA_D - 0.3, 100, 123.24, YELLOW, 0, 123.87),
    portalL((w, h) => <Retrato bg="cen-bar-hotel" figs={[BAR_CONDE]} w={w} h={h} moldura="foto" sepia={[125.1, 125.6]} />, FOTO[0], FOTO[1], FOTO_D, FOTO_HP),
    hud(<Estouro t0={T_POP - 0.12} />, camCasa, 3.2, (t) => 1 - lin(t, T_POP, T_POP + 0.3))],
  cam: camCasa };

// =====================================================================================================================
// 6 · o bar (125,7 → 141,18). O Conde pensa; «hizo algo que nadie esperaba» — a câmera PARA (silêncio de imagem); «Citó otra
// vez a Poisson» — tudo volta a andar, o Poisson entra; «bajó la voz y le confesó»; por cima do ombro, «ganamos muy poco»;
// o bolso vazio e a traça; «SOBORNO» (impacto); «pagó» — o maço passa de mão; a câmera sobe e mergulha no quadro dourado
// da parede, que é o quadro-negro do capítulo 4.
// =====================================================================================================================
const T_PARA = 126.82, T_VOLTA = 128.42;
const FBC = fc(BAR_CONDE), BAR_POI: Fig = fig("c2-poisson-ansioso", 905, 812, BAR_D, 480);
const FBP = fc(BAR_POI);
// na pausa a respiração não some: cai a 40% em ≈ 0,3 s e volta (sem salto), para a imagem não ler como travada
const pausa = (t: number) => lin(t, T_PARA - 0.05, T_PARA + 0.2) * (1 - lin(t, T_VOLTA - 0.1, T_VOLTA + 0.15));
const vidaPausa = (k: number) => (t: number) => {
  const a = lin(t, T_BAR, T_BAR + 0.7) * (1 - 0.6 * pausa(t));
  return { rot: a * 1.1 * Math.sin(t * 2.6 + k), s: 1 + a * 0.01 * Math.sin(t * 5.2 + k) };
};
const camBar1: Key[] = dentro([
  K(T_BAR, [0, 0], 0, 0), aim(126.55, FBC, BAR_D, 3.2, 980, 430, 0, "o"), aim(T_PARA, FBC, BAR_D, 3.45, 975, 425, 0, "l"),
  // a pausa não congela (o detector de quadro parado e quem assiste liam como travamento): empurrão lento até o rosto
  aim(T_VOLTA, FBC, BAR_D, 3.95, 975, 425, 0, "l"),
  aim(129.35, Wp(732, 540, BAR_D), BAR_D, 1.9, 960, 520, 0, "o"), aim(129.8, Wp(737, 540, BAR_D), BAR_D, 2.0, 960, 520, 0, "l"),
  aim(130.75, Wp(725, 480, BAR_D), BAR_D, 3.0, 960, 470, 0, "io"), aim(131.7, Wp(720, 470, BAR_D), BAR_D, 3.2, 960, 470, 0, "l"),
], FAT_BAR);
const sBar1: Shot = { a: T_BAR, b: 131.55, fade: 0, focus: BAR_D,
  layers: [FONT, ...nitido(BGP(BAR, DS_BAR)),
    Pg(BAR_CONDE.src, BAR_CONDE.x, BAR_CONDE.yF, BAR_D, BAR_CONDE.hw, { life: 0, mv: vidaPausa(0.4), swap: [[129.79, "conde-sussurro.png"], [130.78, "conde-confessa.png"]] }),
    { ...P3(BAR_POI, { life: 0.8 }), from: T_VOLTA, mv: anda(BAR_D, 900, T_VOLTA, 129.4, 8) },
    hud(<Vinheta c="rgba(4,2,1,.93)" at="50% 40%" r={14} />, camBar1, 4.5, pausa), // holofote entra e sai em ≈ 0,25 s
    hud(<Vinheta c="rgba(6,3,2,.8)" />, camBar1, 4.6, (t) => 0.2 + 0.5 * lin(t, 129.8, 130.5))],
  cam: camBar1 };

// por cima do ombro do Poisson (primeiro plano, desfocado)
const CONF = { ...BAR_CONDE, src: "conde-confessa" }, FCF = fc(CONF), BOLSO = at(CONF, 0.86, 0.47);
const camBar2: Key[] = dentro([
  aim(131.3, FCF, BAR_D, 2.1, 750, 440, 0), aim(131.55, FCF, BAR_D, 2.3, 760, 440, 0, "l"), aim(132.4, FCF, BAR_D, 2.7, 780, 430, 0, "o"), aim(133.2, FCF, BAR_D, 2.85, 790, 430, 0, "l"),
  aim(133.9, FCF, BAR_D, 3.6, 860, 420, 0, "io"), aim(135.0, FCF, BAR_D, 3.75, 870, 420, 0, "l"),
  aim(135.8, BOLSO, BAR_D, 4.4, 960, 580, 0, "io"), aim(136.55, BOLSO, BAR_D, 4.55, 960, 560, 0, "l"),
  aim(137.4, [BOLSO[0] - 20, BOLSO[1] - 90], BAR_D, 4.3, 960, 500, 0, "io"),
], FAT_BAR);
const sBar2: Shot = { a: 131.55, b: 137.15, fade: 0.3, focus: BAR_D,
  layers: [FONT, ...BGP(BAR, DS_BAR), P3(CONF),
    Pg("c2-poisson-ansioso", 30, 480, 5.6, 460, { flip: true, life: 0.6 }),
    H(() => <Poeira from={136.2} />, BOLSO[0] + 6, BOLSO[1] - 40, BAR_D - 0.1, 140, 140),
    H(() => <Traca from={136.5} />, BOLSO[0], BOLSO[1], BAR_D - 0.15, 66, 44, { from: 136.5, mv: (t) => { const k = t - 136.5; return { dx: (Math.sin(k * 4) * 40 * F) / (BAR_D - 0.15), dy: (-k * 150 * F) / (BAR_D - 0.15) }; } }),
    hud(<Vinheta c="rgba(6,3,2,.8)" />, camBar2, 5.2, () => 0.6)],
  cam: camBar2 };

// «SOBORNO» e «pagó»: os dois de novo lado a lado; o maço voa da mão do Poisson para a do Conde; mergulho no quadro dourado
const QUADRO_D = 33.5, QUADRO: V2 = Wp(420, 145, QUADRO_D), QUADRO_HP = 230 * PX, T_FIM = 141.18; // cobre o quadro antigo da parede
const PAGA: Fig = { ...BAR_POI, src: "c2-poisson-paga", flip: true }, APR: Fig = { ...BAR_CONDE, src: "conde-apresenta", flip: true };
const MACO0 = at(PAGA, 0.807, 0.314), PALMA = at(APR, 0.09, 0.34);
const camBar3a: Key[] = dentro([
  aim(136.9, Wp(732, 530, BAR_D), BAR_D, 1.8, 960, 520, 0), aim(137.15, Wp(732, 530, BAR_D), BAR_D, 1.95, 960, 520, 0, "l"), aim(138.1, Wp(732, 510, BAR_D), BAR_D, 2.25, 960, 510, 0, "l"),
  aim(138.22, Wp(732, 470, BAR_D), BAR_D, 3.0, 960, 500, 0, "o"), aim(138.95, Wp(732, 470, BAR_D), BAR_D, 3.1, 960, 500, 0, "l"),
  aim(139.6, [(MACO0[0] + PALMA[0]) / 2, (MACO0[1] + PALMA[1]) / 2], BAR_D, 2.9, 960, 560, 0, "io"), aim(140.4, [PALMA[0] + 40, PALMA[1]], BAR_D, 3.2, 960, 560, 0, "l"),
], FAT_BAR);
const camBar3 = comMergulho(camBar3a, 140.4, T_FIM - 0.09, QUADRO, QUADRO_D, QUADRO_HP, T_FIM);
const sBar3: Shot = { a: 137.15, b: T_FIM, fade: 0.3, focus: rack([140.4, BAR_D], [140.8, QUADRO_D]), hits: [138.22],
  layers: [FONT, ...BGP(BAR, DS_BAR),
    portalL((w, h) => <Retrato bg="c2-cen-lousa" figs={[]} w={w} h={h} moldura="ouro" />, QUADRO[0], QUADRO[1], QUADRO_D, QUADRO_HP),
    P3(CONF, { to: 139.6 }), P3(APR, { from: 139.6, mv: slam(139.6, 0.05, 0.15) }),
    P3(BAR_POI, { to: 139.2 }), P3(PAGA, { from: 139.2, mv: slam(139.2, 0.05, 0.15) }),
    O("francos", MACO0[0], MACO0[1], BAR_D - 0.05, 52, { from: 139.2, mv: (t) => {
      const p = outC((t - 139.95) / 0.45), dx = (PALMA[0] - MACO0[0]) * p, dy = (PALMA[1] - 24 - MACO0[1]) * p - Math.sin(p * Math.PI) * 110;
      return { dx: (dx * F) / (BAR_D - 0.05), dy: (dy * F) / (BAR_D - 0.05), rot: (1 - p) * 25 }; } }),
    { ...T("SOBORNO", (FBC[0] + FBP[0]) / 2, FBC[1] - 150, BAR_D - 0.2, 120, 138.22, YELLOW, 0, 139.3), mv: slam(138.22, 0.6) },
    hud(<Vinheta c="rgba(6,3,2,.8)" />, camBar3, 3.6, (t) => 0.45 * (1 - lin(t, 139.9, 140.4)))],
  cam: camBar3 };

export const SHOTS: Shot[] = [sFac1, sFac2, sSal1, sSal2, sBoca, sSonho, sCasa, sBar1, sBar2, sBar3];
