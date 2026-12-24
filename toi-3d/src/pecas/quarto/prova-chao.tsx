// PROVA das peças do chão, prateleira, lustre e desenhos: as linhas da bancada, em ordem fixa (não muda quando alguém põe outra peça na lista)
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Filme, Plano } from "../../v4/palco";
import { PLANOS_PECA } from "../Bancada";
export const MINHAS = ["tapete-trapo", "tapete-enrugado", "tapete-ponta", "bola-chao", "caminhao-chao", "blocos-chao", "brinquedos-chao", "prateleira-quarto", "prateleira-livros", "prateleira-dino", "prateleira-foguete", "lustre-quarto", "lustre-perto", "rabiscos-lia", "rabisco-perto", "prateleira-ano0"];
const PL: Plano[] = MINHAS.flatMap((n, i) => [0, 1, 2, 3, 4, 5].flatMap((k) => { const p = PLANOS_PECA.find((q) => (q as any).id === `${n}-${k}`); return p ? [{ ...p, t0: i * 6 + k }] : []; }));
const Ep: React.FC<{ lista?: number[] }> = ({ lista }) => <Filme planos={PL} fim={MINHAS.length * 6} lista={lista} />;
registerRoot(() => <><Composition id="CHAO" component={Ep as any} durationInFrames={MINHAS.length * 150} fps={25} width={1920} height={1080} /><Composition id="CHAOlista" component={Ep as any} calculateMetadata={({ props }: { props: any }) => ({ durationInFrames: Math.max(1, props.lista?.length ?? 6) })} durationInFrames={6} fps={25} width={1920} height={1080} /></>);
