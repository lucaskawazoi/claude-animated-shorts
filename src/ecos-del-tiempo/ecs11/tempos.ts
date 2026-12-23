// ECS11 «Se acostaron mexicanos y la frontera les cambió de lado»: tempos comuns. palavras.json = a voz FINAL (montar-voz.py).
// Nenhum capítulo escreve segundo à mão: em("la frontera les") = início dessa frase na voz; fim("de lado.") = fim dela.
import PAL_ from "./palavras.json";
export const PALAVRAS = PAL_ as { text: string; start: number; end: number }[];
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[^a-z0-9ñ]/g, "");
const TXT = PALAVRAS.map((w) => norm(w.text));
const acha = (fr: string, k: number) => {
  const f = fr.split(/\s+/).map(norm).filter(Boolean); let n = 0;
  for (let i = 0; i + f.length <= TXT.length; i++) if (f.every((x, j) => TXT[i + j] === x) && n++ === k) return i;
  throw new Error(`tempos: «${fr}» (ocorrência ${k}) não está na voz`);
};
export const em = (fr: string, k = 0) => PALAVRAS[acha(fr, k)].start;
export const fim = (fr: string, k = 0) => PALAVRAS[acha(fr, k) + fr.split(/\s+/).map(norm).filter(Boolean).length - 1].end;
export const U = 1 / 30;
export const q = (t: number) => Math.round(t * 30) / 30; // arredonda ao quadro: todo corte (a, b) usa q()

// onde cada capítulo começa (os cortes entre montadores são estes; ninguém os muda)
export const T_GUERRA = q(em("México acababa") - 0.12);   // K: o mapa se rasga
export const T_A = q(em("A esa gente") - 0.1);            // A: escritório de 1848
export const T_B = q(em("Solo había un") - 0.1);          // B: a raia no mapa, a tenda
export const T_SUENO = q(em("y por fin durmieron") - 0.05); // K: silêncio, a cama
export const T_C = q(em("Y Santa Anna") - 0.1);           // C: a venda (até T_MONEDAS)
export const T_MONEDAS = q(em("con Sebastián y Dolores adentro") - 0.1); // K: as moedas caem em volta da cama
export const T_GALLO = q(em("Un día de noviembre") - 0.1); // C volta aqui
export const T_CAMAS = q(em("La misma cama, pero") - 0.35); // K: a assinatura (três camas num mergulho só)
export const T_D = q(em("Hasta que un") - 0.1);           // D: a praça, a petição, o deserto, La Ascensión
export const T_COLCHA = q(em("Así que si") - 0.12);       // K: a colcha de camas e a volta ao quadro 0
export const FIM_VOZ = PALAVRAS[PALAVRAS.length - 1].end;

export const OURO = "#f2b81d", TINTA = "#2a1c12", VERDE = "#2f7d4a", MARINO = "#27457f", CREMA = "#f3e7c8", ROJO = "#d3202a";
