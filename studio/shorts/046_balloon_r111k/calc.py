"""Short 046 numbers (17 Dec 2026), main19's worked example (interest only: no deposit, fees or credit life).
R300,000 car, 60 months, prime 10.75% (SAnews 19 Nov 2026), 37% balloon (WesBank average, TopAuto 7 Nov 2026)."""
def pmt(P, r_annual, n, fv=0.0):
    r = r_annual / 12
    return (P - fv / (1 + r) ** n) * r / (1 - (1 + r) ** -n)
P, R, N = 300_000, 0.1075, 60
B = 0.37 * P
a, b = pmt(P, R, N), pmt(P, R, N, B)
print(f"no balloon R{a:,.2f}/m; balloon R{b:,.2f}/m; difference R{a-b:,.2f}/m")
print(f"balloon R{B:,.0f}; to save it R{B/N:,.2f}/m; saved difference x60 R{(a-b)*N:,.2f}")
print(f"interest: no balloon R{a*N-P:,.2f}; balloon R{b*N+B-P:,.2f}; extra R{(b*N+B)-a*N:,.2f}")
print(f"R1,850 vs saving R{a-b:,.0f}: short by R{B/N-(a-b):,.2f}/m")
