// E25 — Chinampas (ecos-del-tiempo, Shorts). Pontos da história = palavras ditas (sem React: a mixagem lê este arquivo).
// Nenhum segundo literal (salvo o quadro zero antes da voz): tudo sai de find()/endOf() — a voz real troca words.json.
import { CUTS, DURATION_S, WINS, endOf, find } from "../../toy/cues";

export const T = {
  // abertura: a pá despeja lodo no quadrado de juncos; gancho escrito até o fim de «lago»
  hombre: find("este hombre"), fabrica: find("fabrica tierra"), tierraEnd: endOf("fabrica tierra"), medio: find("en medio"), lagoEnd: endOf("de un lago"),
  // o lago é raso; estacas; cerca
  aqui: find("aqui el lago"), profundo: find("poco profundo"), clava: find("clava estacas"), estacas: find("estacas"), fondo1: find("en el fondo"),
  entre: find("entre ellas"), teje: find("teje"), ramas: find("de ramas"), ramasEnd: endOf("de ramas"),
  // a seção: lodo e plantas, a cerca segura, camada sobre camada, a terra sai da água
  adentro: find("adentro"), lodo: find("echa lodo"), plantas: find("plantas del agua"), aguanta: find("la cerca lo aguanta"), aguantaEnd: endOf("la cerca lo aguanta"),
  capa: find("capa sobre capa"), sale: find("sale del agua"), saleEnd: endOf("sale del agua"),
  // a água come as orilhas; a pergunta
  pero: find("pero el agua"), orillas: find("las orillas", 0), orillasEnd: endOf("las orillas", 0), como: find("como se queda"), lugarEnd: endOf("en su lugar"),
  // árvores e raízes
  arb: find("con arboles"), plantan: find("plantan"), altos: find("arboles altos"), fila: find("en fila"), filaEnd: endOf("en fila"),
  raices: find("sus raices"), bajan: find("bajan"), enredan: find("se enredan"), sujetan: find("sujetan"), tierra2End: endOf("sujetan la tierra"),
  // o canal, o lodo novo, as colheitas
  canal: find("el agua del canal"), mant: find("la mantiene"), abajo: endOf("desde abajo"), sacan: find("sacan lodo"), echan: find("lo echan"), tnueva: find("tierra nueva"), tnuevaEnd: endOf("tierra nueva"),
  maiz: find("maiz"), frijol: find("frijol"), flores: find("flores", 0), varias: find("varias cosechas"), ano: endOf("al ano"), maquina: find("sola maquina"),
  // miles, canais, canoas, a cidade
  asi: find("asi hicieron"), miles: find("miles"), canales: find("canales"), canoa: find("en canoa"), llevaban: find("llevaban"), ciudad: find("a una ciudad"), cityEnd: endOf("en el agua"),
  // o livro, o carimbo, as raízes presas
  durante: find("durante siglos"), jardines: find("jardines flotantes"), freeze: endOf("jardines flotantes"), pnf: find("pero no flotan"), pnfEnd: endOf("pero no flotan"), sujetas: find("sujetas al fondo"), fondoEnd: endOf("sujetas al fondo"),
  siguen: find("y siguen"), paseaste: find("si paseaste"), trajinera: find("trajinera"), xochi: find("xochimilco"), todas: find("y todas"),
  end: DURATION_S,
};
export { CUTS, WINS };
const [C1, C2, C3, C4, C5, C6, C7] = CUTS;

/** cortes duros extras (um a cada 4–5 s), cada um longe dos 7 da régua */
export const XCUTS = [T.aqui, T.adentro, T.pero, T.arb, T.plantan, T.raices, T.mant, T.sacan, T.maiz, T.varias, T.asi, T.durante, T.sujetas, T.siguen, T.xochi, T.todas];

