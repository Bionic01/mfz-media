"""main23 worked example (Lindiwe is an illustration; amounts are illustrative except where sourced)."""
rate = 10_000            # scheme rate for surgeon + anaesthetist (illustration)
charge = 3 * rate        # they charge three times the rate
assert charge == 30_000
hosp_plan_pays = 1.00 * rate            # hospital plan pays 100% of the rate
assert charge - hosp_plan_pays == 20_000
fuller_pays = 2.00 * rate               # fuller medical aid pays specialists at 200%
assert fuller_pays == 20_000 and charge - fuller_pays == 10_000
gap_premium = 300                       # illustration, within the provider's 2027 range (from R58; fullest from R295)
assert 58 <= gap_premium and gap_premium >= 295
assert gap_premium * 12 == 3_600
months = 20_000 / 850                   # Kaelo: typical earner has about R850 a month left over
print(f"R20,000 / R850 = {months:.1f} months (almost two years)")
assert 23 < months < 24
cap = 226_881.03                        # Demarcation Regulations, Category 1 aggregate limit from 1 Apr 2026
assert round(219_845.96 * 1.032, 2) == cap   # 2025 limit escalated by 2025 CPI 3.2%
print("all checks pass")
