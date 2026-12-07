// E31 — Basílica de Guadalupe (ecos-del-tiempo, Shorts). Pontos da história = palavras ditas (sem React: a mixagem lê este arquivo).
// Nenhum segundo literal: tudo sai de find()/endOf() — a voz real troca words.json. Único «zero» é o quadro zero.
import { CUTS, DURATION_S, WINS, endOf, find } from "../../toy/cues";

export const T = {
  // gancho (coberto na pós pelos 2 planos realistas; o brinquedo entra em «¿Por qué…»)
  caben: find("caben"), aqui: find("aqui"), medio1: find("medio", 0), medio1End: endOf("medio", 0),
  // 1. a igreja de al lado: não cabia tanta gente
  porQue: find("por que la"), hicieron: find("hicieron"), asi: find("asi"),
  porLa: find("por la iglesia"), iglesia1: find("iglesia", 0), lado1: find("lado", 0), lado1End: endOf("lado", 0),
  enEsa: find("en esa"), cabia: find("cabia"), tanta: find("tanta"), gente: find("gente"), genteEnd: endOf("gente"),
  // 2. o solo mole, a igreja que afunda chueca
  yLo: find("y lo peor"), suelo1: find("suelo", 0), blando: find("blando"), lodo: find("lodo"), lodoEnd: endOf("lodo"),
  iglesia2: find("iglesia", 1), seFue: find("se fue"), hundiendo: find("hundiendo"), chueca1: find("chueca", 0), chueca1End: endOf("chueca", 0),
  deUn: find("de un lado"), mas: find("mas abajo"), abajo1End: endOf("abajo", 0),
  // 3. a pergunta
  como: find("como haces"), miles: find("miles"), vean: find("vean"), chueca2: find("chueca", 1), chueca2End: endOf("chueca", 1),
  // 4. solução 1: redonda, carpa, o teto pendurado na torre, nada no meio
  primero: find("primero"), redonda: find("redonda"), redondaEnd: endOf("redonda"), comoUna: find("como una"), carpa: find("carpa"), gigante: find("gigante"),
  elTecho: find("el techo"), cuelga: find("cuelga"), torre: find("torre"), torreEnd: endOf("torre"), alla: find("alla"), frente1: find("frente", 0), frente1End: endOf("frente", 0),
  yEn: find("y en medio"), nada1: find("nada", 0), tape: find("tape"), nada2: find("nada", 1), nada2End: endOf("nada", 1),
  // 5. solução 2: o que todos vêm ver vai no alto, atrás do altar
  segundo: find("segundo"), arriba1: find("arriba", 0), detras: find("detras"), altar: find("altar"), altarEnd: endOf("altar"),
  arriba2: find("arriba", 1), cualquier: find("cualquier"), lugarEnd: endOf("lugar"),
  frente2: find("frente", 1), lado4: find("lado", 3), fondo: find("fondo"), fondoEnd: endOf("fondo"),
  // 6. solução 3: 344 pilotes; o solo baixa e a igreja baixa junto, pareja
  tercero: find("tercero"), abajo2: find("abajo", 1), trescientos: find("trescientos"), pilotes: find("pilotes"), especiales: find("especiales"), especialesEnd: endOf("especiales"),
  cuando: find("cuando"), baja1: find("baja", 0), baja2: find("baja", 1), pareja: find("pareja"), toda: find("toda"), juntaEnd: endOf("junta"),
  sin: find("sin quedar"), chueca3: find("chueca", 2), chueca3End: endOf("chueca", 2),
  // 7. o nome (primeira vez na tela), a imagem
  es: find("es la basilica"), basilica: find("basilica"), guadalupe: find("guadalupe"), ciudad: find("ciudad"), mexicoEnd: endOf("mexico"),
  yLoQue: find("y lo que todos"), imagen: find("imagen"), virgen: find("virgen"), virgenEnd: endOf("virgen"),
  // 8. os peregrinos; o fecho = quadro zero
  enDic: find("en diciembre"), llegaron: find("llegaron"), trece1: find("trece", 0), millones1: find("millones", 0),
  trece2: find("trece", 1), yHasta: find("y hasta"), ultimo: find("ultimo"), atras: find("atras"), verla: find("verla"), porEso: find("por eso"),
  end: DURATION_S,
};
export { CUTS, WINS };
const [C1, C2, C3, C4, C5, C6, C7] = CUTS;
/** cortes duros extras (começos de frase), longe dos 7 da régua */
export const XCUTS = [T.porQue, T.yLo, T.iglesia2, T.deUn, T.como, T.primero, T.elTecho, T.yEn, T.segundo, T.arriba2, T.tercero, T.cuando, T.es, T.yLoQue, T.enDic, T.trece2, T.yHasta];

// ---- pilotes que descem um a um (mundo, painel e mixagem): o contador vai de 1 a 344 entre «trescientos» e o fim de «especiales»
export const NPIL = 12;
export const TPIL = (i: number) => T.trescientos + i * ((T.especialesEnd - T.trescientos) / NPIL);
/** o anel de concreto se fecha no fim de «redonda» (¡CLAC!) */
export const T_RING = T.redondaEnd - 0.08;

