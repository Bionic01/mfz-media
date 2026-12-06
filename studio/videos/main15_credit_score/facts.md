# main15 Your credit score: check it free and improve it (how-to): facts (verified on the web 6 Dec 2026, primary sources first)

Kabelo is an illustration: his loan and his report are a worked example, not a real person.

## Who keeps your record
- "four main credit bureaus in South Africa: Experian, TransUnion, Compuscan and XDS" (ClearScore guide, 5 Aug 2026). Script names TransUnion, Experian and XDS on screen only as examples ("TransUnion, Experian, XDS and others"); Compuscan not named.
- Each bureau scores differently: "Each bureau has its own scoring calculations and scoring bands"; "a 650 score at one bureau can be the same as a 400 score at another bureau" (Experian SA, "Understanding your credit score and how it works", PDF read 6 Dec 2026).
- Ranges (ClearScore guide 5 Aug 2026): Experian 0-740; TransUnion 0-999; XDS 0-1,000. ClearScore shows "your Experian credit score, which ranges from 0 to 740"; Experian bands: 0-599 very poor (table overlaps at 599), 599-615 poor, 616-633 fair, 634-657 good, 658-740 excellent (ClearScore "What is a good/bad credit score?", read 6 Dec 2026). Script uses only "0 to 740 on ClearScore's Experian score; 658 or more is excellent there"... kept simple: "on one bureau's scale, 658 or more is called excellent" -> on screen "Experian via ClearScore: 658-740 = excellent".

## How many people (NCR Credit Bureau Monitor, Q2 2025: the latest edition on ncr.org.za/publications/credit-bureau-monitor-cbm on 6 Dec 2026)
- End June 2025: 29.24 million credit-active consumers; 18.70 million (63.95%) in good standing; 10.54 million (36.05%) with impaired records (22.46% three or more months in arrears, 11.50% adverse listings, 2.09% judgments and administration orders).
- Quarter to June 2025: 1,449,521 credit reports issued to consumers at their request; 77.28% (1,120,197) without charge.
- Script: "about 29 million South Africans have a credit record, and more than one in three, about 10.5 million, have an impaired record" (NCR, June 2025).

