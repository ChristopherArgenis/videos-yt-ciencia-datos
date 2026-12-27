"""Motor VoxCPM2 (openbmb/VoxCPM2, pesos Apache-2.0), local y gratis en CPU. Lo llama make_voice.py.

    ~/.venvs/vox/bin/python scripts/voz_vox.py trabajos.json

trabajos.json: {"referencia": wav, "semilla": 7, "cfg": 2.0, "pasos": 10, "frases": [[texto, destino_crudo], ...]}
Cada frase se escribe en su destino apenas termina, y las que ya existen se saltan: si se corta, se relanza igual.
La voz es la "C" del repo shorts-ciencia-datos (diseñada con texto, no clonada de una persona): se fija con
la toma original de "Errores #5" como audio de referencia (voces/voz_c_referencia.wav).
Instalación (una vez): python3 -m venv ~/.venvs/vox && ~/.venvs/vox/bin/pip install -U pip setuptools wheel &&
  ~/.venvs/vox/bin/pip install "torch==2.8.*" "torchaudio==2.8.*" "voxcpm>=2.0.3"
Modelo (4.7 GB): HF_HUB_DISABLE_XET=1 python3 -c "from huggingface_hub import snapshot_download as s;
  s('openbmb/VoxCPM2', local_dir='$HOME/.cache/voxcpm/VoxCPM2')"
Velocidad: ~30 × la duración del audio con 4 núcleos (4 min de voz ≈ 2 h).
"""
import json, os, sys, time
import soundfile as sf
import torch
from voxcpm import VoxCPM

MODELO = os.environ.get("VOXCPM_DIR", os.path.expanduser("~/.cache/voxcpm/VoxCPM2"))


def main():
    t = json.load(open(sys.argv[1], encoding="utf-8"))
    pendientes = [(x, d) for x, d in t["frases"] if not os.path.exists(d)]
    if not pendientes:
        return
    # VOX_DEVICE=cuda en una GPU (p. ej. el cuaderno colab/voz_colab.ipynb); por defecto, CPU.
    m = VoxCPM.from_pretrained(MODELO, load_denoiser=False, optimize=False, device=os.environ.get("VOX_DEVICE", "cpu"))
    sr = m.tts_model.sample_rate
    for i, (texto, destino) in enumerate(pendientes):
        torch.manual_seed(t.get("semilla", 7))
        t0 = time.time()
        w = m.generate(text=texto, reference_wav_path=t["referencia"], cfg_value=t.get("cfg", 2.0),
                       inference_timesteps=t.get("pasos", 10))
        sf.write(destino + ".tmp.wav", w, sr)
        os.replace(destino + ".tmp.wav", destino)
        print(f"[{i + 1}/{len(pendientes)}] {len(w) / sr:.1f}s en {time.time() - t0:.0f}s  {texto[:60]}", flush=True)


if __name__ == "__main__":
    main()
