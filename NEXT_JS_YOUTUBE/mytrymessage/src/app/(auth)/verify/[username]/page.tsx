
//Using sadcn

"use client";


import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
//npx shadcn@latest add input

import { Button } from "@/components/ui/button";

import { z } from "zod";
//import * as z from 'zod';

import { useParams, useRouter } from "next/navigation";

//npm i axios
import axios, { AxiosError } from "axios";


//the toast component has been deprecated . use sonner component insted.
//npx shadcn@latest add sonner
//Usage
import { toast } from "sonner";

import { ApiResponse } from "@/src/types/ApiResponse";

import { verifySchema } from "@/src/schemas/verifySchema";

function VerifyAccount() {
  const router = useRouter();
  const param = useParams<{ username: string }>();

  //zod implementation in form structure
   // ✅ FIX 1: defaultValues key MUST match schema field name
  const form = useForm<z.infer<typeof verifySchema>>({
    resolver: zodResolver(verifySchema),
    defaultValues: {
      verifyCode: "", // 🔥 FIXED: was `code`, caused uncontrolled → controlled error
    },
  });


  const onSubmit = async (data: z.infer<typeof verifySchema>) => {

     // ✅ SAFETY CHECK
    if (!param?.username) {
    toast.error("Invalid verification link");
    return;
  }




    try {
      const response = await axios.post("/api/verify-code", {
        username: param.username,
        verifyCode: data.verifyCode,// ✅ renamed
      });

      toast.success("Verify successful", {
        description: response.data.message,
      });

       router.replace("/sign-in");
    } catch (error) {
      console.error("Error in verify of user", error);
      const axiosError = error as AxiosError<ApiResponse>;
      const errorMessage = axiosError.response?.data.message;

      toast.error("Verify Failed", {
        description: errorMessage,
      });
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen  bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-8  bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
            Verify Your Account
          </h1>
          <p className="mb-4">Enter the verification code sent to your email</p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* FOR USERNAME */}
            <FormField
              name="verifyCode"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Verification Code</FormLabel>
                  <Input
                    {...field}
                     placeholder="verifyCode"
                     value={field.value ?? ""} // 🔥 FIX 2: extra safety (never undefined)
                  />
                  <FormMessage />
                </FormItem>
              )}
            />


            <Button className="w-full" type="submit">
              Submit
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
export default VerifyAccount;
