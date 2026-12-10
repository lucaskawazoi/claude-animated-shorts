// Mostrador do episódio da lavanderia: a face creme vazia do mostrador.png (aro cromado) ganha, por código, as duas faixas
// («MONEY PIT» à esquerda, «MONEY PRINTER» à direita), as marcas e o ponteiro. Peça do «The Economics Of», 10/12.
// Uso: MOSTRADOR(xw, yw, d, hw, valor) devolve as duas camadas (a imagem e o desenho por cima, casados na face).
// valor: −1 = fundo do «MONEY PIT», 0 = meio, +1 = fundo do «MONEY PRINTER»; pode ser função do tempo (s).
import React from "react";
import type { Layer } from "./motor";
import { O } from "./kit";
import { DIM, H, useNow } from "./camadas";

// face medida no recorte (10/12): centro (0,491; 0,498) da imagem, raio 0,375 da largura
const FACE_C: [number, number] = [0.491, 0.498], FACE_R = 0.375;
const ABRE = 125; // graus de cada lado do zero (em cima)
const pol = (a: number, r: number): [number, number] => [r * Math.sin((a * Math.PI) / 180), -r * Math.cos((a * Math.PI) / 180)];
const arco = (a0: number, a1: number, r: number) => {
  const [x0, y0] = pol(a0, r), [x1, y1] = pol(a1, r);
  return `M ${x0} ${y0} A ${r} ${r} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} 1 ${x1} ${y1}`;
};
const PIT = "#9e2b2f", PRINTER = "#1d7f6a", TINTA = "#173b3a", CREME = "#f7eed6", OURO = "#d9a93f";

export const Mostrador: React.FC<{ w: number; h: number; valor: number | ((t: number) => number); esq?: string; dir?: string; tremor?: number }> =
  ({ w, h, valor, esq = "MONEY PIT", dir = "MONEY PRINTER", tremor = 1 }) => {
    const NOW = useNow();
    const v = typeof valor === "number" ? valor : valor(NOW);
    const ang = Math.max(-1, Math.min(1, v)) * ABRE + tremor * (1.6 * Math.sin(NOW * 9.3) + 0.8 * Math.sin(NOW * 23.1));
    const [px, py] = pol(ang, 300), [ex, ey] = pol(ang + 90, 24), [bx, by] = pol(ang + 180, 70);
    return (
      <svg viewBox="-500 -500 1000 1000" style={{ width: w, height: h, overflow: "visible" }}>
        <defs>
          <path id="mPit" d={arco(-ABRE + 3, -4, 392)} />
          <path id="mPrinter" d={arco(4, ABRE - 3, 392)} />
        </defs>
        {/* faixas coloridas junto do aro */}
        <path d={arco(-ABRE, -1, 392)} fill="none" stroke={PIT} strokeWidth={136} />
        <path d={arco(1, ABRE, 392)} fill="none" stroke={PRINTER} strokeWidth={136} />
        {/* marcas por dentro das faixas */}
        {Array.from({ length: 21 }, (_, i) => {
          const a = -ABRE + (i * 2 * ABRE) / 20, big = i % 5 === 0, [x0, y0] = pol(a, 312), [x1, y1] = pol(a, big ? 250 : 282);
          return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={TINTA} strokeWidth={big ? 14 : 7} strokeLinecap="round" />;
        })}
        <text fontFamily="Baloo" fontWeight={800} fontSize={104} fill={CREME} letterSpacing={3}>
          <textPath href="#mPit" startOffset="50%" textAnchor="middle" dominantBaseline="central">{esq}</textPath>
        </text>
        <text fontFamily="Baloo" fontWeight={800} fontSize={88} fill={CREME} letterSpacing={1}>
          <textPath href="#mPrinter" startOffset="50%" textAnchor="middle" dominantBaseline="central">{dir}</textPath>
        </text>
        {/* ponteiro: sombra, haste e cubo dourado */}
        <polygon points={`${px + 8},${py + 12} ${ex + 8},${ey + 12} ${bx + 8},${by + 12} ${-ex + 8},${-ey + 12}`} fill="rgba(20,30,30,.28)" />
        <polygon points={`${px},${py} ${ex},${ey} ${bx},${by} ${-ex},${-ey}`} fill="#1b2626" />
        <circle r={52} fill={OURO} stroke="#7a5316" strokeWidth={8} />
        <circle r={18} fill="#1b2626" />
      </svg>
    );
  };

// as duas camadas casadas: a imagem (centro em xw, yw; altura hw em mundo) e o desenho do tamanho exato da face
export const MOSTRADOR = (xw: number, yw: number, d: number, hw: number, valor: number | ((t: number) => number), extra: Partial<Layer> = {}): Layer[] => {
  const m = DIM["mostrador"], ww = (hw * m.w) / m.h, D = 2 * FACE_R * ww;
  const cx = xw + (FACE_C[0] - 0.5) * ww, cy = yw + (FACE_C[1] - 0.5) * hw;
  return [O("mostrador", xw, yw, d, hw, { sharp: true, ...extra }),
    H((w, h) => <Mostrador w={w} h={h} valor={valor} />, cx, cy, d - 0.01, D, D, { ...extra })];
};
