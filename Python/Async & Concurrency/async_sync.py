# Concurrency: It is the ability of a program to manage multiple tasks at the same time. It allows multiple tasks to make progress, even if they are not executing simultaneously. In Python, concurrency can be achieved using threads, processes, or asynchronous programming.

# Subroutine: It is a function that can be called from another function. It is defined using def syntax and executes sequentially, blocking the execution of other functions until it completes.

# Coroutine: It is a function that can pause its execution before reaching return, and it can indirectly pass control to another coroutine for some time. It is defined using async def syntax.


# Synchronous Code
# import time


# def coffee():
#     print("Starting Making Coffee")
#     time.sleep(3)
#     print("Finishing Making Coffee")


# def tea():
#     print("Starting Making Tea")
#     time.sleep(2)
#     print("Finishing Making Tea")


# def main():
#     start_time = time.time()
#     coffee()
#     tea()
#     end_time = time.time()
#     print(f"Time Taken to Complete Task : {end_time - start_time}")


# if __name__ == "__main__":
#     main()


# Asynchronous Code
import asyncio
import time


async def coffee():
    print("Starting Making Coffee")
    await asyncio.sleep(3)
    print("Finishing Making Coffee")


async def tea():
    print("Starting Making Tea")
    await asyncio.sleep(2)
    print("Finishing Making Tea")


async def main():
    start_time = time.time()
    await asyncio.gather(coffee(), tea())
    end_time = time.time()
    print(f"Time Taken to Complete Task : {(end_time - start_time):.2f}")


if __name__ == "__main__":
    asyncio.run(main(), debug=True)
