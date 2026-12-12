// Trecho 5 do ep. 4 («What If You Were Born With Infinite IQ?»), 129,338 → 189,14 s da voz v2 (falas b11–b19): QI sem
// músculo, o Moose, o anel do pediatra e os presentes (8 meses → 4 anos). Plano: videos/quiet-armor-camadas/ep4/PLANO.md § 5.
//   S1  129,34 → 140,30  a sala: «você» entra seco no tapete; o passo desenhado em ciano («THEORY ✓») treme e desmonta;
//                        anel nas pernas, «BREAD» (impacto 135,96); o Moose cruza a sala e para perto do sofá («100 LB»,
//                        «LEGS ✓»); a câmera atravessa o vão do fundo, onde a cozinha já aparece
//   K1  140,30 → 144,50  a cozinha: anel no vedante da geladeira no «pop»; o Moose entra correndo e para nela (00:02.8);
//                        a câmera desce ao chão
//   S2  144,35 → 148,80  casando o chão: a sala, «você» de barriga segurando a coleira (câmera parada); «Pop»: ondas pelo
//                        vão; o par sai arrastado para a direita e a câmera atravessa o vão de novo
//   K2  148,80 → 152,90  a cozinha: o par entra pela esquerda; «sliding» (impacto 150,32) desliza até a geladeira; o rosto
//                        seco no chão; o Moose cruza a lente e cobre o quadro (DAY 244 → 366)
//   C   152,90 → 179,30  o consultório: bebê na maca, pediatra lendo a ficha, chaves na mesa e casaco no gancho desde o
//                        1º quadro; balões; olho; «NO RING»; «×6» no canto do olho; «CLINK»; «KEYS» com ≠; o bebê aponta a
//                        porta (impacto 174,42); o médico acha o anel; «Wait» (impacto 178,02); a câmera entra na cabeça preta
//   A   179,30 → 189,14  casando a cabeça: o rosto de «você» aos 4 anos abre na festa (DAY 1,461); o que há em cada presente
//                        em ciano (BLOCKS, SOCKS, DINO, BOOK); o bolo de 4 velas; ⏸ braços cruzados; mergulho na vidraça
//                        da esquerda, onde já está a sala do 4º ano (DAY 1,461 → 3,287)
// Os quatro cenários novos entram como FOTO INTEIRA (d = 10): nas fatias de 11/12 a mesa e as cadeiras da cozinha, a maca do
// consultório e a toalha da mesa da festa saíram rasgadas entre fatias (MONTAGEM: «móvel rasgado = use a foto inteira»).
// A sala (abertura) não tem fatias. A câmera nunca passa da borda da foto: `borda` confere cada chave ao carregar.
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../../ponzi/motor";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { AMARELO, CIANO, F, K, O, TOM, aposImpacto, clamp, mergulho, outC } from "../kit";
import { H, PX, Wp, asp, boneco, lin, pt, seca, useNow } from "../camadas";
import type { Luz, V2 } from "../camadas";
import { anel, balao, liga, medida, olho, rotuloCss } from "../pecas";
import type { CartaoReal } from "../pecas";
import type { Dia } from "../e4/dia";
import { cen } from "../e4/comum";

// ---------- profundidades, medidas e câmera ----------
const D = 10, DC = 9.95, DL = DC - 0.02; // a foto; quem pisa nela; o olhar do QI (na frente de quem pisa)
const alt = (px: number, d = DC) => (px * PX * d) / F; // tamanho em mundo de algo com px na foto
const W = (px: number, py: number, d = DC): V2 => Wp(px, py, d);
// câmera: o ponto P (profundidade d) no deslocamento o da tela, ampliação m da camada d
const kam = (t: number, P: V2, d: number, m: number, o: V2 = [0, 0], e?: Key[5]): Key => {
  const z = d * (1 - 1 / m);
  return K(t, [P[0] - (o[0] * (d - z)) / F, P[1] - (o[1] * (d - z)) / F], z, 0, e);
};
const kf = (t: number, px: number, py: number, m: number, e?: Key[5]): Key => kam(t, W(px, py), DC, m, [0, 0], e);
const kw = (t: number, P: V2, m: number, e?: Key[5], o: V2 = [0, 0]): Key => kam(t, P, DC, m, o, e);
const segura = (cam: Key[], t: number): Key => { const u = cam[cam.length - 1]; return [t, u[1], u[2], u[3], 0, "l"]; };
// foto inteira (1536×1024 em 2100×1400 a d = 10): nenhuma chave pode mostrar a borda (o `cover` do motor ampliaria só o
// fundo e tiraria os pés do chão)
const borda = (nome: string, cam: Key[]) => {
  for (const [t, x, y, z] of cam) {
    const m = D / (D - z), px = 768 + x / PX, py = 512 + y / PX, hw = 960 / PX / m, hh = 540 / PX / m;
    if (px - hw < -1.5 || px + hw > 1537.5 || py - hh < -1.5 || py + hh > 1025.5)
      throw new Error(`t5 ${nome}: a câmera mostra a borda da foto em ${t.toFixed(2)} s (centro ${px.toFixed(0)}, ${py.toFixed(0)}; ${m.toFixed(2)}×)`);
  }
};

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

