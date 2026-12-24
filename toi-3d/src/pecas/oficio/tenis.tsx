// O TÊNIS de todo mundo (arte 2): sola de borracha com sulco, biqueira, lona costurada, lingueta, ilhós de metal, cadarço de verdade.
// Tudo nasce de uma fórmula só, `U(a, t)`: `a` dá a volta no pé (0 = ponta, ±0,5 = calcanhar) e `t` sobe da sola (0) à boca (1). Painel, costura e risco moram em (a, t).
// O que só quem revê acha (só no herói): a mordida do Quase no calcanhar esquerdo, a ponta do cadarço mastigada, o raio de caneta na biqueira direita.
import React from "react";
import * as THREE from "three";
import { PI, V3, mix, rnd, sm } from "../../v4/num";
import { GEO } from "../../v4/malha";
import type { Def } from "../../v4/atuar";
import { Cano, Copias, P, geo, superficie } from "../formas";

const a3 = (q: THREE.Vector3): V3 => [q.x, q.y, q.z];
/** o contorno do pé direito visto de cima, da ponta para fora e de volta (x > 0 = lado de fora) */
const PE: [number, number][] = [[0.0, 0.288], [0.058, 0.272], [0.098, 0.218], [0.11, 0.155], [0.101, 0.09], [0.087, 0.02], [0.086, -0.045], [0.066, -0.098], [0.0, -0.118], [-0.066, -0.098], [-0.084, -0.045], [-0.08, 0.02], [-0.082, 0.09], [-0.094, 0.155], [-0.093, 0.222], [-0.056, 0.275]];
const CONT = new THREE.CatmullRomCurve3(PE.map(([x, z]) => new THREE.Vector3(x, 0, z)), true, "centripetal");
const volta = (a: number) => CONT.getPoint(((a % 1) + 1) % 1);
const fora = (a: number) => { const d = volta(a + 0.004).sub(volta(a - 0.004)); return new THREE.Vector3(-d.z, 0, d.x).normalize(); };
const Y0 = -0.122, YS = -0.07, YB = 0.05;
/** a pele do tênis */
const U = (a: number, t: number, e = 0): THREE.Vector3 => {
  const f = (s: number) => { const c = volta(a), an = a * PI * 2, fr = 0.5 + 0.5 * Math.cos(an), ponta = fr ** 1.6, bx = 0.078 * Math.sin(an), bz = 0.004 + 0.084 * Math.cos(an), h = YB + 0.016 * (1 - fr) ** 3 + 0.012 * ponta, A = mix(0.02, 0.075, ponta), k = mix(s, s ** 1.6, ponta), y = YS + A * (1 - (1 - s) ** 3) + (h - YS - A) * s, atras = (1 - fr) ** 4, dobra = 0.0034 * Math.exp(-(((s - 0.47 - 0.35 * (Math.abs(Math.cos(PI * a)) - 0.9)) / 0.13) ** 2)) * sm(0.05, 0.12, Math.abs(((a + 0.5) % 1) - 0.5)) * sm(0.33, 0.2, Math.abs(((a + 0.5) % 1) - 0.5)) * Math.sin(s * 62 + 14 * a), b = 0.007 * Math.sin(PI * s) * (1 - 0.6 * ponta) - 0.009 * atras * sm(0.45, 0.85, s) + 0.005 * atras * sm(0.9, 1, s) + dobra; const o = fora(a); return new THREE.Vector3(mix(c.x * 0.965, bx, k) + o.x * b, y, mix(c.z * 0.965 + 0.0026, bz, k) + o.z * b); };
  const q = f(t); if (!e) return q; const du = U(a + 0.003, t).sub(U(a - 0.003, t)), t0 = Math.max(0, t - 0.01), t1 = Math.min(1, t + 0.01), dv = f(t1).sub(f(t0)), n = dv.cross(du).normalize(); if (n.dot(fora(a)) + n.y * 0.6 < 0) n.negate(); return q.addScaledVector(n, e); };
