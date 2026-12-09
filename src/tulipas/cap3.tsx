// Capítulo 3 (166,3–202,0 s): a lista do panfleto (o que um bulbo Viceroy comprava), «ten years of wages» e o pintor
// van Goyen que ficou devendo. Tempos de palavras.json.
import React from "react";
import { staticFile } from "remotion";
import type { Layer, Shot } from "../ponzi/motor";
import { BG, H, K, LABEL, O, P, T, clamp, head, outC, popIn, useNow } from "./kit";
import { Brilho, Carimbo, Mesa, Placa } from "./pecas";

const AMARELO = { ...LABEL, color: "#ffd84a" };
// número que pula na palavra e some depois (rótulo de contagem)
const NUM = (txt: string, xw: number, yw: number, d: number, at: number, size = 110, dur = 1.7): Layer =>
  ({ ...T(txt, xw, yw, d, size, at, AMARELO), to: at + dur });
const pula = (at: number, dur = 0.2) => (t: number) => {
  const k = clamp((t - at) / dur);
  return { s: t < at ? 0 : 0.3 + 0.7 * outC(k) + 0.1 * Math.sin(k * Math.PI) };
};

// pedestal de pedra com almofada de veludo (o bulbo fica em cima, no meio da praça)
const Pedestal: React.FC = () => (
  <div style={{ width: 171, height: 276, position: "relative" }}>
    <div style={{ position: "absolute", left: 0, top: 236, width: 171, height: 40, borderRadius: 6, background: "linear-gradient(#cbbda2, #8d7e66)",
      boxShadow: "0 10px 18px rgba(0,0,0,.35)" }} />
    <div style={{ position: "absolute", left: 30, top: 34, width: 111, height: 206,
      background: "linear-gradient(90deg, #7f715b, #dccfb6 38%, #c2b398 62%, #75684f)" }} />
    <div style={{ position: "absolute", left: 0, top: 14, width: 171, height: 28, borderRadius: 6, background: "linear-gradient(#e4d8c0, #a99a7e)",
      boxShadow: "0 6px 10px rgba(0,0,0,.3)" }} />
    <div style={{ position: "absolute", left: 22, top: 0, width: 127, height: 26, borderRadius: "50%", background: "radial-gradient(#c8283f, #6a0f1e)" }} />
  </div>
);

// quadro a óleo em moldura dourada: recorte de um cenário em sépia (paisagem «à van Goyen»)
const Quadro: React.FC<{ src: string; pos: string; from: number }> = ({ src, pos, from }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const p = clamp((NOW - from) / 0.2), k = 0.3 + 0.7 * outC(p) + 0.08 * Math.sin(p * Math.PI);
  return <div style={{ width: 228, height: 168, transform: `scale(${k})`, border: "16px solid #b8862f",
    boxShadow: "inset 0 0 0 5px #6e4a12, 0 14px 30px rgba(0,0,0,.5)", background: `url(${staticFile("tulipas/" + src)}) ${pos} / 320% auto`,
    filter: "sepia(.55) saturate(.95)" }} />;
};

// pilha de moedas de ouro (o «cash» prometido)
const Moedas: React.FC<{ from: number }> = ({ from }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const p = clamp((NOW - from) / 0.18), k = 0.3 + 0.7 * outC(p) + 0.1 * Math.sin(p * Math.PI);
  const pilhas: [number, number][] = [[0, 5], [70, 7], [140, 4], [38, 3]];
  return (
    <div style={{ width: 240, height: 200, position: "relative", transform: `scale(${k})` }}>
      {pilhas.flatMap(([x, n], j) => Array.from({ length: n }, (_, i) => (
        <div key={`${j}-${i}`} style={{ position: "absolute", left: x, top: 166 - i * 18, width: 96, height: 30,
          borderRadius: "50%", background: "linear-gradient(#ffe68a, #d39b1d)", border: "3px solid #8a5a00", boxSizing: "border-box" }} />)))}
    </div>
  );
};

