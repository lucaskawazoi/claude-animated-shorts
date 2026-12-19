# Verbentia · apresentadora → apresentação (amostra de 19/12/2026)

Amostra crua de 48 s para a sessão de estratégia do canal da Verbentia: a apresentadora gerada (retrato do gpt-image + clipe
do Kling V3 Pro falando português, voz trocada pela da narração com o speech-to-speech da ElevenLabs) abre, e o vídeo vira
apresentação documental com dado real. É a técnica do The Fourth Watch (`grace/sacred/` no ramo `camadas/grace`), com:

- cores da Verbentia (papel #f6f6f3, lousa #14161b, verde #047857/#10b981) e assinatura no fim (`logo.png`, da marca);
- `pct`: número grande que conta até o valor, legenda e fonte; `chat`: celular com conversa desenhada por código, rotulada
  «EXEMPLO», mensagens que entram na palavra e um rótulo grande ao lado;
- aviso «APRESENTADORA GERADA POR IA» no 1º plano dela (ela nunca se diz advogada nem dá parecer);
- `TRILHA_DB` por episódio e a trilha de uma faixa só (o original pedia duas).

Uso (pasta com `apres/`, `ia/`, `voz/`, `som/`, `fontes/`, `logo.png`):

    cofre usar litellm-midia -- uv run -q --with requests python kling_fala.py apres/host.png apres/h1.txt apres/h1.mp4 7
    python3 trocar_voz.py apres/h1.mp4 apres/h1-eric.mp3 gX4eTo1XOTTALJXnDro4      # voz Greta
    EP=vb-amostra.py uv run -q --with pillow --with numpy python filme.py roteiro
    VELOCIDADE=1.2 python3 narrar.py roteiro.txt voz gX4eTo1XOTTALJXnDro4 eleven_multilingual_v2
    EP=vb-amostra.py uv run -q --with pillow --with numpy python filme.py plano     # som + planos (VM)
    EP=vb-amostra.py uv run -q --with pillow --with numpy python quadro.py 8.5 22   # quadros parados para conferir
    scripts/rodar-na-nuvem.sh --horas 1 <pasta> -- env FAIXAS=16 bash nuvem.sh       # render (nunca na VM)

Aprendido: o Kling fala português bem em palavras comuns, mas estropiou «escritório» duas vezes («escripochário»,
«gristórios»). Confira cada fala com o Whisper large-v3 antes de trocar a voz e evite palavras longas na boca dela.

Sotaque: a fala do Kling soou de Portugal ao Lucas, e o speech-to-speech mantém essa pronúncia. `alinhar_voz.py` troca a fala
pela voz brasileira da narração, palavra por palavra nos tempos da boca, e acha o atraso pela correlação (19/12: +140 ms).
