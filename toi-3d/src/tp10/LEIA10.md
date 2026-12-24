# TP10 «Nesta cidade, é PROIBIDO DORMIR… e só você tem SONO» · como se faz uma cena aqui
Pasta `~/development/my-hub/repos/claude-animated-shorts--tp10/toi-3d`, ramo `cnv/tp10`, arquivos em `src/tp10/`. **Só leitura:** `src/v4`, `src/elenco`, `src/cidade`, `src/tp7`, `src/pecas`, `tempo.ts`, `Ep.tsx`, `gente10.tsx`, `coisas10.tsx` e a cena dos outros. Sem commit: a sessão junta.
Leia, nesta ordem: `~/.local/share/my-hub/topete-ep2/linha/tp10/roteiro/final.txt` (a história inteira) · `…/tp10/direcao.md` (as oito regras e as suas cenas, plano a plano) · `src/v4/LEIA.md` (1 a 6) · `src/elenco/LEIA.md` · `src/cidade/USO.md` (cena de rua).

## O relógio (voz gravada: tempos de verdade)
`em(cena, linha, u?, d?)` de `./tempo` = segundo do filme em que a linha n começa (a lista está em `narracao.json`; `…/tp10/voz/linhas.txt` em leitura fácil); `u` 0..1 dentro dela; `d` soma segundos. `ln(cena, linha).b` = fim. `palavra(cena, linha, "sapato")` = o instante da palavra. **Nunca escreva segundo do filme à mão**; dentro do plano, `const bate = em(7, 12) - c.t + c.tt`.
```tsx
export const C04: Plano10[] = [{ id: "04a", t0: em(4, 1, 0, -0.3), f: p04a }, …];                    // o 1º plano começa 0,3 s antes da linha 1
export const C07: Plano10[] = [{ id: "07c", t0: em(7, 6), cidade: true, hora: 22, sem: ["transito"], f: p07c }, …];   // a cidade inteira em volta
```
Os silêncios já estão nos tempos (2,5 s no meio de «no meio de uma… …frase», 1,7 s antes de «Conseguimos!»): ali a imagem manda.

## Gente
Você `HEROI` + `VOCE` · Lia `LIA` + `IRMA` · Teo `TEO` + `AMIGO` · Duda `DUDA` + `FILA` · avó `<AvoE>` + `VO` · mãe `<Mae>` · Gil `<GilE>` · dona Nora `<NoraE>` (tudo em `src/elenco`) · **o avô** `VELHO` (`../tp7/velho-corpo`) com `AVO7` (`../tp7/velho`: anda, espera, ouve, ri, mente, orgulho) · padeiro, guarda, bombeiros, banda, carteiro, prefeito e passantes em `../cidade/moradores`.
A boca do herói não mexe na narração; quem fala entre «» fala de verdade (`fala`/`fonteVoz`, v4/LEIA). O topete dele diz o que ele sente (`tu` 0 em pé, 1 caído): na carta boa ele sobe sozinho.
**A regra do segredo (cenas 1 a 7):** em todo plano em que gritam com o menino, o avô está atrás dele, pequeno ou fora de foco, e os olhos de quem grita passam um palmo acima do topete. Ninguém comenta.

## Lugares
- **Beira do lago** (4, 10, 14, 15 e a 11e a 11h): `BeiraLago` de `src/pecas/lojas/beira.tsx` (arte nova: `arte: 2` na `Saida`), com `ASSENTO`, `BANCO`, `POSTE`, `LuzBeira`, `neblina`. `acesas` apaga a cidade do outro lado; `estrelas` acende as estrelas na mesma ordem.
- **Cozinha, corredor, sala, quarto:** os da v4, com o mesmo nome; a arte nova entra sozinha quando o ramo de peças chegar.
- **Rua, feira, torre, rua do bebê:** a cidade (`PONTOS`, `lugar:`).
- **Esta é a fase de esboço:** câmera, atuação, tempo e plano que conta a frase sem som. Não desenhe objeto nem lugar novo: use o que há, e escreva no fim do arquivo a lista do que falta.

## O que faz um plano passar
1. Três linhas de comentário acima dele: quem está em quadro, a cara e o gesto de cada um, por que a câmera está ali, o que se mexe ao fundo.
2. Plano médio 1,3 a 2 s; nada acima de 2,5 s sem algo novo no meio (fora 12, 14, 15 e os voos). A cada corte muda o tamanho da gente no quadro. Nunca menos de um terço da tela viva, fora rosto em cheio.
3. Primeiro o olho, depois a cabeça, depois o corpo. Antecipação antes do movimento grande; parada seca na graça; toda ação deixa rastro.
4. Em toda cena, um carinho pequeno entre duas pessoas que a voz não conta.
**Proibido:** letra ou número na imagem · mão com um dedo só esticado (use `aberta`, `punho`, `pinca`, `solta`) · braço que some ou entra em parede · rosto do herói tapado · algo que uma criança imite e se machuque (olho segurado aberto com os dedos, balde na cabeça de alguém, pular do alto) · vilão · pedido de curtida · imagem ou som pagos.
