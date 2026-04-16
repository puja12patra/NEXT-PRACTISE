//Disable rule of typescript-eslint/no-explicit-any: TypeScript's --noImplicitAny compiler option prevents  any type

/* eslint-disable @typescript-eslint/no-explicit-any */

//npm install next-auth
import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs"; //for pwd check

import dbConnect from "@/src/lib/dbConnect";
import UserModel from "@/src/model/User";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      // The name to display on the sign in form (e.g. "Sign in with...")
      id: "credentials",
      name: "Credentials",
      // `credentials` is used to generate a form on the sign in page.
      // You can specify which fields should be submitted, by adding keys to the `credentials` object.
      // e.g. domain, username, password, 2FA token, etc.
      // You can pass any HTML attribute to the <input> tag through the object.
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },

      //eslint-disable-next-line @typescript-eslint/no-explicit-any
      async authorize(credentials: any): Promise<any> {

        // ⛔ credentials can be undefined
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email and password are required");
        }

        // Add logic here to look up the user from the credentials supplied by db
        await dbConnect();

        try {
          // Any object returned will be saved in `user` property of the JWT
          const user = await UserModel.findOne({
            //mongodb
            // $or: [
            //   { email: credentials.identifier },
            //   { username: credentials.identifier },
            // ],
            
            // 🔥 FIX: use credentials.email (not identifier)
            $or: [
              { email: credentials.email },
              { username: credentials.email }, // allows username login too
            ],
          });

          //BASE CASE::
          if (!user) throw new Error("No user found with this email");

          if (!user.isVerified)
            throw new Error("Please verify your account 1st before login");

          //password
          const isPasswordCorrect = await bcrypt.compare(
            credentials.password,
            user.password,
          );

          if (!isPasswordCorrect) {
            throw new Error("Incorrect password");
          }

          return user; // ✅ IMPORTANT
        } catch (error: any) {
          //eslint-disable-next-line @typescript-eslint/no-explicit-any
          // If you return null then an error will be displayed advising the user to check their details.
          throw new Error(error.message || "Login failed");
        }
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        //token._id = user._id?.toString();
        token._id = user._id;
        token.isVerified = user.isVerified;
        token.isAcceptingMessages = user.isAcceptingMessages;
        token.username = user.username;
      }
      return token;
    },

    async session({ session, token }) {
      // if (token) {
      if (session.user) {
        session.user._id = token._id;
        session.user.isVerified = token.isVerified;
        session.user.isAcceptingMessages = token.isAcceptingMessages;
        session.user.username = token.username;
      }
      return session;
    },
  },

  pages: {
    signIn: "/sign-in",
  },
  session: {
    strategy: "jwt",
  },

  secret: process.env.NEXTAUTH_SECRET,
};
