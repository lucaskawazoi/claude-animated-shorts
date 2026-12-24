// Ajustes de cara só deste filme (Lucas, 24/12 4h02: «as expressões devem ser mais bonitinhas»). O susto já é bonito na fonte (v4/atuar).
// `gente.ts` importa este arquivo antes de qualquer cena montar as suas poses.
import { F } from "../v4/atuar";
// boca larga e aberta com dente lia bigode na Lia (b8.6)
Object.assign(F.panico, { mo: 0.36, mr: 0.8, mw: 0.42, te: 0 });
// boca ondulada lida como «bobo» por dois leitores limpos; triste falando virava um triângulo preto no queixo
Object.assign(F.nervoso, { mv: 0.35, mw: 0.42 }); Object.assign(F.triste, { mc: -0.5, mw: 0.38 }); Object.assign(F.vergonha, { mv: 0, mw: 0.32, ms: 0.35, mc: 0.15 });
