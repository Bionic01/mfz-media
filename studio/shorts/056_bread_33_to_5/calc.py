# Short 056 arithmetic (re-run before render)
then, now, note = 2.95, 19.69, 100
print("2000 loaves", note/then, int(note//then))
print("2026 loaves", note/now, int(note//now))
print("lost", int(note//then) - int(note//now))
print("price multiple", now/then)
