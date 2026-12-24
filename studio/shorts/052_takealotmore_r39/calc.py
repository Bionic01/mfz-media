"""Short 052 arithmetic: TakealotMORE Standard R39/month vs the R75 fee on orders under R750."""
plan_m, fee, line = 39, 75, 750
year = plan_m * 12
print("plan a year:", year)                     # 468
print("orders to cover it:", year / fee)        # 6.24 -> 7
for n in (6, 7, 8):
    print(n, "small orders: fees avoided", n * fee, "vs plan", year, "->", n * fee - year)
# 6 -> R450 (R18 less than the plan); 7 -> R525 (R57 more than the plan)
