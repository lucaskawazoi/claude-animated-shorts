// Küster Konrad ep. 5 «Warum hat der Adventskranz vier Kerzen?»: medidas e peças comuns aos seis capítulos.
// Só o dono do episódio edita este arquivo; os capítulos (cap1…cap6.tsx) importam daqui e não o mudam.
import React from "react";
import type { Key, Layer } from "../../ponzi/motor";
import { AMBAR, BGP, F, FACE, FOLHA, H, PLACA, RUBI, T, TINTA, nitido, useNow } from "../kit";
import { boneco, pose } from "../boneco";
import type { Chave, Rig } from "../boneco";

// ---------- costuras entre capítulos (quadro do filme; segundo = quadro / 30) ----------
// O capítulo N vai de Q[N-1] a Q[N]: o 1º plano começa em a = Q[N-1]/30 e o último termina em b = Q[N]/30, sem buraco.
// O que há no ÚLTIMO quadro de um capítulo é o que há no PRIMEIRO do seguinte (fade: 0 no plano que abre):
//   Q[1] cap1→cap2  âmbar chapado AMBAR (#f7c948): a câmera mergulha na chama de uma vela da coroa até ela encher a lente
//   Q[2] cap2→cap3  preto chapado (as luzes do estúdio apagam)
//   Q[3] cap3→cap4  papel chapado FOLHA (#fbf4e2): o cartão «HAMBURG?» do quadro de cortiça enche a lente
//   Q[4] cap4→cap5  papel chapado FACE (#f3e6c4): uma folha de papel (página do livro de Wichern) cruza a lente
//   Q[5] cap5→cap6  vermelho chapado RUBI (#8e1b1b): a fita vermelha do códice no atril de Roma enche a lente
//   Q[6] fim        o quadro 0 exato: abertura() sem argumentos, câmera [0, 0], z = 0
export const Q = [0, 498, 1262, 2192, 3332, 4209, 5055] as const;   // 0 · 16,6 · 42,07 · 73,07 · 111,07 · 140,3 · 168,5 s

