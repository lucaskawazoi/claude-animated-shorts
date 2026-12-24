// quem veste qual rosto, pelo nome
import type { Def } from "../../v4/atuar";
import { comChave } from "./chave";
import * as profa from "./profa";
import * as bia from "./bia";
import * as davi from "./davi";
import * as ravi from "./ravi";
import * as cora from "./cora";
import * as leo from "./leo";
import * as mel from "./mel";
import * as gui from "./gui";
import * as yuki from "./yuki";
import * as beto from "./beto";
import * as lia from "./lia";
import * as teo from "./teo";
import * as duda from "./duda";
const R: Record<string, { vestir: (d: Def) => Def }> = { profa, bia, davi, ravi, cora, leo, mel, gui, yuki, beto, lia, teo, duda };
export const vestir = (id: string, d: Def): Def => (R[id] ? comChave(d, R[id].vestir(d)) : d);
