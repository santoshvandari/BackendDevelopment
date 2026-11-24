// Utility Types: They are built-in generic types that transform existing types into new ones without duplicating code.

// User Interface
interface User {
  id: number;
  name: string;
  email?: string;
  passwordHash: string;
}

type Role = "admin" | "editor" | "guest" | null;

// Object property transformations
type PublicUser = Omit<User, "passwordHash">; // Removes passwordHash
type UserSummary = Pick<User, "id" | "name">; // Keeps only id & name
type UserUpdatePayload = Partial<PublicUser>; // All fields optional
type CompleteUser = Required<User>; // Makes email required
type FrozenUser = Readonly<User>; // Prevents reassignment

// Union filtering & Dictionary construction
type ActiveRole = NonNullable<Role>; // "admin" | "editor" | "guest"
type PrivilegedRole = Exclude<ActiveRole, "guest">; // "admin" | "editor"
type GuestOnly = Extract<ActiveRole, "guest" | "anonymous">; // "guest"
type RolePermissions = Record<PrivilegedRole, string[]>; // { admin: string[]; editor: string[] }

// String manipulation
type Action = "create" | "delete";
type EventHandlerName = `on${Capitalize<Action>}`; // "onCreate" | "onDelete"
type ShoutingAction = Uppercase<Action>; // "CREATE" | "DELETE"
type QuietAction = Lowercase<ShoutingAction>; // "create" | "delete"
type CamelEvent = Uncapitalize<EventHandlerName>; // "onCreate" | "onDelete"

// Function & Promise extraction
async function saveUser(
  user: CompleteUser,
  permissions: RolePermissions,
  event: EventHandlerName,
): Promise<{success: boolean; timestamp: number}> {
  return {success: true, timestamp: Date.now()};
}

type SaveUserParams = Parameters<typeof saveUser>; // [CompleteUser, RolePermissions, EventHandlerName]
type SaveUserPromise = ReturnType<typeof saveUser>; // Promise<{ success: boolean; timestamp: number }>
type SaveUserResult = Awaited<SaveUserPromise>; // { success: boolean; timestamp: number }

// Putting it into action
const permissions: RolePermissions = {
  admin: ["read", "write", "delete"],
  editor: ["read", "write"],
};

const newUser: CompleteUser = {
  id: 1,
  name: "Ada",
  email: "ada@example.com",
  passwordHash: "hashed_123",
};

const frozenUser: FrozenUser = newUser;
// frozenUser.name = "Grace"; // ❌ Error: Cannot assign to 'name' because it is a read-only property

const patch: UserUpdatePayload = {name: "Ada Lovelace"}; // Valid: all fields are optional

const args: SaveUserParams = [newUser, permissions, "onCreate"];
saveUser(...args).then((res: SaveUserResult) => {
  console.log(res.success, res.timestamp);
});
