blender, fee, cover, line = 620, 75, 140, 750
a = blender + fee; b = blender + cover
print("pay fee:", a, " add cover:", b, " over line:", b >= line, " diff:", b - a)
assert (a, b, b - a) == (695, 760, 65) and blender < line
