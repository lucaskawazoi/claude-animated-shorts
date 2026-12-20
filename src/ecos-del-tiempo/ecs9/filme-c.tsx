// ECS9 · capítulo C (T_C = 80,20 → T_D = 130,30): pregunta, partida, final. Preso às palavras da voz final (palavras.json).
//   COR  o corte do subsolo (80,20–90,70): abre vazio; o palácio sobre a laje com a calda branca em volta aparece, inclinado
//        (o 1907 do B); Boari de pé na rua, no alto à esquerda; a pergunta grande ¿POR QUÉ SEGUÍA BAJANDO?; «inyecciones» o
//        palácio desce inteiro e endireita; carimbo PAREJO (impacto); 1908 → 1920 conta; régua 1,85 M cinza no canto esquerdo
//        (impacto leve em «cinco») → mergulho na porta do palácio do diagrama
//   T13  a obra parada de 1913 (90,70–97,60): cavaleiros (sem violência, armas nas costas) passam alternando o passo; Díaz sai
//        de costas alternando o passo (pílula 1911 · REVOLUCIÓN, impacto suave); o operário olha os andaimes vazios → mergulho
//        no arco central
//   VES  o vestíbulo (97,60–107,73): Boari apresenta o cinema (cadeiras, projetor que acende o feixe em «cine»); agacha com
//        Aída (cartão real); a câmera sobe à cabeça de cachorro de pedra no pilar → mergulho na janela da esquerda
//   PUE  o cais (107,73–111,30): Boari anda de mala para o vapor (pílula 1916 · 52 AÑOS); uma lembrança em sépia abre → mergulho
//   M13  a lembrança (111,30–114,10): a obra de 1913 em sépia, a câmera sobe à cúpula de ferro; a cor volta; mergulho na cúpula
//   ROM  Roma (114,10–117,67): Boari velho escreve (a trilha cala); a câmera vai à mesa: a carta, os óculos, a cadeira vazia
//        (pílula ROMA · 1928 cinza) → mergulho na carta
//   VE2  o vestíbulo anos depois (117,67–120,63): operários com a viga, outro martela; nenhum rosto de arquiteto → janela do fundo
//   934  1934 (120,63–130,30): o povo olha para cima (pílula 29 DE SEPTIEMBRE DE 1934); «treinta» 30 AÑOS dourado no céu; a
//        estela com a placa TEATRO NACIONAL riscada cinza em «Nacional», PALACIO DE / BELLAS ARTES dourado (impacto em «Bellas»)
//        → mergulho na placa: o corte vazio enche em T_D − 1/30
// Kit só de ./ (ecs9), ../vertical e remotion: os ajudantes do ECS8 (Iris, iris, mergulho, Sello, tela) estão copiados aqui.
import "./medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import type { Cartao } from "./cartoes";
import type { Rotulo } from "./rotulos";
import { F, mergulhoJanela, outC, clamp } from "../vertical/kit";
import { cena, Wc, pxc, fatias, FONT, lin, Janela, useNow } from "../vertical/camadas";
import type { Cena, V2 } from "../vertical/camadas";
import { L, Gente, Hc, KV, ver, dP, mvs, aparece, ptP, PecaImg } from "./pecas";
import type { Pc, Cam } from "./pecas";
import { OURO, CINZA, T_C, T_D, U, q } from "./tempos";

// ---------- tempos (fronteiras em quadros inteiros, logo antes da palavra) ----------
const T13 = q(2721);  // 90,700: enche a porta do palácio (obra de 1913), antes de «Mientras» 90,73
const TVE = q(2928);  // 97,600: enche o arco central (vestíbulo), antes de «En 1914» 97,61
const TPU = q(3232);  // 107,733: enche a janela (cais), antes de «En 1916» 107,82
const TM13 = q(3339); // 111,300: enche a lembrança (obra em sépia), antes de «Dejó» 111,33
const TCOR = 113.45;  // a cor volta na lembrança (dissolução de 0,5 s)
const TRO = q(3423);  // 114,100: enche a cúpula (Roma), antes de «Boari nunca volvió» 114,24
const TV2 = q(3530);  // 117,667: enche a carta (vestíbulo de novo), antes de «Otro» 117,69
const T34 = q(3619);  // 120,633: enche a janela do fundo (1934), antes de «Y el 29» 120,69

// ---------- cenas ----------
const CO = cena("cen-corte2", [14, 14, 14, 14, 14], 1024, 1536); // Conserto 1: o corte novo (rua em y ≈ 686), lousa plana; o mesmo do B e do D
const C13 = cena("cen-1913", [40, 30.74, 24.94, 16.98, 6.0], 1024, 1536);
const CVE = cena("cen-vestibulo", [40, 37.36, 31.18, 23.92, 6.0], 1024, 1536);
const CPU = cena("cen-puerto", [40, 40, 22.17, 9.03, 6.0], 1024, 1536);
const CRO = cena("cen-roma", [40, 33.51, 20.71, 8.89, 6.0], 1024, 1536);
const C34 = cena("cen-1934", [40, 40, 19.15, 13.06, 6.0], 1024, 1536);

