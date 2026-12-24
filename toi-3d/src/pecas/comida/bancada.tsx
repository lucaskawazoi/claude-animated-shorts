import React from "react";
import * as THREE from "three";
import { P, geo } from "../formas";
import type { Peca } from "../Bancada";
import { Garfo, Prato, CopoLeite, Bolo, FatiaBolo } from "../../v4/festa-l2";
import { Colher, Jarra, Tigela } from "../../v4/coisas-l2";
import { Pao } from "../../v4/coisas-l3";
import { CopoNovo, Pires, PratoNovo } from "./louca";
import { CoxinhaNova, FatiaPudim, FioMacarrao, FormaPudim, Macarrao, PernilNovo, PratoFeito, PudimNovo, PudimVazio } from "./feita";
import { FatiaPao, Migalhas, PaoFrances } from "./pao";
import { MedidorNovo, Moeda, MonteMoeda } from "./ar";
import { Balcao, BancoEspera, Guiche, NoBalcao } from "./ar-sala";
import { BALCAO } from "./ar-planta";
import { Chapeu, QualChapeu } from "./chapeus";
import { MesinhaAr, PredioAr } from "./ar-predio";
import { Chapeleira, Redoma, TabelaPreco, TiraSenha } from "./ar-vida";
import { ColherNova, FacaNova, GarfoNovo } from "./talher";
import { BoloAniversario, BoloCasamento, BoloNaCabeca, FatiaNova, NoivoAcucar } from "./bolo";
import { BoloCaido, BoloPiquenique } from "./feio";
import { GEO } from "../../v4/malha";
import { BandejaAluminio, BuleNovo, CanecaNova, CopoTermica, GarrafaTermica, JarraNova, TigelaNova, TravessaAgata, Xicara } from "./servir";
import { BuleVelho } from "./servir-velho";
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const PECAS: Peca[] = [
  { nome: "prato", cx: [0.2, 0.02, 0.2], alto: 0.62, nova: () => <PratoNovo dono="ele" />, hoje: () => <Prato p={[0, 0, 0]} c="#2f6fd0" /> },
  { nome: "pratos", cx: [0.46, 0.06, 0.24], alto: 0.55, nova: () => <><PratoNovo p={[-0.13, 0, 0]} des="flor" c="#e0463c" dono="lia" sem={2} /><PratoNovo p={[0.11, 0, 0.02]} tipo="ambar" sem={3} lascas={[[0.9, 0.08]]} /><PratoNovo p={[-0.02, 0, -0.17]} fundo c="#2f9e86" sem={4} /></> },
  { nome: "copo", cx: [0.24, 0.1, 0.1], alto: 0.24, nova: () => <><CopoNovo p={[-0.085, 0, 0]} liq="agua" dono="ele" gotas /><CopoNovo p={[0, 0, 0.012]} liq="leite" dono="lia" lasca sem={2} /><CopoNovo p={[0.085, 0, 0]} liq="suco" tipo="liso" cheio={0.6} sem={3} dono="vo" /></>, hoje: () => <CopoLeite p={[0, 0, 0]} /> },
  { nome: "pao", cx: [0.22, 0.06, 0.16], alto: 0.42, nova: () => <><PaoFrances p={[-0.03, 0, -0.035]} r={[0, 0.35, 0]} /><PaoFrances p={[0.045, 0, 0.05]} r={[0, -0.2, 0]} ate={0.66} sem={2} migalha /></>, hoje: () => <Pao p={[0, 0.06, 0]} /> },
  { nome: "fatia", cx: [0.13, 0.13, 0.04], alto: 0.16, ry: 0.35, nova: () => <><FatiaPao p={[0, 0.063, 0]} mordida /><Migalhas p={[0.02, 0, 0.04]} /></>, hoje: () => <Pao p={[0, 0.063, 0]} mordida /> },
  { nome: "talher", cx: [0.2, 0.02, 0.12], alto: 0.75, ry: 0.2, nova: () => <><GarfoNovo p={[0, 0, -0.035]} /><ColherNova p={[0.05, 0.0105, 0.005]} /><FacaNova p={[0, 0, 0.042]} /></>, hoje: () => <><Garfo p={[0, 0, -0.035]} /><Colher p={[0.05, 0.0105, 0.005]} /></> },
  { nome: "moeda", cx: [0.13, 0.05, 0.11], alto: 0.55, nova: () => <><MonteMoeda p={[-0.02, 0, -0.03]} n={400} R={0.058} H={0.024} /><Moeda p={[0.035, 0, 0.03]} r={[0, 0.4, 0]} /><Moeda p={[0.005, 0, 0.042]} liga={1} sem={1} r={[0, 2, 0]} /><Moeda p={[0.058, 0.0128, 0.012]} r={[1.35, 0, 0.9]} liga={2} sem={2} /></> },
  { nome: "medidor", cx: [0.52, 0.3, 0.08], c: [0, 0, 0.03], parede: true, ry: 0.3, alto: 0.1, nova: () => <><MedidorNovo p={[-0.135, 0, 0]} k={0.12} dono="ele" /><MedidorNovo p={[0.135, 0, 0]} k={0.93} dono="lia" adesivo fenda={1} moeda={0.45} sem={2} /></> },
  { nome: "guiche", cx: [1.3, 1.5, 0.6], c: [0, 1.5, 0], ry: 0.35, alto: 0.12, nova: () => <><Guiche aberto={1} /><group position={[0, 0, 2.6]}><Balcao /><NoBalcao p={[0, BALCAO.y, BALCAO.z + 0.04]} moedas={9} /></group></> },
  { nome: "bancoespera", cx: [1.9, 0.92, 1], alto: 0.3, ry: 0.6, nova: () => <BancoEspera /> },
  { nome: "chapeusar", cx: [2.7, 1.3, 0.7], c: [0, 0.78, 0], alto: 0.16, ry: 0.12, nova: () => <>{(["cobrador", "carregador", "porteiro", "guiche", "gerente", "dono"] as QualChapeu[]).map((q, i) => <group key={q} position={[(i % 3 - 1) * 0.95, i < 3 ? 0.98 : 0.28, i < 3 ? -0.3 : 0.3]}><P geo={geo("cabecach", () => new THREE.SphereGeometry(0.3, 40, 28))} m="liso" c="#fff6ea" /><Chapeu q={q} /></group>)}</> },
  { nome: "predioar", cx: [9.6, 11, 7], c: [0, 5.1, -2.6], alto: 0.1, ry: 0.42, luz: "rua", nova: ({ t }) => <PredioAr t={t + 3} sopro="bolha" /> },
  { nome: "mesinha", cx: [0.75, 0.85, 0.4], alto: 0.35, ry: 0.4, nova: () => <MesinhaAr moeda={2} /> },
  { nome: "bolocasamento", cx: [0.44, 0.54, 0.44], alto: 0.24, ry: 0.35, nova: () => <BoloCasamento /> },
  { nome: "bolodedo", cx: [0.24, 0.16, 0.24], c: [0, 0.13, 0.12], alto: 0.2, ry: 0.3, nova: () => <BoloCasamento r={[0, Math.PI - 0.42, 0]} /> },
  { nome: "noivo", cx: [0.05, 0.11, 0.05], alto: 0.12, ry: 0.3, nova: () => <NoivoAcucar /> },
  { nome: "bolonacabeca", cx: [0.44, 0.52, 0.44], c: [0, 0.42, 0], alto: 0.16, ry: 0.3, nova: () => <><P geo={GEO.esf} p={[0, 0.17, 0]} s={0.34} m="pele" c="#ffffff" />{[-1, 1].map((k) => <P key={k} geo={GEO.sph} p={[k * 0.052, 0.184, 0.158]} s={[0.05, 0.08, 0.02]} m="plasticoBrilho" c="#17122b" />)}<BoloNaCabeca p={[0, 0.34, 0]} /></> },
  { nome: "bolocabecatras", cx: [0.44, 0.52, 0.44], c: [0, 0.42, 0], alto: 0.16, ry: 0.3, nova: () => <group rotation={[0, Math.PI, 0]}><P geo={GEO.esf} p={[0, 0.17, 0]} s={0.34} m="pele" c="#ffffff" />{[-1, 1].map((k) => <P key={k} geo={GEO.sph} p={[k * 0.052, 0.184, 0.158]} s={[0.05, 0.08, 0.02]} m="plasticoBrilho" c="#17122b" />)}<BoloNaCabeca p={[0, 0.34, 0]} /></group> },
  { nome: "tabelaar", cx: [0.94, 1.1, 0.05], c: [0, 0, 0.02], parede: true, ry: 0.25, alto: 0.05, nova: () => <TabelaPreco /> },
  { nome: "chapeleira", cx: [2.4, 1.5, 0.6], c: [0, 0, 0.25], parede: true, ry: 0.25, alto: 0.1, nova: () => <Chapeleira /> },
  { nome: "redomaar", cx: [0.6, 1.64, 0.6], alto: 0.18, ry: 0.2, nova: () => <Redoma /> },
  { nome: "senhaar", cx: [0.3, 1.24, 0.3], alto: 0.2, ry: 0.5, nova: () => <TiraSenha /> },
  { nome: "bolopiquenique", cx: [0.36, 0.21, 0.36], alto: 0.42, ry: 0.3, nova: () => <BoloPiquenique p={[0, 0, 0]} s={1.35} /> },
  { nome: "bolofeio", cx: [0.37, 0.18, 0.37], alto: 0.42, ry: 0.35, nova: ({ t }) => <BoloCaido t={t} /> },
  { nome: "bolofeiovela", cx: [0.37, 0.3, 0.37], alto: 0.3, ry: -0.35, nova: ({ t }) => <BoloCaido t={t} vela={1} f={1} /> },
  { nome: "boloaniversario", cx: [0.34, 0.24, 0.34], alto: 0.42, nova: ({ t }) => <BoloAniversario p={[0, 0, 0]} f={(i) => (i < 5 ? 1 : 0)} t={t} />, hoje: ({ t }) => <Bolo p={[0, 0, 0]} f={(i) => (i < 5 ? 1 : 0)} t={t} /> },
  { nome: "fatiabolo", cx: [0.1, 0.09, 0.12], c: [0, 0.045, -0.05], alto: 0.4, ry: 0.75, nova: ({ t }) => <FatiaNova p={[0, 0, 0]} f={1} t={t} migalha />, hoje: ({ t }) => <FatiaBolo p={[0, 0, 0]} f={1} t={t} /> },
  { nome: "pudiminteiro", cx: [0.26, 0.075, 0.26], alto: 0.5, nova: () => <PudimNovo /> },
  { nome: "pudimfatia", cx: [0.4, 0.075, 0.26], c: [0.07, 0.037, 0], alto: 0.5, nova: () => <><PudimNovo fatias={2} /><FatiaPudim p={[0.225, 0, 0.05]} r={[0, 0.7, 0]} prato="#e0463c" dono="lia" /></> },
  { nome: "pudimvazio", cx: [0.3, 0.05, 0.26], alto: 0.75, nova: () => <PudimVazio /> },
  { nome: "forma", cx: [0.2, 0.08, 0.2], alto: 0.55, nova: () => <FormaPudim /> },
  { nome: "pratofeito", cx: [0.2, 0.045, 0.2], alto: 0.62, nova: () => <PratoFeito dono="ele" /> },
  { nome: "pratocomido", cx: [0.62, 0.04, 0.2], alto: 0.7, ry: 0.1, nova: () => <><PratoFeito p={[-0.21, 0, 0]} cheio={0.72} c="#e0463c" dono="lia" /><PratoFeito cheio={0.42} c="#2f9e86" /><PratoFeito p={[0.21, 0, 0]} cheio={0} c="#f0a020" /></> },
  { nome: "pernil", cx: [0.47, 0.22, 0.34], alto: 0.42, nova: () => <PernilNovo /> },
  { nome: "pernilcorte", cx: [0.5, 0.22, 0.34], alto: 0.42, ry: -0.5, nova: () => <PernilNovo cortado={3} /> },
  { nome: "coxinha", cx: [0.24, 0.12, 0.12], alto: 0.34, ry: 0.35, nova: () => <><CoxinhaNova p={[-0.066, 0, -0.01]} farelo guardanapo /><CoxinhaNova p={[0.056, 0, 0.012]} mordida sem={2} farelo /></> },
  { nome: "macarrao", cx: [0.2, 0.06, 0.2], alto: 0.55, nova: () => <Macarrao dono="lia" /> },
  { nome: "macarrao1", cx: [0.42, 0.06, 0.2], alto: 0.5, ry: 0.2, nova: () => <><Macarrao p={[-0.11, 0, 0]} n={26} sem={2} /><FioMacarrao pts={[[0.06, 0.1, 0], [0.066, 0.07, 0.004], [0.06, 0.045, 0.002], [0.068, 0.022, 0]]} /><FioMacarrao pts={[[0.1, 0.002, 0.03], [0.12, 0.002, 0.05], [0.15, 0.002, 0.03], [0.135, 0.004, 0.012], [0.12, 0.005, 0.034], [0.16, 0.002, 0.06]]} gota={0} /></> },
  { nome: "bule", cx: [0.4, 0.245, 0.25], alto: 0.3, ry: 0.25, nova: () => <BuleNovo />, hoje: () => <BuleVelho p={[0, 0, 0]} /> },
  { nome: "bule-aberto", cx: [0.4, 0.27, 0.25], alto: 0.62, ry: -0.5, nova: () => <BuleNovo tampa={[0.07, 0.03, -0.75]} />, hoje: () => <BuleVelho p={[0, 0, 0]} tampa={[0.07, 0.03, -0.75]} /> },
  { nome: "caneca", cx: [0.26, 0.1, 0.1], alto: 0.42, nova: ({ t }) => <><CanecaNova p={[-0.075, 0, 0]} ry={0.78} dono="ele" fumaca t={t} /><CanecaNova p={[0.065, 0, 0.01]} ry={0.1} c="#e2503f" f="#ffc531" des="bolinha" liq="leite" dono="mae" sem={2} /></> },
  { nome: "xicara", cx: [0.3, 0.09, 0.14], alto: 0.42, nova: ({ t }) => <><Xicara p={[-0.08, 0, 0]} ry={-0.35} fumaca t={t} /><Xicara p={[0.08, 0, 0.01]} c="#2f6fc9" ry={0.5} cheia={false} /></> },
  { nome: "termica", cx: [0.44, 0.29, 0.14], c: [0.02, 0.145, 0], alto: 0.24, ry: 0.3, nova: () => <><GarrafaTermica p={[-0.05, 0, 0]} /><GarrafaTermica p={[0.17, 0, -0.03]} c="#e2503f" tampa="#6fc3f0" semCopo ry={0.3} /><CopoTermica p={[0.09, 0, 0.09]} c="#6fc3f0" cheio={0.7} r={[0, 0.6, 0]} /></> },
  { nome: "jarra", cx: [0.3, 0.165, 0.12], alto: 0.24, ry: 0.3, nova: () => <><JarraNova p={[-0.075, 0, 0]} /><JarraNova p={[0.085, 0, 0.01]} liq="suco" nivel={0.105} pintura={false} sem={2} r={[0, -0.5, 0]} /></>, hoje: () => <Jarra p={[-0.075, 0, 0]} /> },
  { nome: "tigela", cx: [0.33, 0.075, 0.17], alto: 0.55, ry: 0.2, nova: ({ t }) => <><TigelaNova p={[-0.085, 0, 0]} c="#1fb7a4" leite={0.05} aneis={14} seed={5} t={t} dono="lia" /><TigelaNova p={[0.085, 0, 0]} c="#ffc83a" leite={0.05} aneis={9} seed={3} t={t} ondas={[0.35]} semAneis={[1, 4]} /></>, hoje: () => <><Tigela p={[-0.085, 0, 0]} c="#1fb7a4" leite={0.05} aneis={14} seed={5} t={0.4} /><Tigela p={[0.085, 0, 0]} c="#ffc83a" leite={0.05} aneis={9} seed={3} t={0.4} ondas={[0.35]} semAneis={[1, 4]} /></> },
  { nome: "travessa", cx: [0.52, 0.045, 0.42], alto: 0.6, ry: 0.15, nova: () => <><TravessaAgata p={[-0.02, 0, -0.12]} ry={0.12} /><TravessaAgata p={[0.03, 0, 0.12]} ry={-0.1} molho={1} /></> },
  { nome: "bandeja", cx: [0.36, 0.02, 0.36], alto: 0.55, nova: () => <BandejaAluminio /> },
];
void Pires;
