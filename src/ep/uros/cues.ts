// E33 — Islas de los Uros (ecos-del-tiempo, Shorts). Pontos da história = palavras ditas (sem React: a mixagem lê este arquivo).
// Nenhum segundo literal: tudo sai de find()/endOf() — a voz real troca words.json. Único «zero» é o quadro zero.
import { CUTS, DURATION_S, WINS, endOf, find } from "../../toy/cues";

export const T = {
  // gancho (coberto na pós pelos 2 planos realistas; o brinquedo entra em «¿Su isla?»)
  isla0: find("isla", 0), pudriendoEnd: endOf("pudriendo"),
  // 1. a ilha não é de terra: é de pasto, e flutua; embaixo, na água, o pasto apodrece
  su2: find("su isla", 1), si: find("si no es"), no1: find("no es de tierra"), tierra: find("tierra"), tierraEnd: endOf("tierra"),
  esDePasto: find("es de pasto"), pasto1: find("pasto", 1), yFlota: find("y flota"), flota: find("flota"), flotaEnd: endOf("flota"),
  abajo1: find("abajo", 1), agua: find("agua"), esePasto2: find("ese pasto", 0), pudre1: find("pudre", 0), pudre1End: endOf("pudre", 0),
  sinParar: find("sin parar"), pararEnd: endOf("parar"),
  // 2. a pergunta
  como1: find("como vive"), familia: find("familia"), encima1: find("encima", 0), piso1: find("piso", 1), pudre2: find("pudre", 1),
  sinH: find("sin hundirse"), hundirse: find("hundirse"), hundirseEnd: endOf("hundirse"),
  // 3. a base: blocos de raízes enredadas de 1–2 m que boiam sozinhos; cortam e amarram
  laBase: find("la base"), base: find("base"), bloques: find("bloques"), raices: find("raices"), pasto3: find("pasto", 3),
  todas: find("todas"), enredadas: find("enredadas"), enredadasEnd: endOf("enredadas"), uno: find("uno"), metros: find("metros"), grueso: find("grueso"), gruesoEnd: endOf("grueso"),
  flotan: find("flotan"), solitos: find("solitos"), comoCorcho: find("como un corcho"), corcho: find("corcho"), corchoEnd: endOf("corcho"),
  losCortan: find("los cortan"), cortan: find("cortan"), cortanEnd: endOf("cortan"), yLosAtan: find("y los atan"), atan: find("atan"), unos: find("unos"), otros: find("otros"), otrosEnd: endOf("otros"),
  // 4. a âncora: cordas até estacas no fundo; senão a ilha vai embora
  elAncla: find("el ancla"), ancla1: find("ancla", 0), sogas: find("sogas"), largas: find("largas"), estacas: find("estacas"), clavadas: find("clavadas"), clavadasEnd: endOf("clavadas"),
  fondo: find("fondo"), lago1End: endOf("lago", 0),
  siNo: find("si no la"), isla2: find("isla", 2), seVa: find("se va"), va: find("va"), flotando: find("flotando"), flotandoEnd: endOf("flotando"),
  // 5. o piso: camadas cruzadas; a de baixo apodrece, a cada poucas semanas ou meses uma nova em cima
  elPiso: find("el piso", 0), piso2: find("piso", 2), capas1: find("capas", 0), capas2: find("capas", 1), pasto4: find("pasto", 4), cortado: find("cortado"), entrelazado: find("entrelazado"),
  lo: find("lo de abajo"), abajo2: find("abajo", 2), pudre3: find("pudre", 2), pudre3End: endOf("pudre", 2),
  yCada: find("y cada"), semanas: find("semanas"), meses: find("meses"), mesesEnd: endOf("meses"), lePonen1: find("le ponen", 0), capaNueva: find("capa nueva"), nueva: find("nueva"), nuevaEnd: endOf("nueva"),
  sePudre4: find("se pudre", 3), pudre4: find("pudre", 3), abajo3: find("abajo", 3), abajo3End: endOf("abajo", 3), yCrece: find("y crece"), crece: find("crece"), arriba: find("arriba"), arribaEnd: endOf("arriba"),
  // 6. o nome (primeira vez na tela), o povo, o lago, as cem ilhas
  ese3: find("ese pasto se llama"), llama: find("llama"), totora: find("totora"), totoraEnd: endOf("totora"),
  yEllos: find("y ellos"), uros: find("uros"), titicaca: find("titicaca"), peru1: find("peru", 0), peru1End: endOf("peru", 0),
  cerca: find("cerca"), cien: find("cien"), cienEnd: endOf("cien"), asiEnd: endOf("asi"),
  // 7. a piada: sem âncora, deita no Peru e acorda na Bolívia
  comoBromean: find("como bromean"), sinAncla: find("sin ancla"), ancla2: find("ancla", 1), acuestas: find("acuestas"), peru2: find("peru", 1), peru2End: endOf("peru", 1),
  yTe: find("y te despiertas"), despiertas: find("despiertas"), bolivia: find("bolivia"), boliviaEnd: endOf("bolivia"),
  // 8. o fecho: põem outro piso por cima, uma e outra vez; e hoje é a vez dela (= quadro zero)
  porEso: find("por eso"), nadie: find("nadie"), piso3: find("piso", 3), lePonen2: find("le ponen", 1), encima2: find("encima", 1), unaYOtra: find("una y otra"), otra: find("otra"), vezEnd: endOf("vez"),
  yHoy: find("y hoy"), hoy: find("hoy"), ella: find("ella"),
  end: DURATION_S,
};
export { CUTS, WINS };
const [C1, C2, C3, C4, C5, C6, C7] = CUTS;
/** cortes duros extras (começos de frase), longe dos 7 da régua */
export const XCUTS = [T.isla0, T.su2, T.abajo1, T.laBase, T.flotan, T.losCortan, T.siNo, T.lo, T.sePudre4, T.ese3, T.cerca, T.porEso, T.yHoy];

