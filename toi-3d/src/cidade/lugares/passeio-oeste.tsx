// O PASSEIO de domingo, trecho F: prefeitura, estação, quintais, rua de casa, bombeiros, o pé do muro. Gente com nome e história por cima do que os endereços já têm. Cada lugar mora no seu arquivo `passeio-oeste-*.tsx`.
import React from "react";
import type { LugarDef, PV } from "../lugar";
import type { Obra } from "../obra";
import { QUEM_BECO, VivoBeco, becoF } from "./passeio-oeste-beco";
import { VivoBombeiros, bombeirosF } from "./passeio-oeste-bombeiros";
import { QUEM_EST, VivoEstacao, VivoPlataforma } from "./passeio-oeste-estacao";
import { QUEM_DAMAS, VivoDamas, damasF } from "./passeio-oeste-lago";
import { QUEM_PREF, VivoPrefeitura, prefeituraF } from "./passeio-oeste-prefeitura";
import { QUEM_CAMINHO, VivoCaminho, vidaF } from "./passeio-oeste-vida";
const fixo = (o: Obra) => { prefeituraF(o); bombeirosF(o); damasF(o); becoF(o); vidaF(o); };
const Vivo: React.FC<PV> = (pv) => <><VivoEstacao {...pv} /><VivoPrefeitura {...pv} /><VivoBombeiros {...pv} /><VivoDamas {...pv} /><VivoBeco {...pv} /><VivoCaminho {...pv} /></>;
export const LUGAR: LugarDef = { nome: "passeio-oeste", dorme: [23.5, 5], centro: [0, 0, 0], raio: 600, fixo, Vivo, quem: { ...QUEM_EST, ...QUEM_PREF, ...QUEM_DAMAS, ...QUEM_BECO, ...QUEM_CAMINHO } };
/** o trem, o cachorro e quem espera na plataforma: some com `sem: ["estacao-plataforma"]`, esvazia e atrasa com o passeio */
export const PLATAFORMA_VIVA: LugarDef = { ...LUGAR, nome: "estacao-plataforma", segue: LUGAR.nome, fixo: undefined, Vivo: VivoPlataforma, quem: {} };
