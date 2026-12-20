// ECS9 · capítulo B (T_B = 34,833 → T_C = 80,200: plancha, pelea), preso às palavras da voz final (palavras.json).
// O capítulo do mecanismo. O corte do subsolo (cen-corte) é uma lousa plana (as cinco fatias a d 14, sem paralaxe) e tudo o que
// muda nele (laje, porão, palácio, inclinação, convento, lodo, paredes de aço, agulhas, calda) é UM componente em px da pintura
// (Corte), lido pelo tempo absoluto: o mesmo desenho vai dentro dos portais que levam de volta a ele, e a costura fica exata.
// A rua do corte está em y = 160 da pintura (a faixa da cidade acima): Boari fica de pé nela, à esquerda (x 300), em todo plano
// de corte; o palácio no eixo x 575. Com a câmera em [0, 0, 0] a rua fica na borda de cima do quadro: cada plano de corte abre
// assim (o portal mostra o corte em z = 0) e sobe para enquadrar Boari e o prédio.
// Planos:
//   C1   corte (34,833–37,167): vazio 0,3 s; a câmera sobe e acha Boari na rua; a água brilha entre os grãos do lodo; pílula
//        «UN LAGO ANTIGUO»; mergulho no lodo, onde vai a laje → a obra
//   O1   cen-obra (37,167–41,933): Boari dirige (senala-2 ↔ senala-1 na palavra); três operários trazem a viga pela grade;
//        pílula «UNA SOLA PLANCHA»; mergulho na poça → o corte
//   C2   corte (41,933–48,767): a laje (obj-plancha) cai no lodo como peça de exposição e a cancha se desenha por cima (pílula
//        «MÁS QUE UNA CANCHA»); em «enterrada» ela voa para o lugar, 2,5 m abaixo da rua (cota dourada); o palácio desce com o
//        porão sobre a laje, setas de peso e «75.000 T» (impacto em «toneladas»); mergulho no lodo → a rua de 1906
//   O2   cen-1910 (48,767–52,467): Boari com o nível (nivel-2 → nivel-1); a vista da luneta (círculo em código) mostra a régua
//        descendo «7 CM» cinza em «siete»; pílula «A LOS 6 MESES»; mergulho na luneta → o corte
//   C3   corte (52,467–61,200): pílula «1907» (o palácio à direita, Boari à esquerda, a pílula no meio); o prédio inclina 3°
//        (impacto em «inclinarse», Boari alarmado, fio de prumo); o convento pálido sob a metade esquerda e o lodo apertado
//        (linhas que se juntam); a outra metade frouxa (linhas soltas, bolhas); uma parede de chapas de aço cai na lente
//   CH   cen-obra, junto da coluna (61,200–65,500): o operário crava a chapa (martillo-1/-2 no ritmo das marteladas; a chapa
//        desce a cada golpe), Boari aponta, a fileira de chapas; cota «3 M» dourada entre a linha do prédio e a chapa; carimbo
//        «NO BASTÓ» (impacto); faixa CURTIR (61,3–64,3) livre de 10% a 28%; mergulho no pé da chapa → o corte
//   C4   corte (65,500–69,700): as paredes de aço a 3 m; duas agulhas descem (cota «9 M»); o operário bombeia na rua
//        (bomba-1/-2); a calda branca se espalha sob a laje; mergulho na calda → a festa
//   FI   cen-fiesta-1910 (69,700–74,100): fogos; Boari e o operário olham a cúpula; pílula «LA FIESTA DE 1910»; cartão real
//        obra-1910 (71,4–74,0) sem pílula junto; mergulho na porta acesa → o vestíbulo
//   VE   cen-vestibulo (74,100–80,200): o caixote chega de Nova York; o telão acende quadradinho por quadradinho (máscara em
//        código), «1.000.000» dourado em «millón»; seta «+22 T» vermelha (impacto em «Veintidós»); mergulho no vidro do telão →
//        cen-corte vazio, que enche em T_C − 2/30 (costura B → C)
// Impactos: «toneladas» 47,83 · «inclinarse» 54,70 · «No» (bastó) 64,79 · «Veintidós» 78,45.
import "./medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME } from "../vertical/motor";
import type { Key, Layer, Mv } from "../vertical/motor";
import type { Shot } from "./motor";
import { camAt } from "./motor";
import type { Cartao } from "./cartoes";
import type { Rotulo } from "./rotulos";
import { F, mergulhoJanela, outC, clamp, DIM } from "../vertical/kit";
import { cena, Wc, pxc, fatias, FONT, lin, Janela, useNow, Stamp } from "../vertical/camadas";
import type { Cena, V2 } from "../vertical/camadas";
import { L, Gente, Hc, KV, ver, dP, mvs, anda, PecaImg, largura } from "./pecas";
import type { Pc, Cam } from "./pecas";
import { OURO, CINZA, VERMELHO, T_B, T_C, U, q } from "./tempos";

// costuras internas (quadro inteiro, nunca em cima de palavra)
const T1 = q(1115), T2 = q(1258), T3 = q(1463), T4 = q(1574), T5 = q(1836), T6 = q(1965), T7 = q(2091), T8 = q(2223);

// ---------- cenas ----------
const COR = cena("cen-corte2", [14, 14, 14, 14, 14], 1024, 1536); // a lousa plana: rua em y 686–696 (conserto 1)
const OBR = cena("cen-obra", [40, 33.02, 17.45, 9.39, 6.0], 1024, 1536);
const C10 = cena("cen-1910", [40, 40, 19.92, 17.76, 6.0], 1024, 1536);
const FIE = cena("cen-fiesta-1910", [40, 40, 15.46, 12.7, 6.0], 1024, 1536);
const VES = cena("cen-vestibulo", [40, 37.36, 31.18, 23.92, 6.0], 1024, 1536);