const S: [string, number, number][] = [];
for (const c of CUTS) S.push(["whoosh", c - 0.22, -12]);
for (const x of XCUTS) if (x > T.porQue && x < T.yHasta) S.push(["whoosh", x - 0.2, -16]);
// quadro zero: murmúrio de gente sob o teto alto, ANTES da voz (o gancho realista usa o mesmo som)
S.push(["crowd", 0.0, -17], ["crowd", 2.2, -19]);
// 1. a praça, a igreja de al lado lotada; o guia sai empurrado; o medidor estoura
S.push(["crowd", T.porQue + 0.1, -24], ["ak-birds", T.porQue, -24], ["slide", T.porLa + 0.05, -16]);
S.push(["crowd", C1 + 0.05, -16], ["fs-steps", T.enEsa, -16], ["pop", T.enEsa + 0.2, -15], ["pop", T.enEsa + 0.45, -15], ["qe-boing", T.cabia + 0.08, -14], ["thud", T.cabia + 0.4, -14], ["buzzer", T.gente + 0.05, -14]);
// 2. o lodo que balança; a pedra que range e afunda; o nível ⚠
S.push(["mud", T.blando, -12], ["squelch", T.lodo + 0.05, -13], ["mud", T.lodo + 0.3, -16]);
S.push(["creak", T.seFue, -11], ["crumble", T.hundiendo + 0.1, -13], ["creak", T.chueca1, -10], ["thud", T.chueca1 + 0.12, -12], ["alert", T.chueca1 + 0.2, -17]);
S.push(["tl-wobble", T.deUn + 0.1, -17], ["slide", T.mas, -16]);
// 3. o terreno vazio, a planta na mão do guia
S.push(["crowd", T.como, -24], ["paper", T.como + 0.15, -13], ["pop", T.como + 0.1, -13], ["scroll", C3 + 0.05, -13]);
// 4. o anel se fecha ¡CLAC!; a lona; a torre sobe e a lona fica pendurada nela; o fantasma da coluna no meio leva ✖
S.push(["concrete", T.redonda, -13], ["clack", T_RING, -6], ["thud", T_RING + 0.02, -9], ["stamp", T.redonda + 0.05, -10]);
S.push(["qe-rustle", T.carpa, -12], ["ak-pole", T.cuelga, -14], ["tl-steel", T.torre, -14], ["qe-taut", T.torreEnd + 0.1, -11], ["ss-shimmer", T.alla + 0.1, -19]);
S.push(["crowd", T.yEn, -22], ["pop", T.nada1 - 0.05, -15], ["buzzer", T.nada1 + 0.15, -18], ["ding", T.nada2 + 0.05, -14]);
// 5. a moldura vazia sobe e acende; as linhas de visão acendem uma a uma
S.push(["stamp", T.arriba1 + 0.05, -10], ["ss-rise", T.arriba1 - 0.35, -16], ["chime", T.arriba1 + 0.15, -11], ["chime", T.arriba2 + 0.1, -19]);
S.push(["ding", T.frente2 + 0.05, -13], ["ding", T.lado4 + 0.05, -13], ["ding", T.fondo + 0.05, -12]);
// 6. pilotes batendo um a um; o lodo baixa; a igreja desce pareja ✔; a velha chueca ✖
for (let i = 0; i < NPIL; i++) S.push([i % 2 ? "vn-pilehit" : "sh-tamp", TPIL(i) + 0.2, -15]);
S.push(["mud", T.baja1, -14], ["slide", T.baja2, -15], ["stamp", T.pareja + 0.05, -10], ["ding", T.pareja + 0.1, -12], ["buzzer", C6 + 0.15, -19]);
// 7. o nome: carimbo + sinos (suaves, uma vez); a moldura acesa, sem festa na frase da Virgem
S.push(["stamp", T.basilica + 0.05, -8], ["bells", T.basilica + 0.15, -22], ["crowd", T.es + 0.1, -24], ["crowd", T.yLoQue, -25], ["ss-shimmer", T.imagen, -24]);
// 8. peregrinos chegando pelas ruas; o contador
S.push(["crowd", T.enDic, -19], ["fs-steps", T.enDic + 0.1, -15], ["fs-steps", T.enDic + 1.4, -16], ["ss-ffwd", T.llegaron, -17], ["ding", T.trece1 + 0.05, -11]);
// fecho = quadro zero: o murmúrio do último plano agendado DE TRÁS PARA FRENTE (lição do E30). O crowd começa a ≈ −35 dB e só
// volta a esse nível 2,45 s depois do início: o último entra 2,45 s antes do fim, então a emenda cai no nível do quadro zero
for (let t0 = T.end - 2.45; t0 >= T.trece2 - 0.1; t0 -= 2.2) S.push(["crowd", t0, -17]);
export const SFX = S;
export { C1, C2, C3, C4, C5, C6, C7 };
