# Название: Простые числа
limit = input("До какого числа искать простые? ")
try:
    limit = max(2, min(100000, int(limit)))
except ValueError:
    limit = 100
sieve = [True] * (limit + 1)
sieve[0] = sieve[1] = False
for i in range(2, int(limit ** 0.5) + 1):
    if sieve[i]:
        for j in range(i * i, limit + 1, i):
            sieve[j] = False
primes = [i for i in range(limit + 1) if sieve[i]]
print("Найдено простых чисел:", len(primes))
print(", ".join(str(p) for p in primes[:200]))
if len(primes) > 200:
    print("... и ещё", len(primes) - 200)
