import z from "zod";

export const loginSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, "Username must be at least 3 characters")
    .max(30, "Username must be at most 30 characters")
    .regex(/^[a-zA-Z0-9_]+$/, "Only letters, numbers, and underscores allowed"),
  password: z
    .string()
    .min(7, "Password must be at least 8 characters")
    .max(128, "Password is too long (max 128)")
    .regex(/^(?=.*[A-Za-z])(?=.*\d).+$/, "Must include a letter and a number"),
});

export type LoginSchemaType = z.infer<typeof loginSchema>;
