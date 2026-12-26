"""Troca a voz do som do Kling pela voz do canal, mantendo o tempo de cada sílaba: conversão de voz da Azure
(<mstts:voiceconversion>, prévia; só vozes en-US «Multilingual», região eastus). Desde o ep4 (26/12/2026) no lugar do
speech-to-speech da ElevenLabs, cuja chave acabou. A Azure só lê o som por link: sobe ao armazém da VM, assina, converte e apaga.
Uso: python3 trocar_voz.py <clipe.mp4> <saida.mp3> [voz]   (a chave vem do cofre só para este processo)"""
import os, subprocess, sys, tempfile, uuid
PY = os.path.expanduser('~/.venvs/voz-azure/bin/python')
if 'COFRE_FALA_AZURE' not in os.environ: os.execvp('cofre', ['cofre', 'usar', 'fala-azure', '--', PY, *sys.argv])
import azure.cognitiveservices.speech as s
sys.path.insert(0, '/home/lucaskawazoi/development/my-hub/scripts')
import voz_azure
from xml.sax.saxutils import quoteattr
clipe, out = sys.argv[1:3]; VOZ = sys.argv[3] if len(sys.argv) > 3 else 'en-US-SteffanMultilingualNeural'
if os.path.exists(out): print('cache', out); sys.exit(0)
ARM = os.path.expanduser('~/.local/share/my-hub/ilha/app/armazem.ts'); nome = f'tmp-voz/{uuid.uuid4().hex}.wav'
def arm(acao, *a):   # subir | link | apagar, pela identidade da própria VM
    js = f'import {{armazem}} from {ARM!r}; const a=armazem("https://stsessionsvm2brs.blob.core.windows.net","stsessionsvm2brs","ilha"); const r=await a.{acao}(...process.argv.slice(1)); if(r) console.log(r.url)'
    return subprocess.run(['bun', '-e', js, *a], capture_output=True, text=True, check=True).stdout.strip()
with tempfile.TemporaryDirectory() as d:
    wav = os.path.join(d, 'a.wav'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', clipe, '-vn', '-ac', '1', '-ar', '48000', wav], check=True)
    seg = os.path.getsize(wav) / 96000; voz_azure.livro(seg * 16 * 15 / 1e6, voz=VOZ, letras=round(seg * 16), modo='conversao')   # preço não publicado: conto como voz comum do mesmo tamanho
    arm('subir', nome, wav)
    try:
        ssml = (f'<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="en-US">'
                f'<voice name="{VOZ}"><mstts:voiceconversion url={quoteattr(arm("link", nome))}/></voice></speak>')
        cfg = s.SpeechConfig(subscription=os.environ['COFRE_FALA_AZURE'], region='eastus')
        cfg.set_speech_synthesis_output_format(s.SpeechSynthesisOutputFormat.Audio48Khz192KBitRateMonoMp3)
        r = s.SpeechSynthesizer(speech_config=cfg, audio_config=None).speak_ssml_async(ssml).get()
    finally: arm('apagar', nome)
if r.reason != s.ResultReason.SynthesizingAudioCompleted or not r.audio_data: sys.exit('a Azure recusou: ' + str(r.cancellation_details.error_details if r.reason == s.ResultReason.Canceled else r.reason)[:400])
open(out, 'wb').write(r.audio_data); print('ok', out, f'{seg:.1f} s')
