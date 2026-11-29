// Episódio «cisterna» (MEP26, tema 7 do radar): «Meses sem chuva no sertão, e essa família ainda tem água pra beber».
// Roteiro com os consertos do crítico (e21-cisterna/FONTES.md). Fatos: MDS, Anexo IN 70/2026 (cisterna de placas de 16 mil litros).
import { DURATION_S, WINS, find } from "../../toy/cues";

const z = (n: number) => find("resolveu ainda", n, 0.05), an = (n: number) => find("ainda nao", n, 0.03);
export const T = {
  hook: 0, familia: find("e essa familia"), bora: find("bora montar"),
  monta: find("primeiro o telhado"), calha: find("e a calha"), cano: find("depois o cano"), cisterna: find("e embaixo a cisterna"), enterrada: find("enterrada ate"), evaporar: find("nao evaporar"), tampa: find("em cima uma tampa"),
  chefe1: find("chefe tem"), folha: find("desce folha"), deixa1: find("deixa comigo", 0), coador: find("tem um coador"), grossa: find("sujeira grossa"),
  z1: z(0), a1: an(0),
  poeira: find("e a poeira fina"), lava: find("a primeira chuva lava"), coco: find("e coco de bicho"), deixa2: find("deixa comigo", 1), emPe: find("um cano em pe"), primeira: find("guarda a primeira agua"), milimetro: find("o primeiro milimetro"),
  enche: find("quando ele enche"), bolinha: find("uma bolinha boia"), fechar: find("ajuda a fechar"), daiPraFrente: find("dai pra frente"),
  z2: z(1), a2: an(1),
  tirar: find("e pra tirar"), deixa3: find("deixa comigo", 2), bomba: find("uma bomba de mao"), fundo: find("la do fundo"),
  agoraSim: find("agora sim"), resolvido: find("resolvido"),
  conta: find("e a conta"), cadaMm: find("cada milimetro"), litro: find("e um litro"), telhado40: find("num telhado de quarenta"), enchem: find("enchem os dezesseis"),
  familia5: find("da pra uma familia"), treze: find("com treze litros"), governo: find("e o governo"), milhao: find("mais de um milhao"),
  voce: find("treze litros por pessoa por dia", 1), banho: find("quanto voce gasta"), comenta: find("comenta ai"),
  end: DURATION_S,
};

const q = (x: number) => Math.round(x * 30) / 30;
export const CUTS10: number[] = [
  T.familia, T.bora, T.monta, T.cisterna, T.tampa, T.chefe1, T.coador, T.z1,
  T.poeira, T.lava, T.emPe, T.enche, T.bolinha, T.daiPraFrente, T.z2,
  T.tirar, T.bomba, T.agoraSim,
  T.conta, T.telhado40, T.familia5, T.governo, T.voce,
].map(q);
export { WINS };

const S: [string, number, number][] = [];
for (const c of CUTS10) S.push(["whoosh", c - 0.22, -15]);
for (const [a, b] of [[T.z1, T.a1], [T.z2, T.a2]]) S.push(["pop", a + 0.02, -10], ["buzzer", b + 0.03, -9], ["stamp", b + 0.03, -11]);
for (let t = T.bomba + 0.3; t < T.agoraSim - 0.2; t += 0.8) S.push(["drag", t, -17]);
S.push(
  ["wind", 0.2, -17], ["chime", 0.6, -14], ["ding", T.familia + 0.3, -13],
  ["clank", T.monta + 0.1, -12], ["clank", T.calha + 0.1, -12], ["clank", T.cano + 0.1, -12], ["thud", T.cisterna + 0.2, -11], ["slide", T.enterrada + 0.2, -13], ["clank", T.tampa + 0.2, -12],
  ["alert", T.folha + 0.1, -13], ["ding", T.coador + 0.3, -12],
  ["alert", T.coco + 0.1, -13], ["ding", T.emPe + 0.3, -12], ["bubbles", T.primeira + 0.2, -15], ["spring", T.bolinha + 0.3, -12], ["ding", T.fechar + 0.3, -12],
  ["clank", T.bomba + 0.1, -12],
  ["fanfare", T.agoraSim + 0.25, -7], ["confetti", T.resolvido + 0.1, -10],
  ["coins", T.conta + 0.1, -13], ["tick", T.litro + 0.2, -13], ["ding", T.enchem + 0.4, -12], ["tick", T.treze + 0.2, -13], ["coins", T.milhao + 0.2, -12],
  ["pop", T.voce + 0.15, -11], ["pop", T.comenta + 0.1, -12],
);
export const SFX = S;