// ---------- movimentos ----------
const io = (p: number) => { const x = clamp(p); return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
const desf = (a: number) => (t: number) => lin(t, a + 0.1, a + 0.7);
// troca dois desenhos no ritmo do gesto (andar, martelar): [t, "arquivo.png"] a cada `per` s
const alterna = (a: string, b: string, t0: number, t1: number, per: number): [number, string][] => {
  const r: [number, string][] = [];
  for (let i = 0; t0 + i * per < t1; i++) r.push([t0 + i * per, (i % 2 ? b : a) + ".png"]);
  return r;
};
// desloca dx (px da pintura) entre t0 e t1 com o pulo do passo
const andaP = (c: Cena, t0: number, t1: number, dx: number, passo = 6, freq = 10) => (t: number): Mv => ({
  dx: dP(c, dx * lin(t, t0, t1)), dy: t > t0 && t < t1 ? -dP(c, passo * Math.abs(Math.sin((t - t0) * freq))) : 0 });

// ---------- peças em HTML (copiadas do ECS8; nada importado de ../ecs8) ----------
const img = (s: string) => staticFile(FRAME.dir + (/\.(png|jpg)$/.test(s) ? s : s + ".png"));
const Iris: React.FC<{ w: number; h: number; t0: number; t1: number; aro?: string; children: React.ReactNode }> = ({ w, h, t0, t1, aro, children }) => {
  const NOW = useNow(), r = 34.8 * outC(lin(NOW, t0, t0 + 0.3)) + 36.4 * outC(lin(NOW, t1 - 0.4, t1));
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {aro ? <div style={{ position: "absolute", inset: 0, clipPath: `circle(${(r + 1.6 * (1 - lin(NOW, t1 - 0.4, t1))).toFixed(2)}% at 50% 50%)`, background: aro }} /> : null}
      <div style={{ position: "absolute", inset: 0, clipPath: `circle(${r.toFixed(2)}% at 50% 50%)` }}>{children}</div>
    </div>
  );
};
const iris = (host: Cena, [px, py]: V2, d: number, ph: number, t0: number, t1: number, nx?: Cena,
  dentro?: React.ReactNode | ((w: number, h: number) => React.ReactNode), aro?: string) => {
  const [xw, yw] = Wc(host, px, py, d), hp = ph * pxc(host), w = (hp * 9) / 16;
  const inner = typeof dentro === "function" ? dentro(w, hp)
    : nx ? <Janela c={nx} figs={[]} w={w} h={hp} moldura="nenhuma" dentro={dentro} /> : <div style={{ width: w, height: hp, background: "#fff" }} />;
  const layer: Layer = { html: <Iris w={w} h={hp} t0={t0} t1={t1} aro={aro}>{inner}</Iris>, w, h: hp, x: (xw * F) / d, y: (yw * F) / d, d, sharp: true, from: t0 };
  return { layer, alvo: [xw, yw] as V2, hp, d };
};
const mergulho = (t0: number, t1: number, de: Cam, P: ReturnType<typeof iris>, r0 = 0): Key[] =>
  [KV(t0, de, r0, "io"), ...mergulhoJanela(t0, t1, [de[0], de[1]], de[2], P.alvo, P.d, P.hp).slice(1)];
// carimbo opaco de uma linha (o Stamp do kit é transparente e some contra o lodo)
const Sello: React.FC<{ w: number; h: number; txt: string; from: number; rot?: number }> = ({ w, h, txt, from, rot = -6 }) => {
  const NOW = useNow(), k = 1 + 1.3 * (1 - outC((NOW - from) / 0.12)), fs = h * 0.56;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: "Baloo", fontSize: fs, lineHeight: 1.02, color: "#c81e1e", border: `${fs * 0.1}px solid #c81e1e`, borderRadius: fs * 0.16,
        padding: `${fs * 0.1}px ${fs * 0.3}px 0`, background: "#fffaf0", whiteSpace: "nowrap", transform: `rotate(${rot}deg) scale(${k})`,
        opacity: clamp((NOW - from) / 0.04), letterSpacing: fs * 0.04, boxShadow: "0 10px 30px rgba(0,0,0,.45)" }}>{txt}</div>
    </div>
  );
};
// camada presa à tela (segue a câmera); d > z da câmera + 0,25 enquanto aparece
const tela = (keys: Key[], d: number, html: React.ReactNode, extra: Partial<Layer> = {}): Layer => ({ html, w: 1080, h: 1920, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const k = camAt(keys, t); return { dx: ((k[1] as number) * F) / d, dy: ((k[2] as number) * F) / d, s: (d - (k[3] as number)) / d }; } });
const TXT: React.CSSProperties = { fontFamily: "Baloo", lineHeight: 1, whiteSpace: "nowrap", paintOrder: "stroke fill" };

