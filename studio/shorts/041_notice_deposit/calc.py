"""Short 041 arithmetic (12 Dec 2026): R10,000 for 12 months at Capitec R0-R24,999 rates (NACM, effective 3 Jul 2026)."""
P = 10_000
for name, nom in [("access anytime savings", 0.02), ("32-day notice", 0.0645)]:
    eff = (1 + nom / 12) ** 12 - 1
    print(f"{name}: {nom*100:.2f}% NACM = {eff*100:.2f}% effective -> R{P*eff:.2f}")
print(f"rate ratio {0.0645/0.02:.2f}x")
