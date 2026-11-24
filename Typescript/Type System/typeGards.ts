// Type Guards: It is runtime checks (like if statements) that tell TypeScript the exact type of a variable inside a specific block of code. They let you safely work with union types (like string | number) without compiler errors.

function printName(name?: string | null) {
  if (!name) {
    return; // Exits if null, undefined, or ""
  }
  // TS knows `name` is strictly `string` here
  console.log(name.toUpperCase());
}

type Car = {drive: () => void};
type Boat = {sail: () => void};

function operate(vehicle: Car | Boat) {
  if ("drive" in vehicle) {
    vehicle.drive(); // TS knows it's a Car
  } else {
    vehicle.sail(); // TS knows it's a Boat
  }
}

class Dog {
  bark() {
    console.log("Woof!");
  }
}

class Cat {
  meow() {
    console.log("Meow!");
  }
}

function makeSound(pet: Dog | Cat) {
  if (pet instanceof Dog) {
    pet.bark(); // Safe: TS knows it's a Dog
  } else {
    pet.meow(); // Safe: TS knows it's a Cat
  }
}