// recorte em HTML (para levar máscara): o fundo cinza que o recortador deixou entre a pata do Moose e o bebê vira furo
const Recorte: React.FC<{ src: string; w: number; h: number; mask?: string }> = ({ src, w, h, mask }) => (
  <div style={{ width: w, height: h, WebkitMaskImage: mask, maskImage: mask, WebkitMaskSize: "100% 100%", maskSize: "100% 100%", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat" }}>
    <Img src={staticFile(`quiet/${src}.png`)} maxRetries={10} style={{ width: w, height: h, display: "block" }} />
  </div>
);
// máscara: a imagem inteira menos os polígonos (px da imagem), regra par-ímpar
const furo = (iw: number, ih: number, polys: string[]) => {
  const d = `M0 0H${iw}V${ih}H0Z ` + polys.map((p) => "M" + p.trim().split(/\s+/).join("L") + "Z").join(" ");
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${iw} ${ih}' preserveAspectRatio='none'><path fill='white' fill-rule='evenodd' d='${d}'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
};
// polígonos achados por cor (cinza pouco saturado) e conferidos sobre magenta em 11/12
const FURO_COLEIRA = furo(1469, 824, [
  "986,457 985,465 980,468 980,474 977,477 971,480 970,483 972,489 971,492 965,495 965,501 962,504 962,510 961,513 960,516 960,522 959,525 959,528 958,531 957,537 956,540 955,543 954,546 953,552 951,555 951,558 950,561 949,564 948,567 947,570 947,573 946,576 946,579 945,582 944,585 944,591 943,594 943,612 942,615 943,618 943,633 944,636 944,642 943,645 943,648 944,651 944,672 943,675 943,681 942,684 942,699 943,702 944,705 944,708 945,711 947,714 948,717 950,720 951,723 953,726 954,729 955,732 957,735 958,738 960,741 962,744 962,747 963,750 1005,753 1012,756 1014,759 1018,762 1022,765 1022,770 1028,770 1028,768 1033,765 1042,762 1050,759 1049,756 1047,753 1045,750 1043,747 1041,744 1039,741 1038,738 1036,735 1035,732 1033,729 1032,726 1031,723 1030,720 1029,717 1028,714 1027,711 1027,708 1026,705 1025,702 1025,699 1024,696 1024,690 1023,687 1023,660 1022,657 1022,654 1021,651 1020,648 1019,645 1018,642 1018,639 1017,636 1017,633 1016,630 1016,627 1015,624 1014,621 1013,618 1012,615 1012,612 1011,609 1010,606 1010,603 1009,600 1008,597 1008,594 1007,591 1007,588 1006,585 1006,582 1005,579 1005,576 1004,573 1003,570 1003,567 1002,564 1002,561 1001,558 1001,552 1000,549 1000,546 999,543 999,540 998,537 998,531 997,528 997,525 998,522 998,510 997,507 996,504 995,501 995,492 996,489 995,486 994,483 994,480 993,477 993,457",
  "887,727 887,732 888,735 889,738 889,741 891,744 891,747 893,750 894,753 895,756 896,759 898,762 900,765 907,768 907,773 911,773 911,771 912,768 912,765 911,762 910,759 909,756 908,753 907,750 906,747 905,744 903,741 902,738 900,735 898,732 898,727",
]);
const FURO_ARRASTA = furo(1398, 695, [
  "346,460 346,462 337,465 332,468 326,471 319,474 309,477 303,480 297,483 294,486 289,489 285,492 284,495 305,498 314,501 314,506 360,506 360,504 366,501 372,498 380,495 386,492 385,489 383,486 382,483 380,480 379,477 378,474 377,471 376,468 359,465 359,460",
]);
// de pé (ou deitado) com o pé em (xw, yF): a imagem com máscara + a sombra no chão da foto (a de boneco)
const recorteMask = (src: string, mask: string, xw: number, yF: number, d: number, hw: number, luz: Luz, o: { from?: number; to?: number; mv?: Layer["mv"] } = {}): Layer[] => [
  boneco(src, xw, yF, d, hw, { luz, ...o })[0],
  H((w, h) => <Recorte src={src} w={w} h={h} mask={mask} />, xw, yF - hw / 2, d, hw * asp(src), hw, { sharp: false, ...o }),
];

// ondas de som: três arcos finos que saem de p na direção ang (rad), sem parar, de from até ate (de t2.tsx)
const Ondas: React.FC<{ p: V2; r: number; ang: number; from: number; ate: number; esp: number }> = ({ p, r, ang, from, ate, esp }) => {
  const t = useNow();
  if (t < from || t >= ate) return null;
  const ent = clamp((t - from) / 0.15), sai = 1 - clamp((t - (ate - 0.1)) / 0.1);
  return <>{[0, 1, 2].map((i) => {
    const ph = ((((t - from) / 0.6 + i / 3) % 1) + 1) % 1, R = r * (1.25 + 1.4 * ph), a0 = ang - 0.55, a1 = ang + 0.55;
    return <path key={i} d={`M ${p[0] + R * Math.cos(a0)} ${p[1] + R * Math.sin(a0)} A ${R} ${R} 0 0 1 ${p[0] + R * Math.cos(a1)} ${p[1] + R * Math.sin(a1)}`}
      stroke={CIANO} strokeWidth={esp * (1 - 0.4 * ph)} fill="none" strokeLinecap="round" opacity={(1 - ph) * 0.95 * ent * sai} />;
  })}</>;
};
const ondas = (p: V2, d: number, r: number, ang: number, from: number, ate: number): Layer => {
  const esp = r * 0.07;
  return svgMundo(bx([p], r * 2.9), d, esp, <Ondas p={p} r={r} ang={ang} from={from} ate={ate} esp={esp} />, from, ate);
};

// rótulo do olhar (amarelo Anton) que entra seco e pulsa nos instantes `pulsos`; ok = um ✓ desenhado depois (a Anton não tem)
const Lbl: React.FC<{ txt: string; px: number; from: number; pulsos: number[]; ok: boolean }> = ({ txt, px, from, pulsos, ok }) => {
  const NOW = useNow(), q = lin(NOW, from, from + 0.08);
  if (q <= 0) return null;
  let s = 0.86 + 0.14 * outC(q);
  for (const p of pulsos) if (NOW >= p) s += 0.42 * Math.exp(-(NOW - p) / 0.13);
  const v = "M -7 0 L -2 6 L 8 -8";
  return (
    <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%, -50%) scale(${s})`, display: "flex", alignItems: "center", gap: px * 0.2, ...rotuloCss(px) }}>
      <span>{txt}</span>
      {ok ? <svg width={px * 0.8} height={px * 0.8} viewBox="-10 -10 20 20" style={{ overflow: "visible" }}>
        <path d={v} stroke="#000" strokeWidth={7.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={v} stroke={AMARELO} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg> : null}
    </div>
  );
};
const lbl = (txt: string, p: V2, d: number, tam: number, from: number, to?: number, pulsos: number[] = [], ok = false): Layer =>
  H((w, h) => <div style={{ position: "relative", width: w, height: h }}><Lbl txt={txt} px={(tam * F) / d} from={from} pulsos={pulsos} ok={ok} /></div>,
    p[0], p[1], d, txt.length * 0.5 * tam + tam * (ok ? 2 : 1), tam * 1.6, { from, to });

// cronômetro do olhar do QI com décimo: o mostrador ciano enche e o número conta de 00:00.0 até 00:0ate
const Crono: React.FC<{ w: number; h: number; from: number; dur: number; ate: number }> = ({ w, h, from, dur, ate }) => {
  const t = useNow(), q = lin(t, from, from + 0.08);
  if (q <= 0) return null;
  const p = clamp((t - from) / dur), n = ate * p, rr = h * 0.34, tam = h * 0.66;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", gap: h * 0.16, transform: `scale(${0.86 + 0.14 * outC(q)})` }}>
      <svg width={rr * 2.4} height={rr * 2.4} viewBox={`${-rr * 1.2} ${-rr * 1.2} ${rr * 2.4} ${rr * 2.4}`} style={{ overflow: "visible", filter: brilho(rr * 0.09) }}>
        <circle r={rr} stroke={CIANO} strokeWidth={rr * 0.08} fill="rgba(0,0,0,.25)" opacity={0.45} />
        <circle r={rr} stroke={CIANO} strokeWidth={rr * 0.14} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} transform="rotate(-90)" strokeLinecap="round" />
        <line x1={0} y1={0} x2={rr * 0.74 * Math.sin(p * 2 * Math.PI)} y2={-rr * 0.74 * Math.cos(p * 2 * Math.PI)} stroke={CIANO} strokeWidth={rr * 0.1} strokeLinecap="round" />
      </svg>
      <div style={rotuloCss(tam)}>{`00:${n.toFixed(1).padStart(4, "0")}`}</div>
    </div>
  );
};

// o passo «em teoria»: as duas pernas de quem anda, desenhadas em ciano (quadril, joelhos, tornozelos, pontas dos pés);
// a partir de `treme` estremecem, e em `cai` cada osso gira e cai, sumindo em 0,55 s
type Seg = [V2, V2];
const Esq: React.FC<{ segs: Seg[]; juntas: V2[]; esp: number; from: number; treme: number; cai: number }> = ({ segs, juntas, esp, from, treme, cai }) => {
  const t = useNow(), q = clamp((t - cai) / 0.55);
  if (q >= 1 || t < from) return null;
  const tr = t >= treme && t < cai ? clamp((t - treme) / 0.3) : 0;
  const move = (i: number, c: V2) => {
    const jx = Math.sin(t * 83 + i * 1.7) * esp * 1.4 * tr, jy = Math.cos(t * 67 + i * 2.3) * esp * 1.4 * tr;
    const rot = (i % 2 ? 1 : -1) * (35 + 22 * (i % 3)) * q, dy = q * q * esp * 70;
    return `translate(${jx.toFixed(2)} ${(jy + dy).toFixed(2)}) rotate(${rot.toFixed(1)} ${c[0]} ${c[1]})`;
  };
  return (
    <g opacity={1 - q}>
      {segs.map(([a, b], i) => {
        const p = outC(clamp((t - from - (i % 3) * 0.17) / 0.24)), c: V2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        return <path key={i} transform={move(i, c)} d={`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`} stroke={CIANO} strokeWidth={esp} strokeLinecap="round" fill="none"
          pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />;
      })}
      {juntas.map((j, i) => {
        const p = clamp((t - from - 0.12 - i * 0.07) / 0.1);
        return p > 0 ? <circle key={"j" + i} transform={move(i + 1, j)} cx={j[0]} cy={j[1]} r={esp * 1.7 * p} fill="#eaffff" stroke={CIANO} strokeWidth={esp * 0.6} /> : null;
      })}
    </g>
  );
};

// o que há dentro de um presente, em ciano «através do papel»: polilinhas e elipses em fração da caixa do presente
type Forma = { pol?: [number, number][]; elip?: [number, number, number, number] };
const FORMAS: Record<string, Forma[]> = {
  blocos: [{ pol: [[0.1, 0.52], [0.46, 0.52], [0.46, 0.92], [0.1, 0.92], [0.1, 0.52]] }, { pol: [[0.52, 0.52], [0.88, 0.52], [0.88, 0.92], [0.52, 0.92], [0.52, 0.52]] },
    { pol: [[0.3, 0.12], [0.66, 0.12], [0.66, 0.5], [0.3, 0.5], [0.3, 0.12]] }],
  meia: [{ pol: [[0.3, 0.08], [0.62, 0.08], [0.62, 0.58], [0.9, 0.7], [0.92, 0.86], [0.82, 0.94], [0.42, 0.94], [0.3, 0.8], [0.3, 0.08]] }, { pol: [[0.3, 0.24], [0.62, 0.24]] }],
  dino: [{ pol: [[0.22, 0.12], [0.5, 0.1], [0.56, 0.2], [0.5, 0.28], [0.36, 0.3], [0.42, 0.38], [0.58, 0.4], [0.72, 0.52], [0.92, 0.86], [0.72, 0.74], [0.68, 0.92],
    [0.6, 0.92], [0.58, 0.78], [0.46, 0.78], [0.44, 0.92], [0.36, 0.92], [0.36, 0.66], [0.3, 0.52], [0.28, 0.38], [0.18, 0.3], [0.22, 0.12]] }, { pol: [[0.4, 0.46], [0.3, 0.52]] }],
  urso: [{ elip: [0.5, 0.6, 0.2, 0.32] }, { elip: [0.35, 0.28, 0.07, 0.13] }, { elip: [0.65, 0.28, 0.07, 0.13] }],
  livro: [{ pol: [[0.08, 0.2], [0.92, 0.2], [0.92, 0.82], [0.08, 0.82], [0.08, 0.2]] }, { pol: [[0.16, 0.2], [0.16, 0.82]] }, { pol: [[0.24, 0.6], [0.86, 0.6]] }, { pol: [[0.24, 0.7], [0.86, 0.7]] }],
};
const Raiox: React.FC<{ b: Bx; formas: Forma[]; esp: number; from: number }> = ({ b, formas, esp, from }) => {
  const p = outC(lin(useNow(), from, from + 0.35));
  if (p <= 0) return null;
  const X = (u: number) => b.x0 + u * b.ww, Y = (v: number) => b.y0 + v * b.hh;
  const tr = { stroke: CIANO, strokeWidth: esp, fill: "none", pathLength: 1, strokeDasharray: "1 1", strokeDashoffset: 1 - p };
  return <>{formas.map((f, i) => f.pol
    ? <path key={i} d={"M " + f.pol.map(([u, v]) => `${X(u)} ${Y(v)}`).join(" L ")} strokeLinejoin="round" strokeLinecap="round" {...tr} />
    : <ellipse key={i} cx={X(f.elip![0])} cy={Y(f.elip![1])} rx={f.elip![2] * b.ww} ry={f.elip![3] * b.hh} {...tr} />)}</>;
};
const raiox = (x0: number, y0: number, x1: number, y1: number, nome: string, from: number, d: number): Layer => {
  const a = W(x0, y0, d), c = W(x1, y1, d), b: Bx = { x0: a[0], y0: a[1], ww: c[0] - a[0], hh: c[1] - a[1] }, esp = alt(1.6, d);
  return svgMundo(bx([a, c], esp * 4), d, esp, <Raiox b={b} formas={FORMAS[nome]} esp={esp} from={from} />, from);
};

// a 4ª vela: um pedaço da própria foto (a vela do meio, px 776–789 × 316–375) repetido um pouco à frente, bordas macias
const VELA = { x: 776, y: 316, w: 13, h: 59, dx: -11.5, dy: 6 };
const Vela: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const k = w / VELA.w, m = "linear-gradient(to right, transparent 0%, #000 34%, #000 66%, transparent 100%)";
  return (
    <div style={{ width: w, height: h, overflow: "hidden", position: "relative", WebkitMaskImage: m, maskImage: m }}>
      <Img src={staticFile("quiet/e4-cen-aniversario.jpg")} maxRetries={10}
        style={{ position: "absolute", left: -VELA.x * k, top: -VELA.y * k, width: 1536 * k, height: 1024 * k, maxWidth: "none" }} />
    </div>
  );
};

// a foto do cenário desfocada por cima do fundo nítido (profundidade de campo nos planos fechados, em que a foto ampliada
// 3–7× perde definição): opacidade por chaves [t, o]. Fica logo depois do fundo, na mesma d (a ordem estável do motor mantém).
const Borrado: React.FC<{ src: string; ks: [number, number][]; blur: number }> = ({ src, ks, blur }) => {
  const t = useNow();
  let o = ks[0][1];
  for (let i = 1; i < ks.length; i++) if (t >= ks[i - 1][0]) o = ks[i - 1][1] + (ks[i][1] - ks[i - 1][1]) * clamp((t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0]));
  if (o <= 0.002) return null;
  return (
    <div style={{ width: 2100, height: 1400, opacity: o }}>
      <Img src={staticFile(`quiet/${src}.jpg`)} maxRetries={10} style={{ width: 2100, height: 1400, display: "block", filter: `blur(${blur}px) brightness(.97)` }} />
    </div>
  );
};
const borrado = (src: string, ks: [number, number][], blur = 4): Layer => ({ html: <Borrado src={src} ks={ks} blur={blur} />, w: 2100, h: 1400, x: 0, y: 0, d: D, sharp: true });

// portal no vão de uma porta: a foto do cenário seguinte recortada no vão (clip fixo: topo, direita, baixo, esquerda em
// fração do portal). A câmera entra até o vão passar das bordas do quadro (ampliação 8 da camada); o plano seguinte abre
// nessa mesma ampliação, centrado, e recua.
const Porta: React.FC<{ bg: string; w: number; h: number; from: number; t0: number; clip: [number, number, number, number] }> = ({ bg, w, h, from, t0, clip }) => {
  const NOW = useNow(), ent = outC(lin(NOW, from, t0)), b = 1 - lin(NOW, t0, t0 + 0.4);
  const cp = `inset(${clip.map((c) => (c * 100).toFixed(3) + "%").join(" ")})`;
  return (
    <div style={{ width: w, height: h, overflow: "hidden", clipPath: cp, WebkitClipPath: cp, opacity: ent }}>
      <Img src={staticFile(`quiet/${bg}.jpg`)} maxRetries={10}
        style={{ width: w, height: h, display: "block", filter: b > 0 ? `brightness(${(1 + 0.14 * b).toFixed(3)}) saturate(${(1 + 0.15 * b).toFixed(3)})` : undefined }} />
    </div>
  );
};
// portal numa vidraça: a altura da vidraça; dos lados, borda macia que abre durante o mergulho (sem retângulo duro). No
// fim é a foto inteira, igual ao 1º quadro do trecho seguinte. l, r = fração de cada lado fora da vidraça.
const Vidro: React.FC<{ bg: string; w: number; h: number; from: number; t0: number; t1: number; l: number; r: number }> = ({ bg, w, h, from, t0, t1, l, r }) => {
  const NOW = useNow(), a = Math.pow(lin(NOW, t0, t1 - 0.06), 1.5), ent = lin(NOW, from, from + 0.4), fim = NOW >= t1 - 0.06;
  const L = l * (1 - a) * 100, R = r * (1 - a) * 100, fe = 2.5 * (1 - a);
  const mask = fim ? undefined : `linear-gradient(to right, transparent ${(L - fe).toFixed(2)}%, #000 ${(L + fe).toFixed(2)}%, #000 ${(100 - R - fe).toFixed(2)}%, transparent ${(100 - R + fe).toFixed(2)}%)`;
  return (
    <div style={{ width: w, height: h, overflow: "hidden", opacity: fim ? 1 : ent * (0.82 + 0.18 * a), WebkitMaskImage: mask, maskImage: mask }}>
      <Img src={staticFile(`quiet/${bg}.jpg`)} maxRetries={10}
        style={{ width: w, height: h, display: "block", filter: fim ? undefined : `brightness(${(1 + 0.16 * (1 - a)).toFixed(3)}) saturate(${(1 + 0.15 * (1 - a)).toFixed(3)})` }} />
    </div>
  );
};
const portalH = (node: (w: number, h: number) => React.ReactNode, P: V2, d: number, hp: number, from: number): Layer =>
  ({ html: node(hp * 1.5, hp), w: hp * 1.5, h: hp, x: (P[0] * F) / d, y: (P[1] * F) / d, d, sharp: true, from });

// brilho de um objeto pequeno na mão (o anel), sem drop-shadow (disco em degradê)
const Glint: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), q = lin(NOW, from, from + 0.15);
  return <div style={{ width: w, height: h, borderRadius: "50%", opacity: q * (0.82 + 0.18 * Math.sin(NOW * 7)),
    background: "radial-gradient(circle, rgba(255,248,215,.95) 0, rgba(255,214,120,.5) 32%, rgba(255,214,120,0) 70%)" }} />;
};
// ≠ ciano no meio da ligação bolso → chaves: «o tilintar não é chave»
const Neq: React.FC<{ s: number; from: number }> = ({ s, from }) => {
  const q = outC(lin(useNow(), from, from + 0.15));
  if (q <= 0) return null;
  const e = s * 0.09;
  return (
    <div style={{ width: s, height: s, position: "relative", opacity: q, transform: `scale(${0.8 + 0.2 * q})` }}>
      <div style={{ position: "absolute", inset: s * 0.04, borderRadius: "50%", background: "rgba(8,14,18,.55)" }} />
      <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: brilho(e * 0.8) }}>
        <path d={`M ${s * 0.24} ${s * 0.4} L ${s * 0.76} ${s * 0.4} M ${s * 0.24} ${s * 0.6} L ${s * 0.76} ${s * 0.6} M ${s * 0.64} ${s * 0.2} L ${s * 0.36} ${s * 0.8}`}
          stroke={CIANO} strokeWidth={e} strokeLinecap="round" />
      </svg>
    </div>
  );
};

