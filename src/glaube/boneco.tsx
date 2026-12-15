// Küster Konrad e o elenco como rig em React: porta fiel de konrad.py (SVG + GSAP) do canal — mesmas formas, cores e pivôs
// (svgOrigin dos braços, pernas e cabeça), viewBox -300 -680 600 760, pés em y = 0 (sola do sapato em y = 19).
// O estado num instante é um Rig; o componente recebe rig(t) (t = segundo do filme). Montar o rig: pose([[t, {…}], …]),
// com andar(t0, dur) e pulo(t) espalhados nas chaves. Camada: boneco(figur, xw, yF, d, hw, rig) — pés exatamente em (xw, yF);
// andar pelo mundo: extra.caminho (vem(...)).
import React from "react";
import type { Layer, Mv } from "../ponzi/motor";
import NIVEIS from "./niveis.json";
import { F, FACE, TINTA, RUBI, backOut, clamp, useNow } from "./kit";
import type { V2 } from "./kit";

let NIV = NIVEIS as number[];
// episódio: setNiveis(niveis do episódio) no index dele, antes do 1º quadro (o padrão é a amostra de 40 s)
export const setNiveis = (n: number[]) => { NIV = n; };

// ---------- rosto (as mesmas formas do konrad.py, em SVG cru) ----------
const olho = (tipo: string, s: number) => {
  const cx = s * 40, cy = -8;
  switch (tipo) {
    case "dot": return `<ellipse cx="${cx}" cy="${cy}" rx="9" ry="13" fill="${TINTA}"/>`;
    case "wide": return `<circle cx="${cx}" cy="${cy}" r="19" fill="#fff" stroke="${TINTA}" stroke-width="4"/><circle cx="${cx}" cy="${cy + 2}" r="8" fill="${TINTA}"/>`;
    case "tiny": return `<circle cx="${cx}" cy="${cy}" r="21" fill="#fff" stroke="${TINTA}" stroke-width="4"/><circle cx="${cx}" cy="${cy}" r="3.5" fill="${TINTA}"/>`;
    case "happy": return `<path d="M${cx - 14} ${cy + 5} Q${cx} ${cy - 15} ${cx + 14} ${cy + 5}" fill="none" stroke="${TINTA}" stroke-width="6" stroke-linecap="round"/>`;
    case "half": return `<ellipse cx="${cx}" cy="${cy + 3}" rx="10" ry="7" fill="${TINTA}"/><line x1="${cx - 15}" y1="${cy - 3}" x2="${cx + 15}" y2="${cy - 3}" stroke="${TINTA}" stroke-width="5" stroke-linecap="round"/>`;
    case "side": return `<ellipse cx="${cx + 7}" cy="${cy}" rx="8" ry="12" fill="${TINTA}"/>`;
    case "up": return `<ellipse cx="${cx}" cy="${cy - 7}" rx="8" ry="11" fill="${TINTA}"/>`;
    case "closed": return `<path d="M${cx - 13} ${cy} Q${cx} ${cy + 9} ${cx + 13} ${cy}" fill="none" stroke="${TINTA}" stroke-width="6" stroke-linecap="round"/>`;
    case "sad": return `<ellipse cx="${cx}" cy="${cy + 3}" rx="8" ry="10" fill="${TINTA}"/>`;
  }
  throw new Error("olho: " + tipo);
};
const sobr = (s: number, dentro: number, fora: number, w = 8) => {
  const xi = s * 40 - s * 18, xo = s * 40 + s * 18;
  return `<line x1="${xi}" y1="${-50 + dentro}" x2="${xo}" y2="${-50 + fora}" stroke="${TINTA}" stroke-width="${w}" stroke-linecap="round"/>`;
};
// nome: [olho esq, olho dir, sobrancelha esq (dentro, fora), sobrancelha dir, boca de repouso]
export const EXPR = {
  neutral: ["dot", "dot", [0, 0], [0, 0], "line"],
  verwirrt: ["dot", "wide", [6, -2], [-16, -10], "wavy"],
  skeptisch: ["half", "dot", [4, 4], [-14, -18], "smirk"],
  wissend: ["half", "half", [2, -4], [2, -4], "smirk"],
  ueberrascht: ["wide", "wide", [-18, -14], [-18, -14], "O"],
  ehrfuerchtig: ["up", "up", [-10, -2], [-10, -2], "smile"],
  aha: ["wide", "wide", [-14, -10], [-14, -10], "smile"],
  begeistert: ["happy", "happy", [-12, -8], [-12, -8], "bigsmile"],
  traurig: ["sad", "sad", [-14, 6], [-14, 6], "frown"],
  wuetend: ["dot", "dot", [12, -6], [12, -6], "frown"],
  lachen: ["happy", "happy", [-6, -10], [-6, -10], "laugh"],
  nachdenklich: ["side", "side", [0, -6], [-12, -4], "side"],
  schock: ["tiny", "tiny", [-22, -16], [-22, -16], "scream"],
  zwinkern: ["dot", "closed", [-6, -10], [6, 4], "smirk"],
} as const;
export type Expr = keyof typeof EXPR;
const BOCA = {
  line: `<path d="M-22 0 L22 0" fill="none" stroke="${TINTA}" stroke-width="7" stroke-linecap="round"/>`,
  smile: `<path d="M-28 -6 Q0 22 28 -6" fill="none" stroke="${TINTA}" stroke-width="7" stroke-linecap="round"/>`,
  frown: `<path d="M-26 10 Q0 -12 26 10" fill="none" stroke="${TINTA}" stroke-width="7" stroke-linecap="round"/>`,
  smirk: `<path d="M-22 4 Q6 10 26 -10" fill="none" stroke="${TINTA}" stroke-width="7" stroke-linecap="round"/>`,
  wavy: `<path d="M-26 2 q6.5 -9 13 0 t13 0 t13 0 t13 0" fill="none" stroke="${TINTA}" stroke-width="6" stroke-linecap="round"/>`,
  side: `<path d="M-4 4 Q12 0 26 -4" fill="none" stroke="${TINTA}" stroke-width="7" stroke-linecap="round"/>`,
  O: `<ellipse cx="0" cy="4" rx="12" ry="16" fill="#3a0d0d" stroke="${TINTA}" stroke-width="5"/>`,
  bigsmile: `<path d="M-34 -6 Q0 44 34 -6 Z" fill="#3a0d0d" stroke="${TINTA}" stroke-width="6" stroke-linejoin="round"/>`,
  laugh: `<path d="M-38 -10 Q0 56 38 -10 Z" fill="#3a0d0d" stroke="${TINTA}" stroke-width="6" stroke-linejoin="round"/><path d="M-16 22 Q0 12 16 22" fill="${RUBI}"/>`,
  scream: `<ellipse cx="0" cy="10" rx="22" ry="30" fill="#3a0d0d" stroke="${TINTA}" stroke-width="6"/>`,
  f1: `<ellipse cx="0" cy="2" rx="15" ry="6" fill="#3a0d0d" stroke="${TINTA}" stroke-width="5"/>`,
  f2: `<ellipse cx="0" cy="4" rx="17" ry="12" fill="#3a0d0d" stroke="${TINTA}" stroke-width="5"/>`,
  f3: `<ellipse cx="0" cy="6" rx="19" ry="18" fill="#3a0d0d" stroke="${TINTA}" stroke-width="5"/>`,
};
export type Boca = keyof typeof BOCA;
const rostoSvg = (e: Expr) => { const [oe, od, se, sd] = EXPR[e]; return olho(oe, -1) + olho(od, 1) + sobr(-1, se[0], se[1]) + sobr(1, sd[0], sd[1]); };

