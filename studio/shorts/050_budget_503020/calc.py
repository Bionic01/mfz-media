"""Short 050 arithmetic: 50/30/20 on R15,000 (main21's worked example)."""
pay = 15000
print("50/30/20:", pay*.5, pay*.3, pay*.2)
needs = 4000 + 96*20 + 1263.45 + 2600   # rent (illus.), taxis PMBEJD, 350 kWh PMBEJD, food (illus.)
print("needs", needs, "share", round(needs/pay*100, 1), "%")
wants = pay - round(needs) - 3000
print("wants left", wants, "share", round(wants/pay*100, 1), "% ; per day over 31:", round(wants/31, 2))
