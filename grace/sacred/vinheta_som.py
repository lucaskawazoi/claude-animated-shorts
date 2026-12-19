"""Som da vinheta de abertura do The Fourth Watch (pedido do Lucas, Ilha TFW2 19/12 15h44: «uma intro… como History Channel,
National Geographic… para mostrar profissionalismo, a marca»), pela geração de efeitos da ElevenLabs. Chave nunca impressa.
Uso: python3 vinheta_som.py <saida.mp3> [duração_s] [variante]   (cache: não gera de novo se a saída existe)"""
import json, os, re, sys, urllib.request
out = sys.argv[1]; dur = float(sys.argv[2]) if len(sys.argv) > 2 else 4.5
PEDIDO = ("Premium documentary TV channel logo ident, about four seconds: a soft low string swell and a single deep clock tick, "
          "rising into one warm, deep orchestral hit with a low brass and timpani, then a long shimmering bell and choir tail. "
          "Elegant, serious, cinematic, like a History Channel or National Geographic ident. No voice, no melody.")
if os.path.exists(out): print('cache', out); sys.exit(0)
k = next(m.group(1).strip().strip('"\'') for l in open(os.path.expanduser('~/.config/verbentia/elevenlabs.env'))
         if (m := re.match(r'^\s*(?:export\s+)?ELEVEN(?:LABS)?_API_KEY\s*=\s*(.+)$', l.strip())))
body = dict(text=PEDIDO, duration_seconds=dur, prompt_influence=0.55)
req = urllib.request.Request('https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_192', data=json.dumps(body).encode(),
                             method='POST', headers={'xi-api-key': k, 'Content-Type': 'application/json'})
open(out, 'wb').write(urllib.request.urlopen(req, timeout=300).read())
print('ok', out)
