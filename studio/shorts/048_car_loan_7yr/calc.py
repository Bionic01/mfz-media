"""Short 048 numbers (19 Dec 2026), interest only (no deposit, fees, credit life or balloon).
R300,000 car (main19's example car), prime 10.75% (SAnews 19 Nov 2026), 5 vs 6 vs 7 years."""
def pmt(P, r_annual, n):
    r = r_annual / 12
    return P * r / (1 - (1 + r) ** -n)
P, R = 300_000, 0.1075
for y in (5, 6, 7):
    m = pmt(P, R, 12 * y)
    print(f"{y} years: R{m:,.2f}/m, total R{m*12*y:,.2f}, interest R{m*12*y-P:,.2f}")
a, c = pmt(P, R, 60), pmt(P, R, 84)
print(f"7 vs 5: R{a-c:,.2f} less a month; R{c*84-a*60:,.2f} more interest; 24 extra months")
