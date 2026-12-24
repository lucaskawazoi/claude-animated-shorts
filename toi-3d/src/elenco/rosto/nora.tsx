// DONA NORA · reclama alto e separa o pão que você gosta. Nair Bello (o rosto largo, a boca que chega antes dela), Berta Loran (a sobrancelha fina lá em cima, o olho sempre espantado), Inezita Barroso (o maxilar).
// Nenhuma é ela. Misturadas, viram quem é brava de batom: a boca briga, o olho já perdoou.
import React from "react";
import * as THREE from "three";
import type { Def, Pessoa } from "../../v4/atuar";
import type { Proprio } from "../../v4/rosto";
import { cl, mix, sm } from "../../v4/num";
import { GEO, TM, Tubo, toonM, useTubo } from "../../v4/malha";
import { C_ORELHA, ContornoOrelha, Dobra, gau } from "../panos";
import { Forma, Nariz, V, cabeca, desvio, peleDe, v3 } from "./volume";
import { aFrente } from "../../v4/careta";
import { LILAS, Rosto, cara, pesos, proprio, vai } from "./traco";

const PI = Math.PI, VERDE = "#1fb0a0", CREME = "#fff3dc", ROSA = "#e0447f", AMAR = "#ffd23f";
const casca = cabeca({ l: 1, cima: 1, baixo: 0.945, z: 0.985, fino: 0.02, de: 0.4, quina: 0.62, boch: [0.036, -0.56, 0.5], queixo: [0.026, -0.74, 0.26], papo: 0.04, abre: 0.06 });
/** sino: justa onde o cabelo mora, e vai alargando da maçã até o maxilar */
const forma: Forma = (x, y, z, p, o) => { casca(x, y, z, p, o); const el = Math.asin(cl(y, -1, 1)); o[0] *= 1 + 0.045 * sm(0.55, -0.1, el) + 0.045 * gau(el + 0.6, 0.3); if (y < -0.82) { const u = [0, 0, 0], zf = Math.sqrt(1 - Math.min(1, y * y)) + 1e-6; casca(0, y, zf, p, u); o[1] = mix(o[1], u[1] + cl(p.mo) * 0.06 * (cl(zf + 0.4) - cl(z + 0.4)), sm(-0.82, -0.995, y)); } /* embaixo do queixo todas as voltas chegam na mesma altura: sem furo no polo */ };
export const ROSTO: Rosto = { cabe: 1.1,
  olho: { th: 0.314, y: 0.006, w: 0.08, h: 0.087, ci: 0.012, co: 0.012, pico: 0.0, cheio: 1, fundo: 0.86, fcheio: 0.9, irx: 0.06, iry: 0.08, ix: 0, cor: "#a5673a", lc: 0.022, lb: 0.007, sombra: ["#5aa7ea", 0.03], cil: [[0.62, 0.036, 1.0], [0.92, 0.04, 0.55]], feliz: [0.8, 0.1] },
  sobr: { l: 0.165, g: [0.013, 0.026, 0.01], arco: 0.048, pico: 0.5, y: -0.198, x: 0.012, cai: 0.06, cor: "#574d85", mov: 0.55, d: { y: -0.203 } },
  boca: { w: 1.36, lw: 0.018, afina: 0.55, arco: 0.013, y: 0.012, batom: ["#e85f50", 0.017, 0.022], dente: { h: 1, n: 9 } },
  linhas: [
    { par: true, w: 0.0085, p: [[0.33, 0.165], [0.52, 0.2], [0.6, 0.265], [0.58, 0.315]], q: (f) => 0.55 + 0.45 * f.boch }, // do nariz ao maxilar
    { w: 0.0095, p: [[-0.3, 0.392], [-0.14, 0.422], [0.14, 0.422], [0.3, 0.392]] }, // a papada
    { par: true, w: 0.009, p: [[0.045, -0.06], [0.036, -0.1], [0.055, -0.14]], q: (f, w) => w.ra },
  ],
  rubor: [0.78, 0.175, 0.12, 0.066, 0.42],
  jeito: (c, w) => { const feliz = w.ri * (1 - w.ve), calma = (1 - feliz) * (1 - w.su) * (1 - w.ra) * (1 - w.tr) * (1 - w.me) * (1 - w.ve);
    // parada: a boca já está reclamando, o olho não
    c.mc -= 0.1 * calma; c.ms += 0.34 * calma; /* de lado: ela já sabe quem foi */ c.b1 += 0.42 * calma; c.boch = feliz;
    // o sorriso escapa e ela tenta segurar
    const segura = feliz * (1 - w.gar); vai(c, "ms", 0.55, segura); vai(c, "mc", 0.85, segura); c.aperta = 0.18 * segura; c.mw *= 1 - 0.06 * segura; vai(c, "lb", 0.4, feliz * sm(0.1, 0.4, c.o0)); c.b1 += 0.4 * segura; c.b0 -= 0.1 * segura;
    // susto: a sobrancelha passa dos óculos e quase entra no cabelo
    vai(c, "shk", 0.4, w.su); vai(c, "o0", 1.22, w.su); vai(c, "o1", 1.22, w.su); vai(c, "b0", 0.85, w.su); vai(c, "b1", 0.95, w.su); vai(c, "mo", 0.46, w.su); vai(c, "mr", 0.8, w.su); vai(c, "mw", 0.62, w.su); vai(c, "a0", 0.2, w.su); vai(c, "a1", 0.2, w.su);
    // raiva: a cara de todo dia. Boca aberta, larga, com dente
    vai(c, "mo", 0.56, w.ra); vai(c, "te", 0.66, w.ra); vai(c, "li", 0.8, w.ra); vai(c, "mw", 0.86, w.ra); vai(c, "mc", -0.42, w.ra); vai(c, "ms", 0, w.ra); vai(c, "a0", -0.85, w.ra); vai(c, "a1", -0.85, w.ra); vai(c, "b0", -0.75, w.ra); vai(c, "b1", -0.75, w.ra); vai(c, "la", 0.6, w.ra); vai(c, "o0", 0.86, w.ra); vai(c, "o1", 0.86, w.ra);
    // mentira («não gosto de ninguém»): olho para o teto e bico de lado
    vai(c, "gx", -0.7, w.me); vai(c, "gy", 1, w.me); vai(c, "o0", 0.95, w.me); vai(c, "o1", 0.95, w.me); vai(c, "mw", 0.3, w.me); vai(c, "mc", -0.25, w.me); vai(c, "ms", 0.35, w.me); c.mx += 0.3 * w.me; vai(c, "b0", 0.2, w.me); vai(c, "b1", 0.75, w.me); vai(c, "a0", 0.1, w.me); vai(c, "a1", 0.1, w.me);
    // vergonha: cora, os óculos escorregam (em `Extras`) e ela olha por cima deles
    vai(c, "gx", 0.15, w.ve); vai(c, "gy", 0.9, w.ve); vai(c, "o0", 1, w.ve); vai(c, "o1", 1, w.ve); vai(c, "mv", 0, w.ve); vai(c, "mc", -0.1, w.ve); vai(c, "ms", 0.3, w.ve); vai(c, "mw", 0.32, w.ve); c.my += 0.45 * w.ve; vai(c, "a0", 0.5, w.ve); vai(c, "a1", 0.5, w.ve); vai(c, "b0", 0.35, w.ve); vai(c, "b1", 0.35, w.ve); },
};

