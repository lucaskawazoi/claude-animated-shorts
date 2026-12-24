// PONTOS DE FILMAGEM: para cada endereço, a câmera aberta, a média e onde um boneco fica em pé. Tudo em coordenada do MUNDO: no plano que usa isto, não ponha `lugar`.
//   { id, t0, hora: 16, f: (c) => ({ cam: PONTOS.mercado.aberta, nos: <Alguem … em PONTOS.mercado.marcas[0] /> }) }
// Conferidos por `ferramentas/pontos.ts` (câmera fora de parede, vista livre, pé no chão) e em foto às 12h e às 21h.
import type { V3 } from "../v4/num";
export type Cam = { p: V3; l: V3; fov: number };
export type Ponto = { /** o lugar inteiro */ aberta: Cam; /** da altura de gente */ media: Cam; /** pé no chão: posição e giro (0 = de frente para o sul) */ marcas: { p: V3; ry: number }[]; /** horas em que fica mais bonito */ horas: string; nota?: string };
const c = (p: V3, l: V3, fov = 45): Cam => ({ p, l, fov }), m = (x: number, z: number, ry = 0, y = 0) => ({ p: [x, y, z] as V3, ry }), PI = Math.PI;
export const PONTOS = {
  // margem oeste, a de casa
  casa: { aberta: c([-162.4, 3.4, -51.6], [-171, 2.6, -68]), media: c([-166.8, 1.7, -58.6], [-171.5, 1.7, -66]), marcas: [m(-170, -62.4), m(-166, -61, -0.5)], horas: "7, 17" },
  rua: { aberta: c([-187, 3.4, -55.6], [-150, 1.4, -58.4]), media: c([-152.5, 1.6, -53.2], [-146, 1.2, -58]), marcas: [m(-148, -57.4, -0.6), m(-145, -58.6, -0.6)], horas: "7, 18", nota: "a rua de casa, com o cachorro do Hajrudin e a casa do Teo" },
  esquina: { aberta: c([-113.4, 4.6, -44.6], [-119.4, 0.6, -58]), media: c([-113.6, 1.5, -51.4], [-118.5, 0.9, -56]), marcas: [m(-117, -53.6, 0.7), m(-114.2, -56.8, 0.4)], horas: "7", nota: "a faixa dos patos" },
  lago: { aberta: c([-146.6, 4.8, -116], [-150, 0.4, -146], 54), media: c([-166.4, 1.9, -150], [-176, 0.9, -160.5], 48), marcas: [m(-163.2, -147.9, -2.2, 0.2), m(-163.2, -144.6, -2, 0.2)], horas: "7, 18", nota: "o píer e os cisnes" },
  pegada: { aberta: c([-184, 14, -96], [-196, 0, -108]), media: c([-193.4, 3.2, -99.6], [-196, 0.3, -108.4]), marcas: [m(-191, -104, 0.6), m(-192.5, -112, 0.6)], horas: "12" },
  mercado: { aberta: c([-117.6, 7.4, 9], [-116.4, 1.2, 34], 50), media: c([-116.2, 1.5, 26], [-111.8, 1.3, 36.3]), marcas: [m(-115.2, 30.4, -0.3), m(-110.4, 30.6, -0.6)], horas: "7, 16", nota: "a banca de dona Nora é a da média" },
  padaria: { aberta: c([-104, 3.6, 17], [-93, 3, 23]), media: c([-98.4, 1.7, 18], [-93.4, 1.6, 22]), marcas: [m(-95.6, 20.6, -PI / 2), m(-96, 25.4, -PI / 2)], horas: "6, 16" },
  bombeiros: { aberta: c([-143, 5, -10], [-156, 3, 7.5]), media: c([-162, 2.7, 1.2], [-160.6, 1.6, 6], 55), marcas: [m(-154.4, 4.6, PI), m(-160, 4.8, PI)], horas: "9, 15" },
  avenida: { aberta: c([-206, 8, -2.8], [-140, 1.6, -2.8], 50), media: c([-131.5, 1.7, 4.6], [-140, 1.4, -3]), marcas: [m(-135, 3.7), m(-138.4, 3.9)], horas: "7, 18, 21", nota: "seis faixas; a noite tem poste e janela acesos" },
  prefeitura: { aberta: c([-41, 9, -11], [-58, 6.4, -30]), media: c([-54.4, 1.7, -18.6], [-57.6, 2.2, -28]), marcas: [m(-59.4, -24.6), m(-54.6, -25.2)], horas: "9, 18" },
  roda: { aberta: c([-42, 6, 87], [-66, 11, 56], 55), media: c([-59.4, 1.7, 76], [-63.6, 2, 66]), marcas: [m(-62.2, 69), m(-65.6, 68, 0.3)], horas: "18, 21" },
  estacao: { aberta: c([-58, 7, -88], [-73, 4.2, -112], 54), media: c([-76.4, 1.7, -99], [-72, 1.8, -109.6]), marcas: [m(-74, -104.6), m(-70, -105.4)], horas: "7, 17" },
  plataforma: { aberta: c([-88, 4.4, -113], [-72, 2, -128], 52), media: c([-81.6, 2.8, -120.5], [-70, 2, -129], 48), marcas: [m(-76, -124.4, -0.6, 1), m(-77.6, -127, -0.6, 1)], horas: "7, 17", nota: "por baixo da cobertura; quem espera o trem" },
  // o rio
  ponte: { aberta: c([-25, 12.4, 3.6], [6, 7.6, -3.4], 50), media: c([6.4, 8.6, -7.2], [1.6, 8.1, -1]), marcas: [m(1.6, 0.9, 0.6, 7), m(3.4, -6.6, PI, 7)], horas: "7, 18, 21", nota: "em cima, na calçada" },
  pilar: { aberta: c([17, 1.4, 25], [0, 3.6, -3], 50), media: c([3.8, 6.4, 7.6], [0, 6, 0]), marcas: [m(-1.2, 0.5, 0, 5.03), m(1.2, 0.5, 0, 5.03)], horas: "6, 21", nota: "embaixo da ponte; é aqui que ele a segura e a mãe trabalha" },
  rio: { aberta: c([-6, 2.2, 74], [2, 5, 0], 48), media: c([25, 0.2, 14], [36, 2.4, 6]), marcas: [m(37, 12, -PI / 2), m(37, 18, -PI / 2)], horas: "7, 18", nota: "a cidade vista da água, com a serra atrás da ponte" },
  // margem leste, a da escola
  duda: { aberta: c([29, 12.6, -33], [44, 10.4, -38]), media: c([40.2, 11.8, -36.8], [44.3, 11.4, -38.6]), marcas: [m(42, -36, -PI / 2), m(42, -31, -PI / 2)], horas: "21", nota: "a janela dela, no 3º andar, olha para a ponte" },
  teatro: { aberta: c([30, 4.4, 24], [51, 9.4, 44], 52), media: c([42.6, 1.7, 36.6], [48.4, 1.7, 43]), marcas: [m(45.6, 40.6, -PI / 2), m(45.8, 47, -PI / 2)], horas: "18, 21" },
  ensaio: { aberta: c([45.4, 16, 37.8], [56, 16.2, 38.2]), media: c([51.8, 16.4, 36.8], [57, 16.1, 34.8], 52), marcas: [], horas: "12, 18", nota: "o coral no 5º andar, pela janela" },
  largo: { aberta: c([101, 7, 25], [80, 1.4, 11]), media: c([88.4, 1.6, 19.6], [81, 1.4, 13]), marcas: [m(84, 15.4, 0.6), m(79.6, 14.4, 0.9)], horas: "12, 21", nota: "a praça do teatro, com o vendedor de balões" },
  escola: { aberta: c([133, 6, -9], [150, 4.6, -35], 52), media: c([146.6, 1.6, -24.4], [150, 1.7, -34]), marcas: [m(149.4, -29.4), m(152.4, -29.8, -0.2)], horas: "7, 17" },
  torre: { aberta: c([164, 15, -13], [150, 10.6, -34]), media: c([153.6, 12.6, -25.4], [150, 11.4, -34]), marcas: [], horas: "7, 18, 0", nota: "o relógio; de noite o mostrador é escuro: acenda (USO.md)" },
  corredor: { aberta: c([133.4, 2, -41.6], [152, 1.1, -41.8], 58), media: c([145.8, 1.4, -40.7], [142, 1.1, -42]), marcas: [m(143.4, -41.8, 0.9), m(155, -41.6, -PI / 2)], horas: "7, 12" },
  cantina: { aberta: c([158, 2.3, -38.6], [163.6, 0.9, -44], 56), media: c([160.8, 1.1, -39.6], [161.7, 0.9, -42]), marcas: [m(163.4, -40.6, -0.3), m(160, -42.4, 0.3)], horas: "12" },
  sala: { aberta: c([135.4, 2.1, -43.8], [138.6, 0.9, -50.4], 58), media: c([139.6, 1.3, -48.4], [138.4, 1, -51.4]), marcas: [m(140.4, -45.6, 0), m(136.4, -46.4, 0.4)], horas: "7, 12", nota: "a carteira dele é a da janela; a serra está atrás do vidro" },
  patio: { aberta: c([133, 6, -55], [152, 0.8, -70], 52), media: c([145.2, 1.4, -62.4], [150.6, 1.1, -68.4]), marcas: [m(148.4, -65.4, -0.4), m(152.6, -66.4, -0.6)], horas: "12, 16" },
  campo: { aberta: c([66, 10, 131], [98, 0.6, 105], 52), media: c([75.6, 1.4, 107.4], [70.6, 1.2, 108.6]), marcas: [m(88, 108, 0.4), m(92, 105, 0.2)], horas: "16, 21", nota: "refletores acesos à noite" },
  gil: { aberta: c([168.4, 3.6, -34.8], [182.4, 2.7, -41.2]), media: c([175, 1.75, -40.7], [181.8, 1.72, -40.45], 36), marcas: [m(178.6, -41.9, -PI / 2), m(178.8, -39.1, -PI / 2)], horas: "15, 21", nota: "a janela dos cadernos olha para a escola (oeste); as deixas dele são `casa-do-gil`" },
  menino: { aberta: c([172, 30, 66], [207, 24, 84]), media: c([200.4, 26.8, 81], [207.4, 26, 84]), marcas: [], horas: "21", nota: "a janela do menino da cama, no último andar" },
  // de cima
  serra: { aberta: c([107, 219, -682], [-15, 154, -418], 52), media: c([26, 124, -522], [-1, 90, -474], 55), marcas: [], horas: "6, 18", nota: "o topete de pedra; o ninho" },
  trem: { aberta: c([-46, 14, -205], [-73, 4, -232], 50), media: c([-62, 4, -190], [-73, 3, -212], 50), marcas: [], horas: "7, 17", nota: "a reta da estação; o trem passa quando passa" },
  telhado: { aberta: c([-152, 26, -34], [-112, 12, -30], 52), media: c([-133, 21, -35], [-104, 13, -27], 50), marcas: [], horas: "18, 21" },
  // lajes planas onde se pisa (as três primeiras são vizinhas, na quadra da rua de casa; as duas da avenida também). Altura de qualquer laje: `teto(x, z)` de `alturas.ts`
  telhadoCasa1: { aberta: c([-160.5, 13.8, -40.5], [-166.4, 11, -26], 50), media: c([-167.6, 11.7, -28.6], [-166.5, 11.1, -24.4], 42), marcas: [m(-166.6, -24.4, -2.91, 10.29), m(-163.2, -33.2, 2.79, 10.29)], horas: "7, 17", nota: "vão de 1,1 m até a segunda, ao sul" },
  telhadoCasa2: { aberta: c([-158.8, 13.6, -26.5], [-167, 10.9, -16]), media: c([-166.2, 11.6, -17.6], [-166.4, 11.2, -20.8]), marcas: [m(-166.4, -20.8, 0.06, 10.29), m(-163.3, -18, 2.66, 10.29)], horas: "7, 17", nota: "a terceira fica a 2 m para leste e 3,1 m mais alta" },
  telhadoCasa3: { aberta: c([-166, 16.6, -25], [-155, 13.9, -15.5], 50), media: c([-155.8, 14.7, -12.2], [-159.2, 14.4, -13.2]), marcas: [m(-159.2, -13.2, 1.28, 13.39), m(-151.5, -20, -1.24, 13.39)], horas: "7, 17" },
  telhadoAvenida1: { aberta: c([-132.5, 20.6, -28], [-140.5, 16.9, -13]), media: c([-137.6, 17.9, -15.9], [-138.6, 17.4, -12]), marcas: [m(-138.6, -12, 2.89, 16.49), m(-138, -19.6, 2.56, 16.49)], horas: "7, 18, 23", nota: "a avenida corre embaixo, ao sul; vão de 2 m até a segunda, na mesma altura" },
  telhadoAvenida2: { aberta: c([-118.5, 20.4, -24.5], [-130, 16.9, -12.5]), media: c([-131.6, 17.9, -17.2], [-133.2, 17.4, -12.2]), marcas: [m(-133.2, -12.2, 2.83, 16.49), m(-124.6, -12.6, 2.67, 16.49)], horas: "7, 18, 23" },
  avenidaNoite: { aberta: c([-84, 8.4, -3], [-125, 2, -3], 48), media: c([-127.5, 1.3, -3.6], [-118, 1.45, -2.6], 46), marcas: [m(-124.2, -2.6, -1.86, 0.02)], horas: "21, 23", nota: "ano-novo; ele está no meio da pista: na média, sem: transito, passeio e avenida, mais a <Plateia> (USO.md)" },
  cidade: { aberta: c([-250, 84, 190], [-30, 4, -30], 48), media: c([0, 26, 150], [0, 6, -20], 48), marcas: [], horas: "7, 18, 21", nota: "a cidade inteira, para abrir um episódio" },
  damas: { aberta: c([-138.4, 1.5, -130.6], [-141, 1.35, -126], 40), media: c([-138.9, 1.4, -129.4], [-141, 1.3, -126.4], 34), marcas: [m(-137.4, -127.6, 1.4)], horas: "9 às 18, 21", nota: "seu Dorry e seu Brogy jogam; a cidade atrás" },
} satisfies Record<string, Ponto>;
export type NomePonto = keyof typeof PONTOS;
