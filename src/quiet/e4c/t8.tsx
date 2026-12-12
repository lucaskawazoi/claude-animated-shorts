// Trecho t8 do ep. 4 «What If You Were Born With Infinite IQ?» (filme inteiro, voz v2): «No surprises», a festa surpresa
// e o Nick (13 → 15 anos), 341,945 → 400,088 s (falas d01–d08). Plano: videos/quiet-armor-camadas/ep4/PLANO.md § 5 «t8».
//   SA  341,945 → 350,45  a sala de festa ESCURA (filtro por fatia, para o ciano do olhar não escurecer junto): a câmera
//                         anda; os contornos ciano tracejados das cabeças escondidas acendem um a um; «SURPRISE = ?» vira
//                         «= 0» e todos acendem de uma vez em «everything»; empurra para o vão escuro do corredor
//   SB  350,45 → 356,95   dissolve (vão → vão) para a cozinha de dia: a mãe de casaco e brincos na porta da lavanderia, a
//                         chave do carro na mão, o recibo já no bolso; «você» na frente dela. DENTIST → DENTIST ✗ →
//                         anel nos brincos; pousa no rosto dela; passa pelo vidro da janela (portal) para a cerca
//   SC  356,95 → 359,45   a cerca do vizinho: «11 BIKES», três anéis com nomes, um por vez
//   SD  359,45 → 362,60   o bolso do casaco de perto, o recibo saindo, a cozinha desfocada; ⚡ «12» → «12 CUPCAKES»
//   SE  362,60 → 364,82   a sala escura de novo: «você» entra seco, a mão no interruptor; os contornos acesos
//   SF  364,82 → 382,30   ⚡ «flip»: a luz acende de uma vez, os onze congelados no meio do pulo; os nomes estouram um a um
//                         (⚡ «name»); a câmera vai até o Nick ainda agachado atrás do sofá («NICK · 30 DAYS», travada); ele
//                         se levanta («Dude…»); «você» dá de ombros, ⚡ «switch» no interruptor («OFF ✗»); os amigos
//   SJ  382,30 → 385,90   👁 o rosto, «-2 S» no canto do olho; troca para o riso sozinho, os amigos sérios ao fundo
//   SK  385,90 → 390,15   a TV (na borda esquerda da foto): a linha do tempo ciano sai da tela, anel no minuto 10, «ENDING»;
//                         «você» em primeiro plano, desfocado; um borrão escuro cruza a lente (passagem)
//   SL  390,15 → 400,088  o refeitório (15 anos): o Nick no celular, «você» ao lado; a ligação ciano se parte («0 NEW»);
//                         os balões; a câmera fecha na tela do celular («READ») e mergulha nela → a cozinha de dia (t9)
// Impactos: 361,50 · 364,82 · 368,18 · 379,68 (nunca dois a menos de 2 s). Contador: DAY 4,748 (continua o de t7, pisca em
// «13th birthday»), 4,748 → 5,479 na passagem para o refeitório, 5,479 → 5,844 no mergulho final.
// O que mudou do plano (só o que a foto não deixa): a TV de e4-cen-sala-festa está cortada na borda esquerda da foto (só
// ≈ 78 px dela aparecem), então a linha do tempo de d06 sai da tela à mostra e corre pela cortina; não há poltrona na foto
// (os contornos ficam atrás do sofá, da cortina, do móvel da TV, do portão e da escada); o Nick se esconde atrás do
// encosto do sofá, que está colado na parede (cabeça e mão acima do encosto).
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../../ponzi/motor";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { AMARELO, BG, BGP, CIANO, F, K, TOM, mergulho, outC } from "../kit";
import { H, PX, Wp, asp, boneco, face, lin, pt, seca, useNow } from "../camadas";
import type { Luz, V2 } from "../camadas";
import { anel, balao, conta, olho, rotulo, rotuloCss } from "../pecas";
import type { CartaoReal } from "../pecas";
import type { Dia } from "../e4/dia";

export const INICIO = 341.945, FIM = 400.088;

// ---------- ajudantes (de t3.tsx) ----------
const alt = (px: number, d: number) => (px * PX * d) / F; // tamanho em mundo de algo com px na foto, na fatia d
const kam = (t: number, P: V2, d: number, m: number, o: V2 = [0, 0], r = 0, e?: Key[5]): Key => {
  const z = d * (1 - 1 / m);
  return K(t, [P[0] - (o[0] * (d - z)) / F, P[1] - (o[1] * (d - z)) / F], z, r, e);
};
const kf = (t: number, px: number, py: number, d: number, m: number, e?: Key[5], r = 0): Key => kam(t, Wp(px, py, d), d, m, [0, 0], r, e);
type Pl = { src: string; iw: number; ih: number; d: number; Hs: number; c: V2 };
const pl = (src: string, iw: number, ih: number, d: number, Hs: number, ipt: V2, s: V2): Pl => {
  const k = Hs / ih;
  return { src, iw, ih, d, Hs, c: [s[0] - (ipt[0] - iw / 2) * k, s[1] - (ipt[1] - ih / 2) * k] };
};
const plL = (p: Pl, extra: Partial<Layer> = {}): Layer => ({ src: p.src + ".png", x: p.c[0], y: p.c[1], h: p.Hs, d: p.d, ...extra });
const isc = (p: Pl, ix: number, iy: number): V2 => { const k = p.Hs / p.ih; return [p.c[0] + (ix - p.iw / 2) * k, p.c[1] + (iy - p.ih / 2) * k]; };
// foco que passa de uma profundidade à outra em `dur` s a partir de cada tempo (de t1.tsx)
const foco = (pts: [number, number][], dur = 0.3) => (t: number) => {
  let f = pts[0][1];
  for (const [a, d] of pts.slice(1)) if (t > a) f = f + (d - f) * outC((t - a) / dur);
  return f;
};
const mundo = (s: V2, d: number): V2 => [(s[0] * d) / F, (s[1] * d) / F]; // ponto da tela (z = 0) → mundo na profundidade d
const ip = (p: Pl, ix: number, iy: number, d = p.d): V2 => mundo(isc(p, ix, iy), d);