const S: [string, number, number][] = [];
for (const c of CUTS) S.push(["whoosh", c - 0.22, -12]);
for (const x of XCUTS) S.push(["whoosh", x - 0.2, -16]);
// quadro zero: a pá e o lodo ENTRAM em t=0 (a mixagem os põe antes da voz)
S.push(["squelch", 0.0, -7], ["splash", 0.08, -12], ["vn-squish", 0.5, -12], ["pop", T.tierraEnd + 0.1, -12]);
// estacas (uma por batida, o instante vem do plano), cerca trançada
S.push(["pop", T.aqui + 0.1, -13], ["vn-pilehit", T.clava + 0.0, -8], ["vn-pilehit", T.clava + 0.19, -8], ["vn-pilehit", T.clava + 0.38, -8], ["vn-pilehit", T.clava + 0.57, -8], ["vn-pilehit", T.clava + 0.76, -8], ["vn-pilehit", T.clava + 0.95, -8]);
S.push(["qe-weave", T.entre + 0.05, -9], ["qe-rustle", T.teje + 0.35, -11], ["qe-rustle", T.teje + 0.85, -12], ["ding", T.ramasEnd + 0.05, -12]);
// a seção: lodo, plantas, a cerca aguenta, camadas, a terra sai
S.push(["splash", T.lodo - 0.05, -9], ["vn-squish", T.lodo + 0.12, -9], ["squelch", T.plantas + 0.05, -10], ["thud", T.aguanta + 0.12, -9], ["creak", T.aguanta + 0.2, -12]);
S.push(["vn-squish", T.capa, -10], ["vn-glub", T.capa + 0.37, -11], ["vn-squish", T.capa + 0.65, -10], ["vn-glub", T.capa + 1.2, -11], ["vn-squish", T.capa + 1.75, -10], ["ss-rise", T.sale - 0.1, -12], ["splash", T.saleEnd - 0.12, -9], ["ding", T.saleEnd - 0.02, -10]);
// a água come a borda ✖
S.push(["waves", T.pero, -12], ["crumble", T.orillasEnd - 0.2, -11], ["splash", T.orillasEnd - 0.05, -10], ["buzzer", T.orillasEnd + 0.1, -14], ["pop", T.como + 0.05, -12], ["ss-rise", T.como + 0.25, -13]);
// árvores, raízes
S.push(["pop", T.arb + 0.1, -11], ["vn-squish", T.arb + 0.3, -10], ["pop", T.plantan + 0.0, -11], ["pop", T.altos + 0.1, -11], ["pop", T.fila - 0.2, -11], ["pop", T.fila + 0.1, -11]);
S.push(["creak", T.bajan, -9], ["creak", T.enredan + 0.1, -10], ["vn-rope", T.enredan + 0.2, -12], ["thud", T.sujetan + 0.1, -9], ["stamp", T.tierra2End + 0.05, -8], ["fanfare", T.tierra2End + 0.1, -16]);
// o canal sobe, o lodo novo, as colheitas
S.push(["stream", T.canal, -16], ["pop", T.canal + 0.5, -13], ["pop", T.canal + 1.0, -13], ["dig", T.sacan + 0.15, -9], ["vn-squish", T.sacan + 0.55, -10], ["splash", T.sacan + 0.35, -13], ["vn-squish", T.tnueva - 0.05, -9], ["squelch", T.tnueva + 0.1, -11]);
S.push(["pop", T.maiz + 0.05, -11], ["pop", T.frijol + 0.05, -11], ["pop", T.flores + 0.05, -11], ["pop", T.varias + 0.05, -11], ["ding", T.maiz + 0.35, -13], ["ding", T.frijol + 0.35, -12], ["ding", T.flores + 0.35, -11], ["ding", T.varias + 0.35, -10], ["stamp", T.maquina + 0.5, -8], ["ding", T.maquina + 0.55, -10]);
// miles, canoas, a cidade
S.push(["ss-rise", T.asi, -13], ["pop", T.miles + 0.05, -11], ["stream", T.canales, -17], ["splash", T.llevaban + 0.3, -15], ["splash", T.llevaban + 1.1, -16], ["chime", T.ciudad + 0.1, -12]);
// o livro; o silêncio seco; ✖; a seção presa ao fundo
S.push(["thud", T.durante + 0.25, -9], ["paper", T.durante + 0.45, -11], ["paper", T.jardines - 0.2, -12], ["pop", T.jardines + 0.2, -12]);
S.push(["stamp", T.freeze + 0.1, -6], ["buzzer", T.freeze + 0.16, -14], ["ss-rise", T.sujetas - 0.2, -12], ["thud", T.sujetas + 0.2, -10], ["creak", T.sujetas + 0.45, -11]);
S.push(["stream", T.siguen, -16], ["splash", T.siguen + 0.5, -15], ["pop", T.siguen + 0.1, -12], ["chime", T.paseaste + 0.1, -11], ["splash", T.xochi + 0.1, -15]);
// o último compasso leva ao chiado do quadro zero
S.push(["squelch", T.todas + 0.6, -14]);
export const SFX = S;
export { C1, C2, C3, C4, C5, C6, C7 };
