// As horas do dia na cidade: cor do céu, sol, ar e janela por hora (número: 6.83 = 6h50). Entre duas linhas da tabela, mistura. Tudo o que muda com a hora sai daqui.
import * as THREE from "three";
import { V3, cl, mix } from "../v4/num";
type L = { h: number; zen: string; hor: string; /** horizonte do lado oposto ao sol */ opo: string; /** halo em volta do sol */ halo: string; sol: string; si: number; el: number; az: number; hs: string; hc: string; hi: number; nev: string; dens: number; /** altura em que a névoa cai para 1/e */ alt: number; jan: number; acesa: number; noite: number };
// az = graus a partir do leste (+x) para o sul (+z). Verão no hemisfério sul: nasce um pouco ao sul do leste, some ao sul do oeste.
const T: L[] = [
  { h: 0, zen: "#0a1140", hor: "#2b3488", opo: "#232a74", halo: "#6f7fe0", sol: "#b9c6ff", si: 0.85, el: 42, az: 250, hs: "#5b68c4", hc: "#2b2a66", hi: 1.25, nev: "#2a3384", dens: 0.0012, alt: 60, jan: 1, acesa: 0.34, noite: 1 },
  { h: 4.8, zen: "#101a55", hor: "#3f489f", opo: "#2b3488", halo: "#7d86e0", sol: "#b9c6ff", si: 0.8, el: 26, az: 230, hs: "#6572cc", hc: "#33316f", hi: 1.3, nev: "#3a439a", dens: 0.0016, alt: 40, jan: 1, acesa: 0.12, noite: 1 },
  { h: 5.6, zen: "#25439a", hor: "#ff9d7a", opo: "#6d78c8", halo: "#ffb37a", sol: "#ff9a6a", si: 0.9, el: 5, az: 20, hs: "#8c9be6", hc: "#5a4c92", hi: 1.55, nev: "#9b93d6", dens: 0.0017, alt: 26, jan: 0.9, acesa: 0.2, noite: 0.55 },
  { h: 6.3, zen: "#3d74cf", hor: "#ffc48f", opo: "#a9b0e6", halo: "#ffcf86", sol: "#ffb070", si: 2.6, el: 9, az: 22, hs: "#aebcf4", hc: "#8a6ea4", hi: 1.5, nev: "#e8b7b4", dens: 0.0014, alt: 24, jan: 0.55, acesa: 0.2, noite: 0.15 },
  { h: 6.9, zen: "#3c86e0", hor: "#ffe0b0", opo: "#b9d2f6", halo: "#ffe19a", sol: "#ffc98a", si: 3.4, el: 15, az: 25, hs: "#bccdfb", hc: "#a98aa6", hi: 1.45, nev: "#f0cdb6", dens: 0.001, alt: 26, jan: 0.25, acesa: 0.12, noite: 0 },
  { h: 7.6, zen: "#2f86e6", hor: "#dff0ff", opo: "#bfe0ff", halo: "#fff0c0", sol: "#ffe6bd", si: 3.6, el: 27, az: 28, hs: "#cbdafc", hc: "#b5a3bd", hi: 1.45, nev: "#d9e6f6", dens: 0.0007, alt: 34, jan: 0, acesa: 0.05, noite: 0 },
  { h: 12, zen: "#2f86e6", hor: "#c9e9ff", opo: "#c3e6ff", halo: "#ffffff", sol: "#fff5e0", si: 3.5, el: 58, az: 80, hs: "#d5defa", hc: "#c3b4c6", hi: 1.4, nev: "#d4eaff", dens: 0.0005, alt: 60, jan: 0, acesa: 0.05, noite: 0 },
  { h: 16.5, zen: "#3a85dc", hor: "#ffe6bd", opo: "#c0dcf8", halo: "#ffe7a8", sol: "#ffd79a", si: 3.3, el: 24, az: 158, hs: "#c4d2fa", hc: "#b392a6", hi: 1.3, nev: "#f0d8c0", dens: 0.0007, alt: 40, jan: 0.1, acesa: 0.08, noite: 0 },
  { h: 18, zen: "#3f5fc0", hor: "#ff9f6e", opo: "#9a8fd6", halo: "#ffc070", sol: "#ff9a58", si: 2.4, el: 7, az: 168, hs: "#a7a9ec", hc: "#8f6596", hi: 1.3, nev: "#e09a98", dens: 0.001, alt: 34, jan: 0.8, acesa: 0.35, noite: 0.1 },
  { h: 18.9, zen: "#1d2f86", hor: "#c76f9a", opo: "#4a4fa8", halo: "#ff9a7a", sol: "#a99cf0", si: 0.8, el: 20, az: 200, hs: "#6f78d0", hc: "#4a3f80", hi: 1.3, nev: "#6d62b4", dens: 0.0012, alt: 40, jan: 1, acesa: 0.6, noite: 0.7 },
  { h: 20, zen: "#0c1448", hor: "#34409a", opo: "#2a3384", halo: "#7a86e6", sol: "#b9c6ff", si: 0.9, el: 40, az: 235, hs: "#6470cc", hc: "#33306e", hi: 1.3, nev: "#2f3990", dens: 0.0011, alt: 60, jan: 1, acesa: 0.62, noite: 1 },
  { h: 24, zen: "#0a1140", hor: "#2b3488", opo: "#232a74", halo: "#6f7fe0", sol: "#b9c6ff", si: 0.85, el: 42, az: 250, hs: "#5b68c4", hc: "#2b2a66", hi: 1.25, nev: "#2a3384", dens: 0.0012, alt: 60, jan: 1, acesa: 0.34, noite: 1 },
];
export type Hora = Omit<L, "h" | "el" | "az"> & { dir: V3 };
const C = (a: string, b: string, u: number) => `#${new THREE.Color(a).lerp(new THREE.Color(b), u).getHexString()}`;
export const hora = (h: number): Hora => { h = ((h % 24) + 24) % 24; let i = 0; while (i < T.length - 2 && h > T[i + 1].h) i++; const a = T[i], b = T[i + 1], u = cl((h - a.h) / (b.h - a.h)), c = (k: "zen" | "hor" | "opo" | "halo" | "sol" | "hs" | "hc" | "nev") => C(a[k], b[k], u), n = (k: "si" | "el" | "az" | "hi" | "dens" | "alt" | "jan" | "acesa" | "noite") => mix(a[k], b[k], u), el = (n("el") * Math.PI) / 180, az = (n("az") * Math.PI) / 180;
  return { zen: c("zen"), hor: c("hor"), opo: c("opo"), halo: c("halo"), sol: c("sol"), hs: c("hs"), hc: c("hc"), nev: c("nev"), si: n("si"), hi: n("hi"), dens: n("dens"), alt: n("alt"), jan: n("jan"), acesa: n("acesa"), noite: n("noite"), dir: [Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az)] }; };
