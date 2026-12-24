// A lista das cenas. Cena vazia não atrapalha: o plano anterior segue até a próxima.
import type { Plano8 } from "./Ep";
import { C01 } from "./c01";
import { C02A } from "./c02";
import { C02B } from "./c02b";
import { C03 } from "./c03";
import { C04 } from "./c04";
import { C05 } from "./c05";
import { C06 } from "./c06";
import { C07 } from "./c07";
import { C08 } from "./c08";
import { C12 } from "./c12";
import { C13, lembrar } from "./c13";
import { C14 } from "./c14";
import { C15 } from "./c15";
export const CENAS8: Plano8[] = [...C01, ...C02A, ...C02B, ...C03, ...C04, ...C05, ...C06, ...C07, ...C08, ...C12, ...C13, ...C14, ...C15];
lembrar(CENAS8);