// ---------- cabelos, barbas, chapéus, extras ----------
const BRILLE = `<circle cx="-40" cy="-8" r="29" fill="none" stroke="${TINTA}" stroke-width="6"/><circle cx="40" cy="-8" r="29" fill="none" stroke="${TINTA}" stroke-width="6"/>`
  + `<path d="M-12 -10 Q0 -18 12 -10" fill="none" stroke="${TINTA}" stroke-width="6"/>`;
const TUFOS = `<path d="M-116 -30 q-14 -26 4 -48 q-2 20 14 26 q-6 -26 12 -40 q0 22 12 30" fill="${TINTA}"/>`
  + `<path d="M116 -30 q14 -26 -4 -48 q2 20 -14 26 q6 -26 -12 -40 q0 22 -12 30" fill="${TINTA}"/>`;
const CURTO = `<path d="M-114 -18 C-116 -96 -64 -126 0 -126 C64 -126 116 -96 114 -18 C96 -62 40 -84 -20 -74 C-60 -68 -96 -50 -114 -18 Z" fill="${TINTA}"/>`;
const ESPETADO = `<path d="M-114 -20 L-118 -70 L-92 -78 L-96 -112 L-62 -104 L-50 -136 L-22 -112 L0 -142 L22 -112 L52 -134 L62 -102 L98 -110 L92 -76 L118 -68 L114 -20 C80 -70 -80 -70 -114 -20 Z" fill="${TINTA}"/>`;
const LONGO = `<path d="M-118 40 C-140 -60 -90 -132 0 -132 C90 -132 140 -60 118 40 C112 -40 70 -90 0 -90 C-70 -90 -112 -40 -118 40 Z" fill="${TINTA}"/>`;
const PANO = `<path d="M-130 70 C-150 -80 -80 -140 0 -140 C80 -140 150 -80 130 70 L106 70 C116 -30 70 -100 0 -100 C-70 -100 -116 -30 -106 70 Z" fill="${TINTA}"/>`;
const BARBA_BRANCA = `<path d="M-92 40 C-96 110 -50 150 0 156 C50 150 96 110 92 40 C70 86 40 96 0 96 C-40 96 -70 86 -92 40 Z" fill="${FACE}" stroke="${TINTA}" stroke-width="6"/>`;
const BARBA_PRETA = `<path d="M-90 46 C-90 110 -46 150 0 152 C46 150 90 110 90 46 C70 84 40 94 0 94 C-40 94 -70 84 -90 46 Z" fill="${TINTA}"/>`;
const LOURO = ([[-104, -40, -60], [-92, -74, -40], [-66, -100, -20], [-32, -114, -8], [104, -40, 60], [92, -74, 40], [66, -100, 20], [32, -114, 8]] as const)
  .map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="16" ry="8" transform="rotate(${r} ${x} ${y})" fill="#d9a441" stroke="${TINTA}" stroke-width="4"/>`).join("");
const BARRETE = `<path d="M-96 -86 C-90 -150 90 -150 96 -86 Z" fill="${RUBI}" stroke="${TINTA}" stroke-width="6"/>`;
const CAJADO = `<path d="M-150 -560 q-30 0 -30 30 M-150 -560 L-150 0" stroke="${TINTA}" stroke-width="16" fill="none" stroke-linecap="round"/>`;
const ROLO = `<rect x="70" y="-250" width="34" height="120" rx="10" fill="${FACE}" stroke="${TINTA}" stroke-width="5"/>`;
const ZWEISPITZ = `<path d="M-180 -64 Q-90 -250 0 -230 Q90 -250 180 -64 Q0 -130 -180 -64 Z" fill="${TINTA}"/>`
  + `<circle cx="0" cy="-150" r="20" fill="${RUBI}" stroke="${FACE}" stroke-width="5"/>`;
const MITRA = `<path d="M-84 -88 L-74 -200 L0 -270 L74 -200 L84 -88 Q0 -110 -84 -88 Z" fill="${FACE}" stroke="${TINTA}" stroke-width="7"/>`
  + `<path d="M0 -240 V-110 M-34 -184 H34" stroke="${RUBI}" stroke-width="14"/>`;
const KURHUT = `<path d="M-96 -92 C-96 -200 96 -200 96 -92 Z" fill="${RUBI}" stroke="${TINTA}" stroke-width="7"/>`
  + `<rect x="-104" y="-112" width="208" height="34" rx="10" fill="${FACE}" stroke="${TINTA}" stroke-width="6"/>`
  + [-70, -35, 0, 35, 70].map((x) => `<circle cx="${x}" cy="-95" r="5" fill="${TINTA}"/>`).join("")
  + `<path d="M0 -236 V-176 M-20 -214 H20" stroke="#d9a441" stroke-width="10"/>`;
const KAMILAVKA = `<path d="M-98 -150 C-152 -60 -150 60 -128 124 L-106 112 C-124 40 -120 -40 -98 -90 Z M98 -150 C152 -60 150 60 128 124 L106 112 C124 40 120 -40 98 -90 Z" fill="${TINTA}"/>`
  + `<path d="M-98 -84 L-98 -196 Q0 -216 98 -196 L98 -84 Q0 -108 -98 -84 Z" fill="${TINTA}" stroke="${FACE}" stroke-width="5"/>`;
const KRONE = `<path d="M-92 -92 L-92 -176 L-48 -130 L0 -196 L48 -130 L92 -176 L92 -92 Q0 -112 -92 -92 Z" fill="#d9a441" stroke="${TINTA}" stroke-width="7"/>`;
const PICKELHAUBE = `<path d="M-100 -86 C-100 -176 100 -176 100 -86 Z" fill="${TINTA}"/><path d="M-118 -80 H118" stroke="${TINTA}" stroke-width="16" stroke-linecap="round"/>`
  + `<path d="M-14 -168 L0 -236 L14 -168 Z" fill="#d9a441" stroke="${TINTA}" stroke-width="5"/><circle cx="0" cy="-130" r="16" fill="#d9a441" stroke="${FACE}" stroke-width="4"/>`;
const SCHNAUZ = `<path d="M-70 40 Q-40 20 0 36 Q40 20 70 40 Q40 52 0 46 Q-40 52 -70 40 Z" fill="${FACE}" stroke="${TINTA}" stroke-width="5"/>`;
// de costas: a nuca. Careca (TUFOS) mostra a coroa de cabelo baixa; os outros, a cabeça inteira de cabelo/pano.
const NUCA_TUFOS = `<path d="M-113 -8 C-108 58 -60 100 0 104 C60 100 108 58 113 -8 C92 40 50 60 0 62 C-50 60 -92 40 -113 -8 Z" fill="${TINTA}"/>`;

type Figur = { haar: string; bart?: string; hut?: string; brille?: boolean; kragen?: string; chaves?: boolean; kleid?: string;
  schild?: string; schild_cor?: string; extra?: string };
export const FIGUREN: Record<string, Figur> = {
  konrad: { haar: TUFOS, brille: true, kragen: RUBI, chaves: true },
  christ: { haar: CURTO, schild: "CHRIST" },
  skeptiker: { haar: ESPETADO, brille: true, schild: "SKEPTIKER", schild_cor: RUBI },
  mose: { haar: LONGO, bart: BARBA_BRANCA, schild: "MOSE", extra: CAJADO },
  maria: { haar: PANO, schild: "MARIA" },
  magdalena: { haar: PANO, schild: "MAGDALENA" },
  salome: { haar: PANO, schild: "SALOME" },
  juenger: { haar: PANO, bart: BARBA_PRETA, schild: "JÜNGER" },
  konstantin: { haar: CURTO, hut: LOURO, kleid: RUBI, schild: "KONSTANTIN" },
  herold: { haar: CURTO, extra: ROLO, schild: "HEROLD" },
  richter: { haar: CURTO, hut: BARRETE, kleid: RUBI, brille: true },
  kind: { haar: ESPETADO },
  vater: { haar: CURTO },
  // ep. 2 «Kirchensteuer»
  napoleon: { haar: CURTO, hut: ZWEISPITZ, schild: "NAPOLEON" },
  bischof: { haar: CURTO, hut: KURHUT, kleid: RUBI, schild: "FÜRSTBISCHOF" },
  fuerst: { haar: CURTO, hut: KRONE, schild: "FÜRST" },
  petrus: { haar: LONGO, bart: BARBA_PRETA, schild: "PETRUS" },
  pharisaeer: { haar: PANO, bart: BARBA_BRANCA, schild: "PHARISÄER" },
  einnehmer: { haar: PANO, bart: BARBA_PRETA, schild: "EINNEHMER" },
  beamter: { haar: CURTO, brille: true, schild: "FINANZAMT" },
  moench: { haar: PANO, schild: "MÖNCH" },
  // ep. 3 «Kirchenaustritt»
  standesbeamter: { haar: CURTO, brille: true, schild: "STANDESAMT" },
  pfarrer: { haar: CURTO, kragen: FACE, schild: "PFARRER" },
  bismarck: { haar: CURTO, hut: PICKELHAUBE, bart: SCHNAUZ, schild: "BISMARCK" },
  richter1873: { haar: CURTO, hut: BARRETE, kleid: RUBI, brille: true, schild: "RICHTER 1873" },
  // ep. 4 «Katholisch, evangelisch, orthodox» (1º episódio inteiro no filme em camadas)
  papst: { haar: CURTO, hut: MITRA, kleid: FACE, schild: "PAPST" },
  patriarch: { haar: CURTO, hut: KAMILAVKA, bart: BARBA_BRANCA, schild: "PATRIARCH" },
  gesandter: { haar: CURTO, hut: BARRETE, kleid: RUBI, schild: "GESANDTER" },
  luther: { haar: PANO, schild: "LUTHER" },
  ablassprediger: { haar: CURTO, kleid: FACE, schild: "ABLASSPREDIGER" },
  korinther: { haar: PANO, bart: BARBA_PRETA },
  korintherin: { haar: LONGO },
  katholik: { haar: CURTO, hut: BARRETE, kleid: RUBI, schild: "KATHOLIK" },
  lutheraner: { haar: CURTO, kragen: FACE, schild: "LUTHERANER" },
  // ep. 5 «Adventskranz»
  wichern: { haar: CURTO, kragen: FACE, schild: "WICHERN" },
  gregor: { haar: CURTO, hut: MITRA, kleid: FACE, schild: "GREGOR DER GROSSE" },
  // ep. 7 «Zeugen Jehovas und Weihnachten»
  zeuge: { haar: CURTO, kragen: FACE, schild: "ZEUGE JEHOVAS" },
  kollege: { haar: CURTO, kragen: FACE },
  chef: { haar: CURTO, brille: true, kragen: RUBI, schild: "CHEF" },
  kollegin: { haar: LONGO },
  kirche: { haar: CURTO, kragen: FACE, schild: "KIRCHEN" },
  pharao: { haar: CURTO, hut: KRONE, kleid: FACE, schild: "PHARAO" },
  baecker: { haar: CURTO },
  herodes: { haar: CURTO, hut: KRONE, kleid: RUBI, bart: BARBA_PRETA, schild: "HERODES" },
  origenes: { haar: PANO, bart: BARBA_BRANCA, extra: ROLO, schild: "ORIGENES" },
  lehrerin: { haar: LONGO },
  // ep. 8 (Reinkarnation)
  bruder: { haar: CURTO, bart: SCHNAUZ },
  schwester: { haar: LONGO, kleid: RUBI },
  steinmetz: { haar: CURTO, bart: BARBA_PRETA },
  johannes: { haar: LONGO, bart: BARBA_PRETA, schild: "JOHANNES" },
  priester: { haar: PANO, bart: BARBA_BRANCA, schild: "PRIESTER" },
  blinder: { haar: PANO, bart: BARBA_PRETA },
  justinian: { haar: CURTO, hut: KRONE, kleid: RUBI, schild: "JUSTINIAN" },
  reinkarnation: { haar: LONGO, schild: "REINKARNATION", schild_cor: RUBI },
};

// ---------- o estado num instante ----------
export type Rig = {
  expr?: Expr; olhar?: V2;          // rosto inteiro desliza (dx, dy) em unidades do desenho (±12…22 no canal)
  cab?: number;                     // giro da cabeça, graus (em torno do pescoço)
  bd1?: number; bd2?: number; be1?: number; be2?: number;  // braço direito/esquerdo: ombro, cotovelo (graus, + = horário)
  pd1?: number; pd2?: number; pe1?: number; pe2?: number;  // perna direita/esquerda: quadril, joelho
  dy?: number;                      // pulo: altura do corpo acima do chão, unidades do desenho (+ = sobe)
  boca?: Boca | "fala";             // sobrepõe a boca de repouso da expressão; "fala" = niveis.json (f1–f3; 0 = repouso)
  vira?: boolean; costas?: boolean; livro?: boolean; o?: number;
};
export const REPOUSO: Rig = { bd1: -6, bd2: -4, be1: 6, be2: 4, pd1: 0, pd2: 0, pe1: 0, pe2: 0 };
const BASE: Rig = { expr: "neutral", olhar: [0, 0], cab: 0, dy: 0, o: 1, ...REPOUSO };

// [t, pose a partir de t, duração do assentamento (padrão 0,2 s)]
export type Chave = [number, Rig, number?];
const MEMBROS = ["bd1", "bd2", "be1", "be2", "pd1", "pd2", "pe1", "pe2"] as const;
const SUAVES = ["cab", "dy", "o", "ox", "oy"] as const;   // olhar e cabeça: power2.out como o olhar() do canal
type Num = (typeof MEMBROS)[number] | (typeof SUAVES)[number];
const easeDe = (k: Num) => ((MEMBROS as readonly string[]).includes(k) ? (p: number) => backOut(p, 1.6) : (p: number) => 1 - Math.pow(1 - clamp(p), 3));

// Interpola entre chaves: na chave a pose troca na hora e assenta em ≈ 0,2 s (membros back.out(1.6), cabeça/olhar power2.out),
// partindo de onde o membro está naquele instante (chave no meio de outra não dá salto). Campos sem chave ficam no BASE.
export const pose = (chaves: Chave[], base: Rig = {}) => {
  const ks = [...chaves].sort((a, b) => a[0] - b[0]);
  const b0 = { ...BASE, ...base };
  const ini: Record<Num, number> = { ...(b0 as Record<string, number>), ox: b0.olhar![0], oy: b0.olhar![1] } as Record<Num, number>;
  return (t: number): Rig => {
    const st = {} as Record<Num, { a: number; b: number; t0: number; d: number }>;
    for (const k of [...MEMBROS, ...SUAVES]) st[k] = { a: ini[k], b: ini[k], t0: -1e9, d: 0.2 };
    const val = (k: Num, at: number) => { const s = st[k]; return s.a + (s.b - s.a) * easeDe(k)((at - s.t0) / s.d); };
    const disc: Rig = { expr: b0.expr, boca: b0.boca, vira: b0.vira, costas: b0.costas, livro: b0.livro };
    for (const [tk, r, d = 0.2] of ks) {
      if (tk > t) break;
      const alvo: Partial<Record<Num, number>> = {};
      for (const k of MEMBROS) if (r[k] !== undefined) alvo[k] = r[k];
      for (const k of ["cab", "dy", "o"] as const) if (r[k] !== undefined) alvo[k] = r[k];
      if (r.olhar) { alvo.ox = r.olhar[0]; alvo.oy = r.olhar[1]; }
      for (const [k, v] of Object.entries(alvo) as [Num, number][]) st[k] = { a: val(k, tk), b: v, t0: tk, d: Math.max(0.01, d) };
      for (const k of ["expr", "boca", "vira", "costas", "livro"] as const) if (k in r) (disc as Record<string, unknown>)[k] = r[k];
    }
    const out: Rig = { ...disc, olhar: [val("ox", t), val("oy", t)] };
    for (const k of [...MEMBROS, "cab", "dy", "o"] as const) out[k] = val(k, t);
    return out;
  };
};
// ciclo de passos do Konrad.andar (passo 0,28 s, pernas ±22°, braços ±20°) e volta ao repouso em t0 + dur; espalhe nas chaves
export const andar = (t0: number, dur: number, passo = 0.28): Chave[] => [
  ...Array.from({ length: Math.floor(dur / passo + 1e-9) }, (_, i): Chave => {
    const s = i % 2 === 0 ? 1 : -1;
    return [t0 + i * passo, { pd1: -22 * s, pd2: s > 0 ? 16 : 4, pe1: 22 * s, pe2: s > 0 ? 4 : 16, bd1: 20 * s, be1: 20 * s, bd2: -8, be2: 8 }, passo - 0.02];
  }),
  [t0 + dur, REPOUSO, 0.22],
];
// pulo curto (sobe h em 0,16 s e volta), como o Konrad.pulo
export const pulo = (t0: number, h = 40): Chave[] => [[t0, { dy: h }, 0.16], [t0 + 0.16, { dy: 0 }, 0.16]];
// Caminho dos PÉS no mundo (x, y), escala k presa nos pés (andar para o fundo = k diminuindo) e opacidade o, por instante.
// boneco() transforma o caminho no mv da camada (o motor escala HTML pelo centro; a conta que mantém os pés no lugar é dela).
export type Caminho = (t: number) => { x?: number; y?: number; k?: number; o?: number };
// vai de `de` a `ate` (pés, mundo) entre t0 e t0 + dur, power1.out como o Konrad.andar (linear: e = (p) => p); k0 → k1 de escala
export const vem = (t0: number, dur: number, de: V2, ate: V2, k0 = 1, k1 = 1, e = (p: number) => 1 - (1 - p) * (1 - p)): Caminho => (t) => {
  const q = e(clamp((t - t0) / dur));
  return { x: de[0] + (ate[0] - de[0]) * q, y: de[1] + (ate[1] - de[1]) * q, k: k0 + (k1 - k0) * q };
};

// ---------- o desenho ----------
const SH = [50, -330] as const, UA = 105, FA = 95, HIP = [22, -190] as const, TH = 100, SHIN = 95;
export const SOLA = 19, TOPO = -608, ALT = SOLA - TOPO;   // sola do sapato e alto da cabeça (sem cabelo/chapéu): 627 unidades
const Sv: React.FC<{ s: string }> = ({ s }) => <g dangerouslySetInnerHTML={{ __html: s }} />;
const Linha: React.FC<{ x1: number; y1: number; x2: number; y2: number; w?: number }> = ({ x1, y1, x2, y2, w = 22 }) =>
  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={TINTA} strokeWidth={w} strokeLinecap="round" />;

const Braco: React.FC<{ s: number; a1: number; a2: number; livro?: boolean }> = ({ s, a1, a2, livro }) => {
  const x0 = s * SH[0], y0 = SH[1], m = y0 + UA + FA;
  return (
    <g transform={`rotate(${a1} ${x0} ${y0})`}>
      <Linha x1={x0} y1={y0} x2={x0} y2={y0 + UA} />
      <g transform={`rotate(${a2} ${x0} ${y0 + UA})`}>
        <Linha x1={x0} y1={y0 + UA} x2={x0} y2={m} />
        <circle cx={x0} cy={m + 6} r={17} fill={FACE} stroke={TINTA} strokeWidth={6} />
        {livro ? <g><rect x={x0 - 34} y={m - 70} width={68} height={86} rx={6} fill={TINTA} />
          <path d={`M${x0} ${m - 56} v52 M${x0 - 14} ${m - 40} h28`} stroke={FACE} strokeWidth={7} /></g> : null}
      </g>
    </g>
  );
};
const Perna: React.FC<{ s: number; a1: number; a2: number }> = ({ s, a1, a2 }) => {
  const x0 = s * HIP[0], y0 = HIP[1];
  return (
    <g transform={`rotate(${a1} ${x0} ${y0})`}>
      <Linha x1={x0} y1={y0} x2={x0} y2={y0 + TH} w={24} />
      <g transform={`rotate(${a2} ${x0} ${y0 + TH})`}>
        <Linha x1={x0} y1={y0 + TH} x2={x0} y2={y0 + TH + SHIN} w={24} />
        <path d={`M${x0 - 18 + s * 6} ${y0 + TH + SHIN + 14} q0 -20 22 -20 q24 4 28 20 z`} fill={TINTA} transform={`translate(${s * 8} 0)`} />
      </g>
    </g>
  );
};
const CHAVES = `<circle cx="58" cy="-168" r="17" fill="none" stroke="${FACE}" stroke-width="5"/>`
  + [0, 1, 2].map((i) => `<path d="M${50 + i * 9} -154 l${-4 + i * 4} 34 m0 -6 h8 m-8 -8 h6" stroke="${FACE}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("");
