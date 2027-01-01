# Short 060: Same R1,000 saved: R968 or R1,012 a year later

Built as a Short from main24 (Inflation in South Africa: why bread went from R2.95 to R19.69, live 30 Dec 2026), the backlog's "Your savings at 2% are shrinking" (real-rate maths), written as a same-money comparison. Goes out Sun 3 Jan 2027 18:00 and points to main24. Switches topic after two provisional-tax Shorts (058, 059). Voice: Sizwe (qp5KnBkVXn1iOyKYgIDA, eleven_v4, one take, 760 credits, 59.1 s raw, atempo 1.04 -> 57.6 s). Word timings: the free alignment returned with the take.

## Figures
- **5.4%**: Stats SA P0141 CPI November 2026 (released 15 Dec 2026): "Annual consumer price inflation was 5,4% in November 2026, up from 5,2% in October 2026." Next release (December CPI) 20 Jan 2027. https://www.statssa.gov.za/publications/P0141/P0141November2026.pdf
- **2.00% and 6.45%**: Capitec "Save fees and rates", "effective as of 03 July 2026": Access anytime savings plan R0-R24,999 2.00% nominal / 2.02% effective; 32-day notice R0-R24,999 6.45% nominal / 6.64% effective; "All interest rates quoted are nominal annual compounded monthly (NACM) rates." https://www.capitecbank.co.za/personal/save/save-fees-and-rates/
- calc.py: R1,000 at 2.00% NACM for a year = R1,020.18 (+R20.18); / 1.054 = R967.92 of today's buying power (-3.21%, "about 3%"). At 6.45% NACM = R1,066.44; / 1.054 = R1,011.80 (+1.18%, "ahead").
- Assumption said in the voice: "if prices keep rising at that pace" (5.4% over the next year). On screen: "R1,020.18 / 1.054 = R967.92 (interest monthly; prices up 5.4% a year)".
- Rule on screen: "2% - 5.4%: below 0; 6.45% - 5.4%: above 0" (signs only, no rounded real rate).

## Logos
- Statistics South Africa: cropped from page 1 of its own P0141 November 2026 release (pdfimages), padded 16% on white; shown whole on a white card while the voice names Stats SA (about 3.6-8 s), only to identify it.
- Capitec: Rodney's Drive folder "Brand logos for thumbnails" (capitec.png); shown whole on a white card at "Capitec" (about 9.3-12 s) and at "same bank" (about 27-31 s), only to identify it.
- Both in img/ (gitignored). fluxr-posts was not attachable in this run (no add_repo tool in the session).

## Checks
- research: 1 Jan 2027 09:53 SAST (Capitec rates page and Stats SA PDF read with curl; the December CPI PDF is not out).
- final check: 1 Jan 2027 10:01 SAST, just before the 4K render: Capitec still "effective as of 03 July 2026", 2.00% / 6.45% (R0-R24,999); Stats SA 5.4% still the latest release. No changes; no re-voicing needed.
