# main24 facts: Inflation in South Africa: why bread went from R2.95 to R19.69 (story) — verified 27 Dec 2026

Lesson (said at about 1:00): money that sits still shrinks. Prices rise a little every year, so every rand buys a little less; savings must grow at least as fast as prices. The one number: your interest rate minus inflation (the real rate).
Thembi (Johannesburg; R100 in a biscuit tin since 2000) is an illustration, not a real person. Worked numbers: calc.py (re-run 27 Dec 2026).

## Bread prices
- White bread 700g, year 2000: R2.95; brown 700g R2.68. BusinessTech, "Here's what R100 could buy you in 2000 vs today" (Malcolm Libera, 16 Aug 2026): "The table below shows how the price of certain goods in 2000, as provided by StatsSA, compares to the same or similar products today." https://businesstech.co.za/news/lifestyle/870197/heres-what-r100-could-buy-you-in-2000-vs-today/
- Same article: "R100 in 2000 would be roughly equivalent to R385 in 2026" (CPI 2026 / CPI 2000).
- White bread 700g, urban average: R19.69 in October 2026, R19.14 in October 2025 (+2.87% y/y); brown bread 700g R17.56 (Oct 2025 R17.54). NAMC Food Basket Price Monthly, Issue 132, November 2026 ("The October 2026 official data are used in this report", Stats SA prices), published 10 Dec 2026: https://www.namc.co.za/wp-content/uploads/2026/12/FINAL-Food-Basket-Price-Monthly-Report-November-2026.pdf (table rows: "Brown bread 700g 17.54 17.60 17.56 0.11 -0.23"; "White bread 700g 19.14 19.61 19.69 2.87 0.41").
- Earlier points (context, not voiced): NAMC June 2026 white R19.76; BusinessTech 19 Jul 2026 white R19.61 (May 2026), R13.51 (Dec 2019).
- calc.py: R100 / R2.95 = 33.9 -> 33 whole loaves; R100 / R19.69 = 5.08 -> 5 loaves; 28 "lost"; R19.69 / R2.95 = 6.67x ("more than six and a half times"); brown R2.13 cheaper; 30 loaves = R63.90 ("about R64").
- The R2.95 (Stats SA 2000 via BusinessTech) and R19.69 (Stats SA-based NAMC urban average) are two average-price series; said as "on average".

## The loaf's journey
- "about 50% of its local consumption is imported" (wheat): Grain SA, SA Grain 9 Sep 2020 https://sagrainmag.co.za/2020/09/09/bread-price-not-affected-by-wheat-import-tariff/ and Grain SA (2014) https://www.grainsa.co.za/what-is-a-wheat-producer-s-percentage-share-of-retail-white-bread ; Daily Maverick opinion 4 Aug 2026: "about half the wheat we eat is imported". Western Cape 35-40% of domestic production (Grain SA 2014): voiced only as "a lot of South Africa's wheat grows in the Western Cape".
- TimesLIVE 7 Jul 2026: "According to Doyer [Grain SA CEO Tobias Doyer], wheat accounts for less than 20% of the price of a loaf of bread, while the remaining costs come from milling, baking, electricity, transport, packaging and retail." Said at the SAHRC national inquiry into the right to food. https://www.timeslive.co.za/news/south-africa/2026-07-07-grain-sa-says-farmers-not-to-blame-for-high-food-prices/ (20% of R19.69 = R3.94: "less than R4").
- Agbiz chief economist Wandile Sihlobo: 80% to 90% of food is transported by road; food inflation expected to "tick up in the second quarter of 2027", averaging 4% to 5%; "biggest grain crop in history", about 21.9 million tonnes. EWN 17 Dec 2026 https://www.ewn.co.za/2026/12/17/bumper-harvests-helped-moderate-food-inflation-this-year-but-expect-rising-prices-in-2027
- VAT: SARS "standard rate (currently 15%" https://www.sars.gov.za/tax-types/value-added-tax/ (VAT kept at 15% from 1 May 2025, proposed increases withdrawn). Brown bread zero-rated: VAT Act Schedule 2 Part B item 1 "brown bread" (SARS BGR 46, https://www.sars.gov.za/lapd-intr-r-bgr-2017-09-bgr46-supply-of-brown-bread). White bread NOT zero-rated: National Treasury reply to PQ 85 (2024): the 2018 panel recommended "white bread; white flour; cake flour; sanitary products; school uniforms; and nappies", and "government decided that two food items (i.e. white bread wheat flour and cake wheat flour) and sanitary pads should be zero-rated from 1 April 2019" https://www.treasury.gov.za/publications/other/MinAnsw/2024/PQ%2085%20_%20Vand%20den%20Berg%20_%20CW158E%20-%20FINAL.pdf ; VAT Panel Final Report 2018: "Brown bread is zero rated; white ..." https://www.treasury.gov.za/comm_media/press/2018/2018081001%20VAT%20Panel%20Final%20Report.pdf
- Our maths: VAT inside a R19.69 white loaf = 19.69 x 15/115 = R2.57 ("we worked it out").

