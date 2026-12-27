#!/usr/bin/env python3
"""TFW4 (The Fourth Watch, episódio 4, sai ter 29/12/2026 21h00 BRT): mesa, envio agendado e conferência por relógio.
Sessão de produção 985b2589 (26/12). Regras: AGENTS.md (mesa das 22h30, revisão) e memória «não subir ao YouTube antes da hora».

    tfw4.py mesa      seg 28/12 21h00 BRT: corte de revisão + capa na mesa (veto até 23h15), sem tocar
    tfw4.py enviar    ter 29/12 19h45 BRT: se não houver veto/segura, copia ao notebook e agenda no Studio para 21h00
    tfw4.py conferir  ter 29/12 21h10 BRT: confere que está público, grava o link no calendário, avisa dona e orquestrador
SECO=1 ensaia: imprime o que faria; só as leituras (ilha estado/ler, notebook no ar) rodam de verdade."""
import json, os, re, subprocess, sys, time, urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

EP = Path('/home/lucaskawazoi/.local/share/my-hub/sacred-signal/ep4')
MOTOR = EP / 'ferramentas'   # cópia de studio.sh + canal.mjs (o worktree da sessão pode ser apagado antes de terça)
CAL = Path('/home/lucaskawazoi/.local/share/my-hub/fourthwatch-producao/calendario.md')
VIDEO, CAPA, CORTE, DESC = EP / 'tfw4.mp4', EP / 'capa-ep4-nova.jpg', EP / 'tfw4-corte-revisao.mp4', EP / 'descricao-ep4-nova.txt'   # título, capa e descrição novos: Lucas na Ilha TFW4, 27/12, «Sim: capa e título novos»
TITULO = 'Nikola Tesla Said God Restores The Years You Wasted — Do This As 2027 Begins'
SAI = '2026-12-29T21:00:00-03:00'
DONA, ORQ = 'f269e818', ''   # 23/12 01h01, Lucas «Sim 1»: a Central f269e818 ficou com o canal; ORQ vazio para ela não receber em dobro
NB = ['ssh', '-i', str(Path.home() / '.ssh/id_canais_notebook'), '-o', 'BatchMode=yes', '-o', 'ConnectTimeout=15',
      'lucaskawazoi@lucaskawazoi-dell-g15-5515']
os.environ['CLAUDE_CODE_SESSION_ID'] = 'f269e818-8cbf-5f70-81bc-5d8f4a6d154e'   # comentário do Lucas na mesa vai à Central
os.environ['PATH'] = f"{Path.home()}/.bun/bin:{Path.home()}/.local/bin:/usr/local/bin:/usr/bin:/bin"
SECO = bool(os.environ.get('SECO'))
HUB = Path('/home/lucaskawazoi/development/my-hub')
ILHA = ['ilha', 'postar', '--codigo', 'TFW4', '--canal', 'the-fourth-watch', '--titulo', TITULO]


def sh(*a, ler=False, timeout=600):
    if SECO and not ler:
        return print('SECO:', ' '.join(map(str, a))[:500]) or subprocess.CompletedProcess(a, 0, '', '')
    return subprocess.run(list(map(str, a)), capture_output=True, text=True, timeout=timeout)


def avisar(quem, texto):
    if not quem: return
    sh(Path.home() / '.claude/bin/cos', 'avisar', quem, texto[:400], '--executar')


def mesa():
    for f in (VIDEO, CAPA, CORTE): assert f.exists(), f'falta {f}'
    r = sh(*ILHA, '--arquivo', CORTE, '--rotulo', 'Corte de revisão', '--arquivo', CAPA, '--rotulo', 'Capa', '--mesa', '--sai', SAI,
           '--etapa', 'programado', '--texto', 'Sai amanhã, terça, às 21h00, no The Fourth Watch. O corte tem 2 min 42 s, só com partes que você ainda não viu do filme '
           'de 17 min: os dois na varanda, a virada da chave, os quatro homens na neblina, a volta para casa, a conta dos anos e o fim, que diz o que é fato e o que é inventado. '
           'Conferido no filme inteiro: a fala bate com o roteiro, nada trava e o volume está no padrão. Capa e título são os novos, que você escolheu no domingo. Se estiver bom, não precisa fazer nada.')
    print(r.stdout[-300:], r.stderr[-300:])
    if r.returncode: avisar(DONA, f'👉 preciso de: resolver. TFW4: a mesa FALHOU ({r.stderr[-150:]}); sem mesa o envio de terça não sai. Postar à mão.'); return 2
    if not SECO: (EP / 'mesa-feita.txt').write_text(f'{datetime.now()}')
    avisar(DONA, 'ℹ️ só para saber: TFW4 (The Fourth Watch, ter 21h) na mesa de hoje, veto até 23h15. Comentário do Lucas cai em você. Filme '
                 f'{VIDEO}, decupagem {EP}/ep4.py (EP=ep4.py filme.py). O envio ao Studio é por relógio ter 19h45 (tfw4-enviar.timer).')
    if notebook_no_ar():   # a ligação é lenta (≈ 0,6 MB/s, ≈ 15 min para o filme): copia já, para terça só conferir
        r = sh('rsync', '-a', '--mkpath', '-e', ' '.join(NB[:-1]), VIDEO, CAPA, f'{NB[-1]}:{EP}/', timeout=3600)
        print('cópia antecipada ao notebook:', r.returncode)


