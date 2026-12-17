"""main20 worked example (an illustration). Fees from BusinessTech, 5 Aug 2026 (R500 withdrawal)."""
W, N = 500, 4                     # R500 cash, four times a month = R2,000 a month
other_atm = 12.00 + 2.80 * W/100  # FNB Gold Aspire at another bank's ATM: R12 + R2.80 per R100 = R26
own_atm   = 2.80 * W/100          # same account, own ATM: R14
till      = 3.00                  # same account at a till point: R3
assert abs(other_atm-26)<1e-9 and abs(own_atm-14)<1e-9
m_other, m_till = other_atm*N, till*N
print("per R500: other ATM R%.2f, own ATM R%.2f, till R%.2f" % (other_atm, own_atm, till))
print("a month (4x): other ATM R%.2f, till R%.2f" % (m_other, m_till))
print("a year: other ATM R%.2f, till R%.2f, difference R%.2f" % (m_other*12, m_till*12, (m_other-m_till)*12))
# one withdrawal of R2,000 at another bank's ATM instead of four of R500
one = 12.00 + 2.80*2000/100
print("one R2,000 at other ATM: R%.2f a month, R%.2f a year" % (one, one*12))
# monthly fee: R7.50 (Hippo 2026, several pay-as-you-use accounts) vs R0
print("R7.50 monthly fee a year: R%.2f" % (7.5*12))
# GoTyme growth: 3m (Mar 2021) -> 13m (Oct 2026); 100-120k a month in 2021
print("2021 pace per day: %d-%d" % (100000/30, 120000/30))
print("active share: %.0f%%" % (8/13*100))
