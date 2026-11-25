import {z} from "zod";

const RoleEnum = z.enum(["ADMIN", "USER", "MODERATOR"]);

const addressSchema = z.object({
  district: z.string().min(2, "District name is too short"),
  province: z.string().default("Koshi"),
  postalCode: z
    .string()
    .regex(/^\d{5}$/, "Postal code must be 5 digits")
    .optional(),
});

const accountDetailsSchema = z.discriminatedUnion("accountType", [
  z.object({
    accountType: z.literal("personal"),
    citizenshipNumber: z.string().min(5),
  }),
  z.object({
    accountType: z.literal("business"),
    panNumber: z.string().length(9, "PAN must be 9 characters"),
    companyName: z.string().min(2),
  }),
]);

export const userSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, "Name must be at least 3 characters")
      .max(50, "Name cannot exceed 50 characters"),

    email: z.string().email("Invalid email format").toLowerCase(),

    age: z.coerce
      .number("Age must be a number")
      .int("Age must be a whole number")
      .min(18, "Must be at least 18 years old")
      .max(120, "Invalid age"),

    address: addressSchema,

    skills: z
      .array(z.string().min(1))
      .min(1, "At least one skill is required")
      .refine((items) => new Set(items).size === items.length, {
        message: "Duplicate skills are not allowed",
      }),

    role: RoleEnum.default("USER"),
    account: accountDetailsSchema,
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),

    createdAt: z
      .date()
      .default(() => new Date())
      .transform((date) => date.toISOString()),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })
  .strict();

export type User = z.infer<typeof userSchema>;

const userData = {
  name: "  Santosh Bhandari Testing the Dev environment with the zod validation ",
  email: "SANTOSH@Example.COM",
  address: {
    district: "Jhapa",
    postalCode: "57200000",
  },
  age: "26",
  skills: ["TypeScript", "Node.js"],
  account: {
    accountType: "personal",
    citizenshipNumber: "04-01-75-12345",
  },
  password: "securePassword123",
  confirmPassword: "securePassword123xzfdsaf",
};

try {
  const validatedUser: User = userSchema.parse(userData);
  console.log(validatedUser);
} catch (e) {
  if (e instanceof z.ZodError) {
    console.error(z.flattenError(e).fieldErrors);
  } else {
    console.error(e);
  }
}
