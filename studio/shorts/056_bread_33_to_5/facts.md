# Short 056: Same R100, 33 loaves then, 5 now

Built as a Short from main24 (Inflation in South Africa: Why Bread Went From R2.95 to R19.69, live Wed 30 Dec 2026 16:00), the backlog's same-money Short "R100 bought 33 loaves. Now it buys 5". Goes out Wed 30 Dec 18:00, two hours after main24, and points to it. Voice: Sizwe (qp5KnBkVXn1iOyKYgIDA, eleven_v4, one take, 314.5 credits, 52.6 s). Word timings: the free alignment returned with the take.

## Figures
- **R2.95**: white bread 700g, year 2000. BusinessTech, "Here's what R100 could buy you in 2000 vs today" (16 Aug 2026): "the price of certain goods in 2000, as provided by StatsSA"; table row "White Bread 700g Loaf R2.95 R19.99 +577.6%" (we use NAMC's R19.69 for today, not BusinessTech's retailer average R19.99). https://businesstech.co.za/news/lifestyle/870197/heres-what-r100-could-buy-you-in-2000-vs-today/
- **R19.69**: white bread 700g, urban average, October 2026 (Stats SA prices). NAMC Food Basket Price Monthly, November 2026 (published 10 Dec 2026, still the newest issue on 28 Dec): "White bread 700g 19.14 19.61 19.69 2.87 0.41". https://www.namc.co.za/wp-content/uploads/2026/12/FINAL-Food-Basket-Price-Monthly-Report-November-2026.pdf
- The two figures are average-price series; said "on average" / "the average".
- **33 and 5 loaves** (calc.py): R100 / R2.95 = 33.9 -> 33 whole loaves; R100 / R19.69 = 5.08 -> 5; 33 - 5 = 28; R19.69 / R2.95 = 6.67 ("6.7x" on screen).
- **5.4%**: Stats SA P0141 CPI November 2026 (released 15 Dec 2026): "Annual consumer price inflation was 5,4% in November 2026, up from 5,2% in October 2026." Next release 20 Jan 2027. https://www.statssa.gov.za/publications/P0141/P0141November2026.pdf
- **R385**: same BusinessTech article: "R100 in 2000 would be roughly equivalent to R385 in 2026" (CPI 2026 / CPI 2000). Voiced "about 385 rand".

## Logos
- Statistics South Africa (Stats SA): cropped from page 1 of its own P0141 November 2026 release (pdfimages), padded 16% on white, gitignored in img/; shown whole on a white card while the voice names Stats SA (about 29.4-33.0 s), only to identify it. fluxr-posts could not be cloned in this run (not attached to the scheduled task).

## Checks
- research: 28 Dec 2026 09:54 SAST (all three sources read with curl).
- final check: 28 Dec 2026 10:02 SAST, all current (BusinessTech R2.95 row and R385 line, NAMC November 2026 still newest with R19.69, Stats SA 5.4% re-read just before the 4K render).
