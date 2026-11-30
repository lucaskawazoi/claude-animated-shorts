// E24 — Nixtamal (ecos-del-tiempo, Shorts), roteiro final. Pontos da história = palavras ditas (sem React: a mixagem lê este arquivo).
// Nenhum segundo literal: tudo sai de find()/endOf() — a voz real troca words.json (âncoras curtas e distintas: texto novo quebra uma só, em voz alta).
import { CUTS, DURATION_S, WINS, endOf, find } from "../../toy/cues";

export const T = {
  // abertura: quadro zero (o camponês tonto) → o taco da cozinheira; a frase do gancho escrita na tela até o fim de «días»
  mexico: find("y mexico"), maiz0: find("el maiz"), volvio: find("volvio loca"), europa0: find("europa", 0), europa0End: endOf("europa", 0), dias: endOf("todos los dias"),
  // «Es el mismo grano.» e o preço numa pessoa
  grano: find("es el mismo grano"), granoW: find("grano"), pero: find("pero en europa"), europa1: find("europa", 1), pobres: find("campesinos pobres"), vivian: find("vivian de maiz"),
  norte: find("en el norte"), manana: find("manana"), noche: find("y noche"),
  enferm: find("y enfermaban"), piel: find("la piel"), razon: find("la razon"), morian: find("y morian"),
  solo: find("solo en italia"), cien: find("cien mil"),
  // os palpites errados
  medicos: find("los medicos"), podrido: find("podrido"), podEnd: endOf("podrido"), infec: find("infeccion"), infEnd: endOf("infeccion"),
  casi: find("casi dos siglos"), probar: find("nadie pudo"),
  // a pergunta
  mientras: find("mientras tanto"), casi2: find("casi nadie"), mex2: find("en mexico"), porque: find("por que"),
  // a receita
  paso: find("por un paso"), receta: find("receta"), copio: endOf("copio"), nunca: find("nunca copio"), europa: find("europa nunca"), antes: find("antes de moler"), noche2: find("toda la noche"), cal: find("cal", 0),
  // a vitamina presa
  parece: find("parece poca"), vit: find("una vitamina"), encerr: find("encerrada", 0), cuerpo: find("el cuerpo"), sacarla: find("sacarla"),
  lacal: find("la cal la libera"), libera: find("libera"), sincal: find("sin cal", 0), encerr2: find("encerrada", 1), quien: find("y quien"), enferma: find("enferma"),
  // nem o México sabia; a tortilha; o feijão
  mejor: find("y lo mejor"), sabian: find("lo sabian"), echaban: find("le echaban"), sincal2: find("sin cal", 1), tort: find("la tortilla"), rompe: find("se rompe"),
  querian: find("querian una buena"), frijoles: find("con frijoles"), proteg: find("se protegieron"), saberlo: find("sin saberlo"),
  // 1937 e a avó
  ciencia: find("la ciencia"), vit2: find("esa vitamina"), m1937: find("mil novecientos"), siete: endOf("siete"),
  tu: find("tu abuela"), liber: find("liberandola"), suya0: find("y la suya", 0), suya1: find("y la suya", 1), mas: find("mas de tres"), tres: find("tres mil"), mil: find("mil", 2), anos: find("anos"),
  poreso: find("por eso"), end: DURATION_S,
};
export { CUTS, WINS };
const [C1, C2, C3, C4, C5, C6, C7] = CUTS;

/** cortes duros extras: o início de cada plano que não é um dos 7 da régua (a mesma lista de tempos que o episode.tsx usa nos planos) */
export const XCUTS = [T.mexico, T.grano, T.pero, T.morian, T.medicos, T.infec - 0.1, T.mientras, T.casi2, T.paso, T.europa, T.copio, T.noche2, T.parece, T.encerr, T.lacal, T.sincal, T.quien, T.mejor,
  T.tort - 0.2, T.querian, T.frijoles, T.ciencia, T.tu, T.suya0, T.poreso];