/** um pano sobre a pele: de a0(t) a a1(t), t de t0 a t1, grossura `e` */
const pano = (k: string, a0: (t: number) => number, a1: (t: number) => number, t0: number, t1: number, e: number, nu = 20, nv = 20) => superficie(`tenis-${k}`, (u, w) => { const t = mix(t0, t1, w), q = U(mix(a0(t), a1(t), 1 - u), t, e * Math.min(1, 6 * Math.min(u, 1 - u) + 0.35) * Math.min(1, 6 * Math.min(w, 1 - w) + 0.35)); return a3(q); }, nu, nv);
/** a sola: perfil [para fora, altura] em volta do pé */
const saia = (k: string, pf: [number, number][], a0 = -0.5, a1 = 0.5, rug = 0, nu = 128) => superficie(`tenis-s-${k}`, (u, w) => { const i = w * (pf.length - 1), j = Math.min(pf.length - 2, Math.floor(i)), f = i - j, a = mix(a0, a1, 1 - u), c = volta(a), o = fora(a), d = mix(pf[j][0], pf[j + 1][0], f) + rug * (Math.sin(u * nu * 1.6) > 0 ? 1 : 0) * Math.sin(PI * w); return [c.x + o.x * d, mix(pf[j][1], pf[j + 1][1], f), c.z + o.z * d]; }, nu, (pf.length - 1) * 3);
const tampa = (k: string, y: number, d: number, baixo: boolean) => geo(`tenis-t-${k}`, () => { const s = new THREE.Shape(); for (let i = 0; i <= 80; i++) { const a = i / 80, c = volta(a), o = fora(a), x = c.x + o.x * d, z = c.z + o.z * d; i ? s.lineTo(x, z) : s.moveTo(x, z); } const g = new THREE.ShapeGeometry(s, 4); g.rotateX(baixo ? PI / 2 : -PI / 2); if (!baixo) g.scale(1, 1, -1); g.translate(0, y, 0); if (!baixo) { const ix = g.index!; for (let i = 0; i < ix.count; i += 3) { const q = ix.getX(i); ix.setX(i, ix.getX(i + 2)); ix.setX(i + 2, q); } g.computeVertexNormals(); } return g; });
/** borda da abertura: onde a lona se divide para o cadarço */
const GAR = (t: number) => mix(0.034, 0.075, sm(0.4, 1, t)), T0 = 0.43;
const ILHOS = [0.5, 0.63, 0.76, 0.89];
/** pespontos ao longo de um caminho em (a, t) */
const ponto = geo("tenis-ponto", () => { const g = new THREE.CapsuleGeometry(0.00085, 0.0042, 4, 8); g.rotateZ(PI / 2); return g; });
const fila = (f: (u: number) => [number, number], n: number, e = 0.0052): [V3, V3][] => Array.from({ length: n }, (_, i) => { const [a, t] = f((i + 0.5) / n), [b, r] = f((i + 0.95) / n), p = U(a, t, e), d = U(b, r, e).sub(p).normalize(), ex = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), d)); return [a3(p), [ex.x, ex.y, ex.z]] as [V3, V3]; });
const COST = (() => { const L: [V3, V3][] = []; for (const k of [-1, 1]) { L.push(...fila((u) => { const t = mix(T0 + 0.05, 0.985, u); return [k * (GAR(t) + 0.008), t]; }, 15), ...fila((u) => { const t = mix(0.06, 0.985, u); return [k * (GAR(Math.max(t, T0)) + mix(0.105, 0.058, t)), t]; }, 24, 0.0036), ...fila((u) => [k * 0.468, mix(0.05, 0.96, u)], 18)); } for (const q of [0, 0.028]) L.push(...fila((u) => { const a = mix(-0.17, 0.17, u); return [a, 0.4 - q - 5.5 * a * a]; }, 26, 0.0042)); return L; })();
const ponta = (p: V3[], d = 0.0092) => ({ pts: p, d });

