// E30 — Cancún (ecos-del-tiempo, Shorts). Pontos da história = palavras ditas (sem React: a mixagem lê este arquivo).
// Nenhum segundo literal: tudo sai de find()/endOf() — a voz real troca words.json. Único «zero» é o quadro zero.
import { CUTS, DURATION_S, WINS, endOf, find } from "../../toy/cues";

export const T = {
  // gancho (coberto na pós pelos 2 planos realistas)
  cocos: find("cocos"), compu1: find("computadora", 0), escogio: find("escogio"), escogioEnd: endOf("escogio"),
  // 1. a computadora só fez as contas; o equipe do banco revisa praias
  bueno: find("bueno"), compu2: find("computadora", 1), cuentas: find("cuentas"), cuentasEnd: endOf("cuentas"),
  datos: find("los datos"), equipo: find("equipo"), banco: find("banco"), bancoEnd: endOf("banco"),
  dos: find("dos anos"), anos: find("anos"), playas: find("playas", 0), unaPor: find("una por una"), unaPorEnd: endOf("una por una"),
  // 2. dólares
  para: find("para que"), paraEnd: endOf("para que"), porque: find("porque", 0), pais: find("el pais"), dolares1: find("dolares", 0), dolares1End: endOf("dolares", 0),
  yLos: find("y los turistas"), turistas1: find("turistas", 0), traen: find("traen"), dolares2: find("dolares", 1), dolares2End: endOf("dolares", 1),
  pero: find("pero no"), cualquier: find("cualquier"), playa1: find("playa", 0), playa1End: endOf("playa", 0),
  // 3. a pergunta
  que: find("que tiene"), playa2End: endOf("esa playa"),
  // 4. clima
  primero: find("primero"), clima: find("clima"), climaEnd: endOf("clima"), midieron: find("midieron"), calor: find("calor"), lluvia: find("lluvia"), huracanes: find("huracanes"), costa: find("costa"), costaEnd: endOf("costa"),
  // 5. perto dos turistas
  segundo: find("segundo"), cerca1: find("cerca", 0), viajan: find("viajan"), estados: find("estados unidos"), canada: find("canada"), canadaEnd: endOf("canada"),
  // 6. gente sem trabalho, metade vira salário
  yTercero: find("y tercero"), tercero: find("tercero"), rara: find("rara"), gente1: find("gente pobre"), sinTrab: find("sin trabajo"), trabajo1: find("trabajo", 0), trabajo1End: endOf("trabajo", 0),
  porque2: find("porque", 1), mitad: find("mitad"), mitadEnd: endOf("mitad"), gasta: find("gasta"), turista3: find("un turista"), termina: find("termina"), sueldos: find("sueldos"), sueldosEnd: endOf("sueldos"),
  // 7. as outras ilhas; esta, colada ao continente
  otras: find("otras islas"), islas: find("islas"), traerlo: find("traerlo"), todo: find("todo", 0), continente1: find("continente", 0), cont1End: endOf("continente", 0),
  esta: find("esta estaba"), pegada: find("pegada"), continente2: find("continente", 1), cont2End: endOf("continente", 1), bastaba: find("bastaba"), puente1: find("puente", 0), puente1End: endOf("puente", 0),
  // 8. a obra peça por peça
  hicieron: find("hicieron"), puente2: find("puente", 1), camino: find("camino"), caminoEnd: endOf("camino"), pista: find("pista"), aviones: find("aviones"),
  losHoteles: find("los hoteles"), hoteles: find("hoteles"), islaH: find("isla", 1), delOtro: find("del otro lado"), lado: find("lado"), ciudad1: find("ciudad", 0), trabajar: find("trabajar"), trabajarEnd: endOf("trabajar"),
  // 9. o nome e a cidade de hoje
  esa: find("esa isla es"), cancun: find("cancun"), mexico: find("mexico"), mexicoEnd: endOf("mexico"),
  yEsa: find("y esa ciudad"), ciudad2: find("ciudad", 1), hoy: find("hoy"), millon: find("millon"), habitantes: find("habitantes"), habEnd: endOf("habitantes"),
  // 10. o fecho = quadro zero
  una: find("una isla casi"), vacia: find("vacia"), con: find("con espacio"), espacio: find("espacio"), yGente: find("y gente cerca"), trabajo2: find("trabajo", 1), porEso: find("por eso"),
  end: DURATION_S,
};
export { CUTS, WINS };
const [C1, C2, C3, C4, C5, C6, C7] = CUTS;
/** cortes duros extras (começos de frase), longe dos 7 da régua */
export const XCUTS = [T.bueno, T.datos, T.dos, T.unaPor, T.yLos, T.pero, T.que, T.segundo, T.tercero, T.porque2, T.otras, T.esta, T.bastaba, T.hicieron, T.delOtro, T.yEsa, T.una, T.con];

// ---- casas que brotam em quadras na terra firme (mundo e mixagem): instante de cada quadra
export const NBLK = 12;
export const TBLK = (i: number) => T.lado + i * ((T.trabajarEnd + 0.2 - T.lado) / NBLK);
// ---- hotéis que brotam na ilha
export const NHOT = 9;
export const THOT = (i: number) => T.hoteles - 0.05 + i * 0.17;
// ---- praias marcadas que vão apagando no mapa
export const T_OFF_CLIMA = [T.calor + 0.15, T.lluvia + 0.1, T.huracanes + 0.25, T.huracanes + 0.45];

