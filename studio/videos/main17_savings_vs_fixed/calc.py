"""main17 worked example: R10,000 for 12 months in each place (rates checked 10 Dec 2026, facts.md)."""
P = 10_000


def eff(nacm):
    """Nominal annual rate compounded monthly -> effective annual rate."""
    return (1 + nacm / 12) ** 12 - 1


rows = [
    ("Everyday savings (Capitec access anytime, R0-R24,999, 2.00% NACM)", eff(0.0200)),
    ("32-day notice (Capitec, R0-R24,999, 6.45% NACM)", eff(0.0645)),
    ("Money market fund (Satrix MMF yield 7.32% at 31 Oct 2026)", 0.0732),
    ("12-month fixed deposit (example 7.72% NACM = Investec special)", eff(0.0772)),
]
for name, r in rows:
    print(f"{name}: effective {r*100:.2f}%  interest R{P*r:,.2f}  end R{P*(1+r):,.2f}")

s, fd = P * eff(0.02), P * eff(0.0772)
print(f"FD vs savings: R{fd - s:,.2f} more, {fd / s:.2f}x")

# buying power after a year if prices rise 5.2% (Oct 2026 CPI)
end = P * (1 + eff(0.02))
print(f"Savings R{end:,.2f} in a year; in today's money at 5.2% inflation: R{end / 1.052:,.2f}")
print(f"FD R{P*(1+eff(0.0772)):,.2f}; in today's money: R{P*(1+eff(0.0772))/1.052:,.2f}")

# how much you need before interest passes the SARS exemption (under 65: R23,800; 65+: R34,500)
for ex in (23_800, 34_500):
    print(f"R{ex:,} exemption at 8%: R{ex/0.08:,.0f} invested")

# money market fund on R500 a month for 12 months at 7.32% (illustration)
bal = 0
for m in range(12):
    bal = (bal + 500) * (1 + 0.0732 / 12)
print(f"R500 a month for 12 months at 7.32%/12 a month: R{bal:,.2f} (R6,000 paid in, R{bal-6000:,.2f} interest)")
