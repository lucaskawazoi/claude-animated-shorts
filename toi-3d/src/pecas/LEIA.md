# Peças do TOPETE (arte 2) · como se faz uma

**Boneco simples, mundo de verdade.** Contorno preto só em gente e no que a mão segura; o cenário se separa por luz, sombra e matéria.

## A chave
`arte: 2` na `Saida` do plano, ou `comArte(PLANOS)` (`src/pecas/arte.ts`) para o filme inteiro. Sem ela, tudo fica como hoje. Com ela, mesmo o que não tem peça
nova já muda: cenário perde o contorno, ganha pintura fosca, quina gasta e sombra que amolece com a distância. No código: `arte2()` responde durante o render.
**O componente velho vira casca:** `export const Mesa = (p) => arte2() ? <MesaNova {...p} /> : <MesaVelha {...p} />`. Mesmo nome, mesmas medidas, mesmo ponto de encaixe da mão.

## Matéria (`materia.ts`): textura CC0 em metros, sem UV
`m="madeira" c="#c8794a"`. A lista: madeira, madeiraCrua, madeiraPintada, tabua, taco, compensado · parede, gesso, concreto, tijolo, pedra, granilite, asfalto, terra, areia, grama ·
esmalte, metalPintado, aluminio, inox, ferro, latao, cobre, ouro, ferrugem · plastico, plasticoBrilho, borracha, vidro, vidroFosco · ceramica, louca, azulejo, barro ·
algodao, brim, malha, moletom, veludo, toalha, palha, corda, couro, cortica · papel, papelao, folha, casca, cera, comida, pao, pele, liso.
Ajuste em `o={{ gasto, lasca, mancha, varia, sob, m, eixo, poeira, map, em, sem }}`: `sob` = cor que aparece onde gastou; `poeira: 1` = suja junto do chão; `map` = desenho seu (por UV).
A quina só gasta e só brilha se tiver **chanfro**: quina viva não pega luz.

## Forma (`formas.tsx`), tudo em metros
`Caixa` (chanfrada, `torta`), `Torno` (panela, copo, pé torneado: perfil [raio, altura]), `Chapa` (recorte com furo), `Cano` (alça, fio, tubo), `superficie(...)` (pano, folha), `almofada(...)`,
`Copias` (muitas iguais que não saem iguais), `Parafuso`, `P` (qualquer geometria). Modelo pronto CC0: `<Modelo id="wall_clock" />` (`modelo.tsx`, lista em `public/md/acervo.json`).

## Luz
As luzes do filme são as de sempre. `Dir` aceita `mole` (0.05 sol · 0.28 lustre · 0.6 janela). `<Ambiente a="noite" />` diz o que o esmalte e o metal refletem (`AMB` em `luz.tsx`).

## Foto da peça
Escreva a linha em `src/pecas/<família>/bancada.tsx` e rode `src/pecas/foto.sh mesa,cadeira /caminho/folha.jpg`: hoje em cima, nova embaixo, três distâncias. Quem fotografa é o **estúdio**
(`estudio/`), sempre ligado nas máquinas de apoio com o navegador aberto: nada de `render.mjs` para foto. Enquanto você acerta a forma, `src/pecas/estudio/ver.sh mesa,cadeira x.jpg` (só a nova, só a distância do meio;
`mesa@2` = de perto) é o rascunho rápido; `CHEIO=1` dá tamanho e sombra finais: só na folha final. **Plano de filme:** crie `src/tpN/estudio.ts` com `export const estudio = dePlanos(TODOS)` (`estudio/planos.ts`) e peça
`ALVO=src/tpN/estudio.ts src/pecas/estudio/ver.sh 03g3@0.5,05k2 folha.jpg` (`HOJE=1` junta o de hoje). Peça várias fotos num pedido só. Modelo com letra ou marca (relógio, caixote, televisão): apague ou cubra.

## Pronta quer dizer
1. **Forma** de 3 a 5 fotos reais: pé, encaixe, dobradiça, borracha, puxador. Caixa de quina redonda não passa. Medida do que já existe no filme.
2. **Matéria** certa em cada parte, certa de perto e de longe. Duas matérias diferentes que se encostam, no mínimo.
3. **História:** três marcas de uso, uma da família ou do dono. Um leitor limpo diz de quem é e o que aconteceu com ela.
4. **Nada igual ao vizinho:** duas cadeiras têm pés gastos diferentes.
5. Cor da nossa paleta, saturada como hoje; é brinquedo querido, não catálogo de loja. Sem letra. Os 3 piores pontos por escrito.
