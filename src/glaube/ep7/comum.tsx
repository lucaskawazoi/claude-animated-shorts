// Küster Konrad ep. 7 «Warum feiern Zeugen Jehovas kein Weihnachten?»: medidas e peças comuns aos seis capítulos.
// Só o dono do episódio edita este arquivo; os capítulos (cap1…cap6.tsx) importam daqui e não o mudam.
import React from "react";
import type { Key, Layer } from "../../ponzi/motor";
import { AMBAR, BGP, DS, F, FACE, FOLHA, H, PLACA, RUBI, T, TINTA, Wp, nitido, useNow } from "../kit";
import { boneco, pose } from "../boneco";
import type { Chave, Rig } from "../boneco";

// ---------- costuras entre capítulos (quadro do filme; segundo = quadro / 30) ----------
// O capítulo N vai de Q[N-1] a Q[N]: o 1º plano começa em a = Q[N-1]/30 e o último termina em b = Q[N]/30, sem buraco.
// O que há no ÚLTIMO quadro de um capítulo é o que há no PRIMEIRO do seguinte (fade: 0 no plano que abre):
//   Q[1] cap1→cap2  papel chapado FOLHA (#fbf4e2): o Konrad abre a Bíblia e a câmera mergulha na página até ela encher a lente
//   Q[2] cap2→cap3  preto chapado (as luzes do estúdio apagam depois de «Sein Geburtstag ist es nicht.»)
//   Q[3] cap3→cap4  papel chapado FACE (#f3e6c4): o cartão «1. SPUR» do quadro de cortiça enche a lente
//   Q[4] cap4→cap5  vermelho chapado RUBI (#8e1b1b): o disco do sol de Roma vira vermelho e enche a lente
//   Q[5] cap5→cap6  âmbar chapado AMBAR (#f7c948): a chama da lamparina do cenáculo enche a lente
//   Q[6] fim        o quadro 0 exato: abertura() sem argumentos, câmera [0, 0], z = 0
export const Q = [0, 545, 1085, 2053, 3042, 4082, 5096] as const;   // 0 · 18,17 · 36,17 · 68,43 · 101,40 · 136,07 · 169,87 s (pausas da voz alinhada)

export const pxw = (px: number, d: number) => (px * d) / F;            // px de tela (z = 0) → mundo na profundidade d

// ---------- o calendário de parede do colega (a peça do episódio) ----------
// Folha de papel marfim com o mês no alto e a grade de 6 × 7 dias; um círculo VERMELHO feito à caneta em volta de um dia.
// mes = "APRIL 2026"; ini = coluna do dia 1 (0 = segunda); dias = 30/31; kreis = dia circulado (ou 0); k = 0…1 o traço da caneta;
// mond = mostra as fases da lua sobre a grade (0…1, cap. 6); destaque = texto embaixo do dia circulado («Gedächtnismahl»).
// Semana alemã começa na segunda: MO DI MI DO FR SA SO.
export const Kalender: React.FC<{ w: number; h: number; mes: string; ini: number; dias: number; kreis?: number; k?: number; mond?: number;
  destaque?: string }> = ({ w, h, mes, ini, dias, kreis = 0, k = 1, mond = 0, destaque }) => {
  const t = useNow();
  const top = h * 0.2, cw = w / 7, ch = (h - top - h * 0.03) / 7;
  const pos = (d: number) => { const i = ini + d - 1; return [(i % 7) * cw, top + ch * (1 + Math.floor(i / 7))] as const; };
  const sem = ["MO", "DI", "MI", "DO", "FR", "SA", "SO"];
  const [kx, ky] = kreis ? pos(kreis) : [0, 0];
  const r = Math.min(cw, ch) * 0.62, circ = 2 * Math.PI * r * 1.08;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible", display: "block" }}>
      <rect x={0} y={0} width={w} height={h} fill={FOLHA} stroke={TINTA} strokeWidth={Math.max(3, w * 0.012)} />
      <rect x={0} y={0} width={w} height={top * 0.78} fill={TINTA} />
      <text x={w / 2} y={top * 0.56} textAnchor="middle" fontFamily="Anton" fontSize={top * 0.42} fill={FACE}>{mes}</text>
      {sem.map((s, i) => <text key={s} x={i * cw + cw / 2} y={top + ch * 0.7} textAnchor="middle" fontFamily="Anton" fontSize={ch * 0.42}
        fill={i === 6 ? RUBI : TINTA}>{s}</text>)}
      {Array.from({ length: dias }, (_, j) => { const [x, y] = pos(j + 1);
        return <g key={j}>
          <rect x={x} y={y} width={cw} height={ch} fill="none" stroke={TINTA} strokeOpacity={0.35} strokeWidth={Math.max(1, w * 0.003)} />
          <text x={x + cw / 2} y={y + ch * 0.66} textAnchor="middle" fontFamily="Anton" fontSize={ch * 0.5} fill={(ini + j) % 7 === 6 ? RUBI : TINTA}>{j + 1}</text>
        </g>; })}
      {mond > 0 && Array.from({ length: dias }, (_, j) => { const [x, y] = pos(j + 1), f = ((j + 1) / 29.5) * 2 * Math.PI;   // fase só como desenho
        return <circle key={`m${j}`} cx={x + cw * 0.82} cy={y + ch * 0.2} r={ch * 0.1 * mond} fill={Math.cos(f) > 0 ? FACE : TINTA}
          stroke={TINTA} strokeWidth={1} opacity={mond} />; })}
      {kreis > 0 && k > 0 && <ellipse cx={kx + cw / 2} cy={ky + ch / 2} rx={r * 1.1} ry={r * 0.92} fill="none" stroke={RUBI}
        strokeWidth={Math.max(4, w * 0.018)} strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * (1 - k)}
        transform={`rotate(${-20 + 2 * Math.sin(t)} ${kx + cw / 2} ${ky + ch / 2})`} />}
      {destaque && kreis > 0 && <text x={kx + cw / 2} y={ky + ch * 1.45} textAnchor="middle" fontFamily="Anton" fontSize={ch * 0.34} fill={RUBI}>{destaque}</text>}
    </svg>
  );
};
// Datas reais do Gedächtnismahl (jw.org, conferidas no fatos-1.md, Adendo 2): o círculo pula de ano a ano.
// mes, coluna do dia 1 (0 = segunda), dias, dia circulado
export const GEDAECHTNIS = {
  2024: { mes: "MÄRZ 2024", ini: 4, dias: 31, kreis: 24 },
  2025: { mes: "APRIL 2025", ini: 1, dias: 30, kreis: 12 },
  2026: { mes: "APRIL 2026", ini: 2, dias: 30, kreis: 2 },
  2027: { mes: "MÄRZ 2027", ini: 0, dias: 31, kreis: 22 },
} as const;

