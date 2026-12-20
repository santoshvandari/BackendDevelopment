import * as z from "zod";
import { objectIdRegex } from "../constants/index.ts";

const taskValidator = z.object({
  title: z
    .string()
    .trim()
    .min(5, "Task title must be at least 5 characters long")
    .max(50, "Task title cannot exceed 50 characters"),
  description: z
    .string()
    .trim()
    .max(2000, "Description cannot exceed 2000 characters")
    .optional(),
  owner: z.string().trim().regex(objectIdRegex, "Invalid owner ID"),
  due_date: z.coerce.date().refine((date) => date > new Date(), {
    message: "Due date must be in the future",
  }),
  is_completed: z.boolean().default(false),
});

const taskUpdateValidator = taskValidator
  .omit({ owner: true })
  .extend({ is_completed: z.boolean().optional() })
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
  });

const taskStatusValidator = z.object({
  is_completed: z.boolean({
    error: "is_completed must be a boolean (true or false)",
  }),
});

export { taskValidator, taskUpdateValidator, taskStatusValidator };
