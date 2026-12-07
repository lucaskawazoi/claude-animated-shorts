// Episódio «dr» (MEP35, dom 13/12): o DR confere a corrente que vai e a que volta; se falta um tiquinho, é você.
// Caminho dos explicadores, alavanca 5 num segundo tema (casa). Fatos: videos/mep-shorts/e28-dr/FONTES.md.
import { DURATION_S, endOf, find } from "../../toy/cues";

export const T = {
  hook: 0, toque: find("encosta") + 0.2, choque: find("antes do choque"), grave: find("ficar grave"), corta: find("a energia corta"), cortaW: find("corta sozinha"),
  quem: find("quem cortou"), chave: find("essa chave do quadro"), botao: find("um botao de teste"), dr: find("o dr"),
  confere: find("ele confere"), vai: find("que vai pro chuveiro"), volta: find("volta") /* a palavra, não o «e a que» (crítico 4: a pílula vinha 0,3 s antes) */, iguais: find("as duas sao iguais"),
  defeito: find("com o defeito"), outro: find("outro caminho"), pessoa: find("pela pessoa"),
  faltou: find("faltou so"), tiquinho: find("um tiquinho"), naVolta: find("na volta"), trinta: find("trinta miliamperes"), mil: find("umas mil vezes"),
  centesimos: find("em centesimos"), desligou: find("ele desligou"),
  teste: find("aperta o botao") - 0.25, aperta: find("aperta o botao"), seis: find("a cada seis meses"), tem: find("ele tem que"), sobe: find("porque um dia"),
  end: DURATION_S,
};

const q = (x: number) => Math.ceil(x * 30 - 1e-6) / 30; // o 1º quadro do plano novo (com round, o pulo do painel vinha 1 quadro antes do corte: crítico 3)
/** corte seco a cada ângulo novo (Lucas, 03/12: «dopamina, não infantil») */
export const CUTS: number[] = [T.corta, T.quem, T.botao, T.confere, T.iguais, T.defeito, T.pessoa, T.faltou, T.trinta, T.mil, T.centesimos, T.aperta, T.tem, T.sobe].map(q); // crítico 1: planos de 4,5 s parados ganharam corte

const S: [string, number, number, number?][] = [];
for (const c of CUTS) if (c !== q(T.sobe)) S.push(["whoosh", c - 0.22, -28]);
// cada peça soa quando age (acervo do canal); 4º campo 1 = não abaixa com a voz
S.push(["stream", 0, -24], ["stream", T.sobe, -24], ["stream", T.defeito, -24]); // a água do chuveiro
S.push(["crack", T.toque + 0.19, -10, 1], ["buzz", T.toque + 0.21, -18, 1], /* o 1º clarão visível (o punho tapa o de T.toque): crítico 4 */ ["crack", T.choque, -14, 1], ["crack", T.grave, -12, 1], ["crack", T.outro, -16, 1]); // o raio e o choque crescendo até o corte (crítico 1); a faísca de «outro caminho»
S.push(["clack", T.cortaW, -6, 1], ["clack", T.desligou + 0.02, -6, 1], ["clack", T.aperta + 0.3, -6, 1]); // a alavanca do DR caindo (no gancho, na palavra «corta»)
S.push(["stamp", T.aperta + 0.12, -10, 1]); // o dedo no botão de teste (o «click» ficava 25 dB abaixo)
for (const x of [T.chave, T.botao, T.vai, T.volta, T.tiquinho, T.trinta, T.mil + 0.05, T.mil + 0.4, T.seis]) S.push(["pop", x + 0.17, -12, 1]); // as pílulas e os destaques (o pop vinha 0,18 s antes)
S.push(["alert", T.naVolta + 0.05, -21, 1]); // −16 deixava «volta» só 3 dB acima (crítico 5) // o anel acende
export const SFX = S;
/** a trilha respira nas viradas: sob «a energia corta sozinha», antes de «Com o defeito» e sob «ele desligou» */
export const BED: [number, number, number][] = [[T.corta - 0.05, endOf("corta sozinha") + 0.1, -60], [T.defeito - 0.35, T.defeito + 0.05, -60], [T.desligou - 0.05, endOf("ele desligou") + 0.25, -60]];
