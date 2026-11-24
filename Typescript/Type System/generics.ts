// GENERICS: It introduces type variables—placeholders for actual types—so functions and classes can operate on different data types without rewriting code. This preserves type information and prevents type errors.

function convertToArray<T>(data: T): T[] {
  //   Entire Logics Goes here
  return [data];
}

// Arrow Function
// const convertToArrayTest = <T>(data:T):T[] => {
//     return [data]
// };

const stringToArray = convertToArray("Santosh");
console.log("String To Array: ", stringToArray);
const numberToArray = convertToArray(56);
console.log("Number To Array: ", numberToArray);
const booleanToArray = convertToArray(true);
console.log("Boolean To Array: ", booleanToArray);
const objectToArray = convertToArray({
  name: "Satosh Bhandari",
  address: "Jhapa",
  note: "Learning Generics in TypeScript",
});
console.log("Object to Array : ", objectToArray);

// Interface Generics
interface Measure<T> {
  height: T;
  breadth: T;
  length: T;
}

const squareMeasure: Measure<number> = {
  height: 2,
  breadth: 15,
  length: 15,
};

const rectangleMeasure: Measure<string> = {
  length: "20",
  breadth: "15",
  height: "0.5",
};
