// O rosto de quem mora na cidade, pelo nome (`src/cidade/moradores.ts`). Aparece só na arte 2.
import type { Def } from "../../../v4/atuar";
import { comChave } from "../chave";
import * as padeiro from "./padeiro";
import * as dorry from "./dorry";
import * as brogy from "./brogy";
import * as mae_teo from "./mae-teo";
import * as motorista from "./motorista";
import * as maquinista from "./maquinista";
import * as prefeito from "./prefeito";
import * as pintor from "./pintor";
import * as mae_bebe from "./mae-bebe";
import * as dona_gato from "./dona-gato";
import * as pipoqueiro from "./pipoqueiro";
import * as magico from "./magico";
import * as pedalinho from "./pedalinho";
import * as carteiro from "./carteiro";
import * as corredora from "./corredora";
import * as velhinho from "./velhinho";
import * as varal_ela from "./varal-ela";
import * as varal_ele from "./varal-ele";
import * as goleiro from "./goleiro";
import * as zeladora from "./zeladora";
import * as velho from "./velho";
import * as vizinho from "./vizinho";
import * as noiva from "./noiva";
import * as campeao from "./campeao";
const R: Record<string, { vestir: (d: Def) => Def }> = { "padeiro": padeiro, "dorry": dorry, "brogy": brogy, "mae-teo": mae_teo, "motorista": motorista, "maquinista": maquinista, "prefeito": prefeito, "pintor": pintor, "mae-bebe": mae_bebe, "dona-gato": dona_gato, "pipoqueiro": pipoqueiro, "magico": magico, "pedalinho": pedalinho, "carteiro": carteiro, "corredora": corredora, "velhinho": velhinho, "varal-ela": varal_ela, "varal-ele": varal_ele, "goleiro": goleiro, "zeladora": zeladora, "velho": velho, vizinho, noiva, campeao };
/** quem passa sem nome usa o rosto de um morador, com o próprio cabelo e a própria roupa */
const EMPRESTA: Record<string, string> = { p0: "varal-ela", p1: "varal-ele", p2: "mae-teo", p3: "carteiro", p4: "corredora", p5: "goleiro", p6: "pedalinho", p7: "pintor", bombeiro0: "motorista", bombeiro1: "pintor", bombeiro2: "goleiro", bombeiro3: "varal-ele" };
/** pessoa nova num filme: `morador("zeladora", { …sua ficha })` veste o rosto da lista; nome fora da lista fica como estava */
export const morador = (id: string, d: Def): Def => { const r = R[EMPRESTA[id] ?? id]; if (!r) return d; const n = r.vestir(d); return n === d ? d : comChave(d, n); };
