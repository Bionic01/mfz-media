"""Short 040 arithmetic (11 Dec 2026): R10,000 for 12 months, from main17 calc.py."""
P = 10_000
sav_nom = 0.02          # Capitec access-anytime savings, R0-R24,999, NACM (eff. 3 Jul 2026)
sav = P * ((1 + sav_nom / 12) ** 12 - 1)
fd_eff = 0.08           # example 12-month fixed deposit, 8.00% effective (Investec special, 10 Dec 2026)
fd = P * fd_eff
print(f"savings 2.00% NACM -> eff {((1+sav_nom/12)**12-1)*100:.2f}%: R{sav:.2f}")
print(f"fixed deposit 8.00% eff: R{fd:.2f}")
print(f"ratio {fd/sav:.2f}x, difference R{fd-sav:.2f}")
