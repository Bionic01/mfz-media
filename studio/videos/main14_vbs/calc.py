import datetime as d
print('11 Mar 2018 weekday:', d.date(2018,3,11).strftime('%A'))
print('freeze to payout days:', (d.date(2018,7,13)-d.date(2018,3,11)).days)
share = 0.07 + 0.20*(1-0.07); print('dividend share', round(share,4))
above = 250000-100000; back_div = above*share
print('above', above, 'dividends', round(back_div), 'total back', 100000+round(back_div), 'missing', 250000-100000-round(back_div))
print('spread', [100000,100000,50000], sum([100000,100000,50000]), all(x<=100000 for x in [100000,100000,50000]))
print('stokvel 180000 covered', min(180000,100000), 'uncovered', 180000-100000)
print('years since freeze to Dec 2026', round((d.date(2026,12,7)-d.date(2018,3,11)).days/365.25,2))
