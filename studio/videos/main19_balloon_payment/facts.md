# main19 Balloon payment explained: facts (verified 15 Dec 2026)

Every figure in the script, with its source. Lerato is an illustration (not a real person). Worked example arithmetic: calc.py (re-run 15 Dec).

## Rates
- Repo rate 7.25%, held at the MPC on 19 Nov 2026 (4 for no change, 3 for +25 bp); "The prime lending rate will also stay steady at 10.75%." SAnews, 19 Nov 2026: https://www.sanews.gov.za/south-africa/interest-rate-stays-unchanged-725 . Next MPC 28 Jan 2027, so no change before publication.
- Prime = repo + 3.5 percentage points ("an administrative reference with a fixed spread of 350 basis points above the SPR", SARB consultation paper on the cessation of the prime lending rate, 2026): https://www.resbank.co.za/en/home/publications/publication-detail-pages/media-releases/2026/prime-cessation-paper . The SARB proposes replacing prime with the repo rate; no cessation date ("expected only after the Jibar cessation"); Deputy Governor Cassim: "no timelines", details likely in 2027 (BusinessTech 7 Aug 2026). So prime is still the published reference today. Not mentioned in the video (would distract); the video says only that prime is 3.5 points above repo.
- Legal maximum for vehicle finance: National Credit Regulations reg 42, Table A, "6. Other credit agreements RR + 17% per year" (vehicle instalment agreements fall under "other credit agreements"; mortgage RR+12, credit facilities RR+14, unsecured RR+21). Read on acts.co.za 15 Dec 2026: https://www.acts.co.za/national-credit-act-2005/r489_42__maximum_prescribed_interest_and_initiation_fees.php . 7.25 + 17 = 24.25%.

## Balloons: how common
- WesBank (Lebogang Gaoaketse, Head of Marketing and Communication): "average balloon size per finance deal" has "reached 37%"; on a R300,000 car over five years at prime 10.75%, R5,080 a month vs R6,485 without, and buyers "need to put away an additional R1,850 per month". TopAuto, 7 Nov 2026: https://topauto.co.za/features/167997/r1850-per-month-extra-for-anyone-with-this-type-of-car-loan-in-south-africa/
- WesBank: share of new finance deals with a balloon 27% (Jul 2025) -> 35% (Aug 2025); average balloon 33% -> 37%. Gaoaketse: balloons "are designed to make monthly vehicle repayments more affordable"; "the outstanding balloon amount must be settled before you can take full ownership". IOL Business Report, 18 Sep 2025: https://iol.co.za/business-report/economy/2025-09-18-balloon-payment-uptake-surges-as-affordability-pressures-mount-for-south-african-car-buyers/
- WesBank (sponsored, NADA 19 Jun 2026): "It is important that the balloon payment conversation happens long before the final statement arrives." https://nada.co.za/?p=7303

## Expert view
- Ernest North (Naked Insurance) to EWN, 23 Jul 2026: "You're borrowing against something that is losing value, and by the end of it you're effectively just renting a car."; "Unfortunately, a trend in South Africa is that, in general, people are driving cars that are slightly too expensive."; balloons can be OK for cars with excellent resale value or if your finances will improve before the balloon is due. https://www.ewn.co.za/2026/07/23/is-a-balloon-payment-ever-a-good-idea-when-buying-a-car

## Longer loans
- TopAuto, 3 Jul 2026 (Warren Hawkins): average finance term "now spans 72 months"; 84- and 96-month plans "growing in popularity" (Lightstone Auto). Example R424,900, 10.50%, no deposit/balloon: 60 m R9,202 vs 72 m R8,048 (-R1,154 a month), +R26,536 interest. calc.py reproduces the difference (R1,153.57) and the extra interest (R26,535.78). https://topauto.co.za/car-finance/157760/south-africans-are-taking-out-longer-loans-for-cars-and-theyre-paying-the-price-for-it/

## Depreciation
- Mark Ridgway, chief technical officer, getWorth (used-car pricing firm): "On average, a new car loses about 10% of its value within the first minute of ownership, 15% to 20% after one year and 30% to 40% after five years." (retail value). TimesLIVE, 12 Aug 2024: https://www.timeslive.co.za/motoring/features/2024-08-12-how-much-do-cars-depreciate-in-south-africa/ . (Cars.co.za, 10 Jul 2025, also gives 15-20% in year 1, citing WesBank.) The video says "typically" and attributes it to getWorth.

## Insurance and the gap
- iWYZE, 24 Jun 2026: "Car insurance pay-outs are based on the insured value of the vehicle"; on a write-off or theft, "If the pay-out amount is lower than the total amount still owed on the vehicle, a difference may remain between the insurance pay-out and the outstanding finance balance." https://www.iwyze.co.za/blog/balloon-payments-in-south-africa-what-they-are-and-how-they-relate-to-car-insurance (named on a source card only, not in the voice).

## Worked example (calc.py, interest only: no deposit, initiation/service fees or credit life)
- R300,000, 60 months, 10.75%:
  - no balloon: R6,485.39 a month; R389,123.17 paid; interest R89,123.17
  - 37% balloon (R111,000): R5,080.17 a month + R111,000; R415,810.09 paid; interest R115,810.09
  - instalment saving R1,405.22 a month; extra interest R26,686.93
  - to save the balloon: R111,000 / 60 = R1,850 a month; saving R1,405.22 x 60 = R84,313.07 (no interest)
  - refinance R111,000 over 36 months at 10.75%: R3,620.87 a month; total paid R435,161.43, R46,038.26 more than no balloon
  - balance owed after 12 months: R252,111 (no balloon) vs R269,830 (balloon); after 36 months R139,495 vs R198,882
  - car worth after 1 year (15-20% loss): R240,000-R255,000; after 5 years (30-40% loss): R180,000-R210,000

## Names (current, checked 15 Dec 2026)
- WesBank: a division of FirstRand Bank, trading as WesBank (name unchanged in the Nov 2026 coverage). Logo: wesbank.co.za refuses this run (403) and it is not in the Drive folder; shown as a name card; reported to Rodney.
- Naked Insurance: naked.insure, logo from its own site header SVG (15 Dec 2026).
- South African Reserve Bank: logo from Rodney's Drive folder.

final check: 15 Dec 2026 (20:40 SAST), all current. Repo 7.25% / prime 10.75% (no MPC since 19 Nov; next 28 Jan 2027; search 15 Dec shows no change); reg 42 Table A re-read on acts.co.za today; TopAuto 7 Nov and 3 Jul, EWN 23 Jul, IOL 18 Sep 2025, TimesLIVE 12 Aug 2024 (getWorth), iWYZE 24 Jun 2026 all read today; WesBank and Naked Insurance names unchanged. calc.py re-run today.
