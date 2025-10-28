import {z} from "zod";
import { emailSchema, passwordSchema } from "~/schemas/auth";

const registerFormSchema = z.object({
    email: emailSchema,
    password: passwordSchema,
})

export type RegisterFormSchema = z.infer<typeof registerFormSchema>;