// =====================================================================================================================
// COR · 80,20 → 90,70 · «Entonces, ¿por qué seguía bajando, si lo estaban rellenando por abajo? Las inyecciones no lo
// frenaron. Solo lograron que bajara parejo. Entre 1908 y 1920, una esquina bajó un metro ochenta y cinco.»
// Conserto 1: `cen-corte2` (a rua em y ≈ 686, céu em cima). Boari grande (260 px da pintura, ≥ 22% da tela) de pé na rua à
// esquerda; o palácio largo (400 px) sentado na rua, a laje (`obj-plancha`) logo abaixo dentro de um recorte escuro no lodo,
// sombra de contato e calda embaixo. Ele afunda 90 px: a rua vira a régua. Tudo na profundidade 14 (lousa plana).
// =====================================================================================================================
const PAREJO = 85.87, ANO0 = 86.62, ANO1 = 87.44, ANO2 = 88.3, METRO = 89.19, CINCO = 89.87;
const RUA = 688;
const BOC: Pc = { src: "boari-mira-b", px: 236, py: RUA, ph: 260, d: 13.95, base: true };
// descida do palácio (px da pintura): 30 «parejo» (83,6–85,8) + 60 enquanto os anos correm (86,62–89,9)
const desce = (t: number) => 30 * io(lin(t, 83.6, 85.8)) + 60 * outC(lin(t, ANO0, 89.9));
const inclina = (t: number) => 3 * (1 - io(lin(t, 83.6, 85.5)));
// caixa de 520 × 520 px da pintura (x 340–860, y 380–900): palácio 400 × 300 com a base na rua (59,23%), a laje logo abaixo
// (110 px), a calda embaixo da laje; o recorte escuro no lodo vai da rua até o fundo da laje e cresce com a descida
const Predio: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), k = h / 520, o = clamp((NOW - 80.45) / 0.3), d = desce(NOW);
  const blobs: [number, number, number, number][] = [[50, 26, 54, 18], [130, 38, 66, 22], [230, 34, 80, 26], [330, 40, 62, 20], [410, 26, 44, 16], [180, 60, 56, 14], [290, 64, 60, 14]];
  const inj = 1 + 0.05 * Math.sin(NOW * 3.1);
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      <div style={{ position: "absolute", left: "6%", width: "88%", top: "59.23%", height: (114 + d) * k, background: "rgba(22,14,8,.42)",
        border: `${3 * k}px solid #1b120b`, borderTop: "none", boxShadow: `inset 0 ${6 * k}px ${14 * k}px rgba(0,0,0,.45)`, borderRadius: `0 0 ${6 * k}px ${6 * k}px` }} />
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${d * k}px) rotate(${inclina(NOW)}deg)`, transformOrigin: "50% 59.23%" }}>
        <svg viewBox="0 0 460 80" style={{ position: "absolute", left: "5.8%", top: "80.8%", width: "88.5%", height: "15.4%", overflow: "visible", filter: `blur(${1.2 * k}px)` }}>
          {blobs.map(([x, y, rx, ry], i) => <ellipse key={i} cx={x} cy={y} rx={rx * (i % 2 ? inj : 2 - inj)} ry={ry} fill="#e2dccb" fillOpacity={0.8} />)}
        </svg>
        <div style={{ position: "absolute", left: "4%", width: "92%", top: "79.5%", height: "5%", borderRadius: "50%", background: "radial-gradient(ellipse, rgba(10,5,2,.6), rgba(10,5,2,0) 70%)" }} />
        <Img src={img("obj-plancha")} maxRetries={10} style={{ position: "absolute", left: "7.69%", top: "59.23%", width: "84.6%", height: "21.15%" }} />
        <Img src={img("obj-palacio")} maxRetries={10} style={{ position: "absolute", left: "11.54%", top: "1.54%", width: "76.92%", height: "57.69%" }} />
      </div>
    </div>
  );
};
// a linha tracejada do nível de 1908 (a rua), a régua no canto esquerdo (x 372) e o rótulo 1,85 M à esquerda dela, embaixo da
// rua (Boari fica acima da rua: nunca por cima do número); caixa x 200–860, y 670–800 da pintura
const Regua: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), k = h / 130, gap = desce(NOW) * k, top = (RUA - 670) * k, rx = 172 * k;
  const v = 1.85 * outC(lin(NOW, METRO, CINCO + 0.03)), pop = NOW >= CINCO ? 1 + 0.25 * (1 - clamp((NOW - CINCO) / 0.2)) : 1;
  const fs = 40 * k;
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: clamp((NOW - 86.38) / 0.15) }}>
      <div style={{ position: "absolute", left: 160 * k, top: top - 2 * k, width: 480 * k * outC(lin(NOW, 86.38, 86.8)), height: 4 * k,
        backgroundImage: `repeating-linear-gradient(90deg, ${OURO} 0, ${OURO} ${12 * k}px, rgba(0,0,0,0) ${12 * k}px, rgba(0,0,0,0) ${20 * k}px)` }} />
      <div style={{ position: "absolute", left: rx - 2.5 * k, top, width: 5 * k, height: gap, background: CINZA, boxShadow: `0 0 0 ${1.8 * k}px #1e1818` }} />
      {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: rx - 11 * k, top: top + i * gap - 2 * k, width: 22 * k, height: 4 * k, background: CINZA, boxShadow: `0 0 0 ${1.4 * k}px #1e1818` }} />)}
      {NOW >= METRO ? (
        <div style={{ position: "absolute", left: rx - 66 * k, top: top + gap + 10 * k, ...TXT, fontSize: fs, color: CINZA, WebkitTextStroke: `${fs * 0.12}px #000`,
          transform: `scale(${pop})`, transformOrigin: "50% 0%", textShadow: "0 4px 0 rgba(0,0,0,.5)" }}>{v.toFixed(2).replace(".", ",")} M</div>
      ) : null}
    </div>
  );
};
// o ano que corre de 1908 a 1920 no céu, acima do palácio (some antes do rótulo 1,85 M: um número por vez)
const Ano: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), v = 1908 + Math.round(12 * io(lin(NOW, ANO1, ANO2))), pop = NOW >= ANO2 ? 1 + 0.2 * (1 - clamp((NOW - ANO2) / 0.22)) : 1;
  const fs = h * 0.8;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", opacity: clamp((NOW - ANO0 + 0.04) / 0.08) * (1 - lin(NOW, 88.95, 89.12)) }}>
      <span style={{ ...TXT, fontSize: fs, color: "#ffffff", WebkitTextStroke: `${fs * 0.1}px #000`, transform: `scale(${pop})`, letterSpacing: fs * 0.03,
        textShadow: "0 6px 0 rgba(0,0,0,.5)" }}>{v}</span>
    </div>
  );
};
// o operário de 1913 na primeira pose (dentro do portal e no 1º quadro do plano seguinte)
const OBR13: Pc = { src: "obrero-mira", px: 720, py: 1185, ph: 270, d: 16.95, base: true };
const W_1 = iris(CO, [600, 742], 13.9, 130, 89.95, T13 - U, C13, <PecaImg p={OBR13} />);
// x de 163 a 861 com m ≈ 1,03 (Boari e o palácio inteiros); perto com m 1,35–1,4
const KQ = ver(CO, [500, 600], 14, 1.03), KQ2 = ver(CO, [504, 596], 14, 1.04);
const KP = ver(CO, [420, 640], 14, 1.35), KP2 = ver(CO, [426, 646], 14, 1.37);   // «inyecciones … parejo»: Boari e a metade esquerda
const KY = ver(CO, [497, 600], 14, 1.04), KY2 = ver(CO, [500, 604], 14, 1.045);  // 1908 → 1920 no céu
const KR = ver(CO, [360, 700], 14, 1.4), KR2 = ver(CO, [366, 706], 14, 1.42);    // «una esquina»: a régua e Boari
const sCOR: Shot = { a: T_C, b: T13, fade: 0, hits: [PAREJO, CINCO], flash: [PAREJO], linhas: false, focus: 14, desf: () => 0,
  layers: [FONT, ...fatias(CO),
    Hc(CO, (w, h) => <Predio w={w} h={h} />, [600, 640], 13.98, 520, 520, { from: 80.4 }),
    Hc(CO, (w, h) => <Regua w={w} h={h} />, [530, 735], 13.92, 660, 130, { from: 86.3 }),
    Hc(CO, (w, h) => <Ano w={w} h={h} />, [600, 290], 13.9, 320, 130, { from: 86.5, to: 89.2 }),
    Hc(CO, (w, h) => <Sello w={w} h={h} txt="PAREJO" from={PAREJO} />, [450, 330], 13.9, 300, 110, { from: PAREJO, to: 86.6, mv: aparece(PAREJO, 0.01, 86.42, 0.15) }),
    Gente(CO, BOC, { from: 80.45, mv: aparece(80.45, 0.2), swap: [[82.9, "boari-mira.png"], [84.9, "boari-mira-c.png"], [87.4, "boari-mira.png"], [89.9, "boari-mira-b.png"]] }),
    W_1.layer],
  cam: [KV(T_C, [0, 0, 0]),
    KV(81.0, KQ, 0, "io"),     // a pergunta no céu; Boari e o palácio inclinado na rua, abaixo dela
    KV(83.3, KQ2, 0, "l"),
    KV(84.1, KP, 0, "io"),     // «Las inyecciones no lo frenaron»: pousa em Boari, o palácio desce ao lado
    KV(85.85, KP2, 0, "l"),    // «parejo»
    KV(86.6, KY, 0, "io"),     // 1908 → 1920
    KV(88.4, KY2, 0, "l"),
    KV(89.2, KR, 0, "io"),     // «una esquina»: a régua do canto esquerdo e Boari
    KV(89.95, KR2, 0, "l"), ...mergulho(89.95, T13 - U, KR2, W_1).slice(1)] };
