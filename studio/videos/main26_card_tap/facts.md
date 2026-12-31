# main26 facts: what happens when you tap your card (story)

All read on 31 Dec 2026 from the primary source unless stated. Nomsa and Sipho are illustrations, not real people. Arithmetic: calc.py.

## Benchmark notes (step 5)
No browser in this scheduled cloud run (no Chrome or built-in browser tools), so no YouTube storyboard frames or first-minute transcripts could be read; same as main14-main25. What we adopt from the benchmark channels' known techniques (from earlier runs' notes): Kurzgesagt's "freeze the moment and zoom inside it" (here: the tap frozen on a stopwatch, then a push-in into the chip), parallax layers with the camera drifting, quiet sound effects felt more than heard; Fireship-style fast labelled diagrams for the four-party chain (one label per stop, lit on its word); How Money Works / Economics Explained follow-the-money splits (the R4.60 fee split into coloured slices). Companies named get their real logo cards at the word. Nothing copied.

## The tap itself
- Visa SA, "Visa contactless" page (https://www.visa.co.za/pay-with-visa/featured-technologies/visa-contactless.html): "each transaction generates a transaction-specific, one-time code"; "Your card or device just needs to be within 2-5 centimeters of the Contactless Symbol"; "You can't pay accidentally"; "And you won't be billed twice, even if you accidentally tap twice"; "Your payment is securely processed in seconds."
- PIN over R500: Absa contactless page (https://www.absa.co.za/self-service/tools-to-do-your-banking/contactless-payments/): "For transactions over R500, or merchant-dependent limits, you will be asked to enter your PIN. However, you may not be asked to enter your PIN for all transactions above R500..." Standard Bank Tap to Pay page: "If the amount is over R 500, you'll need to enter your PIN". (Nedbank's older FAQ PDF still says R200; not used.) Script says "South African banks ask for your PIN on taps over R500. Under that, a tap usually goes straight through."
- Absa page: "You do not pay a fee when you swipe or tap your card for purchases."; "Set your point-of-sale limits using our Banking App." (card limits habit)

## The chain (four-party scheme)
- SARB, Position paper on interchange in South Africa, December 2022 (resbank.co.za PDF), 1.15: "Four-party card scheme: An open card scheme that enables multiple issuing and acquiring participants to connect to the same card network... The issuing participant has a contractual relationship with the cardholder while the acquiring participant contracts with the merchant. Examples include Mastercard and Visa." 1.20 Merchant service fee: "A fee that a merchant pays to the card-acquiring participant for providing and maintaining the infrastructure to process payment instructions." 1.9 Chargeback: "A transaction performed by an issuing participant to refund the cardholder in the event that a cardholder and merchant are unable to agree on a reversal or refund transaction." 4.2.1: interchange is paid "by the participant acquiring the transaction to the participant that issued the card each time a cardholder uses a card to make a purchase."
- Settlement timing: Stitch, "Understanding card payments in South Africa" (updated 27 Oct 2026): authorisation, then "clearing and settlement between banks"; settlement "typically occur[s] within one to three business days". Script: "Over the next day or so, the banks settle up."

## Fees
- Yoco fees page (https://yoco.com/za/fees, read 31 Dec 2026): Core plan, in-person local debit 2.30% up to R50k monthly card sales (1.35% R50k-R200k); local credit 2.30%; "Standard & weekly payouts: Within 1–2 business days, or once a week", free on Core; rates exclude VAT; calculator: R20,000 a month at 2.3% = "R 460.00 excl. VAT". Yoco card-machines pricing page: "Trusted by 250 000+ businesses".
- SARB "Implemented Interchange Rates" table, last updated 5 February 2026 (resbank.co.za PDF): debit card-present purchase (issuer and acquirer EMV compliant) 0,44% (17 March 2015); credit card-present 1,48%; rates exclude VAT. SARB NPS Regulatory and Oversight Report 2025/26: after the 2025 review "the existing interchange rates remain appropriate... no revisions were made... Stakeholders were formally notified of this outcome on 5 February 2026."
- (Not used: a SARB file "Interchange rates and direction of flow, effective 31 July 2027" (credit 1.00%) is on resbank.co.za but marked CONFIDENTIAL and has no media release; left out.)
- calc.py: R200 x 2.30% = R4.60; +15% VAT = R5.29; shop keeps R194.71; debit interchange 0.44% = R0.88; remainder R3.72; credit interchange 1.48% = R2.96; R20,000 x 2.30% = R460, R529 incl VAT, R6,348 a year; R100 -> R2.645 (about R2.65).

## Fraud
- SABRIC, "SABRIC release the 2025 Annual Banking Crime Statistics Report", 4 Aug 2026 (https://www.sabric.co.za/?p=4450): "Card Fraud losses increased by 18%, reaching R1.7 billion, with card-not-present fraud continuing to be one of the most significant fraud types affecting consumers." Digital banking crime R2.4 billion (not used).

## Names (checked 31 Dec 2026)
- Yoco (yoco.com/za, current), Visa, Mastercard, South African Reserve Bank, SABRIC (South African Banking Risk Information Centre). No renames found.

## Logos
Visa (visa.co.za header SVG, white on Visa blue), Mastercard (Wikimedia Commons Mastercard-logo.svg), Yoco (yoco.com header SVG, white on Yoco's own blue tile), SARB (Rodney's Drive sarb_gold_on_white.png), SABRIC (sabric.co.za header PNG, white on dark). All gitignored, logged in SOURCES.md.

## Final check (Rodney, 18 Nov rule)
final check: 31 Dec 2026, 21:35 SAST, all current. Re-read today: Yoco fees page ("Local debit 2.30%", payouts "Within 1–2 business days"), Yoco pricing page ("250 000+"), SARB interchange table (0,44% / 1,48%, "Last updated: 5 February 2026"), Visa contactless page ("one-time code", "2-5 centimeters", "you won’t be billed twice"), Absa contactless page ("For transactions over R500", "You do not pay a fee when you swipe or tap"), SABRIC 4 Aug 2026 release ("reaching R1.7 billion", card-not-present). No company renamed. calc.py re-run.
