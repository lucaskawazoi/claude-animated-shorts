// ECS9 «¿Por qué a Bellas Artes se entra bajando? Antes se subía»: tempos comuns aos quatro capítulos. palavras.json = a voz
// FINAL (voz-final.wav: David, velocidade 1,2, PAUSA 0,25, uma pausa apertada; 174,45 s, 202 palavras/min, sem esticar).
// Cada capítulo é dono de um arquivo (filme-a/b/c/d.tsx) e usa só estes números para as costuras.
import PAL_ from "./palavras.json";

export const PALAVRAS = PAL_ as { text: string; start: number; end: number }[];
export const U = 1 / 30;
export const q = (f: number) => f / 30;
// fim = fim da última palavra («calle.» 174,205) + 0,6 s. Use q(), nunca FIM - U em ponto flutuante (o laço não entrava).
export const FIM_Q = 5245;
export const FIM = q(FIM_Q);
// costuras: B começa logo antes de «Pero la ciudad» (34,85, a plancha); C logo antes de «Entonces, ¿por qué» (80,21, a
// pergunta que volta); D logo antes de «¿Y qué lo estaba hundiendo?» (130,33, a resposta)
export const T_B = q(1045), T_C = q(2406), T_D = q(3909);
// faixa livre para a animação de curtir (10% a 28% da altura): logo depois de «…Debajo de la otra, no.» (61,05)
export const CURTIR: [number, number] = [61.3, 64.3];
// cor é texto: dourado = o que Boari quis / o que ficou; cinza = o que se perdeu / o lodo; vermelho = o carimbo, o alarme
export const OURO = "#ffd24a", CINZA = "#b9bfc6", VERMELHO = "#d62a2a";
