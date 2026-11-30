// Episódio «colhedora» (MEP28, 03/12): por que a colhedora de cana joga cana fora junto com a palha.
// 1º vídeo do caminho dos explicadores (alavanca 1): a peça já trabalha no 1º quadro; corrente «mas… então…» sem montagem
// inicial, sem «Chefe» e sem «Resolveu?». Fatos: videos/mep-shorts/e22-colhedora/FONTES.md.
import { DURATION_S, WINS, find } from "../../toy/cues";

export const T = {
  hook: 0, joga: find("ela joga cana fora"), olha: find("olha ali"), promessa: find("no fim quem decide"),
  segue: find("pra entender"), tres: find("uns tres metros"), folhaMonte: find("um monte de folha"),
  laEmbaixo: find("la embaixo"), discos: find("dois discos"), rente: find("rente ao chao"),
  naoCabem: find("mas a cana nao vai"), caminhao: find("inteira pra carga"),
  rolos: find("uns rolos"), picador: find("e o picador"), palmo: find("do tamanho de um palmo"), toletes: find("esses sao os toletes"),
  folhaJunto: find("mas a folha veio junto"), acucar: find("o acucar fica no talo"), moagem: find("atrapalha a moagem"),
  ventilador: find("um ventilador puxa"), leve: find("a folha e leve"), pesado: find("o tolete e pesado"), elevador: find("cai no elevador"), carga: find("vai pra carga"), extrator: find("esse e o extrator"),
  forte: find("quanto mais forte"), limpa: find("mais limpa fica"), pedacinhos: find("mais pedacinhos"), lascas: find("as lascas"), sobem: find("sobem junto"),
  teste: find("num teste"), oitocentas: find("de oitocentas"), milcem: find("pra mil e cem"), trezentos: find("de trezentos e trinta"), quinhentos: find("pra quinhentos"),
  porIsso: find("e por isso que"), coberto: find("coberto de palha"), perto: find("olhando de perto"), deCana: find("de cana", 2),
  curtida: find("se voce ja passou"), voce: find("e voce deixava"), comenta: find("comenta ai"), lembra: find("mas lembra"),
  end: DURATION_S,
};

const q = (x: number) => Math.round(x * 30) / 30;
/** um corte seco por virada da história */
export const CUTS10: number[] = [
  T.segue, T.tres, T.discos, T.naoCabem, T.rolos, T.picador, T.palmo, T.toletes,
  T.folhaJunto, T.acucar, T.moagem, T.ventilador, T.pesado, T.extrator, T.forte, T.limpa, T.pedacinhos, T.lascas,
  T.teste, T.porIsso, T.perto, T.curtida, T.voce, T.lembra,
].map(q);
export { WINS };

const S: [string, number, number][] = [];
for (const c of CUTS10) S.push(["whoosh", c - 0.22, -16]);
S.push(
  ["wind", 0.1, -18], ["pop", T.olha + 0.05, -12],
  ["ding", T.tres + 0.3, -13], ["clank", T.discos + 0.15, -12], ["slide", T.rente + 0.3, -13],
  ["buzzer", T.caminhao + 0.2, -12], ["clank", T.rolos + 0.15, -12], ["clank", T.picador + 0.2, -11], ["tick", T.palmo + 0.3, -13], ["ding", T.toletes + 0.3, -12],
  ["pop", T.folhaJunto + 0.15, -13], ["ding", T.acucar + 0.4, -13], ["alert", T.moagem + 0.1, -13], ["airpush", T.ventilador + 0.2, -14], ["spring", T.leve + 0.2, -13], ["thud", T.pesado + 0.3, -12], ["drag", T.elevador + 0.2, -16], ["ding", T.extrator + 0.3, -12],
  ["spin", T.forte + 0.2, -13], ["ding", T.limpa + 0.3, -13], ["airpush", T.pedacinhos + 0.2, -14], ["pop", T.lascas + 0.2, -11],
  ["tick", T.oitocentas + 0.1, -14], ["spin", T.milcem + 0.1, -14], ["coins", T.trezentos + 0.1, -13], ["alert", T.quinhentos + 0.2, -13],
  ["chime", T.deCana + 0.1, -14], ["pop", T.curtida + 0.9, -12], ["wind", T.lembra + 0.05, -18], ["pop", T.voce + 0.15, -11], ["pop", T.comenta + 0.1, -12],
);
export const SFX = S;
