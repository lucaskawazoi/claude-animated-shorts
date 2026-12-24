// O PASSEIO de domingo, trecho E: pátio na saída, casa do Gil, campo, rio, roda-gigante. Gente com nome e história por cima do que os endereços já têm.
import React from "react";
import type { LugarDef, PV } from "../lugar";
import { Vazio } from "../gente";
import type { Obra } from "../obra";
import { DudaEmCasa, Gil, LuzDeDentro, MeninoDaJanela, QUEM_CASAS } from "./passeio-leste-casas";
import { Antena, BalaoFujao, Banheira, BolaNoCarro, BombaNoCais, CamisaNove, CartazNoGato, Mergulhador, PatioTeo, PipaTelhado, QUEM_GENTE, Refletores, pracaFixo } from "./passeio-leste-gente";
import { AviaoTeimoso, Carrinho, CataBalao, EixosDaRoda, LencolFantasma, QUEM_VOO, QuartaBola, XadrezDePeso, ZeladorNaLaje, vooFixo } from "./passeio-leste-voo";
const fixo = (o: Obra) => { pracaFixo(o); vooFixo(o); };
/** sem gente (hora vazia ou NINGUEM), ficam as luzes: o quarto aceso e o refletor continuam de pé */
const Vivo: React.FC<PV> = (p) => { const vazio = React.useContext(Vazio); return (<><LuzDeDentro {...p} /><Refletores {...p} /><EixosDaRoda {...p} />{vazio ? null : <><Gil {...p} /><DudaEmCasa {...p} /><MeninoDaJanela {...p} /><PatioTeo {...p} /><BolaNoCarro {...p} /><Antena {...p} /><PipaTelhado {...p} /><CamisaNove {...p} /><BombaNoCais {...p} /><Banheira {...p} /><Mergulhador {...p} /><BalaoFujao {...p} /><CartazNoGato {...p} /><XadrezDePeso {...p} /><ZeladorNaLaje {...p} /><LencolFantasma {...p} /><Carrinho {...p} /><CataBalao {...p} /><QuartaBola {...p} /><AviaoTeimoso {...p} /></>}</>); };
export const LUGAR: LugarDef = { nome: "passeio-leste", centro: [0, 0, 0], raio: 600, oco: true, dorme: [23.5, 5], fixo, Vivo, quem: { ...QUEM_CASAS, ...QUEM_GENTE, ...QUEM_VOO } };
