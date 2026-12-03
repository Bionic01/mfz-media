# main14 VBS Mutual Bank: facts (verified on the web 3 Dec 2026, primary sources first)

Gogo Masindi is an illustration: her R250,000 is a worked example, not a real depositor.

## The bank
- Formed as the Venda Building Society in 1982, became a mutual bank in 1992; most branches and clients in Limpopo; about 30,000 depositors in 2016 (Wikipedia "VBS Mutual Bank", read 3 Dec 2026, citing the 2016 annual report and City Press). The SARB itself refers to "VBS or Venda Building Society" (SARB statement, 31 Jul 2020, gov.za).
- Current status: in liquidation since 13 Nov 2018; licence suspended; "VBS Mutual Bank, in its old form, cannot be revived" (SARB, 31 Jul 2020). Liquidator: Anoosh Rooplal. Logo shown = the bank's own old logo (Rodney's Drive file vbs.png); no newer brand exists.

## Municipal deposits
- Public Protector (via TimesLIVE 30 Jun 2021): 15 municipalities in Limpopo, North West and Gauteng deposited about R1.6bn with VBS, "in contravention of the Municipal Finance Management Act (MFMA) and after being instructed not to do so by the National Treasury" (s13(1) MFMA).
- Auditor-General Kimi Makwetu (TimesLIVE 26 Jun 2019): 16 municipalities invested 2016-2018, 2 withdrew in time, 14 lost and wrote off investments totalling R1.6bn; Vhembe district "unable to repair water pipes and boreholes"; Fetakgomo Tubatse "could not electrify certain villages as initially planned".

## The looting (Motau report, "VBS Mutual Bank: The Great Bank Heist", Investigator's Report to the Prudential Authority, published by the SARB 10 Oct 2018; PDF read 3 Dec 2026 via Corruption Watch)
- para 237: "R1 894 923 674 was gratuitously received from VBS by some fifty three persons of interest, both natural and juristic, over the period 1 March 2015 to 17 June 2018." -> script: R1.89 billion, 53 people and companies, March 2015 to June 2018.
- para 124: the contract finance book "was not recorded in the bank's operating system ... but was simply recorded on an Excel spreadsheet, which could be manipulated with ease"; loans "without proper credit approval".
- paras 68-69: treasurer Mukhodobwane "testified that every deposit ever made by a municipality into VBS arose as a result of a so called 'commission' or 'consultation fee'... In some cases ... at 2% of the sum deposited"; payments went to "consultants", who paid municipal officials out of the commissions.
- para 239: "VBS and Vele have been operated as a single criminal enterprise, with Matodzi firmly at the helm." (script: "VBS and an investment company tied to it"; Vele not named, so no logo needed)
- Later total: about R2.3bn plundered (TimesLIVE 1 Jul 2025, citing the PA annual report; Daily Maverick 16 Dec 2024).

## Curatorship, guarantee and payout (SARB primary)
- Placed under curatorship by the Minister of Finance on 11 March 2018 (SARB/liquidator update, 29 Oct 2020, gov.za). 11 March 2018 was a Sunday (checked in python).
- SARB 4 Jul 2018 (gov.za): on 11 Mar 2018 retail deposits up to R50,000 per depositor guaranteed; "with concurrence of the Minister of Finance, the guarantee has been increased to R100 000 per retail depositor", guarantee "from National Treasury". Retail depositors = individuals, funeral schemes, burial societies, savings clubs and stokvels.
- SARB 29 Oct 2020: from 13 Jul 2018 qualifying retail depositors with up to R100,000 could claim at Nedbank branches (script: "another bank's branches", so no Nedbank logo needed); 17,894 retail depositors qualified; R261 million transferred. Final liquidation 13 Nov 2018. Claims above R100,000: 171 individual retail depositors (about R41.5m) and 240 burial societies, stokvels and other claimants (about R20.5m).
- SARB 31 Jul 2020: "The SARB has provided R261 million, covering over 97% of retail depositors".
- 11 Mar to 13 Jul 2018 = 4 months (124 days; python).

## Liquidation dividends
- Daily Maverick 16 Dec 2024 and TimesLIVE 1 Jul 2025: first dividend 7c in the rand (2022, about R159m); second 20c in the rand (announced Dec 2024, paid by end Jan 2025, about R458m); total R617m paid; about R730m recovered (PA annual report via TimesLIVE 1 Jul 2025).
- Moonstone (Dec 2024), liquidator's spokesperson Louise Brugman: retail creditors above R100,000 "will receive 25.6% of their funds from the first and second dividends". Check: 0.07 + 0.20 x 0.93 = 0.256 (python).
- Daily Maverick 6 Apr 2026: courts ordering repayments (Pollock NO v Mphephu, 2 Mar 2026, R17.29m) but "the gap between what was lost and what will be recovered remains significant and for many victims, this gap is permanent." No newer dividend found on 3 Dec 2026.

