// Prova do kit em pé do Mundo em Peças (8 s, 2 planos), com imagens do canal em public/mep/ («Nesse mundo» 9). Não vai ao ar.
// A · fachada de dia (cenário inteiro, sem fatias ainda): a visita e o Robson na calçada, pé no chão pintado (Pf); balão
//     normal «QUE CASA…» e troca de pose (fala → trava) no meio da frase; carimbo de duas linhas «ELOGIOU,\nLEVOU» no fim
//     de «levou.» com impacto (hits); a câmera sobe ao janelão e mergulha nele: a Janela mostra a sala com a tia dentro.
// B · a sala (cenário inteiro): a tia com a bacia no mesmo lugar que tinha na janela; balão de grito; troca de pose.
// Legenda: só as palavras do narrador (soNarrador), as falas dos personagens vão em balão.
import type { Key, Shot } from "./motor";
import { BG, K, medidas, mergulhoJanela } from "./kit";
import { cena, pxc, Wc, Pf, figP, figura, FONT, janelaL, STAMPL } from "./camadas";
import type { V2 } from "./camadas";
import { Balao, sobreCabeca, soNarrador } from "./balao";

// medidas à mão (ffprobe + cabeça de videos/nesse-mundo/camadas/ferramentas/medir.py, conferida na folha); as oficiais
// chegam em ./medidas.json
medidas({
  "visita-fala": { w: 797, h: 1420, head: [0.52, 0.18] }, "visita-trava": { w: 696, h: 1420, head: [0.491, 0.181] },
  "robson-trava": { w: 586, h: 1372, head: [0.515, 0.16] },
  "neide-bacia": { w: 740, h: 1394, head: [0.503, 0.167] }, "neide-triunfo": { w: 859, h: 1355, head: [0.476, 0.185] },
});

export const FIM = 8;
const T_TRAVA = 0.9, T_CARIMBO = 2.5, T_AB = 4.1, T_GRITO = 4.7, T_TRIUNFO = 6.4;

// ---------- falas (quem = voz; a legenda mostra só N) ----------
const falas: [number, number, string, string][] = [
  [0.25, 0.42, "Que", "VA"], [0.45, 1.2, "casa…", "VA"],
  [1.75, 2.1, "Elogiou,", "N"], [2.15, T_CARIMBO, "levou.", "N"],
  [T_GRITO, 4.8, "E", "NE"], [4.82, 4.9, "o", "NE"], [4.92, 5.08, "meu", "NE"], [5.1, 5.9, "salpicão?", "NE"],
  [6.6, 7.0, "Ninguém", "N"], [7.05, 7.7, "respirou.", "N"],
];
export const PALAVRAS = soNarrador(falas.map(([s, e, w, quem]) => ({ w, s, e, quem })));

// ---------- as cenas (pinturas em pé 1024×1536 a HB = 2400; sem fatias: tudo na d 10 do cenário) ----------
const FACH = cena("cen-fachada-dia", [10], 1024, 1536);
const SALA = cena("cen-sala", [10], 1024, 1536);
const fundo = (c: typeof FACH) => BG(c.nome, 10, c.h, 0, c.W / c.H);
// gente com o pé na calçada da fachada (y 1045 da pintura), 380 px de pintura de altura (a escala do muro do portão)
const VISITA = Pf(FACH, "visita-fala", 300, 1045, 10, 380, { swap: [[T_TRAVA, "visita-trava.png"]] });
const ROBSON = Pf(FACH, "robson-trava", 485, 1045, 10, 380);
// a tia no piso da sala (y 1075), 520 px de pintura: é a mesma na janela (plano A) e no plano B
const TIA = figP(SALA, "neide-bacia", 420, 1075, 10, 520);

// =====================================================================================================================
// A · fachada (0 → 4,1)
// =====================================================================================================================
// o janelão: vão entre as cortinas pintadas x 256–447, y 378–579 da pintura. A Janela tem 200 px de pintura de altura e a
// largura máxima que a sala em pé enche (a = 0,83: 167 px, x 268–435); sobram ≈ 12 px de pintura da fachada de cada lado.
const WIN_D = 9.995, WIN: V2 = Wc(FACH, 351.5, 478.5, WIN_D), WIN_HP = 200 * pxc(FACH), WIN_A = (SALA.W / SALA.H) * (SALA.h / 1920);
const CARIMBO: V2 = Wc(FACH, 312, 828, 9.98); // no peito da visita
// a câmera segura até a legenda «levou.» sumir (fim + 0,5 s = 3,0): subir antes empurra o carimbo para a faixa da legenda
// (1ª prancha, 2,8 s). Daí mergulha direto, subindo ao janelão no caminho (a janela já está à vista no alto do quadro).
const T_MERG = 3.0, DE: V2 = [-232, 58];
const camA: Key[] = [
  K(0, [-190, 60], 1.6), K(1.4, [-210, 40], 1.9, 0, "io"), K(T_CARIMBO, [-230, 60], 2.0, 0, "io"), K(T_MERG, DE, 2.05, 0, "l"),
  ...mergulhoJanela(T_MERG, T_AB, DE, 2.05, WIN, WIN_D, WIN_HP).slice(1),
];
const sA: Shot = { a: 0, b: T_AB, hits: [T_CARIMBO], focus: 10,
  layers: [FONT, fundo(FACH), VISITA, ROBSON,
    janelaL(SALA, [TIA], WIN[0], WIN[1], WIN_D, WIN_HP, WIN_A, { moldura: "nenhuma" }),
    Balao("Que casa…", sobreCabeca(VISITA), VISITA.d, 0.2, 1.5),
    STAMPL("ELOGIOU,\nLEVOU", CARIMBO[0], CARIMBO[1], 9.98, 430, T_CARIMBO, -8)],
  cam: camA };

// =====================================================================================================================
// B · sala (4,1 → 8): começa em z = 0 no centro, igual à janela no fim do mergulho
// =====================================================================================================================
const sB: Shot = { a: T_AB, b: FIM, fade: 0, focus: 10,
  atmos: { poeira: 18, seed: 5, de: T_AB },
  layers: [FONT, { ...fundo(SALA), sharp: true },
    figura(TIA, T_AB, 0.7, { swap: [[T_TRIUNFO, "neide-triunfo.png"]] }),
    Balao("E o meu salpicão?", sobreCabeca(TIA), TIA.d, T_GRITO, 6.2, { grito: true })],
  cam: [K(T_AB, [0, 0], 0), K(5.2, [-80, -90], 0.9, 0, "o"), K(FIM, [-110, -110], 1.6, 0, "io")] };

export const SHOTS: Shot[] = [sA, sB];