// =====================================================================================================================
// T13 · 90,70 → 97,60 · «Mientras tanto, el país se partió. En 1911, en plena Revolución, cayó Porfirio Díaz, y la obra
// se fue frenando.» Rua de 1913: os cavaleiros passam no meio (d 16,9), Díaz na frente (d 5,95), o operário à direita.
// =====================================================================================================================
const REVOL = 93.93;
const JIN: Pc = { src: "jinetes", px: 1090, py: 1215, ph: 270, d: 16.9, base: true };
const DIA: Pc = { src: "diaz-sale", px: 990, py: 1335, ph: 400, d: 5.95, base: true };
// a obra parada vista do vestíbulo: as peças do plano seguinte na primeira pose (dentro do portal do arco)
const BCI: Pc = { src: "boari-cine", px: 312, py: 1345, ph: 420, d: 5.9, base: true };
const PRO: Pc = { src: "obj-proyector", px: 690, py: 1376, ph: 340, d: 5.85, base: true, flip: true };
const SILLAS: Pc[] = [
  ...[445, 520, 595].map((x) => ({ src: "obj-silla", px: x, py: 1206, ph: 118, d: 23.85, base: true })),
  ...[420, 500, 580].map((x) => ({ src: "obj-silla", px: x, py: 1280, ph: 165, d: 5.97, base: true })),
];
// Conserto 1: a cabeça de mármore encaixada no pilar claro (x 333–410): placa de pedra em arco com mísula embaixo e sombra na
// parede, a cabeça dentro (antes flutuava no vão e foi lida como leão). Caixa 170 × 285 px da pintura, centro (372, 560).
const NICHO: V2 = [372, 560];
const Nicho: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: "8%", right: "8%", top: 0, bottom: "9%", borderRadius: `${w * 0.42}px ${w * 0.42}px ${w * 0.04}px ${w * 0.04}px`,
      background: "linear-gradient(90deg, #b8b1a2, #e2dccf 40%, #d2cbbd 70%, #a69f90)", border: `${w * 0.025}px solid #7a7262`,
      boxShadow: `${w * 0.06}px ${w * 0.08}px ${w * 0.1}px rgba(20,12,6,.55), inset 0 0 ${w * 0.08}px rgba(60,50,35,.45)` }} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "11%", clipPath: "polygon(0 0, 100% 0, 84% 100%, 16% 100%)",
      background: "linear-gradient(#cfc8b9, #8f8878)", boxShadow: `0 ${w * 0.05}px ${w * 0.06}px rgba(20,12,6,.5)` }} />
    <Img src={img("obj-cabeza-perro")} maxRetries={10} style={{ position: "absolute", left: "50%", top: "13%", height: "72%", transform: "translateX(-50%)",
      filter: "drop-shadow(0 6px 6px rgba(30,20,10,.5))" }} />
  </div>
);
// d 31,1: à frente do batente escuro da janela (fatia 31,18), que cruzava a cabeça quando a câmera subia para ela
const NichoNaFoto: React.FC = () => <div style={{ position: "absolute", left: NICHO[0] - 85, top: NICHO[1] - 142, width: 170, height: 285 }}><Nicho w={170} h={285} /></div>;
const nichoL = () => Hc(CVE, (w, h) => <Nicho w={w} h={h} />, NICHO, 31.1, 170, 285);
const VesNaFoto: React.FC<{ comBoari?: boolean }> = ({ comBoari = true }) => (
  <><NichoNaFoto />{(comBoari ? [...SILLAS, PRO, BCI] : []).map((p, i) => <PecaImg key={i} p={p} />)}</>
);
const W_2 = iris(C13, [650, 580], 30.7, 220, 96.95, TVE - U, CVE, <VesNaFoto />);
const K13d: Cam = ver(C13, [645, 925], 6, 1.14);
const foco13 = (t: number) => (t < 92.9 ? 16.9 : t < 95.9 ? 6.2 : 16.9);
const sT13: Shot = { a: T13, b: TVE, fade: 0, hits: [REVOL], flash: [], linhas: false, focus: foco13, desf: desf(T13),
  atmos: { poeira: 8, seed: 23, de: T13 + 0.2 },
  layers: [FONT, ...fatias(C13),
    Gente(C13, OBR13, { swap: [[93.3, "obrero-mira-b.png"], [95.95, "obrero-mira.png"], [96.75, "obrero-mira-b.png"]] }),
    Gente(C13, JIN, { from: 90.72, to: 94.0, life: 0.4, swap: alterna("jinetes", "jinetes-2", 90.72, 94.0, 0.24), mv: andaP(C13, 90.72, 93.95, -1300, 5, 13) }),
    Gente(C13, DIA, { from: 92.75, to: 96.7, life: 0.4, swap: alterna("diaz-sale", "diaz-sale-2", 92.75, 96.7, 0.3), mv: andaP(C13, 92.75, 96.6, -760, 5, 10.5) }),
    W_2.layer],
  cam: [KV(T13, [0, 0, 0]),
    KV(91.5, ver(C13, [600, 975], 6, 1.1), 0, "io"),   // «el país se partió»: os cavaleiros diante da obra parada
    KV(92.7, ver(C13, [480, 972], 6, 1.11), 0, "l"),
    KV(93.6, ver(C13, [640, 985], 6, 1.12), 0, "io"),       // «cayó Porfirio Díaz»: ele sai de costas
    KV(95.3, ver(C13, [470, 985], 6, 1.14), 0, "l"),
    KV(96.15, ver(C13, [640, 940], 6, 1.12), 0, "io"),  // «la obra se fue frenando»: o operário e os andaimes vazios
    KV(96.95, K13d, 0, "l"), ...mergulho(96.95, TVE - U, K13d, W_2).slice(1)] };

