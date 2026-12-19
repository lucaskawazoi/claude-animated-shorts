"""Troca a voz do som do Kling pela voz do canal (ElevenLabs speech-to-speech), mantendo o tempo de cada sílaba.
Modelo multilíngue e voz estável: o inglês trocava «that hour» por «that power» no gancho (18/12).
Uso: python3 trocar_voz.py <clipe.mp4> <saida.mp3> [voz_id]   (chave em ~/.config/verbentia/elevenlabs.env, nunca impressa)"""
import os, re, subprocess, sys, tempfile, urllib.request, uuid
clipe, out = sys.argv[1], sys.argv[2]
VOZ = sys.argv[3] if len(sys.argv) > 3 else 'cjVigY5qzO86Huf0OWal'  # Eric, a mesma da narração
if os.path.exists(out): print('cache', out); sys.exit(0)
k = next(m.group(1).strip().strip('"\'') for l in open(os.path.expanduser('~/.config/verbentia/elevenlabs.env'))
         if (m := re.match(r'^\s*(?:export\s+)?ELEVEN(?:LABS)?_API_KEY\s*=\s*(.+)$', l.strip())))
with tempfile.TemporaryDirectory() as d:
    wav = os.path.join(d, 'a.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', clipe, '-vn', '-ac', '1', '-ar', '44100', wav], check=True)
    b = uuid.uuid4().hex
    campos = [('model_id', 'eleven_multilingual_sts_v2'), ('voice_settings', '{"stability":0.75,"similarity_boost":0.8,"style":0.0}')]
    corpo = b''.join(f'--{b}\r\nContent-Disposition: form-data; name="{n}"\r\n\r\n{v}\r\n'.encode() for n, v in campos)
    corpo += f'--{b}\r\nContent-Disposition: form-data; name="audio"; filename="a.wav"\r\nContent-Type: audio/wav\r\n\r\n'.encode() + open(wav, 'rb').read() + f'\r\n--{b}--\r\n'.encode()
    req = urllib.request.Request(f'https://api.elevenlabs.io/v1/speech-to-speech/{VOZ}?output_format=mp3_44100_192', data=corpo, method='POST',
                                 headers={'xi-api-key': k, 'Content-Type': f'multipart/form-data; boundary={b}'})
    open(out, 'wb').write(urllib.request.urlopen(req, timeout=300).read())
print('ok', out)