const CABECA = "M-115 0 C-118 -70 -70 -118 0 -118 C72 -118 118 -72 116 0 C116 70 66 116 0 116 C-68 117 -114 68 -115 0 Z";

export const Boneco: React.FC<{ figur: string; rig: (t: number) => Rig; schild?: boolean; sombra?: boolean; seed?: number }> =
  ({ figur, rig, schild = true, sombra = true, seed = 0 }) => {
    const t = useNow();
    const K = FIGUREN[figur];
    if (!K) throw new Error("figura desconhecida: " + figur);
    const r = { ...BASE, ...rig(t) };
    const ex = r.expr ?? "neutral";
    // troca de expressão → pulo da cabeça (1,06 → 1 em 0,18 s, back.out(2)), como o expr() do canal
    let desde = 99;
    for (let k = 1; k <= 7; k++) if ((rig(t - k / 30).expr ?? "neutral") !== ex) { desde = (k - 1) / 30; break; }
    const popc = desde < 0.18 ? 1.06 - 0.06 * backOut(desde / 0.18, 2) : 1;
    const n = r.boca === "fala" ? NIV[Math.max(0, Math.min(NIV.length - 1, Math.round(t * 30)))] ?? 0 : 0;
    const boca = n > 0 ? BOCA[`f${n}` as Boca] : BOCA[(r.boca && r.boca !== "fala" ? r.boca : EXPR[ex][4]) as Boca];
    const [ox, oy] = r.olhar ?? [0, 0];
    const costas = !!r.costas;
    const nome = K.schild ?? "", sw = Math.max(184, 27 * [...nome].length + 44), cor = K.schild_cor ?? FACE;
    const resp = 1 + 0.008 * Math.sin(t * 5.2 + seed * 1.7);  // respiração leve, presa nos pés
    const corpo = `translate(0 ${-(r.dy ?? 0)}) translate(0 ${SOLA}) scale(${r.vira ? -1 : 1} ${resp}) translate(0 ${-SOLA})`;
    return (
      <svg viewBox="-300 -680 600 760" width="100%" height="100%" style={{ overflow: "visible", display: "block", opacity: r.o ?? 1 }}>
        {sombra ? <ellipse cx={0} cy={12} rx={120} ry={16} fill="rgba(0,0,0,.45)" /> : null}
        <g transform={corpo}>
          <Perna s={-1} a1={r.pe1!} a2={r.pe2!} />
          <Perna s={1} a1={r.pd1!} a2={r.pd2!} />
          <path d="M-60 -345 L60 -345 L98 -150 L-98 -150 Z" fill={K.kleid ?? TINTA} />
          {K.kragen ? (costas ? <path d="M-40 -350 L40 -350 L36 -334 L-36 -334 Z" fill={K.kragen} />
            : <path d="M-40 -350 L40 -350 L22 -318 L0 -300 L-22 -318 Z" fill={K.kragen} />) : null}
          {K.chaves && !costas ? <Sv s={CHAVES} /> : null}
          {K.extra ? <Sv s={K.extra} /> : null}
          <Braco s={-1} a1={r.be1!} a2={r.be2!} />
          <Braco s={1} a1={r.bd1!} a2={r.bd2!} livro={r.livro} />
          {nome && schild && !costas ? (
            <g transform={r.vira ? "scale(-1 1)" : undefined}>
              <rect x={-sw / 2} y={-308} width={sw} height={76} rx={8} fill={cor} stroke={TINTA} strokeWidth={4} />
              <text x={0} y={-250} textAnchor="middle" fontFamily="Anton" fontSize={50} fill={cor === FACE ? TINTA : FACE}>{nome}</text>
            </g>) : null}
          <Linha x1={0} y1={-350} x2={0} y2={-385} w={26} />
          <g transform="translate(0 -490)">
            <g transform={`translate(0 110) rotate(${r.cab ?? 0}) scale(${popc}) translate(0 -110)`}>
              <circle cx={-112} cy={0} r={22} fill={FACE} stroke={TINTA} strokeWidth={6} />
              <circle cx={112} cy={0} r={22} fill={FACE} stroke={TINTA} strokeWidth={6} />
              <path d={CABECA} fill={costas && K.haar !== TUFOS ? TINTA : FACE} stroke={TINTA} strokeWidth={8} />
              {costas ? <Sv s={K.haar === TUFOS ? NUCA_TUFOS + TUFOS : K.haar} /> : <>
                <Sv s={K.haar + (K.bart ?? "")} />
                <g transform={`translate(${ox} ${oy})`}>
                  {K.brille ? <Sv s={BRILLE} /> : null}
                  <path d="M-4 14 q10 12 -2 20" fill="none" stroke={TINTA} strokeWidth={5} strokeLinecap="round" />
                  <Sv s={rostoSvg(ex)} />
                  <g transform="translate(0 58)"><Sv s={boca} /></g>
                </g>
              </>}
              {K.hut ? <Sv s={K.hut} /> : null}
            </g>
          </g>
        </g>
      </svg>
    );
  };

