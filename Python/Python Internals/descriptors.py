# Descriptors:  It is an object that customizes how attributes are accessed, assigned, or deleted on another class.


class Desc:
    def __get__(self, instance, owner):
        print("__get__")
        return instance._name

    def __set__(self, instance, value):
        print("__set__")
        if not isinstance(value, str):
            raise ValueError("Name must be a string")  # validate type
        instance._name = value  # set name


class A:
    name = Desc()

    def __init__(self, name):
        self.name = name


a = A("Santosh Bhandari")
print(a.name)