// ---------- movimentos ----------
const bump = (t: number, a: number, w = 0.1) => Math.exp(-Math.pow((t - a) / w, 2));
const desf = (a: number) => (t: number) => lin(t, a + 0.1, a + 0.7); // plano que começa num portal: nítido no corte
const io = (p: number) => { const x = clamp(p); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const outBack = (p: number) => { const c = 1.7, k = clamp(p) - 1; return 1 + (c + 1) * k * k * k + c * k * k; };
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const img = (s: string) => staticFile(FRAME.dir + (/\.(png|jpg)$/.test(s) ? s : s + ".png"));
const chave = (s: string) => s.replace(/\.(png|jpg)$/, "");

// ---------- gente: um desenho por camada, trocado na palavra ----------
// variante = [tempo, desenho, flip?, âncora x (fração da imagem; padrão = a cabeça medida)]. A altura segue a altura da imagem
// (as variantes saíram na mesma caixa) e a âncora fica no mesmo x: troca no lugar, sem pulo.
type Var = [number, string, boolean?, number?];
const varPc = (p: Pc, v: Var, ax0?: number): Pc => {
  const m0 = DIM[chave(p.src)], w0 = (p.ph * m0.w) / m0.h, f0 = p.flip ?? false;
  const a0 = ax0 ?? m0.head?.[0] ?? 0.5, ancora = p.px + (a0 - 0.5) * w0 * (f0 ? -1 : 1);
  const m = DIM[v[1]], ph = (p.ph * m.h) / m0.h, w = (ph * m.w) / m.h, fl = v[2] ?? f0, a = v[3] ?? m.head?.[0] ?? 0.5;
  return { ...p, src: v[1], ph, px: ancora - (a - 0.5) * w * (fl ? -1 : 1), flip: fl };
};
const pessoa = (c: Cena, p: Pc, vs: Var[], fim: number, extra: Partial<Layer> = {}, ax0?: number): Layer[] => {
  const { mv, ...resto } = extra;
  return vs.map((v, i) => {
    const t = v[0], to = i + 1 < vs.length ? vs[i + 1][0] - 0.001 : fim;
    const pop = (tt: number): Mv => ({ s: i > 0 && tt >= t && tt < t + 0.15 ? 1 + 0.05 * (1 - (tt - t) / 0.15) : 1 });
    return Gente(c, varPc(p, v, ax0), { from: t, to, ...resto, mv: mvs(mv, pop) });
  });
};
// gesto em dois desenhos no ritmo: a de t0 em diante, b depois de `dur` de cada golpe (golpes = os instantes de b)
// some no mergulho (perto da câmera ficava enorme)
const some = (a: number) => (t: number): Mv => ({ o: 1 - lin(t, a, a + 0.2) });
const golpes = (a: string, b: string, t0: number, gs: number[], dur: number): Var[] => {
  const out: Var[] = [[t0, a]];
  gs.forEach((g) => { out.push([g, b]); out.push([g + dur, a]); });
  return out;
};
// a pessoa desenhada dentro do portal (mesma conta, com a sombra de contato do motor)
const PecaSombra: React.FC<{ p: Pc }> = ({ p }) => (
  <>
    <div style={{ position: "absolute", left: p.px - p.ph * 0.21, top: p.py - p.ph * 0.03, width: p.ph * 0.42, height: p.ph * 0.05,
      background: "radial-gradient(ellipse, rgba(20,10,5,.45), rgba(20,10,5,0) 70%)" }} />
    <PecaImg p={p} />
  </>
);

// ---------- portais e câmera ----------
const Iris: React.FC<{ w: number; h: number; t0: number; t1: number; children: React.ReactNode }> = ({ w, h, t0, t1, children }) => {
  const NOW = useNow(), r = 34.8 * outC(lin(NOW, t0, t0 + 0.3)) + 36.4 * outC(lin(NOW, t1 - 0.4, t1));
  return <div style={{ width: w, height: h, clipPath: `circle(${r.toFixed(2)}% at 50% 50%)` }}>{children}</div>;
};
type Portal = { layer: Layer; alvo: V2; hp: number; d: number };
const irisW = (xw: number, yw: number, d: number, hp: number, t0: number, t1: number, nx: Cena, dentro?: React.ReactNode): Portal => {
  const w = (hp * 9) / 16;
  const layer: Layer = { html: <Iris w={w} h={hp} t0={t0} t1={t1}><Janela c={nx} figs={[]} w={w} h={hp} moldura="nenhuma" dentro={dentro} /></Iris>,
    w, h: hp, x: (xw * F) / d, y: (yw * F) / d, d, sharp: true, from: t0 };
  return { layer, alvo: [xw, yw], hp, d };
};
// íris no ponto (px, py) da fatia d (tamanho ph em px da pintura)
const iris = (host: Cena, [px, py]: V2, d: number, ph: number, t0: number, t1: number, nx: Cena, dentro?: React.ReactNode) => {
  const [xw, yw] = Wc(host, px, py, d);
  return irisW(xw, yw, d, ph * pxc(host), t0, t1, nx, dentro);
};
// íris na frente de tudo (d 5,9) sobre um ponto mais fundo, alinhada pela câmera de partida `de` (parada até o mergulho): o
// mergulho nunca passa da fatia da frente (d 6), que deixaria buracos no chão. hs = altura na tela com a câmera em `de`.
const irisRaio = (host: Cena, [px, py]: V2, dObj: number, de: Cam, hs: number, t0: number, t1: number, nx: Cena, dentro?: React.ReactNode) => {
  const dI = 5.9, [wx, wy] = Wc(host, px, py, dObj), k = (dI - de[2]) / (dObj - de[2]);
  return irisW(de[0] + (wx - de[0]) * k, de[1] + (wy - de[1]) * k, dI, (hs * (dI - de[2])) / dI, t0, t1, nx, dentro);
};
const mergulho = (t0: number, t1: number, de: Cam, P: Portal) =>
  [KV(t0, de, 0, "io"), ...mergulhoJanela(t0, t1, [de[0], de[1]], de[2], P.alvo, P.d, P.hp).slice(1)];
// camada presa à tela (segue a câmera); d > z da câmera + 0,25 enquanto aparece
const tela = (keys: Key[], d: number, html: React.ReactNode, extra: Partial<Layer> = {}): Layer => ({ html, w: 1080, h: 1920, x: 0, y: 0, d, sharp: true,
  mv: (t) => { const k = camAt(keys, t); return { dx: ((k[1] as number) * F) / d, dy: ((k[2] as number) * F) / d, s: (d - (k[3] as number)) / d }; }, ...extra });
// camada do tamanho da pintura (1024 × 1536 px da pintura) na profundidade d: desenho em código nas coordenadas da pintura
const Pintura: React.FC<{ w: number; children: React.ReactNode }> = ({ w, children }) => (
  <div style={{ width: w, height: (w * 1536) / 1024, position: "relative" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1024, height: 1536, transform: `scale(${w / 1024})`, transformOrigin: "0 0" }}>{children}</div>
  </div>
);
const camada = (c: Cena, d: number, conteudo: React.ReactNode, extra: Partial<Layer> = {}) =>
  Hc(c, (w) => <Pintura w={w}>{conteudo}</Pintura>, [512, 768], d, 1024, 1536, extra);

// ---------- texto, cotas e contadores (px da pintura) ----------
const Texto: React.FC<{ x: number; y: number; fs: number; txt: string; cor: string; t0: number; t1?: number; al?: "c" | "l" | "r" }> =
  ({ x, y, fs, txt, cor, t0, t1 = 1e9, al = "c" }) => {
    const t = useNow();
    if (t < t0 || t > t1 + 0.2) return null;
    const k = 1 + 0.45 * (1 - outC((t - t0) / 0.2)), o = clamp((t - t0) / 0.06) * (1 - lin(t, t1, t1 + 0.2));
    const left = al === "l" ? x : al === "r" ? x - 1200 : x - 600;
    return (
      <div style={{ position: "absolute", left, top: y - fs * 0.62, width: 1200, height: fs * 1.24, display: "flex", alignItems: "center", opacity: o,
        justifyContent: al === "l" ? "flex-start" : al === "r" ? "flex-end" : "center" }}>
        <span style={{ fontFamily: "Baloo", fontSize: fs, lineHeight: 1, color: cor, WebkitTextStroke: `${fs * 0.11}px #000`, paintOrder: "stroke fill",
          whiteSpace: "nowrap", marginTop: fs * 0.14, transform: `scale(${k})`, transformOrigin: al === "l" ? "0% 50%" : al === "r" ? "100% 50%" : "50% 50%" }}>{txt}</span>
      </div>
    );
  };
const milhar = (v: number) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
// número que conta de 0 a n entre t0 e t1 e dá um soco em t1
const Conta: React.FC<{ x: number; y: number; fs: number; n: number; suf?: string; cor: string; t0: number; t1: number; fim: number }> =
  ({ x, y, fs, n, suf = "", cor, t0, t1, fim }) => {
    const t = useNow();
    if (t < t0 || t > fim + 0.2) return null;
    const p = clamp((t - t0) / (t1 - t0)), v = Math.round(n * (1 - Math.pow(1 - p, 2.2)));
    const k = t >= t1 ? 1 + 0.28 * (1 - clamp((t - t1) / 0.22)) : 1, o = 1 - lin(t, fim, fim + 0.2);
    return (
      <div style={{ position: "absolute", left: x - 600, top: y - fs * 0.62, width: 1200, height: fs * 1.24, display: "flex", alignItems: "center",
        justifyContent: "center", opacity: o }}>
        <span style={{ fontFamily: "Baloo", fontSize: fs, lineHeight: 1, color: cor, WebkitTextStroke: `${fs * 0.11}px #000`, paintOrder: "stroke fill",
          whiteSpace: "nowrap", marginTop: fs * 0.14, transform: `scale(${k})`, textShadow: cor === OURO ? "0 0 18px rgba(255,200,60,.7)" : undefined }}>{milhar(v) + suf}</span>
      </div>
    );
  };
// cota: linha com duas travas que cresce do meio (0,28 s) e o texto ao lado (vertical: lado "e"/"d"; horizontal: acima)
const Cota: React.FC<{ a: V2; b: V2; t0: number; t1: number; txt: string; cor: string; fs: number; lado?: "e" | "d" | "c" }> =
  ({ a, b, t0, t1, txt, cor, fs, lado = "d" }) => {
    const t = useNow();
    if (t < t0 || t > t1 + 0.2) return null;
    const p = outC(lin(t, t0, t0 + 0.28)), o = 1 - lin(t, t1, t1 + 0.2), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    const ax = mx + (a[0] - mx) * p, ay = my + (a[1] - my) * p, bx = mx + (b[0] - mx) * p, by = my + (b[1] - my) * p;
    const vert = Math.abs(b[1] - a[1]) > Math.abs(b[0] - a[0]), tk = 10;
    const trava = (x: number, y: number) => vert ? <line x1={x - tk} y1={y} x2={x + tk} y2={y} /> : <line x1={x} y1={y - tk} x2={x} y2={y + tk} />;
    const traco = (c: string, e: number) => (
      <g stroke={c} strokeWidth={5 + e} strokeLinecap="round" fill="none"><line x1={ax} y1={ay} x2={bx} y2={by} />{trava(ax, ay)}{trava(bx, by)}</g>
    );
    return (
      <>
        <svg width={1024} height={1536} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o }}>{traco("#000", 4)}{traco(cor, 0)}</svg>
        {vert
          ? <Texto x={lado === "d" ? mx + 16 : mx - 16} y={my} fs={fs} txt={txt} cor={cor} t0={t0 + 0.08} t1={t1} al={lado === "d" ? "l" : "r"} />
          : <Texto x={mx} y={my - fs * 0.75} fs={fs} txt={txt} cor={cor} t0={t0 + 0.08} t1={t1} />}
      </>
    );
  };
