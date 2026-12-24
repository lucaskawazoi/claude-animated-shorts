// Prova da sala dos espelhos: `ENTRADA=src/pecas/parque/sala-prova.tsx`, composição SALAlista. Segundos: 0 do chão para a estrela · 1 altura dos olhos · 2 de cima · 3 parede de perto · 4 teto · 5 canto guardado
import React from "react";
import { Composition } from "remotion";
import { Filme, Plano, Saida } from "../../v4/palco";
import { Ciscos } from "../../v4/efeitos";
import { PI, V3, mix, rnd } from "../../v4/num";
import { ComSala, CuboProva, Cordas, EspelhoParque } from "./espelho";
import { AmbienteEspelhos, LuzSala, SalaParque } from "./sala";
type Painel = { a: number; r: number; W: number; H: number; forma: 0 | 1 | 2; s: number; y: number; inc: number };
const PAINEIS: Painel[] = ([[2.7, 9, 0, 1.5, 0, 0], [4.15, 14, 0.3, 1.85, 0, 0], [5.9, 19, 0.1, 2.3, 0, 0], [4.9, 13, 0.2, 1.5, 2.35, 0.34]] as number[][]).flatMap(([r, n, o, h, y, inc], v) => Array.from({ length: n }, (_, i) => { const s = v * 20 + i + 1, H = h * mix(0.93, 1.1, rnd(s * 5)); return { a: ((i + o) / n) * 2 * PI, r: r + 0.4 * (rnd(s) - 0.5), W: H * mix(0.6, 0.74, rnd(s * 3)), H, forma: ((s * 7) % 3) as 0 | 1 | 2, s, y: y ? y + 0.4 * (rnd(s * 13) - 0.5) : 0, inc }; }));
const Cena: React.FC<{ t: number; so?: boolean }> = ({ t, so }) => (<ComSala paineis={PAINEIS}>{t === 8 || t === 9 ? <CuboProva /> : <SalaParque t={t} />}{so ? null : PAINEIS.map((q, i) => <React.Fragment key={i}><EspelhoParque p={[Math.sin(q.a) * q.r, q.y, -Math.cos(q.a) * q.r]} ry={-q.a} W={q.W} H={q.H} forma={q.forma} seed={q.s} t={t} inc={q.inc} longe={q.r > 5.4} v={{ racha: i === 2 ? 1 : 0, po: i === 7 ? 0.9 : 0 }} />{q.inc ? <Cordas q={q} /> : null}</React.Fragment>)}<Ciscos p={[0, 2.2, -1]} s={[11, 4.4, 10]} t={t} n={90} k={0.022} c="#ffe9c8" op={0.7} /></ComSala>);
const V: [V3, V3, number, boolean][] = [[[0.2, 0.42, 1.9], [-0.2, 0.75, -2.4], 50, false], [[0.2, 1.05, 2.2], [0, 1.35, -3], 55, false], [[0, 5.4, 5.2], [0, 0.3, -1], 58, false], [[5.2, 2.2, -4.2], [9.0, 2.3, -4.6], 44, true], [[0, 1.0, 3], [0, 6.0, -3], 62, true], [[4.0, 1.2, -4.6], [6.2, 0.6, -7.2], 40, true], [[0.5, 0.35, 1.2], [0, 0, 0], 40, true], [[-0.75, 1.1, -0.9], [0.05, 0.95, -2.8], 42, false], [[0, 1.25, 0.01], [0, 1.1, -1], 80, true], [[0, 1.25, 0.01], [0.3, -0.5, 1], 80, true], [[0, 1.25, 0.01], [0, 1.1, -1], 80, false]];
const plano = (i: number): Saida => { const [p, l, fov, so] = V[i]; return { arte: 2, cam: { p, l, fov, near: 0.02 }, foco: l, faixa: 6, boke: 0.6, ao: 0.6, ceu: "#1a1024", luz: <><LuzSala /><AmbienteEspelhos /></>, nos: <Cena t={i} so={so} /> } as any; };
export const PL: Plano[] = V.map((_, i) => ({ id: `s${i}`, t0: i, f: () => plano(i) }));
const Ep: React.FC<{ lista?: number[] }> = ({ lista }) => <Filme planos={PL} fim={PL.length} lista={lista} />;
export const RaizSala = () => <Composition id="SALAlista" component={Ep as any} calculateMetadata={({ props }: any) => ({ durationInFrames: Math.max(1, props.lista?.length ?? 7) })} durationInFrames={7} fps={25} width={1920} height={1080} />;
