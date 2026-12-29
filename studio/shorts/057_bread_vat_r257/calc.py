# Short 057 arithmetic (re-run before render)
white, brown, vat = 19.69, 17.56, 0.15
print("VAT inside white loaf", white * 15 / 115)          # 2.568 -> R2.57
print("ex-VAT price", white / 1.15)                        # 17.12
print("brown cheaper by", white - brown)                   # 2.13
print("52 loaves a year difference", 52 * (white - brown)) # 110.76 -> over R110
print("VAT on 52 white loaves", 52 * white * 15 / 115)     # 133.5