// ---- camadas do piso no corte (mundo e mixagem): caem cruzadas, uma em cada palavra de «capas y capas de pasto cortado, entrelazado»
export const TLAYER = [T.capas1, T.capas2, T.pasto4, T.cortado, T.entrelazado];
/** camadas novas do fecho («le ponen otro encima, una y otra vez») */
export const TNEW = [T.piso3, T.encima2, T.unaYOtra, T.otra];
/** golpes nas estacas (o fundo do lago): três por estaca, de «estacas» ao fim de «clavadas» */
export const THIT = (i: number) => T.estacas + 0.12 + i * ((T.clavadasEnd - T.estacas - 0.1) / 5);
/** ilhazinhas do lago que aparecem enquanto o contador sobe (de «cerca» ao fim de «cien») */
export const NISL = 64;
export const TISL = (i: number) => (i < 6 ? -1 : T.cerca + ((i - 6) / (NISL - 6)) * (T.cienEnd - T.cerca - 0.12));

const S: [string, number, number][] = [];
for (const c of CUTS) S.push(["whoosh", c - 0.22, -12]);
for (const x of XCUTS) if (x > T.su2 + 0.5 && x < T.yHoy) S.push(["whoosh", x - 0.2, -16]);
// quadro zero: vento e água batendo na borda ANTES da voz; o capim jogado cai («fwump») e o piso range (o gancho realista usa o mesmo som)
S.push(["wind", 0.0, -16], ["waves", 0.1, -18], ["sandfall", 0.3, -15], ["creak", 0.9, -21], ["wind", 2.4, -18], ["waves", 2.5, -19]);
// 1. a ilha boia; ✖ na terra; o capim; balança em «flota»; embaixo o pasto apodrece com bolhas
S.push(["waves", T.su2, -18], ["wind", T.su2 + 0.4, -24]);
S.push(["buzzer", T.tierra + 0.25, -17], ["qe-rustle", T.pasto1, -14], ["vn-glub", T.flota + 0.05, -14], ["waves", T.flota + 0.2, -16]);
S.push(["vn-bubbles", T.agua, -16], ["alert", T.pudre1, -15], ["vn-rot", T.pudre1, -12], ["sizzle", T.pudre1 + 0.25, -18], ["bubble", T.sinParar, -15], ["drain", T.sinParar + 0.1, -20]);
// 2. a pergunta: a família, a panela, o piso range; ¿TÚ QUÉ CREES?
S.push(["fire", T.como1, -25], ["pop", T.como1 + 0.05, -13], ["creak", T.piso1, -17], ["vn-glub", T.hundirse, -15], ["waves", T.hundirse + 0.2, -19]);
// 3. a base: carimbo; o bloco sobe; régua; afunda e volta como uma rolha; serrote; nós de corda
S.push(["stamp", T.base + 0.05, -10], ["vn-bubbles", T.laBase + 0.2, -22]);
S.push(["ss-rise", T.enredadas - 0.1, -17], ["qe-twist", T.enredadas, -18], ["ding", T.metros + 0.05, -14], ["bubble", T.gruesoEnd - 0.1, -16]);
S.push(["vn-squish", T.flotan + 0.15, -16], ["bubble", T.solitos + 0.3, -12], ["qe-boing", T.solitos + 0.35, -18], ["pop", T.corcho + 0.05, -14], ["waves", T.corcho, -20]);
S.push(["sg-saw", T.cortan - 0.05, -11], ["crack", T.cortanEnd - 0.05, -16], ["vn-rope", T.atan - 0.05, -14], ["sh-click", T.unos + 0.1, -12], ["sh-click", T.otros + 0.05, -12], ["qe-taut", T.otrosEnd, -15]);
// 4. a âncora: carimbo; cordas descem; estacas no lodo (três golpes cada, lama); a corda se solta, vento, ⏪, a corda segura
S.push(["stamp", T.ancla1 + 0.05, -10], ["vn-rope", T.ancla1 + 0.25, -15], ["vn-glub", T.sogas, -19]);
for (let i = 0; i < 6; i++) S.push(["vn-pilehit", THIT(i), -12 - (i % 3)], ["mud", THIT(i) + 0.02, -19]);
S.push(["qe-slip", T.seVa, -12], ["alert", T.seVa + 0.05, -15], ["wind", T.va, -12], ["waves", T.flotando, -18], ["rewind", T.flotandoEnd - 0.1, -12], ["qe-taut", T.flotandoEnd + 0.35, -14], ["ding", T.flotandoEnd + 0.5, -15]);
// 5. o piso: camadas caem («fwump»); carimbo; a de baixo apodrece; calendário; camada nova; segunda volta
S.push(["stamp", C5 + 0.05, -10]);
for (const a of TLAYER) S.push(["sandfall", a + 0.1, -14]);
S.push(["creak", T.entrelazado + 0.3, -20], ["vn-rot", T.pudre3, -12], ["drain", T.pudre3 + 0.15, -16], ["bubble", T.abajo2, -18]);
S.push(["paper", T.semanas - 0.05, -14], ["paper", T.semanas + 0.2, -16], ["paper", T.meses - 0.05, -14], ["paper", T.meses + 0.2, -16]);
S.push(["sandfall", T.nueva - 0.15, -12], ["ding", T.nuevaEnd - 0.1, -15]);
S.push(["vn-rot", T.pudre4, -14], ["drain", T.abajo3, -17], ["sandfall", T.arriba - 0.1, -12], ["ding", T.arribaEnd - 0.05, -12]);
// 6. a totora viva na água; carimbos; o lago com as ilhas; o contador
S.push(["qe-rustle", T.ese3 + 0.1, -16], ["waves", T.ese3, -20], ["stamp", T.totora + 0.05, -8], ["ss-shimmer", T.totora + 0.1, -20]);
S.push(["waves", C6, -20], ["stamp", T.uros + 0.05, -10], ["stamp", T.titicaca + 0.05, -12], ["ss-ffwd", T.cerca, -17]);
for (let i = 6; i < NISL; i += 6) S.push(["pop", TISL(i), -18]);
S.push(["ding", T.cienEnd - 0.1, -11], ["wind", T.comoBromean, -22]);
// 7. a piada: noite, a ilha sem corda desliza sobre a linha; amanhece, a porta abre, espanto
S.push(["waves", C7 + 0.1, -22], ["slide", T.acuestas, -18], ["wind", T.peru2, -22]);
S.push(["sh-sunrise", T.yTe - 0.1, -18], ["creak", T.despiertas - 0.5, -14], ["ding", T.despiertas + 0.3, -16], ["ak-birds", T.despiertas + 0.4, -20], ["qe-boing", T.bolivia + 0.05, -15]);
// 8. o fecho: camadas novas caem uma e outra vez
for (const a of TNEW) S.push(["sandfall", a + 0.05, -14]);
// fecho = quadro zero: vento e água do último plano agendados DE TRÁS PARA FRENTE (lição do E30): o último entra 2,45 s antes do fim,
// então a emenda cai no nível do quadro zero; o farfalhar da braçada de capim jogada 0,7 s antes do fim
for (let t0 = T.end - 2.45; t0 >= T.porEso - 2.0; t0 -= 2.4) S.push(["wind", t0, -16]);
for (let t0 = T.end - 2.35; t0 >= T.yHoy - 1.0; t0 -= 2.4) S.push(["waves", t0, -19]);
S.push(["qe-rustle", T.end - 0.7, -17]);
export const SFX = S;
export { C1, C2, C3, C4, C5, C6, C7 };
