"""main25 worked example: Kagiso (illustration). 2027 tax year (1 Mar 2026 - 28 Feb 2027), SARS tables."""
import datetime as dt
BR = [(245100, 0, .18, 0), (383100, 44118, .26, 245100), (530200, 79998, .31, 383100),
      (695800, 125599, .36, 530200), (887000, 185215, .39, 695800), (1878600, 259783, .41, 887000),
      (10**12, 666339, .45, 1878600)]
REBATE = 17820
def tax(ti):
    for top, base, r, lo in BR:
        if ti <= top:
            return max(0, base + r * (ti - lo) - REBATE)
salary = 300000            # R25,000 a month
takings, costs = 80000, 20000
profit = takings - costs   # R60,000
t_sal, t_all = tax(salary), tax(salary + profit)
extra = t_all - t_sal
print("monthly salary", salary / 12)
print("tax on salary only", t_sal, "per month", round(t_sal / 12, 2))
print("tax on salary + side", t_all)
print("extra tax from the side hustle", extra, "=", extra / profit * 100, "% of profit")
print("per R1,000 of profit", extra / profit * 1000, "; profit per month", profit / 12, "tax per month", extra / 12)
print("1st payment (half)", extra / 2, "2nd payment", extra - extra / 2)
print("10% late penalty on a missed 1st payment", 0.10 * extra / 2)
print("check: 90% of actual taxable income", 0.9 * (salary + profit))
print("tax threshold check R99,000:", round(99000 * .18), "= rebate", REBATE)
# dates
for d in [dt.date(2026, 8, 31), dt.date(2027, 1, 22), dt.date(2027, 2, 28), dt.date(2027, 2, 26), dt.date(2027, 9, 30), dt.date(2027,1,1)]:
    print(d, d.strftime("%A"))
print("days from Fri 1 Jan 2027 to 22 Jan:", (dt.date(2027,1,22)-dt.date(2027,1,1)).days, "to 26 Feb:", (dt.date(2027,2,26)-dt.date(2027,1,1)).days)
