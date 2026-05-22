import { z } from "zod";

const roles = ["organizer","attendee","admin"] as const

export const UserValidateSchema = z.object({
    name: z.string()
        .trim()
        .min(3, "Name must be atleast 3 characters")
        .max(100, "Name must be below 100 characters"),
    
    email: z.string().email("Email must contains @"),

    password: z.string()
        .trim()
        .min(8, "Password must be atleast 8 characters")
        .regex(/[A-Z]/, "Password must contain at least 1 uppercase letter")
        .regex(/[0-9]/, "Password must contain at least 1 number"),
        
    role: z.enum(roles)
        .optional()
        .default('attendee')
})

export type User = z.infer<typeof UserValidateSchema>