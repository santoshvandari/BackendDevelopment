#  Parallelism: It is the process of running multiple computations at the exact same time using multiple CPU cores, GPU cores, or other hardware execution units. It differs from concurrency because parallelism requires actual simultaneous execution, not just overlapping tasks. Modern systems with many cores (e.g., 8–24 on consumer CPUs) enable programs to split work so different parts run at once.

from multiprocessing import Process


def process_task(process_number):
    print(f"Starting Process {process_number}.........")
    for i in range(0, 10_000):
        print(f"Process {process_number} : {i}")
    print(f"End of Process {process_number}")


def main():
    processes = []
    for i in range(0, 5):
        print(f"Creating and starting Process {i}")
        process = Process(target=process_task, args=(i,))
        processes.append(process)
        process.start()

    for process in processes:
        process.join()

    print("All processes have completed.")


if __name__ == "__main__":
    main()
