# Short 061: You tap R200, the shop gets R194.71

Built as a Short from main26 (Tap to Pay: Your R200 Takes Seconds, the Shop Pays R5.29, live Mon 4 Jan 2027 16:00), the backlog's first main26 Short ("R200 tap: R194.71 for the shop"), written as a same-money Short (R200 tapped, R194.71 arrives). Goes out Mon 4 Jan 2027 18:00, two hours after main26, and points to it. Switches topic after the savings/inflation Short 060. Voice: Sizwe (qp5KnBkVXn1iOyKYgIDA, eleven_v4, one take, 694 credits, 56.4 s raw, no atempo). Word timings: the free alignment returned with the take.

## Figures
- **2.30%**: Yoco fees page (https://yoco.com/za/fees, read 2 Jan 2027 09:53 SAST): Core plan, "Transaction fee DEBIT CREDIT INTL. Up to R50k 2.30% 2.30% 3.20%"; calculator "Monthly sales R 20,000 Transaction fees % 2.3 excl. VAT On local debit card transactions You'll pay R 460.00 excl. VAT".
- **0.44%**: SARB "ATM and Card Interchange rates as at 05 February 2026" (resbank.co.za PDF): debit "Card-present purchase (issuer and acquirer EMV compliant) 0,44% 17 March 2015"; "Last updated: 5 February 2026". Direction acquirer to issuer (SARB position paper Dec 2022, 4.2.1). The SARB file for 31 July 2027 (marked confidential, no media release) also keeps debit at 0.44%.
- VAT 15%.
- calc.py: R200 x 2.30% = R4.60; x 1.15 = R5.29; R200 - R5.29 = R194.71; 0.44% x R200 = R0.88; R4.60 - R0.88 = R3.72; R20,000 x 2.30% = R460, R529 incl. VAT, R6,348 a year ("over R6,300").
- "The tap is free for you": Absa contactless page "You do not pay a fee when you swipe or tap your card for purchases" (main26 facts.md, read 31 Dec 2026).
- "The rest pays the card machine company and its partners, like Visa or Mastercard": main26 wording (the rest of the R4.60 pays the machine company and its partners, including the card network).
- Said in the voice: "Other machines and plans charge different rates."

## Logos (img/, gitignored)
- Yoco: yoco.com/za header SVG (aria-label "Yoco Logo"), white on Yoco's own blue tile rgb(0,169,224), on a white card at "Yoco's" (about 9.3-14.8 s).
- SARB: Rodney's Drive folder "Brand logos for thumbnails" (sarb_gold_on_white.png), trimmed of white margin, at "Reserve Bank" (about 24.8-29.3 s).
- Visa: visa.co.za page SVG (aria-label "Visa"), white on Visa blue #1434CB, at "Visa" (about 32.3-34 s).
- Mastercard: Wikimedia Commons File:Mastercard-logo.svg, trimmed, at "Mastercard" (about 32.9-34 s).
- All shown whole on clean white cards, only to identify the companies named. fluxr-posts was not attachable in this run (no add_repo tool in the session).

## Checks
- research: 2 Jan 2027 09:53 SAST (Yoco fees page and SARB table read with curl).
- final check: 2 Jan 2027 10:01 SAST, just before the 4K render: Yoco Core debit still 2.30% excl. VAT (R20,000 -> R460), SARB debit card-present still 0,44% ("Last updated: 5 February 2026"); a search hit "Reserve Bank slashes card fees" (TechCentral) is from 23 Mar 2015, not new. No changes; no re-voicing needed.
