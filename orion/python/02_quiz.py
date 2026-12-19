# Название: Математическая викторина
import random
import time

print("=== Викторина: 10 примеров ===")
score = 0
start = time.time()
for i in range(1, 11):
    a, b = random.randint(2, 12), random.randint(2, 12)
    op = random.choice(["+", "-", "*"])
    right = a + b if op == "+" else a - b if op == "-" else a * b
    ans = input("%d) %d %s %d = " % (i, a, op, b))
    try:
        ok = int(ans.strip()) == right
    except ValueError:
        ok = False
    if ok:
        score += 1
        print("  Верно!")
    else:
        print("  Неверно, правильно:", right)
print()
print("Итог: %d из 10 за %d секунд" % (score, time.time() - start))
if score == 10:
    print("Идеально! Ты гений математики!")
