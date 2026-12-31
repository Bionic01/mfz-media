# Short 059 arithmetic (SARS 2027 tax year tables)
def tax(ti):
    b=[(245100,0,.18),(383100,44118,.26),(530200,79998,.31),(695800,125599,.36),(887000,185215,.39),(1878600,259783,.41)]
    lo=0
    for hi,base,r in b:
        if ti<=hi: return base+r*(ti-lo)
        lo=hi
    return 666339+.45*(ti-1878600)
reb=17820
print("R300k:",tax(300000)-reb, " +R1000:",tax(301000)-tax(300000))
print("R5000/month x12 =",60000," extra tax:",tax(360000)-tax(300000)," per month:",(tax(360000)-tax(300000))/12)
print("26c x R1000 =",0.26*1000)