def id_publico(minutos=12):
    """O Studio às vezes não devolve o id ao agendar (22/12): acha pelo título na lista pública do canal, depois de ir ao ar."""
    ua = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36'}
    def le(u): return urllib.request.urlopen(urllib.request.Request(u, headers=ua), timeout=30).read().decode('utf8', 'ignore')
    fim = time.time() + minutos * 60
    while True:
        for u in ('https://www.youtube.com/feeds/videos.xml?channel_id=UC81X1UzjJUKxnnD0G5go9iQ', 'https://www.youtube.com/@FourthWatchStories/videos'):
            try:
                for v in dict.fromkeys(re.findall(r'(?:<yt:videoId>|"videoId":")([\w-]{11})', le(u))):
                    if json.loads(le(f'https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={v}&format=json'))['title'].strip() == TITULO: return v
            except Exception as e: print('id_publico:', u[:60], str(e)[:80])
        if time.time() > fim: return ''
        time.sleep(60)


def notebook_no_ar():
    return subprocess.run(NB + ['true'], capture_output=True, timeout=60).returncode == 0


def enviar():
    if (EP / 'id-youtube.txt').exists() and (EP / 'id-youtube.txt').read_text().strip():
        return print('já agendado:', (EP / 'id-youtube.txt').read_text().strip()) or 0   # a 2ª rodada (20h15) não envia de novo
    agora = datetime.now(timezone(timedelta(hours=-3)))   # «21:00» no Studio é sempre HOJE: fora de ter 29/12 até 20h45 não envia
    if not SECO and not (agora.date().isoformat() == '2026-12-29' and agora.strftime('%H:%M') < '20:45'):
        avisar(DONA, f'👉 preciso de: resolver. TFW4: o relógio do envio rodou fora da hora ({agora:%d/%m %H:%M}); não enviei. Decidir à mão.'); return 8
    if (EP / 'agendado.txt').exists(): return print('já agendado (sem id):', (EP / 'agendado.txt').read_text()) or 0   # 22/12: PROGRAMADO sem id reenviaria às 20h15
    est = sh('ilha', 'estado', 'TFW4', ler=True)
    estado = est.stdout.strip()
    print('estado do veto:', estado, est.returncode)
    if est.returncode == 3 or estado in ('vetado', 'segurado'):
        sh(*ILHA, '--silencioso', '--texto', f'Não enviei ao YouTube: o vídeo está «{estado}». Fica na máquina até você liberar.')
        avisar(DONA, f'👉 preciso de: resolver. TFW4 NÃO subiu: estado «{estado}» na Ilha. Filme em {VIDEO}.'); avisar(ORQ, f'TFW4 segurado ({estado}); não subiu.')
        return 3
    if not SECO and not (EP / 'mesa-feita.txt').exists():   # sem mesa o Lucas não teve chance de vetar
        avisar(DONA, '👉 preciso de: resolver. TFW4 não enviado: a mesa de segunda não foi postada.'); return 9
    if not notebook_no_ar():
        sh(*ILHA, '--texto', 'O notebook está fora do ar e o envio do The Fourth Watch sai pelo Studio dele. Ligue-o e eu tento de novo '
                             'às 20h15 (o relógio repete).')
        avisar(DONA, '👉 preciso de: resolver. TFW4: notebook fora do ar às 19h45; o relógio tenta de novo às 20h15.')
        return 4
    r = sh('rsync', '-a', '--mkpath', '-e', ' '.join(NB[:-1]), VIDEO, CAPA, f'{NB[-1]}:{EP}/', timeout=3600)
    print('rsync', r.returncode, r.stderr[-200:])
    if r.returncode: avisar(DONA, f'👉 preciso de: resolver. TFW4: a cópia ao notebook falhou ({r.stderr[-150:]}).'); return 5
    env = {**os.environ, 'CAPA': str(CAPA)}
    cmd = [str(MOTOR / 'studio.sh'), 'canal.mjs', 'enviar', str(VIDEO), TITULO, str(DESC), '21:00']
    if SECO:   # nem o --ensaio do Studio: ele deixa um rascunho no YouTube antes da hora
        for f in cmd[:1] + [MOTOR / 'canal.mjs', DESC]: assert Path(f).exists(), f'falta {f}'
        return print('SECO: CAPA=' + str(CAPA), ' '.join(cmd)) or 0
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=3600, env=env)
    (EP / 'envio-youtube.log').write_text(r.stdout + r.stderr)
    print(r.stdout[-800:])
    vid = (re.findall(r'ID_YOUTUBE=([\w-]{11})', r.stdout) or [''])[0]
    if 'PROGRAMADO' not in r.stdout and not SECO:
        sh(*ILHA, '--texto', 'O envio agendado ao YouTube falhou; a dona do canal foi avisada e tenta à mão antes das 21h.')
        avisar(DONA, f'👉 preciso de: resolver. TFW4: o envio ao Studio FALHOU (log {EP}/envio-youtube.log). Ainda dá tempo antes das 21h.'); return 6
    if not SECO: (EP / 'agendado.txt').write_text('PROGRAMADO')
    (EP / 'id-youtube.txt').write_text(vid)
    sh(*ILHA, '--silencioso', '--etapa', 'programado', '--texto', f'Agendado no YouTube para hoje às 21h00 (id {vid or "?"}).')
    return 0


