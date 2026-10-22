from typing import Protocol


class Payment(Protocol):
    def pay(self, amount: int): ...  # pass


class Khalti:
    def pay(self, amount: int):
        return f"Payment done by Khalti. Amount : {amount}"


class CreditCard:
    def pay(self, amount: int):
        return f"Payment done by CreditCard. Amount : {amount}"


def process_payment(method: Payment, amount: int):
    return method.pay(amount)


def main():
    amount: int = 1000
    print("Processing Payment")
    khalti = Khalti()
    print(process_payment(method=khalti, amount=amount))
    credit_card = CreditCard()
    print(process_payment(method=credit_card, amount=amount))
    print("Payment Done")


if __name__ == "__main__":
    main()