// seta de peso para baixo (vermelha, contorno escuro), centrada em (x, y0..y1), pulsando
const Seta: React.FC<{ x: number; y0: number; y1: number; w: number; dy?: number; o?: number }> = ({ x, y0, y1, w, dy = 0, o = 1 }) => {
  const hw = w * 1.35, hh = w * 1.25, a = y0 + dy, b = y1 + dy;
  return (
    <path d={`M ${x - w / 2} ${a} L ${x + w / 2} ${a} L ${x + w / 2} ${b - hh} L ${x + hw} ${b - hh} L ${x} ${b} L ${x - hw} ${b - hh} L ${x - w / 2} ${b - hh} Z`}
      fill={VERMELHO} stroke="#1e1818" strokeWidth={w * 0.22} strokeLinejoin="round" opacity={o} />
  );
};

// =====================================================================================================================
// O CORTE DO SUBSOLO (componente único, px da pintura, tempo absoluto)
// =====================================================================================================================
const RUA = 688, PX0 = 555; // 1 m ≈ 21 px: 2,5 m = 52 px, 3 m = 63 px, 9 m = 189 px
const LAJE = { x0: 365, x1: 745, y0: 740, y1: 774 };
const PORAO = { x0: 405, x1: 705, y0: RUA, y1: LAJE.y0 };
const PALW = 330, PALH = (PALW * 998) / 1332; // 330 × 247 (≥ 40% da largura do quadro): topo em y 442
const PAL_TOP = RUA + 1 - PALH;
const MURO = [327, 783];
const AGU = [480, 630], AGU_PH = 230, AGU_T = [66.76, 66.92], AGU_PONTA = RUA + 189;
const inclina = (t: number) => 3 * io(lin(t, 53.95, 54.95)); // graus, horário: o lado sem convento afunda
const descePal = (t: number) => -330 * (1 - outC(lin(t, 45.95, 46.5))) + 5 * bump(t, 46.56, 0.05);
const BRILHOS = Array.from({ length: 44 }, (_, i) => ({ x: 165 + r01(i, 1) * 700, y: 800 + r01(i, 2) * 480, r: 2.2 + r01(i, 3) * 3.4,
  f: 1.4 + r01(i, 4) * 2.3, ph: r01(i, 5) * 6.28 }));
