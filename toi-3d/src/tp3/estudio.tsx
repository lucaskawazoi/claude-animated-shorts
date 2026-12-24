// Estúdio de fotos do TP3: ALVO=src/tp3/estudio.tsx LEVE=1 src/pecas/estudio/ver.sh 580.5,581.6 folha.jpg   (ids = segundos do filme, ou `09b2@0.5`)
// a boca segue a voz do TP3 porque o Filme3 liga `fonteVoz.v = VOZ` (o filme.sh procura esta linha antes de desenhar)
import React from "react";
import { FIM3, TODOS3 } from "./Ep3";
import { Filme3, emCena } from "./palco3";
import { ACUSA } from "../cidade/ar";
const W = globalThis as any; W.__planos = TODOS3.map((p) => [p.id, p.t0]); // o modo filme (arte-primeiro/ferramentas/filme) pergunta à página
const seg = (x: string) => { const [id, u] = x.split("@"), i = TODOS3.findIndex((p) => p.id === id); if (i >= 0) { const d = (TODOS3[i + 1]?.t0 ?? FIM3) - TODOS3[i].t0; return TODOS3[i].t0 + (W.__filme ? Math.min(6, d) /* a conta do modo filme */ : d) * Number(u ?? 0.5); } const n = Number(id); if (Number.isNaN(n)) throw new Error("plano não existe: " + id); return n; };
/** quadro idêntico ao anterior (coisa parada, ou o mesmo desenhado duas vezes) não pede desenho novo ao three e o `mostra` esperava 400 s à toa: aqui todo pedido acorda a tela */
export const Acorda: React.FC<{ children: React.ReactNode }> = ({ children }) => { React.useEffect(() => { [...(W.raizes?.values() ?? [])].at(-1)?.store.getState().invalidate(); }); return <>{children}</>; };
/** `peso:01b@0.6` escreve no registro quantos triângulos cada grupo põe na tela e na sombra */
export const estudio = (ids: string[], o: { arte?: 1 | 2; hoje?: number }) => ids.map((x) => (x.startsWith("peso:") ? ((ACUSA.v = 2), x.slice(5)) : x)).flatMap((x) => (o.hoje ? [1, 2] : [o.arte ?? 2]).map((v) => { const arte = v as 1 | 2, t = seg(x), id = `${emCena(TODOS3, t)[0].id} ${t.toFixed(1)} a${v}`; return { id, s: () => { throw new Error("o filme tem tela própria"); }, tela: (_w: number, _h: number, leve: boolean) => <Acorda><Filme3 planos={TODOS3} lista={[t]} arte={arte} leve={leve} /></Acorda> }; }));