## Your free report (the law and the bureaus)
- "The National Credit Act (NCA) sets out that every twelve months, you may request your credit report from the credit bureaux at no cost" (Vuk'uzenzele, government newspaper, May 2023, 1st edition). Disputes are investigated and answered "within 20 business days" (same article, Credit Ombud advice).
- Experian: "You are entitled to download one free credit report per year", "as prescribed by the National Credit Act"; "Register on Up, Experian's progressive web-based app to get your free Experian credit report and score"; "all at no cost to the consumer" (experian.co.za/consumer, read 6 Dec 2026).
- TransUnion: annual report "once a year, for FREE"; "The National Credit Regulator mandates all bureaus to allow consumer's access to their credit report yearly" (transunion.co.za annual free credit report page, read 6 Dec 2026).
- ClearScore: "Your credit score and report. For free, forever"; "NCR Authorised (NCRCB028)"; "ClearScore is an intermediary" (clearscore.com/za, read 6 Dec 2026). Score shown = Experian's (ClearScore good/bad page).
- Script never says a provider is better; it names them only as places to get the free report/score.

## What's on it and for how long (National Credit Regulations, reg 17 as replaced by GN R1209, GG 29442, 30 Nov 2006; Juta copy read 6 Dec 2026)
- Payment profile: 5 years. Adverse classifications of consumer behaviour ("delinquent", "default", "slow paying", "absconded", "not contactable"): 1 year. Adverse enforcement action ("handed over for collection", "legal action", "write-off"): 2 years in the 2006 table (Experian via JustMoney 14 Sep 2021 gives 1 year: not used in the script). Enquiries: 2 years (2006 table) / 1 year (Experian 2021): not used. Civil court judgments: "the earlier of 5 years or until the judgment is rescinded by a court or abandoned". Sequestration: earlier of 10 years or rehabilitation. Debt restructuring (debt review): until a clearance certificate is issued.
- Script uses: payment history up to 5 years; a "default"/"slow paying" listing up to 1 year; a judgment up to 5 years unless rescinded; debt review until the clearance certificate.
- Paid-up judgments (GN R144, GG 37386, 26 Feb 2014, Removal of Adverse Consumer Credit Information and Information relating to Paid Up Judgments, gov.za PDF read 6 Dec 2026): a bureau "must continue to remove information relating to paid up judgments within seven (7) days after receiving proof of such payment" (reg 2(i)); a credit provider must submit paid-up judgment information to all bureaus within 7 days of receiving payment (reg 3(a)). "Paid up judgments" = judgment debts where "the consumer has settled the capital amount".

## Disputes and free help
- Dispute with the bureau: answered within 20 business days (Vuk'uzenzele May 2023).
- National Financial Ombud Scheme (NFO): "resolves complaints brought by consumers against South African financial institutions – for free!"; credit provider complaints now go to the NFO (creditombud.org.za, which now points to the NFO, read 6 Dec 2026). Moonstone 18 Jun 2026 (NFO 2025 annual report): Credit Division complaints up 58%, 62% resolved in favour of consumers, R7.47m recovered; disputes include "credit bureau listings". Script: "If that doesn't fix it, the National Financial Ombud Scheme, the NFO, helps for free."

## What moves the score (Experian SA PDF, read 6 Dec 2026; no weights published)
- Factors listed: how well you pay your accounts, total debt, types and number of accounts, high revolving usage, late or missed payments, age of accounts, court orders/judgments, debt review, multiple enquiries in a short period.
- "30% or less of the credit limit" for credit usage; building a score takes "at least six months to a year" of good repayment behaviour.

## The legal maximum interest (NCA regulation 42, Table A, as amended by Notice 1080, GG 39379, 6 Nov 2015; acts.co.za read 6 Dec 2026)
- Unsecured credit transactions: RR + 21% per year (RR = SARB repo rate). Credit facilities RR + 14%. Mortgage RR + 12%.
- Repo rate 7.25% (held 19 Nov 2026, 4-3; next MPC 28 Jan 2027: SARB statement, STRATEGY.md 29 Nov/6 Dec) -> unsecured cap 28.25%.
- Lenders set their own rate up to the cap, based on the risk they see (ooba "What is a good credit score" page; Experian PDF: lenders use the score to assess risk). Script frames Kabelo's two rates as an illustration.

## Worked example (calc.py; re-run in python 6 Dec 2026)
- Kabelo (illustration): R50,000 personal loan over 60 months, interest only (fees and credit life excluded, said on screen).
- At 15%: R1,189.50 a month, R71,369.79 in total.
- At 28.25% (today's legal maximum for unsecured credit): R1,564.34 a month, R93,860.45 in total.
- Difference: R374.84 a month (script "about R375"), R22,490.66 over five years (script "about R22,500").
- 10.54 / 29.24 = 36.05% ("more than one in three").

## Benchmark (step 5): no browser in this cloud run, so no storyboard frames were read
- Kurzgesagt, "Banking Explained – Money and Credit" (2015, 6:09; transcript via rosetta.to): opens on a scale number and a puzzle ("the international banking system is an enigma", 30,000 banks), reframes ("originally the idea was to make life simpler"), one origin metaphor (the bench), core idea "in a nutshell banks are in the risk management business" at about 1:15, then a 3-step model of deposits, lending and default risk. Adopt: one simple metaphor for the whole topic (the credit record as a school report card that lenders read; the score as the mark at the bottom), a 3-step model for "how a lender decides", and the risk idea in plain words. Don't adopt: the late core point (we answer in the first sentence: the 15-second test).
- Kurzgesagt's look (from the Look v4/v5 studies in engine/README.md): deep palettes per scene, one hero object, glowing particles for big counts (we use a crowd/dot field for 29 million), very quiet effects under the voice.
- Second benchmark (How Money Works / a credit-score explainer): Recapio page empty; not read. Fireship's receipts-and-stamps habit (README) is used for the regulation lines and the R375 stamp.
- Companies named: TransUnion, Experian, XDS, ClearScore (as places to get the free report), NCR (the statistics) and the NFO (free help). Logos: TransUnion (newsroom.transunion.co.za/presspage tulogo_blue_crop.png), NCR (ncr.org.za/images/ncr_logoNEW2-1_resized.png), XDS (xds.co.za XDS-Logo-Main-PNG.png), NFO (nfosa.co.za NFO-Logo.png), ClearScore (wordmark SVG from clearscore.com/za navigation). Experian: no logo reachable (experian.co.za and experian.com refuse automated requests, Wikimedia Commons rate-limits this cloud run): name card in big type, reported to Rodney.

## Final check: 6 Dec 2026, all current
- Repo rate 7.25% (held 19 Nov 2026; SAnews "Interest rate stays unchanged at 7.25%", EWN 19 Nov 2026), so the unsecured cap is 28.25% (reg 42 read on acts.co.za today).
- NCR Credit Bureau Monitor: Q2 2025 (June 2025) is still the latest edition listed on ncr.org.za/index.php/publications/credit-bureau-monitor-cbm today; figures re-read from the PDF (29.24m, 10.54m / 36.05%, 22.46% / 11.50% / 2.09%, 1,449,521 reports, 77.28% free).
- TransUnion, Experian (Up), ClearScore (free, NCRCB028), NFO (free) pages read today; GN R144 (2014) paid-up judgments 7 days and reg 17 periods read today.
- Arithmetic re-run in calc.py today: R1,564.34 vs R1,189.50 a month; R374.84 a month; R22,490.66 over 5 years; 36.05%; 62.3% of impaired records are 3+ months in arrears ("most").
