// Capítulo 0 (0–35,2 s): o disfarce (hoje), a revelação na taverna de 1636 e a promessa. Tempos de palavras.json.
import React from "react";
import type { Layer, Shot } from "../ponzi/motor";
import { BG, H, K, LABEL, O, P, T, head, popIn, outC } from "./kit";
import { Brilho, Carimbo, Mesa, Phone, Placa } from "./pecas";

// quadro 0 = último quadro (emenda): o celular do Kyle de perto, gráfico do «???» subindo
export const PHONE_XY: [number, number] = [170, -60];
export const phone = (s = 0.32, d = 5, at?: number): Layer => H(<Phone a={0} b={7.2} at={at} />, 520, 1040, PHONE_XY[0], PHONE_XY[1], d, s);
export const sofaKyle: Layer[] = [BG("sofa"), P("kyle-celular", -300, 7, 560), phone()];
export const sofaKyleFim: Layer[] = [BG("sofa"), P("kyle-celular", -300, 7, 560), phone(0.32, 5, 0)]; // emenda: celular no estado do quadro 0
export const K0 = K(0, PHONE_XY, 3.35, -2);

const PED = 284; // topo do pedestal da vitrine, em y de mundo (d = 10)

export const CAP0: Shot[] = [
  // 0 · «It's the hottest thing on the market.» — celular de perto, recua e mostra o Kyle no sofá
  { a: 0, b: 1.75, focus: (t) => (t < 0.8 ? 5 : 5 + 2 * outC((t - 0.8) / 0.6)), layers: sofaKyle,
    cam: [K0, K(0.55, PHONE_XY, 3.2, -1, "l"), K(1.5, [-20, -20], 0.4, 1, "o"), K(1.9, [-40, -30], 0.6, 1, "l")] },

  // 1 · «People trade it at night, in bars…» — o bar, a fila de gente no celular
  { a: 1.75, b: 3.6, focus: 7.5, layers: [BG("bar-hoje"), P("multidao-celular", 0, 7.5, 600)],
    cam: [K(1.6, [-380, -40], 1.4, -2), K(2.6, [-120, -60], 1.8, 0, "o"), K(3.75, [300, -80], 2.2, 1, "l")] },
  // «…on promises» — barbeiro e vizinho mostrando o celular, troca rápida
  { a: 3.6, b: 4.25, fade: 0.12, focus: 6.5, layers: [BG("barbearia-hoje"), P("barbeiro-hoje", 0, 6.5, 560)],
    cam: [K(3.5, head("barbeiro-hoje", 0, 560), 1.6, -3, undefined, 60), K(4.35, head("barbeiro-hoje", 0, 560), 3.0, 0, "o", 50)] },
  { a: 4.25, b: 4.85, fade: 0.12, focus: 6.5, layers: [BG("varanda"), P("telhadista", -380, 8.2, 560), P("vizinho", 150, 6.5, 560)],
    cam: [K(4.15, head("vizinho", 150, 560), 1.4, 3, undefined, 70), K(4.95, head("vizinho", 150, 560), 2.9, 0, "o", 50)] },

  // 2 · «In one month, the price is twelve times higher.» — o celular de frente, soco no «twelve»
  { a: 4.85, b: 7.35, focus: 5, layers: [BG("cidade"), H(<Phone a={0} b={7.2} />, 520, 1040, 0, -10, 5, 0.42),
      P("kyle-euforia", 330, 6.2, 540, { mv: popIn(6.5) }), T("×12", -150, -150, 5.2, 150, 6.14, { ...LABEL, color: "#3ddc84" })],
    cam: [K(4.7, [0, -10], 0.6, -2), K(6.1, [0, -30], 1.2, 0, "l"), K(6.3, [0, -60], 2.3, 2, "o"), K(7.45, [120, -40], 2.0, 0, "l")] },

  // 3 · «You can't eat it. You can't spend it. Most buyers have never even seen it.» — a caixa na vitrine
  { a: 7.35, b: 11.6, focus: 9.9, layers: [BG("vitrine"),
      H(<Brilho size={600} />, 600, 600, 0, PED - 90, 9.95, 0.8),
      O("caixa-fechada", 0, PED - 75, 9.9, 160, { sharp: true }),
      P("vizinho", -330, 9.4, 380, { mv: popIn(9.74) }), P("barbeiro-hoje", 360, 9.4, 380, { mv: popIn(9.9), flip: true })],
    cam: [K(7.2, [0, 60], 0.5, 2), K(8.0, [-60, 120], 2.0, -1, "o"), K(9.6, [40, 150], 3.6, 1, "l"), K(11.75, [0, 190], 6.6, 0, "o")] },

  // 4 · «A famous painter pays for his with promises… and paintings.» — o ateliê; no «paintings» a câmera vai às telas
  { a: 11.6, b: 15.35, focus: (t) => (t < 14.3 ? 6.6 : 6.6 + 3.3 * outC((t - 14.3) / 0.4)), layers: [BG("loft"), P("pintor-hoje", -150, 6.6, 560)],
    cam: [K(11.45, [-150, -60], 0.6, -2), K(12.2, [-150, -80], 1.4, 0, "o"), K(13.3, head("pintor-hoje", -150, 560), 3.6, 1, "o", 40),
      K(14.2, head("pintor-hoje", -150, 560), 3.8, 1, "l", 40), K(14.65, [420, -120], 2.4, -2, "o"), K(15.5, [470, -130], 2.6, -2, "l")] },

  // 5 · «And the best one costs about as much as a nice house.» — a fila de casas do canal; SOLD bate na casa
  { a: 15.35, b: 18.45, focus: 9.8, layers: [BG("canal-hoje"), H(<Carimbo txt="SOLD" from={17.7} size={120} />, 360, 170, -330, -120, 9.8, 0.9)],
    cam: [K(15.2, [200, -40], 0.4, 2), K(16.6, [-150, -80], 1.8, 0, "l"), K(17.6, [-300, -110], 3.3, -1, "o"), K(18.6, [-330, -118], 3.7, -1, "l")] },

  // 6 · «Crypto? A meme stock? Some cartoon doll in a blind box?» — três objetos pulam, um por palavra
  { a: 18.45, b: 22.0, focus: 6, layers: [BG("sofa"), P("kyle-celular", -620, 7.4, 540),
      O("moeda-cripto", -170, -110, 6, 230, { mv: popIn(18.42), life: 0 }), O("grafico-sobe", 230, -130, 6, 230, { mv: popIn(18.95) }),
      O("boneca-caixa", 600, -90, 6, 270, { mv: popIn(19.98) })],
    cam: [K(18.3, [-170, -100], 1.6, -2), K(18.55, [-170, -110], 2.4, 0, "o"), K(18.9, [-150, -110], 2.5, 0, "l"), K(19.15, [230, -120], 2.4, 1, "o"),
      K(19.85, [260, -120], 2.5, 1, "l"), K(20.15, [600, -90], 2.6, -1, "o"), K(22.1, [560, -90], 2.0, 0, "l")] },

  // 7 · «No.» — o Kyle em choque; câmera parada
  { a: 22.0, b: 22.65, fade: 0.08, focus: 6.4, layers: [BG("sofa"), P("kyle-choque", 0, 6.4, 560, { life: 0.2 })],
    cam: [K(22.0, head("kyle-choque", 0, 560), 3.4, 0, "l", 40), K(22.7, head("kyle-choque", 0, 560), 3.5, 0, "l", 40)] },

  // 8 · «It's a flower.» — a caixa abre e a tulipa listrada sobe com brilho
  { a: 22.65, b: 23.75, fade: 0.12, focus: 9.9, layers: [BG("vitrine"),
      H(<Brilho size={700} />, 700, 700, 0, PED - 200, 9.95, 1),
      O("tulipa-listrada", 0, PED - 230, 9.92, 360, { mv: (t) => ({ dy: 260 * (1 - outC((t - 22.75) / 0.45)) }), sharp: true }),
      O("caixa-aberta", 0, PED - 95, 9.9, 200, { sharp: true })],
    cam: [K(22.55, [0, PED - 160], 5.2, 0), K(23.1, [0, PED - 200], 5.8, 0, "o"), K(23.9, [0, PED - 210], 6.0, 0, "l")] },

  // 9 · «And it's the winter of 1636.» — recuo grande: a caixa está na mesa de uma taverna de 1636
  { a: 23.75, b: 26.6, focus: (t) => (t < 24.4 ? 6 : 6 + 2.4 * outC((t - 24.4) / 0.6)), layers: [BG("taverna"),
      P("holandeses-espanto", 0, 8.6, 640), T("WINTER 1636", 0, -390, 8.4, 100, 24.67, { ...LABEL, color: "#cfe8ff" }),
      H(<Mesa w={1500} h={260} />, 1500, 260, 0, 380, 6, 1),
      O("tulipa-listrada", -40, 55, 6, 330, { sharp: true }), O("caixa-aberta", -40, 200, 6, 190, { sharp: true })],
    cam: [K(23.6, [0, 60], 4.3, 0), K(24.3, [0, 40], 3.6, 0, "l"), K(25.1, [0, -30], -0.6, 0, "o"), K(26.75, [60, -40], -0.2, 1, "l")] },

  // 10 · «This is the tulip bubble.» — a placa pintada bate na parede
  { a: 26.6, b: 28.2, focus: 8, layers: [BG("taverna"), P("holandeses-espanto", 0, 8.6, 640),
      H(<Placa txt="THE TULIP BUBBLE" from={27.21} />, 1200, 200, 0, -280, 8, 0.75),
      H(<Mesa w={1500} h={260} />, 1500, 260, 0, 380, 6, 1), O("tulipa-listrada", 0, 30, 6, 330, { sharp: true }), O("caixa-aberta", 0, 175, 6, 190, { sharp: true })],
    cam: [K(26.45, [40, -60], -0.2, 1), K(27.3, [0, -150], 1.2, 0, "o"), K(28.35, [0, -160], 1.6, 0, "l")] },

  // 11 · «You'll see the sale where suddenly nobody raised a hand,» — a taverna de noite, a plateia de braços cruzados
  { a: 28.2, b: 30.7, focus: 7.6, tone: "brightness(.85)", layers: [BG("taverna-noite"), P("plateia-silencio", 160, 8, 560), P("leiloeiro-mudo", -560, 7.2, 560)],
    cam: [K(28.05, head("leiloeiro-mudo", -560, 560), 2.2, -2), K(29.0, head("leiloeiro-mudo", -560, 560), 2.6, 0, "l"),
      K(29.7, [160, -80], 1.8, 1, "o"), K(30.85, [200, -90], 2.2, 1, "l")] },

  // 12 · «why almost everything you've heard about it is wrong…» — o livro de 1841; carimbo WRONG
  { a: 30.7, b: 33.7, focus: 7, layers: [BG("estudo-1841"), O("livro-mackay", 0, 60, 7, 340, { sharp: true }),
      H(<Carimbo txt="WRONG" from={32.85} size={130} />, 420, 180, 40, 40, 6.6, 1)],
    cam: [K(30.55, [0, -40], 0.4, 2), K(31.6, [0, 20], 1.8, 0, "l"), K(32.9, [20, 40], 3.0, -2, "o"), K(33.85, [20, 40], 3.3, -2, "l")] },

  // 13 · «and the pattern that's still running today.» — volta a hoje: a rua, todo mundo no celular
  { a: 33.7, b: 35.2, focus: 6, layers: [BG("cidade"), P("multidao-celular", 60, 8.5, 560),
      O("trem", -520, -120, 6, 210, { mv: popIn(33.75) }), O("computador", -170, -140, 6, 210, { mv: popIn(34.02) }),
      O("nft", 180, -130, 6, 220, { mv: popIn(34.3) }), T("???", 520, -150, 6, 170, 34.58, { ...LABEL, color: "#ffd84a" })],
    cam: [K(33.55, [-520, -120], 1.8, 2), K(33.95, [-200, -130], 1.9, 0, "o"), K(34.3, [150, -130], 2.0, 0, "o"), K(34.65, [480, -140], 2.2, 1, "o"), K(35.35, [500, -140], 2.3, 1, "l")] },
];
