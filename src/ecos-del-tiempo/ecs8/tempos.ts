// ECS8 «10 días en una balsa… y su historia cerró un periódico»: tempos comuns aos quatro capítulos. palavras.json = a voz
// FINAL (voz-final.wav: David, velocidade 1,2, pausas apertadas e +6,5 % de tempo, 168,55 s, 208 palavras/min). Cada
// capítulo é dono de um arquivo (filme-a/b/c/d.tsx) e usa só estes números para as costuras.
import PAL_ from "./palavras.json";

export const PALAVRAS = PAL_ as { text: string; start: number; end: number }[];
export const U = 1 / 30;
export const q = (f: number) => f / 30;
// fim = fim da última palavra («siempre.» 168,317) + 0,6 s. Use q(), nunca FIM - U em ponto flutuante (o laço não entrava).
export const FIM_Q = 5068;
export const FIM = q(FIM_Q);
// costuras: B começa logo antes de «Velasco» (39,97, a balsa); C logo antes de «Volvió» (80,11, o herói); D logo antes de
// «El periódico» (127,90, a prova)
export const T_B = q(1199), T_C = q(2403), T_D = q(3836);
// faixa livre para a animação de curtir (10% a 28% da altura): logo depois de «…no se los pudo comer.» (93,97)
export const CURTIR: [number, number] = [94.2, 97.2];
// cor é texto: dourado = vivo / o que salvou; cinza = morto / o que se perdeu; vermelho = o carimbo do poder
export const OURO = "#ffd24a", CINZA = "#b9bfc6", VERMELHO = "#d62a2a";