// =====================================================================================================================
// VES · 97,60 → 107,733 · «En 1914, para pagar el final, Boari propuso rentar el vestíbulo como cine. En esos años se le
// murió su perra, Aída, y en su honor puso cabezas de perro entre los adornos del palacio.»
// Chão da frente (fatia 6, y ≥ 1250): Boari à esquerda, cadeiras no meio, projetor à direita virado para a esquerda; a
// cabeça de cachorro de mármore no pilar claro (d 37,3).
// =====================================================================================================================
const CINE = 101.5, PERRO = 102.27, MURIO = 103.3;
const BPE: Pc = { src: "boari-perro", px: 330, py: 1350, ph: 330, d: 5.9, base: true };
const LENTE = ptP(PRO, 0.93, 0.24);
// o feixe do projetor: do lente para o alto à esquerda (o fundo do vestíbulo), tremendo como luz de cinema
const Feixe: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), o = clamp((NOW - t0) / 0.12) * (0.78 + 0.1 * Math.sin(NOW * 41) + 0.06 * Math.sin(NOW * 17));
  return <div style={{ width: w, height: h, opacity: o, clipPath: "polygon(100% 97%, 0% 2%, 34% 0%)",
    background: "linear-gradient(to top left, rgba(255,246,214,.62), rgba(255,240,200,.18) 70%, rgba(255,240,200,0))" }} />;
};
// a janela da esquerda vira o cais: Boari na primeira pose de andar, já virado para o vapor
const BMA: Pc = { src: "boari-maleta-1", px: 200, py: 1276, ph: 330, d: 8.98, base: true, flip: true };
const W_3 = iris(CVE, [215, 450], 31.1, 260, 107.08, TPU - U, CPU, <PecaImg p={BMA} />, "rgba(255,244,220,.95)");
const KVc: Cam = ver(CVE, [382, 626], 37.36, 1.21);
const focoVE = (t: number) => (t < 104.6 ? 6.1 : 37.3);
const sVES: Shot = { a: TVE, b: TPU, fade: 0, linhas: false, focus: focoVE, desf: desf(TVE),
  atmos: { poeira: 10, seed: 31, de: TVE + 0.2, raios: { x: 0.18, ang: 18, forca: 0.35 } },
  layers: [FONT, ...fatias(CVE),
    nichoL(),
    ...SILLAS.map((p) => L(CVE, p, { shadow: true })),
    L(CVE, PRO, { shadow: true }),
    Hc(CVE, (w, h) => <Feixe w={w} h={h} t0={CINE} />, [LENTE[0] - 120, LENTE[1] - 195], 5.84, 260, 400, { from: CINE - 0.05 }),
    Gente(CVE, BCI, { to: PERRO - 0.02, swap: [[CINE, "boari-cine-b.png"]], mv: (t) => ({ rot: -2 * Math.exp(-Math.pow((t - 99.4) / 0.2, 2)) }) }),
    Gente(CVE, BPE, { from: PERRO - 0.02, swap: [[MURIO, "boari-perro-b.png"]] }),
    W_3.layer],
  cam: [KV(TVE, [0, 0, 0]),
    KV(98.5, ver(CVE, [432, 985], 6, 1.12), 0, "io"),     // «En 1914»: Boari apresenta o vestíbulo vazio
    KV(99.9, ver(CVE, [445, 980], 6, 1.12), 0, "l"),
    KV(100.8, ver(CVE, [470, 964], 6, 1.08), 0, "io"),    // «rentar el vestíbulo»: as cadeiras e o projetor
    KV(101.45, ver(CVE, [480, 975], 6, 1.1), 0, "l"),
    KV(102.15, ver(CVE, [470, 950], 6, 1.06), 0, "io"),   // «como cine»: o feixe acende sobre a sala
    KV(102.75, ver(CVE, [360, 1060], 6, 1.3), 0, "io"),   // «se le murió su perra»: Boari agachado com Aída
    KV(104.3, ver(CVE, [365, 1062], 6, 1.33), 0, "l"),
    KV(104.95, [-200, -700, 5.9], 0, "io"),                 // sobe e avança pela sala (o chão e as cadeiras ficam para trás)
    KV(105.45, ver(CVE, [380, 630], 37.36, 1.2), 0, "io"),  // «cabezas de perro»: pousa na cabeça encaixada no pilar
    KV(106.95, KVc, 0, "l"), ...mergulho(106.95, TPU - U, KVc, W_3).slice(1)] };

