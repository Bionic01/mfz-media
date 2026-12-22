# Worked example for main22 (Takealot story). Ayanda is an illustration.
fee, free_min = 75, 750          # Takealot standard delivery fee and free-delivery minimum (MyBroadband/IOL/Bandwidth Blog, 1-2 Sep 2026)
cart, addon = 620, 140
pay_fee = cart + fee
add_more = cart + addon
print("pay the fee:", pay_fee, "| add a R140 cover:", add_more, "| reaches minimum:", add_more >= free_min)
print("extra spent to 'save' R75:", add_more - pay_fee)
print("short of minimum:", free_min - cart)
std, prem = 39, 99               # TakealotMORE Standard / Premium per month (MyBroadband 1 Sep 2026)
print("Standard a year:", std*12, "Premium a year:", prem*12)
print("R75 fees to equal Standard:", std*12/fee, "-> orders needed:", -(-std*12//fee))
print("Amazon Prime monthly x12:", 59*12, "vs annual 399")
print("threshold 2011->2026:", 750/250)
print("H1 revenue US$571m at R16.5 / R17.5:", 571*16.5/1000, 571*17.5/1000, "bn")
