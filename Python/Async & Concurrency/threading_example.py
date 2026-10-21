#  Concurrency: It refers to the execution of many tasks in overlapping time periods, but not necessarily concurrently. It is appropriate for I/O-bound operations that frequently rely on external resources such as files or network data.
from threading import Thread
import time


def task1():
    for i in range(0, 10):
        print(f"{i} from Task 1")
        time.sleep(1)


def task():
    for i in range(0, 10):
        print(f"{i} from Task ")
        time.sleep(1)


def main():
    task1_thread = Thread(target=task1)
    task2_thread = Thread(target=task1)
    task1_thread.start()
    task2_thread.start()
    task1_thread.join()
    task2_thread.join()


if __name__ == "__main__":
    main()
