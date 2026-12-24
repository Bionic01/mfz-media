# True-stories pilots: three opening minutes (24 Dec 2026)

Rodney asked on 24 Dec 2026 (12:20) for the first minute of three stories, to choose the channel's first film:
- Thabo Bester: the body in cell 35.
- Diesel from a rock: Zimbabwe, 2007.
- The missing $15 billion: Marange.

## How they are made

- **Narration:** ElevenLabs v4, voice "Kasalu, calm African narrator" (4Dm0QBjyqFlh06Jvetyb). Word timings come from Scribe.
- **Pictures:** one start frame per shot, made with GPT Image 2.5 (2K, 16:9) on the ElevenLabs flow "True-story pilots" (6rJCkWgqiuL3I4Yi3PD8).
  - People are generic and fictional. Real people are never shown with a face.
  - Every prompt bans captions, logos and invented signs.
  - Shots are checked for wrong places. The AI put Table Mountain behind a Bloemfontein prison and a lake beside Chinhoyi; both were redone.
- **Movement:** Kling 4 image-to-video clips from those frames (`clips_plan.json`: 23 clips, 116 s, about 165,000 credits). They need Rodney's OK on the cost before they are generated. Without the clips, `films.py` falls back to the still with a smooth camera move.
- **Compositor:** `engine.py` and `films.py` (Python, OpenCV, Pillow, ffmpeg).
  - Shot list timed to the narration words.
  - Lower thirds, case file, map, quote card, counter and title cards.
  - Vignette and light grain.
  - Music bed with ducking under the narration, sound effects, mix at -14 LUFS.
- **Fonts:** Oswald, Inter, Courier Prime and Playfair Display (OFL, from github.com/google/fonts).
- **Map:** Natural Earth 50m country outlines.

## Rules these follow

- **Facts:** only what the sources say. Accused people are "accused" until there is a verdict.
- **No gore and no bodies.** People are seen from behind where they are real.
- **On screen:** "Dramatised reconstruction" and what it is based on.
- **AI label:** realistic AI people in a real story means ticking YouTube's "altered or synthetic content" box when uploading. YouTube says this does not reduce reach or earnings.
