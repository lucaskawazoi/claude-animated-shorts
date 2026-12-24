// Cabelo novo de cada estilo, ligado só na arte 2. Importar este arquivo já liga.
import { ESTILO2 } from "../../v4/estilos";
import { Liso } from "./liso";
import { Bob } from "./bob";
import { Coque } from "./coque";
import { Afro } from "./afro";
import { Cachos } from "./cachos";
import { Rabo } from "./rabo";
import { Topo } from "./topo";
import { Gorro } from "./gorro";
import { Bone } from "./bone";
for (const [k, C] of Object.entries({ liso: Liso, bob: Bob, coque: Coque, afro: Afro, cachos: Cachos, rabo: Rabo, topo: Topo, gorro: Gorro, bone: Bone })) if (C) ESTILO2[k] = C;
/** de quem é a cabeça: "m-padeiro~3" → "padeiro" */
export const quemE = (id: string) => id.replace(/^m-/, "").split(/[~-](?=v?\d|antes|nu)/)[0];