// a laje como peça de exposição: o quadrilátero da face de cima em fração de obj-plancha (L, fundo, R, frente)
const QL: V2[] = [[0.003, 0.266], [0.5, 0.012], [0.997, 0.33], [0.438, 0.766]];
const bil = (u: number, v: number): V2 => {
  const [A, B, R, Fr] = QL, k = [(1 - u) * (1 - v), u * (1 - v), u * v, (1 - u) * v];
  return [(k[0] * A[0] + k[1] * B[0] + k[2] * R[0] + k[3] * Fr[0]) * 1529, (k[0] * A[1] + k[1] * B[1] + k[2] * R[1] + k[3] * Fr[1]) * 770];
};
const caminho = (pts: [number, number][], fecha = false) => pts.map(([u, v], i) => { const [x, y] = bil(u, v); return `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`; }).join(" ") + (fecha ? " Z" : "");
const U0 = 0.1, U1 = 0.9, V0 = 0.2, V1 = 0.8; // a cancha (105 × 68) dentro da laje, com folga: «más grande que una cancha»
const CANCHA = [
  caminho([[U0, V0], [U1, V0], [U1, V1], [U0, V1]], true),
  caminho([[0.5, V0], [0.5, V1]]),
  caminho(Array.from({ length: 33 }, (_, i) => [0.5 + 0.0697 * Math.cos((i / 32) * 6.283), 0.5 + 0.0807 * Math.sin((i / 32) * 6.283)] as [number, number])),
  caminho([[U0, 0.322], [U0 + 0.126, 0.322], [U0 + 0.126, 0.678], [U0, 0.678]]),
  caminho([[U1, 0.322], [U1 - 0.126, 0.322], [U1 - 0.126, 0.678], [U1, 0.678]]),
];
const Exposicao: React.FC<{ t: number }> = ({ t }) => {
  if (t < 42.0 || t > 44.32) return null;
  const pd = lin(t, 42.0, 42.4), u = io(lin(t, 43.84, 44.25)), yL = (LAJE.y0 + LAJE.y1) / 2;
  const cy0 = 440 + 40 * (1 - outBack(pd)), cx = 560 - 5 * u, cy = cy0 + (yL - cy0) * u, W = 400 + (LAJE.x1 - LAJE.x0 - 400) * u, H = (W * 770) / 1529;
  const o = 1 - lin(t, 44.12, 44.3), pc = outC(lin(t, 42.71, 43.15)), card = clamp((t - 42.0) / 0.2) * (1 - lin(t, 43.84, 44.0));
  return (
    <div style={{ position: "absolute", left: cx - W / 2, top: cy - H / 2, width: W, height: H, opacity: o }}>
      {card > 0 ? <div style={{ position: "absolute", left: -24, top: -26, width: W + 48, height: H + 52, borderRadius: 22, opacity: card,
        background: "rgba(246,239,222,.93)", border: "5px solid #1e1818", boxShadow: "0 10px 24px rgba(0,0,0,.35)" }} /> : null}
      <div style={{ position: "absolute", left: W * 0.08, top: H * 0.86, width: W * 0.84, height: H * 0.2, borderRadius: "50%",
        background: "radial-gradient(ellipse, rgba(10,6,2,.5), rgba(10,6,2,0) 70%)" }} />
      <Img src={img("obj-plancha")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: W, height: H }} />
      {pc > 0 ? (
        <svg width={W} height={H} viewBox="0 0 1529 770" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <path d={CANCHA[0]} fill={`rgba(70,160,70,${0.55 * pc})`} stroke="none" />
          {CANCHA.map((d, i) => <path key={`n${i}`} d={d} fill="none" stroke="#123012" strokeWidth={17} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pc} />)}
          {CANCHA.map((d, i) => <path key={`b${i}`} d={d} fill="none" stroke="#ffffff" strokeWidth={9} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pc} />)}
        </svg>
      ) : null}
    </div>
  );
};
// lodo sob uma metade da laje: linhas que se apertam (esquerda, o convento) ou soltas (direita) e bolhas d'água
const Metade: React.FC<{ t: number; x0: number; x1: number; t0: number; aperta?: number; solta?: boolean; fim: number }> = ({ t, x0, x1, t0, aperta, solta, fim }) => {
  if (t < t0 || t > fim) return null;
  const o = clamp((t - t0) / 0.25) * (1 - lin(t, fim - 0.2, fim)), pa = aperta === undefined ? 0 : io(lin(t, aperta, aperta + 0.9));
  const gap = 22 - 11 * pa, y0 = LAJE.y1 + 10, contorno = outC(lin(t, t0, t0 + 0.4));
  const linhas = Array.from({ length: solta ? 8 : 10 }, (_, i) => y0 + 8 + i * (solta ? 28 : gap));
  return (
    <g opacity={o}>
      <rect x={x0} y={y0} width={x1 - x0} height={240} fill={solta ? "rgba(150,195,220,.14)" : `rgba(40,24,10,${0.18 + 0.3 * pa})`} />
      {linhas.map((y, i) => solta
        ? <path key={i} d={`M ${x0 + 6} ${y} q 16 ${-9 + 3 * Math.sin(t * 2 + i)} 32 0 t 32 0 t 32 0 t 32 0`} stroke="rgba(205,228,242,.7)" strokeWidth={3} fill="none" />
        : <line key={i} x1={x0 + 6} y1={y} x2={x1 - 6} y2={y} stroke={`rgba(25,14,5,${0.55 + 0.35 * pa})`} strokeWidth={3 + 1.5 * pa} />)}
      {solta ? Array.from({ length: 6 }, (_, i) => {
        const u = ((t - t0) * 0.45 + r01(i, 9)) % 1;
        return <circle key={`b${i}`} cx={x0 + 14 + r01(i, 8) * (x1 - x0 - 28)} cy={y0 + 230 - 210 * u} r={4 + 3 * r01(i, 7)} fill="none" stroke="rgba(225,240,250,.85)" strokeWidth={2.5} opacity={Math.sin(u * Math.PI)} />;
      }) : null}
      <rect x={x0 + 2} y={y0 - 4} width={x1 - x0 - 4} height={246} fill="none" stroke={OURO} strokeWidth={4} strokeDasharray="14 10" pathLength={1}
        style={{ strokeDasharray: `${contorno} 1` }} opacity={0.9} />
    </g>
  );
};
const MANG = `M ${AGU[0] + 40} ${RUA - 30} C ${AGU[0] + 60} ${RUA - 80}, ${AGU[1] + 20} ${RUA - 82}, ${AGU[1] + 44} ${RUA - 32} C ${AGU[1] + 80} ${RUA - 70}, 790 ${RUA - 80}, 812 ${RUA - 50}`;
const Corte: React.FC = () => {
  const t = useNow(), inc = inclina(t), dy = descePal(t), brilho = lin(t, 34.95, 35.6);
  const laje = lin(t, 44.1, 44.3), pal = t >= 45.95, muro = t >= 64.7;
  const setas = t >= 46.65 && t <= 48.75 ? clamp((t - 46.65) / 0.15) * (1 - lin(t, 48.5, 48.75)) : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1024, height: 1536 }}>
      <svg width={1024} height={1536} style={{ position: "absolute", left: 0, top: 0 }}>
        {BRILHOS.map((b, i) => {
          const a = Math.pow(Math.max(0, Math.sin(t * b.f + b.ph)), 6) * brilho;
          return a > 0.02 ? (
            <g key={i} opacity={a}>
              <circle cx={b.x} cy={b.y} r={b.r * 3.2} fill="rgba(200,230,255,.25)" />
              <path d={`M ${b.x} ${b.y - b.r * 2.4} L ${b.x + b.r * 0.55} ${b.y} L ${b.x} ${b.y + b.r * 2.4} L ${b.x - b.r * 0.55} ${b.y} Z M ${b.x - b.r * 2.4} ${b.y} L ${b.x} ${b.y + b.r * 0.55} L ${b.x + b.r * 2.4} ${b.y} L ${b.x} ${b.y - b.r * 0.55} Z`} fill="#f2fbff" />
            </g>
          ) : null;
        })}
        <Metade t={t} x0={LAJE.x0 + 3} x1={PX0} t0={56.45} aperta={58.36} fim={61.25} />
        <Metade t={t} x0={PX0} x1={LAJE.x1 - 3} t0={59.81} solta fim={61.25} />
      </svg>
      {t >= 57.71 ? <Img src={img("obj-convento")} maxRetries={10} style={{ position: "absolute", left: 335, top: LAJE.y1 + 20, width: 250, height: 121,
        opacity: (t < 61.25 ? 0.78 : 0.42) * clamp((t - 57.71) / 0.4) }} /> : null}
      {/* a calda branca (injeções desde 1910) */}
      {t >= 68.32 ? (
        <svg width={1024} height={1536} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs><radialGradient id="calda"><stop offset="0" stopColor="#fbfbf4" stopOpacity={0.96} /><stop offset="0.7" stopColor="#f1efe4" stopOpacity={0.9} /><stop offset="1" stopColor="#e8e4d4" stopOpacity={0} /></radialGradient></defs>
          {[[AGU[0], AGU_PONTA, 85, 42, 68.32], [AGU[1], AGU_PONTA, 85, 42, 68.45], [PX0, LAJE.y1 + 40, 190, 40, 68.85], [420, LAJE.y1 + 50, 80, 34, 69.0], [690, LAJE.y1 + 52, 80, 34, 69.1]].map(([x, y, rx, ry, a], i) => {
            const s = outC(lin(t, a, a + 0.75));
            return s > 0 ? <ellipse key={i} cx={x} cy={y} rx={rx * s} ry={ry * s} fill="url(#calda)" /> : null;
          })}
        </svg>
      ) : null}
      {/* laje + porão + palácio: um grupo que inclina em volta do canto de baixo à esquerda da laje */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1024, height: 1536, transform: `rotate(${inc.toFixed(3)}deg)`, transformOrigin: `${LAJE.x0}px ${LAJE.y1}px` }}>
        {laje > 0 ? <div style={{ position: "absolute", left: LAJE.x0 - 30, top: LAJE.y1 - 4, width: LAJE.x1 - LAJE.x0 + 60, height: 34, borderRadius: "50%", opacity: laje,
          background: "radial-gradient(ellipse, rgba(10,6,2,.7), rgba(10,6,2,0) 70%)" }} /> : null}
        {laje > 0 ? <div style={{ position: "absolute", left: LAJE.x0 - 7, top: LAJE.y0 - 7, width: LAJE.x1 - LAJE.x0 + 14, height: LAJE.y1 - LAJE.y0 + 14, opacity: 0.9 * laje,
          background: "#140d07", borderRadius: 4 }} /> : null}
        {pal ? <div style={{ position: "absolute", left: PORAO.x0 - 7, top: RUA - 2, width: PORAO.x1 - PORAO.x0 + 14, height: LAJE.y0 - RUA + 4, background: "#140d07", opacity: 0.9 }} /> : null}
        {laje > 0 ? <div style={{ position: "absolute", left: LAJE.x0, top: LAJE.y0, width: LAJE.x1 - LAJE.x0, height: LAJE.y1 - LAJE.y0, opacity: laje, boxSizing: "border-box",
          background: "radial-gradient(circle at 50% 50%, #2c2f33 0 3.2px, transparent 3.8px) 0 0 / 18px 28px, linear-gradient(#9a9c9b, #7d807f)", border: "3px solid #2a2b2c" }} /> : null}
        {pal ? (
          <>
            <div style={{ position: "absolute", left: PORAO.x0, top: PORAO.y0 + dy, width: PORAO.x1 - PORAO.x0, height: PORAO.y1 - PORAO.y0, boxSizing: "border-box",
              background: "repeating-linear-gradient(0deg, rgba(60,50,40,.35) 0 2px, transparent 2px 11px), linear-gradient(#c9c1b2, #a79f90)", border: "3px solid #3b342c" }} />
            <Img src={img("obj-palacio")} maxRetries={10} style={{ position: "absolute", left: PX0 - PALW / 2, top: PAL_TOP + dy, width: PALW, height: PALH }} />
          </>
        ) : null}
      </div>
      {t >= 54.1 && t <= 56.4 ? (
        <svg width={1024} height={1536} style={{ position: "absolute", left: 0, top: 0, opacity: clamp((t - 54.1) / 0.2) * (1 - lin(t, 56.1, 56.4)) }}>
          <line x1={PX0} y1={PAL_TOP - 40} x2={PX0} y2={LAJE.y1 + 2} stroke="#1e1818" strokeWidth={8} strokeDasharray="14 10" />
          <line x1={PX0} y1={PAL_TOP - 40} x2={PX0} y2={LAJE.y1 + 2} stroke="#ffffff" strokeWidth={4} strokeDasharray="14 10" />
        </svg>
      ) : null}
      {muro ? MURO.map((x, i) => (
        <div key={i} style={{ position: "absolute", left: x - 6, top: RUA - 14, width: 12, height: 240, boxSizing: "border-box", border: "1.5px solid #111",
          background: "repeating-linear-gradient(0deg, rgba(0,0,0,.25) 0 2px, transparent 2px 14px), linear-gradient(90deg, #2b2f33, #7a8087 50%, #2b2f33)" }} />
      )) : null}
      {AGU.map((x, i) => {
        const a = AGU_T[i];
        if (t < a) return null;
        const w = (AGU_PH * 579) / 1443, top = AGU_PONTA - AGU_PH - 420 * (1 - outC(lin(t, a, a + 0.5)));
        return <Img key={i} src={img("obj-aguja")} maxRetries={10} style={{ position: "absolute", left: x - w * 0.2, top, width: w, height: AGU_PH }} />;
      })}
      {t >= 67.4 ? (
        <svg width={1024} height={1536} style={{ position: "absolute", left: 0, top: 0, opacity: clamp((t - 67.4) / 0.25) }}>
          <path d={MANG} stroke="#1a1a1a" strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d={MANG} stroke="#4a4a48" strokeWidth={3.5} fill="none" strokeLinecap="round" />
        </svg>
      ) : null}
      {setas > 0 ? (
        <svg width={1024} height={1536} style={{ position: "absolute", left: 0, top: 0 }}>
          {[PX0 - 95, PX0, PX0 + 95].map((x, i) => <Seta key={i} x={x} y0={PAL_TOP - 92} y1={PAL_TOP - 8} w={22} dy={7 * Math.sin((t - 46.65) * 11 + i * 0.9)} o={setas} />)}
        </svg>
      ) : null}
      <Exposicao t={t} />
    </div>
  );
};
// os números e as cotas do corte (na frente de Boari, nunca embaixo dele)
const CorteTxt: React.FC = () => (
  <>
    <Cota a={[726, RUA]} b={[726, LAJE.y0]} t0={44.52} t1={45.75} txt="2,5 M" cor={OURO} fs={36} lado="e" />
    <Conta x={PX0} y={PAL_TOP - 128} fs={72} n={75000} suf=" T" cor="#ffffff" t0={47.08} t1={47.62} fim={48.2} />
    <Texto x={460} y={LAJE.y1 + 168} fs={36} txt="CONVENTO" cor="#dfe9f2" t0={57.85} t1={61.2} />
    <Cota a={[716, RUA]} b={[716, AGU_PONTA]} t0={67.19} t1={69.15} txt="9 M" cor={OURO} fs={34} lado="d" />
  </>
);
const corteL = (extra: Partial<Layer> = {}): Layer[] => [camada(COR, 13.97, <Corte />, extra), camada(COR, 13.9, <CorteTxt />, extra)];
const CorteNaFoto: React.FC<{ children?: React.ReactNode }> = ({ children }) => <><Corte /><CorteTxt />{children}</>;
// enquadramento do corte com o alto do quadro na pintura y0 (a cidade): ampliação m, centro x px
const kc = (px: number, py: number, m: number): Cam => ver(COR, [px, py], 14, m);
const BO: Pc = { src: "boari-mira", px: 250, py: RUA + 1, ph: 285, d: 13.95 }; // Boari na rua, à esquerda: ≈ 23% da altura
const boNaFoto = (src: string, flip?: boolean) => <PecaSombra p={varPc(BO, [0, src, flip])} />;