// o Moose cruzando a lente: preso à TELA (compensa a câmera do plano), enorme e desfocado; o tronco cobre o quadro inteiro
// entre 152,83 e 152,97 s, e o corte para o consultório (152,90) acontece embaixo dele. Rápido nas pontas, mais lento no meio.
const LENTE_A = 152.6, LENTE_B = 153.2;
const lente = (cam: Key[], LD: number, from: number, to: number): Layer => {
  const L0 = 1000;
  return { src: "e4-moose.png", x: 0, y: 0, h: L0, d: LD, from, to, mv: (t) => {
    const [, cx, cy, cz] = camAt(cam, t), dist = LD - cz, v = 2 * clamp((t - LENTE_A) / (LENTE_B - LENTE_A)) - 1;
    const SX = 1076 + 3376 * (0.35 * v + 0.65 * v * v * v), SY = 880, HS = 2600;
    return { dx: ((cx + ((SX - 960) * dist) / F) * F) / LD, dy: ((cy + ((SY - 540) * dist) / F) * F) / LD, s: (HS * dist) / (L0 * LD) };
  } };
};

// ---------- tempos (palavras.json da voz v2) ----------
const T0 = 129.338, BREAD = 135.96, SLIDING = 150.32, COAT = 174.42, WAIT = 178.02, FIM_T = 189.14;
const C_K1 = 140.3, C_S2 = 144.35, C_K2 = 148.8, C_CONS = 152.9, C_ANI = 179.3, C_ANI2 = 187.3;

