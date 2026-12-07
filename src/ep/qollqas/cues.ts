// E32 — Qollqas incas (ecos-del-tiempo, Shorts). Pontos da história = palavras ditas (sem React: a mixagem lê este arquivo).
// Nenhum segundo literal: tudo sai de find()/endOf() — a voz real troca words.json. Único «zero» é o quadro zero.
import { CUTS, DURATION_S, WINS, endOf, find } from "../../toy/cues";

export const T = {
  // gancho (coberto na pós pelos 2 planos realistas; o brinquedo entra em «¿Arriba?»)
  subian: find("subian"), cerro0: find("cerro", 0), pudriera: find("pudriera"), pudrieraEnd: endOf("pudriera"),
  // 1. arriba; abajo é mais morno e úmido, o mofo chega antes, o milho estraga
  arriba1: find("arriba", 0), si: find("si arriba"), arriba2: find("arriba", 1), bien: find("bien"), arriba3: find("arriba", 2), arriba3End: endOf("arriba", 2),
  porque1: find("porque", 0), abajo1: find("abajo", 0), donde: find("donde"), tibio: find("tibio"), humedo: find("humedo"), humedoEnd: endOf("humedo"),
  elMoho: find("el moho"), moho1: find("moho", 0), llega: find("llega"), antes1: find("antes", 0), antes1End: endOf("antes", 0),
  yElMaiz: find("y el maiz", 0), maiz1: find("maiz", 0), echa: find("echa"), perder: find("perder"), perderEnd: endOf("perder"),
  // 2. não era para uma semana nem um mês: anos ruins (seca, geada)
  yNo: find("y no era"), comida2: find("comida", 1), semana: find("semana"), ni: find("ni para"), mes: find("mes"), mesEnd: endOf("mes"),
  era2: find("era para"), aguantar: find("aguantar"), anos1: find("anos", 0), malos: find("malos"), sequia: find("sequia"), sequiaEnd: endOf("sequia"),
  unaHelada: find("una helada"), helada: find("helada"), heladaEnd: endOf("helada"),
  // 3. a pergunta
  como: find("como guardas"), guardas: find("guardas"), maiz2: find("maiz", 1), anos2: find("anos", 1), sin: find("sin que"), arruine: find("arruine"), arruineEnd: endOf("arruine"),
  // 4. truque 1: o lugar (frio e vento; o mofo não chega)
  elPrimer: find("el primer"), lugar: find("lugar"), lugarEnd: endOf("lugar"), arriba4: find("arriba", 3), cerro2: find("cerro", 1), frio1: find("frio", 0), frio1End: endOf("frio", 0),
  ySopla: find("y sopla"), sopla: find("sopla"), viento1: find("viento", 0), viento1End: endOf("viento", 0), mucho2: find("mucho", 1), viento2: find("viento", 1), casi: find("casi"), siempre: find("siempre"),
  yCon: find("y con frio"), frio2: find("frio", 1), viento3: find("viento", 2), alMoho: find("al moho"), moho2: find("moho", 1), cuesta: find("cuesta"), llegar: find("llegar"), llegarEnd: endOf("llegar"),
  // 5. truque 2: a casinha respira (entra por baixo, sai por cima; a umidade vai embora)
  elSegundo: find("el segundo"), laCasita: find("la casita"), casita: find("casita"), respira: find("respira"), respiraEnd: endOf("respira"),
  unCanal: find("un canal"), canal: find("canal"), debajo: find("debajo"), piso: find("piso"), entrar: find("entrar"), aire: find("aire"), aireEnd: endOf("aire"),
  yUnHueco: find("y un hueco"), hueco: find("hueco"), techo: find("techo"), salir: find("salir"), salirEnd: endOf("salir"),
  entra: find("entra por"), abajo2: find("abajo", 1), sale: find("sale"), arriba5: find("arriba", 4), arriba5End: endOf("arriba", 4),
  asi: find("asi"), humedad: find("humedad"), adentro1: find("adentro", 0), seVa: find("se va"), va: find("va"), vaEnd: endOf("va"),
  // 6. o nome (primeira vez na tela), o vale, os dois anos
  son: find("son las"), qollqas: find("qollqas"), incas: find("incas"), incasEnd: endOf("incas"),
  solo: find("solo"), valle: find("valle"), peru: find("peru"), encontraron: find("encontraron"), dos1: find("dos mil", 0), quinientas1End: endOf("quinientas", 0),
  dos2: find("dos mil", 1), quinientas2End: endOf("quinientas", 1),
  yElMaiz2: find("y el maiz", 1), adentro2: find("adentro", 1), duraba: find("duraba"), hasta2: find("hasta", 1), dos3: find("dos", 2), anos3: find("anos", 2), anos3End: endOf("anos", 2),
  // 7. o ano ruim: a comida desce do cerro; o fecho = quadro zero
  yCuando: find("y cuando"), llegaba: find("llegaba"), anoMalo: find("ano malo"), yLaCosecha: find("y la cosecha"), cosecha: find("cosecha"), abajo3: find("abajo", 2), perdia: find("perdia"), perdiaEnd: endOf("perdia"),
  laComida: find("la comida bajaba"), bajaba: find("bajaba"), cerro3: find("cerro", 2), cerro3End: endOf("cerro", 2),
  porque2: find("porque", 1), anos4: find("anos", 3), antes2: find("antes", 1),
  end: DURATION_S,
};
export { CUTS, WINS };
const [C1, C2, C3, C4, C5, C6, C7] = CUTS;
/** cortes duros extras (começos de frase), longe dos 7 da régua */
export const XCUTS = [T.cerro0, T.arriba1, T.elMoho, T.yElMaiz, T.yNo, T.era2, T.unaHelada, T.como, T.elPrimer, T.arriba4, T.ySopla, T.elSegundo, T.yUnHueco, T.entra, T.asi, T.dos2, T.yCuando, T.yLaCosecha, T.laComida, T.porque2];

