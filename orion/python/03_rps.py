# Название: Камень, ножницы, бумага
import random

names = {"1": "камень", "2": "ножницы", "3": "бумага"}
beats = {"камень": "ножницы", "ножницы": "бумага", "бумага": "камень"}
me = pc = 0
print("=== Камень, ножницы, бумага ===")
print("1 — камень, 2 — ножницы, 3 — бумага, 0 — выход")
while True:
    c = input("Твой ход: ").strip()
    if c == "0":
        break
    if c not in names:
        print("Введи 1, 2 или 3")
        continue
    you = names[c]
    comp = random.choice(list(beats))
    print("Ты:", you, "| Компьютер:", comp)
    if you == comp:
        print("Ничья!")
    elif beats[you] == comp:
        me += 1
        print("Ты выиграл раунд!")
    else:
        pc += 1
        print("Компьютер выиграл раунд!")
    print("Счёт %d : %d" % (me, pc))
print("Пока! Итоговый счёт %d : %d" % (me, pc))