// ---------- cenários deste trecho ----------
const FESTA = "e4-cen-sala-festa", COZ = "e4-cen-cozinha", CERCA = "e4-cen-cerca", REF = "e4-cen-refeitorio";
// fatias p0 … p4 (frente em 10, as outras pouco atrás: MONTAGEM § distância das fatias). Conferidas nas folhas das fatias:
// festa p1 = cortina, parede, encosto do sofá, portão, faixa do chão py 465–615 · p2 = TV e móvel, o sofá (assento e
// almofadas), chão py 555–720 · cozinha p1 = janela, porta da lavanderia, geladeira · refeitório p3 = a mesa da frente
export const DS_T8: Record<string, number[]> = {
  [FESTA]: [18, 14.5, 12.2, 10.9, 10], [COZ]: [18, 14.5, 12.2, 10.9, 10], [REF]: [18, 14.5, 12.2, 10.9, 10],
};
const fat8 = (nome: string, i: number) => DS_T8[nome][i];
// filtro «escuro» da sala de festa (PLANO § 3), aplicado em cada fatia (como imagem HTML) e não no plano: no Shot.tone ele
// apagaria e giraria a cor do olhar do QI junto
export const ESCURO = "brightness(0.2) saturate(0.6) hue-rotate(195deg)";
const cen8 = (nome: string, o: { sharp?: boolean; filtro?: string } = {}): Layer[] => {
  const ds = DS_T8[nome];
  if (!o.filtro) return BGP("prof/" + nome, ds).map((l) => (o.sharp ? { ...l, sharp: true } : l));
  return ds.map((d, i) => ({
    html: <Img src={staticFile(`quiet/prof/${nome}-p${i}.png`)} maxRetries={10} style={{ width: 2100, height: 1400, display: "block", filter: o.filtro }} />,
    w: 2100, h: 1400, x: 0, y: 0, d, sharp: o.sharp, ...(i === 0 ? { cover: 1536 / 1024 } : {}),
  }));
};
// recorte com filtro próprio (no escuro), de pé com os pés em (xw, yF)
const Recorte: React.FC<{ src: string; w: number; h: number; filtro?: string }> = ({ src, w, h, filtro }) => (
  <Img src={staticFile(`quiet/${src}.png`)} maxRetries={10} style={{ width: w, height: h, display: "block", filter: filtro }} />
);
const figF = (src: string, xw: number, yF: number, d: number, hw: number, filtro: string, extra: Partial<Layer> = {}): Layer =>
  H((w, h) => <Recorte src={src} w={w} h={h} filtro={filtro} />, xw, yF - hw / 2, d, hw * asp(src), hw, { sharp: false, ...extra });

// ---------- peças do trecho ----------
const brilho = (px: number) => `drop-shadow(0 0 ${px.toFixed(1)}px rgba(63,230,255,.95)) drop-shadow(0 0 ${(px * 3).toFixed(1)}px rgba(63,230,255,.4))`;
type Bx = { x0: number; y0: number; ww: number; hh: number };
const bx = (pts: V2[], m: number): Bx => {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = Math.min(...xs) - m, y0 = Math.min(...ys) - m;
  return { x0, y0, ww: Math.max(...xs) + m - x0, hh: Math.max(...ys) + m - y0 };
};
// svg em coordenadas de mundo, preso ao mundo na profundidade d (de t2.tsx)
const svgMundo = (b: Bx, d: number, esp: number, el: React.ReactNode, from?: number, to?: number): Layer =>
  H((w, h) => (
    <svg viewBox={`${b.x0} ${b.y0} ${b.ww} ${b.hh}`} width={w} height={h}
      style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: brilho(Math.max(1.5, ((esp * w) / b.ww) * 1.3)) }}>{el}</svg>
  ), b.x0 + b.ww / 2, b.y0 + b.hh / 2, d, b.ww, b.hh, { from, to });

// contorno tracejado de uma cabeça escondida: acende em `from`; em `todos` todos pulsam juntos
const Contorno: React.FC<{ s: number; from: number; todos: number }> = ({ s, from, todos }) => {
  const NOW = useNow(), q = lin(NOW, from, from + 0.15);
  if (q <= 0) return null;
  const p = NOW >= todos ? Math.exp(-(NOW - todos) / 0.2) : 0, esp = s * 0.045;
  return (
    <svg width={s} height={s} viewBox="-50 -50 100 100" style={{ overflow: "visible", opacity: q, transform: `scale(${1 + 0.22 * p})`,
      filter: `drop-shadow(0 0 ${(esp * (1.1 + 1.6 * p)).toFixed(1)}px rgba(63,230,255,.95)) drop-shadow(0 0 ${(esp * 3).toFixed(1)}px rgba(63,230,255,.45))` }}>
      <ellipse rx={38} ry={42} fill="none" stroke={CIANO} strokeWidth={5} strokeDasharray="10 7" strokeLinecap="round" />
    </svg>
  );
};
// rótulo que troca de texto nos instantes dados e pulsa (de t3.tsx, lbl)
const LblT: React.FC<{ txts: [number, string][]; px: number; from: number; pulsos: number[] }> = ({ txts, px, from, pulsos }) => {
  const NOW = useNow(), q = lin(NOW, from, from + 0.08);
  let s = 0.86 + 0.14 * outC(q), txt = txts[0][1];
  for (const [a, tx] of txts) if (NOW >= a) txt = tx;
  for (const p of pulsos) if (NOW >= p) s += 0.42 * Math.exp(-(NOW - p) / 0.13);
  return <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%, -50%) scale(${s})`, ...rotuloCss(px) }}>{txt}</div>;
};
const lbl = (txts: string | [number, string][], p: V2, d: number, tam: number, from: number, to?: number, pulsos: number[] = []): Layer => {
  const tt: [number, string][] = typeof txts === "string" ? [[-1e9, txts]] : txts, n = Math.max(...tt.map(([, s]) => s.length));
  return H((w, h) => <div style={{ position: "relative", width: w, height: h }}><LblT txts={tt} px={(tam * F) / d} from={from} pulsos={pulsos} /></div>,
    p[0], p[1], d, n * 0.5 * tam + tam, tam * 1.6, { from, to });
};
// rótulo com um ✗ desenhado (a Anton não tem o glifo), de t2.tsx
const RotX: React.FC<{ txt: string; tam: number; from: number }> = ({ txt, tam, from }) => {
  const q = lin(useNow(), from, from + 0.08);
  if (q <= 0) return null;
  return (
    <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%, -50%) scale(${0.86 + 0.14 * outC(q)})`,
      display: "flex", alignItems: "center", gap: tam * 0.22, ...rotuloCss(tam) }}>
      <span>{txt}</span>
      <svg width={tam * 0.72} height={tam * 0.72} viewBox="-10 -10 20 20" style={{ overflow: "visible" }}>
        <path d="M -7 -7 L 7 7 M 7 -7 L -7 7" stroke="#000" strokeWidth={7} strokeLinecap="round" />
        <path d="M -7 -7 L 7 7 M 7 -7 L -7 7" stroke={AMARELO} strokeWidth={3.8} strokeLinecap="round" />
      </svg>
    </div>
  );
};
const rotX = (txt: string, p: V2, d: number, tam: number, from: number, to?: number): Layer => {
  const ww = (txt.length * 0.46 + 1.4) * tam, hh = tam * 1.7;
  return H((w, h) => <div style={{ position: "relative", width: w, height: h }}><RotX txt={txt} tam={(tam * w) / ww} from={from} /></div>, p[0], p[1], d, ww, hh, { from, to });
};

