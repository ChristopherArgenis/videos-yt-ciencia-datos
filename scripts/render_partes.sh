#!/usr/bin/env bash
# Render largo por partes (videos con 3D: WebGL por software, ~0.3–0.5 cuadros/s).
# Cada parte se renderiza sin audio; el audio se exporta aparte (WAV, con soloAudio: el Lienzo 3D no se dibuja)
# y se une al final.
# Si una parte ya existe, no se repite (se puede relanzar tras un corte).
# Uso: bash scripts/render_partes.sh <Composicion> <salida.mp4> [n_partes=3]
#   sin vigilancia: setsid nohup bash scripts/render_partes.sh C01-X out/C01-X.mp4 > out/partes/log.txt 2>&1 &
set -euo pipefail
cd "$(dirname "$0")/.."
COMP="$1"; SALIDA="$2"; N="${3:-3}"
DIR="out/partes/$COMP"; mkdir -p "$DIR"
TOTAL=$(npx remotion compositions 2>&1 | awk -v c="$COMP" '$1==c {print $4}')
TOTAL="${HASTA:-$TOTAL}"  # HASTA=n limita los cuadros (para probar)
[ -n "$TOTAL" ] || { echo "No encuentro la composición $COMP"; exit 1; }
PASO=$(( (TOTAL + N - 1) / N ))
: > "$DIR/lista.txt"
for ((i=0; i<N; i++)); do
  a=$(( i * PASO )); b=$(( (i + 1) * PASO - 1 )); (( b >= TOTAL )) && b=$(( TOTAL - 1 ))
  (( a > b )) && break
  P="$DIR/p$i.mp4"
  if [ ! -s "$P" ]; then
    echo "== parte $i ($a-$b) $(date +%T)"
    npx remotion render "$COMP" "$P" --frames="$a-$b" --muted --concurrency=3 --timeout=180000 --log=error
  fi
  echo "file 'p$i.mp4'" >> "$DIR/lista.txt"
done
ffmpeg -v error -y -f concat -safe 0 -i "$DIR/lista.txt" -c copy "$DIR/video.mp4"
if npx remotion render "$COMP" "$DIR/audio.wav" --codec=wav --props='{"soloAudio":true}' --log=error 2>/dev/null; then
  ffmpeg -v error -y -i "$DIR/video.mp4" -i "$DIR/audio.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest "$SALIDA"
else
  echo "(sin audio)"; cp "$DIR/video.mp4" "$SALIDA"
fi
# Cada "npx remotion render" deja una copia del proyecto en /tmp (~650 MB): se borran al terminar.
rm -rf /tmp/remotion-webpack-bundle-* 2>/dev/null || true
echo "== LISTO $(date +%T): $SALIDA ($TOTAL cuadros)"
