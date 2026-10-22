# Context Manager: It is a objects that manage the setup and teardown of resources like files, network connections, or database connections. They ensure that resources are properly acquired and released, even if an error occurs.

# class FileManager:
#     def __init__(self,filename:str,mode:str):
#         self._filename=filename
#         self._mode=mode

#     def __enter__(self):
#         print(f"Opening the file {self._filename} in {self._mode} mode.")
#         self._file = open(file=self._filename,mode=self._mode)
#         return self._file

#     def __exit__(self, exception_type, exception_value, traceback):
#         if exception_value:
#             raise Exception(exception_type,exception_value,traceback)
#         print(f"File Operation Completed. Closing {self._filename}.")
#         self._file.close()


# def main():
#     with FileManager("Python/Python Internals/advanced_typing.py","r") as file:
#         data = file.read()
#         print(data)

# if __name__ == "__main__":
#     main()


class Greet:
    def __init__(self,name):
        self._name=name

    def __enter__(self):
        print(f"Hello {self._name}")
        return self
    def __exit__(self, exc_type, exc, tb):
        print(f"Bye, {self._name}")

def main():
    with Greet("Santosh") as gt:
        print(gt)

if __name__=="__main__":
    main()