// o recibo (o recorte e4-recibo, um só para o trecho) saindo da boca do bolso: girado `rot` graus em volta da boca U e
// cortado na linha que passa por U, perpendicular a ele (o resto está dentro do bolso). vis = fração que aparece.
const Recibo: React.FC<{ s: number; L: number; vis: number; rot: number }> = ({ s, L, vis, rot }) => {
  const w = (L * 344) / 1268;
  return (
    <div style={{ width: s, height: s, position: "relative" }}>
      <div style={{ position: "absolute", left: s / 2, top: s / 2, width: 0, height: 0, transform: `rotate(${rot}deg)`,
        filter: `drop-shadow(${(L * 0.015).toFixed(1)}px ${(L * 0.025).toFixed(1)}px ${(L * 0.025).toFixed(1)}px rgba(40,25,10,.4))` }}>
        <Img src={staticFile("quiet/e4-recibo.png")} maxRetries={10}
          style={{ position: "absolute", left: -w / 2, top: -vis * L, width: w, height: L, display: "block", clipPath: `inset(0 0 ${((1 - vis) * 100).toFixed(1)}% 0)` }} />
      </div>
    </div>
  );
};
const recibo = (U: V2, d: number, L: number, vis = 0.45, rot = -25, extra: Partial<Layer> = {}): Layer =>
  H((w) => <Recibo s={w} L={w / 2.2} vis={vis} rot={rot} />, U[0], U[1], d, 2.2 * L, 2.2 * L, extra);

// portal num retângulo do mundo (vidro da janela, tela do celular): a foto do cenário seguinte numa caixa h × 1,5h; até t0
// só se vê o recorte ins (cima, direita, baixo, esquerda, em fração da caixa; cantos r × h), que se abre até a caixa
// inteira em tc; a caixa enche o quadro no fim do mergulho, quando o plano seguinte (a mesma foto em [0, 0]) assume.
// Sem suave (a tela do celular) o recorte abre devagar no começo (u²): a tela só alarga quando a câmera já está colada.
// suave (a janela, que fica fora do centro da caixa e encostada na mãe): o recorte não cresce com borda dura; a foto
// vaza do vidro por uma elipse de borda esfumada que se abre a partir do centro do vidro (como luz entrando).
const Vidro: React.FC<{ bg: string; w: number; h: number; from: number; t0: number; tc: number; ins: [number, number, number, number]; r: number; base: number; suave: boolean }> =
  ({ bg, w, h, from, t0, tc, ins, r, base, suave }) => {
    const NOW = useNow(), u = lin(NOW, t0, tc), a = suave ? u : u * u, ent = lin(NOW, from, from + 0.25), fim = u >= 0.999;
    const [ct, cr, cb, cl] = ins.map((v) => (v * (suave ? 1 : 1 - a) * 100).toFixed(2));
    const clip = fim ? undefined : `inset(${ct}% ${cr}% ${cb}% ${cl}% round ${(r * (suave ? 1 : 1 - a) * h).toFixed(1)}px)`;
    const op = fim ? 1 : ent * (base + (1 - base) * (suave ? outC(u) : a));
    const foto = (st: React.CSSProperties) => (
      <Img src={staticFile(`quiet/${bg}.jpg`)} maxRetries={10}
        style={{ position: "absolute", left: 0, top: 0, width: w, height: h, display: "block", filter: fim ? undefined : `brightness(${(1 + 0.18 * (1 - a)).toFixed(3)})`, ...st }} />
    );
    // elipse no centro do vidro, no formato da caixa; raio k (fração da caixa) de 0,25 a 1,7 (a 55 % do raio ela já
    // cobre o canto mais longe da caixa), mais devagar no começo
    const cx = (ins[3] + (1 - ins[1])) / 2, cy = (ins[0] + (1 - ins[2])) / 2, k = 0.25 + 1.45 * Math.pow(u, 1.6);
    const mask = `radial-gradient(ellipse ${(k * w).toFixed(1)}px ${(k * h).toFixed(1)}px at ${(cx * w).toFixed(1)}px ${(cy * h).toFixed(1)}px, #000 55%, transparent 100%)`;
    return (
      <div style={{ width: w, height: h, position: "relative", opacity: op }}>
        {!fim && suave && u > 0 ? foto({ maskImage: mask, WebkitMaskImage: mask }) : null}
        {foto({ clipPath: clip, WebkitClipPath: clip })}
      </div>
    );
  };
const vidro = (bg: string, p: V2, d: number, hp: number, from: number, t0: number, tc: number, ins: [number, number, number, number], r: number, base = 0.9, suave = false): Layer =>
  ({ html: <Vidro bg={bg} w={hp * 1.5} h={hp} from={from} t0={t0} tc={tc} ins={ins} r={r} base={base} suave={suave} />, w: hp * 1.5, h: hp,
    x: (p[0] * F) / d, y: (p[1] * F) / d, d, sharp: true, from });

// borrão escuro que cruza a lente (passagem entre a sala e o refeitório): bem perto da câmera do plano, cobre o quadro
// inteiro em tc; entra pela direita (de > 0) ou sai pela esquerda. Posição recalculada pela câmera do plano a cada quadro.
const Borrao: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, borderRadius: "50%", background: "radial-gradient(ellipse at 50% 50%, rgba(14,11,9,.98) 0, rgba(14,11,9,.97) 52%, rgba(14,11,9,0) 70%)" }} />
);
const borrao = (cam: Key[], a: number, b: number, tc: number, entra: boolean): Layer => {
  const [, cx, cy, cz] = camAt(cam, tc), d = cz + 1.0, ww = 720, hh = 260; // na tela: 7200 × 2600 px a 1 da câmera
  const mv = (t: number) => {
    const [, x, y, z] = camAt(cam, t), u = entra ? 1 - lin(t, a, tc) : -lin(t, tc, b), S = 5200; // S = deslocamento na tela
    return { dx: ((x - cx + (u * S * (d - z)) / F) * F) / d, dy: ((y - cy) * F) / d };
  };
  return { html: <Borrao w={(ww * F) / d} h={(hh * F) / d} />, w: (ww * F) / d, h: (hh * F) / d, x: (cx * F) / d, y: (cy * F) / d, d, from: a, to: b, mv };
};