const S: [string, number, number][] = [];
for (const c of CUTS) S.push(["whoosh", c - 0.22, -12]);
for (const x of XCUTS) if (x > T.bueno) S.push(["whoosh", x - 0.2, -16]);
// quadro zero: ondas, vento na palmeira e o «toc» do coco puxado ANTES da voz (o gancho realista usa o mesmo som)
S.push(["waves", 0.0, -14], ["wind", 0.0, -22], ["thud", 0.55, -14], ["thud", 1.85, -14]);
// 1. computadora: fita girando, bipes, cartão perfurado
S.push(["sg-beeps", T.bueno + 0.05, -15], ["wheel", T.bueno + 0.1, -18], ["giro", T.compu2, -16], ["clack", T.compu2 + 0.1, -12], ["clack", T.compu2 + 0.35, -13], ["paper", C1 + 0.1, -12], ["ding", T.cuentas + 0.1, -13]);
// equipe nas praias: passos, trena, bandeirinhas
S.push(["fs-steps", T.datos + 0.1, -14], ["waves", T.datos, -20], ["paper", T.banco, -13], ["pop", T.banco + 0.05, -14]);
S.push(["slide", T.dos + 0.1, -13], ["ding", T.anos + 0.05, -14], ["waves", T.dos, -20], ["gravel", T.dos + 0.3, -18]);
for (let k = 0; k < 4; k++) S.push(["pop", T.unaPor + 0.05 + k * 0.22, -14]);
S.push(["qe-boing", T.para + 0.05, -15]);
// 2. cofre vazio, avião, notas, praia feia
S.push(["creak", C2 + 0.05, -12], ["sad", T.dolares1, -19], ["sg-plane", T.yLos - 0.3, -14], ["fs-steps", T.turistas1 + 0.1, -15]);
for (let k = 0; k < 6; k++) S.push(["paper", T.traen + 0.05 + k * 0.16, -14]);
S.push(["coins", T.dolares2 + 0.1, -11], ["coins", T.dolares2 + 0.45, -13]);
S.push(["wind", T.pero, -16], ["rain", T.pero, -22], ["buzzer", T.cualquier + 0.1, -14], ["fs-steps", T.playa1 + 0.1, -15]);
// 3. o mapa, a pergunta
S.push(["scroll", T.que - 0.05, -13], ["ss-rise", T.que + 0.1, -17], ["pop", T.que + 0.1, -12]);
// 4. clima: termômetro, gota, furacão; praias apagam
S.push(["stamp", T.clima + 0.05, -9], ["ss-rise", T.calor, -15], ["drip", T.lluvia, -12], ["wind", T.huracanes - 0.1, -12], ["whoosh", T.huracanes + 0.1, -14]);
for (const x of T_OFF_CLIMA) S.push(["buzzer", x, -20]);
// 5. aviões do norte
S.push(["stamp", T.cerca1 + 0.05, -9], ["sg-plane", T.segundo + 0.2, -13], ["sg-plane", C4, -14], ["ding", T.estados + 0.05, -15], ["ding", T.canada + 0.05, -15]);
// 6. o vilarejo; a nota que se parte
S.push(["wind", T.tercero, -22], ["ss-rise", T.rara - 0.1, -15], ["stamp", T.trabajo1 + 0.05, -9]);
S.push(["paper", T.porque2 + 0.1, -12], ["sg-shatter", T.mitad + 0.05, -16], ["paper", T.mitad + 0.08, -10], ["coins", T.sueldos, -11], ["ding", T.sueldos + 0.1, -12]);
// 7. barquinhos das outras ilhas; a ponte desce «¡CLAC!»
S.push(["waves", T.otras, -17], ["sail", T.otras + 0.2, -18], ["buzzer", T.traerlo + 0.1, -16], ["gulls", T.esta, -20]);
S.push(["ss-rise", T.bastaba, -16], ["clack", T.puente1End - 0.12, -6], ["thud", T.puente1End - 0.1, -7]);
// 8. obra: camino que desenrola, avião que pousa, hotéis e casas brotando
S.push(["slide", T.camino, -12], ["sg-plane", C6 - 0.3, -12], ["thud", C6 + 0.65, -14]);
for (let i = 0; i < NHOT; i++) S.push(["pop", THOT(i), -14]);
for (let i = 0; i < NBLK; i++) S.push(["pop", TBLK(i), -15]);
S.push(["tl-rivet", T.delOtro + 0.3, -18]);
// 9. CANCÚN, a cidade de hoje
S.push(["stamp", T.cancun + 0.05, -8], ["fanfare", T.cancun + 0.1, -20], ["crowd", T.yEsa, -22], ["ss-ffwd", T.ciudad2, -16], ["ding", T.millon + 0.05, -11]);
// 10. fecho = quadro zero: ondas e vento no MESMO nível do quadro zero, do último plano até o fim (o loop não pula de volume)
S.push(["wind", T.una, -20]);
// emenda: o arquivo acaba no MESMO nível do quadro zero (waves começa a −31 dB e sobe; wind começa a −26 dB): o último waves entra 1,5 s
// antes do fim (cauda a ≈ −29 dB no último quadro) e o último wind 2,45 s antes (≈ −26 dB); nada de som novo depois deles
for (let t0 = T.end - 1.5; t0 >= T.con - 0.1; t0 -= 1.8) S.push(["waves", t0, -14]);
for (let t0 = T.end - 2.45; t0 >= T.con - 0.3; t0 -= 2.4) S.push(["wind", t0, -22]);
S.push(["thud", T.trabajo2 + 0.1, -15]);
export const SFX = S;
export { C1, C2, C3, C4, C5, C6, C7 };
