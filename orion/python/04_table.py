# Название: Таблица умножения
n = input("Какое число умножаем? (2-20): ")
try:
    n = int(n)
except ValueError:
    n = 7
for i in range(1, 11):
    print("%2d x %2d = %3d" % (n, i, n * i))