// =====================================================================================================================
// C1 · 34,833 → 37,167 · «Pero la ciudad está sobre el lodo de un lago antiguo.»
// =====================================================================================================================
const BO1: Pc = { src: "boari-senala-2", px: 300, py: 1300, ph: 210, d: 5.95, flip: true }; // na obra, ao abrir O1
const AVU: Pc = { src: "obrero-mira-b", px: 468, py: 1300, ph: 200, d: 5.96 }; // operário avulso que vê a viga chegar
const W_O1 = iris(COR, [PX0, 960], 13.9, 300, 36.55, T1 - 2 * U, OBR, <><PecaSombra p={varPc(BO1, [0, "boari-senala-2", true])} /><PecaSombra p={AVU} /></>);
const K1A = kc(500, 700, 1.0), K1B = kc(480, 760, 1.12);
const CAM_C1: Key[] = [KV(T_B, [0, 0, 0]), KV(35.02, [0, 0, 0]),
  KV(35.75, K1A, 0, "io"),                                      // sobe: a cidade e Boari na rua («ciudad»)
  KV(36.3, kc(492, 720, 1.05), 0, "l"),                            // «lodo de un lago antiguo»: o brilho da água
  KV(36.72, K1B, 0, "io"),
  ...mergulho(36.78, T1 - 2 * U, K1B, W_O1)];
const sC1: Shot = { a: T_B, b: T1, fade: 0, focus: 14, linhas: false,
  layers: [FONT, ...fatias(COR), ...corteL(),
    ...pessoa(COR, BO, [[35.13, "boari-mira"], [36.21, "boari-mira-b"]], T1, { mv: (t: number): Mv => ({ o: clamp((t - 35.13) / 0.15), s: 0.88 + 0.12 * outC(lin(t, 35.13, 35.35)) }) }),
    W_O1.layer],
  cam: CAM_C1 };

// =====================================================================================================================
// O1 · 37,167 → 41,933 · «Para repartir el peso, Boari puso todo el edificio sobre una sola plancha de acero y concreto,»
// =====================================================================================================================
const OV: Pc = { src: "obreros-viga", px: 1030, py: 1302, ph: 185, d: 5.96 };
const W_C2 = iris(OBR, [520, 1340], 5.9, 300, 41.28, T2 - 2 * U, COR, <CorteNaFoto>{boNaFoto("boari-mira-b")}</CorteNaFoto>);
const KO1C: Cam = ver(OBR, [472, 1058], 5.95, 1.3);
const CAM_O1: Key[] = [KV(T1, [0, 0, 0]),
  KV(38.2, ver(OBR, [380, 1168], 5.95, 1.7), 0, "io"),          // «Boari»: ele, apontando
  KV(39.3, ver(OBR, [388, 1170], 5.95, 1.72), 0, "l"),
  KV(40.2, ver(OBR, [690, 1168], 5.95, 1.7), 0, "io"),          // os operários chegam com a viga
  KV(41.05, KO1C, 0, "io"),                                      // «una sola plancha»: a grade inteira
  ...mergulho(41.3, T2 - 2 * U, KO1C, W_C2)];
const sO1: Shot = { a: T1, b: T2, fade: 0, focus: 6.5, linhas: false, desf: desf(T1),
  layers: [FONT, ...fatias(OBR),
    ...pessoa(OBR, BO1, [[T1, "boari-senala-2", true], [38.24, "boari-senala-1"], [39.09, "boari-senala-2", true], [40.38, "boari-senala-1"]], T2, { mv: some(41.3) }),
    ...pessoa(OBR, AVU, [[T1, "obrero-mira-b"], [38.9, "obrero-mira"], [40.6, "obrero-mira-b"]], T2, { mv: some(41.3) }),
    Gente(OBR, OV, { from: 38.6, life: 0.4, mv: mvs(anda(38.6, 40.8, -dP(OBR, 410), 7), some(41.3)) }),
    W_C2.layer],
  cam: CAM_O1 };

// =====================================================================================================================
// C2 · 41,933 → 48,767 · «más grande que una cancha de futbol, enterrada a solo dos metros y medio. Encima iban a ir más de
// setenta y cinco mil toneladas.»
// =====================================================================================================================
const BN: Pc = { src: "boari-nivel-2", px: 330, py: 1370, ph: 210, d: 5.95 }; // na rua de 1906, ao abrir O2
const NIV = (v: Var) => varPc(BN, v, 0.76);
const W_O2 = iris(COR, [PX0, 960], 13.9, 300, 48.12, T3 - 2 * U, C10, <PecaSombra p={NIV([0, "boari-nivel-2"])} />);
const K2P = kc(505, 640, 1.02), K2F = kc(510, 650, 1.05);
const CAM_C2: Key[] = [KV(T2, [0, 0, 0]),
  KV(42.5, kc(500, 690, 1.0), 0, "io"),                         // Boari à esquerda, a laje num cartão no céu
  KV(43.8, kc(505, 688, 1.03), 0, "l"),                            // a cancha por cima
  KV(44.45, kc(470, 720, 1.18), 0, "io"),                           // «enterrada»: a laje no lugar, a cota 2,5 M
  KV(45.6, kc(472, 718, 1.2), 0, "l"),
  KV(46.25, K2P, 0, "io"),                                      // «Encima»: o palácio desce
  KV(47.9, K2F, 0, "l"),
  ...mergulho(48.32, T3 - 2 * U, K2F, W_O2)];
const sC2: Shot = { a: T2, b: T3, fade: 0, focus: 14, hits: [47.83], flash: [], linhas: false,
  layers: [FONT, ...fatias(COR), ...corteL(),
    ...pessoa(COR, BO, [[T2, "boari-mira-b"], [42.71, "boari-mira"], [43.84, "boari-senala-2", true], [45.77, "boari-senala-1"]], T3),
    W_O2.layer],
  cam: CAM_C2 };

