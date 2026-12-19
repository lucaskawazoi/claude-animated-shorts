// ECA1 · longo asteca (16:9). Tempos comuns aos capítulos da AMOSTRA (0 → FIM, as linhas 0–13 do roteiro).
// palavras.json = voz do roteiro aprovado (voz.wav do áudio de 19/12, Jorge, velocidade 0,9; 2,0 s de silêncio no começo),
// tempos pelo reconhecedor (médio) casados com o texto. Cada capítulo é dono de um arquivo (filme-a/b.tsx); use só estes números.
import PAL_ from "./palavras.json";

export const PALAVRAS = PAL_ as { text: string; start: number; end: number }[];
export const U = 1 / 30;
export const q = (f: number) => f / 30;
// fim da amostra = fim de «entero.» (126,04) + 0,9 s
export const FIM = q(3808);
// costura A → B: depois de «nuca.» (fim 54,04) e antes de «En Tlatelolco» (56,46); B abre no cenário combinado em T_B
export const T_B = q(1677); // 55,9 s
// cor é texto: dourado = quem foi levado VIVO; cinza = o morto
export const OURO = "#ffd24a", CINZA = "#b9bfc6";

// ===== FILME INTEIRO (19/12, Lucas «Segue, até R$ 220 + dublagem») =====
// voz do filme = roteiro-audio/voz-v2.wav (a voz de 19/12 com a fala 3 regravada no mesmo espaço: «usted escribe»).
// palavras-full.json = cada palavra da voz inteira (reconhecedor large-v3); linhas-tempo.json = início/fim exatos de cada fala.
import PALF_ from "./palavras-full.json";
export const PALAVRAS_F = PALF_ as { text: string; start: number; end: number }[];
// capítulos: cada costura cai na pausa entre o fim de um capítulo do roteiro e o começo do seguinte
export const T_C = q(3808);   // 126,94 · fim da amostra → resto do cap. 1 (fala 14 «En la escuela…»)
export const T_D = q(6225);   // 207,5  · cap. 2 «Medio cautivo» (fala 24, 208,8)
export const T_E = q(10722);  // 357,4  · cap. 3 «La manta con flores» (fala 42, 358,7)
export const T_F = q(15918);  // 530,6  · cap. 4 «Los que matan» (fala 64, 531,9)
export const T_G = q(22671);  // 755,7  · cap. 5 «La calzada» (fala 91, 757,0)
export const T_H = q(27792);  // 926,4  · cap. 6 «El cuarto» (fala 115, 927,7)
export const FIM_FALA = 1010.6; // fim de «¿Qué habría hecho, con un palmo?»
export const FIM_FILME = q(30936); // 1031,2 s: a última fala + o silêncio + o fecho do narrador e a tela final (≈ 18 s)
