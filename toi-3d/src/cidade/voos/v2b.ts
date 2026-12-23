// VOO 2, trecho F (17,3 a 34,6 s no relógio dele) · prefeitura, telhados, estação, quintais, rua de casa, bombeiros, o pé do muro. A PRIMEIRA e a ÚLTIMA parada são fronteira: não mude lugar, olhar nem lente delas (a última é a câmera da CORRIDA no segundo 0).
import type { Deixa, Parada } from "../direcao";
export const ROTA: Parada[] = [
    { t: 17.3, em: [-50.5, 28, 14], olha: [-50, 10, -26], fov: 60 },
    { t: 17.9, em: [-45.6, 9.6, -14], olha: "prefeito", fov: 54 },
    { t: 19.2, em: [-46.4, 7.6, -20.4], olha: "prefeito", fov: 46, nota: "ESPIADA: o prefeito faz conta no ar" },
    { t: 19.8, em: [-43, 17, -28], olha: [-60, 14, -80], fov: 60 },
    { t: 20.6, em: [-66, 25, -66], olha: [-82, 6, -112], fov: 62, nota: "a estação e o relógio" },
    { t: 21.6, em: [-95, 7, -105], olha: [-80, 2.6, -122], fov: 60 },
    { t: 22.2, em: [-85, 3.0, -118], olha: [-72, 2.2, -127], fov: 56, nota: "por baixo da cobertura" },
    { t: 23.6, em: [-81.6, 2.8, -120.5], olha: [-70, 2.0, -129], fov: 48, nota: "ESPIADA: quem espera o trem" },
    { t: 24.6, em: [-96, 13, -126], olha: [-126, 6, -104], fov: 62 },
    { t: 25.7, em: [-142, 9, -94], olha: [-164, 4, -70], fov: 62, nota: "quintais" },
    { t: 26.7, em: [-163.8, 5, -68], olha: [-160, 5, -40], fov: 60, nota: "entre as duas casas" },
    { t: 27.7, em: [-161.5, 14, -36], olha: [-158.4, 1.6, 4], fov: 60 },
    { t: 28.8, em: [-157.4, 1.7, -1.2], olha: "bombeiros", fov: 50 },
    { t: 30.2, em: [-157.8, 1.7, -0.2], olha: "bombeiros", fov: 46, nota: "ESPIADA: os bombeiros e o cano" },
    { t: 31.2, em: [-147.5, 6, 1], olha: [-144, 1, 22], fov: 60 },
    { t: 32.2, em: [-144.6, 6, 17], olha: [-150, 0.8, 22.2], fov: 56 },
    { t: 33.6, em: [-148.6, 1.5, 23.8], olha: [-156.5, 0.9, 21.8], fov: 48, nota: "ele vem" },
    { t: 34.6, em: [-150.33, 0.87, 22.5], olha: [-153.27, 1.09, 21.82], fov: 46, pousa: 1, nota: "emenda com a CORRIDA" },
];
export const DEIXAS: Deixa[] = [{ quem: "prefeito", faz: "conta", quando: { dist: 12 } }, { quem: "bombeiros", faz: "descem", quando: { dist: 14 } }];
