// Capítulo 1 (35,2–99,4 s): de onde veio a tulipa, a flor doente e o Semper Augustus «not for sale».
import React from "react";
import type { Layer, Shot } from "../ponzi/motor";
import { BG, H, K, LABEL, O, P, T, head, popIn, outC } from "./kit";
import { Carimbo, Espelho, Placa } from "./pecas";

// uma linha de tulipas no canteiro (de = a i-ésima vira listrada na palavra «flamed»)
const fileira = (vira: number): Layer[] => [-560, -280, 0, 280, 560].map((x, i) =>
  O("tulipa-simples", x, 150, 7 + (i % 2) * 0.4, 330, { swap: i === 3 ? [[vira, "tulipa-listrada.png"]] : undefined, life: 0.6, sharp: false }));

const BUY = (txt: string, at: number, to = 1e9, cor = "#fff") => ({ ...T(txt, -420, -250, 7.2, 110, at, { ...LABEL, color: cor }), to });

export const CAP1: Shot[] = [
  // 14 · «Tulips came from the Ottoman Empire.» — do céu do palácio ao sultão com a tulipa no turbante
  { a: 35.2, b: 37.4, focus: 6.6, layers: [BG("jardim-otomano"), P("sultao", 180, 6.6, 560)],
    cam: [K(35.05, [0, -420], 0.6, 2), K(36.2, [100, -160], 1.0, 0, "o"), K(37.55, head("sultao", 180, 560), 3.0, 0, "o", 30)] },

  // 15 · «In 1593, a botanist named Carolus Clusius planted them in Leiden.» — Clusius no jardim, bulbos na mão
  { a: 37.4, b: 42.0, focus: 6.6, layers: [BG("jardim-rico"), T("1593", 150, -240, 8.5, 110, 37.68, LABEL), P("clusius", -160, 6.6, 560)],
    cam: [K(37.25, [250, -200], 1.2, 2), K(38.4, [200, -180], 1.6, 0, "o"), K(39.6, head("clusius", -160, 560), 2.6, -1, "o", 40),
      K(41.0, head("clusius", -160, 560), 3.3, -1, "l", 60), K(42.15, [-160, 120], 3.0, 0, "l")] },

  // 16 · «thieves climbed his wall and stole more than a hundred.» — de noite, os ladrões na ponta dos pés
  { a: 42.0, b: 46.6, focus: 6.8, tone: "brightness(.95)", layers: [BG("jardim-leiden-noite"),
      P("ladroes", 0, 6.8, 560, { mv: (t) => ({ dx: -500 + (t - 42) * 190, dy: -Math.abs(Math.sin(t * 7)) * 18 }) }),
      T("100+", 200, -330, 8.6, 110, 45.6, LABEL)],
    cam: [K(41.85, [-420, -40], 1.2, -2), K(43.9, [-180, -60], 1.8, 0, "l"), K(44.9, [-40, -80], 2.6, 1, "o"), K(46.75, [260, -120], 2.2, 1, "l")] },

  // 17 · «So the Dutch tulip business may have started… with a robbery.» — rosto dos ladrões; carimbo
  { a: 46.6, b: 50.85, focus: 6.4, tone: "brightness(.95)", layers: [BG("jardim-leiden-noite"), P("ladroes", 60, 6.4, 560),
      H(<Carimbo txt="STOLEN" from={49.95} size={120} />, 460, 170, 180, -170, 6.0, 0.9)],
    cam: [K(46.45, [60, -120], 1.0, 2), K(48.2, head("ladroes", 60, 560), 2.6, 0, "l", 30), K(49.45, [160, -160], 3.0, -2, "o"), K(51.0, [170, -165], 3.2, -2, "l")] },

  // 18 · «But plain tulips weren't the prize. The prize was this.» — a tulipa simples vira a listrada na palavra «this»
  { a: 50.85, b: 54.0, focus: 6.4, layers: [BG("campo-primavera"),
      P("jardineiro-cava", -330, 6.8, 560, { swap: [[53.37, "jardineiro-espanto.png"]] }),
      O("tulipa-simples", 140, 20, 6.2, 520, { swap: [[53.37, "tulipa-listrada.png"]], life: 0.5, sharp: true })],
    cam: [K(50.7, [-330, -60], 1.4, -3), K(51.9, head("jardineiro-cava", -330, 560), 2.6, 0, "o", 40), K(53.4, [140, -120], 3.2, 0, "o"), K(54.15, [140, -130], 3.4, 0, "l")] },

  // 19 · «White petals with red flames, as if someone painted every one by hand.» — sobe pelo caule até as chamas
  { a: 54.0, b: 58.05, focus: 6.2, layers: [BG("jardim-rico"), O("tulipa-listrada", 0, 20, 6.2, 520, { sharp: true, life: 0.5 })],
    cam: [K(53.85, [0, -140], 3.3, 2), K(55.2, [-60, -170], 4.2, 0, "o"), K(56.5, [60, -180], 4.8, -1, "o"), K(58.2, [0, -175], 5.0, -1, "l")] },

  // 20 · «Nobody could grow one on purpose… it came up flamed. A lottery ticket that blooms.» — a fileira; uma vira listrada
  { a: 58.05, b: 66.0, focus: 7.4, layers: [BG("campo-primavera"), ...fileira(63.64),
      P("jardineiro-cava", -150, 8.2, 520, { mv: (t) => ({ dx: Math.min(t - 58.05, 5.5) * 60 }), swap: [[63.64, "jardineiro-espanto.png"]] })],
    cam: [K(57.9, [-560, 60], 0.6, -2), K(60.2, [-300, 40], 1.4, 0, "l"), K(63.4, [120, 20], 2.0, 0, "l"),
      K(63.85, [280, -40], 4.0, 1, "o"), K(64.5, [280, -40], 4.1, 1, "l"), K(64.85, [120, -90], 4.2, -1, "o"), K(66.15, [125, -95], 4.4, -1, "l")] },

  // 21 · «Here's the secret. The flames were a disease. A virus, spread by tiny bugs.» — mergulho na pétala; o pulgão
  { a: 66.0, b: 68.7, focus: 6.4, layers: [BG("campo-primavera"), P("jardineiro-lupa", -240, 6.6, 560),
      O("tulipa-listrada", 200, 20, 6.4, 520, { sharp: true, life: 0.4 })],
    cam: [K(65.85, [-240, -60], 1.2, 2), K(66.6, head("jardineiro-lupa", -240, 560), 2.6, 0, "o", 50), K(67.8, [100, -120], 2.4, 1, "o"), K(68.85, [180, -150], 3.0, 1, "l")] },
  { a: 68.7, b: 71.0, focus: (t) => (t < 69.6 ? 6 : 6 - 0.6 * outC((t - 69.6) / 0.4)), layers: [BG("campo-primavera"),
      O("tulipa-listrada", 0, 20, 6, 560, { sharp: true, life: 0.4 }),
      O("pulgao", 40, -150, 5.4, 110, { mv: popIn(70.12), sharp: true })],
    cam: [K(68.55, [0, -170], 3.4, 2), K(69.3, [10, -190], 4.2, 0, "o"), K(70.2, [40, -150], 4.6, 0, "o"), K(71.15, [40, -150], 4.7, 0, "l")] },

  // 22 · «The most beautiful flowers in Holland were sick.» — a tulipa murcha e perde a cor
  { a: 71.0, b: 73.55, focus: 6.2, tone: "saturate(.8)", layers: [BG("campo-primavera"), P("jardineiro-lupa", 420, 7.4, 520),
      O("tulipa-listrada", 0, 20, 6.2, 520, { sharp: true, life: 0, mv: (t) => ({ rot: -14 * outC((t - 72.5) / 0.8), dx: -40 * outC((t - 72.5) / 0.8) }) })],
    cam: [K(70.85, [0, -60], 2.4, -2), K(73.7, [-20, -80], 3.0, 1, "l")] },

  // 23 · «And sick bulbs multiply slowly. So there were never enough.» — um bulbo, um bulbinho só; recuo mostra o vazio
  { a: 73.55, b: 77.55, focus: 6, layers: [BG("campo-primavera"), O("bulbo", 0, 180, 6, 260, { sharp: true }), P("jardineiro-espanto", -520, 8, 520, { from: 76.4, mv: popIn(76.4) }),
      O("bulbo", 170, 270, 6, 80, { mv: popIn(74.54, 0.4), sharp: true })],
    cam: [K(73.4, [0, 160], 3.4, 2), K(74.6, [40, 190], 3.8, 0, "o"), K(75.8, [60, 200], 4.0, 0, "l"), K(77.7, [60, 120], -0.4, 0, "o")] },

  // 24 · «The most famous one was called Semper Augustus.» — a tulipa com a placa do nome
  { a: 77.55, b: 80.1, focus: 6.2, layers: [BG("jardim-rico"), O("tulipa-listrada", 0, 20, 6.2, 520, { sharp: true, life: 0.5 }),
      H(<Placa txt="SEMPER AUGUSTUS" from={79.04} />, 1200, 200, 0, -330, 6.4, 0.55)],
    cam: [K(77.4, [-200, 0], 1.6, -2), K(79.0, [0, -150], 2.0, 0, "l"), K(79.3, [0, -220], 2.8, 0, "o"), K(80.25, [0, -220], 3.0, 0, "l")] },

  // 25 · «only about twelve existed, all owned by one man.» — o dono abraçando o vaso; «12» salta
  { a: 80.1, b: 84.4, focus: 6.6, layers: [BG("jardim-rico"), P("ricaco-vasos", -60, 6.6, 560), T("12", 260, -220, 6.8, 140, 81.96, LABEL)],
    cam: [K(79.95, [-60, -60], 0.6, 2), K(81.6, [60, -120], 1.6, 0, "l"), K(82.1, [150, -170], 2.4, 1, "o"), K(83.8, head("ricaco-vasos", -60, 560), 3.2, 0, "o", 40),
      K(84.55, head("ricaco-vasos", -60, 560), 3.4, 0, "l", 40)] },

  // 26 · «Some say that owner even ringed his tulip bed with mirrors.» — espelhos surgem um a um, cada um com a tulipa
  { a: 84.4, b: 87.4, focus: 7, layers: [BG("jardim-rico"),
      ...[-620, -310, 0, 310, 620].map((x, i) => H(<Espelho src="tulipa-listrada.png" from={85.9 + i * 0.12} />, 300, 420, x, -20, 7, 0.95))],
    cam: [K(84.25, [-500, -20], 1.6, -2), K(86.0, [-100, -30], 1.2, 0, "l"), K(87.55, [450, -40], 1.8, 2, "l")] },

  // 27 · «buyers offered 1,200… The owner said no. 2,000. No. 3,000. "Not for sale."» — vai e volta entre compradores e dono
  { a: 87.4, b: 96.45, focus: 7, layers: [BG("jardim-rico"),
      P("holandeses-espanto", -420, 7.6, 560), P("ricaco-vasos", 520, 7, 600, { swap: [[90.99, "ricaco-nao.png"]] }),
      BUY("1,200", 88.97, 91.55), BUY("2,000", 91.59, 93.42), BUY("3,000", 93.45, 1e9, "#ffd84a"),
      H(<Carimbo txt="NOT FOR SALE" from={95.5} size={100} />, 700, 160, 520, 20, 6.4, 0.8)],
    cam: [K(87.25, [-420, -140], 1.4, -2), K(89.0, [-380, -200], 2.0, 0, "o"), K(90.4, [-360, -200], 2.1, 0, "l"),
      K(91.0, head("ricaco-vasos", 520, 600), 2.6, 2, "o", 20), K(91.6, [-380, -150], 2.2, -1, "o"), K(92.6, [-380, -140], 2.3, -1, "l"),
      K(92.75, head("ricaco-nao", 520, 600), 2.9, 2, "o", 20), K(93.5, [-380, -90], 2.3, -1, "o"), K(94.4, [-370, -90], 2.4, -1, "l"),
      K(94.65, [520, -110], 2.4, 0, "o"), K(96.6, [520, -100], 2.8, 0, "l")] },

  // 28 · «And every time he said no, everyone wanted one more.» — os compradores; no «everyone» viram uma plateia com remos
  { a: 96.45, b: 99.4, focus: 7.4, layers: [BG("taverna"), P("holandeses-espanto", 0, 7.4, 600, { swap: [[97.72, "plateia-lance.png"]] })],
    cam: [K(95.85, [0, -140], 2.2, 2), K(97.6, [0, -170], 2.6, 0, "l"), K(97.85, [0, -120], 1.2, 0, "o"), K(99.55, [0, -130], 0.6, 0, "l")] },
];
