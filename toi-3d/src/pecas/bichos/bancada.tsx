import React from "react";
import type { Peca } from "../Bancada";
import { Bicho, CAPIVARA, COELHO, GATO, MICO, OVELHA, RATO, SAPO, VACA, Especie } from "./bichos";
import { Manada } from "./manada";
import { CAVALO, Quatro, S_REAL } from "./corre";
const senta = (nome: string, e: Especie, x: Partial<React.ComponentProps<typeof Bicho>> = {}): Peca => { const F = () => <Bicho e={e} t={0.4} rabo={0.5} f={{ sorri: 0.4 }} {...x} />; return { nome, cx: [1.3, 2.1, 1.2], c: [0, 1.0, 0.1], ry: 0.45, alto: 0.12, hoje: F, nova: F }; };
const pe = (nome: string, e: Especie, s: number): Peca => { const F = () => <Quatro e={e} t={0.4} s={s} passo={[0.8, 0.5]} f={{ sorri: 0.4 }} />; return { nome, cx: [1.3 * s, 2.2 * s, 2.4 * s], c: [0, 1.05 * s, 0.15 * s], ry: 0.75, alto: 0.12, hoje: F, nova: F }; };
const TURMA = () => <Manada n={26} t={0.5} anda={(i) => ({ p: [((i * 0.381966) % 1 - 0.5) * 7, 0, -i * 0.42 + 2.6], ry: 0.1 * Math.sin(i), fase: i, amp: 1 })} />;
const manada: Peca = { nome: "manada", cx: [7, 2, 7], c: [0, 0.8, 0], ry: 0.2, hoje: TURMA, nova: TURMA };
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const PECAS: Peca[] = [
  senta("gato", GATO), pe("gato-anda", GATO, S_REAL.gato), pe("vaca", VACA, S_REAL.vaca), senta("capivara", CAPIVARA), pe("ovelha", OVELHA, S_REAL.ovelha), senta("coelho", COELHO), pe("cavalo", CAVALO, S_REAL.cavalo), senta("mico", MICO), senta("rato", RATO), senta("sapo", SAPO), manada,
];
