"""Short 049 arithmetic: the 49-day January."""
from datetime import date
gap = (date(2027, 1, 31) - date(2026, 12, 13)).days
print("13 Dec 2026 -> 31 Jan 2027:", gap, "days")
print("R15,000 / 31 =", round(15000 / 31, 2), "| / 49 =", round(15000 / gap, 2))
print("half gone in 6 days: R7,500 /", gap - 6, "=", round(7500 / (gap - 6), 2))
left = (date(2027, 1, 31) - date(2026, 12, 23)).days
print("23 Dec -> 31 Jan:", left, "days; (7,800 - 3,900) /", left, "=", (7800 - 3900) / left)