// =====================================================================================================================
// PUE · 107,733 → 111,30 · «En 1916, con cincuenta y dos años, se fue a Roma.» Boari anda de mala para a direita (o vapor);
// uma lembrança em sépia (a obra de 1913) abre ao lado dele e a câmera mergulha nela.
// =====================================================================================================================
const SEPIA = "sepia(0.78) contrast(1.05) brightness(0.97)";
const Lembranca = (w: number, h: number) => <div style={{ width: w, height: h, filter: SEPIA }}><Janela c={C13} figs={[]} w={w} h={h} moldura="nenhuma" /></div>;
const W_4 = iris(CPU, [640, 760], 8.95, 300, 110.5, TM13 - U, undefined, Lembranca, "rgba(255,240,210,.9)");
const KPu: Cam = ver(CPU, [590, 940], 6, 1.18);
const sPUE: Shot = { a: TPU, b: TM13, fade: 0, linhas: false, focus: 9.0, desf: desf(TPU),
  layers: [FONT, ...fatias(CPU),
    Gente(CPU, BMA, { life: 0.5, swap: [...alterna("boari-maleta-1", "boari-maleta-2", TPU, 110.45, 0.32), [110.46, "boari-maleta-1.png"]], mv: andaP(CPU, TPU, 110.45, 360, 6, 9.8) }),
    W_4.layer],
  cam: [KV(TPU, [0, 0, 0]),
    KV(108.5, ver(CPU, [400, 984], 6, 1.12), 0, "io"),  // «En 1916»: Boari de mala no cais, o vapor atrás
    KV(109.9, ver(CPU, [510, 985], 6, 1.15), 0, "l"),
    KV(110.6, KPu, 0, "io"), ...mergulho(110.75, TM13 - U, KPu, W_4).slice(1)] };

// =====================================================================================================================
// M13 · 111,30 → 114,10 · «Dejó el exterior terminado, menos la cúpula.» A lembrança: a obra em sépia, a câmera sobe à cúpula
// de ferro; a cor volta em 113,45 (dissolução); mergulho no alto da cúpula (Roma tem outra cúpula na janela).
// =====================================================================================================================
const BVI: Pc = { src: "boari-viejo-escribe", px: 300, py: 1376, ph: 420, d: 8.85, base: true };
const CARTA: Pc = { src: "obj-carta", px: 832, py: 852, ph: 92, d: 8.84, base: true };
const W_5 = iris(C13, [520, 205], 30.7, 210, 113.4, TRO - U, CRO, <><PecaImg p={BVI} /><PecaImg p={CARTA} /></>);
const KM: Cam = ver(C13, [522, 565], 30.74, 1.12);
const CAM_M13: Key[] = [KV(TM13, [0, 0, 0]),
  KV(112.4, ver(C13, [520, 640], 30.74, 1.06), 0, "io"),    // «Dejó el exterior terminado»
  KV(113.3, KM, 0, "io"), ...mergulho(113.5, TRO - U, KM, W_5).slice(1)]; // «menos la cúpula»
const m13Layers: Layer[] = [FONT, ...fatias(C13), W_5.layer];
const sM13a: Shot = { a: TM13, b: TCOR, fade: 0, focus: 30.7, desf: () => 0.6, tone: SEPIA, layers: m13Layers, cam: CAM_M13 };
const sM13b: Shot = { a: TCOR, b: TRO, fade: 0.5, focus: 30.7, desf: () => 0.6, layers: m13Layers, cam: CAM_M13 };

// =====================================================================================================================
// ROM · 114,10 → 117,667 · «Boari nunca volvió. Murió en Roma en 1928.» Boari velho escreve à esquerda (a trilha cala ≈ 1 s);
// a câmera atravessa a sala até a mesa: a carta com os óculos e a cadeira vazia. Nenhum corpo.
// =====================================================================================================================
const VOLVIO = 114.7;
const VE2_OBRA: Pc = { src: "obreros-viga", px: 560, py: 1205, ph: 240, d: 23.85, base: true, flip: true };
const MAR: Pc = { src: "obrero-martillo-1", px: 262, py: 1374, ph: 350, d: 5.9, base: true };
const CAJA: Pc = { src: "obj-caja", px: 398, py: 1372, ph: 105, d: 5.88, base: true };
const W_6 = iris(CRO, ptP(CARTA, 0.42, 0.45), 8.8, 80, 117.0, TV2 - U, CVE, <><VesNaFoto comBoari={false} /><PecaImg p={VE2_OBRA} /><PecaImg p={MAR} /><PecaImg p={CAJA} /></>);
const KRo: Cam = ver(CRO, [705, 925], 6, 1.22);
const sROM: Shot = { a: TRO, b: TV2, fade: 0, linhas: false, focus: 8.9, desf: desf(TRO),
  atmos: { poeira: 6, seed: 7, de: TRO + 0.3 },
  layers: [FONT, ...fatias(CRO),
    Gente(CRO, BVI, { to: 116.0, life: 0.6, swap: [[VOLVIO, "boari-viejo-escribe-b.png"]] }),
    L(CRO, CARTA, { shadow: true }),
    W_6.layer],
  cam: [KV(TRO, [0, 0, 0]),
    KV(114.75, ver(CRO, [330, 985], 6, 1.12), 0, "io"),  // «Boari nunca volvió»: pousa nele e segura no silêncio
    KV(115.4, ver(CRO, [336, 982], 6, 1.14), 0, "l"),
    KV(116.3, ver(CRO, [700, 930], 6, 1.2), 0, "io"),    // «Murió en Roma en 1928»: a mesa, a carta, a cadeira vazia
    KV(117.0, KRo, 0, "l"), ...mergulho(117.0, TV2 - U, KRo, W_6).slice(1)] };

