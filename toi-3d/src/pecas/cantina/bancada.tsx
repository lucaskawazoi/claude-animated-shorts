import React from "react";
import type { Peca } from "../Bancada";
import { Balcao, Bandeja, EspadaPedra, Frente, MesaC, MesaGilC, Pedra, Planta, Prateleiras, RelogioC, Varal } from "../../tp2b/lugar-cantina";
import { Armario, CorredorBanho, Mural, PortaB } from "../../tp2b/lugar-banheiro";
import { TetoCantina } from "./teto";
import { EscolaFora, LenteLonge } from "./escola-fora";
/** uma linha por peça. `hoje` e `nova` chamam a MESMA casca: ela escolhe pela arte do plano. Centradas na origem */
const nos = (f: (t: number) => React.ReactNode) => ({ nova: ({ t }: { t: number }) => <>{f(t)}</>, hoje: ({ t }: { t: number }) => <>{f(t)}</> });
export const PECAS: Peca[] = [
  { nome: "mesacomprida", cx: [2.55, 0.7, 1.5], ...nos(() => <MesaC p={[0, 0]} />) },
  { nome: "balcaonora", cx: [4.3, 2.8, 1.2], alto: 0.2, ry: 0.35, ...nos((t) => <group position={[3.25, 0, 3.1]}><Balcao t={t} cam={[0, 1, 5]} /></group>) },
  { nome: "prateleiranora", cx: [4.0, 1.0, 0.4], c: [0, 1.75, 0], parede: true, alto: 0.06, ry: 0.3, ...nos((t) => <group position={[3.1, 0, 4.44]}><Prateleiras t={t} cam={[0, 1, 5]} /></group>) },
  { nome: "relogiotalher", cx: [0.92, 0.92, 0.12], c: [0, 0, 0], parede: true, alto: 0.05, ry: 0.25, ...nos(() => <RelogioC p={[0, 0, 0]} />) },
  { nome: "portavaivem", cx: [4.4, 2.3, 0.3], alto: 0.08, ry: 0.3, ...nos(() => <group position={[0, 0, 4.95]} rotation={[0, Math.PI, 0]}><Frente /></group>) },
  { nome: "tetocantina", cx: [5, 0.6, 5], c: [0, 4.3, 0], alto: -0.6, parede: true, nova: ({ t }) => <TetoCantina t={t} liga={1} /> },
  { nome: "bandeirinhas", cx: [3.4, 0.7, 0.2], c: [0, 1.6, 0], alto: 0.02, ry: 0.2, ...nos((t) => <Varal a={[-1.7, 1.95, 0]} b={[1.7, 1.95, 0]} n={8} t={t} />) },
  { nome: "bandejaalmoco", cx: [0.74, 0.12, 0.3], c: [0, 0.03, 0], alto: 0.7, ry: 0.15, ...nos((t) => <>{[0, 1, 2].map((i) => <Bandeja key={i} p={[-0.44 + 0.44 * i, 0, 0]} i={i} t={t} />)}</>) },
  { nome: "mesinhagil", cx: [0.95, 0.85, 1.2], c: [0, 0.4, -0.15], ry: 0.9, ...nos(() => <group position={[-1.42, 0, -0.18]}><MesaGilC /></group>) },
  { nome: "plantacantina", cx: [0.9, 2.0, 0.9], alto: 0.12, ...nos((t) => <Planta p={[0, 0, 0]} t={t} />) },
  { nome: "espadapedra", cx: [0.5, 0.75, 0.5], alto: 0.2, ...nos(() => <EspadaPedra p={[0, 0, 0]} />) },
  { nome: "pedradopote", cx: [0.9, 1.0, 0.9], alto: 0.25, ry: 0.25, ...nos((t) => <Pedra t={t} />) },
  { nome: "armarios", cx: [1.7, 1.85, 0.3], c: [0, 0.95, 0.12], alto: 0.06, ry: 0.35, ...nos((t) => <>{[0, 1, 2, 3].map((k) => <Armario key={k} x={-0.63 + 0.42 * k} i={k} t={t} cam={[0, 1, 4]} />)}</>) },
  { nome: "armarioaberto", cx: [1.3, 1.85, 0.6], c: [0, 0.95, 0.12], alto: 0.06, ry: 0.2, ...nos((t) => <>{[4, 5, 6].map((k) => <Armario key={k} x={-0.42 + 0.42 * (k - 4)} i={k} aberto={k === 5} t={t} cam={[0, 1, 4]} />)}</>) },
  { nome: "portaescola", cx: [2.7, 2.1, 0.5], alto: 0.06, ry: -0.35, ...nos(() => <><group position={[0.7, 0, 0]}><PortaB /></group><group position={[-0.7, 0, 0]}><PortaB estufa={0.7} /></group></>) },
  { nome: "muralescola", cx: [2.0, 1.15, 0.06], c: [0, 0, 0], parede: true, alto: 0.04, ry: 0.25, ...nos(() => <Mural p={[0, 0, 0]} />) },
  { nome: "corredorescola", cx: [4.6, 2.6, 3.4], c: [0.5, 1.25, 1.5], parede: true, alto: 0.1, ry: 0.3, ...nos((t) => <CorredorBanho t={t} cam={[1, 1, 5]} vivo={{ semTarta: true }} />) },
  { nome: "escolafora", cx: [9, 7, 9], c: [0, 3.5, 3], alto: 0.12, ry: 0.3, luz: "rua", nova: ({ t }) => <><LenteLonge /><group position={[0, 0.15, 0]}><EscolaFora t={t} abre={0.75} /></group></> },
  { nome: "escolaporta", cx: [4, 3.4, 1.8], c: [0, 1.95, 0.6], alto: 0.06, ry: 0.12, luz: "rua", nova: ({ t }) => <><LenteLonge /><group position={[0, 0.15, 0]}><EscolaFora t={t} abre={0.75} /></group></> },
  { nome: "escolaportao", cx: [3.8, 2.6, 1.2], c: [0.1, 1.35, 6.4], alto: 0.24, ry: 0.1, luz: "rua", nova: ({ t }) => <><LenteLonge /><group position={[0, 0.15, 0]}><EscolaFora t={t} abre={0.75} /></group></> },
  { nome: "escolalado", cx: [3.6, 2, 2], c: [5.6, 1.2, 1.4], alto: 0.16, ry: -0.2, luz: "rua", nova: ({ t }) => <><LenteLonge /><group position={[0, 0.15, 0]}><EscolaFora t={t} abre={0.75} /></group></> },
];
