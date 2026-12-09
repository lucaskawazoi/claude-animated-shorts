// Capítulo 6 (384,55 s – fim): o padrão, as bolhas seguintes, o catálogo de 1739, os pedidos e a emenda no quadro 0.
import React from "react";
import type { Shot } from "../ponzi/motor";
import { FPS } from "../ponzi/motor";
import { BG, H, K, LABEL, O, P, T, chuva, head, outC, popIn, useNow, clamp } from "./kit";
import { Brilho, Carimbo, Mesa, Phone } from "./pecas";
import { K0, sofaKyleFim } from "./cap0";
import W from "./palavras.json";

const FIM = Math.ceil(((W as { end: number }[])[W.length - 1].end + 1.2) * FPS) / FPS; // mesmo TOTAL do index.tsx
const PED = 284;

// balão de comentário e botões de curtir/inscrever-se, em HTML
const Balao: React.FC<{ from: number }> = ({ from }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const k = 0.3 + 0.7 * outC((NOW - from) / 0.2);
  const txt = "Today's tulip is...";
  const n = Math.floor(clamp((NOW - from - 0.2) / 1.2) * txt.length);
  return (
    <div style={{ transform: `scale(${k})`, background: "#fff", borderRadius: 40, padding: "26px 40px", fontFamily: "Baloo", fontSize: 64,
      color: "#16120e", boxShadow: "0 20px 50px rgba(0,0,0,.45)", width: "max-content", minWidth: 560 }}>{txt.slice(0, n)}<span style={{ opacity: 0.4 }}>|</span></div>
  );
};
const Botao: React.FC<{ txt: string; from: number; cor: string }> = ({ txt, from, cor }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const k = 0.3 + 0.7 * outC((NOW - from) / 0.18) + 0.1 * Math.sin(clamp((NOW - from) / 0.25) * Math.PI);
  return <div style={{ transform: `scale(${k})`, background: cor, color: "#fff", borderRadius: 60, padding: "18px 56px", fontFamily: "Baloo",
    fontSize: 80, width: "max-content", boxShadow: "0 18px 40px rgba(0,0,0,.45)" }}>{txt}</div>;
};