// =====================================================================================================================
// VE2 · 117,667 → 120,633 · «Otro arquitecto, mexicano, terminó el interior.» O vestíbulo anos depois: os três operários com
// a viga atravessam o meio da sala; um operário martela um caixote na frente. Nenhum rosto de arquiteto.
// =====================================================================================================================
const MUL: Pc = { src: "multitud-1934", px: 820, py: 1335, ph: 235, d: 5.95, base: true };
const OBR34: Pc = { src: "obrero-mira", px: 565, py: 1384, ph: 300, d: 5.92, base: true }; // o operário que fez a obra olha a placa
const MulNaFoto: React.FC = () => <PecaImg p={MUL} />;
const W_7 = iris(CVE, [560, 740], 23.5, 240, 120.05, T34 - U, C34, <MulNaFoto />, "rgba(255,244,220,.95)");
const KV2: Cam = ver(CVE, [560, 740], 23.5, 1.06);
const sVE2: Shot = { a: TV2, b: T34, fade: 0, linhas: false, focus: (t) => (t < 119.9 ? 23.9 : 23.5), desf: desf(TV2),
  atmos: { poeira: 12, seed: 53, de: TV2 + 0.2, raios: { x: 0.2, ang: 16, forca: 0.4 } },
  layers: [FONT, ...fatias(CVE),
    nichoL(),
    Gente(CVE, VE2_OBRA, { life: 0.3, to: 120.05, mv: andaP(CVE, TV2, 120.0, -780, 4, 8) }),
    L(CVE, CAJA, { from: TV2 + 0.01, shadow: true }),
    Gente(CVE, MAR, { from: TV2 + 0.01, life: 0.3, swap: alterna("obrero-martillo-1", "obrero-martillo-2", TV2, 120.6, 0.28) }),
    W_7.layer],
  cam: [KV(TV2, [0, 0, 0]),
    KV(118.5, ver(CVE, [420, 965], 6, 1.08), 0, "io"),  // «Otro arquitecto, mexicano»: a viga atravessa a sala
    KV(119.6, ver(CVE, [480, 960], 6, 1.1), 0, "l"),
    KV(120.05, KV2, 0, "io"), ...mergulho(120.1, T34 - U, KV2, W_7).slice(1)] };

// =====================================================================================================================
// 934 · 120,633 → 130,30 · «Y el 29 de septiembre de 1934, treinta años después de los primeros planos, abrió con otro
// nombre: ya no Teatro Nacional, sino Palacio de Bellas Artes.» O povo de costas olha o palácio; a câmera sobe ao céu (30
// AÑOS dourado, todos longe dele) e desce à estela na praça: a placa troca de nome; mergulho na placa → o corte vazio.
// =====================================================================================================================
const TREINTA = 123.52, NACIONAL = 127.78, PALACIO = 128.76, BELLAS = 129.22;
// a placa com o nome em código (a obj-placa é lisa)
const Placa: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), risco = outC(lin(NOW, NACIONAL, NACIONAL + 0.25)), velho = 1 - lin(NOW, 128.5, 128.72), cz = lin(NOW, NACIONAL, NACIONAL + 0.15);
  const fsV = h * 0.24, fsP = h * 0.2, fsB = h * 0.25;
  const kB = NOW >= BELLAS ? 1 + 0.55 * (1 - outC((NOW - BELLAS) / 0.16)) : 0, kP = NOW >= PALACIO ? 1 + 0.3 * (1 - outC((NOW - PALACIO) / 0.14)) : 0;
  const grav = `rgb(${Math.round(58 + (185 - 58) * cz)},${Math.round(36 + (191 - 36) * cz)},${Math.round(16 + (198 - 16) * cz)})`;
  const ouro: React.CSSProperties = { ...TXT, color: OURO, textShadow: "0 0 14px rgba(255,200,60,.75), 0 3px 0 rgba(0,0,0,.5)" };
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <Img src={img("obj-placa")} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h }} />
      {velho > 0 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: "13%", height: "52%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: velho }}>
          <span style={{ ...TXT, fontSize: fsV, color: grav, textShadow: "0 2px 0 rgba(255,230,170,.45)" }}>TEATRO</span>
          <span style={{ ...TXT, fontSize: fsV, color: grav, textShadow: "0 2px 0 rgba(255,230,170,.45)", marginTop: h * 0.02 }}>NACIONAL</span>
          <div style={{ position: "absolute", left: "13%", top: "47%", width: `${74 * risco}%`, height: h * 0.055, background: CINZA, border: `${h * 0.012}px solid #1e1818`,
            borderRadius: h * 0.02, transform: "rotate(-5deg)", transformOrigin: "0 50%" }} />
        </div>
      ) : null}
      <div style={{ position: "absolute", left: 0, right: 0, top: "11%", height: "56%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ ...ouro, fontSize: fsP, WebkitTextStroke: `${fsP * 0.09}px #2a1a08`, transform: `scale(${kP})` }}>PALACIO DE</span>
        <span style={{ ...ouro, fontSize: fsB, WebkitTextStroke: `${fsB * 0.09}px #2a1a08`, transform: `scale(${kB})`, marginTop: h * 0.03 }}>BELLAS ARTES</span>
      </div>
    </div>
  );
};
// a estela de pedra na praça (base em y 1440, sombra de contato) com a placa no alto: caixa 330 × 400 px da pintura
const Estela: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: "-20%", right: "-20%", bottom: "-7%", height: "14%", borderRadius: "50%", background: "radial-gradient(ellipse, rgba(25,14,6,.62) 0, rgba(25,14,6,.35) 40%, rgba(25,14,6,0) 70%)" }} />
    <div style={{ position: "absolute", left: "3%", right: "3%", top: "1.5%", bottom: "4%", background: "linear-gradient(90deg, #9f998c, #c9c3b5 38%, #b9b3a5 70%, #8f897c)",
      border: `${w * 0.012}px solid #6d6658`, borderRadius: w * 0.012 }} />
    <div style={{ position: "absolute", left: "11%", right: "11%", top: "47%", bottom: "11%", border: `${w * 0.008}px solid rgba(70,62,50,.55)`, boxShadow: `inset 0 0 ${w * 0.03}px rgba(0,0,0,.25)`, borderRadius: w * 0.008 }} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "6%", background: "linear-gradient(#d8d2c4, #a9a291)", border: `${w * 0.012}px solid #7c7464`, borderRadius: w * 0.01 }} />
    <div style={{ position: "absolute", left: "6%", top: "4%", width: "88%", height: "38%" }}><Placa w={w * 0.88} h={h * 0.38} /></div>
  </div>
);
const EST_C: V2 = [335, 1185]; // centro da estela (330 × 400: x 165–495, y 985–1385); a placa em y ≈ 1001–1153
// «30 AÑOS» dourado preso à tela, no céu à esquerda da cúpula (29–40% da altura)
const Anos30: React.FC = () => {
  const NOW = useNow(), v = Math.round(30 * outC(lin(NOW, TREINTA, TREINTA + 0.18))), pop = NOW >= TREINTA + 0.18 ? 1 + 0.22 * (1 - clamp((NOW - TREINTA - 0.18) / 0.22)) : 1;
  const fs = 138;
  return (
    <div style={{ position: "absolute", left: 130, top: 560, width: 620, height: 200, display: "flex", alignItems: "center", justifyContent: "center",
      opacity: clamp((NOW - TREINTA + 0.03) / 0.06) * (1 - lin(NOW, 125.45, 125.7)) }}>
      <span style={{ ...TXT, fontSize: fs, color: OURO, WebkitTextStroke: `${fs * 0.1}px #000`, transform: `scale(${pop})`, letterSpacing: 3,
        textShadow: "0 0 26px rgba(255,190,60,.7), 0 7px 0 rgba(0,0,0,.5)" }}>{v} AÑOS</span>
    </div>
  );
};
const W_8 = iris(C34, [335, 1130], 5.88, 110, 129.78, T_D - U, CO);
const KPl: Cam = ver(C34, [350, 1040], 5.9, 1.25);
const CAM_34: Key[] = [KV(T34, [0, 0, 0]),
  KV(121.4, ver(C34, [760, 1090], 6, 1.4), 0, "io"),         // «el 29 de septiembre de 1934»: o povo olha o palácio
  KV(122.9, ver(C34, [765, 1095], 6, 1.42), 0, "l"),
  KV(123.55, ver(C34, [560, 494], 6, 1.25), 0, "io"),     // «treinta años»: o céu e a cúpula; ninguém perto do número
  KV(125.2, ver(C34, [566, 498], 6, 1.26), 0, "l"),
  KV(126.2, ver(C34, [360, 1000], 5.9, 1.25), 0, "io"),       // «abrió con otro nombre»: a estela e o povo
  KV(127.3, ver(C34, [352, 1032], 5.9, 1.25), 0, "io"),      // «ya no Teatro Nacional»: a placa
  KV(129.15, ver(C34, [350, 1038], 5.9, 1.25), 0, "l"),
  KV(129.7, KPl, 0, "l"), ...mergulho(129.75, T_D - U, KPl, W_8).slice(1)];
