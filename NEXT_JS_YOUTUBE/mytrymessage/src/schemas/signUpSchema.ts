
import {z} from "zod";

//username check through zod
export const usernameValidation = z
    .string()
    .min(2, "username must be atleast 2 character")
    .max(20, "username must be not more than 20 character")
    .regex( /^[a-zA-Z0-9_]+$/ , "Username must not contain special character")

//email check through zod
export const emailValidation = z
    .string()
    .email({message: "Invalid email!"})

//password check through zod
export const passwordValidation = z
    .string()
    .min(6, {message: "password must be atleast 6 characters"})


////////FOR SIGN UP:: multiple checking username, pwd///////////
export const signUpSchema = z.object({
    username: usernameValidation,

    // email: z.string().email({message: "Invalid email!"})
     email: emailValidation,
    
    password: passwordValidation
})