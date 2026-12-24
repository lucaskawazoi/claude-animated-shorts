// O largo da torre, o que as cenas 1 e 13 a 17 dividem: o palco ao ar livre, o canteiro, o andaime (lá em cima, caindo, deitado nas flores), a plateia virada para o palco. Zero no pé da torre (`TORRE`).
import React from "react";
import { PI, V3, cl, ease, mix, ns, ring, rnd, sm } from "../v4/num";
import { Multidao } from "../cidade/gente";
import { Repete } from "../cidade/malhas";
import { canteiroBaixo } from "../pecas/rua/mobilia";
import { Andaime, AndaimeP } from "../pecas/torre/andaime";
import { Microfone } from "../pecas/torre/microfone";
import { Palco } from "../pecas/torre/palco";

// ---------------- o palco: a leste dele a plateia, à esquerda de quem fala a torre
export const PAL: V3 = [-7.6, 0, 10.2], ALTO = 0.6;
/** do palco ([x para a direita de quem olha, y a partir do tablado, z para a plateia]) para o largo */
export const noPalco = (q: V3): V3 => [PAL[0] + q[2], ALTO + q[1], PAL[2] - q[0]];
/** onde ele fala, e o giro de quem olha para a plateia */
export const XIS: V3 = noPalco([0, 0, 0.62]), PARA_LA = PI / 2;
export const PalcoLargo: React.FC<{ t: number; mic?: { h?: number; incl?: number; treme?: number } }> = ({ mic = {} }) => <Palco p={PAL} ry={PARA_LA} fundo={false} cortina={1}><Microfone p={[0, 0, 1.06]} h={mic.h ?? 0.8} incl={mic.incl} treme={mic.treme} /></Palco>;
/** a plateia sentada na praça, virada para o palco; `ri` 0..1 balança */
export const Plateia: React.FC<{ t: number; cam: V3; ri?: number; n?: number; livre?: number; /** pontos do caminho da câmera: quem está perto de um deles fica fora do plano inteiro, em vez de sumir no meio */ evita?: V3[] }> = ({ t, cam, ri = 0, n = 110, livre = 1.2, evita = [] }) => <Multidao n={n} t={t} cam={cam} v={0.01} perto={cam[1] < 3.4 ? 7 : 0} semente={11} anda={(i) => { const f = Math.floor(i / 11), c = (i % 11) - 5, p: V3 = [-3.2 + f * 1.15 + 0.4 * (rnd(i * 3) - 0.5), 0, 10.4 + c * 1.12 + (f % 2) * 0.5 + 0.4 * (rnd(i * 7) - 0.5)];
  return [cam, ...evita].some((e) => Math.hypot(p[0] - e[0], p[2] - e[2]) < livre) || Math.hypot(p[0], p[2]) < 3.2 ? null : { p: [p[0], (0.015 + 0.06 * ri) * Math.abs(Math.sin(t * (2 + 9 * ri) + i)), p[2]], ry: -PI / 2 + Math.atan2(p[2] - PAL[2], 14) + 0.12 * ns(t * 0.6, i), fase: 0, anda: 0 }; }} />;

// ---------------- o andaime
/** o piso dele em serviço, na frente do mostrador, e o canteiro onde vai parar */
export const POSTO: V3 = [0.15, 7.62, 0.78], CANT: V3 = [3.3, 0, 2.6];
const NOCHAO: V3 = [CANT[0] - 0.1, 0.62, CANT[2] + 0.05], CAI = 1.12;
const CORES = ["#ff5f8f", "#ffd23f", "#ffffff", "#b06be0", "#ff8a3c"];
/** u = segundos desde que o cabo arrebentou (<0 inteiro; > 2 já deitado). Antes de cair ele tomba para a direita e o outro cabo escapa */
export const Queda: React.FC<{ u: number; t: number; flores?: boolean } & Pick<AndaimeP, "cabo" | "no" | "children" | "manivela" | "balanco">> = ({ u, t, flores = true, cabo = 0, no = 0, children, manivela, balanco }) => { const tomba = ease("in", cl(u / 0.42)), y = cl((u - 0.3) / CAI), q = y * y, bate = u - 0.3 - CAI, pulo = bate > 0 ? 0.28 * Math.abs(Math.sin(cl(bate / 0.5) * PI)) * Math.exp(-bate * 3) : 0;
  const p: V3 = u <= 0 ? POSTO : [mix(POSTO[0], NOCHAO[0], y), mix(POSTO[1], NOCHAO[1], q) + pulo, mix(POSTO[2], NOCHAO[2], y)], deita = sm(0, 1, y);
  return (<><Andaime p={p} r={u <= 0 ? undefined : [mix(0, 0.34, deita), mix(0, 0.5, deita), 0.1 * (bate > 0 ? ring(bate, 16, 5) : 0)]} cabo={u > 0 ? 1 : cabo} no={no} t={Math.max(0.05, u)} inclina={u > 0 ? mix(0.62 * tomba, 0.2, deita) : 0} balanco={balanco ?? 0.008 * Math.sin(t * 1.3)} semCabos={y > 0.02} L={3.3} manivela={manivela}>{children}</Andaime>
    {flores ? <Repete nome="tp11-canteiro" n={1} f={(o) => canteiroBaixo(o, 3.8, 2.0, 3, CORES)} onde={() => ({ p: CANT, ry: 0.12 })} /> : null}
    {bate > 0 && bate < 4 ? <Petalas u={bate} /> : null}</>); };
/** as pétalas que a queda levanta; com `u` andando para trás elas voltam para as flores */
export const Petalas: React.FC<{ u: number }> = ({ u }) => (<>{[0, 1, 2].map((c) => <Repete key={c} nome={`tp11-petala${c}`} n={16} sombra={false} f={(o) => o.esf([0, 0, 0], [0.14, 0.03, 0.09], CORES[c], { ol: 0 })} onde={(i) => { const j = i * 3 + c, a = rnd(j) * 2 * PI, v = 1.1 + 1.7 * rnd(j + 5), vy = 2.6 + 2.2 * rnd(j + 9), d = v * (1 - Math.exp(-u * 1.8)), y = 0.6 + (vy / 2.2) * (1 - Math.exp(-u * 2.2)) - 0.55 * u - 0.1 * u * u; return y < 0.05 ? null : { p: [CANT[0] + Math.cos(a) * d + 0.12 * Math.sin(u * 4 + j), y, CANT[2] + Math.sin(a) * d], rx: u * 5 + j, rz: u * 3.3 + j, k: 1 }; }} />)}</>);
