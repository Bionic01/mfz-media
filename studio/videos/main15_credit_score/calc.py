"""main15 worked example (Kabelo is an illustration): R50,000 personal loan over 60 months, interest only (no fees, no credit life)."""
def pmt(P, r, n):
    i = r / 12
    return P * i / (1 - (1 + i) ** -n)

P, n = 50000, 60
repo = 0.0725
cap = repo + 0.21  # NCA reg 42 Table A: unsecured credit RR + 21%
hi, lo = pmt(P, cap, n), pmt(P, 0.15, n)
print(f"cap {cap:.4%}")
print(f"28.25%: R{hi:,.2f} a month, R{hi * n:,.2f} total")
print(f"15%:    R{lo:,.2f} a month, R{lo * n:,.2f} total")
print(f"difference R{hi - lo:,.2f} a month, R{(hi - lo) * n:,.2f} over 5 years")
print(f"NCR June 2025: impaired 10.54/29.24 = {10.54 / 29.24:.2%}; 3+ months share of impaired 22.46/36.05 = {22.46 / 36.05:.1%}")
print(f"30% of R10,000 = R{0.3 * 10000:,.0f}")
