"""Short 047 arithmetic. Fees: BusinessTech 5 Aug 2026 (FNB Gold Aspire as listed), R500 withdrawal."""
other_atm = 12.00 + 2.80 * 500 / 100   # R12.00 + R2.80 per R100
till = 3.00
per_year = lambda fee: fee * 4 * 12
print("other ATM, one R500:", other_atm)                       # 26.0
print("a year, ATM:", per_year(other_atm), "till:", per_year(till), "gap:", per_year(other_atm) - per_year(till))
print("one R2,000 at other ATM:", 12.00 + 2.80 * 2000 / 100, "vs 4 x R500:", 4 * other_atm)  # 68 vs 104