const foco34 = (t: number) => (t < 123.2 ? 6 : t < 125.6 ? 19 : 5.9);
const s934: Shot = { a: T34, b: T_D, fade: 0, hits: [BELLAS], flash: [BELLAS], linhas: false, focus: foco34, desf: desf(T34),
  atmos: { poeira: 8, seed: 61, de: T34 + 0.2, raios: { x: 0.75, ang: -14, forca: 0.3 } },
  layers: [FONT, ...fatias(C34),
    Gente(C34, MUL, { life: 0.6, mv: (t) => ({ rot: 1.5 * Math.sin((t - 121) * 2.2) * lin(t, 121.2, 121.6) }) }),
    // sombra de contato da estela no chão da praça (camada própria, logo atrás dela: a de dentro da caixa sumia)
    Hc(C34, (w, h) => <div style={{ width: w, height: h, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(12,6,2,.92) 0, rgba(12,6,2,.62) 50%, rgba(12,6,2,0) 74%)" }} />,
      [EST_C[0] + 8, EST_C[1] + 216], 5.91, 520, 72),
    Hc(C34, (w, h) => <Estela w={w} h={h} />, EST_C, 5.9, 330, 400),
    Gente(C34, OBR34, { from: 125.5, life: 0.5, swap: [[NACIONAL, "obrero-mira-b.png"], [129.3, "obrero-mira.png"]] }),
    tela(CAM_34, 5.5, <div style={{ width: 1080, height: 1920, position: "relative" }}><Anos30 /></div>, { from: TREINTA - 0.05, to: 125.75 }),
    W_8.layer],
  cam: CAM_34 };

export const SHOTS_C: Shot[] = [sCOR, sT13, sVES, sPUE, sM13a, sM13b, sROM, sVE2, s934];
export const CARTOES_C: Cartao[] = [
  { src: "boari-aida", a: 102.5, b: 105.2, w: 460, titulo: "FOTO REAL", sub: "ADAMO BOARI Y AÍDA", rot: -2, lado: "e" }, // «FOTO REAL · BOARI Y AÍDA» em 48 px passava da borda do papel
];
export const ROTULOS_C: Rotulo[] = [
  { a: 80.4, b: 83.3, txt: "¿POR QUÉ SEGUÍA BAJANDO?", grande: true },
  { a: 91.0, b: 92.6, txt: "EL PAÍS SE PARTIÓ", cor: "branco" },
  { a: 92.9, b: 95.6, txt: "1911 · REVOLUCIÓN" },
  { a: 97.85, b: 100.9, txt: "1914 · UN CINE", cor: "branco" },
  { a: 105.45, b: 107.5, txt: "CABEZAS DE PERRO", cor: "ouro" },
  { a: 107.95, b: 110.5, txt: "1916 · 52 AÑOS", cor: "branco" },
  { a: 112.75, b: 114.05, txt: "MENOS LA CÚPULA", cor: "cinza" },
  { a: 115.85, b: 117.45, txt: "ROMA · 1928", cor: "cinza" },
  { a: 118.0, b: 120.45, txt: "OTRO ARQUITECTO", cor: "branco" },
  { a: 120.95, b: 123.4, txt: "29 DE SEPTIEMBRE DE 1934", cor: "ouro" },
];
export const SHOTS = SHOTS_C; // para o confere.ts
