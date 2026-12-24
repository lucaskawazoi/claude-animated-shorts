# TP7 «e se o seu AVÔ fosse VOCÊ do futuro» · como se anima uma cena aqui
Pasta `~/development/my-hub/repos/claude-animated-shorts--tp7/toi-3d`, ramo `cnv/tp7`. Arquivos do filme: `src/tp7/`. **Só leitura:** `src/v4`, `src/elenco`, `src/cidade`, `src/tp2b`, e os arquivos de outro ajudante.
Leia, nesta ordem: `~/.local/share/my-hub/topete-ep2/linha/tp7/roteiro/final.txt` (a história inteira) · `…/tp7/direcao.md` (as sete regras e as suas cenas) · `src/v4/LEIA.md` (seções 1 a 6) · `src/elenco/LEIA.md` · `src/cidade/USO.md` se a cena é na rua · `~/.local/share/my-hub/topete-ep2/detalhe-antes-de-pressa.md`.

## O relógio (a voz já está gravada: estes tempos são os de verdade)
`em(cena, linha, u?, d?)` de `./tempo` = segundo do filme em que a linha n (1 em diante, sem contar título e parênteses) começa; `u` 0..1 dentro dela; `d` soma segundos. `ln(cena, linha).b` = fim. `palavra(cena, linha, "tuba")` = o instante da palavra. **Nunca escreva segundo à mão.** Duração do plano = `c.d`. Batida dentro do plano: `const bate = em(7, 12) - c.t + c.tt`.
```tsx
export const C04: Plano7[] = [{ id: "04a", t0: em(4, 1, 0, -0.3), f: p04a }, …];   // o 1º plano da cena começa 0,3 s antes da linha 1
export const C07: Plano7[] = [{ id: "07c", t0: em(7, 2, 1), cidade: true, hora: 7.1, sem: ["transito"], f: p07c }, …];   // `cidade: true` = a cidade inteira em volta
```
Os silêncios do roteiro já estão nos tempos (6,1 s depois de «Está magro. Entra.», 14 s no fim, 3,6 s depois de «Você é neto de quem?»): é ali que a imagem manda.

## Gente (`gente7.tsx`) · nunca HEROI, LIA ou VELHO direto
- `EU`, `LIA1` (sem curativo) até o risco da 5a. `EU` com `cabeca={<Risquinho />}` na 5b a 5e. `EU2`, `LIA2` (com curativo) da 5f em diante. `EUAZUL` + `cabeca={<Sexta cur={n} lama confeito />}` + `<CurativosCorpo s={at(u)} cam={cam.p} n={n} />` da 14b em diante; `<JoelhoRalado s={at(u)} />` da 15j em diante.
- O avô é sempre `<Vo tem={TEM.n9} roupa="dia" at={…} t={c.tt} t0={0} cam={cam.p} seed={3} />`. `tem` conta a história: `comeco` (1) → `n9` (2 a 5g) → `n10` (5h a 7e) → `n6` (7f a 9i) → `n5` (9k a 10b) → `n1` (10e a 14k) → `sexta` (14l em diante). Some e chega: passe o número que muda (`{ ...TEM.n9, bochecha: ease(…) }`). Braço em primeiro plano: `<Braco7 cic={BRACO.n9} … />`. Roupas: `dia`, `manga` (arregaçada), `pijama` (noites).
- O jeito dele: `AVO7` de `./velho` (`anda(fase, {pressa, leve})`, `espera`, `ouve`, `ri`, `mente`, `orgulho`, `mania.perdido/sopra/come/cobre`), mais `reflexo(u, lado)` (a mão sai antes da cabeça) e `queixo(u, acha)`. O menino: `VOCE`; Lia `IRMA`; Teo `AMIGO`; Duda `FILA`; avó `VO`, mãe `TURNO`, Gil `PROFESSOR` (`src/elenco`).
- `VOZINHA7` (a senhora da estação) + `<Broche7 />`. Turma: `TURMA[i]`.
## Objetos (`coisas7.tsx`, `plataforma7.tsx`) e lugares (`lugares7.ts`)
`Colchao7 {funda, dobra, onda}` · `Mangueira7 {quebra, treme}` · `Muda7` · `Chuva7 {abre}` (o amarelo, origem = mão no cabo) · `Lanche7 {outro, azul, aberto}` · `Pao7 {mordida}` · `Caixa7 {abre, sobra, velha}` · `Tira7` · `Tesourinha` · `Mala7 {abre, lanches}` · `Poca7 {onda}` · `Respingo7 {p, u, c}` · `PontoVelho` · `Carta7 {abre}` · `Medalha7` · `Relogio7 {min}` · `AltoFalante7 {fala}` · `Trem7 {z}` com `chega(u)`, `sai(v)` · `Vapor7`. Prontos do ep. 1: `Rosquinha` (use `s={1.4}` = 3 m), `Padaria {solto}`, `PADEIRO`, `Touca`, `Confeito` (`v4/coisas-l5`). Vitrine de tudo: composição `OBJ7`, fotos em `…/tp7/teste/obj2/`.
O que você precisar além disso nasce no SEU arquivo (`casa7.tsx`, `ladeira7.tsx`, `rua7.tsx`) com o mesmo cuidado: volume, traço, uma marca de uso, uma coisa que ninguém pediu.