// ---------- a coroa (e a roda de Wichern) ----------
// Vista de leve por cima: anel elíptico de papel preto recortado (agulhas em renda), laços vermelhos, velas marfim, chama âmbar.
// n = quantas velas; luz(i, t) = 0 apagada … 1 acesa; fumaca(i, t) = 0…1 fio de fumaça subindo (o capítulo controla quando);
// rad = 0 coroa … 1 roda de carroça de madeira (aro grosso, raios e cubo; as agulhas somem). Velas TODAS do mesmo tamanho e cor
// (o arquivo do Rauhes Haus só tem um desenho, com velas iguais: nada de vela grande/pequena nem de vermelha/branca por dia).
// Medidas internas (fração do box w × h): anel com centro (0,5 w; 0,74 h), raios 0,44 w × 0,2 h; vela = 0,36 h (0,25 h com n > 8).
// Verde da coroa em papel recortado: ramos de pinheiro DEITADOS ao longo do anel (caule tangente, agulhas curtas dos dois
// lados, como pena), laços vermelhos e bolinhas âmbar. Nada de agulha espetada para fora: no ep. 5 o espectador novo leu
// o anel de agulhas radiais como coroa de espinhos (12/12). Copie esta função em vez de desenhar outro verde.
// Papel verde-pinheiro só na coroa: preto puro foi lido duas vezes como espinho/arame farpado (espectador novo, 12/12).
export const PINHO = "#3f6b3a", PINHO_ESC = "#1f3b20";
export const gruen = (cx: number, cy: number, rx: number, ry: number, w: number, h: number) => {
  const N = 64, L = w * 0.15, ag = w * 0.03, sw = Math.max(1.4, w * 0.005);
  const ramos = Array.from({ length: N }, (_, k) => {
    const a = (k * 2 * Math.PI) / N + 0.05 * Math.sin(k * 5.1), r = (k % 2 ? 0.93 : 1.07) + 0.03 * Math.sin(k * 2.7);
    const x = cx + rx * r * Math.cos(a), y = cy + ry * r * Math.sin(a);
    const tg = (Math.atan2(ry * Math.cos(a), -rx * Math.sin(a)) * 180) / Math.PI + 12 * Math.sin(k * 3.3);
    return { x, y, tg, k };
  });
  const ramo = (x: number, y: number, tg: number, k: number) => (
    <g key={k} transform={`translate(${x} ${y}) rotate(${tg})`}>
      <path d={`M${-L / 2} 0 L${L / 2} 0`} stroke={PINHO_ESC} strokeWidth={sw * 1.6} />
      {Array.from({ length: 7 }, (_, j) => { const u = -L / 2 + (j + 0.5) * (L / 7);
        return <path key={j} d={`M${u} 0 l${ag * 0.7} ${-ag} M${u} 0 l${ag * 0.7} ${ag}`} stroke={PINHO} strokeWidth={sw * 1.3} strokeLinecap="round" />; })}
    </g>
  );
  return (
    <>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={PINHO_ESC} strokeWidth={h * 0.12} />
      {ramos.map((g) => ramo(g.x, g.y, g.tg, g.k))}
      {Array.from({ length: 10 }, (_, k) => { const a = (k * 2 * Math.PI) / 10 + 0.31, x = cx + rx * 1.02 * Math.cos(a), y = cy + ry * 1.02 * Math.sin(a);
        return <circle key={`b${k}`} cx={x} cy={y} r={w * 0.011} fill={AMBAR} stroke={TINTA} strokeWidth={sw} />; })}
      {[0, 1, 2, 3].map((k) => { const a = (k * Math.PI) / 2 + Math.PI / 4, x = cx + rx * 1.03 * Math.cos(a), y = cy + ry * 1.03 * Math.sin(a);
        return <g key={`l${k}`}>
          <path d={`M${x} ${y} l${-w * 0.035} ${-h * 0.025} l0 ${h * 0.05} z M${x} ${y} l${w * 0.035} ${-h * 0.025} l0 ${h * 0.05} z`} fill={RUBI} stroke={TINTA} strokeWidth={w * 0.004} />
          <circle cx={x} cy={y} r={w * 0.009} fill={RUBI} stroke={TINTA} strokeWidth={w * 0.003} /></g>; })}
    </>
  );
};
export const KranzBox = { cx: 0.5, cy: 0.74, rx: 0.44, ry: 0.2, vela: 0.36 };
export const Kranz: React.FC<{ w: number; h: number; n?: number; luz?: (i: number, t: number) => number; rad?: number;
  fumaca?: (i: number, t: number) => number; id?: string }> = ({ w, h, n = 4, luz = () => 0, rad = 0, fumaca, id = "k" }) => {
  const t = useNow();
  const cx = w * KranzBox.cx, cy = h * KranzBox.cy, rx = w * KranzBox.rx, ry = h * KranzBox.ry;
  const vw = n > 8 ? w * 0.024 : w * 0.06, vh = h * KranzBox.vela * (n > 8 ? 0.7 : 1);
  const velas = Array.from({ length: n }, (_, i) => {
    const a = Math.PI / 9 + (i * 2 * Math.PI) / n;   // girado 20° para nenhuma vela da frente tapar a de trás
    return { i, x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a) };
  }).sort((p, q) => p.y - q.y);
  const anel = (metade: "tras" | "frente") => (
    <g clipPath={`url(#${id}-${metade})`}>
      <g opacity={rad}>
        {Array.from({ length: 12 }, (_, k) => { const a = (k * Math.PI) / 6;
          return <line key={k} x1={cx} y1={cy} x2={cx + rx * Math.cos(a)} y2={cy + ry * Math.sin(a)} stroke={TINTA} strokeWidth={w * 0.012} />; })}
        <ellipse cx={cx} cy={cy} rx={w * 0.05} ry={h * 0.022} fill={TINTA} />
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={TINTA} strokeWidth={h * 0.045} />
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={FACE} strokeOpacity={0.3} strokeWidth={h * 0.005} />
      </g>
      <g opacity={1 - rad}>{gruen(cx, cy, rx, ry, w, h)}</g>
    </g>
  );
  const vela = (v: { i: number; x: number; y: number }) => {
    const on = Math.max(0, Math.min(1, luz(v.i, t)));
    const fl = 1 + 0.06 * Math.sin(t * 23 + v.i * 1.7) + 0.04 * Math.sin(t * 37 + v.i);
    const fh = vh * 0.32 * on * fl, fwid = vw * 0.55 * Math.sqrt(on), topo = v.y - vh;
    const fu = fumaca ? Math.max(0, Math.min(1, fumaca(v.i, t))) : 0;
    return (
      <g key={v.i}>
        <rect x={v.x - vw / 2} y={topo} width={vw} height={vh} fill={FOLHA} stroke={TINTA} strokeWidth={Math.max(1.5, w * 0.004)} />
        <line x1={v.x} y1={topo} x2={v.x} y2={topo - vh * 0.06} stroke={TINTA} strokeWidth={Math.max(1.5, w * 0.004)} />
        {on > 0 && <>
          <ellipse cx={v.x} cy={topo - fh * 0.45} rx={fwid * 2.6} ry={fh * 1.4} fill={`url(#${id}-glow)`} />
          <path d={`M${v.x} ${topo - fh * 1.05} C${v.x + fwid} ${topo - fh * 0.45} ${v.x + fwid * 0.8} ${topo + fh * 0.02} ${v.x} ${topo + fh * 0.02}
            C${v.x - fwid * 0.8} ${topo + fh * 0.02} ${v.x - fwid} ${topo - fh * 0.45} ${v.x} ${topo - fh * 1.05} z`} fill={AMBAR} stroke={TINTA} strokeWidth={Math.max(1, w * 0.002)} />
          <ellipse cx={v.x} cy={topo - fh * 0.3} rx={fwid * 0.35} ry={fh * 0.28} fill={FOLHA} />
        </>}
        {fu > 0 && fu < 1 && <path d={`M${v.x} ${topo} q${vw * 0.8} ${-vh * 0.2} 0 ${-vh * 0.4} t0 ${-vh * 0.4}`} fill="none" stroke={FACE}
          strokeOpacity={0.75 * (1 - fu)} strokeWidth={Math.max(2, w * 0.006)} transform={`translate(0 ${-vh * 0.35 * fu})`} />}
      </g>
    );
  };
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id={`${id}-glow`}><stop offset="0" stopColor={AMBAR} stopOpacity={0.55} /><stop offset="1" stopColor={AMBAR} stopOpacity={0} /></radialGradient>
        <clipPath id={`${id}-tras`}><rect x={-w} y={-h} width={3 * w} height={h + cy} /></clipPath>
        <clipPath id={`${id}-frente`}><rect x={-w} y={cy} width={3 * w} height={2 * h} /></clipPath>
      </defs>
      {anel("tras")}
      {velas.filter((v) => v.y <= cy).map(vela)}
      {anel("frente")}
      {velas.filter((v) => v.y > cy).map(vela)}
    </svg>
  );
};
// Posição de cada vela dentro do box (fração de w e h; o topo do pavio), para mirar a câmera numa chama: velaXY(i, n)
export const velaXY = (i: number, n = 4): [number, number] => {
  const a = Math.PI / 9 + (i * 2 * Math.PI) / n;
  return [KranzBox.cx + KranzBox.rx * Math.cos(a), KranzBox.cy + KranzBox.ry * Math.sin(a) - KranzBox.vela * (n > 8 ? 0.7 : 1)];
};

