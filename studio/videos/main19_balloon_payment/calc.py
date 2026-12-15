# main19 balloon payment: worked example (illustration). Interest only: no deposit, no initiation/service fees, no credit life.
def pmt(P, r_annual, n, fv=0.0):
    r = r_annual / 12
    return (P - fv / (1 + r) ** n) * r / (1 - (1 + r) ** -n)
P, R, N = 300_000, 0.1075, 60   # car price, prime 10.75% (SAnews 19 Nov 2026), 5 years
B = 0.37 * P                    # WesBank average balloon 37% (TopAuto 7 Nov 2026)
a = pmt(P, R, N); b = pmt(P, R, N, B)
print(f"no balloon: R{a:,.2f}/m, paid R{a*N:,.2f}, interest R{a*N-P:,.2f}")
print(f"37% balloon: R{b:,.2f}/m + R{B:,.0f} at end, paid R{b*N+B:,.2f}, interest R{b*N+B-P:,.2f}")
print(f"instalment saving R{a-b:,.2f}/m; extra interest R{(b*N+B)-(a*N):,.2f}")
print(f"balloon/60 = R{B/60:,.2f}/m to save it up (no interest)")
print(f"saved difference x60 = R{(a-b)*60:,.2f}")
rf = pmt(B, R, 36); print(f"refinance R{B:,.0f} over 36m at 10.75%: R{rf:,.2f}/m, interest R{rf*36-B:,.2f}")
tot = b*N + rf*36; print(f"balloon + refinance total paid R{tot:,.2f}, interest R{tot-P:,.2f}, vs no balloon extra R{tot-a*N:,.2f}")
# balance owed over time with the balloon vs car value at 30-40% loss after 5 yrs (getWorth)
r = R/12
def bal(pay, k): return P*(1+r)**k - pay*((1+r)**k-1)/r
for k in (12,24,36,48,60): print(k, f"owe(no balloon) R{bal(a,k):,.0f}  owe(balloon) R{bal(b,k):,.0f}")
print("car worth after 5 yrs (30-40% loss):", P*0.6, P*0.7)
print("year 1 value 15-20% loss:", P*.8, P*.85)
# TopAuto 3 Jul 2026 example: R424,900, 10.5%, 60 vs 72 months
x, y = pmt(424_900, .105, 60), pmt(424_900, .105, 72)
print(f"TopAuto check: 60m R{x:,.2f}, 72m R{y:,.2f}, diff R{x-y:,.2f}, extra interest R{(y*72)-(x*60):,.2f}")
print("NCA cap other credit: repo 7.25 + 17 =", 7.25+17, "; prime =", 7.25+3.5)
