// O susto bonito (Lucas, 24/12 4h02: «as expressões devem ser mais bonitinhas»): olho grande com íris, boca pequena; nunca olho branco com pupila de ponto.
// Vale para o filme inteiro: `tela.tsx` importa este arquivo antes de qualquer cena montar as suas poses.
import { F } from "../v4/atuar";
Object.assign(F.susto, { shk: 0.4, o0: 1.12, o1: 1.12, mo: 0.42, mr: 0.95, mw: 0.42, mc: -0.4 });
Object.assign(F.panico, { shk: 0.42, o0: 1.12, o1: 1.12, mo: 0.36, mr: 0.8, mw: 0.42, mc: -0.3, te: 0 });
// Boca ondulada lida como «bobo» por dois leitores limpos; triste falando virava um triângulo preto no queixo.
Object.assign(F.nervoso, { mv: 0.35, mw: 0.42 }); Object.assign(F.triste, { mc: -0.5, mw: 0.38 }); Object.assign(F.vergonha, { mv: 0, mw: 0.32, ms: 0.35, mc: 0.15 });
