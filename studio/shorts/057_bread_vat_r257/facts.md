# Short 057: R2.57 VAT on white bread, R0 on brown

Built as a Short from main24 (Inflation in South Africa: Why Bread Went From R2.95 to R19.69, live Wed 30 Dec 2026 16:00), the backlog's built Short "R2.57 of your white loaf is VAT". Same money, two outcomes: the same shelf, white loaf R2.57 VAT vs brown R0. Goes out Thu 31 Dec 18:00 and points to main24. Voice: Sizwe (qp5KnBkVXn1iOyKYgIDA, eleven_v4, one take, 339 credits, 56.2 s). Word timings: the free transcription of the TTS node.

## Figures
- **R19.69 / R17.56**: white and brown bread 700g, urban averages, October 2026 (Stats SA prices). NAMC Food Basket Price Monthly, November 2026 (published 10 Dec 2026, still the newest issue on 29 Dec): "Brown bread 700g 17.54 17.60 17.56 0.11 -0.23"; "White bread 700g 19.14 19.61 19.69 2.87 0.41". https://www.namc.co.za/wp-content/uploads/2026/12/FINAL-Food-Basket-Price-Monthly-Report-November-2026.pdf
- **15% VAT**: SARS, "VAT is levied at the standard rate of 15% on the supply of goods and services by registered vendors" (rate kept at 15% from 1 May 2025; the 15.5%/16% increases reversed). https://www.sars.gov.za/tax-types/value-added-tax/
- **R2.57** (calc.py, our sum): R19.69 x 15 / 115 = R2.568. Price before VAT R17.12 (19.69 / 1.15), shown on the stacked bar.
- **Brown bread zero-rated**: SARS BGR 46 (Supply of brown bread): "Section 11(1)(j) zero-rates the supply of certain foodstuffs set forth in Part B of Schedule 2 to the VAT Act ... Item 1 refers to 'brown bread'." https://www.sars.gov.za/lapd-intr-r-bgr-2017-09-bgr46-supply-of-brown-bread
- **R2.13 less** (calc.py): 19.69 - 17.56 = 2.13 (a shelf-price difference, not all VAT; said as "cheaper on the shelf").
- **Over R110 a year** (calc.py): one loaf a week, 52 x R2.13 = R110.76 (an illustration).
- **White bread flour zero-rated since 2019**: National Treasury reply to PQ 85 (2024): "government decided that two food items (i.e. white bread wheat flour and cake wheat flour) and sanitary pads should be zero-rated from 1 April 2019." https://www.treasury.gov.za/publications/other/MinAnsw/2024/PQ%2085%20_%20Vand%20den%20Berg%20_%20CW158E%20-%20FINAL.pdf
- **Any price with VAT x 15 / 115 = the VAT inside**: follows from the 15% standard rate (price incl. VAT = 1.15 x price excl.).

## Logos and photos
- SARS: Rodney's Drive file sars_logo_wide.png (19gfR6H4aSo7nzbiqAo0mQGm8vh-DS3BS, folder "Brand logos for thumbnails"), trimmed, 16% white margin, gitignored in img/; shown whole on a white card while the voice names SARS (about 19.7-20.5 s), only to identify it. fluxr-posts could not be cloned in this run (add_repo not available to the scheduled task).
- Photos (Unsplash License, ids checked in main24 SOURCES.md; files gitignored in img/): white bread photo-1448794363755-de84d6a770bc (Mike Kenneally, https://unsplash.com/photos/sliced-brown-breads-tm3Diid694Y), brown bread photo-1534620808146-d33bb39128b2 (Louise Lyshøj, https://unsplash.com/photos/sliced-breads-on-white-surface-WHJTaLqonkU). NOTE: main24 SOURCES.md has these two descriptions swapped (the Kenneally file shows white bread with poppy seeds; the Lyshøj file shows sliced brown bread); this Short labels them by what they show. The Unsplash pages could not be opened in this run to confirm which author goes with which file, so the description credits both photographers together. No faces, no brands.

## Checks
- research: 29 Dec 2026 09:58 SAST (SARS VAT page, BGR 46 PDF, Treasury PQ 85 PDF and NAMC November 2026 PDF read with curl).
- final check: 29 Dec 2026 10:05 SAST, all current (NAMC media list: November 2026 still newest; SARS page still "standard rate of 15%"), just before the 4K render.
