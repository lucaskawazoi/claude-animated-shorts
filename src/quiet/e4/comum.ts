// O que os três trechos da abertura do ep. 4 compartilham: os cenários (fatiados quando as fatias existem) e onde fica o
// berço de «você» no berçário, para o plano de um trecho casar com o do outro.
import type { Layer } from "../../ponzi/motor";
import { BG, BGP } from "../kit";
import { nitido } from "../camadas";

// Distâncias das fatias p0 (fundo) … p4 (frente) de cada cenário. null = ainda sem fatias (o cenário entra como foto
// inteira, na distância D_FOTO). A fatia da FRENTE fica em D_FOTO (10) e as outras se afastam pouco: os planos nasceram com
// a foto inteira a 10 e ampliam até 3,5×; com as distâncias sugeridas em prof/<cen>-prof.json (berçário: 40 · 23 · 12 ·
// 7,8 · 6) a câmera atravessaria as fatias da frente e os berços de perto virariam um borrão no meio do quadro.
export const DS: Record<string, number[] | null> = {
  "e4-cen-corredor": null,
  // p0 parede do fundo, balcão, relógio e porta · p1 janela da esquerda, bebês E, I, J e o chão de py ≈ 395–635 · p2 bebês
  // C, D, Hh e o chão de py ≈ 590–850 · p3 bebês B, G e o chão de py ≈ 800–1020 · p4 bebês A, F e a faixa de py ≥ 967
  "e4-cen-bercario": [18, 14.5, 12.2, 10.9, 10],
  "e4-cen-teto": null,
  "e4-cen-quarto": null,
  "e4-cen-sala": null,
};
export const D_FOTO = 10;
// camadas do cenário. sharp = fatias sem desfoque (no primeiro plano depois de um mergulho, têm de bater com o portal)
export const cen = (nome: string, sharp = false): Layer[] => {
  const ds = DS[nome];
  if (!ds) return [BG(nome, D_FOTO)];
  const L = BGP("prof/" + nome, ds);
  return sharp ? nitido(L) : L;
};
// distância da fatia i de um cenário (D_FOTO enquanto não há fatias): quem pisa numa fatia fica um pouco MAIS PERTO que
// ela (fat(nome, i) - 0.05), senão some atrás da foto.
export const fat = (nome: string, i: number) => DS[nome]?.[i] ?? D_FOTO;

// O berço de «você» no berçário (e4-cen-bercario): parado no meio do corredor, o mais perto da câmera. Rodinhas no ponto
// (770, 1000) da foto, 520 px de altura na foto. Os três recortes (e4-bebe-berra / -escuta / -para) usam este lugar.
export const BERCO = { px: 770, py: 1000, hpx: 520 };