// ---------------- o que ela já trazia: óculos de gatinho, correntinha de contas, brinco ----------------
/** contorno da lente (lado `s`): redonda embaixo, e o canto de fora sobe em asa */
const lente = (s: number, t: number, k = 1): [number, number] => { const c = Math.cos(t), q = Math.sin(t), asa = gau(Math.atan2(Math.sin(t - 0.6), Math.cos(t - 0.6)), 0.24); return [s * (0.13 * k * Math.sign(c) * Math.abs(c) ** 0.9 + 0.05 * asa), 0.12 * k * q + 0.05 * asa + 0.012 * gau(t - 2.1, 0.5)]; };
const aroG = [-1, 1].map((s) => { const n = 64, t = new Tubo(n, 10); t.c0 = t.c1 = 0; t.set(Array.from({ length: n }, (_, i) => { const a = (i / (n - 1)) * 2 * PI + 3.6, [x, y] = lente(s, a); return V(x, y, 0); }), (u) => { const a = u * 2 * PI + 3.6, e = 0.0128 + 0.009 * gau(Math.atan2(Math.sin(a - 1.0), Math.cos(a - 1.0)), 0.7); return [e, 0.017]; }, V(0, 0, 1)); return t.g.clone(); });
const vidroG = [-1, 1].map((s) => new THREE.ShapeGeometry(new THREE.Shape(Array.from({ length: 48 }, (_, i) => { const [x, y] = lente(s, (i / 48) * 2 * PI, 0.98); return new THREE.Vector2(x, y); }))));
const pele = peleDe(forma), jeito = cara(ROSTO), base = proprio(ROSTO);
/** a boca aberta estica o batom: quanto mais ela grita, mais fina a tinta */
const boca: Proprio["boca"] = (g, d, f, t, S) => { const k = sm(0.05, 0.3, f.mo), [cor, a, b] = ROSTO.boca.batom!; (k > 0 ? proprio({ ...ROSTO, boca: { ...ROSTO.boca, batom: [cor, mix(a, 0.009, k), mix(b, 0.012, k)] } }) : base).boca(g, d, f, t, S); };
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az, sx, sz }) => { const f = jeito(p), w = pesos(p), ds = desvio(az), ha = [useTubo(9, 8), useTubo(9, 8)], pt = useTubo(9, 8), co = [useTubo(16, 6), useTubo(16, 6)], cai = 0.2 * w.ve - 0.02 * f.boch;
  // o rosto escorrega para o lado da câmera, e os óculos vão junto (a lente de lá fica). `cai` = escorregam no nariz
  const ol = [-1, 1].map((s) => { const a = s * 0.312 + ds * (s === Math.sign(az) ? 1 : 0.45), C = pele(a, -0.075 - cai, 0.042 + 0.12 * cai + aFrente(p), p); return { s, C, e: s === Math.sign(az) ? 1 : 1 - sm(1.32, 1.5, Math.abs(az)), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.05 + 0.4 * cai, a * 0.72, 0, "YXZ")) }; }), pto = (k: number, x: number, y: number, z = 0) => V(x, y, z).multiplyScalar(ol[k].e).applyQuaternion(ol[k].q).add(ol[k].C), A = pto(0, 0.122, 0.022), Bq = pto(1, -0.122, 0.022), topo = pele(ds * 0.6, 0.015 - cai, 0.062 + 0.2 * cai, p);
  return (<><Nariz lod={lod} az={az} ri={f.boch} fun={0.8 * w.ra} n={{ y: -0.118, p: [0.15, 0.132, 0.16], sobe: 0.1, ol: [0.5, 0.85], risco: [0.052, 0.0062] }} />
    {ol.map(({ s, C, q, e }, k) => { const H = pto(k, s * 0.165, 0.092); return <React.Fragment key={s}><group position={v3(C)} quaternion={q} visible={e > 0.02} scale={Math.max(0.01, e)}><TM geo={aroG[k]} c={ROSA} ol={0.45} /><mesh visible={!aFrente(p)} geometry={vidroG[k]} material={toonM("#cfe4ff", "skin", undefined, { op: 0.1, side: THREE.DoubleSide })} renderOrder={6} /><mesh visible={!aFrente(p)} position={[-0.056, 0.03, 0.012]} rotation={[0, 0, 0.5]} material={toonM("#ffffff", "skin", undefined, { op: 0.3 })} renderOrder={7}><planeGeometry args={[0.022, 0.09]} /></mesh>{lod < 2 ? [0, 1].map((n) => <mesh key={n} geometry={GEO.sphL} material={toonM(n ? "#ffffff" : AMAR)} position={[s * (0.142 - 0.026 * n), 0.114 + 0.002 * n, 0.015]} scale={[0.016, 0.016, 0.012]} />) : null}</group>
      <TM geo={ha[k].set(Array.from({ length: 9 }, (_, n) => { const u = n / 8, ai = Math.atan2(H.x, H.z), el = mix(Math.asin(cl(H.y / H.length(), -1, 1)), 0.09, u); return n ? pele(mix(ai, s * 1.52, u), el, mix(H.length() - 0.5, 0.018, sm(0, 0.35, u)), p) : H; }), () => [0.012, 0.0155], V(0, 1, 0))} c={ROSA} ol={0.45} />
      {lod < 2 ? (() => { const cam = (u: number) => { const g = Math.sin(PI * u ** 0.72); return pele(s * mix(1.16, 2.55, u ** 1.15), mix(0.08, -0.82, u) - 0.42 * g, 0.04 + 0.024 * g, p).add(V(sx * 0.14 * g, 0, sz * 0.14 * g)); }; return <><mesh geometry={co[k].set(Array.from({ length: 16 }, (_, n) => cam(n / 15)), () => [0.006, 0.006], V(0, 0, 1))} material={toonM("#c98a2a")} />{Array.from({ length: 15 }, (_, n) => <TM key={n} geo={GEO.sphL} c={n % 4 === 0 ? AMAR : n % 4 === 2 ? VERDE : CREME} p={v3(cam((n + 0.4) / 15))} s={n % 2 ? 0.026 : 0.041} ol={0.45} />)}</>; })() : null}
      <group position={[s * 0.55, -0.075, -0.02]} rotation={[0.06, -s * 0.42, -s * 0.1]}><TM geo={GEO.sphM} c="#ffffff" mk="skin" s={[0.075, 0.21, 0.155]} ol={0.85} />{lod < 2 ? <ContornoOrelha s={[0.075, 0.21, 0.155]} /> : null}{lod < 2 ? <Dobra material={toonM(LILAS)} position={[s * 0.036, 0.012, 0.004]} rotation={C_ORELHA} scale={[0.078, 0.115, 0.13]} /> : null}
        <group position={[s * 0.012, -0.1, 0.014]} rotation={[sz * 0.9, 0, -sx * 0.9]}><TM geo={GEO.sphM} c={AMAR} p={[0, -0.036, 0]} s={0.078} ol={0.8} /><mesh geometry={GEO.sphL} material={toonM("#fff3b0")} position={[-0.012, -0.022, 0.03]} scale={0.018} /></group></group></React.Fragment>; })}
    <TM geo={pt.set(Array.from({ length: 9 }, (_, n) => { const u = n / 8, m = 1 - u; return V(0, 0, 0).addScaledVector(A, m * m).addScaledVector(topo.clone().multiplyScalar(2).addScaledVector(A, -0.5).addScaledVector(Bq, -0.5), 2 * u * m).addScaledVector(Bq, u * u); }), () => [0.0125, 0.0125], V(0, 1, 0))} c={ROSA} ol={0.45} /></>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, blush: 0, bags: 0, pesada: undefined, wr: false, lashes: false, proprio: { ...base, boca } } });
