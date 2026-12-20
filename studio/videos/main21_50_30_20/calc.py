"""main21 worked example: Palesa (an illustration). Re-run: python3 calc.py"""
from datetime import date
# SARS 2027 tax year (1 Mar 2026 - 28 Feb 2027): 18% up to R245,100; primary rebate R17,820
def paye_month(gross):
    annual = gross * 12
    assert annual <= 245100
    return max(0, annual * 0.18 - 17820) / 12
def uif(gross):  # 1% employee, ceiling R17,712 a month
    return 0.01 * min(gross, 17712)
gross = 16685
tax, u = paye_month(gross), uif(gross)
take = gross - tax - u
print(f"gross R{gross:,}  PAYE R{tax:,.2f}  UIF R{u:,.2f}  take-home R{take:,.2f}")
T = 15000
print("50/30/20 of R15,000:", T*.5, T*.3, T*.2)
needs = {"rent": 4000, "taxis (R96 x 20 days, PMBEJD)": 96*20, "electricity 350 kWh (PMBEJD)": 1263.45, "groceries": 2600}
N = sum(needs.values())
print("needs", needs, f"total R{N:,.2f} = {N/T:.1%}; over 50% by R{N-T*.5:,.2f}")
wants = T - N - 3000
print(f"wants left if 20% kept: R{wants:,.2f} = {wants/T:.1%}; per day in Jan R{wants/31:,.2f}")
print("emergency fund R1,500 x 12 =", 1500*12)
print("pay gap 13 Dec 2026 -> 31 Jan 2027:", (date(2027,1,31)-date(2026,12,13)).days, "days")
print("R15,000 over 49 days = R%.2f a day; over 31 days = R%.2f" % (T/49, T/31))