// ---------- o quadro 0 (e o último quadro): a sala (`stube`) com a coroa na mesa da frente ----------
// Medidas em px de tela com a câmera em [0, 0], z = 0 (origem no centro do quadro 1080×1920; y de tela = 960 + y).
// Tudo abaixo da faixa da legenda (y 980–1130): o anel no tampo da mesa (y ≈ 1600), a chama mais alta em y ≈ 1230; o Konrad
// atrás da mesa, à esquerda, do peito para cima (cabeça em y ≈ 1280–1510); a placa «WARUM VIER?» no alto.
export const D_MESA = 7, D_KRANZ = 6.9, D_KONRAD = 8, D_PLACA0 = 9.5;
export const pxw = (px: number, d: number) => (px * d) / F;            // px de tela (z = 0) → mundo na profundidade d
export const KRANZ0 = { x: 125, y: 1466, w: 820, h: 560 };              // centro e tamanho do box da coroa, px de tela
export const KRANZ_W: [number, number] = [pxw(KRANZ0.x, D_KRANZ), pxw(KRANZ0.y - 960, D_KRANZ)];
// alvo de câmera numa chama da coroa do quadro 0 (mundo, na d da coroa)
export const chama0 = (i: number): [number, number] => {
  const [fx, fy] = velaXY(i);
  return [pxw(KRANZ0.x + (fx - 0.5) * KRANZ0.w, D_KRANZ), pxw(KRANZ0.y - 960 + (fy - 0.5) * KRANZ0.h - 30, D_KRANZ)];
};
// Mesa da frente: toalha marfim (FACE) no tampo, com um caminho vermelho rendado no meio, e a frente da mesa em papel preto
// com barra rendada; de y 1560 até o pé do quadro. A coroa preta assenta no marfim (preto sobre preto sumia).
export const Mesa: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  // da direita para a esquerda: o polígono vem de (100% 0) e volta pela borda de baixo (sem cruzar)
  const dentes = (n: number) => Array.from({ length: n + 1 }, (_, k) => `${100 - (k * 100) / n}% ${k % 2 ? 100 : 70}%`).join(",");
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: TINTA }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: "52%", background: FACE, clipPath: `polygon(0 0,100% 0,${dentes(40)})` }} />
      <div style={{ position: "absolute", left: "30%", right: "24%", top: 0, height: "62%", background: RUBI, clipPath: `polygon(0 0,100% 0,${dentes(12)})` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: Math.max(3, h * 0.015), background: TINTA, opacity: 0.5 }} />
    </div>
  );
};
export const KONRAD0: Rig = { expr: "nachdenklich", olhar: [16, 14], cab: 4 };   // o Konrad do quadro 0: olhando para a coroa
// Camadas do quadro 0. Sem argumentos = o quadro 0 exato (todas as velas apagadas): é assim que o último plano termina.
// O cap. 1 passa a sua luz (uma vela acende em cada palavra do título), as chaves do Konrad e camadas extras.
export const abertura = (luz: (i: number, t: number) => number = () => 0, konrad: Chave[] = [], extra: Layer[] = []): Layer[] => [
  ...nitido(BGP("stube")),
  boneco("konrad", pxw(-355, D_KONRAD), pxw(1900 - 960, D_KONRAD), D_KONRAD, pxw(620, D_KONRAD), pose(konrad, KONRAD0), { sharp: true }),
  H((w, h) => <Mesa w={w} h={h} />, 0, pxw(1560 + 200 - 960, D_MESA), D_MESA, pxw(1400, D_MESA), pxw(400, D_MESA), { sharp: true }),
  H((w, h) => <Kranz w={w} h={h} luz={luz} id="k0" />, KRANZ_W[0], KRANZ_W[1], D_KRANZ, pxw(KRANZ0.w, D_KRANZ), pxw(KRANZ0.h, D_KRANZ), { sharp: true }),
  T("WARUM VIER?", 0, pxw(330 - 960, D_PLACA0), D_PLACA0, 92, -1, PLACA),
  ...extra,
];

// Saída do laço (cap. 6): a câmera chega ao quadro 0 e segura. `de` e `z0` = onde a câmera está em t0; em t1 está em [0, 0], z = 0.
export const saida = (t0: number, t1: number, de: [number, number], z0: number): Key[] => [
  [t0, de[0], de[1], z0, 0, "io"], [t1, 0, 0, 0, 0, "o"],
];
