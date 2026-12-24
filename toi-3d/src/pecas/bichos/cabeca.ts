// Cabeça de bicho = uma esfera só, empurrada por «bossas» (focinho, bochecha, testa). Sem emenda entre peças: o contorno corre inteiro.
// Direção: az 0 = frente (+z), + para +x; el + para cima. `sup` devolve o ponto e a normal da pele, para pôr olho, nariz, orelha e pata EM CIMA dela.
import * as THREE from "three";
import { V3 } from "../../v4/num";
import { G, ell } from "../../paint";
import { desenho } from "../../v4/malha";

export type Bossa = [az: number, el: number, alto: number, larg: number];
export type Forma = { id: string; s: V3; b: Bossa[] };
const dirDe = (az: number, el: number, o = new THREE.Vector3()) => o.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
const cache = new Map<string, Cabeca>();
export class Cabeca {
  g: THREE.BufferGeometry; private c: [THREE.Vector3, number, number][];
  constructor(public f: Forma) {
    this.c = f.b.map(([a, e, h, w]) => [dirDe(a, e), h, w]);
    const g = new THREE.SphereGeometry(0.5, 96, 64), p = g.attributes.position as THREE.BufferAttribute, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); this.em(v); p.setXYZ(i, v.x, v.y, v.z); }
    const n = g.attributes.normal as THREE.BufferAttribute, u = new THREE.SphereGeometry(0.5, 96, 64).attributes.position; // normal pela conta da forma, não pelos triângulos: sem facetas no tom de sombra
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(u as THREE.BufferAttribute, i).normalize(); const el = Math.asin(Math.max(-1, Math.min(1, v.y))), az = Math.atan2(v.x, v.z), E = Math.max(-1.52, Math.min(1.52, el)), e = 0.03, N = this.p(az + e, E).sub(this.p(az - e, E)).cross(this.p(az, E + e).sub(this.p(az, E - e))).normalize(); if (Math.abs(el) > 1.52) N.set(0, Math.sign(el), 0); n.setXYZ(i, N.x, N.y, N.z); }
    this.g = g;
  }
  private em(d: THREE.Vector3) { let r = 0.5; for (const [c, h, w] of this.c) { const a = Math.acos(Math.min(1, Math.max(-1, d.dot(c)))); r += 0.5 * h * Math.exp(-((a / w) ** 2)); } const { s } = this.f; d.set(d.x * r * s[0], d.y * r * s[1], d.z * r * s[2]); return d; }
  p(az: number, el: number): THREE.Vector3 { return this.em(dirDe(az, el)); }
  /** ponto da pele (k > 1 afasta) e o giro que põe +z para fora */
  sup(az: number, el: number, fora = 0): { p: V3; q: THREE.Quaternion } {
    const e = 0.02, o = this.p(az, el), a = this.p(az + e, el).sub(this.p(az - e, el)), b = this.p(az, Math.min(1.5, el + e)).sub(this.p(az, el - e)), n = a.cross(b).normalize(); o.addScaledVector(n, fora);
    const x = new THREE.Vector3(0, 1, 0).cross(n).normalize(), y = n.clone().cross(x), q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, n)); return { p: [o.x, o.y, o.z], q };
  }
}
export const cabeca = (f: Forma) => { let c = cache.get(f.id); if (!c) { c = new Cabeca(f); cache.set(f.id, c); } return c; };
/** pintura da cabeça: planisfério de 2 × 1. `em(az, el)` = onde fica na tela; `mancha` pinta uma elipse em radianos */
export const planisferio = (id: string, base: string, f: (o: { g: G; em: (az: number, el: number) => [number, number]; mancha: (az: number, el: number, ra: number, re: number, c: string, rot?: number) => void; pelo: (n: number, c: string, comp?: number, larg?: number, faixa?: [number, number]) => void }) => void) => desenho(`cab-${id}`, 2, 1, 700, (g) => {
  g.fillStyle = base; g.fillRect(-1, -0.5, 2, 1);
  const em = (az: number, el: number): [number, number] => [-0.5 + az / Math.PI, -el / Math.PI];
  const mancha = (az: number, el: number, ra: number, re: number, c: string, rot = 0) => { g.fillStyle = c; for (const k of [-2, 0, 2]) { const [x, y] = em(az, el); g.beginPath(); ell(g, x + k, y, ra / Math.PI / Math.max(0.35, Math.cos(el)), re / Math.PI, rot); g.fill(); } };
  const pelo = (n: number, c: string, comp = 0.05, larg = 0.005, faixa: [number, number] = [-1.3, 1.3]) => { g.strokeStyle = c; g.lineCap = "round"; g.lineWidth = larg; let s = 1; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; for (let i = 0; i < n; i++) { const az = -Math.PI / 2 + r() * 2 * Math.PI, el = faixa[0] + r() * (faixa[1] - faixa[0]), [x, y] = em(az, el), foge = Math.atan2(y - em(0, -0.2)[1], (x - em(0, 0)[0]) * 0.7), l = comp * (0.6 + 0.8 * r()); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(foge) * l * 0.5, y + Math.sin(foge) * l * 0.5 + 0.006, x + Math.cos(foge) * l, y + Math.sin(foge) * l + 0.014); g.stroke(); } };
  f({ g, em, mancha, pelo });
}, 2048);
/** perfil de baixo para cima (de cima para baixo o torno sai do avesso) */
export const lathe = (p: [number, number][], n = 28, liso = 0) => { const v = [...p].sort((a, b) => a[1] - b[1]).map(([x, y]) => new THREE.Vector2(x, y)); return new THREE.LatheGeometry(liso ? new THREE.SplineCurve(v).getPoints(liso).map((q) => q.setX(Math.max(0.001, q.x))) : v, n); };
