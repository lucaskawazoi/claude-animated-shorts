// Voo 1, 23 → 30 s: a escola inteira no alto da rua, a porta pesada, o corredor, o pote, a sala e o topete contra a serra.
import type { Deixa, Parada } from "../direcao";
export const ROTA: Parada[] = [
  { t: 23.8, em: [133, 4.9, -9], olha: [149.4, 5.0, -36], fov: 60, nota: "a escola inteira" },
  { t: 24.45, em: [146.6, 1.35, -26.6], olha: [150, 1.5, -36], fov: 58, nota: "freia rente ao chão" },
  { t: 24.8, em: [149.7, 1.2, -32.4], olha: [149.95, 1.05, -37], fov: 60, nota: "o portão, a porta pesada" },
  { t: 25.12, em: [149.95, 1.24, -35.9], olha: [151.5, 1.15, -41.5], nota: "pela fresta, atrás do pequeno" },
  { t: 25.5, em: [151.1, 1.45, -40.5], olha: [155, 1.0, -42.8], fov: 64, r: -0.14, nota: "corredor, o pé no armário" },
  { t: 25.9, em: [157.9, 1.3, -40.7], olha: [161.3, 0.8, -42.35], fov: 60, nota: "cantina" },
  { t: 26.32, em: [161.55, 1.05, -40.05], olha: [162, 0.7, -42], fov: 54, r: -0.1, nota: "em volta do pote" },
  { t: 26.72, em: [163.1, 1.1, -40.35], olha: [162, 0.72, -42], fov: 55, nota: "do outro lado do pote" },
  { t: 27.12, em: [160.7, 1.28, -41.45], olha: [150, 1.3, -43.3], fov: 63, nota: "rente à tampa" },
  { t: 27.45, em: [152, 1.38, -41.25], olha: [142, 1.2, -41.3], fov: 65, nota: "corredor, Duda" },
  { t: 27.8, em: [142.8, 1.42, -41.25], olha: [135, 1.25, -42.6], fov: 65, nota: "corredor, Gil" },
  { t: 28.05, em: [136.9, 1.42, -41.8], olha: [135.35, 1.2, -43.25], fov: 65, r: 0.14, nota: "vira para a porta da sala" },
  { t: 28.43, em: [135.4, 1.28, -43.35], olha: [135.65, 1.05, -48], fov: 61, nota: "a porta da sala" },
  { t: 28.72, em: [137.2, 1.04, -45.9], olha: [137.95, 0.98, -50.8], fov: 54, nota: "por cima das carteiras" },
  { t: 29.04, em: [137.3, 1.0, -48.4], olha: [138.3, 0.98, -51.1], fov: 50, nota: "a turma vira em onda" },
  { t: 29.4, em: [138.4, 0.95, -49.62], olha: [138.36, 1.12, -51.3], fov: 44, foco: 1.5, nota: "chega nele" },
  { t: 30, em: [139.25, 0.86, -50.05], olha: [138.2, 1.48, -52.79], fov: 40, foco: 1.35, pousa: 0, nota: "o topete e a serra" },
];
export const DEIXAS: Deixa[] = [
  { quem: "mae-portao", faz: "segura", quando: { dist: 25, de: 23 } }, { quem: "bici", faz: "tomba", quando: { dist: 22, de: 23 } }, { quem: "varre", faz: "vento", quando: { dist: 17, de: 23 } }, { quem: "bandeira", faz: "bate", quando: { dist: 45, de: 23 } },
  { quem: "pombos-patio", faz: "voa", quando: { dist: 47, de: 23 }, atraso: 0.6 },
  { quem: "beto", faz: "empurra", quando: { t: 24.2 } }, { quem: "pequeno", faz: "entra", quando: { t: 24.88 } },
  { quem: "pe", faz: "mexe", quando: { dist: 4.6, de: 25 } }, { quem: "nora", faz: "acena", quando: { dist: 7.5, de: 25.4 } }, { quem: "pote", faz: "tampa", quando: { dist: 2.2, de: 26.2 }, atraso: 0.1 }, { quem: "mesa", faz: "vira", quando: { dist: 5.4, de: 25.4 } }, { quem: "mesa2", faz: "vira", quando: { dist: 4.4, de: 25.4 } },
  { quem: "duda", faz: "balanca", quando: { dist: 8, de: 26.8 } }, { quem: "gil", faz: "relogio", quando: { dist: 7, de: 26.8 } }, { quem: "bebe", faz: "molha", quando: { dist: 5.2, de: 27.3 } },
  ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => ({ quem: `aluno${i}`, faz: "vira", quando: { dist: 2.9, de: 28 }, atraso: 0.02 * (i % 3) })),
  { quem: "teo", faz: "filma", quando: { dist: 3.4, de: 28 } }, { quem: "heroi", faz: "vento", quando: { dist: 2.6, de: 28.5 }, atraso: 0.2 },
];
