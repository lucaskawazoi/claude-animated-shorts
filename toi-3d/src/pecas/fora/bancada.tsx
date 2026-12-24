import { PECAS_VERDE } from "./verde";
import React from "react";
import type { Peca } from "../Bancada";
import { B as parede } from "./parede";
import { B as janela } from "./janela";
import { B as telhado } from "./telhado";
import { B as varal } from "./varal";
import { B as passarela } from "./passarela";
import { B as plantas } from "./plantas";
import { B as flores } from "./flores";
import { B as escada } from "./escada";
import { B as casa } from "./casa";
import { B as pe } from "./pe";
import { B as alcapao } from "./alcapao";
/** uma linha por peça; medidas, `nova` e `hoje` moram no arquivo da peça */
export const PECAS: Peca[] = [
  { nome: "parede", ...parede.parede },
  { nome: "alcapao", ...alcapao.alcapao },
  { nome: "portafora", ...parede.portafora },
  { nome: "porta2", ...parede.porta2 },
  { nome: "janelafora", ...janela.janelafora },
  { nome: "telhado", ...telhado.telhado },
  { nome: "chamine", ...telhado.chamine },
  { nome: "varal", ...varal.varal },
  { nome: "escadacorda", ...varal.escadacorda },
  { nome: "passarela", ...passarela.passarela },
  { nome: "poste", ...passarela.poste },
  { nome: "vaso", ...plantas.vaso },
  { nome: "hera", ...plantas.hera },
  { nome: "margarida", ...flores.margarida },
  { nome: "tulipa", ...flores.tulipa },
  { nome: "lupino", ...flores.lupino },
  { nome: "capim", ...flores.capim },
  { nome: "escadavo", ...escada.escadavo },
  { nome: "degrauvo", ...escada.degrauvo },
  { nome: "casafora", ...casa.casafora },
  { nome: "casaterraco", ...casa.casaterraco },
  { nome: "penu", ...pe.penu },
  ...PECAS_VERDE,
];
void React;