const SALA = "e4-cen-sala", COZ = "e4-cen-cozinha", CONS = "e4-cen-consultorio", ANI = "e4-cen-aniversario", AULA = "e4-cen-sala-aula";
const V1 = "e4-v1", APONTA = "e4-v1-aponta", MOOSE = "e4-moose", COL = "e4-moose-coleira", ARR = "e4-moose-arrasta";
const PED = "e4-pediatra", PED_ANEL = "e4-pediatra-anel", PED_CONG = "e4-pediatra-congela", V4 = "e4-v4";
const LUZ_S: Luz = { ang: 34, comp: 0.3, forca: 0.36 };  // sala: sol baixo das janelas da esquerda
const LUZ_C: Luz = { ang: 26, comp: 0.24, forca: 0.3 };  // cozinha: janela da esquerda
const LUZ_O: Luz = { ang: 6, comp: 0.05, forca: 0.26 };  // consultório: luz de teto (sombra curta: a 0,13 a cabeça virava mancha solta)
const LUZ_M: Luz = { ang: 0, comp: 0.02, forca: 0.15 };  // o bebê sentado na maca (a sombra cairia na frente vertical da maca)
const LUZ_A: Luz = { ang: -4, comp: 0.36, forca: 0.36 }; // festa: contraluz da janela, sombra para a câmera
const DM = 9.97; // o Moose pisa um pouco atrás de «você»