const S: [string, number, number][] = [];
for (const c of CUTS) S.push(["whoosh", c - 0.22, -12]);
for (const x of XCUTS) S.push(["whoosh", x - 0.2, -16]);
// quadro zero: a colherada e o gole ENTRAM em t=0 (a mixagem os põe antes da voz); o taco no corte
S.push(["squelch", 0.0, -7], ["vn-squish", 0.06, -12], ["vn-glub", 0.5, -11], ["pop", T.mexico + 0.35, -13]);
// o mesmo grão, a polenta, o preço numa pessoa
S.push(["pop", T.grano + 0.2, -12], ["ding", T.grano + 0.5, -11], ["sh-click", T.manana, -13], ["wind", T.noche - 0.1, -18], ["chime", T.noche + 0.1, -12]);
S.push(["sink", T.piel + 0.05, -12], ["sink", T.razon + 0.05, -12], ["thud", T.morian + 0.15, -11], ["pop", T.cien - 0.05, -12], ["coins", T.cien + 0.1, -14], ["ding", T.cien + 0.55, -10]);
// os palpites errados ✖ (o buzzer cai no instante do ✖)
S.push(["pop", T.podrido - 0.1, -12], ["buzzer", T.podEnd + 0.08, -14], ["pop", T.infec - 0.1, -12], ["buzzer", T.infEnd + 0.08, -14], ["sad", T.probar + 0.5, -16]);
// a pergunta e a família
S.push(["pop", T.mientras + 0.1, -13], ["chime", T.mex2, -11], ["pop", T.porque - 0.05, -12], ["ss-rise", T.porque, -12]);
// a receita: a pedra cai na água em «antes», a água amarela, a noite
S.push(["pop", T.paso + 0.1, -12], ["pop", T.receta + 0.05, -12], ["pop", T.receta + 0.45, -12], ["slide", T.europa + 0.1, -13], ["buzzer", T.europa + 0.3, -14]);
S.push(["stone", T.antes + 0.02, -7], ["splash", T.antes + 0.22, -9], ["sizzle", T.antes + 0.3, -10], ["bubble", T.antes + 0.9, -16]);
S.push(["wind", T.noche2, -20], ["vn-bubbles", T.noche2 + 0.4, -13], ["slide", T.cal - 0.15, -12], ["ding", T.cal + 0.05, -9], ["ss-shimmer", T.cal + 0.2, -11], ["chime", T.cal + 0.45, -9]);
// a vitamina presa: o cadeado fecha, o corpo puxa ✖, a cal abre
S.push(["pop", T.vit, -13], ["sh-click", T.encerr - 0.05, -9], ["thud", T.encerr + 0.1, -12], ["drag", T.cuerpo + 0.1, -13], ["buzzer", T.sacarla + 0.3, -14]);
S.push(["ss-rise", T.lacal, -11], ["giro", T.libera - 0.1, -9], ["sh-click", T.libera + 0.1, -9], ["ding", T.libera + 0.35, -9], ["stamp", T.libera + 0.2, -8], ["fanfare", T.libera + 0.4, -15], ["ss-shimmer", T.libera + 0.5, -11]);
S.push(["stone", T.sincal + 0.05, -10], ["drag", T.sincal + 0.25, -12], ["sandfall", T.sincal + 0.6, -15], ["sh-click", T.encerr2, -12], ["buzzer", T.encerr2 + 0.55, -14], ["sad", T.quien + 0.3, -16], ["sink", T.enferma, -13]);
// nem o México sabia; a tortilha quebra ✖; dobra; o feijão e o selo
S.push(["pop", T.mejor + 0.1, -13], ["pop", T.sabian, -12], ["slide", T.echaban + 0.1, -13], ["sandfall", T.echaban + 0.4, -17]);
S.push(["slide", T.tort - 0.1, -13], ["crack", T.rompe - 0.05, -9], ["crumble", T.rompe + 0.05, -12], ["buzzer", T.rompe + 0.1, -14]);
S.push(["ss-rise", T.querian + 0.1, -11], ["pop", T.querian + 0.5, -12], ["ss-shimmer", T.querian + 0.9, -12], ["squelch", T.frijoles + 0.15, -12], ["pop", T.proteg + 0.1, -11], ["ding", T.proteg + 0.15, -10], ["chime", T.proteg + 0.3, -10]);
// 1937: o frasco
S.push(["glass", T.vit2 - 0.2, -12], ["bubble", T.vit2 + 0.2, -14], ["ding", T.m1937 + 0.1, -10], ["ss-shimmer", T.siete - 0.1, -12]);
// a avó: cada «Y la suya» volta no tempo; o contador
S.push(["pop", T.tu + 0.1, -12], ["rewind", T.suya0 - 0.05, -13], ["pop", T.suya0 + 0.1, -12], ["rewind", T.suya1 - 0.05, -13], ["pop", T.suya1 + 0.1, -12], ["ss-rise", T.mas, -11], ["pop", T.mas + 0.2, -12], ["ding", T.tres + 0.5, -10], ["chime", T.anos, -9]);
// o último compasso leva ao chiado do quadro zero
S.push(["bubble", T.poreso, -18]);
export const SFX = S;
export { C1, C2, C3, C4, C5, C6, C7 };
