// TP2 · câmera que não para nas chaves (o plano único) e pequenas ajudas.
import { V3 } from "../v4/num";
/** trilho: passa por todos os pontos sem frear em nenhum (Hermite com a velocidade média dos vizinhos) */
export const trilho = (t: number, ks: [number, V3][]): V3 => {
  const n = ks.length; if (t <= ks[0][0]) return ks[0][1]; if (t >= ks[n - 1][0]) return ks[n - 1][1]; let i = 0; while (t >= ks[i + 1][0]) i++;
  const [t0, a] = ks[i], [t1, b] = ks[i + 1], h = t1 - t0, u = (t - t0) / h, v = (j: number, k: number) => (j <= 0 || j >= n - 1 ? 0 : (ks[j + 1][1][k] - ks[j - 1][1][k]) / (ks[j + 1][0] - ks[j - 1][0]));
  return [0, 1, 2].map((k) => { const m0 = v(i, k) * h, m1 = v(i + 1, k) * h, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * a[k] + (u3 - 2 * u2 + u) * m0 + (3 * u2 - 2 * u3) * b[k] + (u3 - u2) * m1; }) as V3;
};
export const trilho1 = (t: number, ks: [number, number][]) => trilho(t, ks.map(([a, v]) => [a, [v, 0, 0]] as [number, V3]))[0];