// neve caindo (HTML determinístico)
const Neve: React.FC = () => {
  const NOW = useNow();
  const r = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
  return (
    <div style={{ width: 2400, height: 1300, position: "relative" }}>
      {Array.from({ length: 70 }, (_, i) => {
        const s = 7 + r(i, 3) * 10, v = 70 + r(i, 4) * 110;
        const y = (r(i, 2) * 1300 + NOW * v) % 1300, x = r(i, 1) * 2400 + Math.sin(NOW * 1.3 + i) * 24;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: s, height: s, borderRadius: "50%", background: "rgba(255,255,255,.9)" }} />;
      })}
    </div>
  );
};

// ---- a praça do mercado: o bulbo no pedestal, e a lista enchendo a praça palavra a palavra ----
const PD = 7.6; // profundidade do pedestal
const BALCAO = 120; // tampo do balcão da taverna, em y de mundo (d = 6,2)
const animais = (src: string, hw: number, at: number, step: number, pos: [number, number][]): Layer[] =>
  pos.map(([x, d], i) => P(src, x, d, hw, { flip: i % 2 === 1, mv: pula(at + i * step) }));

const PRACA: Layer[] = [
  BG("praca-mercado"),
  // o navio desliza para o canal atrás de tudo («and a ship to carry it all»)
  O("navio", -390, -70, 9.95, 470, { from: 183.5, life: 0.4, mv: (t) => ({ dx: -1500 * (1 - outC((t - 183.55) / 0.6)) }) }),
  // fileira de trás: bois, porcos e ovelhas ao longe
  ...animais("boi", 240, 174.71, 0.18, [[270, 8.9], [470, 9.3], [640, 8.8], [390, 8.4]]),
  ...animais("porco", 140, 175.97, 0.075, [[-540, 6.9], [-680, 7.15], [-600, 7.9], [-760, 8.3], [-520, 8.7], [-870, 8.9], [-680, 9.3], [-950, 9.6]]),
  ...animais("ovelha", 140, 177.21, 0.055, [[330, 7.0], [750, 8.5], [500, 7.1], [820, 9.2], [640, 7.3], [200, 9.4], [400, 7.7], [560, 9.6],
    [560, 7.8], [700, 9.0], [700, 7.6], [320, 9.7]]),
  // trigo, ao lado do pedestal
  P("trigo", -230, 7.4, 230, { life: 0.3, mv: pula(173.46) }), P("trigo", -370, 8.2, 230, { life: 0.3, flip: true, mv: pula(174.01) }),
  // o pedestal e o bulbo, no meio
  H(<Brilho size={520} />, 520, 520, 0, 50, PD + 0.05, 1),
  H(<Pedestal />, 171, 276, 0, 330 - 105, PD),
  O("bulbo", 0, 58, PD - 0.01, 125, { sharp: true, life: 0.3 }),
  // fileira da frente: vinho, queijo, cama, terno
  P("barril-vinho", -200, 6.5, 150, { life: 0.2, mv: pula(178.45) }), P("barril-vinho", -335, 6.65, 150, { life: 0.2, flip: true, mv: pula(179.19) }),
  P("queijo", 180, 6.5, 190, { life: 0.2, mv: pula(180.14) }), P("queijo", 275, 6.6, 190, { life: 0.2, mv: pula(180.56) }),
  P("queijo", 228, 6.35, 170, { life: 0.2, mv: pula(180.97) }),
  P("cama", -510, 6.5, 200, { life: 0.2, mv: pula(181.8) }),
  P("terno", 450, 6.5, 290, { life: 0.4, mv: pula(182.6) }),
  // a contagem dita pula no mundo
  NUM("2", -300, -20, 7.6, 173.46), NUM("4", 450, -60, 8.6, 174.71), NUM("8", -640, 40, 7.6, 175.97), NUM("12", 520, 60, 7.2, 177.21),
  NUM("2", -265, 90, 6.4, 178.45), NUM("1,000 lb", 230, 40, 6.3, 180.14, 90),
];

