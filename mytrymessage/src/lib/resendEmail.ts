//FOR using resend email install  package:: npm install resend
// Website Free email API for developers :: https://resend.com/api-keys
// name: nextemail
// View API Key: re_Vt4h8NoY_HJ2egGGHFrfcZ2VYpmZcsENX

import { Resend } from "resend";

export const resend = new Resend(process.env.RESEND_API_KEY);


//code should effectively handles both scenarios of registering a new user and updating an existing but unverified user account with a new pwd and verification code.


//IF existingUserByEmail EXISTS THEN 
    //IF existingUserByEmail.isVerified THEN
        // SUCCESS: FALSE
    //ELSE 
        //Save the Updated User
    //END IF
        
//ELSE 
    //CREATE a new User with Provided Email
    //Save the new User
//END IF

