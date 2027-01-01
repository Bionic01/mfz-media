# Short 060 worked numbers (re-run 1 Jan 2027). Capitec rates effective 3 Jul 2026 (NACM), Stats SA CPI Nov 2026.
cpi = 0.054
for name, r in (("anytime 2.00%", 0.02), ("32-day notice 6.45%", 0.0645)):
    fv = 1000 * (1 + r / 12) ** 12
    print(f"{name}: R{fv:.2f} after 1 yr (eff {((1 + r / 12) ** 12 - 1) * 100:.2f}%), buys R{fv / (1 + cpi):.2f} of today's prices, real {(fv / (1 + cpi) / 1000 - 1) * 100:+.2f}%")
print("interest at 2%:", 1000 * ((1 + .02 / 12) ** 12 - 1))
