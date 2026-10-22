from typing import Protocol, TypeVar

T = TypeVar("T")


class Payment(Protocol[T]):
    def pay(self, amount: int) -> T: ...


class Khalti:
    def pay(self, amount: int) -> str:
        return f"Payment done by Khalti. Amount : {amount}"


class CreditCard:
    def pay(self, amount: int) -> str:
        return f"Payment done by CreditCard. Amount : {amount}"


def process_payment(method: Payment[T], amount: int) -> T:
    return method.pay(amount)


def main() -> None:
    amount: int = 1000
    print("Processing Payment")

    khalti = Khalti()
    print(process_payment(method=khalti, amount=amount))

    credit_card = CreditCard()
    print(process_payment(method=credit_card, amount=amount))

    print("Payment Done")


if __name__ == "__main__":
    main()
