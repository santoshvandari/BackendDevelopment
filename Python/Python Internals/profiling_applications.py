# python -m cProfile garbage_collection.py  -> Used to get the profile of the code execution.

import cProfile
import pstats


def add(x, y):
    return x + y


def fact(n):
    res = 1
    for i in range(1, n + 1):
        res *= i
    return res


def looping():
    result = []
    for i in range(10000):
        result.append(i)
    return result


def main():
    with cProfile.Profile() as profile:
        print(add(1000, 25000))
        print(fact(100))
        print(looping())

    results = pstats.Stats(profile)
    results = results.sort_stats(pstats.SortKey.TIME)
    results.print_stats()


if __name__ == "__main__":
    main()
