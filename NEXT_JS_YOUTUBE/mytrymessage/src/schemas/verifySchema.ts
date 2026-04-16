import {z} from "zod";

//verification code check through zod
export const verifySchemaValidation = z
    .string()
    .length(6, {message: "Verification code must be 6 digits"})


////////FOR verifySchema:: multiple checking ///////////
export const verifySchema = z.object({
    verifyCode: verifySchemaValidation
})