// ---------- tempos (src/quiet/e4c/palavras.json, voz v2) ----------
const T_EVERY = 349.14, T_SURPRISE = 345.78;
const C_SB = 350.45, T_DENTIST = 353.64, T_SAT = 354.7, T_EARR = 355.2;
const T_MG1 = 356.15, C_SC = 356.95;
const C_SD = 359.45, HIT_12 = 361.5;
const C_SE = 362.6, T_WALK = 363.0;
const HIT_FLIP = 364.82, T_SAY = 366.5, HIT_NAME = 368.18, T_MONTH = 371.32, T_DUDE = 373.84, T_ONCE = 377.62;
const T_CANT = 378.24, HIT_SW = 379.68, T_JOKES = 380.56;
const C_SJ = 382.3, T_TWO = 383.6, T_RI = 384.26;
const C_SK = 385.9, T_10 = 387.56;
const T_PASS = 390.15, T_STOP = 393.84, T_NOOFF = 395.22, T_TALK = 397.0, T_TEXT = 397.86, T_READ = 399.32;
const T_MG2 = 399.48, T_CHEIO2 = 400.03;

const TOMESC = TOM; // o tom de foto vale também no escuro (o filtro escuro está nas fatias)

// ===== SA · 341,945 → 350,45 · d01: a sala de festa no escuro =====
// cabeças escondidas: px, py da foto, fatia, raio (px da foto), acende (0 = só em «everything»)
const dFS = (i: number) => fat8(FESTA, i) - 0.1;
const ESCONDIDOS: [number, number, number, number, number][] = [
  [168, 300, 2, 30, 0],        // atrás do móvel da TV
  [298, 250, 1, 30, 342.45],   // na dobra da cortina
  [396, 330, 1, 28, 0],        // na beira da cortina
  [522, 300, 0, 25, 342.95],   // atrás do portão do corredor
  [600, 210, 0, 23, 0],        // no batente do corredor
  [800, 250, 0, 25, 343.45],   // atrás do pilar da escada
  [930, 170, 0, 24, 0],        // agachado na escada
  [912, 335, 0, 24, 343.95],   // debaixo da escada
  [1062, 262, 1, 28, 0],       // atrás do portão do sofá
  [1195, 178, 1, 28, 344.45],  // atrás do encosto do sofá
  [1330, 172, 1, 30, 344.95],  // atrás do encosto: o Nick
  [1462, 180, 1, 28, 0],       // atrás do encosto, à direita
];
const contornos = (todosDesde: number | null, ate: number): Layer[] => ESCONDIDOS.map(([px, py, i, r, ac]) => {
  const d = dFS(i), p = Wp(px, py, d), s = 2.5 * alt(r, d), from = todosDesde ?? (ac || T_EVERY);
  return H((w) => <Contorno s={w} from={from} todos={todosDesde === null ? T_EVERY : 1e9} />, p[0], p[1], d, s, s, { from, to: ate });
});
const dSur = fat8(FESTA, 1) - 0.15;
const surpresa = lbl([[-1e9, "SURPRISE = ?"], [T_EVERY, "SURPRISE = 0"]], Wp(768, 440, dSur), dSur, alt(46, dSur), T_SURPRISE, 350.6, [T_EVERY]);
const camA: Key[] = [K(INICIO, [0, 0], 0, 0), kf(343.7, 690, 420, 14.5, 1.1, "io"), kf(345.7, 830, 405, 14.5, 1.14, "io"),
  kf(347.9, 770, 400, 14.5, 1.12, "io"), kf(T_EVERY, 768, 388, 14.5, 1.18, "o"), kf(349.8, 768, 386, 14.5, 1.19, "l"),
  kf(350.75, 716, 262, 18, 2.2, "i")];
const sa1: Shot = { a: INICIO, b: 342.55, fade: 0, tone: TOMESC, focus: 14.5, cam: camA, layers: cen8(FESTA, { filtro: ESCURO, sharp: true }) };
const sa2: Shot = { a: 342.55, b: C_SB, fade: 0.4, tone: TOMESC, focus: 14.5, cam: camA,
  layers: [...cen8(FESTA, { filtro: ESCURO }), ...contornos(null, 350.8), surpresa] };

// ===== SB · 350,45 → 356,95 · d02: a cozinha, a mãe «vai ao dentista» =====
const LUZ_C: Luz = { ang: 32, comp: 0.24, forca: 0.3 }; // janela à esquerda: sombra para a direita
const MAE = "e4-mae-brincos", dMae = fat8(COZ, 1) - 0.05, [MX, MY] = Wp(462, 495, dMae), MAE_H = alt(315, dMae);
const dVc = dMae - 0.04, [VCX, VCY] = Wp(335, 522, dVc), VC_H = alt(290, dVc); // na frente da lava-louças, menor que a mãe
const ROSTO_M = face(MAE, MX, MAE_H, MY), BRINCO = pt(MAE, MX, 0.655, 0.178, MAE_H, MY);
const BOLSO = pt(MAE, MX, 0.67, 0.475, MAE_H, MY); // a boca do bolso (meio da fenda, de 0,62·0,44 a 0,72·0,51)
const dW = fat8(COZ, 1) - 0.1, P_W = Wp(230, 200, dW), HP_W = 300 * PX; // portal da janela: caixa px 5–455, py 50–350
const camB0: Key[] = [kf(C_SB - 0.2, 462, 290, dMae, 2.0), kf(351.75, 620, 370, dMae, 1.18, "io"), kf(353.3, 590, 345, dMae, 1.4, "io"),
  kf(354.6, 585, 340, dMae, 1.45, "l"), kf(T_EARR, 475, 262, dMae, 2.3, "io"), kf(T_MG1, 470, 258, dMae, 2.4, "l")];
const kB = camB0[camB0.length - 1];
const camB: Key[] = [...camB0, ...mergulho(T_MG1, C_SC, [kB[1], kB[2]], kB[3], P_W, dW, HP_W).slice(1)];
const sb: Shot = { a: C_SB, b: C_SC, fade: 0.35, tone: TOM, focus: dMae, cam: camB, atmos: { poeira: 6, raios: { x: 0.06, ang: -28, forca: 0.3 } },
  layers: [...cen8(COZ),
    ...boneco(MAE, MX, MY, dMae, MAE_H, { luz: LUZ_C }),
    recibo(BOLSO, dMae - 0.01, MAE_H * 0.19),
    ...boneco("e4-v12", VCX, VCY, dVc, VC_H, { flip: true, luz: LUZ_C }),
    lbl("DENTIST", [ROSTO_M[0], ROSTO_M[1] - alt(80, dMae)], dMae - 0.02, alt(28, dMae), T_DENTIST, T_SAT),
    rotX("DENTIST", [ROSTO_M[0], ROSTO_M[1] - alt(80, dMae)], dMae - 0.02, alt(28, dMae), T_SAT, T_EARR + 0.15),
    anel(BRINCO, dMae - 0.02, alt(14, dMae), T_EARR, "EARRINGS", T_MG1 + 0.2, { tam: alt(15, dMae), esp: alt(1.6, dMae) }),
    vidro(CERCA, P_W, dW, HP_W, 355.95, 356.3, C_SC - 0.1, [0.15, 0.589, 0.2, 0.033], 0.02, 0.9, true)] };