## Inflation (Stats SA P0141, Consumer Price Index November 2026, released 15 Dec 2026; read from the PDF 27 Dec)
https://www.statssa.gov.za/publications/P0141/P0141November2026.pdf
- "Annual consumer price inflation was 5,4% in November 2026, up from 5,2% in October 2026." Monthly +0.1%.
- Main contributors: transport 15.6%; housing and utilities 5.3%; insurance and financial services 5.3%.
- Food and non-alcoholic beverages 1.3% (food alone 1.2%); cereal products -0.8%; fuel 45.2% (Table E).
- Next release: December 2026 CPI on 20 January 2027.
- "highest since February 2024 (5.6%)": BusinessTech 15 Dec 2026 https://businesstech.co.za/news/lifestyle/888863/inflation-hits-its-highest-point-in-almost-three-years/ ; Bizcommunity 17 Dec 2026.
- R100 x 1.054 = R105.40; rule of 72: 72 / 5.4 = 13.3 years (1.054^13 = 1.98).

## Savings rates (Capitec "Save fees and rates", "effective as of 03 July 2026", read 27 Dec 2026)
https://www.capitecbank.co.za/personal/save/save-fees-and-rates/
- Access anytime savings plan R0-R24,999: 2.00% nominal, 2.02% effective. 32-day notice R0-R24,999: 6.45% nominal / 6.64% effective. "All interest rates quoted are nominal annual compounded monthly (NACM) rates."
- calc.py: R1,000 in a tin, 5.4% inflation: R948.77 of today's buying power after a year ("R949", "about R51"); 2% NACM -> R1,020.18, real R967.92 (-3.2%, "about three percent"); 6.45% NACM -> R1,066.44, real R1,011.80 (+1.2%, "about one percent ahead"). Ten years, prices +5.4%/yr: tin R591.01; 6.64% effective R1,124.07 (if rates and prices stayed where they are).
- Capitec is named as the example of one big bank's rates (logo card, from Rodney's Drive folder). TFSA: tax-free growth (main01), no limit voiced.

## Names checked 27 Dec 2026
- Statistics South Africa (Stats SA), NAMC (National Agricultural Marketing Council), Grain SA (CEO Tobias Doyer, TimesLIVE Jul 2026), Agbiz (Wandile Sihlobo, chief economist, EWN 17 Dec 2026), SARS, Capitec (Capitec Bank). No bakery, miller or retailer is named.

## Benchmark (step 5)
- No Chrome or browser in this cloud run (no claude-in-chrome or built-in browser tools), so no YouTube storyboard frames or first-minute transcripts could be read, as in main14-main23. Adopted from the benchmark notes already in engine/README.md and earlier facts files: Kurzgesagt (one palette per chapter; one hero object per shot; a character to follow; depth from 3-5 parallax layers drifting at different speeds; effects so quiet they are felt more than heard); Economics Explained / How Money Works (inflation shown with one everyday product over time, a basket for CPI, the "rule of 72"); PolyMatter (a journey on a map with the cost added at each stop). Adopt: open on one object and one number (the loaf, R2.95 -> R19.69), a map journey with the price building stop by stop, a recurring basket for CPI, the loaf shrinking slice by slice as the second form of the hero. Nothing copied.

final check: 27 Dec 2026, all current. Re-read just before rendering: Stats SA P0141 November 2026 ("Annual consumer price inflation was 5,4% in November 2026, up from 5,2% in October 2026"; food 1.3%, cereal products -0.8%, fuel 45.2%; next release 20 Jan 2027); NAMC Food Basket November 2026 still the newest report (white 700g R19.14 -> R19.69, +2.87%; brown R17.56); Capitec save fees and rates still "effective as of 03 July 2026" (2.00% / 6.45% 32-day, under R25,000); SARS VAT "standard rate (currently 15%"; TimesLIVE 7 Jul 2026 (Grain SA, "less than 20%") and EWN 17 Dec 2026 (Sihlobo, "tick up in the second quarter of 2027", 21.9 million tonnes, 80-90% by road) read today; BusinessTech 16 Aug 2026 (R2.95 in 2000; R100 -> R385) read today. No changes; no re-voicing needed.
