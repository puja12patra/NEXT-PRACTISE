import {z} from "zod";




////////FOR messageSchema :: multiple checking ///////////
export const messageSchema = z.object({
   content: z
   .string()
   .min(10, {message: "Content must be atleast 10 characters"})
   .max(300, {message: "Content must be not more than 300 characters"})
})