## O que faz um plano ser aprovado
1. **Direção por frase antes** (3 linhas em comentário acima do plano): quem está em quadro, a cara e o gesto de cada um, quem ouve reagindo, por que a câmera está ali, o que se mexe ao fundo.
2. **Três demãos:** forma e ação → matéria e luz → vida e segredo. Só a terceira é «pronto». Lugar: cinco seres ou coisas com assunto próprio em quadro aberto, quatro marcas de uso, toda ação deixa rastro, nenhum canto vazio ou repetido. Pessoa: olho, depois cabeça, depois corpo; um terceiro gesto em todo plano acima de 1,5 s.
3. Plano médio 1,3 s; nenhum acima de 2,5 s sem algo novo no meio (fora 16, 19 e os voos). Câmera anda com motivo. A cada corte muda o tamanho da gente no quadro. Nunca menos de 35% da tela mexendo, fora rosto em cheio.
4. Conexão: em toda cena, um carinho pequeno entre duas pessoas que a voz não conta. E uma mania igual dos dois (regra 3 da direção).
**Proibido:** letra na imagem (número e ícone podem, com parcimônia) · mão com um dedo só esticado (use `aberta`, `punho`, `pinca`, `solta`; nunca `aponta` nem `joia`) · braço que some ou entra em parede ou corpo · rosto do herói tapado · criança pulando de altura de propósito, correndo de olho fechado no trânsito, com tesoura na mão enquanto corre · carro em movimento perto de criança na pista (tire o trânsito) · vilão · pedido de curtida · imagem ou som pagos.

## Conferir (nunca renderize na VM)
- Fotos no acabamento: `…/tp7/foto.sh TP7 <quadros a 25 por segundo, com vírgula> …/tp7/teste/<seu nome> 0.5 3`, em segundo plano, com `apoio` (já dentro do script). Junte 12 a 20 fotos num pedido só: o preparo é que custa.
- Movimento: `…/tp7/mov.sh <de s> <até s> <nome>` → vídeo leve e folhas a 4 quadros por segundo.
- `timeout 300 nice -n 19 npx tsc --noEmit -p . 2>&1 | grep tp7` (um de cada vez).
Olhe TODA folha e pelo menos uma foto grande por plano, com a ordem «diga o que está vazio, repetido, genérico ou no ar, com o canto da tela». **Não faça commit**: a sessão junta. Falta algo no motor? Componha no seu arquivo e diga no fim.
Entrega: a lista de planos por cena, o que ainda está fraco (com o segundo), os objetos novos e as caixas onde o som bate (instante e o que é), em `…/tp7/entregas/<seu nome>.md`.
