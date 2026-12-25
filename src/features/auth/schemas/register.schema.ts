import * as z from "zod";

const getMaxDateOfBirth = () => {
  const d = new Date();
  d.setFullYear(d.getFullYear() - 16);
  return d;
};

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Name must be at least 2 characters"),
    email: z.email("Invalid email address"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain an uppercase letter")
      .regex(/[a-z]/, "Password must contain a lowercase letter")
      .regex(/[0-9]/, "Password must contain a number")
      .regex(/[#?!@$%^&*-]/, "Password must contain a special character"),
    rePassword: z.string().min(1, "Confirm your password"),
    username: z
      .string()
      .trim()
      .min(3, "Username must be at least 3 characters")
      .max(30, "Username must not exceed 30 characters")
      .regex(/^[a-z0-9_]{3,30}$/, "Invalid username")
      .optional()
      .or(z.literal("")),
    gender: z.enum(["male", "female"]),
    dateOfBirth: z
      .date({ error: "Date of birth is required" })
      .refine((date) => date <= getMaxDateOfBirth(), {
        message: "You must be at least 16 years old",
      })
      .transform((date) => date.toISOString().slice(0, 10)),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });

export type RegisterFormInput = z.input<typeof registerSchema>;
export type RegisterFormOutput = z.output<typeof registerSchema>;
