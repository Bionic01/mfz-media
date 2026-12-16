"""Short 045 numbers (16 Dec 2026). TFSA illustration (main01's model): R46,000 a year (R3,833.33 a month) until the
R500,000 lifetime limit, then nothing more paid in; growth 5% a year above inflation after fees (today's money), monthly."""
def run(start, real=0.05, end=65):
    r = (1 + real) ** (1 / 12) - 1
    bal = contrib = 0.0; age = start; full_age = None
    while age < end:
        for m in range(12):
            c = min(46000 / 12, 500000 - contrib) if contrib < 500000 - 1e-6 else 0.0
            bal = bal * (1 + r) + c; contrib += c
            if full_age is None and contrib >= 500000 - 1e-6: full_age = age + (m + 1) / 12
        age += 1
    return bal, contrib, full_age
a, b = run(25), run(35)
for s, (bal, c, f) in ((25, a), (35, b)):
    print(f"start {s}: paid in R{c:,.0f}, limit reached at age {f:.1f}, at 65 R{bal:,.0f} (growth {1-c/bal:.0%})")
print(f"difference R{a[0]-b[0]:,.0f}")
print(f"R46,000/12 = R{46000/12:,.2f}; years to R500,000 = {500000/46000:.2f}")