// ---------- o quadro 0 (e o último quadro): a festa de Natal da firma (`firma`) ----------
// Medidas em px de tela com a câmera em [0, 0], z = 0 (origem no centro do quadro 1080×1920; y de tela = 960 + y).
// A mesa comprida da festa entra pelo meio; a cadeira VAZIA da frente, à direita, é a do colega (a pintura já a traz).
// O Konrad em primeiro plano à esquerda, do peito para cima, olhando para a cadeira vazia (cabeça em y ≈ 1270–1500, abaixo
// da faixa da legenda y 980–1130). Dois colegas de pé, ao fundo, erguendo a caneca; o chefe na cabeceira. Placa no alto.
export const D_KONRAD0 = 5.6, D_PLACA0 = 9.5;
export const KONRAD0: Rig = { expr: "nachdenklich", olhar: [16, 8], cab: 6 };
export const COLEGAS0 = {   // px, py = ponto do PÉ na pintura (1024×1536); d = profundidade; hpx = altura em px de tela com a câmera em [0, 0]
  chef: { figur: "chef", px: 512, py: 596, d: 16.2, hpx: 190, rig: { expr: "lachen", bd1: -120, bd2: -40 } as Rig },
  kollegin: { figur: "kollegin", px: 400, py: 690, d: 12, hpx: 270, rig: { expr: "lachen", be1: 110, be2: 40 } as Rig },
  kollege: { figur: "kollege", px: 700, py: 690, d: 12, hpx: 270, rig: { expr: "neutral", bd1: -95, bd2: -60, olhar: [-12, 0] } as Rig },
} as const;
export const colega = (nome: keyof typeof COLEGAS0, chaves: Chave[] = [], extra: Record<string, unknown> = {}): Layer => {
  const c = COLEGAS0[nome], [x, y] = Wp(c.px, c.py, c.d);
  return boneco(c.figur, x, y, c.d, pxw(c.hpx, c.d), pose(chaves, c.rig), { sharp: true, ...extra });
};
// Camadas do quadro 0. Sem argumentos = o quadro 0 exato: é assim que o último plano termina.
// O cap. 1 passa as chaves do Konrad e camadas extras (a caneca que bate, a placa que sobe).
export const abertura = (konrad: Chave[] = [], extra: Layer[] = []): Layer[] => [
  ...nitido(BGP("firma")),
  colega("chef"), colega("kollegin"), colega("kollege"),
  boneco("konrad", pxw(-360, D_KONRAD0), pxw(1920 + 120 - 960, D_KONRAD0), D_KONRAD0, pxw(760, D_KONRAD0), pose(konrad, KONRAD0), { sharp: true }),
  T("KEIN WEIHNACHTEN?", 0, pxw(300 - 960, D_PLACA0), D_PLACA0, 84, -1, PLACA),
  ...extra,
];

// Saída do laço (cap. 6): a câmera chega ao quadro 0 e segura. `de` e `z0` = onde a câmera está em t0; em t1 está em [0, 0], z = 0.
export const saida = (t0: number, t1: number, de: [number, number], z0: number): Key[] => [
  [t0, de[0], de[1], z0, 0, "io"], [t1, 0, 0, 0, 0, "o"],
];
export { AMBAR, FACE, FOLHA, RUBI, TINTA };
