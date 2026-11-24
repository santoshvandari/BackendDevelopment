// Mapped Types: It will let you create new object types by iterating over the keys of an existing type or union and transforming their properties

// RawConfing Interface
interface RawConfig {
  readonly apiUrl?: string;
  readonly timeout?: number;
  readonly debugMode?: boolean;
  readonly internalSecret?: symbol; // We'll filter this out
}

// All-in-One Mapped Type
type ConfigController<T> = {
  // -readonly : makes properties mutable
  // -?        : makes optional properties required
  // as ...    : remaps keys; filters out 'symbol' properties via 'never'
  -readonly [K in keyof T as T[K] extends symbol | undefined
    ? never
    : `update${Capitalize<string & K>}`]-?: (
    newValue: NonNullable<T[K]>,
  ) => void;
};

// Resulting Type (inferred by TypeScript):
// {
//   updateApiUrl: (newValue: string) => void;
//   updateTimeout: (newValue: number) => void;
//   updateDebugMode: (newValue: boolean) => void;
// }

// 4. Usage
const controller: ConfigController<RawConfig> = {
  updateApiUrl: (url) => console.log("URL set to:", url),
  updateTimeout: (ms) => console.log("Timeout set to:", ms),
  updateDebugMode: (flag) => console.log("Debug:", flag),
  // 'updateInternalSecret' is omitted automatically
};
