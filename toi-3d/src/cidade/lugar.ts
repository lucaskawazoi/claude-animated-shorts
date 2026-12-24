// O contrato de um lugar da cidade. Cada endereço é um arquivo em `lugares/`, com quatro partes:
//   fixo(o)     tudo o que não se mexe, em metros do mundo (use `o.em(casaDe("mercado").p, ry, () => …)`). Sem DOM e sem React: roda no bun para conferir parede e contar triângulo.
//   Vivo        o que se mexe e quem mora ali (React). Só é montado quando a câmera está a menos de `raio` m de `centro`. Tudo função do tempo.
//   quem        nome → ponto no mundo (altura do peito) de cada um que pode agir numa deixa ou ser olhado pela câmera
//   marcas      o que cada episódio deixou ali (`p.marcas.includes("ep2")`)
import type React from "react";
import type { V3 } from "../v4/num";
import type { Obra } from "./obra";
import type { Quem } from "./direcao";
export type PV = { /** segundos do voo ou da cena */ t: number; /** câmera no mundo */ cam: V3; /** hora do dia, 0 a 24 */ hora: number; /** 0 de dia … 1 de noite */ noite: number; /** segundos desde que a deixa tocou (negativo = ainda não) */ desde: (quem: string, faz: string) => number; marcas: string[] };
export type LugarDef = { nome: string; /** pedaço de outro lugar: some, esvazia e atrasa junto com ele (e pode sumir sozinho) */ segue?: string; /** o `Vivo` tem parede ou móvel: `semGente` não o desmonta, só avisa por `Vazio` */ oco?: boolean; /** horas sem ninguém na rua, [de, até]; com `oco`, o `Vivo` fica e recebe `Vazio`; sem, ele sai */ dorme?: [number, number]; centro: V3; raio: number; fixo?: (o: Obra) => void; Vivo?: React.FC<PV>; quem: Quem };
