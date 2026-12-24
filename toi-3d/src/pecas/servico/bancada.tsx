import React from "react";
import type { Peca } from "../Bancada";
import { Torno } from "../formas";
import { LenteLonge } from "../cantina/escola-fora";
import { Mercado } from "./mercado";
import { Balanca, Escadinha, Estetoscopio, Maca, MaletaMedico, SalaMedico } from "./medico";
import { CamaVitrine, CasaBebe, Madrugada } from "./bebe";
import { Cano } from "../formas";
import { Bau, CobertorOmbros, SacoPipoca, Vassoura } from "./miudezas";
import { BebeManta, BebeSentado, type CaraBebe } from "./bebe-gente";
import { PEGA_COBERTOR } from "./miudezas";
import { HEROI } from "../../elenco/gente";
import { F } from "../../v4/atuar";
import { Vivo } from "../../v4/palco";
import { P0 } from "../../v4/util-l2";
/** o bebê em oito caras: encara, desconfia de lado, bochecha de balão, chora · boceja, sono, dorme, ri */
const CARAS: CaraBebe[] = [{ olho: 1.05 }, { olho: 0.62, gx: 0.8 }, { olho: 1.15, enche: 1, bochecha: 1 }, { choro: 1, bochecha: 1 }, { bocejo: 1 }, { olho: 0.42, pende: 0.4 }, { olho: 0, pende: 1 }, { ri: 1 }];
/** uma linha por peça (cada ajudante só acrescenta as suas) */
export const PECAS: Peca[] = [
  { nome: "casabebe", cx: [3.13, 3, 3], c: [0, 2.12, 0], alto: -0.08, ry: 0.4, luz: "abajur", nova: ({ t }) => <><Madrugada k={0.5} perto={0.2} /><CasaBebe t={t} /></> },
  { nome: "casabebeperto", cx: [0.369, 0.3, 0.3], c: [0.02, 1.98, 1.4], alto: -0.52, ry: 0.2, luz: "abajur", nova: ({ t }) => <><Madrugada k={0.45} fov={52} /><group position={[0, 0, 1.3]}><CasaBebe t={t} /></group></> },
  { nome: "casabebeapagada", cx: [0.52, 0.4, 0.4], c: [0, 1.98, 1.1], alto: -0.3, ry: -0.35, luz: "abajur", nova: ({ t }) => <><Madrugada k={0.45} fov={50} /><group position={[0, 0, 1]}><CasaBebe t={t} luz={0} /></group></> },
  { nome: "casabebetampo", cx: [0.438, 0.3, 0.3], c: [0.02, 1.98, 1.25], alto: 0.05, ry: 0.3, luz: "abajur", nova: ({ t }) => <><Madrugada k={0.45} fov={40} /><group position={[0, 0, 1.15]}><CasaBebe t={t} /></group></> },
  { nome: "camavitrine", cx: [1.119, 0.9, 0.9], c: [-0.3, 0.67, -0.2], alto: 0.145, ry: 0.525, luz: "abajur", nova: ({ t }) => <><Madrugada k={0.45} fov={40} /><group position={[0, 0, 0.1]}><CamaVitrine t={t} /></group></> },
  { nome: "cobertorheroi", cx: [1.05, 1.3, 0.6], c: [0, 0.62, 0], alto: 0.06, ry: 0.0, nova: ({ t }) => <>{[0.3, Math.PI].map((ry, i) => <group key={i} position={[(i - 0.5) * 0.95, 0, 0]} rotation={[0, ry, 0]}><Vivo d={HEROI} at={() => ({ p: P0(F.tedio, { h0: "punho", h1: "punho" }), w: { pos: [0, 0, 0], ry: 0, w0: [[-0.05, PEGA_COBERTOR[1][1], PEGA_COBERTOR[1][2] + 0.03], 1], w1: [[0.05, PEGA_COBERTOR[0][1], PEGA_COBERTOR[0][2] + 0.03], 1] } })} t={t} t0={0} cam={i ? [0, 0.7, -4] : [0, 0.7, 4]} q={900} seed={i + 1} semMola /><CobertorOmbros t={t} /></group>)}</> },
  { nome: "bebe", cx: [0.72, 0.86, 0.6], c: [0, 0.38, 0.05], alto: 0.02, ry: 0.0, nova: ({ t }) => <><Torno pts={[[0, 0], [0.45, 0], [0.45, 0.04], [0, 0.04]]} rd={0.015} m="gesso" c="#f0d9c0" p={[0, -0.04, 0]} /><BebeSentado t={t} cara={{ olho: 1.05 }} cam={[0, 0.5, 2]} q={1600} /></> },
  { nome: "bebecaras", cx: [1.42, 1.0, 0.6], c: [0, 0.86, 0], alto: 0.0, ry: 0.0, parede: true, nova: ({ t }) => <>{CARAS.map((a, i) => <BebeSentado key={i} p={[(i % 4 - 1.5) * 0.7, i < 4 ? 0.95 : 0, 0]} cara={a} t={t} cam={[0, 0.86, 5]} q={900} seed={i + 1} pose={i === 5 || i === 2 ? { h0: "punho", h1: "punho" } : undefined} />)}</> },
  { nome: "bebelado", cx: [1.05, 0.86, 0.6], c: [0, 0.38, 0], alto: 0.02, ry: 0.0, parede: true, nova: ({ t }) => <>{[0.7, 1.5, 2.9].map((ry, i) => <BebeSentado key={i} p={[(i - 1) * 0.66, 0, 0]} ry={ry} cara={i ? {} : { ri: 1 }} t={t} cam={[0, 0.5, 5]} q={1000} seed={i + 1} />)}</> },
  { nome: "bebemanta", cx: [0.88, 0.84, 0.5], c: [0, 0.42, 0], alto: 0.03, ry: 0.0, parede: true, nova: ({ t }) => <>{([[-0.52, 0, { olho: 1 }], [0, 0, { bocejo: 1 }], [0.52, -0.75, { olho: 0, pende: 1 }]] as const).map(([x, ry, a], i) => <BebeManta key={i} p={[x, 0.55, 0]} r={[0, ry, 0]} cara={a} t={t} cam={[0, 0.5, 3]} q={1100} seed={i + 1} />)}</> },
  { nome: "mercado", cx: [4.8, 3.2, 4.8], c: [0, 1.6, 0], alto: 0.14, ry: 0.18, nova: ({ t }) => <><LenteLonge /><group position={[0, 0.06, 0]}><Mercado t={t} /></group></> },
  { nome: "mercadocorredor", cx: [2.2, 1.4, 1.4], c: [2.6, 1.2, 0], alto: 0.03, ry: -Math.PI / 2, nova: ({ t }) => <><LenteLonge /><group position={[0, 0.06, 0]}><Mercado t={t} semFrente={false} /></group></> },
  { nome: "mercadocaixa", cx: [1.9, 1.5, 1.2], c: [1.8, 1.05, -1.2], alto: 0.17, ry: -0.22, nova: ({ t }) => <><LenteLonge /><group position={[0, 0.06, 0]}><Mercado t={t} /></group></> },
  { nome: "mercadofrutas", cx: [1.05, 0.9, 0.9], c: [-2.55, 0.68, 1.4], alto: 0.27, ry: Math.PI - 0.5, nova: ({ t }) => <><LenteLonge /><group position={[0, 0.06, 0]}><Mercado t={t} semFrente={false} /></group></> },
  { nome: "mercadogondola", cx: [2.4, 1, 1], c: [-1.7, 0.85, -1.2], alto: 0.1, ry: 0.25, nova: ({ t }) => <><LenteLonge /><group position={[0, 0.06, 0]}><Mercado t={t} empurra={[1, 0]} /></group></> },
  { nome: "medico", cx: [2.9, 1.0, 0.6], c: [0, 1.36, 0], alto: 0.12, ry: 0.06, nova: ({ t }) => <><LenteLonge /><group position={[0, 0.06, 0]}><SalaMedico t={t} /></group></> },
  { nome: "medicomaca", cx: [1.9, 1.3, 0.8], c: [0.25, 0.78, 0], alto: 0.26, ry: 0.22, nova: () => <><LenteLonge /><Maca p={[-0.3, 0, 0]} /><Escadinha p={[-0.1, 0, 0.62]} r={[0, 0.07, 0]} /><Balanca p={[1.12, 0, 0.1]} r={[0, -0.12, 0]} /></> },
  { nome: "medicomesa", cx: [1.9, 1.2, 0.8], c: [1.3, 0.98, -0.3], alto: 0.24, ry: -0.3, nova: ({ t }) => <><LenteLonge /><group position={[0, 0.06, 0]}><SalaMedico t={t} /></group></> },
  { nome: "maletamedico", cx: [0.86, 0.33, 0.3], c: [0, 0.15, 0], alto: 0.42, ry: 0.16, nova: () => <><MaletaMedico p={[-0.27, 0, 0]} r={[0, 0.18, 0]} /><MaletaMedico abre={1} p={[0.27, 0, 0]} r={[0, -0.1, 0]} /></> },
  { nome: "estetoscopio", cx: [0.5, 0.55, 0.4], c: [0, 0.36, 0.05], alto: 0.2, ry: 0.35, nova: () => <><Torno pts={[[0, 0], [0.2, 0], [0.2, 0.03], [0.15, 0.05], [0.15, 0.72], [0.11, 0.82], [0, 0.84]]} rd={0.03} seg={40} m="madeira" c="#e0a050" /><group position={[0, 0.62, 0]}><Estetoscopio /></group></> },
  { nome: "bau", cx: [1.06, 0.6, 0.5], c: [0, 0.36, 0], alto: 0.4, ry: 0.1, nova: () => <><LenteLonge /><Bau p={[-0.5, 0, 0.05]} r={[0, 0.3, 0]} /><Bau abre={1} p={[0.5, 0, 0]} r={[0, -0.16, 0]} /></> },
  { nome: "vassoura", cx: [0.93, 0.8, 0.5], c: [0.04, 0.6, 0], alto: 0.2, ry: 0.1, nova: () => <><LenteLonge /><Vassoura a={[-0.34, 0, 0]} b={[-0.12, 1.22, -0.16]} giro={0.15} /><Vassoura a={[0.02, 0.1, 0.36]} b={[0.95, 0.5, -0.36]} giro={0.9} /></> },
  { nome: "sacopipoca", cx: [0.31, 0.24, 0.16], c: [0, 0.12, 0], alto: 0.45, ry: 0.05, nova: () => <><SacoPipoca p={[-0.13, 0, 0]} r={[0, 0.35, 0]} /><SacoPipoca cheio={0.5} cai={0.72} chao={-0.02} p={[0.13, 0.03, -0.05]} r={[0.62, -0.2, 0]} /></> },
  { nome: "cobertor", cx: [0.92, 0.9, 0.6], c: [0.03, 0.44, 0], alto: 0.26, ry: 0, nova: ({ t }) => <><LenteLonge /><group position={[-0.56, 0, 0]} rotation={[0, Math.PI + 0.2, 0]}><Torno pts={[[0, 0], [0.2, 0], [0.2, 0.86], [0, 0.86]]} rd={0.03} m="gesso" c="#f0d9c0" /><CobertorOmbros t={t} /></group><CobertorOmbros forma="dobrado" p={[0.04, 0, 0.3]} r={[0, 0.3, 0]} /><group position={[0.66, 0.42, 0]} rotation={[0, -0.35, 0]}>{[-0.105, 0.105].map((x) => <Cano key={x} pts={[[x, -0.08, -0.26], [x, -0.08, 0.2], [x, -0.36, 0.2]]} d={0.15} reto m="gesso" c="#f0d9c0" />)}<Cano pts={[[0, -0.08, -0.41], [0, 0.3, -0.43]]} d={0.27} m="gesso" c="#f0d9c0" /><CobertorOmbros forma="colo" sobe={0.35} t={t} /></group></> },
];