// ===== SC · 356,95 → 359,45 · d02: a cerca do vizinho, onze bicicletas =====
const BIKES: V2[] = [[752, 322], [1110, 306], [1272, 322]];
const sc: Shot = { a: C_SC, b: C_SD, fade: 0, tone: TOM, focus: 10, atmos: { poeira: 4 },
  layers: [BG(CERCA, 10),
    conta(Wp(1000, 240, 9.98), 9.98, 0, 11, C_SC + 0.05, 0.4, 358.4, { tam: alt(44, 10), depois: " BIKES" }), // sai antes do LEO'S
    anel(Wp(...BIKES[0], 9.97), 9.97, alt(30, 10), 357.55), rotulo("MAYA'S", Wp(752, 255, 9.97), 9.97, 357.8, 358.45, alt(30, 10)),
    anel(Wp(...BIKES[1], 9.97), 9.97, alt(30, 10), 358.2), rotulo("LEO'S", Wp(1110, 240, 9.97), 9.97, 358.45, 359.0, alt(30, 10)),
    anel(Wp(...BIKES[2], 9.97), 9.97, alt(30, 10), 358.75), rotulo("+9", Wp(1272, 255, 9.97), 9.97, 359.0, 359.7, alt(30, 10))],
  cam: [K(C_SC, [0, 0], 0, 0), kf(357.55, 1000, 340, 10, 1.6, "io"), kf(359.7, 1060, 330, 10, 1.74, "l")] };

// ===== SD · 359,45 → 362,60 · d02: o recibo no bolso do casaco, de perto =====
const DN = 3.5;
const MAE_C = pl(MAE, 451, 1404, DN, 3600, [280, 618], [-130, 110]); // a boca do bolso um pouco à esquerda e abaixo do meio
const BOLSO_C = ip(MAE_C, 302, 667, DN - 0.01), REC_L = ((3600 / 1404) * 270 * (DN - 0.01)) / F;
const sd: Shot = { a: C_SD, b: C_SE, fade: 0.27, tone: TOM, focus: DN, hits: [HIT_12], atmos: { poeira: 5 },
  layers: [...cen8(COZ), plL(MAE_C, { sharp: true }), recibo(BOLSO_C, DN - 0.01, REC_L, 0.45, -25, { sharp: true }),
    lbl("12 CUPCAKES", mundo([330, -250], DN - 0.02), DN - 0.02, 31, HIT_12, C_SE + 0.2)],
  cam: [K(C_SD - 0.15, mundo([-20, 20], DN), 0), K(C_SE + 0.15, mundo([-90, 70], DN), 0.35, 0, "l")] };

// ===== a sala de festa: quem está nela (SE escura, SF acesa) =====
const LUZ_F: Luz = { ang: 14, comp: 0.16, forca: 0.34 }; // luz do teto: sombra curta
const dV8 = fat8(FESTA, 2) - 0.05, V8_Y = Wp(0, 548, dV8)[1], V8_H = alt(470, dV8);
const V8_X = (px: number) => Wp(px, 548, dV8)[0];
// «você» no interruptor (px 1163, py 162): e4-v13-entra com a mão em (0,92 · 0,27) da imagem; as outras poses com o
// tronco no mesmo lugar (≈ px 997)
const X_ENTRA = V8_X(1034), X_V12 = V8_X(997), X_OMB = V8_X(997);
const dA = fat8(FESTA, 1) - 0.05, [AX, AY] = Wp(490, 528, dA), AH = alt(310, dA);
// as cabeças dos onze em e4-amigos (fração da imagem), da esquerda para a direita
const CABECAS: V2[] = [[0.046, 0.16], [0.146, 0.21], [0.251, 0.17], [0.339, 0.16], [0.436, 0.16], [0.534, 0.22], [0.618, 0.22],
  [0.716, 0.22], [0.791, 0.15], [0.876, 0.2], [0.947, 0.26]];
const NOMES = ["LEO", "MAYA", "SAM", "JADE", "OMAR", "ZOE", "ELI", "IVY", "NOAH", "TESS", "RAY"];
// o Nick atrás do encosto do sofá (que está colado na parede): entre p2 (assento e almofadas, na frente dele) e p1
// (parede e encosto, atrás). Agachado: a cabeça em (1330, 172) da foto, espelhado (olha para a sala); de pé, no mesmo lugar.
const dNick = 13.0;
const NA_H = alt(300, dNick), NA_FY = Wp(0, 172 + (1 - 0.182) * 300, dNick)[1], NA_X = Wp(1330 + (0.5 - 0.331) * 0.574 * 300, 0, dNick)[0];
const NL_H = alt(340, dNick), NL_X = Wp(1330 + (0.5 - 0.432) * 0.656 * 340, 0, dNick)[0];
const CAB_NA = face("e4-nick-agachado", NA_X, NA_H, NA_FY, true), CAB_NL = face("e4-nick-levanta", NL_X, NL_H, NA_FY);
const dSw = fat8(FESTA, 1) - 0.1, SWITCH = Wp(1163, 162, dSw);

// ===== SE · 362,60 → 364,82 · d03: a sala escura, «você» entra =====
// ele pega um pouco da luz do corredor; sem hue-rotate (com ele o moletom laranja virava azul e parecia outro garoto)
const ESCURO_V = "brightness(0.42) saturate(0.85)";
const se: Shot = { a: C_SE, b: HIT_FLIP, fade: 0.3, tone: TOMESC, focus: dV8,
  layers: [...cen8(FESTA, { filtro: ESCURO }), ...contornos(C_SE + 0.1, HIT_FLIP + 0.05),
    figF("e4-v13-entra", X_ENTRA, V8_Y, dV8, V8_H, ESCURO_V, { from: T_WALK, mv: seca(T_WALK, dV8, -alt(130, dV8)) })],
  cam: [kf(C_SE - 0.15, 900, 362, 14.5, 1.15), kf(HIT_FLIP, 945, 345, 14.5, 1.28, "l")] };

