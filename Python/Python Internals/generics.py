from typing import TypeVar, List

T = TypeVar("T")


def get_first_data(items: List[T]) -> T:
    return items[0]


def main():
    name_data: List[T] = ["santosh", "Adi", "Anish", "Arun"]
    string_value = get_first_data(name_data)
    print(f"Name Data : {string_value}")

    age_data: List[T] = [10, 25, 26, 35, 57, 89, 55, 66]
    age_value = get_first_data(age_data)
    print(f"Age Data : {age_value}")


if __name__ == "__main__":
    main()
