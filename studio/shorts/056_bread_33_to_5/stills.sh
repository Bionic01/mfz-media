#!/usr/bin/env bash
# Preview stills at given times -> check/s_<t>.png, then a contact sheet.
cd "$(dirname "$0")"
P=/tmp/claude-0/mfz056_prev; mkdir -p $P check
for t in "$@"; do
  LOW=${LOW:-0} PREVIEW=1 STOP=$t manim -s --disable_caching --media_dir $P mfz_bread.py MFZ_BREAD >/dev/null 2>$P/err.txt || { tail -20 $P/err.txt; exit 1; }
  f=$(find $P -name 'MFZ_BREAD*.png' | head -1); cp "$f" check/s_$t.png; rm -f "$f"
done
python3 contact.py check/contact.png
