"""Short 058 arithmetic (SARS 2027 tax year tables, under 65)."""
import datetime as d
def tax(x):  # 2027 brackets up to R383,100, primary rebate R17,820
    assert x <= 383100
    return (0.18 * x if x <= 245100 else 44118 + 0.26 * (x - 245100)) - 17820
a, b = tax(300000), tax(360000)
print("tax on R300,000:", round(a), "on R360,000:", round(b), "extra:", round(b - a))   # 40572, 56172, 15600
print("halves:", (b - a) / 2, "10% penalty on a late half:", 0.10 * (b - a) / 2)         # 7800, 780
print("late total before interest:", (b - a) / 2 * 1.1)                                 # 8580
for x in (d.date(2026, 8, 31), d.date(2027, 2, 26), d.date(2027, 2, 28), d.date(2027, 2, 1)):
    print(x, x.strftime("%A"))
