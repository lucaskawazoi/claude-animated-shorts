import React from "react";
import type { Peca } from "../Bancada";
import * as V from "./velho";
import { Janela } from "../../v4/quarto";
import { CE, CLI, JN, PT, S6 } from "./medidas";
import { CamaDele } from "./cama-dele";
import { BercoQ, CamaDaLia, MobileQ } from "./cama-dela";
import { JanelaNaBancada, ParedeDeProva } from "./janela";
import { ChineloAvo, Mesinha, VasoAvo } from "./mesinha";
import { PortaNaBancada } from "./porta";
import { GuardaQ } from "./guarda";
import { BrinquedosQ, TapeteQ } from "./chao";
import { LustreQ, PrateleiraQ, RabiscoQ } from "./prateleira";
import { AlmofadaPeloQ, Conta, DedaoQ, GotaQ, LinguaQ, PeGrandeQ, PeloMorroQ, PeloPlanoQ } from "./monstro-perto";
import { BrilhinhosQ, EmbrulhoQ, FeijaoQ, FitaMetricaQ, LuazinhaQ, PeDeProva, PoeirinhaQ, RostoDeProva, UrsinhoQ, VassouraQ } from "./miudezas";

const neg = (p: [number, number, number]) => [-p[0], -p[1], -p[2]] as [number, number, number];
const cort = (C: typeof V.Cortina6, t: number) => <>{[-1, 1].map((k) => <group key={k} position={[k * (JN.w / 2 + 0.26), 2.5 - JN.y, 0.15]}><C k={k as 1 | -1} t={t} vento={0.15} abre={0.42} /></group>)}</>;
const PORTA_R: [number, number][] = V.RISCOS_1ANO as any;
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> }. Cada uma mexe só na sua linha */
export const PECAS: Peca[] = [
  { nome: "cama-dele", cx: [2.25, 1.26, 1.1], ry: 0.55, luz: "noite", nova: () => <group position={neg(CE.p)}><CamaDele /></group>, hoje: () => <group position={neg(CE.p)}><V.CamaEle /></group> },
  { nome: "cama-lia", cx: [1.9, 1.07, 0.95], ry: -0.55, luz: "noite", nova: () => <group position={neg(CLI.p)}><CamaDaLia /></group>, hoje: () => <group position={neg(CLI.p)}><V.CamaLia /></group> },
  { nome: "berco-irma", cx: [1.32, 1.16, 0.75], ry: 0.5, luz: "noite", nova: () => <group position={neg(CLI.p)}><BercoQ /></group>, hoje: () => <group position={neg(CLI.p)}><V.Berco /></group> },
  { nome: "mobile", cx: [0.6, 0.7, 0.6], c: [0, 0.42, 0], ry: 0.3, alto: 0.05, luz: "noite", nova: ({ t }) => <group position={[0, 0.77, 0]}><MobileQ gira={t} /></group> },
  { nome: "janela-quarto", cx: [2.7, 1.9, 0.4], c: [0, 0, -0.2], parede: true, ry: 0.35, luz: "noite", nova: ({ t }) => <JanelaNaBancada t={t} aberta={0.3} />, hoje: ({ t }) => <><ParedeDeProva w={JN.w} h={JN.h} /><Janela p={[0, 0, 0]} w={JN.w} h={JN.h} hora="noite" t={t} aberta={0.3} cortina={0} />{cort(V.Cortina6, t)}</> },
  { nome: "mesinha-vaso", cx: [0.5, 1.2, 0.5], ry: 0.4, luz: "noite", nova: () => <><Mesinha p={[0, 0, 0]} /><VasoAvo p={[0, 0.625, 0]} /></>, hoje: () => <><V.MesaVaso p={[0, 0, 0]} /><V.Vaso6 p={[0, 0.625, 0]} /></> },
  { nome: "chinelo-avo", cx: [0.14, 0.05, 0.28], c: [0, 0.02, 0], alto: 0.7, nova: () => <><ChineloAvo r={[-Math.PI / 2, 0, 0]} p={[0, 0.012, 0]} /><ChineloAvo r={[Math.PI / 2, 0, 0.35]} p={[0.17, 0.05, -0.02]} /></> },
  { nome: "porta-quarto", cx: [1.25, 2.25, 0.2], ry: 0.4, luz: "noite", nova: () => <group rotation={[0, -Math.PI / 2, 0]} position={[PT.z, 0, 0]}><group position={[S6.w / 2, 0, 0]}><PortaNaBancada riscos={PORTA_R as any} /></group></group>, hoje: () => <group rotation={[0, -Math.PI / 2, 0]} position={[PT.z, 0, 0]}><group position={[S6.w / 2, 0, 0]}><V.Porta6 riscos={PORTA_R as any} /></group></group> },
  { nome: "guarda-roupa", cx: [1.35, 2.45, 0.7], ry: 0.45, luz: "noite", nova: () => <group rotation={[0, Math.PI / 2, 0]}><group position={[-2.39, 0, -0.62]}><GuardaQ abre={0.35} /></group></group>, hoje: () => <group rotation={[0, Math.PI / 2, 0]}><group position={[-2.39, 0, -0.62]}><V.Guarda abre={0.35} /></group></group> },
  { nome: "tapete-trapo", cx: [2, 0.05, 2], alto: 0.6, luz: "noite", nova: () => <group position={[-0.1, 0, -0.62]}><TapeteQ /></group>, hoje: () => <group position={[-0.1, 0, -0.62]}><V.Tapete6 /></group> },
  { nome: "brinquedos-chao", cx: [3.2, 0.3, 1.6], c: [0.5, 0.12, 0.4], alto: 0.4, luz: "noite", nova: () => <BrinquedosQ />, hoje: () => <V.Miudezas /> },
  { nome: "prateleira-quarto", cx: [1.4, 0.5, 0.26], c: [0, 0.18, 0], parede: true, ry: 0.35, luz: "noite", nova: () => <PrateleiraQ />, hoje: () => <group position={[1.55, -1.86, -S6.z - 0.13]}><V.Miudezas semChao /></group> },
  { nome: "lustre-quarto", cx: [0.62, 0.5, 0.62], c: [0, -0.22, 0], ry: 0.3, alto: -0.1, luz: "noite", nova: () => <LustreQ p={[0, 0, 0]} acesa />, hoje: () => <V.Lustre p={[0, 0, 0]} acesa /> },
  { nome: "rabiscos-lia", cx: [1.1, 0.35, 0.02], c: [0, 0, 0], parede: true, ry: 0.2, nova: () => <>{[0, 1, 2].map((k) => <RabiscoQ key={k} k={k} p={[(k - 1) * 0.38, 0, 0]} rz={0.05 * (k - 1)} fundo={0.008} />)}</>, hoje: () => <>{[0, 1, 2].map((k) => <V.Rabisco key={k} k={k} p={[(k - 1) * 0.38, 0, 0]} rz={0.05 * (k - 1)} />)}</> },
  { nome: "porta-riscos", cx: [0.12, 0.36, 0.02], c: [0.5, 0.78, 0.08], ry: 0.3, alto: 0.1, luz: "noite", nova: () => <group rotation={[0, -Math.PI / 2, 0]} position={[PT.z, 0, 0]}><group position={[S6.w / 2, 0, 0]}><PortaNaBancada riscos={PORTA_R as any} /></group></group> },
  { nome: "porta-maca", cx: [0.2, 0.3, 0.1], c: [0.34, 0.98, 0.06], ry: -0.45, alto: 0.15, luz: "noite", nova: () => <group rotation={[0, -Math.PI / 2, 0]} position={[PT.z, 0, 0]}><group position={[S6.w / 2, 0, 0]}><PortaNaBancada riscos={PORTA_R as any} /></group></group> },
  { nome: "porta-pe", cx: [0.9, 0.4, 0.3], c: [0, 0.12, 0.1], ry: 0.35, alto: 0.5, luz: "noite", nova: () => <group rotation={[0, -Math.PI / 2, 0]} position={[PT.z, 0, 0]}><group position={[S6.w / 2, 0, 0]}><PortaNaBancada riscos={PORTA_R as any} /></group></group> },
  { nome: "porta-aberta", cx: [1.25, 2.25, 0.9], c: [0, 1.1, 0.3], ry: 0.7, alto: 0.2, luz: "noite", nova: () => <group rotation={[0, -Math.PI / 2, 0]} position={[PT.z, 0, 0]}><group position={[S6.w / 2, 0, 0]}><PortaNaBancada riscos={PORTA_R as any} abre={0.55} maca={0.6} /></group></group> },
  { nome: "guarda-dentro", cx: [1.3, 1.6, 0.6], c: [0, 1.2, 0.1], ry: 0.05, alto: 0.05, luz: "noite", nova: () => <group rotation={[0, Math.PI / 2, 0]}><group position={[-2.39, 0, -0.62]}><GuardaQ abre={0.95} /></group></group> },
  { nome: "guarda-cima", cx: [0.6, 0.4, 0.5], c: [0.1, 2.25, 0.1], ry: 0.4, alto: 0.5, luz: "noite", nova: () => <group rotation={[0, Math.PI / 2, 0]}><group position={[-2.39, 0, -0.62]}><GuardaQ /></group></group> },
  { nome: "guarda-baixo", cx: [0.9, 0.6, 0.3], c: [0.15, 0.4, 0.32], ry: 0.25, alto: 0.15, luz: "noite", nova: () => <group rotation={[0, Math.PI / 2, 0]}><group position={[-2.39, 0, -0.62]}><GuardaQ /></group></group> },
  { nome: "guarda-lado", cx: [0.1, 1.2, 0.6], c: [0.63, 0.6, 0], ry: 1.2, alto: 0.1, luz: "noite", nova: () => <group rotation={[0, Math.PI / 2, 0]}><group position={[-2.39, 0, -0.62]}><GuardaQ /></group></group> },
  { nome: "guarda-giz", cx: [0.1, 0.62, 0.45], c: [0.63, 0.6, 0], ry: 1.35, alto: 0.1, luz: "noite", nova: () => <group rotation={[0, Math.PI / 2, 0]}><group position={[-2.39, 0, -0.62]}><GuardaQ /></group></group> },
  { nome: "guarda-chave", cx: [0.4, 0.4, 0.1], c: [0, 0.95, 0.33], ry: -0.2, alto: 0.05, luz: "noite", nova: () => <group rotation={[0, Math.PI / 2, 0]}><group position={[-2.39, 0, -0.62]}><GuardaQ /></group></group> },
  { nome: "mq-ursinho", cx: [0.3, 0.37, 0.28], ry: 0.12, alto: 0.12, nova: () => <UrsinhoQ p={[0, 0, 0]} /> },
  { nome: "mq-ursinho-costas", cx: [0.3, 0.37, 0.28], ry: 2.5, alto: 0.2, nova: () => <UrsinhoQ p={[0, 0, 0]} /> },
  { nome: "mq-lua", cx: [0.17, 0.2, 0.06], c: [0, -0.01, 0], parede: true, ry: -0.35, alto: 0.05, luz: "noite", nova: () => <><LuazinhaQ p={[0, 0, 0]} luz={0.9} /><pointLight position={[0, 0.05, 0.22]} color="#ffc873" intensity={0.12} distance={1} decay={1.5} /></> },
  { nome: "mq-lua-mesa", cx: [0.3, 0.24, 0.16], c: [0.05, 0.11, 0], ry: -0.3, alto: 0.15, luz: "noite", nova: () => <LuazinhaQ p={[0, 0.129, 0]} luz={0} mesa /> },
  { nome: "mq-embrulho", cx: [0.5, 0.44, 0.24], c: [-0.09, 0.2, 0], ry: 0.05, alto: 0.12, nova: () => <><EmbrulhoQ p={[-0.15, 0.245, 0]} r={[-0.1, 0.15, 0.04]}><RostoDeProva /></EmbrulhoQ><EmbrulhoQ p={[0.15, 0.245, 0]} r={[-0.1, -0.1, -0.04]} c="#fff0d2" pao /></> },
  { nome: "mq-fita", cx: [0.3, 1.1, 0.2], c: [0.1, 0.55, 0.03], ry: 0.25, alto: 0.1, nova: ({ t }) => <FitaMetricaQ a={[0, 1.1, 0]} b={[0.2, 0.03, 0.06]} vento={0.12} t={t + 0.6} /> },
  { nome: "mq-feijao", cx: [0.02, 0.013, 0.014], c: [0, 0.004, -0.004], ry: 0.1, alto: 0.25, nova: () => <><FeijaoQ p={[-0.004, 0, 0]} /><FeijaoQ p={[0.011, 0, -0.001]} r={[0, 1.5, 0]} /></> },
  { nome: "mq-poeira", cx: [0.07, 0.034, 0.03], c: [-0.01, 0.007, 0], ry: 0.1, alto: 0.25, nova: () => <>{[3, 17, 34].map((q, i) => <PoeirinhaQ key={q} p={[(i - 1) * 0.036, 0, 0]} s={[0.028, 0.032, 0.022][i]} seed={q} c={["#a89ed0", "#a89ed0", "#cfa78a"][i]} />)}</> },
  { nome: "mq-vassoura", cx: [0.36, 1.25, 0.1], c: [0, 0.62, 0], ry: 0.25, alto: 0.08, nova: () => <VassouraQ a={[0, 1.24, 0]} b={[0, 0.0, 0.04]} /> },
  { nome: "mq-palha", cx: [0.34, 0.42, 0.1], c: [0, 0.22, 0.04], ry: 0.35, alto: 0.1, nova: () => <VassouraQ a={[0, 1.24, 0]} b={[0, 0.0, 0.04]} /> },
  { nome: "mq-meia", cx: [0.36, 0.12, 0.2], c: [-0.05, 0.035, 0.02], ry: -0.45, alto: 0.4, nova: () => <>{[0, 1, 2].map((i) => <group key={i} position={[(i - 1) * 0.15, 0.0695, 0]} rotation={[0, [0.15, 0, -0.1][i], 0]}><PeDeProva furo={i === 0} nu={i === 2} c={i === 1 ? "#4f9df0" : undefined} k={0.56} /></group>)}</> },
  { nome: "mq-brilhinhos", cx: [0.3, 0.12, 0.05], c: [0, 0, 0], parede: true, nova: () => <BrilhinhosQ p={[0, 0, 0.02]} dx={0.055} s={0.02} /> },
  { nome: "pelo-plano", cx: [2, 1.5, 0.3], c: [0, 0, 0], parede: true, ry: 0.15, alto: 0.05, luz: "noite", nova: ({ t }) => <Conta n="pelo-plano"><PeloPlanoQ t={t} w={7} h={5} vento={0.8} /></Conta> },
  { nome: "pelo-plano-rola", cx: [2, 1.5, 0.3], c: [0, 0, 0], parede: true, ry: 0.15, alto: 0.05, luz: "noite", nova: ({ t }) => <Conta n="pelo-plano-rola"><PeloPlanoQ t={t} w={7} h={9} vento={1.2} /></Conta> },
  { nome: "pelo-morro", cx: [2.6, 1, 2.6], c: [0, 3.3, 0.1], ry: -0.4, alto: 0.24, luz: "noite", nova: ({ t }) => <Conta n="pelo-morro"><group position={[0, 3.2, 0]}><PeloMorroQ t={t} w={9} R={6.5} vento={0.6} /></group></Conta> },
  { nome: "dedao", cx: [1.1, 1.2, 0.6], c: [0, 0.62, 0], ry: 0.25, alto: 0.12, luz: "noite", nova: () => <><Conta n="dedao"><DedaoQ de={[-0.32, 0, 0]} ate={[-0.3, 1.1, 0]} r={0.17} curva={0.35} unha={[-0.25, 0.2, 1]} /></Conta><DedaoQ de={[0.32, 0, 0]} ate={[0.3, 1.1, 0]} r={0.17} curva={0.35} unha={[-0.2, 0, -1]} /></> },
  { nome: "lingua", cx: [0.9, 0.8, 1.2], c: [0, 1.15, 0.1], ry: 0.55, alto: 0.3, luz: "noite", nova: ({ t }) => <Conta n="lingua"><LinguaQ P={[[0, 0.75, -1.28], [0, 1.22, -0.43], [0, 1.3, 0], [-0.01, 1.22, 0.3], [-0.03, 1.04, 0.5]]} w={0.36} gota={0.085} cai={0.02} t={t} /></Conta> },
  { nome: "gota", cx: [0.5, 0.4, 0.2], c: [0, 0.2, 0], ry: 0.2, alto: 0.1, luz: "noite", nova: () => <><Conta n="gota"><GotaQ p={[-0.08, 0.17, 0]} s={0.24} /></Conta><GotaQ p={[0.16, 0.12, 0.02]} s={0.085} /><GotaQ p={[0.23, 0.2, 0.05]} s={0.03} /></> },
  { nome: "pe-grande", cx: [3, 3.2, 4], c: [0, 1.4, 0], ry: 0.5, alto: 0.16, luz: "noite", nova: () => <Conta n="pe-grande"><PeGrandeQ p={[0, 0, 0]} ponta={0.16} /></Conta> },
  { nome: "pe-grande-sola", cx: [3, 2.4, 3], c: [0, 0.9, 0.2], ry: 2.3, alto: 0.02, luz: "noite", nova: () => <PeGrandeQ p={[0, 0, 0]} ponta={0.42} /> },
  { nome: "almofada-pelo", cx: [1.9, 1, 1.5], ry: 0.5, alto: 0.25, luz: "noite", nova: () => <Conta n="almofada-pelo"><AlmofadaPeloQ p={[0, 0.47, 0]} s={[1.9, 0.95, 1.5]} n={110} /></Conta> },
];
void React;
