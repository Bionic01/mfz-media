# main25 Provisional tax for side hustles: facts (verified 29 Dec 2026)

Every figure below was read on the primary page on 29 Dec 2026 (curl with the FluxrExplainsBot User-Agent; the pages were saved and read as text).

## SARS: rates of tax for individuals (sars.gov.za/tax-rates/income-tax/rates-of-tax-for-individuals/, last updated 28/10/2026)
- 2027 tax year = 1 March 2026 – 28 February 2027.
- Brackets: not exceeding R245 100: 18%; R245 101 – R383 100: R44 118 + 26% above R245 100; R383 101 – R530 200: R79 998 + 31%; R530 201 – R695 800: R125 599 + 36%; R695 801 – R887 000: R185 215 + 39%; R887 001 – R1 878 600: R259 783 + 41%; above: R666 339 + 45%.
- Primary rebate 2027: R17 820. Threshold under 65: R99 000.

## SARS: Provisional Tax page (sars.gov.za/individuals/provisional-tax/ → types-of-tax/provisional-tax, last updated 21/08/2026)
- "Provisional tax is not a separate tax from income tax. It is a method of paying the income tax liability in advance."
- "Any person who receives income (or to whom income accrues) other than remuneration, is a provisional taxpayer."
- Exempt income that does not make you provisional: interest under R23 800 (under 65), under R34 500 (65+); tax-free savings account amounts.
- Excluded: a natural person who does not carry on any business AND taxable income not above the threshold (R99 000 under 65 for 2027) OR taxable income from interest, foreign dividends, rental and unregistered-employer remuneration not above R30 000.
- First payment within six months of the start of the year: 31 August (or last business day before). Second payment: last business day of February. Third voluntary: for individuals, last business day of September.
- If the final provisional return is not submitted within four months after year end, the taxpayer is deemed to have estimated nil taxable income. The Commissioner can increase an estimate.
- Process: register for eFiling, add provisional tax to the profile, request and submit the IRP6 online.

## SARS: GEN-PT-01-G01 Guide for Provisional Tax, Revision 28, effective 16 October 2026 (2027)
- 14(e): 10% penalty on any late payment of provisional tax for the first and second periods (para 27).
- 14(b): taxable income up to R1 million: penalty if the estimate is less than 90% of actual taxable income AND less than the basic amount; penalty = 20% of the difference between (the lesser of tax on 90% of actual and tax on the basic amount) and PAYE + provisional tax paid by year end.
- 14(c): above R1 million: 80% test, 20% penalty.
- Basic amount = taxable income last assessed by SARS (increased 8% a year if the estimate is made more than 18 months after that year ended).
- Effective date for interest (year ending February): 7 months after year end.

## SARS: GEN-PT-01-G02 How to eFile your Provisional Tax Return, Revision 5, effective 27 June 2025
- eFiling: Returns → Returns Issued → Provisional Tax (IRP6) → select year and period → Request Return.
- IRP6 fields: gross income, estimated taxable income, medical credits, employees' tax for the period (mandatory), foreign tax credits, penalty and interest on late payment. The system calculates tax on the estimate, rebates, tax for the year and the amount payable.
- Payment: Payments → Create Additional Payment → "Provisional Tax Period Payment".

## SARS: Changes for Filing Season 2026 (sars.gov.za/latest-news/changes-for-filing-season-2026/, 29 June 2026)
- Provisional taxpayers not auto-assessed: 13 July 2026 to **22 January 2027**. Auto-assessed provisional taxpayers who disagree may amend and submit by 22 January 2027.
- The 2026 return covers the 2026 tax year (1 March 2025 – 28 February 2026).

## Parliament: media statement, 3 December 2026
- The National Assembly passed the Tax Administration Laws Amendment Bill [B33–2026]; it "raises the provisional tax penalty threshold to R1.8 million" (taxable income threshold for the underestimation penalty). Sent to the NCOP for concurrence. PMG bill page B33-2026: last event 3 Dec 2026, "passed by the National Assembly and transmitted to the NCOP". So: a proposal, not yet law.
- Background: Polity/Webber Wentzel (Joon Chong), 27 Oct 2026: the Bill raises R1m to R1.8m for years of assessment from 1 March 2026; a second change would deem the estimate if the second payment is not paid in full within a month (not used in the script).

## Dates (python, calc.py)
- 31 Aug 2026 Monday; 22 Jan 2027 Friday; 28 Feb 2027 Sunday → last business day Friday 26 Feb 2027; 30 Sep 2027 Thursday. From the publish day (Fri 1 Jan 2027): 21 days to 22 Jan, 56 days (8 weeks) to 26 Feb.

## Worked example (Kagiso, an illustration; calc.py)
- Salary R300 000 a year (R25 000 a month). Side takings R80 000, business costs R20 000, profit R60 000.
- Tax on salary only: R44 118 + 26% × (R300 000 − R245 100) − R17 820 = R40 572. Tax on R360 000: R56 172. Difference R15 600 = 26% of R60 000.
- R260 per R1 000 of profit; R1 300 a month on R5 000 a month of profit.
- First payment half = R7 800 (31 Aug 2026); second R7 800 (26 Feb 2027). 10% late penalty on a missed R7 800 = R780.
- 90% of R360 000 = R324 000.
- 26% of a R4 000 wedding fee = R1 040.

## Benchmark (step 5)
No browser in this scheduled cloud run (no Chrome or built-in browser tools), so no storyboard frames or transcripts could be read. Techniques adopted from the channel's earlier benchmark notes (main06–main24 facts.md: Kurzgesagt, How Money Works, Economics Explained): open on the answer and the person (the title's two rand numbers in the first sentence); one hero picture per sentence; a recurring object with a second form (the camera/wedding fee → the tax jar; the calendar → the dated stamps); depth from 3–5 parallax layers and a drifting camera; numbers built as objects (coins splitting off each payment) rather than text; effects nearly silent under the voice (only chapter whooshes and soft pops).

## Not used / to avoid
- No interest-rate figure for late payment (not read on the day).
- No claim about administrative penalties for late returns (not read on the day).

final check: 29 Dec 2026, 20:37 SAST, just before the render: SARS Changes for Filing Season 2026 page (22 January 2027 still the provisional deadline), SARS rates page (2027 26% bracket and R17 820 rebate unchanged), SARS Provisional Tax page (R23 800, R30 000, last business day of February unchanged), PMG B33-2026 (still "transmitted to the NCOP for concurrence", not yet law). Nothing changed; no re-voice needed.
