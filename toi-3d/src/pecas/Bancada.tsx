// A BANCADA: cada peça sozinha, em três distâncias. Registre a sua em `src/pecas/<família>/bancada.ts` (PECAS) e peça a foto:
//   src/pecas/foto.sh <nome da peça> <saida.jpg>       → folha com 3 distâncias × (hoje | nova)
import React from "react";
import { Composition } from "remotion";
import { Plano, Filme, Saida } from "../v4/palco";
import { Dir } from "../v4/luz";
import { V3 } from "../v4/num";
import { Caixa } from "./formas";
import { Ambiente } from "./luz";
import { PECAS } from "./todas";

export type Peca = { /** nome único, minúsculo */ nome: string; /** caixa da peça em metros (largura, altura, fundo) e centro */ cx: V3; c?: V3; nova: React.FC<{ t: number }>; hoje?: React.FC<{ t: number }>; /** de onde a câmera olha (giro em rad, altura 0..1) */ ry?: number; alto?: number; /** na parede: some o chão */ parede?: boolean; luz?: string };
const plano = (q: Peca, k: number, v: 1 | 2): Saida => { const [w, h, d] = q.cx, c = q.c ?? [0, h / 2, 0], R = Math.max(w, h, d) * 0.62 + 0.02, ry = (q.ry ?? 0.5) + [0, 0, 0.35][k], el = q.alto ?? 0.32, fov = 30, D = (R / Math.tan((fov * Math.PI) / 360)) * [2.6, 1.25, 0.42][k], al: V3 = k === 2 ? [c[0] + 0.18 * w, c[1] + 0.2 * h, c[2] + 0.3 * d] : c, p: V3 = [al[0] + D * Math.sin(ry) * Math.cos(el), al[1] + D * Math.sin(el), al[2] + D * Math.cos(ry) * Math.cos(el)], N = v === 2 ? q.nova : q.hoje ?? (() => null);
  return { arte: v, cam: { p, l: al, fov, near: 0.004 }, foco: al, faixa: R * 2.2, boke: 0.8, ao: R * 0.5, luz: <><hemisphereLight args={["#cdd6ff", "#c08a70", 1.05]} /><Dir dir={[-0.7, 0.9, 0.75]} alvo={c} c="#ffe6c4" i={2.2} r={R * 1.6} far={R * 9} sombra mole={0.28} /><Dir dir={[0.9, 0.3, -0.5]} alvo={c} c="#8fa2ff" i={0.7} />{v === 2 ? <Ambiente a={q.luz ?? "neutro"} /> : null}</>,
    nos: <>{q.parede ? <Caixa s={[R * 40, R * 40, 0.1]} p={[c[0], c[1], c[2] - d / 2 - 0.05]} m="parede" c="#e9cfa8" rs /> : <><Caixa s={[R * 40, 0.1, R * 40]} p={[0, -0.05, 0]} m="taco" c="#c89058" /><Caixa s={[R * 60, R * 30, 0.1]} p={[0, R * 15 - 0.05, -R * 3.6]} m="parede" c="#dcb98f" /></>}<N t={0.4} /></> }; };
/** segundos: i*6 + (0,1,2 = hoje de longe, médio, perto · 3,4,5 = nova) */
export const PLANOS_PECA: Plano[] = PECAS.flatMap((q, i) => [0, 1, 2, 3, 4, 5].map((k) => ({ id: `${q.nome}-${k}`, t0: i * 6 + k, f: () => plano(q, k % 3, k < 3 ? 1 : 2) })));
const Ep: React.FC<{ lista?: number[]; nomes?: string[] }> = ({ lista }) => <Filme planos={PLANOS_PECA} fim={PLANOS_PECA.length} lista={lista} />;
const conta = ({ props }: { props: any }) => ({ durationInFrames: Math.max(1, props.lista?.length ?? 6) });
export const RaizPecas = () => <><Composition id="PECA" component={Ep as any} durationInFrames={Math.max(1, PLANOS_PECA.length * 25)} fps={25} width={1920} height={1080} /><Composition id="PECAlista" component={Ep as any} calculateMetadata={conta} durationInFrames={6} fps={25} width={1920} height={1080} /></>;
/** para o estúdio: nome da peça → a distância do meio (rascunho); `nome@012` escolhe; com `hoje`, o velho e o novo nas três */
export const estudio = (ids: string[], o: { hoje?: number }) => ids.flatMap((x) => { const [nome, ks] = x.split("@"), q = PECAS.find((p) => p.nome === nome); if (!q) throw new Error(`não achei a peça ${nome} em: ${PECAS.map((p) => p.nome).join(" ")}`); return (o.hoje ? [1, 2] : [2]).flatMap((v) => (ks ? ks.split("").map(Number) : o.hoje ? [0, 1, 2] : [1]).map((k) => ({ id: `${nome}-${v === 1 ? "hoje" : "nova"}-${k}`, s: () => plano(q, k, v as 1 | 2) }))); });
