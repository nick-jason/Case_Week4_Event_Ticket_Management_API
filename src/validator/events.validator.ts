import { z } from 'zod'

const categories = ["conference", "workshop", "seminar", "concert", "sport", "charity", "curtural"] as const

export const EventsValidateSchema = z.object({
    title: z.string()
        .trim()
        .min(5, "Title must be atleast 5 characters")
        .max(150, "Title must be below 150 characters"),

    description: z.string()
        .trim()
        .min(20, "Description must be atleast 20 characters"),
    
    location: z.string()
        .trim(),

    date: z.string()
        .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format')
        .refine((date) => {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            return new Date(date) >= today;
        }, 'Date cannot be in the past'),

    price: z.number()
        .min(0, "Price must not be negative number"),

    maxAttendees: z.number()
        .min(1, "Attendee must be atleast 1"),
    
    category: z.enum(categories),

    isPublished: z.boolean()
        .default(false),
})

export type User = z.infer<typeof EventsValidateSchema>