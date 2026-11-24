// Generics capture the exact types of the class instance (This), method parameters (Args), and return value (Return)
function myDecorator<This, Args extends any[], Return>(
  // The original method function being decorated (e.g., greet)
  originalMethod: (this: This, ...args: Args) => Return,
  // Metadata object automatically passed by TypeScript/JS (contains method name, kind, static/private flags)
  context: ClassMethodDecoratorContext,
) {
  // THE REPLACEMENT FUNCTION
  // This wrapper function replaces `originalMethod` on the class prototype
  return function (this: This, ...args: Args): Return {
    // Code that runs BEFORE the original method
    console.log(`Calling ${String(context.name)}`);

    // Execute the original method, preserving `this` (the class instance) and passing all arguments
    const result = originalMethod.apply(this, args);

    //  Code that runs AFTER the original method finishes
    console.log(`Finished ${String(context.name)}`);

    // Return the original method's output so the caller receives what they expect
    return result;
  };
}

// USAGE
class Example {
  // Attaches `myDecorator` to `greet` when the class is defined (not when `new Example()` is called)
  @myDecorator
  greet(name: string) {
    return `Hello, ${name}`;
  }
}

const ex = new Example();
// Calls the replacement function returned by `myDecorator`, NOT the raw `greet` directly
console.log(ex.greet("Alice"));

// Decorator with Parameters
function myDecoratorWithArgs(tag: string) {
  return function <This, Args extends any[], Return>(
    originalMethod: (this: This, ...args: Args) => Return,
    context: ClassMethodDecoratorContext,
  ) {
    return function (this: This, ...args: Args): Return {
      console.log(`[${tag}] ${String(context.name)}`);
      return originalMethod.apply(this, args);
    };
  };
}

// Usage
class ParamterExample {
  @myDecoratorWithArgs("INFO")
  greet(name: string) {
    return `Hello, ${name}`;
  }
}


// Non Prameterized Logger
// function logger<This, Args extends [number, any], Return>(
//   originalMethod: (this: This, ...args: Args) => Return,
//   context: ClassMethodDecoratorContext,
// ) {
//   return function (this: This, ...args: Args): Return {
//     console.log("Executing : ", String(context.name));
//     console.log("Parameters : ", args);
//     const modifiedArgs = [args[0] + 10, ...args.slice(1)] as Args;
//     const result = originalMethod.apply(this, modifiedArgs);
//     console.log("Executed Successfully");
//     return result;
//   };
// }

// Parameterized Logger
function logger(name?: string) {
  return function <This, Args extends [number, any], Return>(
    originalMethod: (this: This, ...args: Args) => Return,
    context: ClassMethodDecoratorContext,
  ) {
    return function (this: This, ...args: Args): Return {
      console.log("Name : ", name);
      console.log("Executing : ", String(context.name));
      console.log("Parameters : ", args);
      const modifiedArgs = [args[0] + 10, ...args.slice(1)] as Args;
      const result = originalMethod.apply(this, modifiedArgs);
      console.log("Executed Successfully");
      return result;
    };
  };
}

class Arthimetic {
  @logger("SUM")
  sum(a: number, b: number): number {
    return a + b;
  }
  @logger("DIFFERENCE")
  diff(a: number, b: number): number {
    return a - b;
  }
  @logger()
  mul(a: number, b: number): number {
    return a * b;
  }
  @logger()
  div(a: number, b: number): number {
    return a / b;
  }
}

const arthimetic = new Arthimetic();

console.log(arthimetic.sum(10, 20));
console.log(arthimetic.diff(30, 10));
console.log(arthimetic.mul(10, 20));
console.log(arthimetic.div(60, 20));
