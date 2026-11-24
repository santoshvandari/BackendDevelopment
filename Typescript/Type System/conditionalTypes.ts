// Conditional Types: It will let you select one of two types based on a condition, acting like a ternary operator (condition ? trueType : falseType) at the type level

// If T is a number, become "NumberType". Otherwise, become "OtherType".
type CheckNumber<T> = T extends number ? "NumberType" : "OtherType";

type A = CheckNumber<100>; // "NumberType"
type B = CheckNumber<"hello">; // "OtherType"


// "If T is an array of something (Item), give me Item. Otherwise, just give me T."
type SingleItem<T> = T extends (infer Item)[] ? Item : T;

type Test1 = SingleItem<string[]>; // string
type Test2 = SingleItem<number>;   // number

type UnwrapValidResponse<T> =
  T extends Promise<infer Inner>
    ? UnwrapValidResponse<Inner> // Recursive conditional type for nested Promises
    : T extends null | undefined
      ? never // Distributive filtering
      : T;

type ApiPayload = Promise<Promise<string | number | null | undefined>>;

type CleanData = UnwrapValidResponse<ApiPayload>;
// Result: string | number