## Worked example (python, calc.py)
- R250,000 - R100,000 = R150,000 above the guarantee; 25.6% x R150,000 = R38,400; R100,000 + R38,400 = R138,400 back; R250,000 - R138,400 = R111,600 still missing.
- Spread: R100,000 + R100,000 + R50,000 = R250,000, each balance <= R100,000, so fully covered under CODI today.
- Stokvel: one group account with R180,000 -> R100,000 covered (CODI FAQ: a stokvel is covered up to R100,000 for the combined balances in its name).

## Courts
- Tshifhiwa Matodzi, former chairperson: pleaded guilty in the Pretoria High Court to 33 counts incl. corruption, theft, fraud, money laundering and racketeering; 15 years on each count, concurrent: effective 15 years (TimesLIVE, Business Day, EWN, 10 Jul 2024).
- Philip Truter, former CFO: pleaded guilty; "already out on parole after serving three years and six months for corruption" (Daily Maverick 16 Dec 2024). Not named in the video.
- 13 accused, including former bank executives and politicians, face charges of fraud, corruption, theft and money laundering; trial repeatedly delayed (The Citizen, 2025: postponed to 9 Feb 2026; News24 15 Sep 2026 headline: "R2bn looting case dragged into 2027"). On 5 Oct 2026 the SCA dismissed the NPA's application regarding the separation of Msiza and Matsepe's trials (DPP Gauteng v Matsepe [2026] ZASCA 135; The Citizen and eNCA 5-6 Oct 2026). No convictions of these 13. The video names none of them.
- The Citizen (2025): at least 35 arrested, six convictions (not used).

## CODI (SARB primary)
- CODI FAQ (resbank.co.za, read 3 Dec 2026): up to R100,000 per depositor per bank, principal and interest; depositors pay nothing (banks fund the DIF); protection automatic, no application; covered: transactional, savings, term and notice (fixed and demand) deposits, money market deposits at a bank; not covered: investment products incl. shares, ETFs, unit trusts, annuities incl. retirement annuities, insurance products; all banks registered in SA (commercial, branches of foreign banks, mutual and co-operative) are members; list at www.resbank.co.za/codi; stokvel accounts covered up to R100,000 combined, not per member; balances above R100,000 stay in the failed bank's estate (creditor hierarchy).
- CODI operational 1 April 2024 (SARB media statement 6 Aug 2025; gov.za 25 Apr 2024 launch statement).
- Before CODI: "the government compensated affected depositors for their losses on a case-by-case basis, which means that taxpayers had to bear the cost" (CODI FAQ).
- Ditsobotla Primary Savings and Credit Co-operative Bank, Lichtenburg (North West): placed in resolution 1 Aug 2025 (SARB 6 Aug 2025); CODI's first payout. CODI Annual Report 2025/26 (PDF read 3 Dec 2026): "reimbursed covered depositors within the timeframes prescribed by law, distributing approximately R7 million over a 20-day period"; 429 qualifying depositors; "full coverage for approximately 99% of qualifying depositors". Law: access within 20 days (SARB 6 Aug 2025). 134 had not yet been paid by 31 Mar 2026 because documents were not submitted (not stated in the video; "paid out about R7 million inside the twenty days" matches the report's wording).
- CODI Annual Report 2025/26: 35 member banks at 31 Mar 2026 (15 commercial, 4 co-operative, 4 mutual, 12 branches of foreign banks); members must display a CODI membership sign on at least one digital platform or at their branches; DIF R22 billion at 31 Mar 2026 (not used).

## Names checked 3 Dec 2026
- VBS Mutual Bank (in liquidation): unchanged. South African Reserve Bank / Prudential Authority: unchanged. Corporation for Deposit Insurance (CODI): unchanged, a SARB subsidiary. Public Protector, National Treasury, Auditor-General: named as sources only (no logo cards; they are public bodies, not companies).

## Logos used (from Rodney's Drive folder "Brand logos for thumbnails"; files in img/, gitignored)
- vbs.png (VBS Mutual Bank), sarb_black_on_white.png (SARB), codi_sarb_gold.png (CODI).

final check: 3 Dec 2026, all current. Before rendering, re-opened the CODI FAQ on resbank.co.za ("R100 000 per depositor per bank" still stated) and searched again for any newer VBS court, liquidation or dividend news and any change to the CODI cover limit: nothing newer than the SCA ruling of 5 Oct 2026 (The Citizen, eNCA) and the Daily Maverick clawback analysis of 6 Apr 2026; no change to the R100,000 limit (CODI Annual Report 2025/26). Script unchanged.

Benchmark (step 5): no browser was available in this cloud run (Chrome tools absent), so YouTube storyboard frames and first-minute transcripts could not be read. Techniques adopted from the channel's earlier benchmark notes (main07, main13) and Kurzgesagt's known style: open on the stakes as a number, then a person; one idea per shot with a hero object; flat shapes with glow and rim light, slow camera drift and parallax; quiet effects under the voice; companies shown as identifying logo cards only.