// ---- grãos do cesto que mofam um a um (mundo e mixagem): de «moho» ao fim de «antes»
export const NGRAIN = 64;
export const TMOLD = (i: number) => T.moho1 + 0.05 + ((i * 37) % NGRAIN) / NGRAIN * (T.antes1End - T.moho1 - 0.05);
/** jarros dos dias: 7 em «semana», 30 em «mes» */
export const TJAR = (i: number) => (i < 7 ? T.semana + 0.05 + i * 0.06 : T.mes + 0.02 + (i - 7) * 0.022);
/** qollqas do vale que aparecem enquanto o contador sobe (de «Solo» ao fim do 1.º «quinientas») */
export const NVQ = 84;
export const TVQ = (i: number) => (i < 9 ? -1 : T.solo + ((i - 9) / (NVQ - 9)) * (T.quinientas1End - T.solo - 0.15));

const S: [string, number, number][] = [];
for (const c of CUTS) S.push(["whoosh", c - 0.22, -12]);
for (const x of XCUTS) if (x > T.arriba1 + 0.5 && x < T.porque2) S.push(["whoosh", x - 0.2, -16]);
// quadro zero: vento em rajadas e passos na terra ANTES da voz (o gancho realista usa o mesmo som)
S.push(["wind", 0.0, -16], ["gravel", 0.25, -18], ["wind", 2.4, -18]);
// 1. o obreiro olha para cima; o vale úmido (rio, neblina); o mofo chia; o milho fica cinza
S.push(["wind", T.arriba1, -22], ["fs-steps", T.arriba1 + 0.1, -17], ["ss-rise", T.arriba3 - 0.25, -18]);
S.push(["slide", C1 + 0.1, -15], ["river", T.abajo1, -18], ["drip", T.humedo, -13]);
S.push(["vn-rot", T.moho1, -12], ["sizzle", T.llega, -16], ["squelch", T.antes1 + 0.1, -15]);
S.push(["vn-rot", T.echa, -14], ["sad", T.perder + 0.05, -19], ["thud", T.perderEnd - 0.1, -16]);
// 2. os jarros dos dias; os carimbos da seca e da geada
S.push(["pour", T.yNo + 0.1, -15]);
for (let i = 0; i < 7; i++) S.push(["pop", TJAR(i), -16]);
S.push(["ding", T.semana + 0.1, -13], ["sandfall", T.mes, -16], ["ding", T.mes + 0.1, -12], ["stamp", T.anos1 + 0.05, -10]);
S.push(["crack", T.sequia + 0.05, -11], ["stamp", T.sequia + 0.08, -12], ["ice", T.helada + 0.02, -11], ["crack", T.helada + 0.2, -15], ["stamp", T.helada + 0.08, -12]);
// 3. a pergunta: o obreiro olha o cerro
S.push(["wind", T.como, -24], ["pop", T.como + 0.05, -13], ["ss-rise", C3 + 0.05, -19]);
// 4. truque 1: subida até a crista; frio; vento forte; chuva escorre; o mofo para e some
S.push(["ss-rise", T.elPrimer + 0.2, -15], ["stamp", T.arriba4 + 0.05, -9], ["wind", T.arriba4, -17], ["ice", T.frio1 + 0.05, -16]);
S.push(["wind", T.ySopla, -12], ["wind", T.viento1 + 0.4, -14], ["wind", T.mucho2, -13], ["rain", C4, -18]);
S.push(["vn-rot", T.yCon + 0.1, -19], ["buzzer", T.cuesta + 0.1, -16], ["pop", T.llegar + 0.1, -15]);
// 5. truque 2: a casinha se monta; o ar entra pelo canal, sobe e sai pelo buraco; as gotinhas vão embora
for (let i = 0; i < 6; i++) S.push(["stone", T.elSegundo + 0.1 + i * 0.2, -19]);
S.push(["qe-rustle", T.casita - 0.1, -15], ["stamp", T.respira + 0.05, -10]);
S.push(["smoke", T.entrar, -12], ["whoosh", T.entrar + 0.05, -14], ["smoke", T.salir, -12], ["whoosh", T.salir + 0.05, -13]);
S.push(["ding", T.abajo2 + 0.05, -15], ["ding", T.arriba5 + 0.05, -14], ["wind", T.entra, -22]);
S.push(["drip", T.humedad, -11], ["drip", T.humedad + 0.35, -13], ["whoosh", T.va, -14]);
// 6. o nome; o vale com as qollqas brotando; o contador; o jarro intacto
S.push(["stamp", T.qollqas + 0.05, -8], ["ss-shimmer", T.qollqas + 0.1, -20], ["wind", C6, -22], ["ss-ffwd", T.solo, -17]);
for (let i = 9; i < NVQ; i += 6) S.push(["pop", TVQ(i), -18]);
S.push(["ding", T.quinientas1End - 0.15, -11], ["ding", T.dos2 + 0.05, -15]);
S.push(["pour", C7 + 0.1, -18], ["ss-ffwd", T.duraba, -17], ["ding", T.anos3 + 0.05, -11]);
// 7. o ano ruim: geada no campo, a colheita se perde; a fila desce com os sacos
S.push(["ice", T.anoMalo, -12], ["crack", T.anoMalo + 0.2, -15], ["crumble", T.perdia, -14], ["buzzer", T.perdia + 0.2, -18]);
S.push(["fs-steps", T.laComida, -14], ["gravel", T.laComida + 0.4, -16], ["fs-steps", T.bajaba + 0.3, -15], ["crowd", T.cerro3, -24]);
// fecho = quadro zero: o vento do último plano agendado DE TRÁS PARA FRENTE (lição do E30). wind começa a ≈ −26 dB: o último entra
// 2,45 s antes do fim, então a emenda cai no nível do quadro zero; o cascalho dos passos 1,2 s antes (cauda curta e baixa)
for (let t0 = T.end - 2.45; t0 >= T.porque2 - 2.0; t0 -= 2.4) S.push(["wind", t0, -16]);
S.push(["gravel", T.end - 1.25, -20]);
export const SFX = S;
export { C1, C2, C3, C4, C5, C6, C7 };
