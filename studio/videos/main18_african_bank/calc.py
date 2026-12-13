"""main18 worked example: R20,000 unsecured loan at the NCA reg 42 cap (repo 7.25% + 21% = 28.25%), interest only, no fees (facts.md)."""
r = (7.25 + 21) / 100 / 12
for n in (36, 60):
    m = 20_000 * r / (1 - (1 + r) ** -n)
    print(f"{n} months: R{m:,.2f} a month, R{m*n:,.2f} total, R{m*n-20_000:,.2f} interest")
