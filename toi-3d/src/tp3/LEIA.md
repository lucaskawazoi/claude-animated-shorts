# TP3 «Nesta cidade, ninguém PISA no CHÃO» · como fazer uma cena
Leia nesta ordem: este arquivo · a sua cena em `direcao.md` e as «cinco regras do mundo» no topo dela · `toques.md` (o que se planta e onde paga) · a sua cena em `roteiro/final.txt` (as três em `~/.local/share/my-hub/topete-ep2/linha/tp3/`) · `src/tp3/cena01.tsx` (cena pronta: copie o jeito) · `src/elenco/LEIA.md` (como cada um anda, ri, mente). Só abra `src/v4/LEIA.md` e `src/cidade/USO.md` se precisar.

## O que você entrega
Um arquivo `src/tp3/cenaNN.tsx` exportando `CNN: Plano3[]` (já existe vazio e já está ligado em `Ep3.tsx`). Objeto novo só da sua cena: `src/tp3/coisas-NN.tsx`. **Não edite nada fora desses dois arquivos** (nem `rua3`, `palco3`, `vida3`, `coisas`, `prado`, `suspensa`, `cidade`, `elenco`, `v4`): outros estão neles agora. Falta algo neles? Componha por fora no seu arquivo e diga no relatório. Não faça commit nem push: quem junta é a sessão do filme.

## O palco
- `Plano3 = { id: "06a", t0, f: (c) => S3 }` na cidade suspensa, ou `{ id, t0, v4: (c) => Saida }` em interior da v4 (cozinha, sala, banheiro; aí luz e câmera são as da v4). `c = { t, tt, d, u }`: segundo do filme, segundos do plano, duração, 0..1.
- **Todo `t0` sai da voz**: `em("06", "O Teo larga")` = segundo em que a frase começa; `ate("06", "e chinelo")` = em que termina; `em(cena, frase, 2)` = 2ª vez que aparece. A voz definitiva chega depois e os tempos mudam sozinhos: nunca escreva segundo solto na linha do tempo do filme, só dentro do plano (`tt`). As pausas sem fala já estão na linha do tempo (a lista `P` de `voz/montar.py` mostra quantos segundos depois de cada frase): encha-as com ação.
- `S3`: `cam {p, l, fov, roll?, near?}`, `nos`, `hora` (6,95 domingo de manhã; 7,2 sexta de manhã; 10,6 recreio; 14 sábado calor; 17 fim de tarde; 20+ noite), `sombra {p, r}` (centre no assunto, `r` 5 a 14), `foco`, `faixa`, `boke`, `exp0`, `sat`, `molha`, `cidade`: `{ mato: { em: [x, z], clareira: [[x, z, r]…], abre: [x, z, r, força], onda: [x, z, raio, força], rastro: [[x, z, r, força]…até 12] }, sem: ["escola"] }`; `cidade: null` = sem cidade. `...DOM` da cena 1 traz o padrão.
- Câmera: `mao(o, t, k)` tremor de mão · `entre(a, b, u)` · `rota([[s, olho]…], tt)` · `bate(o, t, t0)` pancada. O borrão sai sozinho: movimento de mais de ≈ 6 m por segundo perto das coisas vira mingau; `borra: 0.4` reduz.
- Gente: `<Bon d={HEROI|LIA|TEO|DUDA|TURMA[i]|AvoE|Mae|GilE|NoraE|PADEIRO…} at={(t) => ({ p, w })} t={t} cam={cam.p} t0={c.t - c.tt} seed={n} q={…} diz={[ini, fim]} />`. `at` recebe SEGUNDO DO FILME. `p = seq(u, [[0, [F.cara, {…}]], [0.6, […], 0.12]])`; uma pose só: `seq(1, [[0, [...]]])`. `w = { pos, ry (0 = de frente para o sul, +z; π/2 = leste), w0/w1: [[x,y,z], 1] mão no mundo, wf0/wf1 pé no mundo }`. Mão 0 é a direita da pessoa. Quem fala (entre «») usa `diz` com o trecho da fala; o narrador é «você»: a boca do herói NÃO mexe na narração.
- Pés: `pes={[<PeNu d i={0} />, <PeNu d i={1} sola={…} />]}`, `<MeiaPe>` (veja `coisas.tsx`: `MeiaPe, Chinelo, Galinha, Ovo, TenisCasa, Carta, Dentadura, EscadaCorda, CarteiraFio, SinoMeia, MeiaSolta`).
- Set da rua de casa: `rua3.tsx` (casa, postes, cabo frouxo, `pendura`, escada de corda em `ESC`, escada da avó em `DEGRAU`, cama em `CAMA3`, `Relva`, `Petalas`). Vida em volta: `vida3.tsx` (`Povo` modos grita/olha/anda, `Borboletas`, `Pombos`). A rua do bebê: `centro3.tsx` (`Bebe3`, `MAE_BEBE`, `Varal3`, `noVaral(u, t)`, `andar(n)`, `PONTE_BEBE()`), na Rua do Lago, x −118, z −45 a −13. Pontes: `pontes()`, `naPonte(q, u, v)`; altura de laje: `teto(x, z)` de `../cidade/alturas`. Mapa e câmeras prontas: `src/cidade/pontos.ts` (a rua lá embaixo é flor: ninguém no chão, nenhum carro).

