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
