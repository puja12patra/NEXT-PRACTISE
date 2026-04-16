import { resend } from "@/src/lib/resendEmail";
import VerificationEmail from "@/emails/VerificationEmail";

import { ApiResponse } from "../types/ApiResponse";

//Sending Verification Email
export async function sendVerificationEmail(email: string, username: string, verifyCode: string): Promise<ApiResponse>
{
    try {
        await resend.emails.send(
            {
                from: "onboarding@resend.dev",
                // to: "user@gmail.com",
                to: email,
                subject: "Mystry message Verification Code",
                react: VerificationEmail({username,  otp: verifyCode}),
            }
        );
        return {success: true, message: "Verification email send Successfully!"}
        
    } catch (emailError) {
        console.log("Error Sending Verification Email" , emailError);
        return {success: false, message: "Failed to send verification email"}
    }
}