// ---------- o vão do fundo da sala (portal para a cozinha): vão px 582–768 × 68–390 ----------
const D_ARCO = 9.98, P_ARCO = W(675, 229, D_ARCO), HP_ARCO = 330 * PX, HP_FIM = 1400 / 8; // a camada do vão termina 8× maior
const CLIP_ARCO: [number, number, number, number] = [0.012, 0.312, 0.012, 0.312];
const Z_ARCO = D_ARCO * (1 - HP_FIM / 1400);
const Z_COZ = D * (1 - 1 / ((HP_ARCO * D_ARCO) / (D_ARCO - Z_ARCO) / 1400)); // a cozinha abre no mesmo tamanho em que estava no vão
const arcoPortal = (from: number, t0: number) => portalH((w, h) => <Porta bg={COZ} w={w} h={h} from={from} t0={t0} clip={CLIP_ARCO} />, P_ARCO, D_ARCO, HP_ARCO, from);
const atravessa = (cam: Key[], t0: number, t1: number, corte: number): Key[] => {
  const k = cam[cam.length - 1], mg = mergulho(t0, t1, [k[1], k[2]], k[3], P_ARCO, D_ARCO, HP_FIM);
  return [...cam, ...mg.slice(1), segura(mg, corte + 0.05)];
};

// =====================================================================================================================
// S1 · 129,34 → 140,30 · «Month 8 … legs are basically bread. But Moose, the 100-pound dog, has legs.»
// =====================================================================================================================
const [B1X, B1Y] = W(600, 860), B1H = alt(400);
const b1 = (fx: number, fy: number) => pt(V1, B1X, fx, fy, B1H, B1Y);
const PERNA1 = b1(0.82, 0.89);
// o passo em teoria, ao lado dele no tapete (px da foto): quadril, joelhos, tornozelos, pontas dos pés
const ESQ_P: Record<string, [number, number]> = { H: [880, 640], Kf: [922, 738], Af: [955, 832], Tf: [990, 838], Kb: [850, 740], Ab: [815, 830], Tb: [842, 838] };
const ep = (k: string) => W(ESQ_P[k][0], ESQ_P[k][1], DL);
const ESQ_SEGS: Seg[] = [[ep("H"), ep("Kf")], [ep("Kf"), ep("Af")], [ep("Af"), ep("Tf")], [ep("H"), ep("Kb")], [ep("Kb"), ep("Ab")], [ep("Ab"), ep("Tb")]];
const ESQ_JUNTAS = [ep("H"), ep("Kf"), ep("Af"), ep("Kb"), ep("Ab")];
const ESQ_ESP = alt(3.2, DL);
const esqueleto = svgMundo(bx(ESQ_JUNTAS.concat([ep("Tf"), ep("Tb")]), ESQ_ESP * 30), DL, ESQ_ESP,
  <Esq segs={ESQ_SEGS} juntas={ESQ_JUNTAS} esp={ESQ_ESP} from={130.3} treme={132.82} cai={133.5} />, 130.3, 134.2);
// o Moose cruza a sala da esquerda e para perto do sofá (137,0 → 137,6)
const [MSX, MSY] = W(1150, 640, DM), MSH = alt(370, DM); // px 820–1480: fora do vão (582–768) e o focinho dentro do quadro
const correSala = (t: number) => ({ dx: -1500 * PX * (1 - outC((t - 137.0) / 0.6)) });
const PATA_A = pt(MOOSE, MSX, 1010 / 1285, 470 / 721, MSH, MSY), PATA_B = pt(MOOSE, MSX, 1255 / 1285, 650 / 721, MSH, MSY);
const SALA_A: Layer[] = [...cen(SALA),
  ...boneco(V1, B1X, B1Y, DC, B1H, { from: 130.0, mv: seca(130.0, DC, -alt(70)), luz: LUZ_S }),
  esqueleto,
  lbl("THEORY", W(880, 588, DL), DL, alt(30, DL), 131.9, 132.9, [], true),
  anel(PERNA1, DL, alt(60, DL), 135.1, undefined, 137.3),
  lbl("BREAD", W(838, 790, DL), DL, alt(40, DL), BREAD, 137.3, [BREAD]),
  ...boneco(MOOSE, MSX, MSY, DM, MSH, { from: 137.0, mv: correSala, luz: LUZ_S }),
  lbl("100 LB", W(1060, 245, DM - 0.02), DM - 0.02, alt(34, DM), 137.62, 138.68), // acima das costas, sem encostar
  medida(PATA_A, PATA_B, DM - 0.02, 138.68, undefined, 139.35, { esp: alt(2.4, DM) }),
  lbl("LEGS", W(1392, 660, DM - 0.02), DM - 0.02, alt(32, DM), 138.88, 139.35, [], true), // sai antes do mergulho (a borda o cortaria)
  arcoPortal(138.9, 139.35)];
