"""Short 044 numbers (15 Dec 2026). Same R20,000 unsecured loan at the NCA reg 42 cap (repo 7.25% + 21% = 28.25% a year,
nominal, monthly instalments), interest only, no initiation fee, service fee or credit life. Illustration (main18's numbers)."""
P, rate = 20_000, (7.25 + 21) / 100
r = rate / 12
res = {}
for n in (36, 60):
    m = P * r / (1 - (1 + r) ** -n)
    res[n] = (m, m * n)
    print(f"{n} months: R{m:,.2f} a month, R{m*n:,.2f} in total, R{m*n-P:,.2f} interest")
print(f"instalment drops by R{res[36][0]-res[60][0]:,.2f} a month; total rises by R{res[60][1]-res[36][1]:,.2f}; 24 more payments")
