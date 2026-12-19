# Narração do roteiro pela ElevenLabs, uma chamada por parágrafo (linha em branco separa), com o tempo de cada palavra.
# Teste Sacred Signal (18/12/2026): mesma ferramenta, voz Eric por padrão no comando e velocidade por VELOCIDADE.
# Cache por seção (hash de texto + voz): mudar uma frase regrava só a seção dela. A chave fica no processo, nunca impressa.
# Uso: python3 narrar.py <roteiro.txt> <pasta-saida> [voz_id] [modelo]
#   → <pasta>/sec-<hash>.mp3/.json, voz.mp3 (seções emendadas com PAUSA s), palavras.json [{text,start,end}]
import base64, hashlib, json, os, re, subprocess, sys, urllib.request
from pathlib import Path

PAUSA = float(os.environ.get("PAUSA", "0.22"))  # entre parágrafos; o teto do canal entre falas é 0,6 s
roteiro, out = Path(sys.argv[1]), Path(sys.argv[2])
VOZ = sys.argv[3] if len(sys.argv) > 3 else "nPczCjzI2devNBz1zQrb"  # Brian
MODELO = sys.argv[4] if len(sys.argv) > 4 else "eleven_multilingual_v2"
# os mesmos do episódio da 6x1 (videos/quempaga-cafe2-6x1/audio/voz.py, sessão b545fbbb): o canal soa igual
AJUSTES = dict(stability=0.5, similarity_boost=0.75, style=0.2, use_speaker_boost=True, speed=float(os.environ.get("VELOCIDADE", "1.1")))  # Sacred Signal: 189–199 palavras/min
out.mkdir(parents=True, exist_ok=True)

def key():
    for line in open(os.path.expanduser("~/.config/verbentia/elevenlabs.env")):
        m = re.match(r"^\s*(?:export\s+)?ELEVEN(?:LABS)?_API_KEY\s*=\s*(.+)$", line.strip())
        if m: return m.group(1).strip().strip('"').strip("'")
    sys.exit("chave não encontrada")

secs = [(f"p{i + 1}", " ".join(b.split())) for i, b in enumerate(x for x in re.split(r"\n\s*\n", roteiro.read_text()) if x.strip())]
arquivos = []
for i, (titulo, texto) in enumerate(secs):
    h = hashlib.sha1(f"{VOZ}|{MODELO}|{AJUSTES}|{texto}".encode()).hexdigest()[:10]
    mp3, js = out / f"sec-{h}.mp3", out / f"sec-{h}.json"
    if not mp3.exists():
        body = dict(text=texto, model_id=MODELO, voice_settings=AJUSTES,
                    previous_text=secs[i - 1][1][-300:] if i else None, next_text=secs[i + 1][1][:300] if i + 1 < len(secs) else None)
        req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{VOZ}/with-timestamps", data=json.dumps(body).encode(),
                                     method="POST", headers={"xi-api-key": key(), "Content-Type": "application/json"})
        d = json.load(urllib.request.urlopen(req, timeout=600))
        mp3.write_bytes(base64.b64decode(d["audio_base64"]))
        js.write_text(json.dumps(d["alignment"]))
        print("gravou", titulo, len(texto), "caracteres")
    else:
        print("cache", titulo)
    arquivos.append((titulo, mp3, js))

def dur(p):  # duração DECODIFICADA: a do ffprobe conta o enchimento do mp3 (≈ 0,04 s/seção) e a voz adiantava ≈ 0,28 s no fim (10/12)
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-f", "s16le", "-ac", "1", "-ar", "44100", "-"], capture_output=True).stdout
    return len(pcm) / 2 / 44100

# emenda: seção + PAUSA de silêncio; palavras com o tempo absoluto
palavras, t0, secoes = [], 0.0, []
silencio = out / "pausa.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", str(PAUSA), str(silencio)], check=True)
linhas = []
for titulo, mp3, js in arquivos:
    al = json.loads(js.read_text())
    w, ws = "", None
    for ch, s, e in zip(al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]):
        if ch.isspace():
            if w: palavras.append(dict(text=w, start=round(t0 + ws, 3), end=round(t0 + we, 3))); w = ""
            continue
        if not w: ws = s
        w += ch; we = e
    if w: palavras.append(dict(text=w, start=round(t0 + ws, 3), end=round(t0 + we, 3)))
    d = dur(mp3); secoes.append(dict(secao=titulo, start=round(t0, 3), end=round(t0 + d, 3)))
    linhas += [f"file '{mp3.name}'", f"file '{silencio.name}'"]; t0 += d + PAUSA
# emenda decodificando cada pedaço (o concat demuxer misturando mp3 e wav estala na junção)
ins = sum((["-i", str(out / l[6:-1])] for l in linhas), [])
fc = "".join(f"[{i}:a]aresample=44100,aformat=channel_layouts=mono[a{i}];" for i in range(len(linhas)))
fc += "".join(f"[a{i}]" for i in range(len(linhas))) + f"concat=n={len(linhas)}:v=0:a=1[o]"
subprocess.run(["ffmpeg", "-v", "error", "-y", *ins, "-filter_complex", fc, "-map", "[o]", "-b:a", "192k", str(out / "voz.mp3")], check=True)
(out / "palavras.json").write_text(json.dumps(palavras, ensure_ascii=False))
(out / "secoes.json").write_text(json.dumps(secoes, ensure_ascii=False, indent=0))
n = sum(len(t) for _, t in secs)
print(f"voz.mp3 {t0:.1f}s, {len(palavras)} palavras, {len(palavras) / t0 * 60:.0f} ppm, {n} caracteres no roteiro")