// ===== SF · 364,82 → 382,30 · d03–d05: a luz acende =====
// o LEO fica fora do quadro neste plano (o rótulo saía cortado) e o da MAYA, colado na borda, vai um pouco para dentro
const nomes = CABECAS.flatMap(([fx, fy], i) => {
  if (i === 0) return [];
  const p = pt("e4-amigos", AX, fx, fy - 0.235, AH, AY);
  return [rotulo(NOMES[i], i === 1 ? [p[0] + alt(45, dA), p[1]] : p, dA - 0.03, 366.6 + i * 0.158, 368.75, alt(23, dA))];
});
const camF: Key[] = [
  kf(HIT_FLIP, 950, 348, 14.5, 1.32), kf(365.9, 940, 352, 14.5, 1.3, "l"),
  kf(366.55, 702, 395, 10, 1.0, "io"), kf(HIT_NAME, 706, 395, 10, 1.0, "l"),          // os onze, os nomes
  kf(369.6, 1175, 215, dNick, 2.0, "io"), kf(371.2, 1178, 212, dNick, 2.05, "l"),       // o Nick ainda agachado
  kf(371.45, 1178, 212, dNick, 2.12, "o"), kf(T_DUDE, 1178, 212, dNick, 2.12, "l"),     // travada (piada)
  kf(374.3, 1125, 200, dNick, 1.75, "o"), kf(377.7, 1128, 200, dNick, 1.78, "l"),       // ele de pé, o balão
  kf(378.5, 1065, 225, dV8, 1.85, "io"), kf(380.4, 1070, 222, dV8, 1.9, "l"),           // «você» dá de ombros, o interruptor
  kf(381.3, 620, 330, 14.5, 1.35, "io"), kf(C_SJ + 0.2, 640, 330, 14.5, 1.38, "l"),      // os amigos em volta
];
// o rótulo do Nick na frente dos balões (que estão em p2, 12,2), no mesmo ponto e tamanho da tela da câmera travada
const naFrente = (P: V2, d: number, d2: number, cam: Key[], t: number): [V2, number] => {
  const [, cx, cy, cz] = camAt(cam, t), s = (d2 - cz) / (d - cz);
  return [[cx + (P[0] - cx) * s, cy + (P[1] - cy) * s], s];
};
const LBL_N = naFrente(Wp(1195, 108, dNick - 0.03), dNick - 0.03, 12.0, camF, 372.5);
const SW_F = naFrente(SWITCH, dSw, 12.0, camF, 380.0), OFF_F = naFrente(Wp(1163, 104, dSw - 0.01), dSw - 0.01, 12.0, camF, 380.0);
// o balão dele também na frente dos balões, ao lado da cabeça (o rabicho no queixo, pela esquerda): acima dela não cabe
const BAL_N = naFrente([CAB_NL[0] - alt(70, dNick), CAB_NL[1] + alt(30, dNick)], dNick, 12.1, camF, 375.5);
const balaoNick = balao("Dude. Can you, like, not know something, just once?", BAL_N[0], 12.1, T_DUDE, T_ONCE + 0.1, "e",
  { tam: alt(16, dNick) * BAL_N[1], larg: 20 });
const sf: Shot = { a: HIT_FLIP, b: C_SJ, fade: 0, tone: TOM, focus: foco([[0, dA], [368.9, dNick], [377.9, dV8], [380.8, dA]], 0.35),
  hits: [HIT_FLIP, HIT_NAME, HIT_SW], atmos: { poeira: 6 },
  layers: [...cen8(FESTA),
    ...boneco("e4-amigos", AX, AY, dA, AH, { luz: LUZ_F }),
    ...boneco("e4-v13-entra", X_ENTRA, V8_Y, dV8, V8_H, { to: T_SAY, luz: LUZ_F }),
    ...boneco("e4-v12", X_V12, V8_Y, dV8, V8_H, { from: T_SAY, to: T_CANT, luz: LUZ_F }),
    ...boneco("e4-v13-ombros", X_OMB, V8_Y, dV8, V8_H, { from: T_CANT, luz: LUZ_F }),
    ...boneco("e4-nick-agachado", NA_X, NA_FY, dNick, NA_H, { flip: true, to: T_DUDE, luz: null }),
    ...boneco("e4-nick-levanta", NL_X, NA_FY, dNick, NL_H, { from: T_DUDE, luz: null }),
    ...nomes,
    lbl("NICK · 30 DAYS", LBL_N[0], 12.0, alt(22, dNick) * LBL_N[1], T_MONTH, T_DUDE),
    balaoNick,
    // o interruptor fica atrás dos balões (p2): o anel e o «OFF ✗» vão para a frente deles, no mesmo ponto da tela
    anel(SW_F[0], 12.0, alt(20, dSw) * SW_F[1], HIT_SW - 0.22, undefined, 380.75, { esp: alt(2.2, dSw) * SW_F[1] }),
    rotX("OFF", OFF_F[0], 12.0, alt(26, dSw) * OFF_F[1], HIT_SW, 380.65)],
  cam: camF };

// ===== SJ · 382,30 → 385,90 · d05: 👁 «-2 S», depois o riso sozinho =====
const ROSTO = pl("e4-v12-rosto", 750, 923, DN, 1750, [410, 250], [-260, -70]);
const OLHO_V = ip(ROSTO, 577, 249, DN - 0.004); // na pupila (olhando para cima, à direita)
const sj1: Shot = { a: C_SJ, b: T_RI, fade: 0.25, tone: TOM, focus: DN, atmos: { poeira: 5 },
  layers: [...cen8(FESTA), ...boneco("e4-amigos", AX, AY, dA, AH, { luz: LUZ_F }), plL(ROSTO, { sharp: true }),
    // o brilho no olho; o «-2 S» fora da cabeça (a borda dela fica em x 641 da imagem, na linha do olho)
    olho(OLHO_V, DN, "", T_TWO, T_RI + 0.2, { tam: 24 }), rotulo("-2 S", ip(ROSTO, 695, 258, DN - 0.004), DN - 0.004, T_TWO, T_RI + 0.2, 24)],
  cam: [K(C_SJ - 0.15, mundo([-60, -30], DN), 0), K(T_RI + 0.1, mundo([-90, -40], DN), 0.22, 0, "l")] };
