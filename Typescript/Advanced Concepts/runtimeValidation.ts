interface User {
  id: number;
  email: string;
}

// Runtime type guard function
function isUser(data: unknown): data is User {
  return (
    typeof data === "object" &&
    data !== null &&
    "id" in data &&
    typeof data.id === "number" &&
    "email" in data &&
    typeof data.email === "string"
  );
}

// Validate at the network boundary
async function fetchUser(): Promise<User> {
  const res = await fetch("/api/user");
  const data: unknown = await res.json();

  if (!isUser(data)) {
    throw new Error("Invalid user payload received from API");
  }

  // TypeScript now safely narrows `data` to `User`
  return data;
}
