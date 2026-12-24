import React from "react";
import type { Peca } from "../Bancada";
import { AltoFalante, Broche } from "./altofalante";
import { Plataforma } from "./plataforma";
import { BancoEstacao } from "./banco";
import { RelogioColuna } from "./relogio";
import { Locomotiva, Vagao, VarandaVagao } from "./trem";
import { FumacaTrem, PoeiraNova, VaporChao } from "./vapor";
import { Poeira } from "../../v4/efeitos";
import { Um } from "../../cidade/lugares/casa-coisas";
import { locomotiva, vagao } from "../../cidade/lugares/serra-coisas";
import * as H from "./velho";
export const PECAS: Peca[] = [
  { nome: "est-vapor", cx: [5.4, 2.6, 1.5], c: [0, 1.5, 0], ry: 0, alto: 0.1, luz: "rua", nova: () => <><FumacaTrem p={[-2.2, 0.6, 0]} t={7.3} /><VaporChao u={1.0} p={[1.8, 0, 0.4]} r={2} n={26} /></>, hoje: () => <><Poeira p={[-2.2, 0.6, 0]} t={0.25} s={1.2} /><Poeira p={[1.8, 0, 0.4]} t={0.25} s={1.2} /></> },
  { nome: "est-poeira", cx: [1.1, 0.4, 0.4], c: [0, 0.16, 0], ry: 0, alto: 0.12, luz: "rua", nova: () => <><PoeiraNova p={[-0.4, 0, 0]} t={0.12} s={0.2} /><PoeiraNova p={[0.4, 0, 0]} t={0.32} s={0.2} /></>, hoje: () => <><Poeira p={[-0.4, 0, 0]} t={0.12} s={0.2} /><Poeira p={[0.4, 0, 0]} t={0.32} s={0.2} /></> },
  { nome: "est-relogio", cx: [1.05, 3.85, 0.5], ry: 0.35, alto: 0.05, luz: "rua", nova: () => <RelogioColuna min={11.4} />, hoje: () => <H.Relogio7 min={11.4} /> },
  { nome: "est-banco", cx: [1.6, 0.95, 0.6], ry: 0.55, luz: "rua", nova: () => <BancoEstacao />, hoje: () => <H.BancoVelho /> },
  { nome: "est-piso", cx: [4.6, 1.2, 4.6], c: [1.6, 0.4, 0], ry: 0.5, alto: 0.42, luz: "rua", nova: ({ t }) => <group position={[8, 0, 13]}><Plataforma t={t} /></group>, hoje: () => <group position={[8, 0, 13]}><H.PlataformaVelha /></group> },
  { nome: "est-cobertura", cx: [7, 5.4, 7], c: [1.4, 3.1, 0], ry: 0.75, alto: -0.12, luz: "rua", nova: ({ t }) => <group position={[8, 0, 10]}><Plataforma t={t} /></group>, hoje: () => <group position={[8, 0, 10]}><H.PlataformaVelha /></group> },
  { nome: "est-altofalante", cx: [0.7, 0.7, 0.9], c: [0, 1.6, 0.2], ry: 0.6, alto: -0.1, luz: "rua", nova: ({ t }) => <AltoFalante p={[0, 1.6, 0]} t={t} fala={0} /> },
  { nome: "est-broche", cx: [0.16, 0.16, 0.05], c: [0, 0.1, 0], ry: 0.25, parede: true, nova: () => <Broche p={[0, 0, 0.01]} s={0.12} /> },
  { nome: "est-vagao", cx: [8, 3.9, 2.6], c: [-0.4, 1.9, 0], ry: 0.45, alto: 0.06, luz: "rua", nova: ({ t }) => <><Vagao cor={2} t={t} /><VarandaVagao degrau={1} lado={1} /></>, hoje: () => <Um nome="vagao-9" f={vagao(9)} p={[0, 0, 0]} ry={0} rx={0} rz={0} /> },
  { nome: "est-varanda", cx: [1.8, 2.6, 2.6], c: [-3.5, 1.5, 0.2], ry: -0.7, alto: 0.12, luz: "rua", nova: ({ t }) => <><Vagao cor={2} t={t} /><VarandaVagao degrau={1} lado={1} /></>, hoje: () => <Um nome="vagao-9" f={vagao(9)} p={[0, 0, 0]} ry={0} rx={0} rz={0} /> },
  { nome: "est-loco", cx: [7.4, 4, 2.6], c: [0.3, 1.9, 0], ry: 0.75, alto: 0.05, luz: "rua", nova: ({ t }) => <Locomotiva t={t} />, hoje: () => <Um nome="loco" f={locomotiva} p={[0, 0, 0]} ry={0} rx={0} rz={0} /> },
];
