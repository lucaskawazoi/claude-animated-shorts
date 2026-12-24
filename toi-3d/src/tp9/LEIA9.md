# TP9 «E se você tivesse que PAGAR para RESPIRAR… e a sua irmã não parasse de RIR» · como se faz uma cena aqui
Pasta `~/development/my-hub/repos/claude-animated-shorts--tp9/toi-3d`, ramo `cnv/tp9`, arquivos em `src/tp9/`. **Só leitura para quem ajuda:** tudo fora de `src/tp9`, e nela `tempo.ts`, `ep9.ts`, `Ep.tsx`, `gente9.tsx`, `atua9.ts`, `lugar9.tsx`, `coisas9.tsx`, `provas9.tsx` e a cena dos outros. Sem commit: a sessão junta. Coisa só sua vai no seu `cenaNN.tsx`.
Leia, nesta ordem: `~/.local/share/my-hub/topete-ep2/linha/tp9/roteiro/v10-marcado.txt` (a história; «+» = fala que entrou depois; todas já gravadas) · `…/tp9/direcao.md` (regras) · `…/tp9/planos.md` (a sua cena) · `src/tp9/provas9.tsx` (cada lugar e gesto em uso) · `atua9.ts`, `gente9.tsx`, `lugar9.tsx`, `coisas9.tsx` · `src/v4/LEIA.md` seções 1 a 5 · `src/cidade/USO.md` só se a cena é de rua. Exemplo de cena pronta: `~/development/my-hub/repos/claude-animated-shorts--tp10/toi-3d/src/tp10/cena07.tsx`.

## O relógio
`em(cena, linha, u?, d?)` = segundo do filme em que a linha começa; `ln(c, n).b` = fim; `palavra(c, n, "sofá")` = instante da palavra (`palavra(c, n, "p", 2)` = 2ª vez). Lista legível: `…/tp9/voz/linhas.txt`. Fala nova tem nome («A4», «E21»): `em(3, "A4")`. **Nunca escreva segundo do filme à mão.** Dentro do plano: `aqui(c, palavra(4, 23, "sentar"))` = segundo do plano.
```tsx
const a05 = (c: Ctx): Saida => { const { tt, d } = c, cai = aqui(c, palavra(4, 23, "não")), cam = { p: [0, 1, 3 - 0.2 * tt / d] as V3, l: [0, 0.8, 0] as V3, fov: 36 };
  return naCozinha(cam, <Gente c={c} cam={cam} G={[{ d: EU, p: [0.4, 0, 0], at: serio() }, { d: LIA9, p: [1.1, 0, 0.6], ry: -0.8, at: riLia() }]} />); };
export const C04: Plano9[] = [{ id: "04a", t0: em(4, 1, 0, -0.3), f: a04 }, …, { id: "04k", t0: em(4, 9), ...NO_PATIO, f: k04 }];
```
O 1º plano da cena começa 0,3 s antes da linha 1. `corta(plano, fim, [[segundo, { g: 0.6, k: 0.5 }], …])` filma a mesma ação de outro lado sem parar nada. Quem fala entre «»: `diz: [ln(c, n).a, ln(c, n).b]` no `Gente` (só a parte falada; a boca segue a voz). A boca do herói **não** mexe na narração.

## O que faz um plano passar
1. Três linhas de comentário: quem está em quadro, a cara e o gesto de cada um; por que a câmera está ali; o que se mexe ao fundo.
2. Plano médio 1,5 a 2,2 s; nada acima de 3 s sem algo novo no meio (fora os voos, a 12 e os silêncios). A cada corte muda o tamanho da gente no quadro. Rosto grande pelo menos 1 em 4.
3. Sem o som, dá para entender a frase. O plano mostra a CONSEQUÊNCIA, não repete a palavra.
4. Olho, cabeça, corpo, nesta ordem. Antecipa antes do movimento grande; para seco na graça; toda ação deixa rastro.
5. Em toda cena, um carinho pequeno entre duas pessoas que a voz não conta.
6. Quem ri sobe e desce, ninguém ri parado; quem está sério pisca e respira.

**Proibido:** ele sorrir antes da 11.18 · letra ou número na imagem · contador flutuando · mão com um dedo só (use `aberta`, `punho`, `pinca`, `solta`; nunca `aponta` nem `joia`) · rosto do herói tapado (o bolo e o tênis ficam ACIMA da sobrancelha) · mão atravessando corpo, parede ou mesa · prender a respiração, pular do alto, qualquer coisa que uma criança imite e se machuque · vilão · objeto ou lugar novo.
**Falta peça?** Use o boneco «ESBOÇO» de `coisas9.tsx` ou o mais parecido e escreva no fim do seu arquivo `// FALTA: …`.

## Medidas (metros, em pé): centro da cabeça / topo / braço esticado
EU 1,01/1,29/0,43 · LIA 0,71/0,95/0,27 · TEO 1,50/1,77/0,63 · DUDA 1,08/1,35/0,42 · BENTO 0,78/0,98/0,32 · BRENO 1,38/1,66/0,55 · COBRADOR 1,53/1,83/0,59 · MÃE 1,43/1,71/0,57 · AVÓ 0,95/1,22/0,43 · GIL 1,62/1,92/0,61 · NORA 1,01/1,27/0,42 · NOIVA 1,17/1,47/0,48 · NOIVO 1,54/1,84/0,59 · POVO 1,43/1,72/0,57. Topete dele + ≈ 0,35 acima do topo. Mais: `apoio bun scripts/altura9.tsx`.
**Mão 0 = direita da pessoa** (esquerda da tela quando ela está de frente); mão 1 = esquerda. `at` dá a pose; `w: (u) => ({ w1: [[x, y, z], 1] })` prende a mão num ponto do MUNDO (só até o braço esticado; além disso o braço estica reto e a mão não chega). `m0`/`m1` do `Gente` = objeto na mão. `ry` 0 olha para +z; `Math.atan2(dx, dz)` olha para um ponto.
**A cara séria dele** (`SERIO`) já anula o sorriso de canto que o rosto dele faz sozinho em repouso. Pose dele nova: parta de `[SERIO, {…}]`, nunca de `F.neutro`.
**Quadro:** boneco andando = `anda(fase)` do jeito dele (`import { VOCE } from "../elenco/heroi"`: `VOCE.anda(metros * VOCE.passo)`); cada pessoa com nome tem o seu em `src/elenco/<nome>.ts`. Exemplo inteiro de cena de dentro: `cena01.tsx`; o balcão e a sala de espera: `companhia9.tsx`.

## Continuidade (o que já foi embora de casa)
4: a televisão (segunda), a cadeira DELE (quarta), metade da escada. 5: o tapete da porta e o sofá. 6: a casa quase vazia; o tênis. 7: voltam cadeira, TV e sofá. 9: tudo em casa. 10: vão sofá, fogão, TV e porta. 15: volta tudo. A Lia tem a manga mordida desde a 1. Hora: 1, 9, 10 e 11 são o mesmo fim de tarde de sábado (cinco para as cinco, sol baixo).

## Conferir
`node ~/.local/share/my-hub/topete-ep2/linha/tp9/grade.mjs` (da pasta `toi-3d`): ordem e duração. Foto: `ALVO=src/tp9/estudio.ts ~/.local/share/my-hub/topete-ep2/linha/tp9/foto9.sh $PWD 04a@0.5,04b@0.8 /caminho/folha.jpg` (junte 9 a 12 por pedido; ≈ 3 a 10 min; em segundo plano). `apoio` na frente de `tsc`. Nunca renderize filme.
