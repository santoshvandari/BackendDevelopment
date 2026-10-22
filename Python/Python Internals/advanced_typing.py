from typing import TypedDict, List, Optional


class UserData(TypedDict):
    name: str
    age: int
    address: str


def PrintUserData(datas: Optional[List[UserData]]) -> None:
    for data in datas:
        print(data)


def main():
    datas: List[UserData] = [
        {"name": "Santosh Bhandari", "address": "Nepal", "age": 25},
        {"name": "Adi", "address": "Kathmandu", "age": 27},
    ]
    PrintUserData(datas)


if __name__ == "__main__":
    main()