export const CAP3: Shot[] = [
  // 29 · «How crazy was that?» — a taverna: os holandeses de boca aberta, soco no «crazy»
  { a: 166.3, b: 167.75, focus: 7.2, layers: [BG("taverna"), P("holandeses-espanto", 0, 7.2, 600)],
    cam: [K(166.15, [0, -40], 0.8, -2), K(166.6, [10, -60], 1.2, -1, "l"), K(166.88, head("holandeses-espanto", 0, 600), 3.1, 1, "o", 20),
      K(167.9, head("holandeses-espanto", 0, 600), 3.4, 1, "l", 20)] },

  // 30 · «A pamphlet from the time tried to explain it with a list.» — o panfleto bate na tela; «1637»; mergulho na lista
  { a: 167.75, b: 170.65, focus: 5.5, layers: [BG("praca-mercado"),
      O("panfleto", 0, -40, 5.5, 450, { sharp: true, life: 0.2, mv: (t) => {
        const k = clamp((t - 167.89) / 0.2);
        return { s: t < 167.89 ? 0 : 1 + 0.5 * (1 - outC(k)), rot: -3 - 9 * (1 - outC(k)), o: Math.min(1, k * 3) };
      } }),
      T("1636", 270, -150, 5.3, 110, 168.59, AMARELO)],
    cam: [K(167.6, [0, -60], 0.3, -3), K(168.15, [0, -40], 1.0, 0, "o"), K(169.6, [0, 0], 1.5, 1, "l"),
      K(170.2, [0, 120], 2.8, 0, "o"), K(170.8, [0, 130], 3.4, 0, "l")] },

  // 31 · «Here's what the price of one Viceroy bulb could buy.» + a lista inteira — a praça vazia, o bulbo no pedestal;
  // cada item pula na palavra e a câmera recua sem parar até caber tudo, com o navio no fundo
  { a: 170.65, b: 184.85, focus: (t) => (t < 173.3 ? PD : PD + 0.4 * outC((t - 173.3) / 3)), layers: [...PRACA,
      H(<Placa txt="VICEROY" from={171.84} />, 700, 200, 0, -125, PD, 0.42, { from: 171.84 })],
    cam: [K(170.5, [0, -60], 0.1, 2), K(171.84, [0, 0], 1.6, 0, "l"), K(172.2, [0, 30], 4.0, 0, "o"), K(173.4, [0, 45], 4.3, 0, "l"),
      K(173.8, [-200, 150], 3.0, -2, "o"), K(174.65, [-210, 150], 2.9, -2, "l"),
      K(175.0, [290, 110], 2.3, 2, "o"), K(175.9, [300, 110], 2.2, 2, "l"),
      K(176.3, [-470, 150], 1.6, -2, "o"), K(177.15, [-480, 150], 1.5, -2, "l"),
      K(177.55, [380, 150], 1.1, 2, "o"), K(178.4, [390, 150], 1.0, 2, "l"),
      K(178.8, [-180, 160], 0.9, -1, "o"), K(179.9, [-190, 160], 0.8, -1, "l"),
      K(180.35, [160, 160], 0.6, 1, "o"), K(181.7, [170, 160], 0.5, 1, "l"),
      K(182.0, [-300, 150], 0.25, -1, "o"), K(182.45, [-305, 150], 0.2, -1, "l"),
      K(182.8, [260, 150], 0.05, 1, "o"), K(183.3, [265, 150], 0.0, 1, "l"),
      K(184.0, [-40, 130], -0.8, 0, "o"), K(185.0, [-20, 130], -0.9, 0, "l")] },

  // 32 · «Three thousand guilders.» — volta ao bulbo de perto; o preço pula em cima dele
  { a: 184.85, b: 186.3, focus: PD, layers: [...PRACA, T("3,000 GUILDERS", 0, -95, 7.4, 80, 184.91, AMARELO)],
    cam: [K(184.7, [60, 30], 2.0, -3), K(185.2, [0, 40], 3.5, 0, "o"), K(186.45, [0, 40], 3.8, 0, "l")] },

  // 33 · «Ten years of wages, for something that fits in your fist.» — o carpinteiro na oficina; «10 YEARS»; mergulho no bulbo da mão
  { a: 186.3, b: 189.45, focus: (t) => (t < 188.2 ? 6.8 : 6.8 - 0.05 * outC((t - 188.2) / 0.4)), layers: [BG("oficina"),
      H(<Brilho size={220} />, 220, 220, 150 + 122, -76, 6.85, 1, { from: 188.3, mv: pula(188.3, 0.3) }),
      P("carpinteiro-1636", 150, 6.8, 560),
      T("10 YEARS", -200, -160, 7.0, 100, 186.34, AMARELO)],
    cam: [K(186.15, [100, -20], 1.2, -2), K(186.6, [-20, -120], 2.2, 0, "o"), K(187.7, [40, -110], 2.5, 0, "l"),
      K(188.5, [272, -76], 4.4, 1, "o"), K(189.6, [272, -76], 4.7, 1, "l")] },

  // 34 · «Remember the painter?» — relance do pintor de hoje no loft (o do começo), assinando a promessa
  { a: 189.45, b: 190.7, focus: 6.6, layers: [BG("loft"), P("pintor-hoje", -150, 6.6, 560)],
    cam: [K(189.3, [-650, -100], 1.6, -4), K(189.85, head("pintor-hoje", -150, 560), 3.0, 0, "o", 40), K(190.85, head("pintor-hoje", -150, 560), 3.2, 0, "l", 40)] },

  // 35 · «Jan van Goyen, one of the biggest names in Dutch art,» — o mesmo enquadramento vira o van Goyen; o nome; os quadros pulam
  { a: 190.7, b: 193.6, focus: 6.8, layers: [BG("canal-1636"), P("van-goyen", -150, 6.6, 560),
      T("JAN VAN GOYEN", 0, -270, 7.0, 90, 190.75, LABEL),
      H(<Quadro src="porto.jpg" pos="55% 35%" from={192.22} />, 260, 200, 210, -110, 7.4, 1.25),
      H(<Quadro src="rua-haarlem.jpg" pos="70% 30%" from={192.56} />, 260, 200, 500, -10, 7.8, 1.25),
      H(<Quadro src="canal-1636.jpg" pos="30% 45%" from={193.24} />, 260, 200, 300, 150, 7.2, 1.25)],
    cam: [K(190.55, head("van-goyen", -150, 560), 3.2, 0, undefined, 40), K(191.25, head("van-goyen", -150, 560), 2.3, -1, "o", 0),
      K(192.0, [-120, -110], 2.4, -1, "l"), K(192.5, [130, -80], 1.4, 1, "o"), K(193.75, [180, -70], 1.6, 1, "l")] },

  // 36 · «bought bulbs that winter.» — rua de Haarlem na neve: ele sai da loja da tulipa e os bulbos pulam na mão
  { a: 193.6, b: 195.15, focus: 7, layers: [BG("rua-haarlem"),
      P("van-goyen", -330, 7, 560, { mv: (t) => ({ dx: (t - 194.4) * 60, dy: -Math.abs(Math.sin(t * 6)) * 10 }) }),
      ...[[-130, -130], [-60, -170], [10, -120]].map(([x, y], i) => O("bulbo", x, y, 6.8, 80, { sharp: true, mv: pula(193.94 + i * 0.09) })),
      H(<Neve />, 2400, 1300, -150, -60, 4.6, 1)],
    cam: [K(193.45, [-450, -60], 1.2, -2), K(194.15, [-150, -100], 2.4, 0, "o"), K(195.3, [-90, -110], 2.7, 1, "l")] },

  // 37 · «He promised cash, plus paintings.» — na taverna, no balcão: contrato, moedas e quadros pulam, um por palavra;
  // no «paintings» ele se inclina para entregar
  { a: 195.15, b: 197.3, focus: 6.4, layers: [BG("taverna"),
      P("van-goyen", -200, 7.2, 560, { mv: (t) => ({ dx: 70 * outC((t - 196.4) / 0.35), rot: 6 * outC((t - 196.4) / 0.35) }) }),
      H(<Mesa w={1500} h={520} />, 1500, 520, 230, BALCAO + 161, 6.2, 1),
      O("contrato", 20, BALCAO - 72, 6.1, 145, { sharp: true, mv: pula(195.36) }),
      H(<Moedas from={195.78} />, 240, 200, 230, BALCAO - 52, 6.1, 0.85),
      H(<Quadro src="porto.jpg" pos="55% 35%" from={196.43} />, 260, 200, 410, BALCAO - 58, 6.15, 0.95),
      H(<Quadro src="canal-1636.jpg" pos="30% 45%" from={196.55} />, 260, 200, 525, BALCAO - 62, 6.18, 0.95)],
    cam: [K(195.0, head("van-goyen", -200, 560), 2.6, -2, undefined, 40), K(195.55, [20, 0], 2.8, 0, "o"), K(195.75, [30, 0], 2.85, 0, "l"),
      K(196.05, [230, 10], 2.9, 1, "o"), K(196.4, [240, 10], 2.95, 1, "l"), K(196.7, [400, 0], 2.6, 1, "o"), K(197.0, [390, 0], 2.5, 1, "l"),
      K(197.45, [150, 0], 1.3, 0, "o")] },

  // 38 · «When the seller died four years later, van Goyen still owed him hundreds of guilders.» — a taverna de noite, o contrato
  // sozinho na mesa à luz de vela; «4 YEARS LATER»; o van Goyen suando; «HUNDREDS OWED» (897 tem uma fonte só; a voz diz «hundreds»); UNPAID bate depois do «guilders»
  { a: 197.3, b: 202.0, focus: 6.4, layers: [BG("taverna-noite"),
      P("van-goyen", 430, 7.0, 560),
      H(<Brilho size={300} cor="255,190,110" />, 300, 300, -470, 40, 6.25, 1),
      H(<Mesa w={1500} h={520} />, 1500, 520, -120, BALCAO + 161, 6.2, 1),
      O("contrato", -170, BALCAO - 82, 6.1, 165, { sharp: true }),
      { ...T("4 YEARS LATER", -150, -110, 6.4, 80, 198.19, AMARELO), to: 199.75 },
      T("HUNDREDS OWED", -120, -140, 6.4, 90, 200.63, AMARELO),
      H(<Carimbo txt="UNPAID" from={201.66} size={110} />, 480, 170, -170, 50, 5.8, 0.75)],
    cam: [K(197.15, [-170, -20], 1.2, 2), K(197.9, [-170, 20], 2.6, 0, "o"), K(198.1, [-170, 10], 2.65, 0, "l"),
      K(198.5, [-160, -20], 2.4, -1, "o"), K(199.2, [-150, -20], 2.5, -1, "l"),
      K(199.55, head("van-goyen", 430, 560), 2.6, 1, "o", 40), K(199.9, head("van-goyen", 430, 560), 2.7, 1, "l", 40),
      K(200.2, head("van-goyen", 430, 560), 3.5, 1, "o", 30), K(200.75, [60, -20], 1.6, 0, "o"), K(201.5, [40, -20], 1.7, 0, "l"),
      K(201.8, [-150, 20], 2.5, -2, "o"), K(202.15, [-155, 22], 2.6, -2, "l")] },
];
