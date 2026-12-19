# Название: Подземелье (текстовая игра)
import random

hp, gold = 10, 0
print("=== Подземелье ===")
print("Ты спускаешься в тёмное подземелье. У тебя 10 жизней.")
for room in range(1, 8):
    print()
    print("Комната", room, "| жизни:", hp, "| золото:", gold)
    event = random.choice(["монстр", "сундук", "ловушка", "пусто", "монстр"])
    if event == "монстр":
        c = input("Монстр! 1 — драться, 2 — бежать: ").strip()
        if c == "1":
            if random.random() < 0.6:
                g = random.randint(3, 9)
                gold += g
                print("Победа! Ты нашёл", g, "золота.")
            else:
                hp -= 3
                print("Монстр ранил тебя! -3 жизни.")
        else:
            hp -= 1
            print("Убежал, но споткнулся. -1 жизнь.")
    elif event == "сундук":
        g = random.randint(5, 15)
        gold += g
        print("Сундук! +", g, "золота.")
    elif event == "ловушка":
        hp -= 2
        print("Ловушка! -2 жизни.")
    else:
        print("Тихо и пусто...")
    if hp <= 0:
        print("Ты погиб в подземелье. Золото:", gold)
        break
else:
    print()
    print("Ты выбрался! Жизни:", hp, "Золото:", gold)
