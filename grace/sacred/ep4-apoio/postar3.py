"""3º recado do TFW4: filme pronto + escolha do pacote (título e capa novos, propostos pelo estudo 765e3790). Uso: python3 postar3.py"""
import subprocess
T = '''O filme inteiro do episódio 4 ficou pronto (17 min 30 s) e está agendado: mesa na segunda, 28/12, e no ar na terça, 29/12, às 21h. Falta só uma escolha sua: **com qual capa e título ele sai.**

Você aprovou a primeira capa. Depois disso, a sessão que estuda por que ninguém vê este canal mediu duas coisas:
1) Nossas capas se confundem com as de outros canais de Tesla: três leitores às cegas acharam que eram todas do mesmo canal.
2) O YouTube mostra nossos longos quase só ao lado de um vídeo parecido que já está sendo visto. O parecido desta semana fala de Deus devolver os anos perdidos e fez 61 mil views em 10 dias.

**Capa nova:** Jesus entregando o trigo a um fazendeiro, colorida, com «Deus restaura anos perdidos» e «para 2027».
**Título novo:** «Nikola Tesla Said God Restores The Years You Wasted — Do This As 2027 Begins» (Tesla disse que Deus restaura os anos que você desperdiçou: faça isto na virada para 2027).

Eu trocaria. Os três primeiros episódios somam 22 views, então repetir a mesma cara de capa tem pouco a ganhar. O risco: a capa nova não mostra o Tesla e sai do molde que você mandou copiar. O filme não muda em nenhum dos casos.

Sem resposta, sai a capa que você já aprovou.'''
r = subprocess.run(['bun', '/home/lucaskawazoi/development/my-hub/ilha/ilha.ts', 'postar', '--codigo', 'TFW4', '--canal', 'the-fourth-watch', '--titulo',
    'Nikola Tesla Said The Years You Wasted Are Not Gone — And Explained How God Gives Them Back', '--arquivo', 'capa-ep4-nova.jpg', '--rotulo', 'Capa nova', '--arquivo', 'capa-ep4.jpg', '--rotulo', 'Capa que você aprovou',
    '--texto', T, '--pergunta', 'Troco a capa e o título do episódio de terça? (responda sim 1)', '--opcao', 'Sim: capa e título novos', '--opcao', 'Manter os que aprovei', '--opcao', 'Outra ideia (eu comento)',
    '--recomendada', '1', '--prazo', '2026-12-28T18:00:00-03:00', '--etapa', 'capa', '--sessao-nome', '[my] Vídeo · The Fourth Watch · 29/12', '--silencioso'], capture_output=True, text=True)
print(r.stdout[-800:], r.stderr[-500:])
