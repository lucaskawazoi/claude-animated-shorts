// Todas as peças na bancada, uma família por linha. Não mexa aqui: a sua peça entra em `src/pecas/<família>/bancada.tsx`.
import type { Peca } from "./Bancada";
import { PECAS as campo } from "./campo/bancada";
import { PECAS as cozinha } from "./cozinha/bancada";
import { PECAS as quarto } from "./quarto/bancada";
import { PECAS as casa } from "./casa/bancada";
import { PECAS as avos } from "./avos/bancada";
import { PECAS as estacao } from "./estacao/bancada";
import { PECAS as servico } from "./servico/bancada";
import { PECAS as ladeira } from "./ladeira/bancada";
import { PECAS as fora } from "./fora/bancada";
import { PECAS as feira } from "./feira/bancada";
import { PECAS as bichos } from "./bichos/bancada";
import { PECAS as cachorro } from "./cachorro/bancada";
import { PECAS as parque } from "./parque/bancada";
import { PECAS as aula } from "./aula/bancada";
import { PECAS as cantina } from "./cantina/bancada";
import { PECAS as ferro } from "./ferro/bancada";
import { PECAS as comida } from "./comida/bancada";
import { PECAS as papel } from "./papel/bancada";
import { PECAS as torre } from "./torre/bancada";
import { PECAS as sino } from "./sino/bancada";
import { PECAS as praca } from "./praca/bancada";
import { PECAS as abajur } from "./abajur/bancada";
import { PECAS as noite } from "./noite/bancada";
import { PECAS as oficio } from "./oficio/bancada";
import { PECAS as lojas } from "./lojas/bancada";
import { PECAS as rua } from "./rua/bancada";
import { PECAS as roupa } from "./roupa/bancada";
import { PECAS as gente } from "./gente/bancada";
import { PECAS as dobro } from "./dobro/bancada";
import { PECAS as miudos } from "./miudos/bancada";
import { PECAS as festa } from "./festa/bancada";
import { PECAS as giz } from "./giz/bancada";
export const PECAS: Peca[] = [
  ...cozinha,
  ...quarto,
  ...casa,
  ...avos,
  ...estacao,
  ...servico,
  ...ladeira,
  ...fora,
  ...feira,
  ...bichos,
  ...cachorro,
  ...parque,
  ...aula,
  ...cantina,
  ...ferro,
  ...comida,
  ...papel,
  ...torre,
  ...sino,
  ...praca,
  ...abajur,
  ...noite,
  ...oficio,
  ...lojas,
  ...rua,
  ...roupa,
  ...gente,
  ...dobro,
  ...campo,
  ...miudos,
  ...festa,
  ...giz,
];
