// A cidade como FUNDO de uma cena da v4 (`Tela`/`Filme`, com as luzes da cena). Mesma assinatura da `Cidade` de `tp2b/lugar-ponte`: troque só o import e passe a câmera.
//   <Cidade t={t} cam={cam.p} luz={1} />     luz 0..1 = quantas janelas (das que ficam acesas às 20h) ainda estão acesas; apagam sempre na mesma ordem
//   janela(i)                                ponto de onde sai o fio i, em janela de verdade, virada para a ponte · `apagaEm(i)` = o valor de `luz` em que ela apaga
// Coordenadas da cena da ponte: água em 0. Em outra cena, `em={[x, y, z]}` = onde fica o zero da cidade.
import React from "react";
import { V3, cl } from "../v4/num";
import { CeuCidade } from "./ar";
import { Cidade as Tudo } from "./Cidade";
import { hora as horaDe } from "./horas";
import { paredesDe } from "./malhas";
import { poeHora } from "./materia";
import { bairro } from "./quarteirao";
const ACESA = 0.62;
export const Cidade: React.FC<{ t: number; cam: V3; luz?: number; hora?: number; em?: V3; sem?: string[]; semCeu?: boolean; nuvens?: number; /** cor que multiplica a cidade: a luz da cena é forte para o rosto, e a cidade fica atrás */ tinta?: string }> = ({ t, cam, luz = 1, hora = 20, em = [0, 3, 0], sem = ["ponte"], semCeu, nuvens = 0.55, tinta = "#8a8ad0" }) => { poeHora(hora, t, { acesa: ACESA * luz - (luz < 0.01 ? 0.05 : 0), nuvens, tinta }); return <>{semCeu ? null : <CeuCidade />}<group position={em}><Tudo cam={[cam[0] - em[0], cam[1] - em[1], cam[2] - em[2]]} t={t} hora={hora} noite={horaDe(hora).noite} sem={sem} /></group></>; };
const fr = (x: number) => x - Math.floor(x), h21 = (x: number, y: number) => { let a = fr(x * 0.1031), b = fr(y * 0.1031), c = fr(x * 0.1031); const d = a * (b + 33.33) + b * (c + 33.33) + c * (a + 33.33); a += d; b += d; c += d; return fr((a + b) * c); };
let J: { p: V3; r: number }[] | undefined;
const janelas = () => (J ??= (() => { const L: { p: V3; r: number }[] = []; for (const w of paredesDe("bairro", bairro)) { const s = Math.floor(w.semente * 4096 + 0.5) / 4096, d: V3 = [-w.o[0], 5 - w.o[1], -2 - w.o[2]], D = Math.hypot(...d); if (D > 150 || Math.abs(w.o[0]) < 33 || (w.n[0] * d[0] + w.n[2] * d[2]) / D < 0.25) continue; for (let i = 0; i < w.nu; i++) for (let j = 0; j < w.nv; j++) { const r = h21(i + s * 131, j + s * 131); if (r < ACESA - 0.02) L.push({ r, p: [w.o[0] + w.du[0] * (i + 0.5) + w.n[0] * 0.1, w.o[1] + w.passo[1] * (j + 0.53), w.o[2] + w.du[2] * (i + 0.5) + w.n[2] * 0.1] }); } } return L; })());
const rn = (n: number) => fr(Math.sin(n * 91.7 + 17.3) * 43758.5453);
export const janela = (i: number, em: V3 = [0, 3, 0]): V3 => { const L = janelas(), q = L[Math.floor(rn(i * 2.3) * L.length)].p; return [q[0] + em[0], q[1] + em[1], q[2] + em[2]]; };
export const apagaEm = (i: number) => { const L = janelas(); return cl(L[Math.floor(rn(i * 2.3) * L.length)].r / ACESA); };
