# Название: Угадай число
import random

print("=== Угадай число ===")
print("Я загадал число от 1 до 100. Попробуй угадать!")
secret = random.randint(1, 100)
tries = 0
while True:
    s = input("Твоё число: ")
    if not s.strip().isdigit():
        print("Нужно ввести число.")
        continue
    n = int(s)
    tries += 1
    if n < secret:
        print("Больше!")
    elif n > secret:
        print("Меньше!")
    else:
        print("Угадал за", tries, "попыток! Молодец!")
        break
