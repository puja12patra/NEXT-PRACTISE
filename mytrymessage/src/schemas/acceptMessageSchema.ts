
import {z} from "zod";




////////FOR AcceptMsg :: multiple checking ///////////
export const acceptMessageSchema = z.object({
   acceptMessages: z.boolean(),
})