/** o raio dele, de caneta azul: contorno e hachura (nunca um risco só, que vira letra) */
const RAIO = (() => { const O = [[0.42, 1], [-0.4, 0.05], [-0.02, 0.05], [-0.36, -1], [0.5, 0.2], [0.1, 0.2], [0.42, 1]] as [number, number][], cx = -0.045, ct = 0.2, em = ([x, y]: [number, number]) => a3(U(cx + x * 0.036, ct + y * 0.105, 0.0046));
  const dentro = (y: number) => { const X: number[] = []; for (let i = 1; i < O.length; i++) { const [a, b] = [O[i - 1], O[i]]; if ((a[1] > y) !== (b[1] > y)) X.push(a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); } return X.sort((p, q) => p - q); }, H: V3[][] = []; for (let y = -0.85; y < 0.95; y += 0.13) { const X = dentro(y), Z = dentro(y + 0.09); if (X.length > 1 && Z.length > 1) H.push([em([X[0], y]), em([Z[Z.length - 1], y + 0.09])]); } return [O.flatMap((p, i) => (i ? [0.33, 0.66, 1].map((u) => em([mix(O[i - 1][0], p[0], u), mix(O[i - 1][1], p[1], u)])) : [em(p)])), ...H]; })();

export const TenisNovo: React.FC<{ d: Def; lod: number; /** −1 esquerdo, +1 direito */ pe?: 1 | -1; /** desamarrado, sem o laço */ solto?: boolean }> = ({ d, lod, pe = 1, solto }) => {
  const k = d.lR / 0.095, heroi = /heroi|voce|menino/i.test(d.id), perto = lod < 1, lona = { poeira: 0.8, gasto: 0.35, sem: pe * 3.1 }, L2 = { ...lona, lado: THREE.DoubleSide }, cad = d.shoeD;
  const olho = (q: number, t: number, e = 0.007) => a3(U(q * (GAR(t) + 0.02), t, e)), meio = (t: number, y = 0.012) => a3(U(0, t, y));
  const lacos = React.useMemo(() => { const C: V3[][] = []; ILHOS.forEach((t, i) => { if (i === 0) C.push([olho(-1, t), meio(t, 0.014), olho(1, t)]); else for (const q of [-1, 1]) { const b = ILHOS[i - 1]; C.push([olho(q, b, 0.006), a3(U(q * 0.02, mix(b, t, 0.45), 0.0135 + (q > 0 ? 0.0045 : 0))), a3(U(-q * 0.02, mix(b, t, 0.62), 0.0135 + (q > 0 ? 0.0045 : 0))), olho(-q, t, 0.008)]); } }); return C; }, []);
  const no = U(0, 0.95, 0.017), N = (x: number, y: number, z: number): V3 => [no.x + x, no.y + y, no.z + z];
  return (<group scale={[k * pe, k, k]}>
    {/* sola: borracha creme, friso de cor, base de fora mais escura e sulcos */}
    <P geo={saia("lado", [[-0.007, Y0], [-0.001, Y0 + 0.0015], [0.003, Y0 + 0.008], [0.0035, -0.092], [0.0025, -0.076], [-0.0015, -0.069], [-0.01, -0.067]])} m="borracha" c="#fff1da" o={{ poeira: 1, gasto: 0.8, sob: "#d9c3a2", lado: THREE.DoubleSide }} />
    <P geo={tampa("baixo", Y0, -0.007, true)} m="borracha" c="#c98a4a" traco={false} o={{ poeira: 1, lado: THREE.DoubleSide }} />
    <P geo={saia("friso", [[0.0028, -0.111], [0.0064, -0.109], [0.0068, -0.1], [0.0062, -0.09], [0.0028, -0.088]])} m="borracha" c={d.shoeD} traco={false} o={{ gasto: 1, sob: "#fff1da", lado: THREE.DoubleSide }} />
    <P geo={saia("bico", [[0.003, -0.119], [0.0085, -0.116], [0.0095, -0.095], [0.008, -0.078], [0.003, -0.074]], -0.15, 0.15, perto ? 0.0014 : 0, 96)} m="borracha" c={d.shoeD} traco={false} o={{ poeira: 1, gasto: 0.3, sob: "#fff1da", lado: THREE.DoubleSide }} />
    {perto ? <Copias geo={geo("tenis-trava", () => new THREE.BoxGeometry(0.026, 0.006, 0.012))} m="borracha" c="#b5763a" ms={Array.from({ length: 44 }, (_, i) => { const z = -0.095 + (i >> 2) * 0.0345, w = z < 0.02 ? 0.062 : 0.078, x = ((i % 4) - 1.5) * w * 0.5; return [[x, Y0 - 0.001, z + (i % 2 ? 0.008 : 0)], [0, (i % 2 ? 1 : -1) * 0.5, 0]] as [V3, V3]; }).filter(([q]) => q[2] < 0.262)} /> : null}
    {/* lona, biqueira, abas do cadarço, reforço do calcanhar */}
    <P geo={pano("lona", () => -0.5, () => 0.5, 0, 1, 0, 128, 34)} m="algodao" c={d.shoe} o={{ ...L2, mancha: 0.8, varia: 0.16, m: 0.11, nf: 1.1 }} />
    <P geo={pano("biqueira", (t) => -Math.sqrt(Math.max(0, (0.415 - t) / 5.5)), (t) => Math.sqrt(Math.max(0, (0.415 - t) / 5.5)), 0, 0.413, 0.0042, 40, 22)} m="borracha" c="#fff3dc" traco={false} o={{ poeira: 0.35, gasto: 1, lasca: 0.16, sob: "#b98f63", mancha: 0.7, varia: 0.12, lado: THREE.DoubleSide }} />
    {[-1, 1].map((q) => <P key={q} geo={pano(`aba${q}`, (t) => (q > 0 ? GAR(t) : -GAR(t) - mix(0.105, 0.058, t) * 0.62), (t) => (q > 0 ? GAR(t) + mix(0.105, 0.058, t) * 0.62 : -GAR(t)), T0, 1, 0.0046, 14, 24)} m="couro" c={d.shoeD} traco={false} o={{ gasto: 1, sob: "#fff1da", lado: THREE.DoubleSide }} />)}
    <P geo={pano("calcanhar", () => 0.462, () => 0.538, 0.02, 1, 0.0046, 14, 24)} m="couro" c={d.shoeD} traco={false} o={{ gasto: 0.9, sob: "#fff1da", lado: THREE.DoubleSide }} />
    {/* lingueta: sobe pela abertura e dobra para fora */}
    <P geo={superficie("tenis-lingua", (u, w) => { const t = mix(0.36, 1.0, w), x = mix(1, -1, u), q = U(x * mix(0.04, 0.066, w), t, -0.004 + 0.0075 * sm(0.02, 0.2, w) + 0.0035 * (1 - x * x) * sm(0.02, 0.2, w)), s = sm(0.8, 1, w); return [q.x * (1 - 0.1 * s), q.y + 0.034 * s * (1 - 0.35 * x * x), q.z + 0.012 * s]; }, 18, 26, 0.006)} m="moletom" c={d.shoe} traco={false} o={{ lado: THREE.DoubleSide, varia: 0.2, mancha: 1, gasto: 0.4, sob: "#e6cfa8" }} />
    {/* boca acolchoada e o lado de dentro */}
    <Cano pts={Array.from({ length: 25 }, (_, i) => { const a = mix(GAR(1) + 0.012, 1 - GAR(1) - 0.012, i / 24); return a3(U(a > 0.5 ? a - 1 : a, 1, -0.003)); })} d={0.017} seg={90} m="moletom" c={d.shoeD} traco={false} o={{ varia: 0.1 }} />
    {perto ? <><P geo={superficie("tenis-dentro", (u, w) => { const a = u - 0.5, q = U(a, 1 - 0.0 * w, 0), c = volta(a); return [mix(q.x * 0.93, c.x * 0.8, sm(0, 1, w)), mix(YB + 0.004, YS + 0.004, w), mix(q.z * 0.93 + 0.0005, c.z * 0.78 + 0.01, sm(0, 1, w))]; }, 60, 12)} m="algodao" c="#5a4a78" traco={false} sh={false} o={{ lado: THREE.DoubleSide }} /><P geo={tampa("palmilha", YS + 0.005, -0.016, false)} m="moletom" c="#ffb648" traco={false} o={{ lado: THREE.DoubleSide, mancha: 1 }} /></> : null}
    {/* ilhós, cadarço e laço */}
    {perto ? <Copias geo={geo("tenis-ilhos", () => new THREE.TorusGeometry(0.0062, 0.0021, 10, 22))} m="latao" c="#ffd27a" ms={ILHOS.flatMap((t) => [-1, 1].map((q) => { const p = U(q * (GAR(t) + 0.02), t, 0.0052), n = U(q * (GAR(t) + 0.02), t, 0.012).sub(p).normalize(), e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), n)); return [a3(p), [e.x, e.y, e.z]] as [V3, V3]; }))} /> : null}
    {lacos.map((c, i) => <Cano key={i} pts={c} d={0.0094} seg={26} m="corda" c={cad} traco={false} o={{ poeira: 0.2, m: 0.05 }} />)}
    {solto || !perto ? null : <>
      <P geo={GEO.esf} p={N(0, 0.002, 0.002)} s={[0.019, 0.014, 0.016]} m="corda" c={cad} o={{ m: 0.05 }} traco={false} />
      {[-1, 1].map((q) => <React.Fragment key={q}><Cano {...ponta([N(q * 0.004, 0.003, 0.002), N(q * 0.03, 0.024, 0.006), N(q * 0.064, 0.016, 0.012), N(q * 0.071, -0.008, 0.018), N(q * 0.046, -0.012, 0.019), N(q * 0.018, -0.003, 0.012), N(q * 0.004, 0.001, 0.005)])} seg={44} m="corda" c={cad} traco={false} o={{ m: 0.05 }} />
        <Cano {...ponta(q > 0 ? [N(0.004, 0, 0.006), N(0.02, -0.004, 0.026), N(0.036, -0.02, 0.044), N(0.047, -0.044, 0.05)] : [N(-0.004, 0, 0.006), N(-0.016, -0.004, 0.03), N(-0.026, -0.018, 0.05), N(-0.024, -0.036, 0.07)], 0.0082)} seg={30} m="corda" c={cad} traco={false} o={{ m: 0.05, poeira: 0.4 }} />
        {heroi && pe < 0 && q < 0 ? Array.from({ length: 7 }, (_, i) => <Cano key={i} pts={[N(-0.024, -0.036, 0.07), N(-0.024 + 0.006 * (rnd(i) - 0.5), -0.043, 0.075 + 0.003 * rnd(i * 3)), N(-0.024 + 0.02 * (rnd(i) - 0.5), -0.05 - 0.004 * rnd(i * 5), 0.08 + 0.012 * (rnd(i * 7) - 0.5))]} d={0.0016} seg={8} m="corda" c="#e8d3ad" traco={false} />) : <Cano pts={q > 0 ? [N(0.0465, -0.042, 0.05), N(0.05, -0.056, 0.0515)] : [N(-0.0242, -0.034, 0.068), N(-0.022, -0.046, 0.079)]} reto seg={6} d={0.0094} m="plasticoBrilho" c={d.shoeD} traco={false} />}</React.Fragment>)}</>}
    {perto ? <Copias geo={ponto} m="algodao" c="#ffe9c4" ms={COST} sh={false} /> : null}
    {/* as marcas do herói */}
    {heroi && perto ? pe > 0 ? <>{RAIO.map((c, i) => <Cano key={i} pts={c} reto d={i ? 0.0013 : 0.0021} seg={i ? 6 : 48} m="plasticoBrilho" c="#2f5bd8" traco={false} sh={false} />)}</>
      : <>{[0, 1, 2, 3, 4, 5].map((i) => { const p = U(0.44 - 0.013 * i, 0.72 + 0.05 * Math.sin((i / 5) * PI), 0.0008); return <P key={i} geo={GEO.sphL} p={a3(p)} s={[0.0075, 0.0095 - 0.001 * (i % 2), 0.0075]} m="algodao" c="#5a3a4a" traco={false} sh={false} />; })}</> : null}
  </group>); };
/** um ponto na pele do tênis (a = volta do pé, 0 na ponta; t = da sola à boca; e = quanto sai dela): para colar coisa nele */
export const naPele = (a: number, t: number, e = 0): V3 => a3(U(a, t, e));
