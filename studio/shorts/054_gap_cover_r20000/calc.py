"""Short 054 arithmetic (main23's illustration): scheme rate R10,000, doctors charge 3x."""
rate = 10_000
charge = 3 * rate
assert charge == 30_000
hospital_plan_pays = 1.00 * rate        # 100% of the scheme rate
owe = charge - hospital_plan_pays
assert owe == 20_000
with_gap_cover = owe - min(owe, 226_881)  # gap cover pays the shortfall up to its limits (legal annual cap R226,881 per person)
assert with_gap_cover == 0
print("bill", charge, "plan pays", hospital_plan_pays, "you owe", owe, "with gap cover", with_gap_cover)