def conferir():
    vid = (EP / 'id-youtube.txt').read_text().strip() if (EP / 'id-youtube.txt').exists() else ''
    if not vid:
        vid = id_publico()
        if vid and not SECO: (EP / 'id-youtube.txt').write_text(vid)
    url = f'https://www.youtube.com/watch?v={vid}'
    try:   # o oEmbed só responde 200 para vídeo público
        publico = bool(vid) and urllib.request.urlopen(f'https://www.youtube.com/oembed?url={url}&format=json', timeout=30).status == 200
    except Exception:
        publico = False
    print('público:', publico, url)
    if not publico:
        avisar(DONA, f'👉 preciso de: resolver. TFW4 não está público às 21h10 ({url or "sem id"}). Conferir o Studio.'); return 7
    t = CAL.read_text()
    t2 = re.sub(r'^\| 4 \| ter 29/12 21h00 \|.*$',
                f'| 4 | ter 29/12 21h00 | sáb 26/12 (sessão 985b2589) | God Restores The Years You Wasted (prometeu no fim o ep5: three, six and nine) | {url} |', t, flags=re.M)
    if SECO: print('SECO calendário:', t2 != t)
    else: CAL.write_text(t2)
    sh(*ILHA, '--silencioso', '--etapa', 'no-ar', '--texto', f'No ar: {url}')
    # como os episódios 1 a 3 (sessão 765e3790, 27/12): idioma, etiquetas, playlist e tela final com o ep1 nos últimos 9 s
    r = sh('bun', EP / 'depois.ts', vid, ler=True) if not SECO else sh('bun', EP / 'depois.ts', vid)
    print(r.stdout[-300:], r.stderr[-300:]); faltou = [] if r.returncode == 0 else ['idioma, etiquetas e playlist (bun depois.ts)']
    r = sh('env', 'INICIO=17:21:00', HUB / 'scripts/tela-final-youtube.sh', '@FourthWatchStories', vid, 'Waking Up At 3 AM', timeout=1500)
    print(r.stdout[-400:], r.stderr[-300:])
    if r.returncode or ('SALVO' not in r.stdout and not SECO): faltou.append('tela final (INICIO=17:21:00 scripts/tela-final-youtube.sh)')
    if faltou: avisar(DONA, f'👉 preciso de: resolver. TFW4 está no ar, mas faltou: {"; ".join(faltou)}. Pasta {EP}, vídeo {vid}.')
    avisar(DONA, f'ℹ️ só para saber: TFW4 no ar: {url} (calendário atualizado).'); avisar(ORQ, f'The Fourth Watch, episódio 4 no ar: {url}')
    return 0


if __name__ == '__main__':
    sys.exit({'mesa': mesa, 'enviar': enviar, 'conferir': conferir}[sys.argv[1]]() or 0)
