from typing import Callable
from functools import wraps

def logger(func: Callable):
    @wraps(func) # Helps to Preserve the metadata of the functions.
    def wrapper(*args, **kwargs):
        print(f"Function : {func.__name__}")
        func(*args, **kwargs)
        print(f"Function Executing")

    return wrapper


@logger
def greet(name: str):
    print(f"Hello {name}")


def main():
    greet(name="Santosh Bhandari")


if __name__ == "__main__":
    main()