export const CAP6: Shot[] = [
  // «But the pattern is real. Something rare.» — o bulbo na mesa da taverna; a tulipa brilha no «rare»
  { a: 384.55, b: 387.0, focus: 6, layers: [BG("taverna"), P("holandeses-espanto", 0, 8.6, 640),
      H(<Mesa w={1500} h={260} />, 1500, 260, 0, 380, 6, 1), H(<Brilho size={600} />, 600, 600, 0, 20, 6.05, 1, { from: 386.2 }),
      O("tulipa-listrada", 0, 30, 6, 330, { sharp: true, mv: popIn(386.22) }), O("bulbo", -260, 170, 6, 150, { sharp: true })],
    cam: [K(384.4, [0, -60], 0.4, -2), K(385.6, [-150, 60], 2.0, 0, "o"), K(386.3, [0, 0], 3.0, 1, "o"), K(387.15, [0, -10], 3.2, 1, "l")] },

  // «A price that only goes up.» — o celular de hoje de novo
  { a: 387.0, b: 388.6, focus: 5, layers: [BG("cidade"), H(<Phone a={386.9} b={388.4} reveal={386.9} />, 520, 1040, 0, -10, 5, 0.42)],
    cam: [K(386.85, [0, -10], 0.6, 2), K(388.75, [0, -40], 1.8, 0, "o")] },

  // «People trading paper instead of the thing.» — chuva de contratos na rua de Haarlem
  { a: 388.6, b: 390.8, focus: 7, layers: [BG("rua-haarlem"), P("tecelao", -250, 7, 540), P("padeiro", 260, 7.3, 540),
      ...Array.from({ length: 18 }, (_, i) => chuva("contrato", i, 388.7, 0, 1400, 110, 3))],
    cam: [K(388.45, [0, -80], 0.8, -2), K(389.5, [-120, -100], 1.6, 0, "o"), K(390.95, [150, -110], 2.0, 1, "l")] },

  // «And a line that has to keep growing.» — a fila cresce, um bloco a cada palavra
  { a: 390.8, b: 392.85, focus: 8, layers: [BG("praca-mercado"),
      P("fila-papel", -700, 8, 430, { mv: popIn(391.18) }), P("fila-papel", 0, 8, 430), P("fila-papel", 700, 8, 430, { mv: popIn(392.0) })],
    cam: [K(390.65, [0, -40], 1.6, 2), K(391.4, [-300, -40], 0.8, 0, "o"), K(393.0, [300, -50], 0.2, 0, "l")] },

  // «railways… dot-com… Beanie Babies… NFTs.» — a vitrine das bolhas: cada objeto sobe no pedestal na palavra
  { a: 392.85, b: 398.9, focus: 9.9, layers: [BG("vitrine"), H(<Brilho size={600} />, 600, 600, 0, PED - 120, 9.95, 0.9),
      O("trem", 0, PED - 120, 9.9, 240, { from: 393.75, to: 394.75, mv: popIn(393.75), sharp: true }),
      O("computador", 0, PED - 120, 9.9, 250, { from: 394.95, to: 396.3, mv: popIn(394.95), sharp: true }),
      O("pelucia", 0, PED - 110, 9.9, 230, { from: 396.55, to: 397.7, mv: popIn(396.55), sharp: true }),
      O("nft", 0, PED - 130, 9.9, 260, { from: 397.9, mv: popIn(397.9), sharp: true }),
      { ...T("1840s", 0, PED - 290, 9.9, 80, 393.83, LABEL), to: 394.75 }, { ...T("2000", 0, PED - 290, 9.9, 80, 395.02, LABEL), to: 396.3 },
      { ...T("1999", 0, PED - 290, 9.9, 80, 396.59, LABEL), to: 397.7 }, T("2021", 0, PED - 290, 9.9, 80, 397.96, LABEL)],
    cam: [K(392.7, [0, PED - 220], 3.0, 2), K(393.9, [0, PED - 150], 4.4, 0, "o"), K(394.9, [-40, PED - 150], 4.6, -1, "o"),
      K(396.4, [40, PED - 150], 4.8, 1, "o"), K(397.8, [0, PED - 160], 5.2, 0, "o"), K(399.05, [0, PED - 170], 5.6, 0, "l")] },

  // «Oh, and the Semper Augustus, the flower that wasn't for sale?» — o dono de novo, com o carimbo
  { a: 398.9, b: 401.95, focus: 6.6, layers: [BG("jardim-rico"), P("ricaco-vasos", -80, 6.6, 580),
      H(<Carimbo txt="NOT FOR SALE" from={401.8} size={100} />, 700, 160, 40, -80, 6.2, 0.6)],
    cam: [K(398.75, [-80, -120], 1.0, -2), K(399.9, head("ricaco-vasos", -80, 580), 2.8, 0, "o", 40), K(402.1, head("ricaco-vasos", -80, 580), 3.2, 0, "l", 40)] },

  // «About a hundred years later, a Haarlem catalogue offered one for a tenth of a guilder.» — o catálogo; 1739 e 0.1
  { a: 401.95, b: 406.85, focus: 6, layers: [BG("grafica"), O("catalogo", 0, 40, 6, 420, { sharp: true }),
      T("1739", -330, -250, 6.4, 120, 402.77, LABEL), T("0.1", 300, -230, 6.2, 150, 405.64, { ...LABEL, color: "#ffd84a" })],
    cam: [K(401.8, [0, -40], 1.0, 2), K(403.0, [-200, -150], 2.0, -1, "o"), K(404.3, [0, 0], 2.6, 0, "o"), K(405.7, [220, -150], 3.0, 1, "o"), K(407.0, [230, -150], 3.2, 1, "l")] },

  // «Today, it doesn't exist at all.» — a tulipa some do jardim
  { a: 406.85, b: 409.2, focus: 6.2, layers: [BG("jardim-rico"),
      O("tulipa-listrada", 0, 20, 6.2, 520, { sharp: true, mv: (t) => ({ o: 1 - outC((t - 407.6) / 0.7), s: 1 - 0.15 * outC((t - 407.6) / 0.7) }) })],
    cam: [K(406.7, [0, -80], 2.4, 2), K(409.35, [0, -60], 1.2, 0, "l")] },

  // «So what's today's tulip? Tell me in the comments.» — o Kyle desconfiado; o balão do comentário
  { a: 409.2, b: 412.1, focus: 6.6, layers: [BG("sofa"), P("kyle-desconfia", -280, 6.6, 560), H(<Balao from={410.84} />, 700, 140, 300, -220, 6.2, 0.9)],
    cam: [K(409.05, head("kyle-desconfia", -280, 560), 2.4, -2, undefined, 40), K(410.5, head("kyle-desconfia", -280, 560), 2.9, 0, "l", 40),
      K(411.0, [120, -170], 2.2, 1, "o"), K(412.25, [140, -170], 2.4, 1, "l")] },

  // «…hit like and subscribe.» — botões pulam nas palavras
  { a: 412.1, b: 416.5, focus: 6.6, layers: [BG("sofa"), P("kyle-euforia", -300, 6.8, 560, { mv: popIn(415.39) }), P("kyle-desconfia", -300, 6.6, 560, { to: 415.38 }),
      H(<Botao txt="LIKE" from={415.39} cor="#1f6feb" />, 400, 140, 200, -200, 6.2, 0.9), H(<Botao txt="SUBSCRIBE" from={415.72} cor="#d62828" />, 640, 140, 280, -40, 6.2, 0.9)],
    cam: [K(411.95, [-300, -100], 1.6, 2), K(413.6, [-280, -120], 2.2, 0, "l"), K(415.4, [60, -130], 1.8, -1, "o"), K(416.65, [80, -130], 2.0, -1, "l")] },

  // «Because next time, we follow a genius.» — Exchange Alley, Londres; o gênio entra pulando no «genius»
  { a: 416.5, b: 419.05, focus: 6.6, layers: [BG("exchange-alley"), T("LONDON", 330, -300, 9, 90, 417.25, LABEL),
      P("newton", -120, 6.6, 580, { mv: popIn(418.32) })],
    cam: [K(416.35, [300, -200], 0.6, 2), K(417.6, [100, -120], 1.4, 0, "l"), K(418.4, head("newton", -120, 580), 2.4, 0, "o", 60), K(419.2, head("newton", -120, 580), 2.7, 0, "l", 60)] },

  // «The man who explained gravity got into a bubble almost a hundred years later.» — a maçã cai no «gravity»; 1720
  { a: 419.05, b: 422.85, focus: 6.6, layers: [BG("exchange-alley"), P("newton", -120, 6.6, 580),
      O("maca", -60, -700, 6.4, 70, { from: 419.9, mv: (t) => { const p = Math.min(1, (t - 419.9) / 0.35); return { dy: (p * p) * 520 * 10 / 6.4, rot: p * 200 }; }, to: 420.3, sharp: true }),
      H(<Bolha from={420.9} />, 500, 500, 280, -160, 7.2, 1),
      T("1720", 320, -380, 7.2, 120, 422.3, { ...LABEL, color: "#ffd84a" })],
    cam: [K(418.9, head("newton", -120, 580), 2.8, 1, undefined, 30), K(420.1, [-90, -240], 3.0, -2, "o"), K(420.95, [120, -170], 1.8, 1, "o"), K(423.0, [180, -200], 2.2, 0, "l")] },

  // «He sold early, and walked away with a profit.» — os sacos de dinheiro no «profit»
  { a: 422.85, b: 425.05, focus: 6.6, layers: [BG("exchange-alley"), P("newton", -40, 6.6, 580, { swap: [[424.45, "newton-lucro.png"]] }),
      ...Array.from({ length: 10 }, (_, i) => chuva("contrato", i, 423.1, -40, 900, 90, 2.2))],
    cam: [K(422.7, [-40, -60], 0.8, -2), K(424.0, [-40, -80], 1.4, 0, "l"), K(424.5, head("newton-lucro", -40, 580), 2.6, 0, "o", 50), K(425.2, head("newton-lucro", -40, 580), 2.8, 0, "l", 50)] },

  // «Then he did the one thing you should never do.» — o rosto em choque; a câmera aperta e a luz cai (suspense)
  { a: 425.05, b: 428.1, focus: 6.4, tone: (t) => `brightness(${(1 - 0.55 * clamp((t - 426.7) / 0.9)).toFixed(3)}) saturate(${(1 - 0.3 * clamp((t - 426.7) / 0.9)).toFixed(3)})`,
      layers: [BG("exchange-alley"), P("newton-choque", 0, 6.4, 580, { life: 0.3 })],
    cam: [K(424.9, [0, -80], 1.0, 2), K(426.0, head("newton-choque", 0, 580), 2.8, 0, "l", 40), K(427.1, head("newton-choque", 0, 580), 3.5, 0, "io", 30), K(428.25, head("newton-choque", 0, 580), 3.7, 0, "l", 30)] },

  // «And the next time everyone around you is buying something…» — volta o bar de hoje; depois a caixa fechada na vitrine
  { a: 428.1, b: 430.3, focus: 7.5, layers: [BG("bar-hoje"), P("multidao-celular", 0, 7.5, 600)],
    cam: [K(427.95, [380, -60], 1.6, 2), K(430.45, [-200, -80], 2.2, -1, "l")] },
  { a: 430.3, b: 434.45, focus: 9.9, layers: [BG("vitrine"), H(<Brilho size={600} />, 600, 600, 0, PED - 90, 9.95, 0.8), O("caixa-fechada", 0, PED - 75, 9.9, 160, { sharp: true })],
    cam: [K(430.15, [0, 60], 0.6, -2), K(431.2, [0, 120], 2.4, 0, "o"), K(432.9, [0, 170], 4.6, 0, "l"), K(434.6, [0, 190], 6.4, 0, "o")] },

  // «Remember the flower.» — a caixa abre, a tulipa sobe
  { a: 434.45, b: 435.85, fade: 0.12, focus: 9.9, layers: [BG("vitrine"), H(<Brilho size={700} />, 700, 700, 0, PED - 200, 9.95, 1),
      O("tulipa-listrada", 0, PED - 230, 9.92, 360, { mv: (t) => ({ dy: 260 * (1 - outC((t - 434.5) / 0.45)) }), sharp: true }),
      O("caixa-aberta", 0, PED - 95, 9.9, 200, { sharp: true })],
    cam: [K(434.3, [0, PED - 160], 5.2, 0), K(435.0, [0, PED - 200], 5.8, 0, "o"), K(436.0, [0, PED - 210], 6.0, 0, "l")] },

  // a emenda: o sofá do Kyle congelado no tempo 0; a câmera chega à chave do quadro 0 no último quadro
  { a: 435.85, b: FIM, fade: 0.3, focus: 5, clock: () => 0, layers: sofaKyleFim,
    cam: [K(435.7, [-40, -30], 0.8, 1), [FIM - 1 / FPS, K0[1], K0[2], K0[3], K0[4], "o"]] },
];

// bolha de sabão que incha atrás do gênio no «bubble»
function Bolha({ from }: { from: number }) {
  const NOW = useNow();
  if (NOW < from) return null;
  const k = 0.2 + 0.8 * outC((NOW - from) / 0.5) + 0.03 * Math.sin(NOW * 7);
  return <div style={{ width: 500, height: 500, borderRadius: "50%", transform: `scale(${k})`, border: "6px solid rgba(255,255,255,.75)",
    background: "radial-gradient(circle at 32% 28%, rgba(255,255,255,.85) 0, rgba(255,255,255,.15) 18%, rgba(170,220,255,.18) 55%, rgba(255,180,230,.28) 100%)",
    boxShadow: "inset -20px -30px 60px rgba(120,180,255,.35)" }} />;
}