// ---------- a camada ----------
// Figura com os PÉS (sola) exatamente em (xw, yF) de mundo, na profundidade d; hw = altura de mundo da sola ao alto da cabeça.
// A camada HTML do motor é ancorada pelo centro: o centro do viewBox (y = -300) fica (SOLA + 300)·u acima dos pés.
// extra: campos de Layer (from, to, sharp, mv…) + schild (crachá, padrão ligado), sombra (padrão ligada) e caminho (pés que
// andam pelo mundo: entrar andando = rig com ...andar(t0, dur) + caminho: vem(t0, dur, [x0, yF], [xw, yF]); o caminho vira o mv).
// Não use mv.s solto: o motor escala pelo centro e tira os pés do chão; use caminho com k.
export const boneco = (figur: string, xw: number, yF: number, d: number, hw: number, rig: (t: number) => Rig = () => ({}),
  extra: Partial<Layer> & { schild?: boolean; sombra?: boolean; caminho?: Caminho } = {}): Layer => {
  const { schild = true, sombra = true, caminho, ...resto } = extra;
  const u = hw / ALT, alto = (SOLA + 300) * u, cy = yF - alto;
  const mv = caminho ? (t: number): Mv => {
    const c = caminho(t), k = c.k ?? 1;
    return { dx: (((c.x ?? xw) - xw) * F) / d, dy: (((c.y ?? yF) - k * alto - cy) * F) / d, s: k, o: c.o };
  } : resto.mv;
  return { html: <Boneco figur={figur} rig={rig} schild={schild} sombra={sombra} seed={xw} />, w: (600 * u * F) / d, h: (760 * u * F) / d,
    x: (xw * F) / d, y: (cy * F) / d, d, life: 0, ...resto, mv };
};
// centro do rosto (alvo de câmera) de quem está em boneco(_, xw, yF, _, hw), em mundo (sem pulo nem caminho)
export const rosto = (xw: number, yF: number, hw: number): V2 => [xw, yF - (SOLA + 490) * (hw / ALT)];