const CAM1: Key[] = atravessa([K(T0, [0, 0], 0, 0),
  kf(130.3, 690, 650, 1.55, "io"), kf(132.7, 705, 648, 1.62, "l"), kf(134.1, 660, 645, 1.66, "io"),
  kf(BREAD, 640, 640, 1.72, "i"), kf(136.6, 640, 640, 1.73, "l"),
  kf(137.4, 925, 560, 1.15, "o"), kf(138.7, 950, 545, 1.2, "l"), kf(139.35, 930, 545, 1.22, "io")], 139.35, C_K1 - 1 / 30, C_K1);
const ATM_S = { poeira: 7, seed: 5, raios: { x: 0.06, ang: -26, forca: 0.36 } };
const s1x: Shot = { a: T0, b: 129.65, fade: 0, tone: TOM, focus: DC, layers: SALA_A, cam: CAM1 };          // costura: igual ao portal
const s1a: Shot = { a: 129.65, b: 137.0, fade: 0.4, tone: TOM, focus: DC, hits: [BREAD], atmos: ATM_S, layers: SALA_A, cam: CAM1 };
// depois do impacto o motor deixa o quadro 3 % maior: o resto do plano (que termina no vão) compensa; os raios saem aqui,
// para não sumirem de uma vez no corte para a cozinha
const s1b: Shot = { a: 137.0, b: C_K1, fade: 0.4, tone: TOM, focus: DC, atmos: { poeira: 7, seed: 5 }, layers: SALA_A,
  cam: aposImpacto(CAM1, 137.0, BREAD, DC, 137.6) };

// =====================================================================================================================
// K1 · 140,30 → 144,50 · «every time the fridge door makes that sticky little pop, he's in the kitchen in under 3 seconds»
// =====================================================================================================================
const VEDA = W(1012, 330, DL);
const [MKX, MKY] = W(1130, 650, DM), MKH = alt(250, DM); // px 905–1350: na frente da geladeira, à direita das cadeiras (que pisam mais perto)
const correCoz = (t: number) => ({ dx: 560 * PX * (1 - outC((t - 142.58) / 0.42)) });
// no alto à esquerda, longe do caminho do Moose (regra dos números, Lucas 11/12 03h35: nada se mexe ao lado do número)
const CRONO_K = W(650, 270, DL);
const COZ_1: Layer[] = [...cen(COZ),
  anel(VEDA, DL, alt(34, DL), 141.84, undefined, 142.55),
  ondas(VEDA, DL, alt(22, DL), Math.PI, 141.84, 142.4),
  ...boneco(MOOSE, MKX, MKY, DM, MKH, { flip: true, from: 142.58, mv: correCoz, luz: LUZ_C }),
  H((w, h) => <Crono w={w} h={h} from={142.58} dur={1.24} ate={2.8} />, CRONO_K[0], CRONO_K[1], DL, alt(230, DL), alt(56, DL), { from: 142.58, to: 144.3 })];
const CAMK1: Key[] = [K(C_K1, [0, 0], Z_COZ, 0), kf(141.1, 1010, 330, 1.95, "io"), kf(141.95, 1012, 332, 1.98, "l"),
  kf(142.6, 1005, 455, 1.38, "o"), kf(143.95, 1000, 462, 1.42, "l"), kf(144.5, 975, 770, 1.8, "io"), kf(144.6, 975, 785, 1.82, "l")];
const k1: Shot = { a: C_K1, b: 144.5, fade: 0, tone: TOM, focus: DC, layers: COZ_1, cam: CAMK1 };

// =====================================================================================================================
// S2 · 144,35 → 148,80 · «So you grab his collar and wait. Pop. Three seconds later,»
// =====================================================================================================================
const [CPX, CPY] = W(700, 770), CPH = alt(470), APH = alt(400);
const SAI = 147.5;
const saiSala = (t: number) => { const u = Math.max(0, t - SAI); return { dx: u * u * 9000 * PX }; };
const ARCO_ONDA = W(675, 330, DL); // a parte de baixo do vão (o quadro de 145 s mostra a foto de y 216 para baixo)
const SALA_B: Layer[] = [...cen(SALA),
  ...recorteMask(COL, FURO_COLEIRA, CPX, CPY, DC, CPH, LUZ_S, { to: SAI - 0.01 }), // sai antes: em SAI as duas poses apareciam juntas
  ...recorteMask(ARR, FURO_ARRASTA, CPX, CPY, DC, APH, LUZ_S, { from: SAI, to: 148.3, mv: saiSala }),
  ondas(ARCO_ONDA, DL, alt(40, DL), Math.atan2(417 - 330, 956 - 675), 147.08, 147.75), // para a cabeça do Moose
  arcoPortal(147.35, 147.75)];
const CAM2: Key[] = atravessa([kf(144.2, 700, 790, 1.8), kf(145.0, 700, 545, 1.2, "o"), kf(147.75, 700, 545, 1.2, "l")], 147.75, C_K2 - 1 / 30, C_K2);
const s2: Shot = { a: C_S2, b: C_K2, fade: 0.3, tone: TOM, focus: DC, atmos: { poeira: 6, seed: 9 }, layers: SALA_B, cam: CAM2 };

// =====================================================================================================================
// K2 · 148,80 → 152,90 · «you're in the kitchen too, sliding across the floor on your stomach like luggage.»
// =====================================================================================================================
const [A2X, A2Y] = W(330, 770), A2H = alt(335);
// centro do par em px da foto: entra seco (149,0), se arrasta devagar, e em «sliding» desliza até a geladeira
const xPar = (t: number) => t < 149.18 ? 330 - 600 * (1 - outC((t - 149.0) / 0.18))
  : t < SLIDING ? 330 + (50 * (t - 149.18)) / (SLIDING - 149.18) : 380 + 490 * outC((t - SLIDING) / 1.53);
const CAMK2: Key[] = [K(C_K2, [0, 0], Z_COZ, 0), kf(149.25, 560, 560, 1.4, "o"), kf(SLIDING, 575, 565, 1.42, "l"),
  kf(151.9, 860, 590, 1.55, "io"), kf(152.5, 800, 610, 1.9, "io"), kf(152.95, 803, 610, 1.93, "l")];
const COZ_2: Layer[] = [...cen(COZ),
  ...recorteMask(ARR, FURO_ARRASTA, A2X, A2Y, DC, A2H, LUZ_C, { from: 149.0, mv: (t) => ({ dx: (xPar(t) - 330) * PX }) }),
  lente(CAMK2, 6, LENTE_A, C_CONS + 0.01)];
const k2: Shot = { a: C_K2, b: C_CONS, fade: 0, tone: TOM, focus: DC, hits: [SLIDING], layers: COZ_2, cam: CAMK2 };

