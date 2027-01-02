"""Word timings (free transcription of the TTS node) -> words_raw.json, words_B.json (on-screen R amounts), timings.json."""
import json, re
LEAD, TAIL, TEMPO = 0.15, 0.55, 1.0  # no tempo change (56.4 s raw)
raw = [w for w in json.load(open("words_raw_dl.json"))["words"] if w["type"] == "word" and not w["text"].startswith("[")]
raw = [[w["text"], round(w["start"] / TEMPO + LEAD, 3), round(w["end"] / TEMPO + LEAD, 3)] for w in raw]
json.dump(raw, open("words_raw.json", "w"))
script = json.load(open("script.json"))
norm = lambda s: re.sub(r"[^a-z0-9%]", "", s.lower())
# line keys by consuming spoken tokens in order
lines, i = [], 0
for key, screen, tts in script:
    toks = [t for t in tts.split() if norm(t)]
    seg = raw[i:i + len(toks)]
    assert [norm(x[0]) for x in seg] == [norm(t) for t in toks], (key, seg, toks)
    lines.append({"key": key, "start": seg[0][1], "end": seg[-1][2], "n": len(toks), "text": screen})
    i += len(toks)
assert i == len(raw)
# on-screen words: "3,834 rand" -> "R3 834", "3 rand 20" -> "R3.20"
out, j = [], 0
while j < len(raw):
    t = raw[j][0]
    if re.fullmatch(r"\d{1,3}(,\d{3})+,", t):
        out.append(["R" + t[:-1].replace(",", " ") + ",", raw[j][1], raw[j][2]]); j += 1; continue
    if j + 2 < len(raw) and re.fullmatch(r"\d+", t) and raw[j+1][0] == "rand" and re.fullmatch(r"\d\d\W*", raw[j+2][0]):
        out.append(["R" + t + "." + raw[j+2][0], raw[j][1], raw[j+2][2]]); j += 3; continue
    if j + 2 < len(raw) and t == "Stats" and raw[j+1][0] == "S" and raw[j+2][0].startswith("A"):
        out.append(["Stats SA" + raw[j+2][0][1:], raw[j][1], raw[j+2][2]]); j += 3; continue
    if norm(t) == "five":
        out.append(["5" + t[4:], raw[j][1], raw[j][2]]); j += 1; continue
    if j + 1 < len(raw) and t == "Takealot" and raw[j+1][0] == "More":
        out.append(["TakealotMORE", raw[j][1], raw[j+1][2]]); j += 2; continue
    if j + 1 < len(raw) and t == "Go" and norm(raw[j+1][0]) == "time":
        out.append(["GoTyme" + raw[j+1][0][4:], raw[j][1], raw[j+1][2]]); j += 2; continue
    if re.fullmatch(r"[\d.]+", t) and j + 1 < len(raw) and norm(raw[j+1][0]) == "percent":
        out.append([t + "%" + raw[j+1][0][7:], raw[j][1], raw[j+1][2]]); j += 2; continue
    if re.fullmatch(r"[\d.]+", t) and j + 2 < len(raw) and norm(raw[j+1][0]) == "million" and norm(raw[j+2][0]).startswith("rand"):
        out.append(["R" + t + " million" + re.sub(r"^rand", "", raw[j+2][0]), raw[j][1], raw[j+2][2]]); j += 3; continue
    if re.fullmatch(r"[\d,]+", t) and j + 1 < len(raw) and norm(raw[j+1][0]) == "rand":
        p = re.sub(r"^rand", "", raw[j+1][0])
        out.append(["R" + t.replace(",", " ") + p, raw[j][1], raw[j+1][2]]); j += 2; continue
    if re.fullmatch(r"\d+", t) and j + 1 < len(raw) and norm(raw[j+1][0]) == "cents":
        out.append([t + "c", raw[j][1], raw[j+1][2]]); j += 2; continue
    out.append(raw[j]); j += 1
json.dump(out, open("words_B.json", "w"), ensure_ascii=False)
dur = round(raw[-1][2] + TAIL, 2)
json.dump({"voice": "Sizwe (ElevenLabs eleven_v4, qp5KnBkVXn1iOyKYgIDA) single take, 2 Jan 2027, no atempo", "duration": dur, "lines": lines},
          open("timings.json", "w"), indent=1)
for l in lines: print(f'{l["key"]:8s} {l["start"]:6.2f} {l["end"]:6.2f}')
print("duration", dur); print(" ".join(w[0] for w in out))