// o riso: «você» em primeiro plano à direita (corta na cintura), os onze sérios lá atrás
const CAM_RI = Wp(702, 395, 10), dRi = 7.0, RI_HW = 1050; // a cabeça dele em (1450, 330) da tela, 1500 px de altura
const RI_X = CAM_RI[0] + ((1450 - 960) * dRi) / F - (0.511 - 0.5) * RI_HW * asp("e4-v13-ri");
const RI_YF = CAM_RI[1] + ((330 - 540) * dRi) / F + (1 - 0.118) * RI_HW;
const sj2: Shot = { a: T_RI, b: C_SK, fade: 0.2, tone: TOM, focus: 9.0, atmos: { poeira: 6 },
  layers: [...cen8(FESTA), ...boneco("e4-amigos", AX, AY, dA, AH, { luz: LUZ_F }), ...boneco("e4-v13-ri", RI_X, RI_YF, dRi, RI_HW, { luz: null })],
  cam: [K(T_RI, CAM_RI, 0), K(C_SK + 0.15, Wp(712, 395, 10), 0.25, 0, "l")] };

// ===== SK · 385,90 → 390,15 · d06: a TV, o fim no minuto 10 =====
const dTV = fat8(FESTA, 2) - 0.06;
const TL0 = Wp(18, 128, dTV), TL1 = Wp(600, 128, dTV), TLM = Wp(18 + (600 - 18) / 12, 128, dTV); // 120 min, 10 min
const Linha: React.FC<{ from: number }> = ({ from }) => {
  const p = outC(lin(useNow(), from, from + 0.5)), esp = alt(3, dTV), tk = alt(9, dTV);
  return (<>
    <path d={`M ${TL0[0]} ${TL0[1]} L ${TL1[0]} ${TL1[1]}`} stroke={CIANO} strokeWidth={esp} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
    {Array.from({ length: 13 }, (_, i) => {
      const x = TL0[0] + ((TL1[0] - TL0[0]) * i) / 12;
      return p >= i / 12 ? <path key={i} d={`M ${x} ${TL0[1] - tk * (i % 6 === 0 ? 1.6 : 1)} L ${x} ${TL0[1] + tk * (i % 6 === 0 ? 1.6 : 1)}`} stroke={CIANO} strokeWidth={esp * 0.8} /> : null;
    })}
  </>);
};
const linha = svgMundo(bx([TL0, TL1], alt(20, dTV)), dTV, alt(3, dTV), <Linha from={386.1} />, 386.1, T_PASS + 0.05);
const camK0: Key[] = [K(C_SK - 0.2, Wp(702, 395, 10), 0), kf(387.1, 600, 356, dTV + 0.06, 1.2, "io"), kf(T_PASS + 0.1, 605, 352, dTV + 0.06, 1.24, "l")];
const dVK = 6.0, VK_HW = 595, VK_YF = 190, VK_X = -76;
const sk: Shot = { a: C_SK, b: T_PASS, fade: 0.3, tone: TOM, focus: dTV, atmos: { poeira: 6 },
  layers: [...cen8(FESTA), ...boneco("e4-amigos", AX, AY, dA, AH, { luz: LUZ_F }),
    ...boneco("e4-v12", VK_X, VK_YF, dVK, VK_HW, { luz: null }),
    linha, anel(TLM, dTV - 0.01, alt(24, dTV), T_10 - 0.2, "ENDING", 389.7, { tam: alt(26, dTV), esp: alt(2.4, dTV) }),
    borrao(camK0, 389.8, T_PASS + 0.02, T_PASS, true)],
  cam: camK0 };

