# Dublagem do episódio 1 (narrador único)

Cópia de trabalho: `~/.local/share/my-hub/canal-toi/dub/` (áudio, tempos e saídas ficam lá). Feito em 22/12/2026, inglês, voz Liam.

1. `<lg>/linhas.txt` = «número|frase», uma para cada frase de `final/narracao.json` (381). Escreva para caber: o espaço é o começo da próxima frase menos o começo desta; perto de 17 caracteres
   por segundo da frase em português. Altura dita como «one thirty-eight» soa como hora: diga «one meter thirty-eight».
2. Leitor de contexto limpo só com o texto na língua nova (reconta a história e aponta o que se confunde de ouvido). Serviu: 24 ajustes, nenhum pago duas vezes.
3. `python3 dub.py <lg> gerar` grava cena por cena (fala natural), com a velocidade calculada para a cena durar 93% da portuguesa. `encaixar` corta cada frase no silêncio e põe no instante da original;
   só aperta a que não cabe. Esticar umas e apertar outras se ouve.
4. `ilhas.py <lg>` (estalo, corte seco, volume) e `<lg>/ouvir.py` + `conferir.py` (transcrição contra o texto). A voz às vezes solta um som a mais depois do fim da cena: `encaixar` já corta.
5. Mistura: `toi-3d/scripts/ep1-som-v4.py <saida.wav> <pistas> --ate=1026.6 --ganho=1.6 --narr=<narracao.wav>` (4 min numa máquina de apoio); trilha e efeitos abaixam para a voz nova.
6. Studio: `canal.mjs dublar` (my-hub `channels/topete/perfil/`); em vídeo longo o primeiro «Add» é o da miniatura.

Custo do inglês: 17.945 caracteres ≈ US$ 1,44 (14,3 mil da narração, o resto em teste de 3 vozes e duas cenas de prova).
