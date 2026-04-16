
import {z} from "zod";

//username check through zod
export const usernameValidation = z
    .string()
   
//password check through zod
export const passwordValidation = z
    .string()
   


////////FOR Sign IN :: multiple checking ///////////
export const signInSchema = z.object({
    username: usernameValidation,
     
    password: passwordValidation
})