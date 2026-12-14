"""Short 043 numbers (14 Dec 2026). Illustration: R8,000 saved and a R20,000 loan at the same bank when it fails.
2014 rule (SARB Governor, 10 Aug 2014): retail deposits moved to the good bank at full value; no payment holiday on loans.
Today: CODI covers up to R100,000 per depositor per bank."""
saved, loan, codi = 8_000, 20_000, 100_000
print(f"saved R{saved:,} -> kept R{saved:,} (100%); loan R{loan:,} -> still owed R{loan:,} + interest")
print(f"R{saved:,} is under the CODI limit of R{codi:,}: covered in full today too: {saved <= codi}")
