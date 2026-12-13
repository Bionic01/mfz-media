"""Short 042 arithmetic (13 Dec 2026): R50,000 personal loan over 60 months, interest only (no fees, no credit life).
15% = example rate for a clean record (illustration); 28.25% = NCA reg 42 cap for unsecured credit, repo 7.25% + 21%."""
def pmt(P, r, n):
    i = r / 12
    return P * i / (1 - (1 + i) ** -n)
P, n, repo = 50_000, 60, 0.0725
cap = repo + 0.21
lo, hi = pmt(P, 0.15, n), pmt(P, cap, n)
print(f"cap {cap:.2%}; 15%: R{lo:,.2f}/m (R{lo*n:,.2f}); cap: R{hi:,.2f}/m (R{hi*n:,.2f})")
print(f"diff R{hi-lo:,.2f}/m, R{(hi-lo)*n:,.2f} over 5 years")
