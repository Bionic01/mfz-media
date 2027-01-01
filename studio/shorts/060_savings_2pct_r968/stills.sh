#!/usr/bin/env bash
# Preview stills at given times -> check/s_<t>.png, then a contact sheet.
cd "$(dirname "$0")"
P=/tmp/claude-0/mfz060_prev; mkdir -p $P check
for t in "$@"; do
  LOW=${LOW:-0} PREVIEW=1 STOP=$t manim -s --disable_caching --media_dir $P mfz_save2.py MFZ_SAVE2 >/dev/null 2>$P/err.txt || { tail -20 $P/err.txt; exit 1; }
  f=$(find $P -name 'MFZ_SAVE2*.png' | head -1); cp "$f" check/s_$t.png; rm -f "$f"
done
python3 contact.py check/contact.png
