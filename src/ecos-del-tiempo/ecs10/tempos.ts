// ECS10 «La carta de 1910 que hoy le llega a tu mamá»: tempos comuns. palavras.json = a voz FINAL (voz-final.wav: David 1,15;
// silêncios de cena de montar-voz.py; ligação do filho e da mãe no fim).
import PAL_ from "./palavras.json";

export const PALAVRAS = PAL_ as { text: string; start: number; end: number; quem?: string }[];
export const U = 1 / 30;
export const q = (f: number) => f / 30;
// última palavra «oírte.» até 172,1 + 0,8 s de sorriso calado + a volta ao quadro 0
export const FIM_Q = 5214;
// 1 s a mais no abraço de tinta («no soltó a Julia»): o vídeo tem 1 s a mais que o tempo de cena; entre 118,2 e 118,5 o relógio
// quase para. Tudo no código está em tempo de CENA; som e conferência usam o tempo do VÍDEO (sons.py soma o mesmo segundo).
// CORTE: o problema «va a dudar» (testamento) saiu na v4: 4 de 5 leitores cansavam entre 45 e 60 s. A voz perde o mesmo trecho.
export const CORTE = { de: 53.45, tira: 172 / 30 };
export const PAUSA = { de: 118.2, ate: 118.5, mais: 1 };
export const cena = (v: number) => { const { de, ate, mais } = PAUSA, s = v < CORTE.de ? v : v + CORTE.tira; return s < de ? s : s < ate + mais ? de + ((s - de) * (ate - de)) / (ate - de + mais) : s - mais; };
export const FIM = q(FIM_Q);
// costuras: B antes de «Problema: ¿y por qué no la cuida su padre?» (29,80); C antes de «Problema: lo va a pensar demasiado»
// (59,20); D antes de «Pero ella no soltó a Julia» (116,90)
export const T_B = q(890), T_C = q(1772), T_D = q(3500);
// faixa livre (10–28% da altura) para a animação de curtir: depois de «…ya la llamaba «una vieja estafa»» (85,88)
export const CURTIR: [number, number] = [86.0, 88.8];
// cor é texto: tinta = a mentira; lilás = a mãe; bordô = o golpista; verde = resolvido / a verdade
export const OURO = "#ffd24a", VERMELHO = "#d62a2a", VERDE = "#1f8a4c", TINTA = "#1a2670", LILAS = "#b79be0", BORDO = "#7a1f33";
