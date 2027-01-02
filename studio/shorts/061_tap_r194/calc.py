# Short 061 worked numbers (2 Jan 2027). Yoco Core: 2.30% in-person local debit up to R50k/month, excl VAT. SARB debit card-present interchange 0.44%.
tap=200; fee=tap*0.023; vat=fee*1.15
print(f"fee R{fee:.2f}, incl VAT R{vat:.2f}, shop keeps R{tap-vat:.2f}")
ic=tap*0.0044; print(f"interchange to issuer R{ic:.2f}; rest of fee R{fee-ic:.2f}")
m=20000*0.023; print(f"R20,000/month: R{m:.2f} excl, R{m*1.15:.2f} incl VAT, R{m*1.15*12:.2f} a year")