// =====================================================================================================================
// O2 · 48,767 → 52,467 · «A los seis meses, la plancha ya había bajado siete centímetros.» Boari com o nível na rua; a vista
// da luneta (em código): a régua presa à base do prédio desce 7 cm.
// =====================================================================================================================
const SIETE = 51.09;
const LUN_C: V2 = [548, 1062], LUN_S = 150; // a vista da luneta, em px da pintura (d 5,9)
const Luneta: React.FC<{ w: number }> = ({ w }) => {
  const t = useNow(), e = 0.5 + 0.5 * outBack((t - 49.95) / 0.3), dy = 0.12 * w * io(lin(t, SIETE - 0.25, SIETE + 0.2)), R = w / 2;
  const marcas = Array.from({ length: 9 }, (_, i) => i);
  return (
    <div style={{ width: w, height: w, position: "relative", transform: `scale(${e})`, opacity: clamp((t - 49.95) / 0.12) }}>
      <div style={{ position: "absolute", inset: -w * 0.07, borderRadius: "50%", background: "#1e1818", boxShadow: "0 8px 20px rgba(0,0,0,.5)" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", overflow: "hidden", background: "radial-gradient(circle, #efe6cf 55%, #c9bc9b)" }}>
        <div style={{ position: "absolute", left: R - w * 0.07, top: -w * 0.3 + dy, width: w * 0.14, height: w * 1.6 }}>
          {marcas.map((i) => <div key={i} style={{ position: "absolute", left: 0, top: (i * w * 1.6) / 9, width: "100%", height: (w * 1.6) / 18 + 0.5,
            background: i % 2 ? "#f6f2e8" : "#c8312a" }} />)}
          <div style={{ position: "absolute", inset: 0, border: `${w * 0.012}px solid #3a2a20` }} />
        </div>
        <div style={{ position: "absolute", left: 0, top: R - 1, width: w, height: 2.5, background: "rgba(20,20,20,.8)" }} />
        <div style={{ position: "absolute", left: R - 1, top: 0, width: 2.5, height: w, background: "rgba(20,20,20,.8)" }} />
        <div style={{ position: "absolute", left: R - w * 0.24, top: R - w * 0.02 - 2, width: w * 0.48, height: w * 0.04, background: OURO, opacity: clamp((t - 50.3) / 0.2),
          boxShadow: "0 0 0 2px #1e1818" }} />
        {t >= SIETE ? <div style={{ position: "absolute", left: R - w * 0.24, top: R - w * 0.02 - 2 + dy, width: w * 0.48, height: w * 0.04, background: CINZA,
          boxShadow: "0 0 0 2px #1e1818" }} /> : null}
      </div>
    </div>
  );
};
const W_C3 = (de: Cam) => irisRaio(C10, LUN_C, 5.9, de, 300, 51.92, T4 - 2 * U, COR, <CorteNaFoto>{boNaFoto("boari-mira")}</CorteNaFoto>);
const KO2: Cam = ver(C10, [470, 1190], 5.95, 1.8);
const P_C3 = W_C3(KO2);
const CAM_O2: Key[] = [KV(T3, [0, 0, 0]),
  KV(49.75, KO2, 0, "io"),                                       // Boari e o nível de perto
  KV(51.0, ver(C10, [474, 1189], 5.95, 1.82), 0, "l"),
  KV(51.8, KO2, 0, "l"),
  ...mergulho(52.05, T4 - 2 * U, KO2, P_C3)];
// a régua e a linha de mira na pintura (d 5,92): «7 CM» cinza ao lado da vista da luneta, longe de Boari
const O2Txt: React.FC = () => (
  <Texto x={LUN_C[0]} y={LUN_C[1] + 104} fs={42} txt="7 CM" cor={CINZA} t0={SIETE} t1={T4} />
);
const sO2: Shot = { a: T3, b: T4, fade: 0, focus: 6.5, linhas: false, desf: desf(T3),
  layers: [FONT, ...fatias(C10),
    ...pessoa(C10, BN, [[T3, "boari-nivel-2"], [49.92, "boari-nivel-1", false, 0.66]], T4, { mv: some(52.15) }, 0.76),
    Hc(C10, (w) => <Luneta w={w} />, LUN_C, 5.9, LUN_S, LUN_S, { from: 49.95 }),
    camada(C10, 5.89, <O2Txt />),
    P_C3.layer],
  cam: CAM_O2 };

// =====================================================================================================================
// C3 · 52,467 → 61,200 · «Y en 1907, el edificio empezó a inclinarse. Debajo de una mitad del edificio había estado un
// convento, y el lodo ya estaba apretado. Debajo de la otra, no.»
// =====================================================================================================================
// a parede de chapas de aço que cai na lente (bate às 61,12 e cobre o corte seco de T5) e sai por baixo até 61,30
const CH_IN = 60.98, CH_BATE = 61.12, CH_SAI = 61.31;
const Muralha: React.FC = () => {
  const t = useNow();
  if (t < CH_IN || t > CH_SAI) return null;
  const y = t < CH_BATE ? -3100 * (1 - Math.pow(lin(t, CH_IN, CH_BATE), 2)) - 40 * (1 - lin(t, CH_IN, CH_BATE)) : t < T5 + 0.02 ? 0 : 2000 * Math.pow(lin(t, T5 + 0.02, CH_SAI), 1.6);
  return (
    <div style={{ width: 1080, height: 1920, position: "relative", overflow: "hidden" }}>
      {[-1, 0, 1].map((k) => <Img key={k} src={img("obj-chapa")} maxRetries={10} style={{ position: "absolute", left: 540 + k * 430 - 425, top: y - 600 + (k + 1) * 30,
        width: 850, height: 3187, filter: "brightness(.92)" }} />)}
    </div>
  );
};
const KC3A = kc(500, 700, 1.02), KC3B = kc(495, 720, 1.08), KC3C = kc(480, 780, 1.15);
const CAM_C3: Key[] = [KV(T4, [0, 0, 0]),
  KV(53.05, KC3A, 0, "io"),                                      // «1907»: Boari à esquerda, o prédio à direita, a pílula no meio
  KV(54.25, kc(502, 698, 1.03), 0, "l"),
  KV(54.85, KC3B, 0, "io"),                                      // «inclinarse»: o prédio no meio, inclinando
  KV(55.8, kc(497, 722, 1.09), 0, "l"),
  KV(56.5, KC3C, 0, "io"),                                       // «una mitad»: o lodo sob a metade esquerda, o convento
  KV(59.6, kc(482, 782, 1.17), 0, "l"),
  KV(60.25, kc(505, 770, 1.12), 0, "io"),                            // «la otra»: a metade direita
  KV(61.2, kc(507, 772, 1.14), 0, "l")];
const sC3: Shot = { a: T4, b: T5, fade: 0, focus: 14, hits: [54.7], flash: [], linhas: false,
  layers: [FONT, ...fatias(COR), ...corteL(),
    ...pessoa(COR, BO, [[T4, "boari-mira"], [53.0, "boari-mira-b"], [54.7, "boari-mira-c"], [55.3, "boari-senala-1"], [56.45, "boari-senala-2", true], [58.36, "boari-senala-1"], [60.36, "boari-mira-b"]], T5),
    tela(CAM_C3, 5.5, <Muralha />, { from: CH_IN })],
  cam: CAM_C3 };

// =====================================================================================================================
// CH · 61,200 → 65,500 · «Boari mandó clavar una pared de acero alrededor, a tres metros del edificio. No bastó.»
// Junto da coluna grande da obra (a estrutura do prédio): o operário crava a chapa; a fileira de chapas; cota «3 M».
// CURTIR (61,3–64,3): nada de importante de 10% a 28% da altura.
// =====================================================================================================================
const BOMBA: Pc = { src: "obrero-bomba-1", px: 846, py: RUA + 1, ph: 230, d: 13.95, flip: true }; // na rua, fora da parede direita
const GOLPES = [61.72, 62.22, 62.72, 63.22, 63.72, 64.22];
const WK: Pc = { src: "obrero-martillo-1", px: 400, py: 1300, ph: 205, d: 5.95, flip: true }; // à direita da chapa: a cota fica livre
const WK2 = varPc(WK, [0, "obrero-martillo-2"]);
const CH_W = 34, CHX = WK2.px - (0.86 - 0.5) * largura(WK2) - CH_W / 2; // a chapa sob a cabeça do martelo
const COL_X = 152; // face direita da coluna grande (a linha do prédio)
const chapaFora = (t: number) => 36 - 5 * GOLPES.filter((g) => t >= g).length; // px acima do chão: desce a cada golpe
const Cravar: React.FC = () => {
  const t = useNow(), fora = chapaFora(t), chao = 1300, hCh = (CH_W * 1462) / 390;
  return (
    <>
      <svg width={1024} height={1536} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {[COL_X, CHX + CH_W / 2].map((x, i) => <g key={i}><line x1={x} y1={i ? 1236 : 1095} x2={x} y2={i ? chao - 40 : chao + 4} stroke="#1e1818" strokeWidth={7} strokeDasharray="12 9" /><line x1={x} y1={i ? 1236 : 1095} x2={x} y2={i ? chao - 40 : chao + 4} stroke={OURO} strokeWidth={3.5} strokeDasharray="12 9" /></g>)}
        {Array.from({ length: 11 }, (_, i) => CHX + CH_W * 0.6 + i * 31).map((x, i) => (
          <g key={i}><rect x={x} y={chao - 7} width={30} height={9} fill="#4b5258" stroke="#15181a" strokeWidth={2} /><line x1={x + 15} y1={chao - 7} x2={x + 15} y2={chao + 2} stroke="#7d858c" strokeWidth={2} /></g>
        ))}
        <ellipse cx={CHX + CH_W / 2} cy={chao + 1} rx={CH_W * 0.9} ry={5} fill="rgba(15,10,5,.45)" />
      </svg>
      <div style={{ position: "absolute", left: CHX, top: chao - fora, width: CH_W, height: fora, overflow: "hidden" }}>
        <Img src={img("obj-chapa")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: CH_W, height: hCh }} />
      </div>
      <Cota a={[COL_X, 1236]} b={[CHX + CH_W / 2, 1236]} t0={63.44} t1={64.45} txt="3 M" cor={OURO} fs={34} />
    </>
  );
};
const NoBasto: React.FC = () => <div style={{ position: "absolute", left: 120, top: 650 }}><Stamp txt="NO BASTÓ" from={64.79} rot={-8} w={840} h={260} /></div>;
const KCH1: Cam = ver(OBR, [322, 1168], 5.95, 1.7), KCH2: Cam = ver(OBR, [480, 1060], 5.95, 1.32), KCH3: Cam = ver(OBR, [370, 1095], 5.95, 1.4);
const KCH4: Cam = ver(OBR, [440, 1118], 5.95, 1.5);
const P_C4 = irisRaio(OBR, [CHX + CH_W / 2, 1300], 5.95, KCH4, 260, 64.95, T6 - 2 * U, COR,
  <CorteNaFoto>{boNaFoto("boari-senala-2", true)}<PecaSombra p={varPc(BOMBA, [0, "obrero-bomba-1", true])} /></CorteNaFoto>);
const CAM_CH: Key[] = [KV(T5, KCH1),
  KV(62.0, ver(OBR, [326, 1170], 5.95, 1.72), 0, "l"),           // o operário crava a chapa
  KV(62.75, KCH2, 0, "io"),                                     // «alrededor»: Boari aponta, a fileira de chapas
  KV(63.3, ver(OBR, [474, 1062], 5.95, 1.33), 0, "l"),
  KV(63.85, KCH3, 0, "io"),                                     // «tres metros»: da coluna à chapa
  KV(64.6, KCH4, 0, "io"),                                      // «No bastó»
  ...mergulho(65.1, T6 - 2 * U, KCH4, P_C4)];
const BCH: Pc = { src: "boari-senala-1", px: 530, py: 1305, ph: 230, d: 5.94, flip: true };
const sCH: Shot = { a: T5, b: T6, fade: 0, focus: 6.5, hits: [64.79], flash: [64.79], linhas: false,
  layers: [FONT, ...fatias(OBR),
    camada(OBR, 5.965, <Cravar />),
    ...pessoa(OBR, WK, [...golpes("obrero-martillo-1", "obrero-martillo-2", T5, GOLPES, 0.2), [64.79, "obrero-mira-b"]], T6, { mv: some(65.02) }),
    ...pessoa(OBR, BCH, [[T5, "boari-senala-1", true], [62.79, "boari-senala-2"], [63.44, "boari-senala-1", true], [64.99, "boari-mira-b"]], T6, { mv: some(65.02) }),
    tela(CAM_CH, 5.5, <NoBasto />, { from: 64.79, to: 65.3 }), // o carimbo, preso à tela, some antes do mergulho
    tela(CAM_CH, 5.5, <Muralha />, { to: CH_SAI }),
    P_C4.layer],
  cam: CAM_CH };

// =====================================================================================================================
// C4 · 65,500 → 69,700 · «Desde 1910, con agujas de nueve metros, le inyectaron cemento y cal por debajo.»
// =====================================================================================================================
const BF: Pc = { src: "boari-mira", px: 300, py: 1330, ph: 215, d: 5.95 }; // na festa, ao abrir FI
const OF: Pc = { src: "obrero-mira", px: 480, py: 1322, ph: 212, d: 5.95 };
const FiestaNaFoto: React.FC = () => <><PecaSombra p={varPc(BF, [0, "boari-mira"])} /><PecaSombra p={varPc(OF, [0, "obrero-mira"])} /></>;
const W_FI = iris(COR, [PX0, LAJE.y1 + 45], 13.9, 300, 69.05, T7 - 2 * U, FIE, <FiestaNaFoto />);
const KC4: Cam = kc(545, 700, 0.95), KC4F: Cam = kc(545, 722, 0.98);
const CAM_C4: Key[] = [KV(T6, [0, 0, 0]),
  KV(66.15, KC4, 0, "io"),                                      // sobe: as paredes de aço a 3 m, Boari, o operário na bomba
  KV(66.7, kc(545, 702, 0.96), 0, "l"),
  KV(67.3, kc(490, 740, 1.1), 0, "io"),                           // «agujas de nueve metros»
  KV(67.9, kc(492, 742, 1.11), 0, "l"),
  KV(68.5, kc(545, 720, 0.97), 0, "io"),                            // «inyectaron»: a bomba e a calda
  KV(69.1, KC4F, 0, "l"),
  ...mergulho(69.22, T7 - 2 * U, KC4F, W_FI)];
const sC4: Shot = { a: T6, b: T7, fade: 0, focus: 14, linhas: false,
  layers: [FONT, ...fatias(COR), ...corteL(),
    ...pessoa(COR, BO, [[T6, "boari-senala-2", true], [66.76, "boari-senala-1"], [68.32, "boari-mira"]], T7),
    ...pessoa(COR, BOMBA, [[T6, "obrero-bomba-1", true], ...Array.from({ length: 5 }, (_, i) => [[67.96 + i * 0.34, "obrero-bomba-2", true], [68.13 + i * 0.34, "obrero-bomba-1", true]] as Var[]).flat()], T7),
    W_FI.layer],
  cam: CAM_C4 };

// =====================================================================================================================
// FI · 69,700 → 74,100 · «Llegó la gran fiesta de 1910, y el teatro seguía con la cúpula en puros fierros.»
// =====================================================================================================================
const FOGOS: [number, number, number, string][] = [[69.95, 300, 230, OURO], [70.5, 760, 170, "#ff5a4a"], [71.05, 540, 330, "#6fe07a"], [71.6, 860, 280, "#ffffff"],
  [72.2, 380, 140, OURO], [72.8, 680, 250, "#ff5a4a"], [73.35, 240, 320, "#ffffff"]];
const Fogos: React.FC = () => {
  const t = useNow();
  return (
    <svg width={1024} height={1536} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {FOGOS.map(([a, x, y, cor], i) => {
        const sobe = lin(t, a - 0.35, a), p = lin(t, a, a + 1.0);
        if (t < a - 0.35 || p >= 1) return null;
        if (t < a) return <line key={i} x1={x} y1={y + 260 * (1 - sobe) + 30} x2={x} y2={y + 260 * (1 - sobe)} stroke={cor} strokeWidth={4} strokeLinecap="round" opacity={0.9} />;
        const r = 95 * outC(p), o = 1 - p;
        return (
          <g key={i} opacity={o}>
            <circle cx={x} cy={y} r={r * 0.5} fill={cor} opacity={0.18 * (1 - p)} />
            {Array.from({ length: 16 }, (_, k) => { const an = (k / 16) * 6.283 + i, cx = x + Math.cos(an) * r, cy = y + Math.sin(an) * r + 40 * p * p;
              return <line key={k} x1={x + Math.cos(an) * r * 0.55} y1={y + Math.sin(an) * r * 0.55 + 30 * p * p} x2={cx} y2={cy} stroke={cor} strokeWidth={5 * (1 - 0.5 * p)} strokeLinecap="round" />; })}
          </g>
        );
      })}
    </svg>
  );
};
const KFI3: Cam = ver(FIE, [420, 1150], 5.95, 1.7);
const P_VE = irisRaio(FIE, [715, 1150], 15.46, KFI3, 300, 73.45, T8 - 2 * U, VES, <VeNaFoto />);
const CAM_FI: Key[] = [KV(T7, [0, 0, 0]),
  KV(70.75, ver(FIE, [560, 620], 15.46, 1.12), 0, "io"),        // «la gran fiesta»: a cúpula e os fogos
  KV(71.35, ver(FIE, [548, 630], 15.46, 1.14), 0, "l"),
  KV(72.0, ver(FIE, [470, 640], 15.46, 1.16), 0, "io"),         // cartão no alto à esquerda: a cúpula à direita
  KV(72.65, ver(FIE, [474, 650], 15.46, 1.17), 0, "l"),
  KV(73.3, KFI3, 0, "io"),                                      // «cúpula en puros fierros»: os dois olhando para cima
  ...mergulho(73.62, T8 - 2 * U, KFI3, P_VE)];
const sFI: Shot = { a: T7, b: T8, fade: 0, focus: 7, linhas: false, desf: desf(T7),
  layers: [FONT, ...fatias(FIE),
    camada(FIE, 39, <Fogos />),
    ...pessoa(FIE, BF, [[T7, "boari-mira"], [71.74, "boari-mira-c"], [73.49, "boari-mira-b"]], T8, { mv: some(73.7) }),
    ...pessoa(FIE, OF, [[T7, "obrero-mira"], [72.71, "obrero-mira-b"]], T8, { mv: some(73.7) }),
    P_VE.layer],
  cam: CAM_FI };

// =====================================================================================================================
// VE · 74,100 → 80,200 · «Al año siguiente llegó de Nueva York el telón: un millón de cuadritos de vidrio. Veintidós
// toneladas más.» → mergulho no vidro do telão → cen-corte vazio (costura B → C)
// =====================================================================================================================
const TEL = { x: 450, base: 1290, w: 440 }, TEL_H = (TEL.w * 932) / 1282, TEL_TOP = TEL.base - TEL_H;
const CAIXA: Pc = { src: "obj-caja", px: 268, py: 1335, ph: 145, d: 5.92, base: true };
const BV: Pc = { src: "boari-senala-2", px: 728, py: 1318, ph: 255, d: 5.93 };
const LUZ_A = 75.98, LUZ_B = 77.9, VEINTE = 78.45;
const CEL = Array.from({ length: 22 * 15 }, (_, i) => { const cx = i % 22, cy = Math.floor(i / 22); return { cx, cy, thr: (cx / 22) * 0.55 + ((14 - cy) / 15) * 0.3 + r01(i, 3) * 0.15 }; });
const Telon: React.FC = () => {
  const t = useNow(), p = lin(t, LUZ_A, LUZ_B), x0 = TEL.x - TEL.w / 2;
  // área do mosaico dentro da moldura (fração da imagem)
  const mx0 = 0.065, mx1 = 0.935, my0 = 0.045, my1 = 0.975, cw = ((mx1 - mx0) * TEL.w) / 22, ch = ((my1 - my0) * TEL_H) / 15;
  return (
    <>
      <div style={{ position: "absolute", left: x0 - 10, top: TEL.base - 14, width: TEL.w + 20, height: 26, borderRadius: "50%",
        background: "radial-gradient(ellipse, rgba(12,8,4,.6), rgba(12,8,4,0) 70%)" }} />
      <Img src={img("obj-telon")} maxRetries={10} style={{ position: "absolute", left: x0, top: TEL_TOP, width: TEL.w, height: TEL_H }} />
      <svg width={1024} height={1536} style={{ position: "absolute", left: 0, top: 0 }}>
        {CEL.map((c, i) => {
          const o = 0.88 * (1 - clamp((p - c.thr) / 0.05));
          return o > 0.01 ? <rect key={i} x={x0 + mx0 * TEL.w + c.cx * cw - 0.3} y={TEL_TOP + my0 * TEL_H + c.cy * ch - 0.3} width={cw + 0.6} height={ch + 0.6} fill={`rgba(14,12,20,${o})`} /> : null;
        })}
        {CEL.map((c, i) => {
          const g = Math.exp(-Math.pow((p - c.thr) / 0.03, 2));
          return g > 0.05 ? <rect key={`g${i}`} x={x0 + mx0 * TEL.w + c.cx * cw} y={TEL_TOP + my0 * TEL_H + c.cy * ch} width={cw} height={ch} fill="#fff6d0" opacity={0.75 * g} /> : null;
        })}
      </svg>
    </>
  );
};
const VeTxt: React.FC = () => {
  const t = useNow(), sa = t >= VEINTE ? clamp((t - VEINTE) / 0.12) : 0, dy = 10 * Math.sin((t - VEINTE) * 9);
  return (
    <>
      <Conta x={TEL.x} y={TEL_TOP - 58} fs={64} n={1000000} cor={OURO} t0={76.54} t1={77.0} fim={78.25} />
      {sa > 0 ? (
        <>
          <svg width={1024} height={1536} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <Seta x={TEL.x} y0={TEL_TOP - 175} y1={TEL_TOP - 18} w={34} dy={dy * (1 - lin(t, 79.0, 79.4))} o={sa} />
          </svg>
          <Texto x={TEL.x + 70} y={TEL_TOP - 110} fs={64} txt="+22 T" cor={VERMELHO} t0={VEINTE} al="l" />
        </>
      ) : null}
    </>
  );
};
function VeNaFoto() { return <><Telon /><PecaSombra p={CAIXA} /><PecaSombra p={varPc(BV, [0, "boari-senala-2"])} /></>; }
const KVE3: Cam = ver(VES, [505, 1005], 5.92, 1.18);
const W_C = irisRaio(VES, [TEL.x, TEL.base - TEL_H * 0.5], 5.92, KVE3, 330, 79.35, T_C - 2 * U, COR);
const CAM_VE: Key[] = [KV(T8, [0, 0, 0]),
  KV(75.1, ver(VES, [470, 998], 5.92, 1.15), 0, "io"),         // «llegó de Nueva York»: o caixote chega
  KV(75.85, ver(VES, [476, 996], 5.92, 1.16), 0, "l"),
  KV(76.5, ver(VES, [512, 1000], 5.92, 1.18), 0, "io"),          // «el telón»: acende quadradinho por quadradinho
  KV(78.0, ver(VES, [515, 998], 5.92, 1.2), 0, "l"),
  KV(78.55, ver(VES, [515, 985], 5.92, 1.2), 0, "o"),           // «Veintidós»: a seta de peso
  KV(79.05, KVE3, 0, "io"),
  ...mergulho(79.5, T_C - 2 * U, KVE3, W_C)];
const sVE: Shot = { a: T8, b: T_C, fade: 0, focus: 6.5, hits: [VEINTE], flash: [], linhas: false, desf: desf(T8),
  layers: [FONT, ...fatias(VES),
    camada(VES, 5.94, <Telon />),
    L(VES, CAIXA, { shadow: true, mv: mvs((t) => ({ dx: -dP(VES, 360) * (1 - outC(lin(t, 74.95, 75.38))), dy: -dP(VES, 4) * bump(t, 75.4, 0.05) }), some(79.55)) }),
    ...pessoa(VES, BV, [[T8, "boari-senala-2"], [75.9, "boari-mira"], [77.5, "boari-senala-1", true], [VEINTE, "boari-mira-c"]], T_C, { mv: some(79.55) }),
    camada(VES, 5.88, <VeTxt />),
    W_C.layer],
  cam: CAM_VE };

export const SHOTS_B: Shot[] = [sC1, sO1, sC2, sO2, sC3, sCH, sC4, sFI, sVE];
export const CARTOES_B: Cartao[] = [
  { src: "obra-1910", a: 71.4, b: 74.0, w: 620, titulo: "FOTO REAL · 1910", rot: 2, lado: "e" }, // a cúpula só de ferro
];
// um rótulo por batida (só o que a voz diz), nunca dois juntos; nada na pílula dentro de CURTIR nem junto do cartão
export const ROTULOS_B: Rotulo[] = [
  { a: 36.25, b: 37.75, txt: "UN LAGO ANTIGUO", cor: "cinza" },
  { a: 39.85, b: 41.75, txt: "UNA SOLA PLANCHA", cor: "ouro" },
  { a: 42.15, b: 43.8, txt: "MÁS QUE UNA CANCHA", cor: "ouro" },
  { a: 48.95, b: 50.65, txt: "A LOS 6 MESES" },
  { a: 52.75, b: 54.3, txt: "1907" },
  { a: 69.95, b: 71.38, txt: "LA FIESTA DE 1910" },
  { a: 75.15, b: 76.5, txt: "DE NUEVA YORK", cor: "branco" },
];
export const SHOTS = SHOTS_B; // para o confere.ts