## As regras do filme
1. **Ninguém no chão** até a cena 18, fora o herói (7 e 13) e a Lia na cama (12 em diante). Quem está fora de casa está em telhado, ponte, cabo, cesto ou janela.
2. **Um assunto por plano, e mais quatro vidas em volta com assunto próprio.** Nenhum plano parado: em todo plano de mais de 1,5 s há um terceiro gesto (olhada, mania, tropeço). Nenhum segundo com menos de um terço da tela viva.
3. **Toda ação deixa rastro**: flor deitada, pena no ar, telha torta, tábua que ainda balança.
4. **Primeiro a cara, depois o corpo, depois o objeto.** Antecipação antes de todo movimento grande; parada seca na graça. Ação no jeito de anime de luta: linha de força clara, pose extrema 2 a 3 quadros, respiro, consequência.
5. **A sola só aparece quando a história deixa** (antes da 14, quem está sentado cruza, cobre ou vira o pé). O verde é o segredo: plante, não explique.
6. O topete diz o que ele sente (`tu` 0 em pé, 1 caído).
7. Proibido: letra ou número legível; um dedo só esticado (`aponta`, `joia`); alguém sem braço, dentro de parede ou flutuando; tapar o rosto do herói; vilão; criança machucada; algo que uma criança imite e se machuque (prender a respiração, pular do alto como proeza); pedir curtida; desenho, roupa ou marca de personagem protegido.

## Conferir
1. `node_modules/.bin/tsc --noEmit -p tsconfig.json 2>&1 | grep "tp3/"` (uma de cada vez).
2. `nice ~/.local/bin/bun src/tp3/ferramentas/confere.tsx NN` (10 s, sem desenhar): câmera dentro de parede e onde cai cada cabeça no quadro (x% y%, tamanho). Rosto de close pede 25 a 45%; plano aberto, 8 a 15%. Rode a cada plano escrito.
3. Foto: `~/.local/share/my-hub/topete-ep2/linha/tp3/teste/ver.sh "12.4,13.1,15" nome 3` → folha `teste/nome.jpg` (segundos do filme; o `confere` imprime). **Até a 0h de Brasília as máquinas estão desligadas: no máximo duas rodadas de 6 fotos por cena, na VM.** Depois da 0h, à vontade, 10 fotos por rodada. Nunca use a placa do notebook. Nunca renderize filme.
4. Olhe cada foto procurando: rosto tapado, mão longe do que segura, pé atravessando, flor na frente da lente, quadro vazio de um lado, gente igual em fila, escuro demais.

## O que já custou caro
- Flor cresce até 0,9 m: câmera ou assunto baixos pedem `clareira` no assunto, no caminho até a lente e na lente.
- `fx` (deitar) gira em volta do quadril: 1,42 = de bruços; a cara passa a olhar para baixo, compense com `np` negativo.
- Pendurado: use `pendura(d, u, {…})`, que acha a altura pela medida do corpo; a mão 0 nunca solta.
- Câmera subindo na rua de casa: há prédio ao sul entre x −170 e −161 e entre −190 e −181 (z −50 a −38); passe pelo vão.
- `gy: -0.9` com pálpebra caída fecha o olho: abra `o0`/`o1`.
- Componente com `hook` funciona; hook dentro de `f` não.
