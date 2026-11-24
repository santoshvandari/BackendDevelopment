// Discriminated unions (also called tagged unions): It is a TypeScript pattern where multiple object types share a common literal property (the "discriminant" or "tag"). Checking that single property lets TypeScript automatically narrow down which exact object type you are working with.

// Each type has a unique literal value for `kind`
type Circle = {
  kind: "circle";
  radius: number;
};

type Square = {
  kind: "square";
  side: number;
};

// Combine them into a union
type Shape = Circle | Square;

//  Check `shape.kind` to narrow the type safely
function getArea(shape: Shape): number {
  if (shape.kind === "circle") {
    // TS knows `shape` is Circle, so `radius` exists
    return Math.PI * shape.radius ** 2;
  } else {
    // TS knows `shape` is Square, so `side` exists
    return shape.side ** 2;
  }
}


// // ❌ Bad: Allows invalid combinations like { status: "loading", data: "..." }
// interface BadState {
//   status: "loading" | "success" | "error";
//   data?: string;
//   error?: string;
// }

// // ✅ Good: Each state only holds the properties that belong to it
// type State =
//   | { status: "loading" }
//   | { status: "success"; data: string }
//   | { status: "error"; error: string };
