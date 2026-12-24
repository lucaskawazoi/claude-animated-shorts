// a cara nunca muda seca: um degrau vira passagem de 5 quadros; o que já é suave passa igual
// @ts-ignore o tipo de bun:test nao esta no tsconfig
import { expect, test } from "bun:test";
import { liso } from "./liso";
const f = (g: (u: number) => any) => (u: number): any => ({ p: g(u), w: {} });
test("degrau vira passagem", () => {
  const d = f((u) => ({ mc: u < 1 ? 0.9 : -0.6, m0: u < 1 ? [0, 0, 0] : [1, 0, 0], mo: u < 1 ? 0 : 0.8 })), v = [0, 1, 2, 3, 4, 5].map((j) => liso(d, 1.001 + j / 25).p as any);
  let a = 0.9; for (const x of v) { expect(a - x.mc).toBeLessThan(0.5); a = x.mc; } expect(v[5].mc).toBeCloseTo(-0.6); expect(v[1].m0[0]).toBeLessThan(0.5); expect(v[0].mo).toBe(0.8);
});
test("suave e corte passam intactos", () => { const g = f((u) => ({ mc: Math.sin(u * 4) })); expect((liso(g, 0.7).p as any).mc).toBe(Math.sin(2.8)); expect((liso(f((u) => ({ mc: u < 0 ? 1 : 0 })), 0.04).p as any).mc).toBe(0); });