// =====================================================================================================================
// C · 152,90 → 179,30 · o check-up de 1 ano
// =====================================================================================================================
// «você» na maca (px 300, 430), o pediatra lendo a ficha à direita da maca, e depois na porta (casaco px 888–990 × 180–445)
const [MBX, MBY] = W(300, 430), MBH = alt(220);
const CAB_M = pt(V1, MBX, 0.341, 0.2245, MBH, MBY), OLHO_M = pt(V1, MBX, 0.503, 0.246, MBH, MBY);
const W1 = MBH * asp(V1), WA = MBH * asp(APONTA), APX = MBX + (0.351 - 0.5) * W1 - (0.558 - 0.5) * WA; // a cabeça no mesmo lugar
const [DTX, DTY] = W(760, 620), DTH = alt(483);
const CAB_DT = pt(PED, DTX, 0.433, 0.091, DTH, DTY), LISTRA = pt(PED, DTX, 22 / 513, 822 / 1433, DTH, DTY);
const [DPX, DPY] = W(1000, 625), DPH = alt(475);
const CAB_DA = pt(PED_ANEL, DPX, 0.471, 0.09, DPH, DPY), CAB_DC = pt(PED_CONG, DPX, 0.447, 0.089, DPH, DPY);
const ANEL_A = pt(PED_ANEL, DPX, 0.112, 0.199, DPH, DPY), ANEL_C = pt(PED_CONG, DPX, 0.685, 0.286, DPH, DPY);
const BOLSO = W(958, 362, DL), CHAVES = W(1420, 417);
const off = (p: V2, dx: number, dy: number): V2 => [p[0] + alt(dx), p[1] + alt(dy)]; // desloca em px da foto
const anelNaMao = (p: V2, from: number, to?: number): Layer[] => [
  H((w, h) => <Glint w={w} h={h} from={from} />, p[0], p[1], DC - 0.004, alt(44), alt(44), { from, to }),
  O("e4-anel", p[0], p[1], DC - 0.006, alt(20), { from, to, sharp: true })];
const NEQ = W((978 + 1392) / 2, (368 + 418) / 2, DL - 0.005);
const CAMC: Key[] = [K(C_CONS, [0, 0], 0, 0),
  kf(154.1, 585, 340, 1.22, "io"), kf(157.2, 592, 332, 1.25, "l"), kf(158.6, 594, 331, 1.255, "l"), // o balão de 2 linhas
  kf(159.2, 610, 330, 1.22, "io"), kf(161.9, 606, 331, 1.24, "l"),                                  // cabe embaixo da borda
  kf(162.55, 285, 288, 3.0, "io"), kf(164.3, 288, 286, 3.1, "l"),                                   // o olho
  kf(164.5, 480, 340, 2.1, "io"), kf(164.8, 700, 420, 2.8, "o"), kf(167.0, 703, 420, 2.95, "l"),     // a mão sem anel
  kf(167.22, 520, 340, 2.2, "io"), kf(167.5, 320, 268, 4.6, "o"), kf(169.2, 322, 268, 4.75, "l"),    // 👁 ×6
  kf(169.45, 620, 310, 2.0, "io"), kf(169.8, 930, 300, 2.15, "o"), kf(171.65, 935, 302, 2.2, "l"),   // o casaco (a cabeça do médico inteira)
  kf(172.15, 1080, 370, 1.55, "io"), kf(172.95, 1083, 370, 1.57, "l"),                              // as chaves
  kf(173.2, 700, 340, 1.35, "io"), kf(173.48, 318, 300, 2.3, "o"), kf(174.75, 322, 302, 2.38, "l"),  // «Your ring is in your coat.»
  kf(174.95, 600, 310, 1.5, "io"), kf(175.2, 920, 285, 1.6, "o"), kf(177.6, 905, 288, 1.63, "l"),   // o anel na porta
  kf(178.0, 700, 345, 1.22, "o"), kf(178.65, 701, 345, 1.225, "l"),                                   // ⏸ «Wait»
  kw(179.15, CAB_M, 6.1, "i", [-120, 0]), kw(179.4, CAB_M, 6.5, "l", [-120, 0])];                    // para dentro da cabeça
const CONSL: Layer[] = [...cen(CONS),
  borrado(CONS, [[152.9, 0], [162.2, 0], [162.55, 1], [169.3, 1], [169.7, 0], [173.2, 0], [173.48, 1], [174.75, 1], [175.1, 0], [178.95, 0], [179.15, 1]]),
  O("e4-chaves", CHAVES[0], CHAVES[1], DC, alt(40)),
  // «você»: sentado; aponta a porta em «Your ring» (espelhado: o braço para a direita); sentado de novo
  ...boneco(V1, MBX, MBY, DC, MBH, { to: 173.48, luz: LUZ_M }),
  ...boneco(APONTA, APX, MBY, DC, MBH, { from: 173.48, to: 174.75, flip: true, luz: LUZ_M }),
  ...boneco(V1, MBX, MBY, DC, MBH, { from: 174.75, luz: LUZ_M }),
  // o pediatra: lendo a ficha ao lado da maca; na porta com o anel (troca no impacto de «coat», fora do quadro); congela
  ...boneco(PED, DTX, DTY, DC, DTH, { to: COAT, luz: LUZ_O }),
  ...boneco(PED_ANEL, DPX, DPY, DC, DPH, { from: COAT, to: WAIT, luz: LUZ_O }),
  ...boneco(PED_CONG, DPX, DPY, DC, DPH, { from: WAIT, luz: LUZ_O }),
  ...anelNaMao(ANEL_A, COAT, WAIT), ...anelNaMao(ANEL_C, WAIT),
  balao("Any words yet?", off(CAB_DT, -40, -24), DC, 157.3, 158.45, "e"),
  balao("At this age, one or two is perfectly normal.", off(CAB_DT, -40, -24), DC, 158.66, 161.8, "e"),
  olho(OLHO_M, DC - 0.004, "", 162.45, 164.35, { tam: alt(16) }),
  anel(LISTRA, DL, alt(9, DL), 164.84, undefined, 167.0, { esp: alt(1.0, DL) }),
  lbl("NO RING", off(LISTRA, 50, -12), DL, alt(13, DL), 166.08, 167.0),
  olho(OLHO_M, DC - 0.004, "", 167.3, 169.2, { tam: alt(11) }),
  olho(OLHO_M, DC - 0.005, "×6", 167.94, 169.2, { tam: alt(11) }),
  anel(BOLSO, DL, alt(20, DL), 170.74, undefined, 173.2),
  ondas(BOLSO, DL, alt(16, DL), Math.PI * 0.95, 171.02, 171.7),
  lbl("CLINK", W(1048, 290, DL), DL, alt(22, DL), 171.02, 171.78),
  anel(CHAVES, DL, alt(32, DL), 172.14, undefined, 173.25),
  lbl("KEYS", W(1420, 362, DL), DL, alt(30, DL), 172.14, 173.25),
  liga(W(978, 368, DL), W(1392, 418, DL), DL, 172.45, 173.25),
  H((w) => <Neq s={w} from={172.62} />, NEQ[0], NEQ[1], DL - 0.005, alt(38, DL), alt(38, DL), { from: 172.62, to: 173.25 }),
  balao("Your ring is in your coat.", off(CAB_M, -50, -38), DC, 173.48, 174.7, "e", { tam: 20, larg: 15 }),
  balao("Oh! There it is, thank you so much...", off(CAB_DA, -50, -15), DC, 175.06, 177.62, "e"),
  balao("...wait, who said that?", off(CAB_DC, -36, -30), DC, WAIT, 179.14, "e"),
  lente(CAMC, 1.5, C_CONS, LENTE_B)];
