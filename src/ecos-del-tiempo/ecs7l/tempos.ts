// ECS7 longo: tempos comuns aos três capítulos. palavras.json = voz-final.wav (voz de 19/12 com 0,8 s de silêncio depois de
// «Olea murió ahí.»). Cada capítulo é dono de um arquivo (filme-a/b/c.tsx) e usa só estes números para as costuras.
import PAL_ from "./palavras.json";

export const PALAVRAS = PAL_ as { text: string; start: number; end: number }[];
export const U = 1 / 30;
export const q = (f: number) => f / 30;
// fim = fim da última palavra («vivo.» 157,156) + 0,6 s
export const FIM = q(4733);
// costuras: o capítulo B começa em «Dos» (56,80, Xochimilco); o C começa logo antes de «Ya» (110,56, o acampamento)
export const T_B = q(1704), T_C = q(3316);
// faixa livre para a animação de curtir (10% a 28% da altura): logo depois de «Le costó cuatro hombres vivos.» (44,50–44,99)
export const CURTIR: [number, number] = [45.0, 48.0];
// cor é texto: dourado = quem foi levado VIVO; cinza = o morto
export const OURO = "#ffd24a", CINZA = "#b9bfc6";
