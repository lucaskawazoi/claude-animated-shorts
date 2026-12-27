// Todos os endereços prontos. Lugar novo: crie o arquivo e ponha uma linha aqui.
import { LUGAR as serra } from "./serra"; import { LUGAR as lago } from "./lago"; import { LUGAR as casa } from "./casa"; import { LUGAR as casaDele } from "./casa-dele"; import { LUGAR as mercado } from "./mercado"; import { LUGAR as avenida } from "./avenida"; import { LUGAR as ponte } from "./ponte"; import { LUGAR as teatro } from "./teatro"; import { LUGAR as escola } from "./escola"; import { LUGAR as escolaTorre } from "./escola-torre"; import { LUGAR as praca } from "./praca"; import { LUGAR as passeio } from "./passeio"; import { LUGAR as soltos, PLATAFORMA as plataforma } from "./soltos"; import { LUGAR as vida } from "./vida"; import { LUGAR as leste } from "./passeio-leste"; import { LUGAR as oeste, PLATAFORMA_VIVA as plataformaViva } from "./passeio-oeste"; import { LUGAR as transito } from "./transito";
import type { LugarDef } from "../lugar"; import type { Quem } from "../direcao";
export const LUGARES: LugarDef[] = [serra, lago, casa, casaDele, mercado, avenida, ponte, teatro, escola, escolaTorre, praca, passeio, soltos, plataforma, vida, leste, oeste, plataformaViva, transito];
/** o nome está na lista, ou o do lugar de que ele é pedaço */
export const tem = (L: string[], l: LugarDef) => L.includes(l.nome) || (!!l.segue && L.includes(l.segue));
export const atraso = (d: Record<string, number>, l: LugarDef) => d[l.nome] ?? d[l.segue ?? ""] ?? 0;
export const QUEM: Quem = Object.assign({}, ...LUGARES.map((l) => l.quem));
/** num voo, cada lugar pode ter o relógio atrasado de `desloca[lugar]` segundos: o trecho que o filmou foi escrito nas horas dele. `base` = segundo do mundo em que o voo começa */
export const quemCom = (desloca: Record<string, number> = {}, base = 0): Quem => Object.assign({}, ...LUGARES.map((l) => Object.fromEntries(Object.entries(l.quem).map(([k, f]) => [k, (t: number) => f(t + base - atraso(desloca, l))]))));