const c1: Shot = { a: C_CONS, b: C_ANI, fade: 0, tone: TOM, focus: DC, hits: [COAT, WAIT], layers: CONSL, cam: CAMC };

// =====================================================================================================================
// A · 179,30 → 189,14 · «By four, you know what's inside every present on the table before the candles are out …»
// =====================================================================================================================
const [V4X, V4Y] = W(200, 862), V4H = alt(500); // a cabeça fica longe do DAY (canto de cima à esquerda) no plano aberto
const CAB4 = pt(V4, V4X, 0.499, 0.171, V4H, V4Y);
const dP = DL - 0.01; // presentes e rótulos
const D_JAN = 9.98, HP_JAN = 350 * PX, P_JAN = W(549, 175, D_JAN); // a vidraça da esquerda (px 428–670 × 0–350)
const CAMA0: Key[] = [kw(179.15, CAB4, 3.83, "l", [-120, 0]), kw(C_ANI, CAB4, 3.98, "l", [-120, 0]), // a cabeça do tamanho da de 1 ano (medida nos quadros, com o +3 % do impacto do «Wait»)
  kf(180.3, 590, 548, 1.2, "o"),
  kf(180.95, 900, 420, 1.9, "io"), kf(181.4, 990, 395, 2.25, "o"), kf(182.6, 960, 390, 2.3, "l"),  // BLOCKS, SOCKS, DINO
  kf(183.45, 785, 365, 2.7, "io"), kf(184.1, 780, 366, 2.75, "l"),                                // o bolo de 4 velas
  kf(184.6, 600, 400, 2.35, "io"), kf(185.7, 592, 402, 2.4, "l"),                                 // BOOK
  kf(186.9, 520, 520, 1.4, "io"), kf(187.9, 525, 515, 1.43, "l")];                                // ⏸ braços cruzados
const MG_JAN = (() => { const k = CAMA0[CAMA0.length - 1]; return mergulho(187.9, FIM_T - 1 / 30, [k[1], k[2]], k[3], P_JAN, D_JAN, HP_JAN); })();
const CAMA: Key[] = [...CAMA0, ...MG_JAN.slice(1), segura(MG_JAN, FIM_T + 0.1)];
const VELA_C = W(VELA.x + VELA.w / 2 + VELA.dx, VELA.y + VELA.h / 2 + VELA.dy, D - 0.005);
const ANIL: Layer[] = [...cen(ANI),
  borrado(ANI, [[179.15, 1], [179.35, 1], [179.8, 0]]),
  H((w, h) => <Vela w={w} h={h} />, VELA_C[0], VELA_C[1], D - 0.005, alt(VELA.w, D - 0.005), alt(VELA.h, D - 0.005)),
  ...boneco(V4, V4X, V4Y, DC, V4H, { luz: LUZ_A }),
  raiox(1016, 362, 1100, 428, "blocos", 181.25, dP),
  raiox(945, 380, 998, 426, "meia", 181.67, dP),
  raiox(872, 328, 939, 423, "dino", 182.43, dP),
  raiox(592, 380, 702, 428, "urso", 184.0, dP),
  raiox(452, 389, 588, 428, "livro", 184.5, dP),
  lbl("BLOCKS", W(1058, 334, dP), dP, alt(22, dP), 181.38, 181.8),
  lbl("SOCKS", W(971, 352, dP), dP, alt(22, dP), 181.8, 182.56),
  lbl("DINO", W(905, 292, dP), dP, alt(22, dP), 182.56, 183.3),
  lbl("BOOK", W(520, 362, dP), dP, alt(24, dP), 184.64, 186.4, [185.28]),
  portalH((w, h) => <Vidro bg={AULA} w={w} h={h} from={187.5} t0={187.9} t1={FIM_T - 1 / 30} l={0.27} r={0.27} />, P_JAN, D_JAN, HP_JAN, 187.5)];
const a1: Shot = { a: C_ANI, b: C_ANI2, fade: 0.15, tone: TOM, focus: DC, atmos: { poeira: 6, seed: 4, raios: { x: 0.36, ang: 12, forca: 0.3 } }, layers: ANIL, cam: CAMA };
// sem os raios no fim: o mergulho termina na foto pura da sala de aula, igual ao 1º quadro do trecho 6
const a2: Shot = { a: C_ANI2, b: FIM_T, fade: 0.5, tone: TOM, focus: DC, atmos: { poeira: 6, seed: 4 }, layers: ANIL, cam: CAMA };

for (const [n, c] of [["S1", CAM1], ["S1b", s1b.cam], ["K1", CAMK1], ["S2", CAM2], ["K2", CAMK2], ["C", CAMC], ["A", CAMA]] as [string, Key[]][]) borda(n, c);

export const FIM = FIM_T;
export const SHOTS: Shot[] = [s1x, s1a, s1b, k1, s2, k2, c1, a1, a2];
// Cartão REAL do CDC (15 meses, reserva do plano): fora. A licença das fotos dos marcos do «Learn the Signs. Act Early.» não
// foi confirmada livre (o próprio PLANO.md § 4 deixa a ressalva) e o cartão (132,8 → 136,4) cairia junto do «BREAD» (um texto
// por vez).
export const CARTOES: CartaoReal[] = [];
// DAY 244 · MONTH 8 continua do mergulho do trecho 4 (sem pulo: já entra com escala 1); DAY 366 gira com o Moose na lente;
// DAY 1,461 pisca parado no salto de idade; no mergulho final gira até DAY 3,287 (o trecho 6 segura a partir de 189,14)
export const DIAS: Dia[] = [
  { a: 129.25, b: 131.3, de: 244, ate: 244, t0: 128.0, t1: 129.25, depois: " · MONTH 8" },
  { a: LENTE_A, b: 156.5, de: 244, ate: 366, t0: LENTE_A, t1: LENTE_B },
  { a: 179.4, b: 182.0, de: 1461, ate: 1461, t0: 179.0, t1: 179.4 },
  { a: 187.9, b: 191.5, de: 1461, ate: 3287, t0: 187.95, t1: FIM_T - 0.04 }, // b = o do trecho 6 (mesmo texto): sem piscar na costura
];
