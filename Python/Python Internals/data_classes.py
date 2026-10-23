from dataclasses import dataclass


@dataclass
class Person:
    name: str
    address: str
    age: int


p1 = Person("Santosh Bhandari", "Jhapa", "25")
p2 = Person("Adi", "Kathmandu", 20)
print(p1, p2)
print(p1 == p2)
print(p1.__repr__)
