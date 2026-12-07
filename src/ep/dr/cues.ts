// Episódio «dr» (MEP35, dom 13/12): o DR confere a corrente que vai e a que volta; se falta um tiquinho, é você.
// Caminho dos explicadores, alavanca 5 num segundo tema (casa). Fatos: videos/mep-shorts/e28-dr/FONTES.md.
import { DURATION_S, endOf, find } from "../../toy/cues";

export const T = {
  hook: 0, choque: find("antes do choque"), corta: find("a energia corta"),
  quem: find("quem cortou"), chave: find("essa chave do quadro"), dr: find("o dr"),
  confere: find("ele confere"), vai: find("que vai pro chuveiro"), volta: find("e a que volta"), iguais: find("as duas sao iguais"),
  defeito: find("com o defeito"), outro: find("outro caminho"), pessoa: find("pela pessoa"),
  faltou: find("faltou so"), trinta: find("trinta miliamperes"), mil: find("umas mil vezes"),
  centesimos: find("em centesimos"), desligou: find("ele desligou"),
  teste: find("aperta o botao") - 0.25, aperta: find("aperta o botao"), seis: find("a cada seis meses"), sobe: find("porque um dia"),
  end: DURATION_S,
};

const q = (x: number) => Math.round(x * 30) / 30;
/** corte seco a cada ângulo novo (Lucas, 03/12: «dopamina, não infantil») */
export const CUTS: number[] = [T.corta, T.quem, T.confere, T.defeito, T.pessoa, T.faltou, T.centesimos, T.aperta, T.sobe].map(q);

const S: [string, number, number, number?][] = [];
for (const c of CUTS) if (c !== q(T.sobe)) S.push(["whoosh", c - 0.22, -28]);
// cada peça soa quando age (acervo do canal); 4º campo 1 = não abaixa com a voz
S.push(["stream", 0, -24], ["stream", T.sobe, -24], ["stream", T.defeito, -24]); // a água do chuveiro
S.push(["crack", 0.28, -10, 1], ["buzz", 0.3, -18, 1]); // o raio do registro (o estalo do fim caía depois do áudio: a emenda é o do começo)
S.push(["clack", T.corta + 0.05, -6, 1], ["clack", T.desligou + 0.02, -6, 1], ["clack", T.aperta + 0.3, -6, 1]); // a alavanca do DR caindo
S.push(["stamp", T.aperta + 0.05, -10, 1]); // o dedo no botão de teste (o «click» ficava 25 dB abaixo)
S.push(["pop", T.vai, -12, 1], ["pop", T.volta, -12, 1], ["alert", T.faltou + 0.1, -16, 1]); // as pílulas; o anel acende
export const SFX = S;
/** a trilha respira nas viradas: sob «a energia corta sozinha», antes de «Com o defeito» e sob «ele desligou» */
export const BED: [number, number, number][] = [[T.corta - 0.05, endOf("corta sozinha") + 0.1, -60], [T.defeito - 0.35, T.defeito + 0.05, -60], [T.desligou - 0.05, endOf("ele desligou") + 0.25, -60]];
