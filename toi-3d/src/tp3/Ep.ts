// Porta para as conferências comuns (scripts/maos.tsx), que procuram `Ep` e chamam sempre `f` sem `u`. (pedestres.tsx não vale aqui: o TP3 não usa a avenida.)
import { poeArte } from "../pecas/arte";
import { FIM3, TODOS3 as T } from "./Ep3";
poeArte(2);
export { FIM3 };
export const TODOS3 = T.map((p) => ({ id: p.id, t0: p.t0, f: (c: any) => ((p.f ?? p.v4) as any)({ ...c, u: c.tt / c.d }) }));
