"""main26 worked example: Nomsa (illustration) taps R200 at Sipho's corner shop (illustration).
Sources: Yoco fees page (Core plan, local debit 2.30% excl. VAT up to R50k a month, local credit 2.30%; read 31 Dec 2026);
SARB 'Implemented interchange rates' (last updated 5 Feb 2026): card-present EMV debit 0.44%, credit 1.48% (excl. VAT)."""
amt = 200
msf = 0.023; vat = 0.15
fee = amt * msf; fee_vat = fee * (1 + vat)
ic_debit = amt * 0.0044; ic_credit = amt * 0.0148
print(f"MSF on R{amt}: R{fee:.2f} excl VAT, R{fee_vat:.2f} incl VAT; shop keeps R{amt - fee_vat:.2f}")
print(f"interchange debit 0.44%: R{ic_debit:.2f}; rest of the fee (excl VAT): R{fee - ic_debit:.2f}")
print(f"interchange credit 1.48%: R{ic_credit:.2f}; rest: R{fee - ic_credit:.2f}")
m = 20000
print(f"R{m} a month on cards: R{m*msf:.0f} excl VAT, R{m*msf*(1+vat):.0f} incl VAT; a year R{m*msf*(1+vat)*12:,.0f}")
print(f"per R100: R{100*msf*(1+vat):.2f}")
print(f"cents of R1: {msf*(1+vat)*100:.2f}c")
print(f"card fraud R1.7bn up 18% -> 2024 about R{1.7/1.18:.2f}bn")
