def factorial_calculator(n: int) -> int | str:
    if n < 0:
        return "Invalid Input. Number must be 0 or Greater than 0."
    if n == 0:
        return 1
    return n * factorial_calculator(n - 1)


def main():
    try:
        print("=========================")
        num: int = int(input("Enter a Number for Factorial: "))
        factorial: int | str = factorial_calculator(num)
        if isinstance(factorial, str):
            print(factorial)
            return
        print(f"Factorial Value : {factorial}")
    except Exception as ex:
        print(ex)


if __name__ == "__main__":
    main()
