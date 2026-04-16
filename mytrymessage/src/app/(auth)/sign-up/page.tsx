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
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
//npm i axios
import axios, { AxiosError } from "axios";

import { useDebounceValue, useDebounceCallback } from "usehooks-ts";
//the toast component has been deprecated . use sonner component insted.
//npx shadcn@latest add sonner
//Usage
import { toast } from "sonner";
import { signUpSchema } from "@/src/schemas/signUpSchema";
import { ApiResponse } from "@/src/types/ApiResponse";
import { Loader2 } from "lucide-react";

function SignUpForm() {
  const [username, setUsername] = useState("");
  const [usernameMessage, setUsernameMessage] = useState("");
  const [isCheckingUsername, setIsCheckingUsername] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  //The usehooks-ts library is a collection of essential React hooks, written in TypeScript and designed for easy integration into modern React applications
  //npm install usehooks-ts
  //const debouncedUsername = useDebounceValue(username, 300); //NOW THIS IS DEPRECATED, USE useDebounceCallback
  const debounced = useDebounceCallback(setUsername, 300);

  const router = useRouter();

  //zod implementation in form structure
  const form = useForm({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    //check username
    const checkUsernameUnique = async () => {
      if (username) {
        setIsCheckingUsername(true);
        setUsernameMessage("");
      }

      try {
        const response = await axios.get(
          `/api/check-username-unique?username=${username}`,
        );
        setUsernameMessage(response.data.message);
      } catch (error) {
        const axiosError = error as AxiosError<ApiResponse>;
        setUsernameMessage(
          axiosError.response?.data.message ?? "Error checking username",
        );
      } finally {
        setIsCheckingUsername(false);
      }
    };

    //call the method
    checkUsernameUnique();
  }, [username]);

  const onSubmit = async (data: z.infer<typeof signUpSchema>) => {
    setIsSubmitting(true);

    try {
      const response = await axios.post<ApiResponse>("/api/sign-up", data);

      // ✅ Correct way to use Sonner toast

      //   Sonner provides method-based toasts:

      //   toast.success()

      //   toast.error()

      //   toast.warning()

      //   toast.info()

      //   toast.loading()
      toast.success("Signup successful", {
        description: response.data.message,
      });

      router.replace(`/verify/${data.username}`);
      //router.replace(`/verify/${response.data.username}`);

    } catch (error) {
      console.error("Error in signup  of user", error);
      const axiosError = error as AxiosError<ApiResponse>;
      const errorMessage = axiosError.response?.data.message;

      toast.error("Signup Failed", {
        description: errorMessage,
      });

      setIsSubmitting(false);
    }
  };

  return (
    // <div>page</div>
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
            {/* FOR USERNAME */}
            <FormField
              name="username"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username</FormLabel>
                  <Input
                    {...field}
                    onChange={(e) => {
                      field.onChange(e);
                      debounced(e.target.value);
                    }}
                  />
                  {isCheckingUsername && <Loader2 className="animate-spin" />}

                  <p
                    className={`text-sm   ${
                      usernameMessage?.toLowerCase().includes("unique")
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                  >
                    test {usernameMessage}
                  </p>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* FOR EMAIL */}
            <FormField
              name="email"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <Input placeholder="email" {...field} />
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

            <Button className="w-full" type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please
                  Wait...
                </>
              ) : (
                "Signup"
              )}
            </Button>
          </form>
        </Form>

        <div className="text-center mt-4">
          <p>
            Aready a member?
            <Link href="/sign-in" className="text-blue-600 hover:text-blue-800">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
export default SignUpForm;