// ===== SL · 390,15 → 400,088 · d07–d08: o refeitório, o Nick e o celular =====
// os dois atrás da mesa da frente (p3): só o tronco e a cabeça acima do tampo; o banco e as pernas ficam atrás dele
const dP = 11.3, P_FY = Wp(0, 931, dP)[1], P_H = alt(640, dP);
const NICK_X = Wp(450, 0, dP)[0], VOCE_X = Wp(1090, 0, dP)[0];
const CAB_N = face("e4-nick-celular", NICK_X, P_H, P_FY), CAB_V = face("e4-v15-almoco", VOCE_X, P_H, P_FY);
const R_CAB = P_H * 0.1;
// o celular (e4-celular, 529 × 1107; tela de x 0,07–0,927, y 0,063–0,95) na mão curvada do Nick (0,16 · 0,28 da imagem)
const MAO = pt("e4-nick-celular", NICK_X, 0.16, 0.28, P_H, P_FY), dPh = dP - 0.02, CEL_H = alt(74, dPh);
const CEL_C: V2 = [MAO[0] + alt(2, dPh), MAO[1] - alt(14, dPh)];
const cel = (fx: number, fy: number): V2 => [CEL_C[0] + (fx - 0.5) * CEL_H * (529 / 1107), CEL_C[1] + (fy - 0.5) * CEL_H];
const TELA_C = cel(0.4985, 0.5065), TELA_H = 0.887 * CEL_H, TELA_W = 0.857 * CEL_H * (529 / 1107);
const dPortal = dPh - 0.006, HP_T = (TELA_H * 1.04 * F) / dPortal; // a caixa do portal só um pouco mais alta que a tela
const ins_t = (1 - (TELA_W * F) / dPortal / (HP_T * 1.5)) / 2, ins_v = (1 - (TELA_H * F) / dPortal / HP_T) / 2;
// a conversa na tela: um balão azul enviado (sem palavras, só traços) e, embaixo, o «lido» (dois tiques)
const Conversa: React.FC<{ w: number; h: number; from: number; ate: number }> = ({ w, h, from, ate }) => {
  const NOW = useNow(), q = lin(NOW, from, from + 0.12), o = 1 - lin(NOW, ate, ate + 0.2);
  if (q <= 0 || o <= 0) return null;
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      <div style={{ position: "absolute", right: w * 0.08, top: h * 0.42, width: w * 0.66, height: h * 0.13, borderRadius: w * 0.09, background: "#2f7bf6",
        transform: `scale(${0.85 + 0.15 * outC(q)})`, transformOrigin: "100% 100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: h * 0.022, padding: `0 ${w * 0.07}px` }}>
        <div style={{ height: h * 0.018, width: "92%", background: "rgba(255,255,255,.92)", borderRadius: h }} />
        <div style={{ height: h * 0.018, width: "60%", background: "rgba(255,255,255,.92)", borderRadius: h }} />
      </div>
      <svg style={{ position: "absolute", right: w * 0.09, top: h * 0.565, overflow: "visible" }} width={w * 0.16} height={h * 0.05} viewBox="0 0 16 6">
        <path d="M 0 3 L 2.4 5.4 L 7 0.6 M 6 3 L 8.4 5.4 L 13 0.6" stroke="#2f7bf6" strokeWidth={1.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
};
const LIGA_A: V2 = [CAB_N[0] + R_CAB * 1.25, CAB_N[1] + R_CAB * 0.1], LIGA_B: V2 = [CAB_V[0] - R_CAB * 1.25, CAB_V[1] + R_CAB * 0.1];
// a ligação do Nick para «você»: desenha (393,02) e se parte no meio em «stopped»; as metades recuam e somem
const Quebra: React.FC<{ esp: number }> = ({ esp }) => {
  const NOW = useNow(), p = outC(lin(NOW, 393.02, 393.32)), g = outC(lin(NOW, T_STOP, T_STOP + 0.35)), o = 1 - lin(NOW, 394.9, 395.2);
  const L = Math.hypot(LIGA_B[0] - LIGA_A[0], LIGA_B[1] - LIGA_A[1]);
  const at = (u: number): V2 => [LIGA_A[0] + (LIGA_B[0] - LIGA_A[0]) * u, LIGA_A[1] + (LIGA_B[1] - LIGA_A[1]) * u];
  const m0 = 0.5 - 0.06 - 0.16 * g, m1 = 0.5 + 0.06 + 0.16 * g; // o vão do meio cresce
  const seg = (u0: number, u1: number, k: string) => { const A = at(u0), B = at(u1); return <path key={k} d={`M ${A[0]} ${A[1]} L ${B[0]} ${B[1]}`} stroke={CIANO} strokeWidth={esp} fill="none" strokeDasharray={`${L * 0.035} ${L * 0.025}`} />; };
  return (<g opacity={o}>
    {g <= 0 ? seg(0, p, "a") : [seg(0, m0, "a"), seg(m1, 1, "b")]}
    <circle cx={LIGA_A[0]} cy={LIGA_A[1]} r={esp * 1.6} fill={CIANO} />
    {p >= 1 ? <circle cx={LIGA_B[0]} cy={LIGA_B[1]} r={esp * 1.6} fill={CIANO} /> : null}
  </g>);
};
const ESP_L = alt(2.6, dP);
const quebra = svgMundo(bx([LIGA_A, LIGA_B], ESP_L * 8), dP - 0.03, ESP_L, <Quebra esp={ESP_L} />, 393.02, 395.25);
const camL0: Key[] = [kf(T_PASS - 0.1, 768, 405, dP, 1.06), kf(391.2, 768, 415, dP, 1.1, "o"), kf(392.7, 770, 418, dP, 1.12, "l"),
  kf(394.7, 768, 420, dP, 1.14, "l"), kf(395.7, 742, 410, dP, 1.2, "io"), kf(396.9, 738, 410, dP, 1.23, "l"), kf(398.8, 732, 410, dP, 1.26, "l"), // segura o balão inteiro
  kam(T_READ - 0.1, TELA_C, dPh, 3.7, [80, 0], 0, "io"), kam(T_MG2, TELA_C, dPh, 3.85, [70, 0], 0, "l")];
const kL = camL0[camL0.length - 1];
const mg2 = mergulho(T_MG2, T_CHEIO2, [kL[1], kL[2]], kL[3], TELA_C, dPortal, HP_T);
const camL: Key[] = [...camL0, ...mg2.slice(1), [FIM, ...mg2[mg2.length - 1].slice(1)] as Key];
// quando a caixa do portal passa de 1300 px de altura (cobre o quadro): dali em diante só ele é desenhado
const T_COBRE = (() => { for (let t = T_MG2; t < FIM; t += 1 / 60) if ((HP_T * F) / (dPortal - camAt(camL, t)[3]) * (dPortal / F) >= 1300) return t; return FIM; })();
const sl: Shot = { a: T_PASS, b: FIM, fade: 0, tone: TOM, focus: foco([[0, dP], [396.9, dPh]], 0.5), atmos: { poeira: 5 },
  layers: [...cen8(REF).map((l) => ({ ...l, to: T_COBRE })),
    ...boneco("e4-nick-celular", NICK_X, P_FY, dP, P_H, { luz: null, to: T_COBRE }),
    ...boneco("e4-v15-almoco", VOCE_X, P_FY, dP, P_H, { luz: null, to: T_COBRE }),
    { src: "e4-celular.png", x: (CEL_C[0] * F) / dPh, y: (CEL_C[1] * F) / dPh, h: (CEL_H * F) / dPh, d: dPh, to: T_COBRE },
    H((w, h) => <Conversa w={w} h={h} from={T_TEXT} ate={T_MG2 + 0.1} />, TELA_C[0], TELA_C[1], dPh - 0.003, TELA_W, TELA_H, { from: T_TEXT, to: T_COBRE }),
    quebra, lbl("0 NEW", [(LIGA_A[0] + LIGA_B[0]) / 2, (LIGA_A[1] + LIGA_B[1]) / 2 - alt(26, dP)], dP - 0.04, alt(30, dP), 393.95, T_NOOFF - 0.1),
    balao("No offense, man.", [CAB_N[0] + R_CAB * 0.55, CAB_N[1] - R_CAB * 0.9], dP - 0.02, T_NOOFF, 396.6, "d", { tam: alt(22, dP), larg: 22 }),
    balao("Talking to you is like texting someone who already read it.", [CAB_N[0] + R_CAB * 0.55, CAB_N[1] - R_CAB * 0.9], dP - 0.02, T_TALK, 398.85, "d", { tam: alt(22, dP), larg: 22 }),
    rotulo("READ", [TELA_C[0] - TELA_W * 1.25, TELA_C[1] - TELA_H * 0.05], dPh - 0.004, T_READ, T_MG2 + 0.12, TELA_H * 0.2),
    vidro(COZ, TELA_C, dPortal, HP_T, T_MG2 - 0.05, T_MG2, T_COBRE, [ins_v, ins_t, ins_v, ins_t], 0.06, 1),
    borrao(camL, T_PASS - 0.02, 390.5, T_PASS, false)],
  cam: camL };

export const SHOTS: Shot[] = [sa1, sa2, sb, sc, sd, se, sf, sj1, sj2, sk, sl];
export const CARTOES: CartaoReal[] = []; // §4 não tem cartão REAL para d01–d08
export const DIAS: Dia[] = [
  { a: INICIO, b: 343.6, de: 4748, ate: 4748, t0: INICIO, t1: INICIO + 0.01 },  // continua o DAY 4,748 do mergulho de t7
  { a: 350.5, b: 352.0, de: 4748, ate: 4748, t0: 350.5, t1: 350.51 },          // «Your 13th birthday»: pisca parado
  { a: 389.75, b: 392.0, de: 4748, ate: 5479, t0: 389.9, t1: 390.5 },           // «By 15»
  { a: T_MG2 - 0.1, b: 402.0, de: 5479, ate: 5844, t0: T_MG2, t1: FIM },         // o mergulho no celular (fica em t9 até 402,0)
];
