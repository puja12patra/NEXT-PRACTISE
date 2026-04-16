// export default function page() {
//   return (
//     <div>Sign in page</div>
//   )
// }

//********************************************************************************************* */
// "use client"
// import { useSession, signIn, signOut } from "next-auth/react"

// export default function Component() {
//   const { data: session } = useSession()
//   if (session) {
//     return (
//       <>
//         Signed in as {session.user.email} <br />
//         <button onClick={() => signOut()}>Sign out</button>
//       </>
//     )
//   }
//   return (
//     <>
//       Not signed in <br />
//       <button  className="bg-orange-600 p-2 rounded"   onClick={() => signIn()}>Sign in</button>
//     </>
//   )
// }

//********************************************************************************************************** */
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
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
//npm i axios
import axios, { AxiosError } from "axios";

import { signInSchema } from "@/src/schemas/signInSchema";
//the toast component has been deprecated . use sonner component insted.
//npx shadcn@latest add sonner
//Usage
import { toast } from "sonner";
import { ApiResponse } from "@/src/types/ApiResponse";

import { signIn } from "next-auth/react";

function SignInForm() {
  const [usernameMessage, setUsernameMessage] = useState("");
  const [isCheckingUsername, setIsCheckingUsername] = useState(false);

  const router = useRouter();

  //zod implementation in form structure
  const form = useForm({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      username: "", //// ✅ MUST match schema
      password: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof signInSchema>) => {
    //sign in using nextAuth
    const result = await signIn("credentials", {
      redirect: false,
      //SINCE CredentialsProvider have->
      // credentials: {
      //   email: { label: "Email", type: "text" },
      //   password: { label: "Password", type: "password" },
      // },
      email: data.username, // ✅ correct  // 🔥 map username → email
      password: data.password,
    });

    console.log(result);

    if (result?.error) {
      toast.error("SignIn Failed", {
        description: "Incorrect username Or password",
      });
    }

    //success toast
    if (result?.ok) {
      toast.success("SignIn successful", {
        description: "Successfully logged in",
      });

      router.replace("/dashboard");
      return;
    }

  
  };

  return (
    <div className="flex justify-center items-center min-h-screen  bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-8  bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
            Join Mystry Message
          </h1>
          <p className="mb-4">Sign in to continue your secret conversations</p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* FOR EMAIL */}
            <FormField
              name="username" //// ✅ MUST match schema
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email/Username</FormLabel>
                  <Input placeholder="email/username" {...field} />
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* FOR PWD */}
            <FormField
              name="password"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <Input type="password" placeholder="password" {...field} />
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button className="w-full" type="submit">
              SignIn
            </Button>
          </form>
        </Form>

        <div className="text-center mt-4">
          <p>
            Not a member yet?{" "}
            <Link href="/sign-up" className="text-blue-600 hover:text-blue-800">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
export default SignInForm;
