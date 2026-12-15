// A bancada de embalagem e o QUADRO 0 do Short de quarta (16/12, a caixa do casaco): o primeiro quadro e, idêntico, o último.
// A caixa alta está caindo na balança no quadro 0 (pousa em 0,13 s); no fim do filme a PRÓXIMA caixa cai pela mesma curva e
// o último quadro é este mesmo instante: quem assiste vê uma queda só atravessando o corte do laço.
// eq1 abre aqui; eq2 volta aqui na dobra e termina aqui. Ninguém mais define a bancada.
import React from "react";
import type { Key, Layer } from "../quempaga/motor";
import { F, K } from "../quempaga/kit";
import { cena, fatias, Pg, Wc, pxc, H } from "../quempaga/camadas";
import type { Fig, V2 } from "../quempaga/camadas";
import { figP } from "../quempaga/camadas";
import { t, SEC } from "./base";

// ---------- costuras (da voz: ~/.local/share/my-hub/economics-camadas/shorts-1512/voz-quarta) ----------
// T1: o capítulo 1 termina mergulhando num portal do porão cujo interior é a bancada; no instante T1 a pintura da bancada
// enche o quadro (câmera em [0, 0], z = 0), logo antes de «Then the packer»
export const T1 = t("dobra", "Then") - 0.12;
export const FIM = SEC.emenda.end + 0.05;   // a voz termina em «fold.» e o último quadro é o quadro 0

// ---------- a bancada ----------
// ds = 4º número de cada faixa de public/eoshort/prof/bancada-v-prof.json
export const BANCADA = cena("bancada-v", [40, 37.07, 8.3, 6.73, 6], 1024, 1536);
// pintura (1024 × 1536): balança de aço x 236–800, tampo y 630–700, mostrador (apagado) x 395–630 y 720–780, pés y ≈ 780;
// bancada de madeira y 620–980 (p2), frente escura da bancada y 980–1200 (p3/p4), chão y > 1200; à esquerda, pistola de fita
// e rolo vermelho (x 0–175, y 560–720); à direita, papelão plano empilhado (x 870–1024, y 570–790); ao fundo, estantes,
// esteira e luzes de Natal (p0/p1, desfocados).
export const D_BAN = 8.3;              // fatia do tampo e da balança: p2 (fatias.py ponto 518 690)
export const PE_CAIXA: V2 = [518, 676];  // onde a base da caixa encosta no tampo da balança (px da pintura)
export const ALT_CAIXA = 300;          // altura da caixa alta em px da pintura (a baixa: metade da altura de caixa)
export const MOSTRADOR: [number, number, number, number] = [512, 750, 220, 52]; // centro e tamanho do mostrador, px da pintura

// coisa presa na pintura: centro (px, py) e tamanho em px da pintura → [x, y, largura, altura] de mundo
export const naBancada = (px: number, py: number, pw: number, ph: number, d = D_BAN): [number, number, number, number] => {
  const [x, y] = Wc(BANCADA, px, py, d);
  return [x, y, (pw * pxc(BANCADA) * d) / F, (ph * pxc(BANCADA) * d) / F];
};

// ---------- a queda ----------
// Queda livre de verdade (acelera até bater): a caixa parte do repouso TQ s antes do pouso, A_QUEDA·TQ² ≈ 353 px de pintura
// acima (fora do quadro), e chega no tampo a 2·A·TQ ≈ 1.700 px/s. No quadro 0 faltam 0,13 s: ≈ 185 px acima, em plena queda.
// Antes de pouso − TQ ela fica bem longe, acima do quadro.
export const T_POUSO0 = 0.13;
const TQ = 0.42, A_QUEDA = 2000;
export const queda = (tt: number, pouso: number) => {
  const r = pouso - tt;
  return r <= 0 ? 0 : r >= TQ ? 3000 : A_QUEDA * r * (2 * TQ - r);
};
// a caixa alta (ou outra) em cima da balança; pouso = instante em que toca; depois do pouso, um amasso de 3 quadros
export const CAIXA0: Fig = figP(BANCADA, "caixa-alta", PE_CAIXA[0], PE_CAIXA[1], D_BAN, ALT_CAIXA);
export const caixaCaindo = (src: string, pouso: number, alt = ALT_CAIXA, extra: Partial<Layer> = {}): Layer => {
  const f = figP(BANCADA, src, PE_CAIXA[0], PE_CAIXA[1], D_BAN, alt);
  return Pg(f.src, f.x, f.yF, f.d, f.hw, {
    sharp: true, life: 0, shadow: false, ...extra,
    mv: (tt: number) => {
      const amasso = tt >= pouso && tt < pouso + 0.1 ? 1 - 0.035 * Math.sin((Math.PI * (tt - pouso)) / 0.1) : 1;
      return { dy: -queda(tt, pouso) * pxc(BANCADA), s: amasso };
    },
  });
};

// ---------- a câmera do quadro 0 ----------
// centro no ponto (512, 700) da pintura, na profundidade da balança, 35% avançada: a caixa no terço de cima, o mostrador a
// ≈ 56% da altura da tela (acima da faixa da legenda, 66–76%), a frente da bancada embaixo.
export const Z0 = 0.35 * D_BAN;
export const C0: V2 = Wc(BANCADA, 512, 700, D_BAN);
export const CAM0 = (tt: number, e?: Key[5]): Key => K(tt, C0, Z0, 0, e);

// o mostrador apagado (o do quadro 0); o capítulo que acende «4 kg» põe a sua camada POR CIMA deste
const Apagado: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "#0b1412", borderRadius: h * 0.12, boxShadow: "inset 0 0 8px rgba(0,0,0,.9)" }} />
);
export const mostrador = (extra: Partial<Layer> = {}): Layer => {
  const [x, y, w, h] = naBancada(...MOSTRADOR);
  return H((ww, hh) => <Apagado w={ww} h={hh} />, x, y, D_BAN, w, h, { sharp: true, ...extra });
};

// as camadas do quadro 0: a bancada fatiada, o mostrador apagado e a caixa alta caindo (pouso em T_POUSO0).
// No fim do filme, quem termina chama quadro0(FIM + T_POUSO0) e põe a câmera em CAM0 no último quadro.
export const quadro0 = (pouso = T_POUSO0): Layer[] => [...fatias(BANCADA), mostrador(), caixaCaindo("caixa-alta", pouso)];

// o último quadro do filme (tempo dele) e o pouso da próxima caixa que faz o último quadro sair igual ao quadro 0 avançado
// de −1/30 s: a queda continua sem quadro repetido no corte do laço
export const N_QUADROS = Math.round(FIM * 30);
export const T_ULTIMO = (N_QUADROS - 1) / 30;
export const POUSO_FIM = T_ULTIMO + 1 / 30 + T_POUSO0;
