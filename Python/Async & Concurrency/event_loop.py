# Event Loop : It is the core of every asyncio application. It runs in a loop, executing tasks, handling events, and managing asynchronous operations. The event loop is responsible for scheduling and running coroutines, handling I/O operations, and managing timers. It allows for concurrent execution of tasks without the need for multiple threads or processes, making it efficient for I/O-bound applications.


# Traditional Approach (<3.11)
# import asyncio


# async def task1():
#     print("Task1 executed.....")
#     await asyncio.sleep(1)
#     print("Task1 completed")


# async def task2():
#     print("Task2 executed.....")
#     await asyncio.sleep(1)
#     print("Task2 completed")


# loop = asyncio.new_event_loop()
# asyncio.set_event_loop(loop)
# loop.run_until_complete(asyncio.gather(task1(), task2()))
# loop.close()


# Modern Approach (>=3.11)
import asyncio


async def task1():
    print("Task1 executed.....")
    await asyncio.sleep(1)
    print("Task1 completed")


async def task2():
    print("Task2 executed.....")
    await asyncio.sleep(1)
    print("Task2 completed")


async def main():
    await asyncio.gather(task1(), task2())


asyncio.run(main())
