// A lista das cenas. Cena vazia não atrapalha: o plano anterior segue até a próxima.
import type { Plano8 } from "./Ep";
import { C01 } from "./c01";
import { C02A } from "./c02";
import { C02B } from "./c02b";
export const CENAS8: Plano8[] = [...C01, ...C02A, ...C02B];
