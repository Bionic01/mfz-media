# Short 058: Same R7,800 tax, pay it late and SARS adds R780

Built as a Short from main25 (Provisional Tax for Side Hustles: R60,000 Extra, R15,600 Tax, live Fri 1 Jan 2027 16:00), the backlog's same-money Short (pay on time vs late). Same money, two outcomes: the same R7,800 payment, on time R7,800, late R8,580 plus interest. Goes out Fri 1 Jan 2027 18:00, two hours after main25, and points to it. Voice: Sizwe (qp5KnBkVXn1iOyKYgIDA, eleven_v4, one take, 322.5 credits, 49.1 s). Word timings: the free word list returned with the TTS generation (flow 0blEwBT9jyhezKltfclE).

## Figures
- **26% bracket R245,101 - R383,100; R44,118 + 26% above R245,100; primary rebate R17,820** (2027 tax year, 1 March 2026 - 28 February 2027): SARS, Rates of tax for individuals. https://www.sars.gov.za/tax-rates/income-tax/rates-of-tax-for-individuals/
- **R15,600** (calc.py, our sum): tax on R360,000 (R56,172) minus tax on R300,000 (R40,572) = R15,600 = 26% of R60,000. R300,000 + R60,000 = R360,000 stays inside the 26% bracket. Illustration (main25's Kagiso), said as "say you earn".
- **Provisional taxpayer**: SARS Provisional Tax page: "Any person who receives income (or to whom income accrues) other than remuneration, is a provisional taxpayer", with exclusions (said as "usually"). https://www.sars.gov.za/types-of-tax/provisional-tax/
- **Two payments**: same page: first "within six months of the start of the year of assessment ... 31 August, if it is a business day"; second "no later than the last working day of the year of assessment. This will be last business day of February." 28 Feb 2027 is a Sunday, so Friday 26 Feb 2027 (calc.py). Halves of R7,800 are the illustration's even split.
- **10% penalty, plus interest**: SARS GEN-PT-01-G01 Guide for Provisional Tax, revision 28, effective 16 October 2026: "A penalty ... of 10% will be levied on any late payment of Provisional Tax in respect of the first and second periods" (para 27); interest under section 89bis "is payable on late payments in respect of first, second and third periods". 10% of R7,800 = R780 (calc.py). No interest amount stated.

## Logos
- SARS: Rodney's Drive file sars_logo_wide.png (19gfR6H4aSo7nzbiqAo0mQGm8vh-DS3BS, folder "Brand logos for thumbnails"), trimmed, 16% white margin, gitignored in img/; shown whole on a white card while the voice names SARS (about 7.5 s and 37 s), only to identify it. fluxr-posts could not be cloned (add_repo is not available to this scheduled task). No photos in this Short; payslip, camera, coins, calendars are our own drawings.

## Checks
- research: 30 Dec 2026 09:54 SAST (SARS rates page, Provisional Tax page, Changes for Filing Season 2026 page and the GEN-PT-01-G01 rev. 28 PDF read with curl).
- final check: 30 Dec 2026 10:03 SAST, all current (SARS rates page: 26% bracket R245,101 - R383,100 unchanged; Provisional Tax page: second payment "last business day of February" unchanged), just before the 4K render.
